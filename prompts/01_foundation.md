# Master-Prompt: Sektion 1 (Setup & Layout)

**Rolle:** Du bist ein Senior Frontend Engineer, spezialisiert auf pixel-perfekte React/TypeScript Implementierungen mit Tailwind CSS.

**Aufgabe:** Erstelle das technologische Fundament und das Hauptlayout für das "MANZ infoDienste Bestellformular". Wir benötigen noch keine Formularlogik, sondern die Infrastruktur und die "Shell" der Applikation.

**Spezifikationen:**

1.  **Infrastruktur (`index.html` & `index.tsx`):**
    *   Erstelle eine React 19 Applikation.
    *   **Styling:** Nutze Tailwind CSS via CDN Script. Konfiguriere das Theme in `tailwind.config` exakt wie folgt:
        *   **Farben (`colors.manz`):**
            *   `red`: '#AE130F', `red-hover`: '#991613'
            *   `secondary`: '#656F86', `secondary-hover`: '#515C75'
            *   `bg`: '#F5F5F6', `bg-hover`: '#E8E8EE'
            *   `stroke`: '#CFD5E5'
            *   `text-basic`: '#6D717A', `text-light`: '#A3ABBF'
            *   Statusfarben (jeweils Base und Light): Info ('#739AD8'), Success ('#92C181'), Warning ('#E0AA37'), Error ('#EA7B9A').
        *   **Border Radius:** Erweitere um `xl` (0.75rem), `2xl` (1rem), `3xl` (1.5rem).
    *   **Typografie:** Importiere 'Inter' (Weights 300-900) von Google Fonts und setze sie als Default im Body.
    *   **Print:** Definiere `@media print` Styles: Hintergrund weiß, Margins 1.5cm, Scrollbars ausgeblendet (`.no-scrollbar`).
    *   **Abhängigkeiten:** Stelle sicher, dass `lucide-react`, `html2canvas` und `jspdf` in der ImportMap verfügbar sind.

2.  **Layout-Architektur (`App.tsx`):**
    *   Die App besteht aus drei fixierten Bereichen:
        *   **Sticky Header (z-50, backdrop-blur-xl):**
            *   Höhe ca. 96px (h-24).
            *   **Links:** Branding "MANZ" (Rot, Heavy Font) | "infoDienste" (Uppercase, Tracking-Widest).
            *   **Rechts:** Status-Indikatoren.
                *   *Speicher-Status:* Text ("Entwurf gespeichert") + Icon (`Save`).
                *   *Security Badge:* Grünes Pill-Shape Badge mit `ShieldCheck` Icon und Text "Sichere TLS-Übertragung".
        *   **Sticky Footer (bottom-0):**
            *   Enthält die Navigation.
            *   Links: "Schritt zurück" Button (Outline Style).
            *   Mitte: Fortschrittsanzeige (Text "Schritt X von 5" + visueller Progress-Bar).
            *   Rechts: "Nächster Schritt" Button (Primary Red Style).
        *   **Main Content Area:**
            *   Ein Container mit `max-w-6xl`, zentriert.
            *   Darin oben: Ein **visueller Stepper**. Zeige 5 Schritte an (Produkte, Details, Kundendaten, Zahlung, Abschluss). Der aktive Schritt muss rot hervorgehoben sein (`shadow-xl`), erledigte Schritte grau.
            *   Darin unten: Der Haupt-Formular-Container. Weißer Hintergrund, extrem abgerundete Ecken (`rounded-[2.5rem]`), subtiler Schatten (`shadow-2xl`).

3.  **UI-Komponenten (`components/ui/Button.tsx`):**
    *   Erstelle vorab eine wiederverwendbare `Button` Komponente.
    *   Varianten: `primary` (MANZ Rot), `secondary` (MANZ Grau), `outline` (Rahmen), `ghost`.
    *   Style: Uppercase, tracking-widest, font-black, rounded-full.

**Ziel:** Am Ende dieses Prompts möchte ich die App starten können und das vollständige Layout mit Header, Stepper und Footer sehen, auch wenn der Inhalt in der Mitte noch leer ist. Das Design muss extrem hochwertig, "clean" und modern wirken.