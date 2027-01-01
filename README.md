# Reyhun’s Cuisine

Moderne Familien-Kochhilfe als installierbare Offline-PWA (iPhone, iPad & Desktop) mit Supabase Live-Sync, EU-Nährwerten, Wochenplan, Multi-Timer, KI-Rezeptimport und Apple-Erinnerungen-Export.

## Features

- **Rezepte & Suche:** Volltextsuche (Titel, Zutaten, Kategorien, Notizen), Favoriten, Filter (≤ 25 Min., Low-KH ≤ 20 g EU), Sortierung, Zufallsidee, Familien-Bewertung (1–5 Sterne) & „Heute gekocht“-Zähler.
- **Resteverwertung:** Eingabe vorhandener Zutaten → Treffer in eigenen Rezepten oder neue KI-Rezeptidee.
- **Kochmodus & Multi-Timer:** Vollbild-Schritt-für-Schritt-Modus (Wischgesten für iPad), automatischer Screen Wake Lock (`visibilitychange`), gespeicherter Kochfortschritt sowie mehrere parallele, zeitstempelbasierte Timer mit Web-Audio-Alarm.
- **Familien-Wochenplan:** Montag–Sonntag mit Frühstück/Mittag/Abend, Portionszahl pro Mahlzeit, „Lücken füllen“ und 1-Klick-Export in die Einkaufsliste.
- **Einkaufsliste:** Eigene Einträge, automatische Zusammenfassung (`g`/`kg`, `ml`/`l`, `Stk.`, `EL`, `TL`), Gruppierung nach Supermarkt-Abteilungen, konfigurierbare Vorrats-Basics, Apple-Erinnerungen-Export, Copy & PDF.
- **3-Wege-Rezeptimport:** Text, URL (über Supabase Edge Function `import-recipe` mit Schema.org JSON-LD & `og:image`-Extraktion) und Foto/Screenshot (Gemini Vision). US-Einheiten (`cups`, `oz`, `°F`) werden automatisch metrisch umgerechnet.
- **Supabase Live-Sync & Offline-Cache:** Synchronisiert Rezepte, Favoriten, Notizen, Bewertungen, Wochenplan, Kategorien, Einkaufsliste und Einstellungen in Echtzeit. Fotos werden optimiert in Supabase Storage (`recipe-images`) gespeichert. Offline-Zwischenspeicher & Service Worker sorgen für zuverlässigen Zugriff im Supermarkt.
- **Backup:** Vollständiger JSON-Export und -Import.

## Supabase Setup

Die Datenbank-Migration liegt unter [supabase/migrations/20270101_reyhuns_family_upgrade.sql](supabase/migrations/20270101_reyhuns_family_upgrade.sql), die Edge Functions unter:

- `supabase/functions/import-recipe/index.ts` (JSON-LD & `og:image` Parser mit SSRF-Schutz)
- `supabase/functions/gemini-proxy/index.ts` (authentifizierter Proxy für Text- & Vision-KI)

**Optionales Secret für gemeinsamen Familien-KI-Zugang:**
Im Supabase Dashboard unter *Edge Functions → Secrets* `GEMINI_API_KEY` hinterlegen. Danach können alle angemeldeten Familienmitglieder den KI-Import und die Resteverwertung ohne eigenen API-Key im Browser nutzen.

## Apple Kurzbefehle (iOS / iPadOS)

1. **Einkaufsliste exportieren:** Kurzbefehl mit dem Namen `ReyhunsEinkaufsliste` (in der App unter *Login / KI → Küche & Export* anpassbar) anlegen, der den übergebenen Text zeilenweise als Erinnerungen anlegt.
2. **Rezept direkt aus Safari importieren:** Share-Sheet-Kurzbefehl erstellen, der die URL `https://<deine-domain>/?importUrl=[URL-codierte Seite]` öffnet.
