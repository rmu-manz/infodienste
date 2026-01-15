# MANZ infoDienste - Projekt-Instruktionen

Diese Datei dient als "Gedächtnis" für künstliche Intelligenzen, die an diesem Projekt arbeiten. Alle hier definierten Regeln sind strikt zu befolgen.

## Projekt-Kontext
* **Produkt:** MANZ infoDienste (Digitales Bestellformular).
* **Zielgruppe:** Rechtsanwälte, Notare, Unternehmen, Behörden.
* **Wichtige Marke:** MANZ (Österreichischer Fachverlag). Hausfarbe ist MANZ-Rot (`#d2232a`).

## Design-Regeln
1. **Aisthetics:** Clean, professionell, vertrauenerweckend.
2. **Farben:** Primär MANZ-Rot. Hintergründe in leichtem Grau (`#f9fafb`).
3. **Typografie:** Inter (Sans-Serif).
4. **UX:** Schritt-für-Schritt (Multi-Step) Führung, klare Fehlermeldungen, Persistenz via LocalStorage.

## Technische Regeln
1. **Gemini API:** Befolge strikt die Coding Guidelines für `@google/genai`.
2. **Text-Management:** Nutze ausschließlich `textContent.ts` / `textContent.json` für UI-Texte (kein Hardcoding von Strings in Komponenten).
3. **Versand:** Bestellungen werden primär per `mailto:rmu@manz.at` vorbereitet, sind aber für künftige API-Anbindungen (JSON-Payload) vorbereitet.

## Spezifische Anweisungen
* (Hier können Sie künftig weitere Regeln ergänzen, z.B. "Antworten Sie immer auf Deutsch" oder "Nutze immer Lucide-Icons")
