(() => {
  "use strict";

  // =========================================================================
  // Configuration & Constants
  // =========================================================================
  const SUPABASE_URL = "https://xlqryelwfomdraqxecgv.supabase.co";
  const SUPABASE_KEY = "sb_publishable_ytipEZjbm5AkFfEDYjSzTw_8Bzc79zT";
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
  const SLOTS = [
    { key: "breakfast", label: "Frühstück" },
    { key: "lunch", label: "Mittagessen" },
    { key: "dinner", label: "Abendessen" }
  ];

  const AISLES = [
    "Obst & Gemüse",
    "Kühlregal",
    "Fleisch & Fisch",
    "Trockenware & Backen",
    "Gewürze & Öle",
    "Getränke",
    "Haushalt",
    "Sonstiges"
  ];

  const AISLE_KEYWORDS = [
    { aisle: "Haushalt", words: ["zewa", "küchenrolle", "klopapier", "toilettenpapier", "spülmittel", "müllbeutel", "backpapier", "alufolie", "schwamm", "waschmittel", "seife", "serviette"] },
    { aisle: "Gewürze & Öle", words: ["getrocknet", "gemüsebrühe", "hühnerbrühe", "rinderbrühe", "brühe", "öl", "olivenöl", "sonnenblumenöl", "essig", "salz", "pfeffer", "paprikapulver", "kreuzkümmel", "cumin", "zimt", "curry", "kurkuma", "oregano", "thymian", "rosmarin", "pul biber", "sumach", "chilipulver", "muskat", "gewürz", "sojasoße", "senf", "vanille"] },
    { aisle: "Trockenware & Backen", words: ["tomatenmark", "passierte tomaten", "dosentomaten", "kokosmilch", "linse", "reis", "nudel", "pasta", "spaghetti", "bulgur", "couscous", "mehl", "zucker", "backpulver", "hafer", "kichererbse", "bohne", "passiert", "dose", "brot", "brötchen", "wrap", "yufka", "honig", "nuss", "mandel", "walnuss", "sesam", "tahini", "paniermehl", "schokolade", "kakao", "stärke", "marmelade"] },
    { aisle: "Fleisch & Fisch", words: ["hähnchen", "huhn", "pute", "rind", "hackfleisch", "lamm", "kalb", "lachs", "fisch", "garnelen", "thunfisch", "sucuk", "wurst", "fleisch", "speck", "schinken", "forelle", "köfte"] },
    { aisle: "Kühlregal", words: ["butter", "milch", "joghurt", "käse", "feta", "parmesan", "mozzarella", "sahne", "schmand", "crème", "quark", "ei", "eier", "frischkäse", "tofu", "hefe", "blätterteig", "ayran", "kefir", "gouda", "mascarpone"] },
    { aisle: "Getränke", words: ["wasser", "saft", "tee", "kaffee", "cola", "limonade", "sprudel", "schorle", "drink"] },
    { aisle: "Obst & Gemüse", words: ["zwiebel", "knoblauch", "tomate", "kartoffel", "möhre", "karotte", "paprika", "gurke", "zucchini", "aubergine", "salat", "spinat", "brokkoli", "blumenkohl", "apfel", "zitrone", "limette", "orange", "banane", "beere", "avocado", "ingwer", "petersilie", "minze", "basilikum", "dill", "koriander", "pilz", "champignon", "lauch", "porree", "sellerie", "kürbis", "kohl", "obst", "gemüse", "frühlingszwiebel", "chili", "birne"] }
  ];

  const DEFAULT_SETTINGS = {
    pantryBasics: ["Salz", "Pfeffer", "Wasser", "Schwarzer Pfeffer", "Meersalz"],
    skipPantry: true,
    shortcutName: "ReyhunsEinkaufsliste"
  };

  const DEFAULT_CATEGORIES = [
    { id: "c1", name: "Suppen", slug: "suppen" },
    { id: "c2", name: "Beilagen", slug: "beilagen" },
    { id: "c3", name: "Kuchen", slug: "kuchen" },
    { id: "c4", name: "Gebäck", slug: "gebaeck" },
    { id: "c5", name: "Eis", slug: "eis" },
    { id: "c6", name: "Reisgerichte", slug: "reisgerichte" },
    { id: "c7", name: "Fleischhaltig", slug: "fleischhaltig" },
    { id: "c8", name: "Vegetarisch", slug: "vegetarisch" },
    { id: "c9", name: "Frühstück", slug: "fruehstueck" },
    { id: "c10", name: "Schnelle Küche", slug: "schnelle-kueche" },
    { id: "c11", name: "Halal", slug: "halal" },
    { id: "c12", name: "Kinderfreundlich", slug: "kinderfreundlich" }
  ];

  const DEMO_RECIPE = {
    id: "demo-1",
    title: "Türkische Linsensuppe (Mercimek Çorbası)",
    summary: "Cremige rote Linsensuppe mit feiner Minz-Butter — perfekt für die schnelle Familienküche.",
    source_url: "",
    image_url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    base_servings: 4,
    prep_minutes: 10,
    cook_minutes: 20,
    kcal_per_serving: 320,
    protein_g: 16,
    carbs_eu_g: 44,
    fiber_g: 8,
    fat_g: 7,
    is_favorite: true,
    family_note: "Mit einem Spritzer Zitrone servieren — lieben die Kinder.",
    rating: 5,
    last_cooked_at: null,
    cook_count: 0,
    category_ids: ["c1", "c8", "c10", "c12"],
    ingredients: [
      { amount: 240, unit: "g", name: "Rote Linsen" },
      { amount: 120, unit: "g", name: "Zwiebeln" },
      { amount: 120, unit: "g", name: "Kartoffeln" },
      { amount: 1200, unit: "ml", name: "Gemüsebrühe" },
      { amount: 40, unit: "g", name: "Butter" },
      { amount: 20, unit: "g", name: "Tomatenmark" },
      { amount: 2, unit: "TL", name: "Getrocknete Minze" }
    ],
    steps: [
      { title: "Vorbereitung", timer_minutes: 0, text: "Wasche {{240:g:Rote Linsen}} gründlich. Schneide {{120:g:Zwiebeln}} und {{120:g:Kartoffeln}} in Würfel." },
      { title: "Anbraten & Köcheln", timer_minutes: 15, text: "Erhitze {{20:g:Butter}} und dünste {{120:g:Zwiebeln}} glasig. Rühre {{20:g:Tomatenmark}} ein, gib {{240:g:Rote Linsen}}, {{120:g:Kartoffeln}} und {{1200:ml:Gemüsebrühe}} dazu und köchle 15 Minuten." },
      { title: "Pürieren & Minz-Butter", timer_minutes: 0, text: "Püriere die Suppe fein. Schmelze {{20:g:Butter}} mit {{2:TL:Getrocknete Minze}} und träufle sie darüber." }
    ]
  };

  const STORAGE_KEYS = {
    theme: "rc_theme",
    legacyTheme: "ac_theme",
    geminiKey: "rc_gemini_key",
    legacyGeminiKey: "ac_gemini_key",
    localState: "rc_local_state",
    legacyLocalState: "ac_local_state",
    offlineCache: "rc_offline_cache",
    settings: "rc_settings",
    weekPlan: "rc_week_plan",
    cookProgress: "rc_cook_progress",
    timers: "rc_timers",
    shopGrouped: "rc_shop_grouped"
  };

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    user: null,
    isOffline: !navigator.onLine,
    realtimeChannel: null,
    categories: structuredClone(DEFAULT_CATEGORIES),
    recipes: [structuredClone(DEMO_RECIPE)],
    shoppingList: [],
    weekPlan: {}, // { Montag: { lunch: { recipe_id, servings }, ... } }
    settings: structuredClone(DEFAULT_SETTINGS),
    selectedFilterCats: new Set(),
    multiSelectedRecipes: new Set(),
    onlyFavorites: false,
    onlyQuick: false,
    onlyLowCarb: false,
    sortBy: "newest",
    shopGrouped: true,
    currentRecipeId: null,
    currentServings: 4,
    activeStepIdx: 0,
    doneSteps: new Set(),
    checkedIngs: new Set(),
    editingRecipeId: null,
    editorImageUrl: "",
    editorPendingBlob: null,
    importMode: "text",
    importPhotos: [], // [{ base64, mimeType, dataUrl }]
    timers: [], // [{ id, label, endsAt, remainingMs, paused, finished }]
    wakeLock: null,
    wakeRequested: false,
    queuedToasts: []
  };

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // =========================================================================
  // Security & Formatting Helpers
  // =========================================================================
  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[a-z0-9+/=]+$/i.test(s)) return s;
    try {
      const u = new URL(s, window.location.href);
      return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
    } catch {
      return "";
    }
  }

  function fmtNum(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return "";
    return (Math.round(num * 10) / 10).toString().replace(".", ",");
  }

  function parseDecimal(val) {
    if (val === "" || val === null || val === undefined) return null;
    const n = parseFloat(String(val).trim().replace(",", "."));
    return Number.isFinite(n) ? n : null;
  }

  function intOrNull(val) {
    if (val === "" || val === null || val === undefined) return null;
    const n = parseInt(String(val).trim(), 10);
    return Number.isFinite(n) ? n : null;
  }

  function totalMinutes(r) {
    return (Number(r?.prep_minutes) || 0) + (Number(r?.cook_minutes) || 0);
  }

  function clocheSvg() {
    return `<div class="cloche-placeholder" aria-hidden="true">
      <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 12 C67 19, 69 28, 60 36 C51 28, 53 19, 60 12 Z" fill="currentColor"/>
        <path d="M18 70 A42 36 0 0 1 102 70 Z" fill="#177E89" opacity="0.82"/>
        <rect x="10" y="74" width="100" height="6" rx="3" fill="currentColor"/>
      </svg>
      <span>Reyhun’s</span>
    </div>`;
  }

  function parseImagePosition(position) {
    const m = String(position || "50% 50% 1").trim().match(/^(\d{1,3})%\s+(\d{1,3})%(?:\s+(contain|[\d.]+))?$/);
    const x = m ? m[1] : "50";
    const y = m ? m[2] : "50";
    const z = m?.[3] || "1";
    return { x, y, z };
  }

  function renderRecipeMedia(url, alt, className, position = "50% 50% 1") {
    const safe = safeUrl(url);
    if (!safe) return clocheSvg();
    const { x, y, z } = parseImagePosition(position);
    const style =
      z === "contain"
        ? "object-fit:contain;object-position:center;"
        : `object-fit:cover;object-position:${x}% ${y}%;transform:scale(${z});transform-origin:${x}% ${y}%;`;
    return `<img src="${esc(safe)}" alt="${esc(alt)}" class="${esc(className || "")}" style="${style}" loading="lazy" data-fallback-cloche="1" />`;
  }

  function formatInlineSteps(text, factor) {
    const escaped = esc(text || "");
    return escaped.replace(/\{\{([\d.,]+):([^:]*):([^}]+)\}\}/g, (_, amt, unit, name) => {
      const scaled = parseDecimal(amt);
      const disp = scaled !== null ? fmtNum(scaled * factor) : amt;
      return `<span class="inline-qty">${esc(disp)}${unit ? " " + esc(unit) : ""} ${name}</span>`;
    });
  }

  function isPantryBasic(name) {
    const lower = String(name || "").trim().toLowerCase();
    return state.settings.pantryBasics.some((b) => {
      const bl = b.trim().toLowerCase();
      return bl && (lower === bl || lower === bl + " (nach geschmack)");
    });
  }

  function guessAisle(name) {
    const lower = String(name || "").toLowerCase();
    for (const group of AISLE_KEYWORDS) {
      if (group.words.some((w) => lower.includes(w))) return group.aisle;
    }
    return "Sonstiges";
  }

  function normalizeUnitAndAmount(amount, unit) {
    const rawU = String(unit || "").trim();
    const uLower = rawU.toLowerCase().replace(/\.$/, "");
    let a = Number(amount) || 0;
    if (uLower === "kg" || uLower === "kilogramm") return { key: "mass", unit: "g", amount: a * 1000 };
    if (uLower === "g" || uLower === "gramm") return { key: "mass", unit: "g", amount: a };
    if (uLower === "l" || uLower === "liter") return { key: "vol", unit: "ml", amount: a * 1000 };
    if (uLower === "ml" || uLower === "milliliter") return { key: "vol", unit: "ml", amount: a };
    if (["stk", "stück", "st", "stck"].includes(uLower)) return { key: "stk", unit: "Stk.", amount: a };
    if (["el", "esslöffel"].includes(uLower)) return { key: "el", unit: "EL", amount: a };
    if (["tl", "teelöffel"].includes(uLower)) return { key: "tl", unit: "TL", amount: a };
    return { key: uLower, unit: rawU, amount: a };
  }

  function formatDisplayUnit(amount, unit) {
    const a = Number(amount) || 0;
    const u = String(unit || "").trim();
    if (!a && !u) return "";
    if (!a) return u;
    if (u.toLowerCase() === "g" && a >= 1000) return `${fmtNum(a / 1000)} kg`;
    if (u.toLowerCase() === "ml" && a >= 1000) return `${fmtNum(a / 1000)} l`;
    return `${fmtNum(a)}${u ? " " + u : ""}`;
  }

  function getGeminiKey() {
    return (
      localStorage.getItem(STORAGE_KEYS.geminiKey) ||
      localStorage.getItem(STORAGE_KEYS.legacyGeminiKey) ||
      ""
    ).trim();
  }

  function isUuid(s) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(s || ""));
  }

  // =========================================================================
  // Accessible Toast Notifications (popover="manual" + ariaNotify fallback)
  // =========================================================================
  function hasOpenModal() {
    return Boolean(document.querySelector("dialog[open]:not(#cook-modal)"));
  }

  function announceSR(message) {
    if (typeof document.ariaNotify === "function") {
      try {
        document.ariaNotify(message);
        return;
      } catch {
        // Fallback below
      }
    }
    const region = document.getElementById("aria-live-region");
    if (region) {
      region.textContent = "";
      requestAnimationFrame(() => { region.textContent = message; });
    }
  }

  function layoutToasts() {
    let offset = 0;
    document.querySelectorAll("#toast-region .toast-item").forEach((node) => {
      node.style.setProperty("--toast-offset", `${offset}px`);
      offset += (node.offsetHeight || 48) + 8;
    });
  }

  function showToast(message, type = "info", durationMs = 3400) {
    if (hasOpenModal()) {
      state.queuedToasts.push({ message, type, durationMs });
      return;
    }
    const region = document.getElementById("toast-region");
    if (!region) return;

    const el = document.createElement("div");
    el.className = `toast-item toast-${type}`;
    el.setAttribute("popover", "manual");
    el.innerHTML = `<span>${esc(message)}</span>`;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "toast-close";
    closeBtn.setAttribute("aria-label", "Benachrichtigung schließen");
    closeBtn.textContent = "✕";

    const dismiss = () => {
      try { el.hidePopover?.(); } catch { /* ignore */ }
      el.classList.remove(":popover-open");
      setTimeout(() => { el.remove(); layoutToasts(); }, 220);
    };

    closeBtn.addEventListener("click", dismiss);
    el.appendChild(closeBtn);
    region.appendChild(el);

    if (typeof el.showPopover === "function") {
      try { el.showPopover(); } catch { el.classList.add(":popover-open"); }
    } else {
      el.classList.add(":popover-open");
    }
    layoutToasts();

    announceSR(message);

    if (durationMs > 0) {
      let timer = setTimeout(dismiss, durationMs);
      el.addEventListener("focusin", () => clearTimeout(timer));
      el.addEventListener("focusout", () => { timer = setTimeout(dismiss, 2200); });
      el.addEventListener("pointerenter", () => clearTimeout(timer));
      el.addEventListener("pointerleave", () => { timer = setTimeout(dismiss, 2200); });
    }
  }

  function flushQueuedToasts() {
    if (hasOpenModal()) return;
    while (state.queuedToasts.length) {
      const next = state.queuedToasts.shift();
      showToast(next.message, next.type, next.durationMs);
    }
  }

  // =========================================================================
  // Native <dialog> Helpers (with closedby fallback for Safari)
  // =========================================================================
  function openDialog(id) {
    const d = document.getElementById(id);
    if (!d || d.open) return;
    d.showModal();
  }

  function closeDialog(id) {
    const d = document.getElementById(id);
    if (!d || !d.open) return;
    d.close();
  }

  function setupDialogFallbacks() {
    document.querySelectorAll("dialog").forEach((dialog) => {
      dialog.addEventListener("close", () => {
        if (dialog.id === "cook-modal") {
          // Restore scroll position & update detail view progress
          renderDetail();
        }
        setTimeout(flushQueuedToasts, 80);
      });
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e, dialog); });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
          pressedOutside = false;
        });
      });
    }
  }

  function confirmDialog(message, okLabel = "Löschen", title = "Bestätigen") {
    return new Promise((resolve) => {
      const d = document.getElementById("confirm-modal");
      document.getElementById("confirm-title").textContent = title;
      document.getElementById("confirm-message").textContent = message;
      document.getElementById("confirm-ok-btn").textContent = okLabel;
      d.returnValue = "";
      const onClose = () => {
        const val = d.returnValue;
        d.returnValue = "";
        resolve(val === "ok");
      };
      d.addEventListener("close", onClose, { once: true });
      d.showModal();
    });
  }

  function promptDialog(label, initialValue = "", title = "Eingabe") {
    return new Promise((resolve) => {
      const d = document.getElementById("prompt-modal");
      const inp = document.getElementById("prompt-input");
      document.getElementById("prompt-title").textContent = title;
      document.getElementById("prompt-label").textContent = label;
      inp.value = initialValue;
      d.returnValue = "";
      const onClose = () => {
        const val = d.returnValue;
        d.returnValue = "";
        resolve(val === "ok" ? inp.value.trim() : null);
      };
      d.addEventListener("close", onClose, { once: true });
      d.showModal();
      requestAnimationFrame(() => inp.select());
    });
  }

  // =========================================================================
  // Theme, Network & Wake Lock
  // =========================================================================
  function setTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem(STORAGE_KEYS.theme, t);
    document.getElementById("theme-btn").textContent = t === "light" ? "Dunkel" : "Hell";
    document.getElementById("meta-theme-color").setAttribute("content", t === "light" ? "#F7F4EE" : "#111314");
  }

  function updateStatusUI() {
    const dot = document.getElementById("sync-dot");
    const banner = document.getElementById("offline-banner");
    const authText = document.getElementById("auth-status-text");
    const online = navigator.onLine && !state.isOffline;

    banner.style.display = online ? "none" : "block";
    dot.classList.remove("online", "offline");
    if (!online) {
      dot.classList.add("offline");
      dot.title = "Offline-Modus (lokaler Cache)";
    } else if (state.user) {
      dot.classList.add("online");
      dot.title = `Verbunden: ${state.user.email}`;
    } else {
      dot.title = "Lokaler Modus (nicht angemeldet)";
    }

    if (authText) {
      authText.textContent = state.user
        ? `Verbunden mit Supabase (${state.user.email})${online ? " • Live-Sync aktiv" : " • Offline-Cache"}`
        : "Status: Lokaler Modus (nur auf diesem Gerät)";
    }
  }

  async function requestWakeLock() {
    if (!("wakeLock" in navigator)) return false;
    try {
      state.wakeLock = await navigator.wakeLock.request("screen");
      state.wakeLock.addEventListener("release", () => {
        state.wakeLock = null;
        if (!state.wakeRequested) updateWakeBtn(false);
      });
      updateWakeBtn(true);
      return true;
    } catch {
      updateWakeBtn(false);
      return false;
    }
  }

  function updateWakeBtn(active) {
    const btn = document.getElementById("wake-btn");
    btn.textContent = active ? "Kochmodus: AN" : "Kochmodus: AUS";
    btn.classList.toggle("active-wake", active);
    btn.setAttribute("aria-pressed", String(active));
  }

  async function toggleWakeLock() {
    if (state.wakeRequested || state.wakeLock) {
      state.wakeRequested = false;
      if (state.wakeLock) {
        try { await state.wakeLock.release(); } catch { /* ignore */ }
        state.wakeLock = null;
      }
      updateWakeBtn(false);
      showToast("Bildschirm-Dauerbetrieb beendet.");
    } else {
      if (!("wakeLock" in navigator)) {
        showToast("Screen Wake Lock wird von diesem Browser nicht unterstützt.", "warn");
        return;
      }
      state.wakeRequested = true;
      const ok = await requestWakeLock();
      showToast(ok ? "Bildschirm bleibt beim Kochen an." : "Wake Lock konnte nicht aktiviert werden.", ok ? "ok" : "warn");
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      if (state.wakeRequested && !state.wakeLock) requestWakeLock();
      tickTimers();
    }
  });

  // =========================================================================
  // Persistence: Local State, Offline Snapshot & Supabase
  // =========================================================================
  function saveLocalState() {
    try {
      localStorage.setItem(STORAGE_KEYS.localState, JSON.stringify({
        categories: state.categories,
        recipes: state.recipes,
        shoppingList: state.shoppingList
      }));
      localStorage.setItem(STORAGE_KEYS.weekPlan, JSON.stringify(state.weekPlan));
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
    } catch (e) {
      showToast("Lokaler Speicher ist voll. Entferne ggf. große eingebettete Fotos.", "warn");
    }
  }

  function saveOfflineSnapshot() {
    try {
      localStorage.setItem(STORAGE_KEYS.offlineCache, JSON.stringify({
        savedAt: new Date().toISOString(),
        categories: state.categories,
        recipes: state.recipes,
        shoppingList: state.shoppingList,
        weekPlan: state.weekPlan,
        settings: state.settings
      }));
    } catch { /* ignore quota */ }
  }

  function loadSettingsAndPlanLocal() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || "null");
      if (s) {
        state.settings = {
          pantryBasics: Array.isArray(s.pantryBasics) ? s.pantryBasics : DEFAULT_SETTINGS.pantryBasics,
          skipPantry: s.skipPantry ?? true,
          shortcutName: s.shortcutName || DEFAULT_SETTINGS.shortcutName
        };
      }
      const wp = JSON.parse(localStorage.getItem(STORAGE_KEYS.weekPlan) || "{}");
      state.weekPlan = normalizeWeekPlan(wp);
      const grp = localStorage.getItem(STORAGE_KEYS.shopGrouped);
      if (grp !== null) state.shopGrouped = grp === "true";
    } catch { /* ignore */ }
  }

  function normalizeWeekPlan(raw) {
    const out = {};
    if (!raw || typeof raw !== "object") return out;
    for (const day of DAYS) {
      if (!raw[day]) continue;
      out[day] = {};
      for (const slot of SLOTS) {
        const val = raw[day][slot.key];
        if (!val) continue;
        if (typeof val === "string") {
          out[day][slot.key] = { recipe_id: val, servings: 4 };
        } else if (val.recipe_id) {
          out[day][slot.key] = {
            recipe_id: String(val.recipe_id),
            servings: Number(val.servings) > 0 ? Number(val.servings) : 4
          };
        }
      }
    }
    return out;
  }

  function loadLocalState() {
    loadSettingsAndPlanLocal();
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.localState) || localStorage.getItem(STORAGE_KEYS.legacyLocalState);
      if (raw) {
        const p = JSON.parse(raw);
        if (Array.isArray(p.categories) && p.categories.length) state.categories = p.categories;
        if (Array.isArray(p.recipes)) state.recipes = p.recipes.map(hydrateLocalMeta);
        if (Array.isArray(p.shoppingList)) {
          state.shoppingList = p.shoppingList.map((i) => ({
            ...i,
            aisle: i.aisle || guessAisle(i.name),
            is_manual: Boolean(i.is_manual)
          }));
        }
      }
    } catch { /* ignore */ }
  }

  function hydrateLocalMeta(r) {
    // Migrate legacy rc_favorites / rc_notes once if present
    let fav = Boolean(r.is_favorite);
    let note = r.family_note ?? "";
    try {
      const legacyFavs = JSON.parse(localStorage.getItem("rc_favorites") || "[]");
      if (!fav && Array.isArray(legacyFavs) && legacyFavs.includes(r.id)) fav = true;
      const legacyNotes = JSON.parse(localStorage.getItem("rc_notes") || "{}");
      if (!note && legacyNotes[r.id]) note = legacyNotes[r.id];
    } catch { /* ignore */ }
    return {
      ...r,
      is_favorite: fav,
      family_note: note,
      rating: r.rating ?? null,
      last_cooked_at: r.last_cooked_at ?? null,
      cook_count: Number(r.cook_count) || 0,
      category_ids: Array.isArray(r.category_ids) ? r.category_ids : []
    };
  }

  function loadOfflineSnapshot() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.offlineCache);
      if (!raw) return false;
      const p = JSON.parse(raw);
      if (Array.isArray(p.categories)) state.categories = p.categories;
      if (Array.isArray(p.recipes)) state.recipes = p.recipes;
      if (Array.isArray(p.shoppingList)) state.shoppingList = p.shoppingList;
      if (p.weekPlan) state.weekPlan = normalizeWeekPlan(p.weekPlan);
      if (p.settings) state.settings = { ...DEFAULT_SETTINGS, ...p.settings };
      return true;
    } catch {
      return false;
    }
  }

  function saveCookProgress(recipeId) {
    if (!recipeId) return;
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.cookProgress) || "{}");
      all[recipeId] = {
        servings: state.currentServings,
        activeStepIdx: state.activeStepIdx,
        doneSteps: [...state.doneSteps],
        checkedIngs: [...state.checkedIngs],
        updatedAt: Date.now()
      };
      localStorage.setItem(STORAGE_KEYS.cookProgress, JSON.stringify(all));
    } catch { /* ignore */ }
  }

  function loadCookProgress(recipe) {
    state.currentServings = Number(recipe.base_servings) || 4;
    state.activeStepIdx = 0;
    state.doneSteps = new Set();
    state.checkedIngs = new Set();
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.cookProgress) || "{}");
      const p = all[recipe.id];
      if (p) {
        if (Number(p.servings) > 0) state.currentServings = Number(p.servings);
        if (Number.isInteger(p.activeStepIdx) && p.activeStepIdx >= 0 && p.activeStepIdx < (recipe.steps || []).length) {
          state.activeStepIdx = p.activeStepIdx;
        }
        if (Array.isArray(p.doneSteps)) state.doneSteps = new Set(p.doneSteps);
        if (Array.isArray(p.checkedIngs)) state.checkedIngs = new Set(p.checkedIngs);
      }
    } catch { /* ignore */ }
  }

  function clearCookProgress(recipeId) {
    state.activeStepIdx = 0;
    state.doneSteps = new Set();
    state.checkedIngs = new Set();
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.cookProgress) || "{}");
      delete all[recipeId];
      localStorage.setItem(STORAGE_KEYS.cookProgress, JSON.stringify(all));
    } catch { /* ignore */ }
    renderDetail();
    showToast("Kochfortschritt zurückgesetzt.");
  }

  async function loadFromSupabase(silent = false) {
    if (!state.user) return;
    try {
      const [catsRes, recsRes, shopRes, planRes, setRes] = await Promise.all([
        sb.from("categories").select("*").order("name"),
        sb.from("recipes").select("*, recipe_categories(category_id)").order("created_at", { ascending: false }),
        sb.from("shopping_list_items").select("*").order("created_at"),
        sb.from("meal_plan_entries").select("*"),
        sb.from("app_settings").select("*").eq("key", "kitchen").maybeSingle()
      ]);

      if (catsRes.error) throw catsRes.error;
      if (recsRes.error) throw recsRes.error;
      if (shopRes.error) throw shopRes.error;

      state.isOffline = false;
      state.categories = catsRes.data || [];
      state.recipes = (recsRes.data || []).map((r) => ({
        ...r,
        is_favorite: Boolean(r.is_favorite),
        family_note: r.family_note || "",
        cook_count: Number(r.cook_count) || 0,
        category_ids: (r.recipe_categories || []).map((rc) => rc.category_id)
      }));
      state.shoppingList = (shopRes.data || []).map((i) => ({
        ...i,
        aisle: i.aisle || guessAisle(i.name),
        is_manual: Boolean(i.is_manual)
      }));

      if (!planRes.error && Array.isArray(planRes.data)) {
        const wp = {};
        for (const row of planRes.data) {
          if (!wp[row.day_of_week]) wp[row.day_of_week] = {};
          wp[row.day_of_week][row.slot] = {
            recipe_id: row.recipe_id,
            servings: Number(row.servings) || 4
          };
        }
        state.weekPlan = wp;
      }

      if (!setRes.error && setRes.data?.value) {
        const v = setRes.data.value;
        state.settings = {
          pantryBasics: Array.isArray(v.pantryBasics) ? v.pantryBasics : DEFAULT_SETTINGS.pantryBasics,
          skipPantry: v.skipPantry ?? true,
          shortcutName: v.shortcutName || DEFAULT_SETTINGS.shortcutName
        };
      }

      saveOfflineSnapshot();
      updateStatusUI();
      renderAll();
    } catch (err) {
      state.isOffline = true;
      updateStatusUI();
      const loaded = loadOfflineSnapshot();
      renderAll();
      if (!silent) {
        showToast(loaded ? "Offline-Cache geladen (Supabase nicht erreichbar)." : `Sync-Fehler: ${err.message}`, "warn");
      }
    }
  }

  function setupRealtime() {
    if (state.realtimeChannel) {
      sb.removeChannel(state.realtimeChannel);
      state.realtimeChannel = null;
    }
    if (!state.user) return;
    let refreshTimer = null;
    const debouncedRefresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => loadFromSupabase(true), 350);
    };

    state.realtimeChannel = sb
      .channel("reyhuns-family-sync")
      .on("postgres_changes", { event: "*", schema: "public", table: "recipes" }, debouncedRefresh)
      .on("postgres_changes", { event: "*", schema: "public", table: "recipe_categories" }, debouncedRefresh)
      .on("postgres_changes", { event: "*", schema: "public", table: "categories" }, debouncedRefresh)
      .on("postgres_changes", { event: "*", schema: "public", table: "shopping_list_items" }, debouncedRefresh)
      .on("postgres_changes", { event: "*", schema: "public", table: "meal_plan_entries" }, debouncedRefresh)
      .on("postgres_changes", { event: "*", schema: "public", table: "app_settings" }, debouncedRefresh)
      .subscribe();
  }

  function persistCurrentStateFallback() {
    if (state.user) saveOfflineSnapshot();
    else saveLocalState();
  }

  // =========================================================================
  // Supabase & Recipe Mutations (with error handling!)
  // =========================================================================
  function buildDbRecipePayload(rec) {
    return {
      id: rec.id,
      title: rec.title || "Unbenannt",
      summary: rec.summary || "",
      source_url: safeUrl(rec.source_url) || null,
      image_url: safeUrl(rec.image_url) || null,
      image_position: rec.image_position || "50% 50%",
      base_servings: Number(rec.base_servings) > 0 ? Number(rec.base_servings) : 4,
      prep_minutes: intOrNull(rec.prep_minutes),
      cook_minutes: intOrNull(rec.cook_minutes),
      kcal_per_serving: intOrNull(rec.kcal_per_serving),
      protein_g: parseDecimal(rec.protein_g),
      carbs_eu_g: parseDecimal(rec.carbs_eu_g),
      fiber_g: parseDecimal(rec.fiber_g),
      fat_g: parseDecimal(rec.fat_g),
      ingredients: Array.isArray(rec.ingredients) ? rec.ingredients : [],
      steps: Array.isArray(rec.steps) ? rec.steps : [],
      is_favorite: Boolean(rec.is_favorite),
      family_note: rec.family_note || "",
      rating: intOrNull(rec.rating),
      last_cooked_at: rec.last_cooked_at || null,
      cook_count: Number(rec.cook_count) || 0,
      updated_at: new Date().toISOString()
    };
  }

  async function persistRecipe(rec, isNew) {
    if (state.user && !isUuid(rec.id)) rec.id = crypto.randomUUID();
    if (isNew) state.recipes.unshift(rec);
    else state.recipes = state.recipes.map((x) => (x.id === rec.id ? rec : x));

    if (state.user) {
      const payload = buildDbRecipePayload(rec);
      const { error } = await sb.from("recipes").upsert(payload);
      if (error) {
        showToast(`Speicherfehler: ${error.message}`, "error");
        return false;
      }
      const { error: delErr } = await sb.from("recipe_categories").delete().eq("recipe_id", rec.id);
      if (delErr) showToast(`Kategorie-Sync-Fehler: ${delErr.message}`, "warn");
      const validCats = (rec.category_ids || []).filter((cid) => isUuid(cid));
      if (validCats.length) {
        const { error: insErr } = await sb.from("recipe_categories").insert(
          validCats.map((cid) => ({ recipe_id: rec.id, category_id: cid }))
        );
        if (insErr) showToast(`Kategorie-Zuordnung fehlgeschlagen: ${insErr.message}`, "warn");
      }
      saveOfflineSnapshot();
    } else {
      saveLocalState();
    }
    renderAll();
    return true;
  }

  async function patchRecipeMeta(id, patch, successMsg = "") {
    const rec = state.recipes.find((r) => r.id === id);
    if (!rec) return;
    Object.assign(rec, patch);
    if (state.user && isUuid(id)) {
      const { error } = await sb.from("recipes").update({ ...patch, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) {
        showToast(`Sync-Fehler: ${error.message}`, "error");
        return;
      }
      saveOfflineSnapshot();
    } else {
      saveLocalState();
    }
    renderAll();
    if (state.currentRecipeId === id) renderDetail();
    if (successMsg) showToast(successMsg, "ok");
  }

  async function deleteRecipe(id) {
    const rec = state.recipes.find((r) => r.id === id);
    if (!rec) return;
    const ok = await confirmDialog(`„${rec.title}“ wirklich unwiderruflich löschen?`);
    if (!ok) return;

    state.recipes = state.recipes.filter((r) => r.id !== id);
    state.multiSelectedRecipes.delete(id);
    if (state.user && isUuid(id)) {
      const { error } = await sb.from("recipes").delete().eq("id", id);
      if (error) {
        showToast(`Löschfehler: ${error.message}`, "error");
        await loadFromSupabase(true);
        return;
      }
      saveOfflineSnapshot();
    } else {
      saveLocalState();
    }
    showToast("Rezept gelöscht.");
    showView("dashboard");
  }

  // Per-item Shopping List Sync (no full-table nuke race conditions!)
  async function upsertShopItems(items) {
    if (!state.user || !items.length) {
      persistCurrentStateFallback();
      return;
    }
    const payload = items.map((i) => ({
      id: i.id,
      name: i.name,
      amount: i.amount === null || i.amount === "" ? null : Number(i.amount),
      unit: i.unit || "",
      checked: Boolean(i.checked),
      aisle: i.aisle || guessAisle(i.name),
      is_manual: Boolean(i.is_manual),
      updated_at: new Date().toISOString()
    }));
    const { error } = await sb.from("shopping_list_items").upsert(payload);
    if (error) showToast(`Listen-Sync-Fehler: ${error.message}`, "warn");
    saveOfflineSnapshot();
  }

  async function deleteShopItems(ids) {
    if (!state.user || !ids.length) {
      persistCurrentStateFallback();
      return;
    }
    const { error } = await sb.from("shopping_list_items").delete().in("id", ids);
    if (error) showToast(`Löschfehler: ${error.message}`, "warn");
    saveOfflineSnapshot();
  }

  // =========================================================================
  // Navigation & Rendering
  // =========================================================================
  function showView(view) {
    const views = ["dashboard", "planner", "detail", "shopping", "categories"];
    views.forEach((id) => {
      const sec = document.getElementById("view-" + id);
      if (sec) sec.style.display = id === view ? "block" : "none";
      document.getElementById("nav-" + id)?.classList.toggle("active", id === view);
      document.getElementById("mnav-" + id)?.classList.toggle("active", id === view);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === "dashboard") renderDashboard();
    if (view === "planner") renderPlanner();
    if (view === "shopping") renderShoppingList();
    if (view === "categories") renderCategoriesManage();
  }

  function renderAll() {
    const openCount = state.shoppingList.filter((i) => !i.checked).length;
    document.getElementById("shop-count").textContent = openCount;
    document.getElementById("mshop-count").textContent = openCount;
    renderDashboard();
    renderPlanner();
    renderShoppingList();
    renderCategoriesManage();
  }

  function getFilteredRecipes() {
    const q = (document.getElementById("search-input")?.value || "").trim().toLowerCase();
    const list = state.recipes.filter((r) => {
      if (state.onlyFavorites && !r.is_favorite) return false;
      if (state.onlyQuick && (totalMinutes(r) === 0 || totalMinutes(r) > 25)) return false;
      if (state.onlyLowCarb && (r.carbs_eu_g === null || r.carbs_eu_g === undefined || Number(r.carbs_eu_g) > 20)) return false;
      if (state.selectedFilterCats.size > 0 && ![...state.selectedFilterCats].every((cid) => (r.category_ids || []).includes(cid))) {
        return false;
      }
      if (!q) return true;
      const catNames = (r.category_ids || [])
        .map((cid) => state.categories.find((c) => c.id === cid)?.name || "")
        .join(" ");
      const ingText = (r.ingredients || []).map((i) => i.name || "").join(" ");
      const haystack = `${r.title} ${r.summary || ""} ${r.family_note || ""} ${catNames} ${ingText}`.toLowerCase();
      return haystack.includes(q);
    });

    const sort = state.sortBy;
    list.sort((a, b) => {
      if (sort === "fastest") return (totalMinutes(a) || 9999) - (totalMinutes(b) || 9999);
      if (sort === "rating") return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      if (sort === "most_cooked") return (Number(b.cook_count) || 0) - (Number(a.cook_count) || 0);
      if (sort === "kcal") return (Number(a.kcal_per_serving) || 99999) - (Number(b.kcal_per_serving) || 99999);
      if (sort === "carbs") return (a.carbs_eu_g ?? 9999) - (b.carbs_eu_g ?? 9999);
      if (sort === "title") return (a.title || "").localeCompare(b.title || "", "de");
      return String(b.created_at || "").localeCompare(String(a.created_at || ""));
    });
    return list;
  }

  function renderDashboard() {
    const catBar = document.getElementById("category-filter-bar");
    catBar.innerHTML =
      `<button type="button" class="cat-pill ${state.selectedFilterCats.size === 0 ? "selected" : ""}" data-cat-clear="1">Alle (${state.recipes.length})</button>` +
      state.categories
        .map(
          (c) => `<button type="button" class="cat-pill ${state.selectedFilterCats.has(c.id) ? "selected" : ""}" data-cat-id="${esc(c.id)}">${esc(c.name)}</button>`
        )
        .join("");

    const filtered = getFilteredRecipes();
    document.getElementById("multi-export-btn").style.display = state.multiSelectedRecipes.size > 0 ? "inline-flex" : "none";
    document.getElementById("multi-count").textContent = state.multiSelectedRecipes.size;

    const grid = document.getElementById("recipe-grid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state"><h3>Keine Rezepte gefunden</h3><p>Passe die Suche oder Filter an — oder importiere ein neues Rezept.</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((r) => {
        const sel = state.multiSelectedRecipes.has(r.id);
        const fav = Boolean(r.is_favorite);
        const mins = totalMinutes(r);
        const catNames = (r.category_ids || [])
          .map((cid) => state.categories.find((c) => c.id === cid)?.name)
          .filter(Boolean);
        const stars = r.rating ? "★".repeat(r.rating) + "☆".repeat(5 - r.rating) : "";
        return `<article class="card ${sel ? "multi-selected" : ""}">
          <div class="card-img-wrap" data-open-recipe="${esc(r.id)}">
            ${renderRecipeMedia(r.image_url, r.title, "", r.image_position)}
            <button type="button" class="card-fav-btn ${fav ? "is-fav" : ""}" data-fav-id="${esc(r.id)}" aria-label="${fav ? "Aus Favoriten entfernen" : "Als Favorit markieren"}">${fav ? "★" : "☆"}</button>
            <button type="button" class="card-select-badge" data-multi-id="${esc(r.id)}">${sel ? "✓ Liste" : "+ Liste"}</button>
          </div>
          <div class="card-body">
            <h2 class="card-title serif" data-open-recipe="${esc(r.id)}">${esc(r.title)}</h2>
            <div class="card-meta">
              <span>${mins ? mins + " Min." : "– Min."}</span>
              <span>•</span>
              <span>${r.kcal_per_serving ?? "–"} kcal</span>
              <span>•</span>
              <span>${r.carbs_eu_g ?? "–"} g KH</span>
              ${stars ? `<span class="card-rating" aria-label="Bewertung ${r.rating} von 5">${stars}</span>` : ""}
            </div>
            <div class="card-tags">${catNames.map((n) => `<span class="tag">${esc(n)}</span>`).join("")}</div>
            <div class="card-footer">
              <button type="button" class="ghost-btn" style="color:var(--firuzeh); font-weight:600; padding-left:0;" data-open-recipe="${esc(r.id)}">Öffnen →</button>
              <button type="button" class="ghost-btn" data-edit-recipe="${esc(r.id)}">Bearbeiten</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderPlanner() {
    const grid = document.getElementById("week-grid");
    const summaryEl = document.getElementById("week-summary");
    let totalMeals = 0;
    let totalKcal = 0;
    let daysWithKcal = new Set();

    DAYS.forEach((day) => {
      SLOTS.forEach((slot) => {
        const entry = state.weekPlan[day]?.[slot.key];
        if (!entry?.recipe_id) return;
        const r = state.recipes.find((x) => x.id === entry.recipe_id);
        if (!r) return;
        totalMeals++;
        if (r.kcal_per_serving) {
          totalKcal += Number(r.kcal_per_serving);
          daysWithKcal.add(day);
        }
      });
    });

    const avgKcal = daysWithKcal.size ? Math.round(totalKcal / daysWithKcal.size) : 0;
    summaryEl.innerHTML = `
      <div class="summary-chip">Geplante Mahlzeiten: <strong>${totalMeals}</strong></div>
      ${avgKcal ? `<div class="summary-chip">Ø kcal / geplantem Tag (pro Port.): <strong>${avgKcal} kcal</strong></div>` : ""}
    `;

    grid.innerHTML = DAYS.map((day) => {
      const slotsHtml = SLOTS.map((slot) => {
        const entry = state.weekPlan[day]?.[slot.key];
        const selId = entry?.recipe_id || "";
        const rec = state.recipes.find((x) => x.id === selId);
        const serv = entry?.servings || Number(rec?.base_servings) || 4;
        const opts =
          `<option value="">— Kein Gericht —</option>` +
          state.recipes
            .map((r) => `<option value="${esc(r.id)}" ${r.id === selId ? "selected" : ""}>${esc(r.title)}</option>`)
            .join("");
        return `<div class="day-slot">
          <div class="day-slot-head">
            <span>${esc(slot.label)}</span>
            ${rec ? `<button type="button" class="ghost-btn" style="min-height:24px; padding:0; color:var(--firuzeh);" data-open-recipe="${esc(rec.id)}">Öffnen →</button>` : ""}
          </div>
          <select class="day-select" data-plan-day="${esc(day)}" data-plan-slot="${esc(slot.key)}" aria-label="${esc(day)} ${esc(slot.label)}">${opts}</select>
          ${rec ? `<div class="day-slot-foot">
            <label class="mini-servings">
              <span>Portionen:</span>
              <input type="number" min="1" step="1" value="${esc(serv)}" data-plan-servings-day="${esc(day)}" data-plan-servings-slot="${esc(slot.key)}" />
            </label>
            <span style="font-size:0.74rem; color:var(--muted);">${totalMinutes(rec) ? totalMinutes(rec) + " Min." : ""}</span>
          </div>` : ""}
        </div>`;
      }).join("");
      return `<div class="day-card"><div class="day-title"><span>${esc(day)}</span></div>${slotsHtml}</div>`;
    }).join("");
  }

  async function setDayPlan(day, slot, recipeId, servings) {
    if (!state.weekPlan[day]) state.weekPlan[day] = {};
    if (!recipeId) {
      delete state.weekPlan[day][slot];
      if (state.user) {
        const { error } = await sb.from("meal_plan_entries").delete().eq("day_of_week", day).eq("slot", slot);
        if (error) showToast(`Wochenplan-Fehler: ${error.message}`, "warn");
        saveOfflineSnapshot();
      } else {
        saveLocalState();
      }
      renderPlanner();
      return;
    }

    const rec = state.recipes.find((x) => x.id === recipeId);
    const serv = Number(servings) > 0 ? Number(servings) : Number(rec?.base_servings) || 4;
    state.weekPlan[day][slot] = { recipe_id: recipeId, servings: serv };

    if (state.user && isUuid(recipeId)) {
      const { error } = await sb.from("meal_plan_entries").upsert(
        { day_of_week: day, slot, recipe_id: recipeId, servings: serv, updated_at: new Date().toISOString() },
        { onConflict: "day_of_week,slot" }
      );
      if (error) showToast(`Wochenplan-Sync-Fehler: ${error.message}`, "warn");
      saveOfflineSnapshot();
    } else {
      saveLocalState();
    }
    renderPlanner();
  }

  function openRecipe(id) {
    const r = state.recipes.find((x) => x.id === id);
    if (!r) return;
    state.currentRecipeId = r.id;
    loadCookProgress(r);
    renderDetail();
    showView("detail");
  }

  function getCurrentRecipe() {
    return state.recipes.find((r) => r.id === state.currentRecipeId) || null;
  }

  function renderDetail() {
    const r = getCurrentRecipe();
    if (!r) return;
    const favBtn = document.getElementById("detail-fav-btn");
    favBtn.textContent = r.is_favorite ? "★ Favorit" : "☆ Favorit";
    favBtn.style.color = r.is_favorite ? "var(--copper)" : "";
    favBtn.style.borderColor = r.is_favorite ? "var(--copper)" : "";

    const baseServ = Number(r.base_servings) || 4;
    const factor = state.currentServings / baseServ;
    const catNames = (r.category_ids || [])
      .map((cid) => state.categories.find((c) => c.id === cid)?.name)
      .filter(Boolean);
    const mins = totalMinutes(r);
    const lastCooked = r.last_cooked_at
      ? new Date(r.last_cooked_at).toLocaleDateString("de-DE")
      : "noch nie";
    const srcSafe = safeUrl(r.source_url);

    const starsHtml = [1, 2, 3, 4, 5]
      .map((n) => `<button type="button" class="star-btn ${(r.rating || 0) >= n ? "filled" : ""}" data-rate="${n}" aria-label="${n} von 5 Sternen">★</button>`)
      .join("");

    const ingsHtml = (r.ingredients || [])
      .map((i, idx) => {
        const checked = state.checkedIngs.has(idx);
        const qty = i.amount ? formatDisplayUnit((Number(i.amount) || 0) * factor, i.unit || "") : (i.unit || "");
        const pantry = isPantryBasic(i.name);
        return `<li class="${checked ? "checked-ing" : ""}" data-check-ing="${idx}">
          <input type="checkbox" ${checked ? "checked" : ""} aria-label="${esc(i.name)} abhaken" style="width:18px; height:18px; accent-color:var(--firuzeh);" />
          <span class="ing-qty">${esc(qty)}</span>
          <span>${esc(i.name)}</span>
          ${pantry ? `<span class="ing-pantry-badge">Vorrat</span>` : ""}
        </li>`;
      })
      .join("");

    const stepsHtml = (r.steps || [])
      .map((s, idx) => {
        const done = state.doneSteps.has(idx);
        const active = idx === state.activeStepIdx;
        const timerMin = Number(s.timer_minutes) || 0;
        return `<div class="step-card ${active ? "active" : ""} ${done ? "done" : ""}" data-select-step="${idx}">
          <div class="step-num">Schritt ${idx + 1} von ${r.steps.length} ${done ? "— ERLEDIGT" : ""}</div>
          ${s.title ? `<div class="step-title serif">${esc(s.title)}</div>` : ""}
          <div class="step-text">${formatInlineSteps(s.text, factor)}</div>
          <div class="step-actions no-print">
            ${timerMin > 0 ? `<button type="button" class="secondary-btn" data-start-timer="${timerMin}" data-timer-label="${esc(s.title || "Schritt " + (idx + 1))}">⏱ Timer (${timerMin}:00 Min.)</button>` : ""}
            <button type="button" class="primary-btn" data-toggle-step="${idx}">${done ? "Wieder öffnen" : "Erledigt →"}</button>
          </div>
        </div>`;
      })
      .join("");

    document.getElementById("detail-content").innerHTML = `
      <div class="panel">
        <div class="detail-photo-wrap">${renderRecipeMedia(r.image_url, r.title, "detail-photo", r.image_position)}</div>
        <h1 style="font-size:1.9rem; margin-bottom:0.3rem; line-height:1.15;">${esc(r.title)}</h1>
        <div style="font-size:0.82rem; color:var(--firuzeh); margin-bottom:0.65rem;">
          ${esc(catNames.join("  •  "))}
          ${mins ? ` <span>(${mins} Min. gesamt${r.prep_minutes ? `: ${r.prep_minutes} Vorb.` : ""}${r.cook_minutes ? ` / ${r.cook_minutes} Kochz.` : ""})</span>` : ""}
        </div>
        <p style="font-size:0.93rem; color:var(--muted);">${esc(r.summary || "")}</p>
        ${srcSafe ? `<p style="margin-top:0.45rem; font-size:0.81rem;"><a href="${esc(srcSafe)}" target="_blank" rel="noopener noreferrer" style="color:var(--firuzeh);">Originalrezept öffnen ↗</a></p>` : ""}

        <div class="rating-bar no-print">
          <div class="star-group" role="group" aria-label="Familien-Bewertung">${starsHtml}</div>
          <button type="button" class="pill-btn" id="mark-cooked-btn">✓ Heute gekocht</button>
          <div class="cook-meta-line" style="width:100%;">Zuletzt gekocht: ${esc(lastCooked)} • ${r.cook_count || 0}× zubereitet</div>
        </div>

        <div class="notes-box">
          <strong>Familien-Notiz:</strong> ${r.family_note ? esc(r.family_note) : `<span style="color:var(--muted);">Noch keine Notiz hinterlegt.</span>`}
          <div class="notes-inline-edit no-print">
            <input type="text" id="inline-note-input" value="${esc(r.family_note || "")}" placeholder="Notiz ergänzen (z. B. weniger Salz)..." aria-label="Familien-Notiz bearbeiten" />
            <button type="button" class="secondary-btn" style="min-height:36px; padding:0 0.7rem;" id="inline-note-save-btn">OK</button>
          </div>
        </div>

        <div style="font-size:0.74rem; color:var(--muted); margin-top:0.85rem;">Nährwerte pro Portion (EU-Standard, verwertbare KH)</div>
        <div class="nutri-grid">
          <div class="nutri-box"><div class="nutri-val">${r.kcal_per_serving ?? "–"}</div><div class="nutri-lbl">kcal</div></div>
          <div class="nutri-box"><div class="nutri-val">${r.protein_g ?? "–"} g</div><div class="nutri-lbl">Protein</div></div>
          <div class="nutri-box"><div class="nutri-val">${r.carbs_eu_g ?? "–"} g</div><div class="nutri-lbl">KH (EU)</div></div>
          <div class="nutri-box"><div class="nutri-val">${r.fat_g ?? "–"} g</div><div class="nutri-lbl">Fett</div></div>
        </div>
        ${r.fiber_g !== null && r.fiber_g !== undefined ? `<div style="font-size:0.76rem; color:var(--muted); margin-top:-0.5rem;">inkl. ${fmtNum(r.fiber_g)} g Ballaststoffe / Portion</div>` : ""}

        <div class="scaler no-print">
          <span style="font-size:0.92rem; font-weight:600;">Portionen</span>
          <div class="scaler-controls">
            <button type="button" class="scaler-btn" id="scale-dec-btn" aria-label="Weniger Portionen">−</button>
            <span style="font-weight:700; color:var(--copper); min-width:66px; text-align:center;">${esc(fmtNum(state.currentServings))} Pers.</span>
            <button type="button" class="scaler-btn" id="scale-inc-btn" aria-label="Mehr Portionen">+</button>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.9rem;">
          <h2 style="font-size:1.3rem;">Zutaten</h2>
          ${(state.checkedIngs.size > 0 || state.doneSteps.size > 0) ? `<button type="button" class="ghost-btn no-print" id="reset-progress-btn">Reset</button>` : ""}
        </div>
        <ul class="ing-list">${ingsHtml || `<li style="color:var(--muted);">Keine Zutaten hinterlegt.</li>`}</ul>

        <div style="display:flex; flex-direction:column; gap:0.55rem;" class="no-print">
          <button type="button" class="primary-btn" id="detail-add-shop-btn">Zur Einkaufsliste hinzufügen</button>
          <button type="button" class="secondary-btn" id="detail-reminders-btn">Direkt an Apple Erinnerungen</button>
        </div>
      </div>

      <div class="panel">
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:0.5rem; flex-wrap:wrap; margin-bottom:1rem;">
          <div>
            <h2 style="font-size:1.75rem;">Zubereitung</h2>
            <p style="font-size:0.84rem; color:var(--muted);">Mengen im Text passen sich live an ${esc(fmtNum(state.currentServings))} Personen an.</p>
          </div>
          <span style="font-size:0.82rem; color:var(--firuzeh); font-weight:600;">${state.doneSteps.size} / ${(r.steps || []).length} erledigt</span>
        </div>
        ${stepsHtml || `<p style="color:var(--muted);">Keine Schritte hinterlegt.</p>`}
      </div>
    `;
  }

  // =========================================================================
  // Fullscreen Step-by-Step Cook Mode (iPad optimized + swipe)
  // =========================================================================
  function openCookMode() {
    const r = getCurrentRecipe();
    if (!r || !(r.steps || []).length) {
      showToast("Dieses Rezept hat noch keine Zubereitungsschritte.", "warn");
      return;
    }
    if (!state.wakeRequested && "wakeLock" in navigator) {
      state.wakeRequested = true;
      requestWakeLock();
    }
    renderCookMode();
    openDialog("cook-modal");
  }

  function renderCookMode() {
    const r = getCurrentRecipe();
    if (!r) return;
    const steps = r.steps || [];
    const idx = Math.max(0, Math.min(state.activeStepIdx, steps.length - 1));
    state.activeStepIdx = idx;
    const s = steps[idx];
    const factor = state.currentServings / (Number(r.base_servings) || 4);
    const pct = ((idx + 1) / steps.length) * 100;
    const done = state.doneSteps.has(idx);
    const timerMin = Number(s.timer_minutes) || 0;

    document.getElementById("cook-recipe-title").textContent = r.title;
    document.getElementById("cook-servings-badge").textContent = `${fmtNum(state.currentServings)} Pers.`;
    document.getElementById("cook-progress-fill").style.width = `${pct}%`;

    document.getElementById("cook-stage").innerHTML = `
      <div class="cook-step-label">Schritt ${idx + 1} von ${steps.length} ${done ? "• ERLEDIGT" : ""}</div>
      ${s.title ? `<h2 class="cook-step-title serif">${esc(s.title)}</h2>` : ""}
      <div class="cook-step-body">${formatInlineSteps(s.text, factor)}</div>
    `;

    document.getElementById("cook-center-actions").innerHTML = `
      ${timerMin > 0 ? `<button type="button" class="secondary-btn" data-start-timer="${timerMin}" data-timer-label="${esc(s.title || "Schritt " + (idx + 1))}">⏱ Timer (${timerMin}:00)</button>` : ""}
      <button type="button" class="secondary-btn" id="cook-done-btn">${done ? "Wieder öffnen" : "✓ Erledigt"}</button>
    `;

    document.getElementById("cook-prev-btn").disabled = idx === 0;
    document.getElementById("cook-next-btn").textContent = idx === steps.length - 1 ? "Fertig & Schließen" : "Weiter →";
    saveCookProgress(r.id);
  }

  // =========================================================================
  // Timestamp-based Multi-Timer with Web Audio API Chime
  // =========================================================================
  let timerTickHandle = null;

  function loadTimers() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.timers) || "[]");
      if (Array.isArray(saved)) state.timers = saved;
    } catch { state.timers = []; }
    if (state.timers.length) ensureTimerTicker();
    renderTimers();
  }

  function saveTimers() {
    try { localStorage.setItem(STORAGE_KEYS.timers, JSON.stringify(state.timers)); } catch { /* ignore */ }
  }

  function playChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.5);
      });
    } catch { /* ignore audio errors */ }
  }

  function startTimer(minutes, label) {
    const ms = Math.max(1000, Math.round(Number(minutes) * 60 * 1000));
    state.timers.push({
      id: crypto.randomUUID(),
      label: label || "Timer",
      endsAt: Date.now() + ms,
      remainingMs: ms,
      paused: false,
      finished: false
    });
    saveTimers();
    ensureTimerTicker();
    renderTimers();
    showToast(`Timer gestartet: ${label} (${minutes} Min.)`, "ok");
  }

  function ensureTimerTicker() {
    if (timerTickHandle) return;
    timerTickHandle = setInterval(tickTimers, 500);
  }

  function tickTimers() {
    if (!state.timers.length) {
      clearInterval(timerTickHandle);
      timerTickHandle = null;
      return;
    }
    const now = Date.now();
    let changed = false;
    state.timers.forEach((t) => {
      if (t.paused || t.finished) return;
      const rem = t.endsAt - now;
      if (rem <= 0) {
        t.remainingMs = 0;
        t.finished = true;
        changed = true;
        playChime();
        showToast(`⏰ Timer abgelaufen: ${t.label}`, "warn", 0);
        if ("vibrate" in navigator) navigator.vibrate([200, 100, 200]);
      } else {
        t.remainingMs = rem;
      }
    });
    if (changed) saveTimers();
    renderTimers();
  }

  function fmtTimer(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTimers() {
    const dock = document.getElementById("timer-dock");
    if (!state.timers.length) {
      dock.replaceChildren();
      return;
    }
    dock.innerHTML = state.timers
      .map(
        (t) => `<div class="timer-card ${t.finished ? "finished" : ""}">
          <div class="timer-info">
            <div class="timer-lbl">${esc(t.label)}${t.finished ? " • FERTIG!" : ""}</div>
            <div class="timer-time">${fmtTimer(t.remainingMs)}</div>
          </div>
          ${!t.finished ? `<button type="button" class="icon-btn" data-timer-plus="${esc(t.id)}" title="+1 Minute" aria-label="1 Minute hinzufügen">+1</button>
          <button type="button" class="icon-btn" data-timer-pause="${esc(t.id)}" aria-label="${t.paused ? "Weiter" : "Pause"}">${t.paused ? "▶" : "⏸"}</button>` : ""}
          <button type="button" class="icon-btn" style="color:var(--danger); border-color:var(--danger);" data-timer-stop="${esc(t.id)}" aria-label="Timer schließen">✕</button>
        </div>`
      )
      .join("");
  }

  // =========================================================================
  // Shopping List (Smart Merging, Aisles, Manual Items, Apple Reminders)
  // =========================================================================
  async function mergeIntoShoppingList(items) {
    const changed = [];
    let skippedPantry = 0;

    items.forEach((raw) => {
      const name = String(raw.name || "").trim();
      if (!name) return;
      if (!raw.is_manual && state.settings.skipPantry && isPantryBasic(name)) {
        skippedPantry++;
        return;
      }

      const norm = normalizeUnitAndAmount(raw.amount, raw.unit);
      const ex = state.shoppingList.find((s) => {
        if (s.checked) return false;
        if (s.name.trim().toLowerCase() !== name.toLowerCase()) return false;
        const sn = normalizeUnitAndAmount(s.amount, s.unit);
        return sn.key === norm.key;
      });

      if (ex) {
        const sn = normalizeUnitAndAmount(ex.amount, ex.unit);
        const total = Math.round((sn.amount + norm.amount) * 10) / 10;
        ex.unit = sn.unit || norm.unit;
        ex.amount = total > 0 ? total : null;
        if (!changed.includes(ex)) changed.push(ex);
      } else {
        const newItem = {
          id: crypto.randomUUID(),
          name,
          amount: norm.amount > 0 ? Math.round(norm.amount * 10) / 10 : null,
          unit: norm.unit || "",
          checked: false,
          aisle: raw.aisle || guessAisle(name),
          is_manual: Boolean(raw.is_manual)
        };
        state.shoppingList.push(newItem);
        changed.push(newItem);
      }
    });

    await upsertShopItems(changed);
    renderAll();
    return { added: changed.length, skippedPantry };
  }

  async function addRecipeToShoppingList(r, servings, silent = false) {
    const factor = servings / (Number(r.base_servings) || 4);
    const res = await mergeIntoShoppingList(
      (r.ingredients || []).map((i) => ({
        name: i.name,
        amount: (Number(i.amount) || 0) * factor,
        unit: i.unit || "",
        is_manual: false
      }))
    );
    if (!silent) {
      const hint = res.skippedPantry ? ` (${res.skippedPantry} Vorrats-Basics übersprungen)` : "";
      showToast(`Zutaten auf die Einkaufsliste gesetzt${hint}.`, "ok");
    }
    return res;
  }

  function renderShoppingList() {
    const container = document.getElementById("shopping-list-container");
    const summaryEl = document.getElementById("shop-summary-text");
    const openItems = state.shoppingList.filter((i) => !i.checked);
    const doneItems = state.shoppingList.filter((i) => i.checked);
    summaryEl.textContent = `${openItems.length} offen • ${doneItems.length} erledigt`;

    if (!state.shoppingList.length) {
      container.innerHTML = `<p style="color:var(--muted); padding:1rem 0;">Deine Einkaufsliste ist leer. Füge oben einen Artikel hinzu oder übernimm Zutaten aus einem Rezept bzw. Wochenplan.</p>`;
      return;
    }

    const renderRow = (i) => {
      const qty = formatDisplayUnit(i.amount, i.unit);
      return `<div class="shop-item ${i.checked ? "checked" : ""}">
        <label>
          <input type="checkbox" ${i.checked ? "checked" : ""} data-shop-toggle="${esc(i.id)}" />
          <span>${qty ? `<strong style="color:var(--copper);">${esc(qty)}</strong> ` : ""}${esc(i.name)}</span>
        </label>
        <button type="button" class="icon-btn no-print" style="width:34px; height:34px; font-size:0.85rem;" data-shop-del="${esc(i.id)}" aria-label="${esc(i.name)} entfernen">✕</button>
      </div>`;
    };

    if (!state.shopGrouped) {
      const sorted = state.shoppingList.toSorted((a, b) => Number(a.checked) - Number(b.checked));
      container.innerHTML = sorted.map(renderRow).join("");
      return;
    }

    const groups = new Map();
    AISLES.forEach((a) => groups.set(a, []));
    state.shoppingList.forEach((item) => {
      const aisle = AISLES.includes(item.aisle) ? item.aisle : guessAisle(item.name);
      if (!groups.has(aisle)) groups.set(aisle, []);
      groups.get(aisle).push(item);
    });

    let html = "";
    for (const [aisle, items] of groups.entries()) {
      if (!items.length) continue;
      items.sort((a, b) => Number(a.checked) - Number(b.checked));
      const openInGroup = items.filter((x) => !x.checked).length;
      html += `<div class="aisle-group">
        <div class="aisle-header"><span>${esc(aisle)}</span><span>${openInGroup}/${items.length}</span></div>
        ${items.map(renderRow).join("")}
      </div>`;
    }
    container.innerHTML = html;
  }

  function formatShoppingLines(list, markdown = false) {
    const open = list.filter((i) => !i.checked);
    if (!state.shopGrouped) {
      return open
        .map((i) => `${markdown ? "- [ ] " : ""}${formatDisplayUnit(i.amount, i.unit)} ${i.name}`.replace(/\s+/g, " ").trim())
        .join("\n");
    }
    const out = [];
    AISLES.forEach((aisle) => {
      const items = open.filter((i) => (AISLES.includes(i.aisle) ? i.aisle : guessAisle(i.name)) === aisle);
      if (!items.length) return;
      if (markdown) out.push(`\n## ${aisle}`);
      items.forEach((i) => {
        const line = `${formatDisplayUnit(i.amount, i.unit)} ${i.name}`.replace(/\s+/g, " ").trim();
        out.push(markdown ? `- [ ] ${line}` : line);
      });
    });
    return out.join("\n").trim();
  }

  function triggerAppleReminders(text) {
    if (!text) {
      showToast("Die Liste ist leer.", "warn");
      return;
    }
    const shortcut = encodeURIComponent(state.settings.shortcutName || DEFAULT_SETTINGS.shortcutName);
    window.location.href = `shortcuts://run-shortcut?name=${shortcut}&input=text&text=${encodeURIComponent(text)}`;
  }

  // =========================================================================
  // Categories Management
  // =========================================================================
  function renderCategoriesManage() {
    document.getElementById("categories-manage-list").innerHTML = state.categories
      .map((c) => {
        const count = state.recipes.filter((r) => (r.category_ids || []).includes(c.id)).length;
        return `<div class="shop-item">
          <span>${esc(c.name)} <small style="color:var(--muted);">(${count})</small></span>
          <div style="display:flex; gap:0.45rem;">
            <button type="button" class="secondary-btn" data-cat-rename="${esc(c.id)}">Umbenennen</button>
            <button type="button" class="danger-btn" data-cat-delete="${esc(c.id)}">Löschen</button>
          </div>
        </div>`;
      })
      .join("");
  }

  // =========================================================================
  // Image Optimization & Supabase Storage Upload
  // =========================================================================
  function compressImageToBlob(file, maxWidth = 1000, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const objUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onerror = () => {
        URL.revokeObjectURL(objUrl);
        reject(new Error("Bildformat wird nicht unterstützt."));
      };
      img.onload = () => {
        URL.revokeObjectURL(objUrl);
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("Bildkomprimierung fehlgeschlagen."));
            const dataUrl = canvas.toDataURL("image/jpeg", quality);
            resolve({ blob, dataUrl });
          },
          "image/jpeg",
          quality
        );
      };
      img.src = objUrl;
    });
  }

  async function uploadImageToStorage(blob, recipeId) {
    const filePath = `${recipeId}-${Date.now()}.jpg`;
    const { error } = await sb.storage
      .from("recipe-images")
      .upload(filePath, blob, { contentType: "image/jpeg", upsert: true });
    if (error) throw error;
    const { data } = sb.storage.from("recipe-images").getPublicUrl(filePath);
    return data.publicUrl;
  }

  // =========================================================================
  // Gemini AI Helper (Server Edge Function Proxy -> Local Key Fallback)
  // =========================================================================
  async function callGemini({ prompt, jsonMode = false, images = [] }) {
    // 1. Try authenticated Supabase Edge Function proxy first
    if (state.user) {
      const { data: sessionData } = await sb.auth.getSession();
      const token = sessionData?.session?.access_token;
      if (token) {
        try {
          const res = await fetch(`${SUPABASE_URL}/functions/v1/gemini-proxy`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "apikey": SUPABASE_KEY,
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ prompt, jsonMode, images })
          });
          if (res.ok) {
            const payload = await res.json();
            if (payload.text) return payload.text;
          }
          const errData = await res.json().catch(() => ({}));
          if (errData.code !== "MISSING_SERVER_KEY" && res.status !== 404) {
            throw new Error(errData.error || `KI-Proxy-Fehler (${res.status})`);
          }
        } catch (err) {
          if (!getGeminiKey()) throw err;
        }
      }
    }

    // 2. Fallback to optional local browser Gemini API key
    const apiKey = getGeminiKey();
    if (!apiKey) {
      throw new Error("Bitte Gemini API-Key unter 'Login / KI' hinterlegen (oder GEMINI_API_KEY als Supabase Secret setzen).");
    }

    const parts = [{ text: prompt }];
    for (const img of images) {
      if (img?.base64 && img?.mimeType) {
        parts.push({ inlineData: { mimeType: img.mimeType, data: img.base64 } });
      }
    }
    const body = { contents: [{ parts }] };
    if (jsonMode) body.generationConfig = { responseMimeType: "application/json" };

    const fallbackModels = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.6-flash"];
    let lastErr = "Gemini-API-Fehler";
    for (const model of fallbackModels) {
      const gRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }
      );
      const data = await gRes.json().catch(() => ({}));
      if (gRes.ok) {
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error("Keine Antwort von der KI erhalten.");
        return text;
      }
      lastErr = data?.error?.message || `Gemini-API-Fehler (${gRes.status})`;
      const retryable =
        gRes.status === 429 ||
        gRes.status === 500 ||
        gRes.status === 503 ||
        /high demand|overloaded|unavailable/i.test(lastErr);
      if (!retryable) break;
    }
    throw new Error(lastErr);
  }

  // =========================================================================
  // 3-Way Recipe Import (Text, URL via Edge Function JSON-LD, Photo Vision)
  // =========================================================================
  function switchImportTab(mode) {
    state.importMode = mode;
    ["text", "url", "photo"].forEach((m) => {
      const btn = document.getElementById("tab-" + m);
      btn.classList.toggle("active", m === mode);
      btn.setAttribute("aria-selected", String(m === mode));
      document.getElementById("import-" + m + "-pane").style.display = m === mode ? "block" : "none";
    });
    document.getElementById("import-status").textContent = "";
    document.getElementById("import-status").classList.remove("err");
  }

  function setImportStatus(msg, isErr = false) {
    const el = document.getElementById("import-status");
    el.textContent = msg;
    el.classList.toggle("err", isErr);
  }

  async function runAIImport() {
    let sourceUrl = "";
    let extractedImage = "";
    let inputContent = "";

    if (state.importMode === "text") {
      inputContent = document.getElementById("import-raw-text").value.trim();
      if (!inputContent) return setImportStatus("Bitte zuerst Rezepttext einfügen.", true);
    } else if (state.importMode === "url") {
      const url = document.getElementById("import-url-input").value.trim();
      if (!url) return setImportStatus("Bitte eine gültige Rezept-URL eingeben.", true);
      sourceUrl = url;
      setImportStatus("Lade Rezeptseite & JSON-LD...");
      try {
        const ef = await fetch(`${SUPABASE_URL}/functions/v1/import-recipe`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY },
          body: JSON.stringify({ url })
        });
        const data = await ef.json();
        if (!ef.ok) throw new Error(data.error || "Edge Function Fehler");
        sourceUrl = data.source_url || url;
        extractedImage = safeUrl(data.image_url);
        if (data.jsonld_recipe) {
          inputContent = JSON.stringify(data.jsonld_recipe).slice(0, 22000);
        } else {
          inputContent = `Titel: ${data.title || ""}\nBeschreibung: ${data.summary || ""}\n${data.text || ""}`;
        }
      } catch (err) {
        return setImportStatus(`URL konnte nicht geladen werden (${err.message}). Bitte Text im Tab „Reiner Text“ einfügen.`, true);
      }
    } else {
      if (!state.importPhotos.length) return setImportStatus("Bitte zuerst mindestens ein Rezeptfoto oder einen Screenshot auswählen.", true);
      inputContent = `Extrahiere das vollständige Rezept kombiniert aus den ${state.importPhotos.length} beigefügten Fotos/Screenshots.`;
    }

    setImportStatus("KI analysiert Rezept, Einheiten & EU-Nährwerte...");
    const catList = state.categories.map((c) => c.name).join(", ");
    const prompt = `Extrahiere das Rezept als reines JSON:
{"title":"","summary":"","image_url":"","base_servings":4,"prep_minutes":15,"cook_minutes":20,"kcal_per_serving":400,"protein_g":15,"carbs_eu_g":40,"fiber_g":5,"fat_g":12,"category_names":[],"ingredients":[{"amount":200,"unit":"g","name":""}],"steps":[{"title":"","timer_minutes":0,"text":""}]}.
Regeln:
1) Sprache: Deutsch.
2) carbs_eu_g = EU verwertbare Kohlenhydrate (Net Carbs, ohne Ballaststoffe).
3) US-Einheiten automatisch metrisch umrechnen (cups->g/ml, oz->g, lb->g, tbsp->EL, tsp->TL, °F->°C).
4) In steps.text JEDE Zutat als {{Menge:Einheit:Zutat}} schreiben.
5) Kategorien ausschließlich aus: [${catList}].
6) Wenn ein Foto im JSON-LD vorhanden ist, URL übernehmen.
Eingabe:\n${inputContent}`;

    try {
      const raw = await callGemini({
        prompt,
        jsonMode: true,
        images: state.importMode === "photo" ? state.importPhotos.map((p) => ({ base64: p.base64, mimeType: p.mimeType })) : []
      });
      const parsed = JSON.parse(raw);
      const catIds = (parsed.category_names || [])
        .map((n) => state.categories.find((c) => c.name.toLowerCase() === String(n).toLowerCase())?.id)
        .filter(Boolean);

      const newRec = {
        id: crypto.randomUUID(),
        title: parsed.title || "Importiertes Rezept",
        summary: parsed.summary || "",
        source_url: sourceUrl,
        image_url: safeUrl(extractedImage || parsed.image_url),
        image_position: document.getElementById("import-img-pos")?.value || "50% 50%",
        base_servings: Number(parsed.base_servings) || 4,
        prep_minutes: intOrNull(parsed.prep_minutes),
        cook_minutes: intOrNull(parsed.cook_minutes),
        kcal_per_serving: intOrNull(parsed.kcal_per_serving),
        protein_g: parseDecimal(parsed.protein_g),
        carbs_eu_g: parseDecimal(parsed.carbs_eu_g),
        fiber_g: parseDecimal(parsed.fiber_g),
        fat_g: parseDecimal(parsed.fat_g),
        ingredients: Array.isArray(parsed.ingredients) ? parsed.ingredients : [],
        steps: Array.isArray(parsed.steps) ? parsed.steps : [],
        category_ids: catIds,
        is_favorite: false,
        family_note: "",
        rating: null,
        last_cooked_at: null,
        cook_count: 0,
        created_at: new Date().toISOString()
      };

      const saved = await persistRecipe(newRec, true);
      if (saved) {
        setImportStatus("");
        document.getElementById("import-raw-text").value = "";
        document.getElementById("import-url-input").value = "";
        state.importPhotos = [];
        document.getElementById("import-photo-preview-list").replaceChildren();
        document.getElementById("import-photo-file").value = "";
        closeDialog("import-modal");
        openRecipe(newRec.id);
        showToast("Rezept erfolgreich importiert!", "ok");
      }
    } catch (err) {
      setImportStatus(`Fehler: ${err.message}`, true);
    }
  }

  // =========================================================================
  // Fridge / Resteverwertung
  // =========================================================================
  function runFridgeMatch() {
    const raw = document.getElementById("fridge-input").value;
    const terms = raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    const out = document.getElementById("fridge-results");
    if (!terms.length) {
      document.getElementById("fridge-status").textContent = "Bitte mindestens eine Zutat eingeben.";
      return;
    }
    document.getElementById("fridge-status").textContent = "";

    const matches = state.recipes
      .map((r) => {
        const ings = (r.ingredients || []).map((i) => String(i.name || "").toLowerCase());
        const matched = terms.filter((t) => ings.some((ing) => ing.includes(t)));
        return { recipe: r, matched };
      })
      .filter((x) => x.matched.length > 0)
      .sort((a, b) => b.matched.length - a.matched.length);

    if (!matches.length) {
      out.innerHTML = `<div class="fridge-result-box"><p style="color:var(--muted);">Kein Treffer in deinen eigenen Rezepten — probiere „KI-Idee generieren“!</p></div>`;
      return;
    }

    out.innerHTML = `<div class="fridge-result-box">
      <h3 style="font-size:1.15rem; margin-bottom:0.4rem;">Passende eigene Rezepte</h3>
      ${matches
        .map(
          (m) => `<div class="fridge-match-item">
            <div>
              <strong>${esc(m.recipe.title)}</strong><br/>
              <span class="tag match">${m.matched.length}/${terms.length} Treffer: ${esc(m.matched.join(", "))}</span>
            </div>
            <button type="button" class="secondary-btn" data-fridge-open="${esc(m.recipe.id)}">Öffnen</button>
          </div>`
        )
        .join("")}
    </div>`;
  }

  async function runFridgeAI() {
    const raw = document.getElementById("fridge-input").value.trim();
    const status = document.getElementById("fridge-status");
    if (!raw) {
      status.textContent = "Bitte erst Zutaten eingeben.";
      status.classList.add("err");
      return;
    }
    status.classList.remove("err");
    status.textContent = "KI entwickelt ein schnelles Reste-Rezept...";
    const catList = state.categories.map((c) => c.name).join(", ");
    const prompt = `Erfinde ein alltagstaugliches, familienfreundliches deutsches Rezept mit möglichst genau diesen vorhandenen Zutaten: ${raw} (übliche Basics wie Salz, Pfeffer, Öl erlaubt).
Antworte als reines JSON:
{"title":"","summary":"","base_servings":4,"prep_minutes":10,"cook_minutes":20,"kcal_per_serving":420,"protein_g":18,"carbs_eu_g":35,"fiber_g":6,"fat_g":15,"category_names":[],"ingredients":[{"amount":200,"unit":"g","name":""}],"steps":[{"title":"","timer_minutes":0,"text":""}]}.
Regeln: carbs_eu_g = EU Net Carbs. In steps.text JEDE Zutat als {{Menge:Einheit:Zutat}}. Kategorien aus: [${catList}].`;

    try {
      const text = await callGemini({ prompt, jsonMode: true });
      const parsed = JSON.parse(text);
      const catIds = (parsed.category_names || [])
        .map((n) => state.categories.find((c) => c.name.toLowerCase() === String(n).toLowerCase())?.id)
        .filter(Boolean);
      const rec = {
        id: crypto.randomUUID(),
        ...parsed,
        source_url: "",
        image_url: "",
        category_ids: catIds,
        is_favorite: false,
        family_note: `KI-Resteverwertung aus: ${raw}`,
        rating: null,
        last_cooked_at: null,
        cook_count: 0,
        created_at: new Date().toISOString()
      };
      const saved = await persistRecipe(rec, true);
      if (saved) {
        status.textContent = "";
        closeDialog("fridge-modal");
        openRecipe(rec.id);
        showToast("Neues KI-Rezept gespeichert!", "ok");
      }
    } catch (err) {
      status.classList.add("err");
      status.textContent = `Fehler: ${err.message}`;
    }
  }

  // =========================================================================
  // Recipe Editor
  // =========================================================================
  function switchImgTab(mode) {
    ["upload", "link", "ai"].forEach((m) => {
      document.getElementById("img-tab-" + m).classList.toggle("active", m === mode);
      document.getElementById("img-pane-" + m).style.display = m === mode ? "block" : "none";
    });
  }

  function applyEditorImagePosition(posStr) {
    const { x, y, z } = parseImagePosition(posStr);
    const prev = document.getElementById("ed-img-preview");
    document.getElementById("ed-img-pos-x").value = x;
    document.getElementById("ed-img-pos-y").value = y;
    document.getElementById("ed-img-zoom").value = z === "contain" ? "1" : z;
    state.editorImageContain = z === "contain";
    if (z === "contain") {
      prev.style.objectFit = "contain";
      prev.style.objectPosition = "center";
      prev.style.transform = "none";
    } else {
      prev.style.objectFit = "cover";
      prev.style.objectPosition = `${x}% ${y}%`;
      prev.style.transform = `scale(${z})`;
      prev.style.transformOrigin = `${x}% ${y}%`;
    }
  }

  function updateImgPreview(src) {
    const safe = safeUrl(src);
    state.editorImageUrl = safe;
    const prev = document.getElementById("ed-img-preview");
    const clr = document.getElementById("ed-img-clear-btn");
    const posWrap = document.getElementById("ed-img-pos-wrap");
    if (safe) {
      prev.src = safe;
      prev.style.display = "block";
      clr.style.display = "inline-flex";
      posWrap.style.display = "block";
    } else {
      prev.removeAttribute("src");
      prev.style.display = "none";
      clr.style.display = "none";
      posWrap.style.display = "none";
    }
  }

  function openRecipeEditor(recipe) {
    state.editingRecipeId = recipe ? recipe.id : null;
    state.editorPendingBlob = null;
    document.getElementById("editor-title").textContent = recipe ? "Rezept bearbeiten" : "Neues Rezept anlegen";
    document.getElementById("ed-delete-btn").style.display = recipe ? "inline-flex" : "none";
    document.getElementById("ed-title").value = recipe?.title || "";
    document.getElementById("ed-summary").value = recipe?.summary || "";
    document.getElementById("ed-notes").value = recipe?.family_note || "";
    document.getElementById("ed-source-url").value = recipe?.source_url || "";
    document.getElementById("ed-img").value = recipe?.image_url || "";
    document.getElementById("ed-img-file").value = "";
    document.getElementById("ai-img-status").textContent = "";
    updateImgPreview(recipe?.image_url || "");
    applyEditorImagePosition(recipe?.image_position || "50% 50%");
    switchImgTab("upload");

    document.getElementById("ed-servings").value = recipe?.base_servings ?? 4;
    document.getElementById("ed-prep").value = recipe?.prep_minutes ?? "";
    document.getElementById("ed-cook").value = recipe?.cook_minutes ?? "";
    document.getElementById("ed-kcal").value = recipe?.kcal_per_serving ?? "";
    document.getElementById("ed-protein").value = recipe?.protein_g ?? "";
    document.getElementById("ed-carbs").value = recipe?.carbs_eu_g ?? "";
    document.getElementById("ed-fat").value = recipe?.fat_g ?? "";
    document.getElementById("ed-fiber").value = recipe?.fiber_g ?? "";
    document.getElementById("ed-rating").value = recipe?.rating ?? "";

    document.getElementById("ed-ingredients").value = (recipe?.ingredients || [])
      .map((i) => `${i.amount ?? ""} | ${i.unit || ""} | ${i.name || ""}`)
      .join("\n");
    document.getElementById("ed-steps").value = (recipe?.steps || [])
      .map((s) => `${s.title || ""} | ${s.timer_minutes || 0} | ${s.text || ""}`)
      .join("\n");

    const activeCats = new Set(recipe?.category_ids || []);
    document.getElementById("ed-categories").innerHTML = state.categories
      .map((c) => `<label class="cat-pill"><input type="checkbox" value="${esc(c.id)}" ${activeCats.has(c.id) ? "checked" : ""} /> ${esc(c.name)}</label>`)
      .join("");

    openDialog("editor-modal");
  }

  async function saveRecipeEditor() {
    const existing = state.editingRecipeId ? state.recipes.find((r) => r.id === state.editingRecipeId) : null;
    const id = existing ? existing.id : crypto.randomUUID();
    let imgUrl = state.editorImageUrl || document.getElementById("ed-img").value.trim();

    if (state.editorPendingBlob && state.user) {
      try {
        imgUrl = await uploadImageToStorage(state.editorPendingBlob, isUuid(id) ? id : crypto.randomUUID());
      } catch (err) {
        showToast(`Foto-Upload fehlgeschlagen (${err.message}), nutze lokalen Fallback.`, "warn");
      }
    }

    const catIds = [...document.querySelectorAll("#ed-categories input:checked")].map((el) => el.value);
    const ingredients = document
      .getElementById("ed-ingredients")
      .value.split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const [a, u, n] = l.split("|").map((s) => s.trim());
        return { amount: parseDecimal(a) ?? 0, unit: u || "", name: n || "" };
      });
    const steps = document
      .getElementById("ed-steps")
      .value.split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const parts = l.split("|").map((s) => s.trim());
        const t = parts[0] || "";
        const m = intOrNull(parts[1]) ?? 0;
        const txt = parts.slice(2).join(" | ") || t || "";
        return { title: t, timer_minutes: m, text: txt };
      });

    const posX = document.getElementById("ed-img-pos-x").value || "50";
    const posY = document.getElementById("ed-img-pos-y").value || "50";
    const posZ = state.editorImageContain ? "contain" : (document.getElementById("ed-img-zoom").value || "1");

    const rec = {
      id,
      title: document.getElementById("ed-title").value.trim() || "Unbenannt",
      summary: document.getElementById("ed-summary").value.trim(),
      family_note: document.getElementById("ed-notes").value.trim(),
      source_url: safeUrl(document.getElementById("ed-source-url").value.trim()),
      image_url: safeUrl(imgUrl),
      image_position: `${posX}% ${posY}% ${posZ}`,
      base_servings: parseDecimal(document.getElementById("ed-servings").value) || 4,
      prep_minutes: intOrNull(document.getElementById("ed-prep").value),
      cook_minutes: intOrNull(document.getElementById("ed-cook").value),
      kcal_per_serving: intOrNull(document.getElementById("ed-kcal").value),
      protein_g: parseDecimal(document.getElementById("ed-protein").value),
      carbs_eu_g: parseDecimal(document.getElementById("ed-carbs").value),
      fat_g: parseDecimal(document.getElementById("ed-fat").value),
      fiber_g: parseDecimal(document.getElementById("ed-fiber").value),
      rating: intOrNull(document.getElementById("ed-rating").value),
      is_favorite: existing ? Boolean(existing.is_favorite) : false,
      last_cooked_at: existing?.last_cooked_at || null,
      cook_count: existing?.cook_count || 0,
      created_at: existing?.created_at || new Date().toISOString(),
      ingredients,
      steps,
      category_ids: catIds
    };

    const ok = await persistRecipe(rec, !existing);
    if (ok) {
      state.editorPendingBlob = null;
      closeDialog("editor-modal");
      openRecipe(rec.id);
      showToast(existing ? "Rezept aktualisiert." : "Neues Rezept gespeichert.", "ok");
    }
  }

  async function runAIImageSearch() {
    const title = document.getElementById("ed-title").value.trim();
    const status = document.getElementById("ai-img-status");
    if (!title) {
      status.textContent = "Bitte zuerst Titel eingeben.";
      return;
    }
    status.textContent = "Suche Foto...";
    let query = title;
    try {
      try {
        const q = (await callGemini({ prompt: `Gib nur 2-3 englische Suchbegriffe für ein Foto dieses Gerichts: ${title}` })).trim();
        if (q) query = q;
      } catch {
        // Fallback to raw recipe title on Wikimedia
      }
      const wRes = await fetch(
        `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query + " food dish")}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&origin=*`
      );
      const wData = await wRes.json();
      const pages = Object.values(wData.query?.pages || {});
      const found = pages
        .map((p) => p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url)
        .find((u) => u && /\.(jpg|jpeg|png|webp)(\?|$)/i.test(u));
      if (found) {
        state.editorPendingBlob = null;
        document.getElementById("ed-img").value = found;
        updateImgPreview(found);
        status.textContent = "Foto gefunden!";
      } else {
        status.textContent = "Kein Foto gefunden.";
      }
    } catch (err) {
      status.textContent = `Fehler: ${err.message}`;
    }
  }

  // =========================================================================
  // Settings, Auth & JSON Backup
  // =========================================================================
  function switchSettingsTab(mode) {
    ["account", "kitchen", "backup"].forEach((m) => {
      document.getElementById("stab-" + m).classList.toggle("active", m === mode);
      document.getElementById("stab-" + m).setAttribute("aria-selected", String(m === mode));
      document.getElementById("settings-pane-" + m).style.display = m === mode ? "block" : "none";
    });
    if (mode === "backup") {
      document.getElementById("backup-stats-text").textContent =
        `Aktuell: ${state.recipes.length} Rezepte, ${state.categories.length} Kategorien, ${state.shoppingList.length} Einkaufslisten-Einträge.`;
    }
  }

  function populateSettingsInputs() {
    document.getElementById("gemini-key-input").value = getGeminiKey();
    document.getElementById("pantry-basics-input").value = state.settings.pantryBasics.join(", ");
    document.getElementById("skip-pantry-toggle").checked = Boolean(state.settings.skipPantry);
    document.getElementById("shortcut-name-input").value = state.settings.shortcutName || DEFAULT_SETTINGS.shortcutName;
    updateStatusUI();
  }

  async function saveSettings() {
    const keyVal = document.getElementById("gemini-key-input").value.trim();
    if (keyVal) localStorage.setItem(STORAGE_KEYS.geminiKey, keyVal);
    else localStorage.removeItem(STORAGE_KEYS.geminiKey);

    state.settings = {
      pantryBasics: document.getElementById("pantry-basics-input").value.split(",").map((s) => s.trim()).filter(Boolean),
      skipPantry: document.getElementById("skip-pantry-toggle").checked,
      shortcutName: document.getElementById("shortcut-name-input").value.trim() || DEFAULT_SETTINGS.shortcutName
    };
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));

    if (state.user) {
      const { error } = await sb.from("app_settings").upsert({
        key: "kitchen",
        value: state.settings,
        updated_at: new Date().toISOString()
      });
      if (error) showToast(`Einstellungs-Sync-Fehler: ${error.message}`, "warn");
      saveOfflineSnapshot();
    }
    closeDialog("settings-modal");
    if (state.currentRecipeId) renderDetail();
    showToast("Einstellungen gespeichert.", "ok");
  }

  function exportBackupJson() {
    const data = {
      app: "Reyhun's Cuisine",
      exportedAt: new Date().toISOString(),
      version: 2,
      categories: state.categories,
      recipes: state.recipes,
      shoppingList: state.shoppingList,
      weekPlan: state.weekPlan,
      settings: state.settings
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reyhuns-cuisine-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("JSON-Backup heruntergeladen.", "ok");
  }

  async function importBackupJson(file) {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (!Array.isArray(data.recipes)) throw new Error("Ungültiges Backup-Format (recipes fehlt).");
      const ok = await confirmDialog(
        `${data.recipes.length} Rezepte und ${(data.categories || []).length} Kategorien aus dem Backup übernehmen?`,
        "Importieren",
        "Backup einspielen"
      );
      if (!ok) return;

      if (Array.isArray(data.categories)) state.categories = data.categories;
      state.recipes = data.recipes.map(hydrateLocalMeta);
      if (Array.isArray(data.shoppingList)) state.shoppingList = data.shoppingList;
      if (data.weekPlan) state.weekPlan = normalizeWeekPlan(data.weekPlan);
      if (data.settings) state.settings = { ...DEFAULT_SETTINGS, ...data.settings };

      if (state.user) {
        for (const c of state.categories) {
          if (isUuid(c.id)) await sb.from("categories").upsert({ id: c.id, name: c.name, slug: c.slug || c.name.toLowerCase() });
        }
        for (const r of state.recipes) await persistRecipe(r, false);
        await upsertShopItems(state.shoppingList);
        saveOfflineSnapshot();
      } else {
        saveLocalState();
      }
      renderAll();
      closeDialog("settings-modal");
      showToast("Backup erfolgreich importiert!", "ok");
    } catch (err) {
      showToast(`Backup-Fehler: ${err.message}`, "error");
    }
  }

  // =========================================================================
  // Event Wiring (Delegation — zero fragile inline onclick handlers!)
  // =========================================================================
  function bindEvents() {
    // Populate aisle dropdown
    document.getElementById("shop-add-aisle").innerHTML =
      `<option value="">Auto-Abteilung</option>` +
      AISLES.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join("");

    // Header & nav
    document.getElementById("brand-btn").addEventListener("click", () => showView("dashboard"));
    document.getElementById("wake-btn").addEventListener("click", toggleWakeLock);
    document.getElementById("theme-btn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(next);
    });
    document.getElementById("settings-open-btn").addEventListener("click", () => {
      populateSettingsInputs();
      openDialog("settings-modal");
    });
    document.getElementById("import-open-btn").addEventListener("click", () => openDialog("import-modal"));
    document.getElementById("new-recipe-btn").addEventListener("click", () => openRecipeEditor(null));
    document.getElementById("fridge-open-btn").addEventListener("click", () => openDialog("fridge-modal"));

    // Dashboard filters & search
    document.getElementById("search-input").addEventListener("input", renderDashboard);
    document.getElementById("sort-select").addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderDashboard();
    });
    document.getElementById("fav-filter-btn").addEventListener("click", (e) => {
      state.onlyFavorites = !state.onlyFavorites;
      e.currentTarget.classList.toggle("active-filter", state.onlyFavorites);
      e.currentTarget.setAttribute("aria-pressed", String(state.onlyFavorites));
      renderDashboard();
    });
    document.getElementById("quick-filter-btn").addEventListener("click", (e) => {
      state.onlyQuick = !state.onlyQuick;
      e.currentTarget.classList.toggle("active-filter", state.onlyQuick);
      e.currentTarget.setAttribute("aria-pressed", String(state.onlyQuick));
      renderDashboard();
    });
    document.getElementById("lowcarb-filter-btn").addEventListener("click", (e) => {
      state.onlyLowCarb = !state.onlyLowCarb;
      e.currentTarget.classList.toggle("active-filter", state.onlyLowCarb);
      e.currentTarget.setAttribute("aria-pressed", String(state.onlyLowCarb));
      renderDashboard();
    });
    document.getElementById("random-recipe-btn").addEventListener("click", () => {
      const pool = getFilteredRecipes();
      if (!pool.length) return showToast("Keine passenden Rezepte vorhanden.", "warn");
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openRecipe(pick.id);
    });
    document.getElementById("multi-export-btn").addEventListener("click", async () => {
      for (const id of state.multiSelectedRecipes) {
        const r = state.recipes.find((x) => x.id === id);
        if (r) await addRecipeToShoppingList(r, Number(r.base_servings) || 4, true);
      }
      state.multiSelectedRecipes.clear();
      showToast("Ausgewählte Rezepte zur Liste hinzugefügt.", "ok");
      showView("shopping");
    });

    // Global delegated clicks
    document.addEventListener("click", async (e) => {
      const viewBtn = e.target.closest("[data-view]");
      if (viewBtn) {
        showView(viewBtn.dataset.view);
        return;
      }

      const closeBtn = e.target.closest("[data-close-dialog]");
      if (closeBtn) {
        closeDialog(closeBtn.dataset.closeDialog);
        return;
      }

      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        e.stopPropagation();
        const r = state.recipes.find((x) => x.id === favBtn.dataset.favId);
        if (r) await patchRecipeMeta(r.id, { is_favorite: !r.is_favorite });
        return;
      }

      const multiBtn = e.target.closest("[data-multi-id]");
      if (multiBtn) {
        e.stopPropagation();
        const id = multiBtn.dataset.multiId;
        state.multiSelectedRecipes.has(id) ? state.multiSelectedRecipes.delete(id) : state.multiSelectedRecipes.add(id);
        renderDashboard();
        return;
      }

      const editBtn = e.target.closest("[data-edit-recipe]");
      if (editBtn) {
        const r = state.recipes.find((x) => x.id === editBtn.dataset.editRecipe);
        if (r) openRecipeEditor(r);
        return;
      }

      const openBtn = e.target.closest("[data-open-recipe]");
      if (openBtn) {
        openRecipe(openBtn.dataset.openRecipe);
        return;
      }

      const catClear = e.target.closest("[data-cat-clear]");
      if (catClear) {
        state.selectedFilterCats.clear();
        renderDashboard();
        return;
      }

      const catBtn = e.target.closest("[data-cat-id]");
      if (catBtn) {
        const cid = catBtn.dataset.catId;
        state.selectedFilterCats.has(cid) ? state.selectedFilterCats.delete(cid) : state.selectedFilterCats.add(cid);
        renderDashboard();
        return;
      }

      const importTab = e.target.closest("[data-import-tab]");
      if (importTab) {
        switchImportTab(importTab.dataset.importTab);
        return;
      }

      const imgTab = e.target.closest("[data-img-tab]");
      if (imgTab) {
        switchImgTab(imgTab.dataset.imgTab);
        return;
      }

      const sTab = e.target.closest("[data-settings-tab]");
      if (sTab) {
        switchSettingsTab(sTab.dataset.settingsTab);
        return;
      }

      const timerStartBtn = e.target.closest("[data-start-timer]");
      if (timerStartBtn) {
        e.stopPropagation();
        startTimer(Number(timerStartBtn.dataset.startTimer), timerStartBtn.dataset.timerLabel);
        return;
      }

      const timerPlus = e.target.closest("[data-timer-plus]");
      if (timerPlus) {
        const t = state.timers.find((x) => x.id === timerPlus.dataset.timerPlus);
        if (t) {
          t.remainingMs += 60000;
          if (!t.paused) t.endsAt += 60000;
          saveTimers();
          renderTimers();
        }
        return;
      }

      const timerPause = e.target.closest("[data-timer-pause]");
      if (timerPause) {
        const t = state.timers.find((x) => x.id === timerPause.dataset.timerPause);
        if (t && !t.finished) {
          if (t.paused) {
            t.paused = false;
            t.endsAt = Date.now() + t.remainingMs;
          } else {
            t.paused = true;
            t.remainingMs = Math.max(0, t.endsAt - Date.now());
          }
          saveTimers();
          renderTimers();
        }
        return;
      }

      const timerStop = e.target.closest("[data-timer-stop]");
      if (timerStop) {
        state.timers = state.timers.filter((x) => x.id !== timerStop.dataset.timerStop);
        saveTimers();
        renderTimers();
        return;
      }

      const fridgeOpen = e.target.closest("[data-fridge-open]");
      if (fridgeOpen) {
        closeDialog("fridge-modal");
        openRecipe(fridgeOpen.dataset.fridgeOpen);
        return;
      }

      const shopDel = e.target.closest("[data-shop-del]");
      if (shopDel) {
        const id = shopDel.dataset.shopDel;
        state.shoppingList = state.shoppingList.filter((i) => i.id !== id);
        await deleteShopItems([id]);
        renderAll();
        return;
      }

      const catRename = e.target.closest("[data-cat-rename]");
      if (catRename) {
        const c = state.categories.find((x) => x.id === catRename.dataset.catRename);
        if (!c) return;
        const next = await promptDialog("Neuer Kategoriename:", c.name, "Kategorie umbenennen");
        if (!next) return;
        c.name = next;
        if (state.user && isUuid(c.id)) {
          const { error } = await sb.from("categories").update({ name: next }).eq("id", c.id);
          if (error) showToast(`Fehler: ${error.message}`, "error");
          saveOfflineSnapshot();
        } else saveLocalState();
        renderAll();
        showToast("Kategorie umbenannt.", "ok");
        return;
      }

      const catDelete = e.target.closest("[data-cat-delete]");
      if (catDelete) {
        const id = catDelete.dataset.catDelete;
        const c = state.categories.find((x) => x.id === id);
        if (!c) return;
        if (!(await confirmDialog(`Kategorie „${c.name}“ löschen?`))) return;
        state.categories = state.categories.filter((x) => x.id !== id);
        if (state.user && isUuid(id)) {
          const { error } = await sb.from("categories").delete().eq("id", id);
          if (error) showToast(`Fehler: ${error.message}`, "error");
          saveOfflineSnapshot();
        } else saveLocalState();
        renderAll();
        showToast("Kategorie gelöscht.");
        return;
      }

      // Detail view delegated controls
      const detail = e.target.closest("#detail-content");
      if (detail && state.currentRecipeId) {
        const r = getCurrentRecipe();
        if (!r) return;
        const rateBtn = e.target.closest("[data-rate]");
        if (rateBtn) {
          await patchRecipeMeta(r.id, { rating: Number(rateBtn.dataset.rate) }, "Bewertung gespeichert.");
          return;
        }
        if (e.target.closest("#mark-cooked-btn")) {
          await patchRecipeMeta(
            r.id,
            { last_cooked_at: new Date().toISOString(), cook_count: (Number(r.cook_count) || 0) + 1 },
            "Als heute gekocht markiert!"
          );
          return;
        }
        if (e.target.closest("#inline-note-save-btn")) {
          const val = document.getElementById("inline-note-input").value.trim();
          await patchRecipeMeta(r.id, { family_note: val }, "Notiz gespeichert.");
          return;
        }
        if (e.target.closest("#scale-dec-btn")) {
          state.currentServings = Math.max(1, state.currentServings - 1);
          saveCookProgress(r.id);
          renderDetail();
          return;
        }
        if (e.target.closest("#scale-inc-btn")) {
          state.currentServings += 1;
          saveCookProgress(r.id);
          renderDetail();
          return;
        }
        if (e.target.closest("#reset-progress-btn")) {
          clearCookProgress(r.id);
          return;
        }
        if (e.target.closest("#detail-add-shop-btn")) {
          await addRecipeToShoppingList(r, state.currentServings);
          return;
        }
        if (e.target.closest("#detail-reminders-btn")) {
          const f = state.currentServings / (Number(r.base_servings) || 4);
          const lines = (r.ingredients || [])
            .filter((i) => !state.settings.skipPantry || !isPantryBasic(i.name))
            .map((i) => `${formatDisplayUnit((Number(i.amount) || 0) * f, i.unit)} ${i.name}`.replace(/\s+/g, " ").trim())
            .join("\n");
          triggerAppleReminders(lines);
          return;
        }
        const ingLi = e.target.closest("[data-check-ing]");
        if (ingLi) {
          const idx = Number(ingLi.dataset.checkIng);
          state.checkedIngs.has(idx) ? state.checkedIngs.delete(idx) : state.checkedIngs.add(idx);
          saveCookProgress(r.id);
          renderDetail();
          return;
        }
        const toggleStep = e.target.closest("[data-toggle-step]");
        if (toggleStep) {
          e.stopPropagation();
          const idx = Number(toggleStep.dataset.toggleStep);
          if (state.doneSteps.has(idx)) {
            state.doneSteps.delete(idx);
          } else {
            state.doneSteps.add(idx);
            if (idx + 1 < (r.steps || []).length) state.activeStepIdx = idx + 1;
          }
          saveCookProgress(r.id);
          renderDetail();
          return;
        }
        const selStep = e.target.closest("[data-select-step]");
        if (selStep) {
          state.activeStepIdx = Number(selStep.dataset.selectStep);
          saveCookProgress(r.id);
          renderDetail();
          return;
        }
      }
    });

    // Broken image fallback to Cloche placeholder
    document.addEventListener("error", (e) => {
      if (e.target?.tagName === "IMG" && e.target.dataset?.fallbackCloche) {
        const wrap = e.target.parentElement;
        if (wrap) {
          const temp = document.createElement("div");
          temp.innerHTML = clocheSvg();
          e.target.replaceWith(temp.firstElementChild);
        }
      }
    }, true);

    // Detail topbar actions
    document.getElementById("detail-fav-btn").addEventListener("click", async () => {
      const r = getCurrentRecipe();
      if (r) await patchRecipeMeta(r.id, { is_favorite: !r.is_favorite });
    });
    document.getElementById("detail-cook-btn").addEventListener("click", openCookMode);
    document.getElementById("detail-print-btn").addEventListener("click", () => window.print());
    document.getElementById("detail-edit-btn").addEventListener("click", () => {
      const r = getCurrentRecipe();
      if (r) openRecipeEditor(r);
    });

    // Cook mode controls & swipe gestures
    document.getElementById("cook-prev-btn").addEventListener("click", () => {
      if (state.activeStepIdx > 0) {
        state.activeStepIdx--;
        renderCookMode();
      }
    });
    document.getElementById("cook-next-btn").addEventListener("click", () => {
      const r = getCurrentRecipe();
      if (!r) return;
      if (state.activeStepIdx + 1 < (r.steps || []).length) {
        state.doneSteps.add(state.activeStepIdx);
        state.activeStepIdx++;
        renderCookMode();
      } else {
        state.doneSteps.add(state.activeStepIdx);
        saveCookProgress(r.id);
        closeDialog("cook-modal");
        showToast("Guten Appetit! Alle Schritte erledigt.", "ok");
      }
    });
    document.getElementById("cook-center-actions").addEventListener("click", (e) => {
      if (e.target.closest("#cook-done-btn")) {
        const idx = state.activeStepIdx;
        state.doneSteps.has(idx) ? state.doneSteps.delete(idx) : state.doneSteps.add(idx);
        renderCookMode();
      }
    });
    let touchStartX = 0;
    const cookStage = document.getElementById("cook-stage");
    cookStage.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    cookStage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const r = getCurrentRecipe();
      if (!r || Math.abs(dx) < 55) return;
      if (dx < 0 && state.activeStepIdx + 1 < (r.steps || []).length) {
        state.activeStepIdx++;
        renderCookMode();
      } else if (dx > 0 && state.activeStepIdx > 0) {
        state.activeStepIdx--;
        renderCookMode();
      }
    }, { passive: true });

    // Planner events
    document.getElementById("week-grid").addEventListener("change", (e) => {
      if (e.target.dataset.planDay && e.target.dataset.planSlot) {
        setDayPlan(e.target.dataset.planDay, e.target.dataset.planSlot, e.target.value);
      } else if (e.target.dataset.planServingsDay) {
        const d = e.target.dataset.planServingsDay;
        const s = e.target.dataset.planServingsSlot;
        const cur = state.weekPlan[d]?.[s];
        if (cur?.recipe_id) setDayPlan(d, s, cur.recipe_id, parseDecimal(e.target.value) || 4);
      }
    });
    document.getElementById("planner-autofill-btn").addEventListener("click", async () => {
      if (!state.recipes.length) return showToast("Füge zuerst Rezepte hinzu.", "warn");
      let filled = 0;
      for (const day of DAYS) {
        for (const slot of ["lunch", "dinner"]) {
          if (!state.weekPlan[day]?.[slot]?.recipe_id) {
            const pick = state.recipes[Math.floor(Math.random() * state.recipes.length)];
            await setDayPlan(day, slot, pick.id, Number(pick.base_servings) || 4);
            filled++;
          }
        }
      }
      showToast(filled ? `${filled} freie Plätze automatisch befüllt.` : "Alle Mittags- und Abend-Slots sind schon belegt.", "ok");
    });
    document.getElementById("planner-export-btn").addEventListener("click", async () => {
      let meals = 0;
      for (const day of DAYS) {
        for (const slot of SLOTS) {
          const entry = state.weekPlan[day]?.[slot.key];
          if (!entry?.recipe_id) continue;
          const r = state.recipes.find((x) => x.id === entry.recipe_id);
          if (r) {
            await addRecipeToShoppingList(r, Number(entry.servings) || Number(r.base_servings) || 4, true);
            meals++;
          }
        }
      }
      if (!meals) return showToast("Bitte wähle zuerst mindestens ein Gericht im Wochenplan aus.", "warn");
      showToast(`Zutaten aus ${meals} geplanten Mahlzeiten übernommen!`, "ok");
      showView("shopping");
    });
    document.getElementById("planner-clear-btn").addEventListener("click", async () => {
      if (!(await confirmDialog("Kompletten Wochenplan wirklich leeren?", "Leeren"))) return;
      state.weekPlan = {};
      if (state.user) {
        const { error } = await sb.from("meal_plan_entries").delete().neq("day_of_week", "");
        if (error) showToast(`Fehler: ${error.message}`, "warn");
        saveOfflineSnapshot();
      } else saveLocalState();
      renderPlanner();
      showToast("Wochenplan geleert.");
    });

    // Shopping list events
    document.getElementById("shop-add-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInp = document.getElementById("shop-add-name");
      const name = nameInp.value.trim();
      if (!name) return;
      const amount = parseDecimal(document.getElementById("shop-add-amount").value);
      const unit = document.getElementById("shop-add-unit").value.trim();
      const aisle = document.getElementById("shop-add-aisle").value || guessAisle(name);
      await mergeIntoShoppingList([{ name, amount, unit, aisle, is_manual: true }]);
      nameInp.value = "";
      document.getElementById("shop-add-amount").value = "";
      document.getElementById("shop-add-unit").value = "";
      showToast(`„${name}“ hinzugefügt.`, "ok");
    });
    document.getElementById("shop-group-toggle").checked = state.shopGrouped;
    document.getElementById("shop-group-toggle").addEventListener("change", (e) => {
      state.shopGrouped = e.target.checked;
      localStorage.setItem(STORAGE_KEYS.shopGrouped, String(state.shopGrouped));
      renderShoppingList();
    });
    document.getElementById("shopping-list-container").addEventListener("change", async (e) => {
      const id = e.target.dataset.shopToggle;
      if (!id) return;
      const item = state.shoppingList.find((x) => x.id === id);
      if (!item) return;
      item.checked = e.target.checked;
      await upsertShopItems([item]);
      renderAll();
    });
    document.getElementById("shop-reminders-btn").addEventListener("click", () => {
      triggerAppleReminders(formatShoppingLines(state.shoppingList, false));
    });
    document.getElementById("shop-copy-btn").addEventListener("click", async () => {
      const txt = formatShoppingLines(state.shoppingList, true);
      if (!txt) return showToast("Liste ist leer.", "warn");
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Checkliste in die Zwischenablage kopiert!", "ok");
      } catch {
        showToast("Kopieren nicht erlaubt.", "warn");
      }
    });
    document.getElementById("shop-print-btn").addEventListener("click", () => window.print());
    document.getElementById("shop-clear-checked-btn").addEventListener("click", async () => {
      const ids = state.shoppingList.filter((i) => i.checked).map((i) => i.id);
      if (!ids.length) return showToast("Keine erledigten Einträge vorhanden.");
      state.shoppingList = state.shoppingList.filter((i) => !i.checked);
      await deleteShopItems(ids);
      renderAll();
      showToast(`${ids.length} erledigte Einträge entfernt.`);
    });
    document.getElementById("shop-clear-all-btn").addEventListener("click", async () => {
      if (!state.shoppingList.length) return;
      if (!(await confirmDialog("Alle Einträge der Einkaufsliste löschen?", "Alle löschen"))) return;
      const ids = state.shoppingList.map((i) => i.id);
      state.shoppingList = [];
      await deleteShopItems(ids);
      renderAll();
      showToast("Einkaufsliste geleert.");
    });

    // Category create form
    document.getElementById("cat-create-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const inp = document.getElementById("new-cat-name");
      const name = inp.value.trim();
      if (!name) return;
      const slug = name.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      if (state.user) {
        const { data, error } = await sb.from("categories").insert({ name, slug }).select().single();
        if (error) return showToast(`Fehler: ${error.message}`, "error");
        state.categories.push(data);
        saveOfflineSnapshot();
      } else {
        state.categories.push({ id: crypto.randomUUID(), name, slug });
        saveLocalState();
      }
      inp.value = "";
      renderAll();
      showToast(`Kategorie „${name}“ angelegt.`, "ok");
    });

    // Import modal events
    document.getElementById("run-import-btn").addEventListener("click", runAIImport);
    function renderImportPhotos() {
      const list = document.getElementById("import-photo-preview-list");
      list.innerHTML = state.importPhotos
        .map(
          (p, idx) => `<div class="img-preview-thumb">
            <img src="${esc(p.dataUrl)}" alt="Foto ${idx + 1}" />
            <button type="button" data-remove-import-photo="${idx}" aria-label="Foto ${idx + 1} entfernen">✕</button>
          </div>`
        )
        .join("");
    }
    document.getElementById("import-photo-preview-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-import-photo]");
      if (!btn) return;
      state.importPhotos.splice(Number(btn.dataset.removeImportPhoto), 1);
      renderImportPhotos();
      setImportStatus(state.importPhotos.length ? `${state.importPhotos.length} Foto(s) bereit.` : "");
    });
    document.getElementById("import-photo-file").addEventListener("change", async (e) => {
      const files = [...(e.target.files || [])];
      if (!files.length) return;
      try {
        for (const file of files.slice(0, 10 - state.importPhotos.length)) {
          const { dataUrl } = await compressImageToBlob(file, 1024, 0.75);
          state.importPhotos.push({
            base64: dataUrl.split(",")[1],
            mimeType: "image/jpeg",
            dataUrl
          });
        }
        renderImportPhotos();
        setImportStatus(`${state.importPhotos.length} Foto(s) bereit — klicke auf „Analysieren & Speichern“.`);
      } catch (err) {
        setImportStatus(err.message, true);
      }
      e.target.value = "";
    });

    // Fridge modal events
    document.getElementById("fridge-match-btn").addEventListener("click", runFridgeMatch);
    document.getElementById("fridge-ai-btn").addEventListener("click", runFridgeAI);

    // Editor image picker & save
    document.getElementById("ed-img-file").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const { blob, dataUrl } = await compressImageToBlob(file, 1000, 0.82);
        state.editorPendingBlob = blob;
        updateImgPreview(dataUrl);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
    document.getElementById("ed-img").addEventListener("input", (e) => {
      state.editorPendingBlob = null;
      updateImgPreview(e.target.value);
    });
    document.getElementById("ed-img-clear-btn").addEventListener("click", () => {
      state.editorPendingBlob = null;
      document.getElementById("ed-img").value = "";
      document.getElementById("ed-img-file").value = "";
      updateImgPreview("");
    });
    document.getElementById("ai-img-search-btn").addEventListener("click", runAIImageSearch);
    document.getElementById("ed-img-pos-wrap").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pos-preset]");
      if (btn) applyEditorImagePosition(btn.dataset.posPreset);
    });
    const syncPosSliders = () => {
      state.editorImageContain = false;
      const x = document.getElementById("ed-img-pos-x").value;
      const y = document.getElementById("ed-img-pos-y").value;
      const z = document.getElementById("ed-img-zoom").value;
      applyEditorImagePosition(`${x}% ${y}% ${z}`);
    };
    document.getElementById("ed-img-pos-x").addEventListener("input", syncPosSliders);
    document.getElementById("ed-img-pos-y").addEventListener("input", syncPosSliders);
    document.getElementById("ed-img-zoom").addEventListener("input", syncPosSliders);
    document.getElementById("ed-delete-btn").addEventListener("click", async () => {
      const id = state.editingRecipeId;
      if (!id) return;
      closeDialog("editor-modal");
      await deleteRecipe(id);
    });
    document.getElementById("ed-save-btn").addEventListener("click", saveRecipeEditor);

    // Settings, Auth & Backup
    document.getElementById("settings-save-btn").addEventListener("click", saveSettings);
    document.getElementById("auth-signin-btn").addEventListener("click", async () => {
      const email = document.getElementById("auth-email").value.trim();
      const password = document.getElementById("auth-password").value;
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return showToast(`Login fehlgeschlagen: ${error.message}`, "error");
      state.user = data.user;
      updateStatusUI();
      await loadFromSupabase();
      setupRealtime();
      showToast("Erfolgreich angemeldet!", "ok");
    });
    document.getElementById("auth-signup-btn").addEventListener("click", async () => {
      const email = document.getElementById("auth-email").value.trim();
      const password = document.getElementById("auth-password").value;
      const { error } = await sb.auth.signUp({ email, password });
      if (error) return showToast(`Registrierung fehlgeschlagen: ${error.message}`, "error");
      showToast("Registriert! Bitte bestätige deine E-Mail.", "ok");
    });
    document.getElementById("auth-signout-btn").addEventListener("click", async () => {
      await sb.auth.signOut();
      if (state.realtimeChannel) {
        sb.removeChannel(state.realtimeChannel);
        state.realtimeChannel = null;
      }
      state.user = null;
      loadLocalState();
      updateStatusUI();
      renderAll();
      showToast("Abgemeldet — Lokaler Modus aktiv.");
    });
    document.getElementById("backup-export-btn").addEventListener("click", exportBackupJson);
    document.getElementById("backup-import-file").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) importBackupJson(file);
      e.target.value = "";
    });

    // Online / Offline listeners
    window.addEventListener("online", () => {
      state.isOffline = false;
      updateStatusUI();
      if (state.user) loadFromSupabase(true);
      showToast("Wieder online — Synchronisiere...", "ok");
    });
    window.addEventListener("offline", () => {
      state.isOffline = true;
      updateStatusUI();
      showToast("Offline — Lokaler Cache aktiv.", "warn");
    });
  }

  // =========================================================================
  // Deep Links / PWA Shortcuts / iOS Share-Shortcut (?importUrl=...)
  // =========================================================================
  function handleLaunchParams() {
    const params = new URLSearchParams(window.location.search);
    const importUrl = params.get("importUrl");
    if (importUrl) {
      document.getElementById("import-url-input").value = importUrl;
      switchImportTab("url");
      openDialog("import-modal");
      history.replaceState({}, "", window.location.pathname);
      return;
    }
    const hash = window.location.hash.replace("#", "");
    if (hash === "shopping") showView("shopping");
    else if (hash === "planner") showView("planner");
    else if (hash === "import") openDialog("import-modal");
  }

  // =========================================================================
  // Init
  // =========================================================================
  async function init() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || localStorage.getItem(STORAGE_KEYS.legacyTheme) || "light";
    setTheme(savedTheme);
    setupDialogFallbacks();
    bindEvents();
    loadTimers();
    loadSettingsAndPlanLocal();

    try {
      const { data } = await sb.auth.getSession();
      if (data?.session?.user) {
        state.user = data.session.user;
        updateStatusUI();
        await loadFromSupabase();
        setupRealtime();
      } else {
        loadLocalState();
        updateStatusUI();
        renderAll();
      }
    } catch {
      state.isOffline = true;
      if (!loadOfflineSnapshot()) loadLocalState();
      updateStatusUI();
      renderAll();
    }

    handleLaunchParams();
  }

  init();
})();
