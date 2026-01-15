# Master-Prompt: Sektion 9 (Logik & State-Management)

**Rolle:** Senior React Architect & Logic Specialist.

**Kontext:** Die UI-Komponenten und Steps sind bereit. Jetzt verbinden wir alles mit einer robusten Geschäftslogik. Wir benötigen State-Management, Persistenz und Validierung.

**Aufgabe:** Implementiere den Custom Hook `useOrderForm` und die Validierungslogik.

**Spezifikationen:**

1.  **Validierungs-Logik (`src/validation/validateForm.ts`):**
    *   Erstelle eine Funktion `validateStep(step: number, formData: FormData, text: any): Record<string, string>`.
    *   **Regeln:**
        *   **Schritt 1:** Mindestens ein Dienst muss `true` sein. Fehlerkey: `products`.
        *   **Schritt 2:**
            *   Prüfe nur Felder von *ausgewählten* Diensten.
            *   Beispiel WiEReG: Wenn `wiereg` true ist, sind Name, Email und Upload Pflicht.
            *   Beispiel Grundbuch: Wenn `gb` true UND ein `gbAntragType` gesetzt ist, sind Anschriftencodes und User-Emails Pflicht.
            *   Alle `UploadField`s (ZMR, KSV, etc.) sind Pflicht, wenn der Dienst aktiv ist.
            *   EAE & EXDA: Anschriftencodes sind Pflicht.
        *   **Schritt 3:**
            *   Pflichtfelder: Vorname, Nachname, Straße, Hausnr, PLZ, Ort, Email.
            *   Wenn `customerType` "Firma" ist: Feld `firma` ist Pflicht.
        *   **Schritt 4:**
            *   SEPA: IBAN, BIC, Kontoinhaber sind Pflicht.
            *   E-Rechnung: Wenn aktiv, ist E-Mail Pflicht.
            *   Rechtliches: Ort (`location`) und Datum (`date`) sind Pflicht für die Gültigkeit.
    *   Rückgabe: Ein Objekt mit Fehlermeldungen (Key = Feldname, Value = Text).

2.  **Custom Hook (`src/hooks/useOrderForm.ts`):**
    *   **State:**
        *   `currentStep` (Number, default 1).
        *   `formData` (FormData, initialisiert aus `initialFormData` oder `localStorage`).
        *   `errors` (Record<string, string>).
        *   `isSubmitted` (Boolean).
        *   `saveStatus` ('idle' | 'saving' | 'saved').
    *   **Persistenz:**
        *   Nutze `useEffect`, um Änderungen an `formData` in `localStorage` zu speichern.
        *   Implementiere ein kurzes Debounce (z.B. 800ms) und setze `saveStatus` entsprechend, um dem User visuelles Feedback zu geben ("Speichert..." -> "Gespeichert").
    *   **Navigation:**
        *   `nextStep()`: Ruft `validateStep` auf. Wenn valid -> `currentStep + 1`, Scroll to top. Wenn invalid -> setze `errors`.
        *   `prevStep()`: `currentStep - 1`, Scroll to top.
    *   **Actions:**
        *   `updateFormData(partialData)`: Updates state und löscht Fehler für die geänderten Felder.
        *   `reset()`: Löscht LocalStorage, setzt Formular auf Anfangszustand zurück.
        *   `submit()`: Finale Validierung. Prüft zusätzlich, ob eine Unterschrift (`signature`) vorhanden ist. Wenn ja -> Setze `isSubmitted` auf true und lösche Storage.

**Ziel:** Eine robuste "Engine" für das Formular, die Fehleingaben verhindert (Validation Gates zwischen Steps) und dem Nutzer durch automatisches Speichern Sicherheit bei Verbindungsabbrüchen gibt.