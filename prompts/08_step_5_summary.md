# Master-Prompt: Sektion 8 (Schritt 5 – Zusammenfassung & Export)

**Rolle:** Senior React Developer & PDF Generation Specialist.

**Kontext:** Der Nutzer hat alle Daten eingegeben. Dies ist der letzte Schritt (`src/steps/Summary.tsx`) vor dem Absenden. Hier wird alles überprüft und das PDF generiert.

**Aufgabe:** Implementiere die Zusammenfassungs-Ansicht und die PDF-Export-Funktion.

**Spezifikationen:**

1.  **Helper-Komponenten (Lokal in Summary.tsx):**
    *   `Row`: Eine einfache Komponente, die Label (grau, uppercase) und Value (dunkel, fett) untereinander darstellt. Unterstützt `fullWidth` prop.
    *   `SummarySection`: Container mit Titel, Icon und weißem Hintergrund/Rahmen für visuelle Gruppierung.

2.  **Struktur der Zusammenfassung:**
    *   **Header:** Titel "Zusammenfassung", Subtitel. Daneben ein Button "Als PDF drucken / speichern" (nur sichtbar, wenn nicht gedruckt wird).
    *   **Gewählte Dienste:** Liste alle `true` Produkte auf.
    *   **Konfigurations-Details:**
        *   Rendere diesen Block *nur*, wenn konfigurierbare Dienste (WiEReG, Grundbuch, etc.) aktiv sind.
        *   Zeige wichtige Details (z.B. KV-Variante inkl. Preise, WiEReG Personentyp, Grundbuch Anschriftencodes).
    *   **Kundendaten:** Alle Stammdaten übersichtlich formatiert.
    *   **Zahlung & Rechtliches:** SEPA-Daten, E-Rechnung E-Mail, Newsletter-Status.

3.  **Unterschrift (Hybrid-Ansatz):**
    *   **Digitale Unterschrift:** Binde das `SignaturePad` aus Sektion 3 ein.
    *   **Manuelle Unterschrift (PDF):**
        *   Wenn der Nutzer *nicht* digital unterschreibt (Feld leer), muss beim PDF-Export eine horizontale Linie mit "Unterschrift" darunter gerendert werden (CSS `print:block`, sonst `hidden`).
        *   Füge eine `InfoBox` hinzu, die erklärt: "Falls Sie ausdrucken und handschriftlich unterschreiben: Scan an bestellen@manz.at".

4.  **PDF Export Logik (`src/utils/pdfExport.ts`):**
    *   Implementiere eine Funktion `exportToPdf(element: HTMLElement, data: FormData)`.
    *   Nutze `html2canvas` um das DOM-Element zu capturen.
        *   Wichtig: Setze `scale: 2` für Retinaschärfe.
        *   Nutze `ignoreElements` für Elemente mit Klasse/Attribut `data-html2canvas-ignore` (z.B. der "Download PDF" Button selbst).
    *   Nutze `jspdf` zur Erstellung des PDFs. Füge das Canvas als Image hinzu.
    *   Dateiname: `MANZ_Bestellung_[Nachname].pdf`.

5.  **Print Styling (`@media print`):**
    *   Achte darauf, dass die Zusammenfassung im Druck sauber aussieht.
    *   Verstecke Header, Footer, Stepper und Buttons (`print:hidden`).
    *   Entferne Schatten und Hintergründe (`print:shadow-none`, `print:bg-white`).
    *   Erzwinge Seitenumbrüche (`break-inside-avoid`) bei Sektions-Containern, damit diese nicht zerschnitten werden.

**Ziel:** Eine professionelle Zusammenfassung, die wie ein Vertrag aussieht. Der PDF-Export muss "Pixel-Perfect" sein und genau das widerspiegeln, was der Nutzer auf dem Schirm sieht (WYSIWYG), aber für A4 optimiert.