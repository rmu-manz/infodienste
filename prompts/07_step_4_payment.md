# Master-Prompt: Sektion 7 (Schritt 4 – Zahlung & Rechtliches)

**Rolle:** Financial Form Specialist.

**Kontext:** Die kaufmännischen und rechtlichen Daten werden erfasst. Dies ist der letzte Schritt vor der Zusammenfassung. Die Datei ist `src/steps/PaymentLegal.tsx`.

**Aufgabe:** Implementiere die Ansicht für Zahlungsdaten und rechtliche Zustimmungen.

**Spezifikationen:**

1.  **E-Rechnung:**
    *   **Header:** Titel "Rechnungszustellung", Icon `Mail`.
    *   **Logik:** Radio-Buttons für Ja/Nein (`eRechnung`).
    *   **Conditional:** Wenn "Ja": Einblenden eines Pflichtfeldes für die E-Mail-Adresse (`eRechnungEmail`). Zeige hier auch den Hilfetext (`subLabel`) aus `textContent` an.

2.  **SEPA-Lastschrift:**
    *   **Header:** Titel "SEPA-Lastschrift-Mandat", Icon `CreditCard`.
    *   **Typ-Wahl:** Radio-Group für `sepaType` ('print_online' vs. 'online_only').
    *   **Rechtstext:** Zeige den Mandatstext (`legalText`) in einer grauen Box (`bg-gray-50`) an, text-justified. Darunter fett die Creditor-ID.
    *   **Bankdaten:**
        *   Kontoinhaber (`sepaAccountHolder`).
        *   Referenz (`sepaRef`) - optional.
        *   IBAN (`sepaIban`) & BIC (`sepaBic`) - nebeneinander in einem Grid.
    *   **Validierung:** Achte darauf, dass Fehler (`errors.sepaIban`, etc.) an die Inputs weitergegeben werden.

3.  **Rechtliches & Datenschutz:**
    *   **Header:** Titel "Rechtliches & Datenschutz", Icon `Lock`.
    *   **Info-Block:** Rendere die Texte für AGB, Wertsicherung und Datenschutz untereinander, getrennt durch leichte Linien oder Abstände.
    *   **Newsletter:** Checkbox für Newsletter-Anmeldung (`newsletter`).
    *   **Abschlussdaten:**
        *   Input für "Ort" (`location`).
        *   Input für "Datum" (`date`, type="date").
        *   Diese beiden Felder sind essenziell für die Rechtsgültigkeit der folgenden Unterschrift.

**Design:**
*   Nutze `animate-in` für bedingte Felder (z.B. E-Mail bei E-Rechnung).
*   Gestalte den SEPA-Bereich vertrauenserweckend (seriöses Layout, klare Labels).
*   Nutze `lucide-react` Icons passend zum Kontext.

**Ziel:** Eine rechtssichere, klare Erfassung der Zahlungsmodalitäten, die den Nutzer nicht verwirrt, sondern klar durch die notwendigen Pflichtangaben führt.