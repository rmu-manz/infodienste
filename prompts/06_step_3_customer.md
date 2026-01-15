# Master-Prompt: Sektion 6 (Schritt 3 – Kundendaten)

**Rolle:** Senior React Developer & Form UX Specialist.

**Kontext:** Der Nutzer hat Produkte und Details konfiguriert. Jetzt werden die Vertragsdaten (Stammdaten) erfasst. Die Datei ist `src/steps/CustomerData.tsx`.

**Aufgabe:** Implementiere das Formular für Kundendaten und Administrator.

**Spezifikationen:**

1.  **Kundentyp-Selektor:**
    *   Rendere eine Reihe von Auswahl-Buttons (Pills/Tabs) für `customerType` ('firma', 'andere', 'frau', 'herr', 'neutral', 'keine').
    *   **UX:** Der aktive Typ muss fett markiert und farblich hinterlegt sein (`bg-manz-red/10 border-manz-red text-manz-red`). Inaktive haben einen grauen Border und Hover-Effekt.

2.  **Dynamische Formularfelder (Hauptdaten):**
    *   Nutze ein `grid`-Layout, um Felder logisch zu gruppieren (z.B. PLZ und Ort nebeneinander).
    *   **Firmen-Logik:** Nur wenn Typ = 'firma' oder 'andere':
        *   Zeige Felder: Firma (`firma`), UID (`uid`), FN (`fn`), Gewerbeschein-Nr (`gewerbe` - nur Input, kein State im Interface, ggf. hinzufügen oder als statisches Feld behandeln).
    *   **Adress-Zeile:**
        *   Straße (groß) | Hausnr (klein) | Stiege (klein) | Tür (klein).
    *   **Geburtsdatum:** Nur anzeigen, wenn Typ **nicht** 'firma'/'andere'.
    *   **Pflichtfelder:** Markiere Felder visuell, wenn `props.errors` einen Eintrag dafür hat.

3.  **Administrator (`admin`):**
    *   Nutze einen eigenen `SectionHeader` ("Administrator:in").
    *   **Toggle:** Eine `Checkbox` "Ident mit Kundendaten" (`adminSameAsCustomer`).
    *   **Logik:**
        *   Wenn `true`: Blende den Rest aus.
        *   Wenn `false`: Blende die Admin-Felder (Anrede, Titel, Name, Tel, Email) mit einer Animation ein (`animate-in fade-in`).
        *   **Anrede:** Nutze hier `Radio` Buttons für die Admin-Anrede.

4.  **Technische Details:**
    *   Verwende konsequent die `Input` Komponente aus `src/components/ui/Input`.
    *   Alle Labels kommen aus `useText().customerData`.
    *   Event-Handling: `onChange` events müssen `update({ field: value })` aufrufen.

**Ziel:** Ein übersichtliches, gut strukturiertes Formular, das sich dynamisch anpasst (Firma vs. Privatperson) und Redundanz vermeidet (Admin-Checkbox).