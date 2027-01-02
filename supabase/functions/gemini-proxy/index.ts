import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const ALLOWED_MODELS = new Set(["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.6-flash", "gemini-3.8-pro"]);
const FALLBACK_MODELS = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.6-flash"];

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

  // Require authenticated family user
  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Anmeldung erforderlich." }), {
      status: 401,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
  const sb = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userErr } = await sb.auth.getUser();
  if (userErr || !userData?.user) {
    return new Response(JSON.stringify({ error: "Ungültige Sitzung." }), {
      status: 401,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "GEMINI_API_KEY ist in Supabase Secrets noch nicht hinterlegt.", code: "MISSING_SERVER_KEY" }),
      { status: 503, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } },
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const prompt = String(body?.prompt || "").trim();
    if (!prompt) {
      return new Response(JSON.stringify({ error: "Prompt fehlt." }), {
        status: 400,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }

    const model = ALLOWED_MODELS.has(body?.model) ? body.model : "gemini-3.8-flash";
    const parts: Array<Record<string, unknown>> = [{ text: prompt.slice(0, 40000) }];
    if (Array.isArray(body?.images)) {
      for (const img of body.images.slice(0, 10)) {
        if (img?.base64 && img?.mimeType) {
          parts.push({
            inlineData: {
              mimeType: String(img.mimeType),
              data: String(img.base64),
            },
          });
        }
      }
    } else if (body?.imageBase64 && body?.imageMimeType) {
      parts.push({
        inlineData: {
          mimeType: String(body.imageMimeType),
          data: String(body.imageBase64),
        },
      });
    }

    const payload: Record<string, unknown> = {
      contents: [{ parts }],
    };
    if (body?.jsonMode) {
      payload.generationConfig = { responseMimeType: "application/json" };
    }

    const requested = ALLOWED_MODELS.has(body?.model) ? body.model : null;
    const modelsToTry = requested
      ? [requested, ...FALLBACK_MODELS.filter((m) => m !== requested)]
      : FALLBACK_MODELS;

    let lastStatus = 500;
    let lastError = "Gemini-API-Fehler";
    for (const model of modelsToTry) {
      const gRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await gRes.json().catch(() => ({}));
      if (gRes.ok) {
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        return new Response(JSON.stringify({ text, model }), {
          status: 200,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        });
      }
      lastStatus = gRes.status;
      lastError = data?.error?.message || `Gemini-API-Fehler (${gRes.status})`;
      const retryable =
        gRes.status === 429 ||
        gRes.status === 500 ||
        gRes.status === 503 ||
        /high demand|overloaded|unavailable/i.test(lastError);
      if (!retryable) break;
    }

    return new Response(
      JSON.stringify({ error: lastError }),
      { status: lastStatus, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } },
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unbekannter Fehler";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }
});
