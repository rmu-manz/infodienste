# Master-Prompt: Sektion 10 (Hackathon Mission & User Story)

**Kontext:** Dieser Prompt definiert nicht mehr den Code, sondern den **Zweck** der Übung. Wir befinden uns in einem 2,5h Hackathon. Das Ziel ist nicht nur eine funktionierende App, sondern die Antwort auf die Frage: *"Wie bringen wir KI-Code in unsere Enterprise-Umgebung?"*

---

# 🚀 Hackathon Mission: Operation "infoDienste Digital"

### 1. Die zentrale Fragestellung (The Core Question)
*„Wie können wir Applikationen, die initial von einer KI erstellt wurden, in unsere eigene Systemlandschaft bringen, um Betrieb, Wartbarkeit und Weiterentwicklung langfristig zu gewährleisten?“*

### 2. Die User Story (Erkenntnisgewinn im Fokus)
**Als** MANZ Development Team im Hackathon-Modus,<br>
**möchte ich** den KI-generierten Prototypen der "infoDienste Bestellung" in unsere lokale Infrastruktur überführen (Challenge: Source-Code vs. Prompt-Reproduction),<br>
**damit** wir empirisch belegen können, welcher Workflow (Copy-Paste Code vs. Re-Prompting) die bessere Code-Qualität, Wartbarkeit und CI/CD-Integration liefert.

### 3. Die Teams & Strategien
Wir teilen uns auf, um zwei Hypothesen zu testen:

*   **🔵 Team Github ("The Integrators"):**
    *   *Hypothese:* "Der KI-Code ist gut genug. Wir nehmen den Sourcecode, refactorn ihn und binden ihn in unsere Build-Pipeline ein."
    *   *Aufgabe:* Checkout des Repos -> Integration in MANZ-Umgebung -> Fixen von Linting/Typing-Fehlern -> Deployment.

*   **🔴 Team Prompt ("The Architects"):**
    *   *Hypothese:* "Der KI-Code ist 'Wegwerf-Ware'. Die Intelligenz steckt in den Prompts. Wir generieren die App neu in unserer Umgebung, um volle Kontrolle zu haben."
    *   *Aufgabe:* Setup leeres Projekt -> Nutzung der Prompts 1-9 -> Anpassung der Prompts an MANZ-Standards -> Generierung.

### 4. Das Produkt-Ziel (MVP Scope)
Neben dem Erkenntnisgewinn soll das **Bestellformular infoDienste** funktionsfähig sein, um das fehleranfällige PDF abzulösen:
*   **Problem:** Kunden senden unvollständige PDFs (fehlende Ausweise bei WiEReG, fehlende Unterschriften).
*   **Lösung:** Eine Web-App, die nur relevante Felder anzeigt und Validierung erzwingt.
*   **Output:** Generierung einer validen Bestellung (E-Mail/JSON).

### 5. Definition of Done (Timebox 2,5h)
Der Hackathon ist erfolgreich, wenn:
1.  ✅ Die App in der MANZ-Umgebung (Lokal/Dev-Server) läuft.
2.  ✅ Der **MANZ Styleguide** visuell eingehalten wird.
3.  ✅ Ein User das Formular **nicht** absenden kann, wenn Pflichtnachweise (Uploads) fehlen.
4.  ✅ Wir eine klare Empfehlung abgeben können: *"Sollen wir künftig den Code der KI übernehmen oder die Prompts managen?"*

---

**Ressourcen:**
*   **Applikation (Blueprint):** [AI Studio Link](https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221MsZtfE8hXRut7ZNUilWSGR99VFGbgxdA%22%5D,%22action%22:%22open%22,%22userId%22:%22112807777824452616362%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing)
*   **Repo:** `github.com/rmu-manz/infodienste`
*   **Prompts:** Ordner `/prompts` (1-9)

**Let's hack! ⏱️**