import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function isBlockedHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h === "127.0.0.1" ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h.endsWith(".local") ||
    h.endsWith(".internal")
  ) {
    return true;
  }
  const ipv4 = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }
  return false;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function extractMeta(html: string, key: string): string {
  const re1 = new RegExp(
    `<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`,
    "i",
  );
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`,
    "i",
  );
  const m = html.match(re1) || html.match(re2);
  return m ? decodeHtmlEntities(m[1].trim()) : "";
}

function findRecipeNode(node: unknown): Record<string, unknown> | null {
  if (!node) return null;
  if (Array.isArray(node)) {
    for (const item of node) {
      const found = findRecipeNode(item);
      if (found) return found;
    }
    return null;
  }
  if (typeof node === "object") {
    const obj = node as Record<string, unknown>;
    const t = obj["@type"];
    const isRecipe =
      t === "Recipe" ||
      (Array.isArray(t) && t.some((x) => String(x).toLowerCase() === "recipe"));
    if (isRecipe) return obj;
    if (obj["@graph"]) return findRecipeNode(obj["@graph"]);
  }
  return null;
}

function extractImageUrl(raw: unknown, baseUrl: string): string {
  let candidate = "";
  if (typeof raw === "string") candidate = raw;
  else if (Array.isArray(raw)) {
    for (const item of raw) {
      const c = extractImageUrl(item, baseUrl);
      if (c) return c;
    }
  } else if (raw && typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    candidate = String(obj.url || obj.contentUrl || "");
  }
  if (!candidate) return "";
  try {
    const resolved = new URL(candidate, baseUrl);
    return resolved.protocol === "https:" || resolved.protocol === "http:"
      ? resolved.toString()
      : "";
  } catch {
    return "";
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const rawUrl = String(body?.url || "").trim();
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      return new Response(JSON.stringify({ error: "Ungültige URL." }), {
        status: 400,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }
    if (!["http:", "https:"].includes(parsedUrl.protocol) || isBlockedHost(parsedUrl.hostname)) {
      return new Response(JSON.stringify({ error: "URL-Host ist nicht erlaubt." }), {
        status: 400,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const resp = await fetch(parsedUrl.toString(), {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ReyhunsCuisineBot/1.0; +https://github.com/hyperbob90/atelier-cuisine)",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "de-DE,de;q=0.9,en;q=0.8",
      },
    }).finally(() => clearTimeout(timeout));

    if (!resp.ok) {
      return new Response(
        JSON.stringify({ error: `Rezeptseite hat mit HTTP ${resp.status} geantwortet.` }),
        { status: 502, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } },
      );
    }

    const html = (await resp.text()).slice(0, 1_500_000);
    const finalUrl = resp.url || parsedUrl.toString();

    // Parse all JSON-LD blocks looking for schema.org Recipe
    let recipeNode: Record<string, unknown> | null = null;
    const ldRe = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m: RegExpExecArray | null;
    while ((m = ldRe.exec(html)) !== null) {
      try {
        const json = JSON.parse(m[1].trim());
        const found = findRecipeNode(json);
        if (found) {
          recipeNode = found;
          break;
        }
      } catch {
        // Ignore malformed JSON-LD blocks
      }
    }

    const ogImage = extractImageUrl(
      recipeNode?.image || extractMeta(html, "og:image") || extractMeta(html, "twitter:image"),
      finalUrl,
    );
    const ogTitle = String(
      recipeNode?.name || extractMeta(html, "og:title") || "",
    ).trim();
    const ogDesc = String(
      recipeNode?.description || extractMeta(html, "og:description") || extractMeta(html, "description") || "",
    ).trim();

    const cleanText = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 16000);

    return new Response(
      JSON.stringify({
        source_url: finalUrl,
        title: ogTitle,
        summary: ogDesc,
        image_url: ogImage,
        jsonld_recipe: recipeNode,
        text: recipeNode ? "" : cleanText,
      }),
      { status: 200, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } },
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unbekannter Fehler";
    return new Response(JSON.stringify({ error: `Abruf fehlgeschlagen: ${msg}` }), {
      status: 500,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }
});
