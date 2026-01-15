# Master-Prompt: Sektion 3 (UI-Komponenten)

**Rolle:** UI/UX Engineer & Accessibility Specialist.

**Kontext:** Wir haben das Layout (Sektion 1) und die Daten (Sektion 2). Die Views importieren bereits Komponenten aus `src/components/`, aber diese müssen nun solide implementiert werden.

**Aufgabe:** Erstelle die Bibliothek der wiederverwendbaren UI-Komponenten. Das Design muss professionell, "clean" und im MANZ-Branding (Rot/Grau/Weiß) gehalten sein.

**Anweisungen:**

1.  **Basis-Inputs (`components/ui/`):**
    *   `Input.tsx`: Ein Text-Input Feld.
        *   Props: `label`, `subLabel` (kleiner Text unter Label), `error` (String), Standard HTML Input Props.
        *   Style: Rounded-corners (`rounded-xl`), grauer Border.
        *   State: Bei Error rot umrandet (`border-manz-error`) und rote Fehlermeldung unter dem Feld.
        *   Focus: `ring` in `manz-secondary`.
    *   `Checkbox.tsx` & `Radio.tsx`:
        *   Verstecke die nativen Browser-Inputs (`sr-only`).
        *   Erstelle custom "Controls" (Quadrat für Checkbox, Kreis für Radio).
        *   Checked State: Hintergrund `manz-secondary`, weißes Icon/Dot.
        *   Hover: Sanftes Feedback.

2.  **Informations-Elemente (`components/ui/`):**
    *   `SectionHeader.tsx`:
        *   Props: `title`, `subtitle` (optional), `icon` (Lucide-Icon), `badge` (optionales "NEU" Label), `onReset` (optionaler Callback).
        *   Layout: Titel links, Reset-Button (kleines "X") rechts. Border-Bottom.
    *   `InfoBox.tsx`:
        *   Props: `type` ('info' | 'warning' | 'success' | 'error').
        *   Style: Pastell-Hintergrund basierend auf dem Typ, farbiger Border, passendes Icon links.

3.  **Interaktive Cards (`components/ui/ServiceCard.tsx`):**
    *   Eine große Kachel für die Produktauswahl.
    *   Props: `title`, `description`, `icon`, `checked`, `onChange`, `badge`.
    *   Verhalten: Klickbar (ganze Fläche).
    *   Checked State: Weißer Hintergrund, `border-manz-secondary`, Schatten, Icon rotiert einmalig (`rotate-[360deg]`), Checkmark-Badge erscheint unten.
    *   Unchecked State: Transparenter/Grauer Hintergrund, dezenter Hover-Effekt.

4.  **Formular-Spezialisten (`components/form/`):**
    *   `UploadField.tsx`:
        *   Ein Drag & Drop Bereich für Dateien.
        *   Props: `label`, `file` (aktuelles File Object), `onFileSelect`, `error`, `note` (z.B. "Max 5MB").
        *   States: "Dragging" (gestrichelte rote Linie), "File Selected" (Grüner Text, Dateiname), "Error" (Roter Hintergrund).
        *   Logik: Muss `onDrop`, `onDragOver` etc. handhaben.
    *   `SignaturePad.tsx`:
        *   Ein HTML5 Canvas Wrapper zum Unterschreiben.
        *   Props: `value` (Base64 String), `onChange`.
        *   Funktionen: Zeichnen mit Maus und Touch.
        *   UI: Button zum "Löschen" (Eraser Icon) oben rechts.
        *   Logik: Muss bei Resize des Fensters die Canvas-Größe anpassen, ohne die Zeichnung zu verlieren (wenn möglich) oder zumindest sauber neu initialisieren.

**Wichtig:** Nutze für alle Farben die in der `tailwind.config` definierten `manz-*` Farben. Achte auf `cursor-pointer` bei interaktiven Elementen und `transition-all` für weiche Animationen.