# Master-Prompt: Sektion 4 (Schritt 1 – Produktauswahl)

**Rolle:** Frontend Interaction Developer.

**Kontext:** Wir haben die UI-Komponenten (Sektion 3) und die Daten (Sektion 2). Jetzt bauen wir den ersten Schritt des Formulars: Die Auswahl der Dienstleistungen.

**Aufgabe:** Implementiere die View `src/steps/ServiceSelection.tsx`.

**Spezifikationen:**

1.  **Layout & Struktur:**
    *   Nutze ein 2-Spalten (Tablet) bis 3-Spalten (Desktop) Grid-Layout (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
    *   **Animation:** Die Seite soll beim Laden sanft einblenden (`animate-in fade-in slide-in-from-bottom-4`).

2.  **Sektionen:**
    *   Teile die Ansicht in zwei logische Gruppen (nutze `SectionHeader`):
        1.  **Hauptprodukte:** (Titel aus `text.serviceSelection.productsTitle`)
            *   Firmenbuch (`fb`): Icon `BookOpen`.
            *   Grundbuch (`gb`): Icon `Home`.
            *   WiEReG (`wiereg`): Icon `Building2`, Badge "NEU".
            *   Exekutionsdaten (`exda`): Icon `Scale`.
            *   Elektronische Akteneinsicht (`eae`): Icon `Scale`.
            *   ZMR (`zmr`): Icon `UserCheck`.
            *   KV-System (`kvSystem`): Icon `FileText`. **Logik:** Das Feld in `FormData` ist ein String/Null. Toggle-Logik: Wenn an, setze 'variant1' (Default), wenn aus, setze `null`.
            *   Immonet (`immonet`): Icon `Home`.
        2.  **Bonität & Compliance:** (Titel aus `text.serviceSelection.bonitaetTitle`)
            *   KSV1870 (`ksv`): Icon `Search`.
            *   CRIF (`crif`): Icon `Search`.
            *   Compliance (`compliance`): Icon `ShieldAlert`, Badge "NEU".

3.  **Verhalten & Interaktion:**
    *   Jede Kachel nutzt die `ServiceCard` Komponente.
    *   Texte (Titel, Beschreibung) kommen strikt aus `useText()`.
    *   Status kommt aus `props.data`.
    *   Updates laufen über `props.update()`.

4.  **Fehlerbehandlung:**
    *   Prüfe `props.errors.products`.
    *   Wenn ein Fehler existiert, zeige ganz oben eine `InfoBox` (Type 'error') mit der Fehlermeldung an. Animation: `slide-in-from-top`.

**Ziel:** Eine visuell ansprechende, responsive Auswahlseite, die dem Nutzer sofortiges Feedback über den Aktiv-Status der Kacheln gibt (via `ServiceCard` Styling).