# Master-Prompt: Sektion 5 (Schritt 2 – Konfiguration)

**Rolle:** Senior React Form Architect.

**Kontext:** Der Nutzer hat im vorherigen Schritt Produkte ausgewählt. Jetzt müssen die Details konfiguriert werden. Diese Ansicht (`ServiceDetails.tsx`) ist hochgradig dynamisch: Sie zeigt nur Sektionen für Produkte an, die `true` sind.

**Aufgabe:** Implementiere die Logik und UI für den Konfigurations-Schritt.

**Allgemeine Anforderungen:**
1.  **Helper-Funktion für Links:** Die Rechtstexte (aus `textContent`) enthalten URLs. Implementiere eine lokale Helper-Funktion `renderTextWithLinks`, die URLs im Text erkennt und in anklickbare `<a>`-Tags umwandelt.
2.  **Reset-Logik:** Jede Sektion (außer Pflichtfelder) soll im Header einen "Reset" (X) Button haben, der das Produkt abwählt (via `update({ product: false })`).

**Spezifikationen pro Sektion (nur rendern wenn ausgewählt):**

1.  **WiEReG (`wiereg`):**
    *   **Warnung:** `InfoBox` (Warning) mit Hinweistext.
    *   **Personen-Typ:** Toggle zwischen "Natürliche Person" und "Juristische Person" (`Radio`).
    *   **Felder:**
        *   Immer: Titel, Vorname, Nachname, E-Mail.
        *   Nur bei 'natural': Ordnungsnummer (ERSB).
        *   Nur bei 'legal': Firma, Firmenbuchnummer.
    *   **Upload:** `UploadField` für Identitätsnachweis.

2.  **Grundbuch (`gb`):**
    *   **Input:** Anschriftencodes (Text).
    *   **Antrag Personenverzeichnis:**
        *   Radio-Group: Notar | Rechtsanwalt | Dienststelle.
        *   Wenn ausgewählt: Zeige `InfoBox` mit Haftungstext (Blau).
        *   Benutzer-Logik: Checkbox für "Nur bestimmte Benutzer". Wenn aktiv, Input-Feld für E-Mails anzeigen.

3.  **KV-System (`kvSystem`):**
    *   **UI:** Erstelle eine lokale Komponente `VariantCard` (ähnlich wie ServiceCard, aber für Tarif-Auswahl).
    *   **Varianten:** Zeige 3 Karten (Variante 1, 2, 3) nebeneinander.
    *   **Inhalt:** Preisdaten (Monatlich / Abfrage) aus `textContent` laden.
    *   **Selektion:** Klick setzt `kvSystem` auf 'variant1', 'variant2' oder 'variant3'.

4.  **Rechtliche Datenbanken (KSV, CRIF, Compliance, ZMR, EAE, EXDA):**
    *   Diese folgen einem ähnlichen Muster:
    *   `SectionHeader` mit passendem Icon.
    *   `InfoBox` oder Textblock mit rechtlichen Hinweisen (Links parsen!).
    *   Ggf. Checkbox für Zustimmung ("Ich verpflichte mich...").
    *   `UploadField` für erforderliche Nachweise (Gewerbeschein, Ausweis etc.).
    *   Bei **EXDA** und **EAE**: Zusätzliches Input-Feld für Anschriftencode(s).

5.  **Software (Optional):**
    *   Wird immer angezeigt (oder wenn in Schritt 1 implizit behandelt).
    *   Radio-Group: "Medix" vs. "Andere".
    *   Bei "Andere": Ein Text-Input, der nur aktiv ist, wenn "Andere" gewählt wurde.

**Design & UX:**
*   Nutze `animate-in slide-in-from-bottom` für jede Sektion, damit es nicht "springt".
*   Markiere Sektionen visuell deutlich (z.B. farbige Border links bei aktiven Sektionen: WiEReG rot, KSV blau, etc.).
*   Verwende `UploadField` aus Sektion 3 für alle Datei-Uploads.

**Ziel:** Ein dynamisches Formular, das sich "intelligent" anfühlt und den Nutzer durch die komplexen Anforderungen (Uploads, Codes) führt, ohne ihn zu erschlagen.