# Master-Prompt: Sektion 2 (Datenstruktur & Content)

**Rolle:** Senior Data Architect & Content Manager.

**Kontext:** Wir haben das Layout (Sektion 1). Jetzt benötigen wir die Datenbasis. Die Applikation ist ein komplexes Formular, das **streng typisiert** sein muss. Zudem dürfen **keine Texte hardcoded** in den Komponenten stehen; alles muss aus einer zentralen Datei kommen.

**Aufgabe:** Implementiere die Typ-Definitionen und die Text-Datenbank.

**Anweisungen:**

1.  **Datentypen (`src/types.ts`):**
    Erstelle die Datei `src/types.ts`. Sie muss das Interface `FormData` und das Objekt `initialFormData` exportieren.
    *   **Wichtig:** Achte darauf, dass `gbAntragType`, `kvSystem` und `wieregPersonType` als Union-Types definiert sind, nicht als einfache Strings.
    *   **Datei-Uploads:** Definiere Upload-Felder (z.B. `wieregUpload`) als `File | null`.
    *   **Struktur:**
        *   *Services:* Booleans für alle Produkte (fb, gb, wiereg, etc.).
        *   *WiEReG:* Spezifische Felder für natürliche/juristische Personen.
        *   *Software:* Unterscheidung 'medix' | 'other'.
        *   *Kundendaten:* Unterscheidung 'firma' | 'andere' | 'frau' | 'herr'.
        *   *Zahlung:* SEPA Felder und E-Rechnung.

    ```typescript
    export interface FormData {
      // Services
      fb: boolean;
      gb: boolean;
      gbAnschriftencodes: string;
      gbAntragType: 'notar' | 'rechtsanwalt' | 'dienststelle' | null;
      gbUsersType: 'specific' | null;
      gbUsers: string;
      
      // Additional Databases
      exda: boolean;
      exdaAnschriftencodes: string;
      zmr: boolean;
      zmrUpload?: File | null;
      immonet: boolean;
      kvSystem: 'variant1' | 'variant2' | 'variant3' | null;
      ksv: boolean;
      ksvConsent: boolean;
      ksvUpload?: File | null;
      crif: boolean;
      crifConsent: boolean;
      crifUpload?: File | null;
      compliance: boolean;
      complianceConsent: boolean;
      complianceUpload?: File | null;
      eae: boolean;
      eaeAnschriftencode: string;
      eaeUpload?: File | null;

      // WiEReG
      wiereg: boolean;
      wieregUpload?: File | null;
      wieregPersonType: 'natural' | 'legal';
      wieregTitel: string;
      wieregVorname: string;
      wieregNachname: string;
      wieregEmail: string;
      wieregOrdnungsnummer: string;
      wieregFirma: string;
      wieregFirmenbuchNr: string;
      
      // Software
      software: 'medix' | 'other' | null;
      softwareOtherName: string;

      // Customer Data
      customerType: 'firma' | 'andere' | 'frau' | 'herr' | 'neutral' | 'keine';
      firma: string;
      uid: string;
      fn: string;
      titel: string;
      vorname: string;
      nachname: string;
      strasse: string;
      hausnr: string;
      stiege: string;
      tuer: string;
      plz: string;
      ort: string;
      gebDatum: string;
      email: string;
      website: string;
      telefon: string;
      fax: string;

      // Admin
      adminSameAsCustomer: boolean;
      adminGender: 'frau' | 'herr' | 'neutral' | 'keine';
      adminTitel: string;
      adminVorname: string;
      adminNachname: string;
      adminTel: string;
      adminEmail: string;

      // Payment & Legal
      eRechnung: boolean;
      eRechnungEmail: string;
      sepaType: 'print_online' | 'online_only';
      sepaAccountHolder: string;
      sepaRef: string;
      sepaAddress: string;
      sepaIban: string;
      sepaBic: string;

      // Privacy
      newsletter: boolean;
      location: string;
      date: string;
      signature: string | null;
    }

    export const initialFormData: FormData = {
      fb: false,
      gb: false,
      gbAnschriftencodes: '',
      gbAntragType: null,
      gbUsersType: null,
      gbUsers: '',
      exda: false,
      exdaAnschriftencodes: '',
      zmr: false,
      zmrUpload: null,
      immonet: false,
      kvSystem: null,
      ksv: false,
      ksvConsent: false,
      ksvUpload: null,
      crif: false,
      crifConsent: false,
      crifUpload: null,
      compliance: false,
      complianceConsent: false,
      complianceUpload: null,
      eae: false,
      eaeAnschriftencode: '',
      eaeUpload: null,
      wiereg: false,
      wieregUpload: null,
      wieregPersonType: 'natural',
      wieregTitel: '',
      wieregVorname: '',
      wieregNachname: '',
      wieregEmail: '',
      wieregOrdnungsnummer: '',
      wieregFirma: '',
      wieregFirmenbuchNr: '',
      software: null,
      softwareOtherName: '',
      customerType: 'firma',
      firma: '',
      uid: '',
      fn: '',
      titel: '',
      vorname: '',
      nachname: '',
      strasse: '',
      hausnr: '',
      stiege: '',
      tuer: '',
      plz: '',
      ort: '',
      gebDatum: '',
      email: '',
      website: '',
      telefon: '',
      fax: '',
      adminSameAsCustomer: true,
      adminGender: 'keine',
      adminTitel: '',
      adminVorname: '',
      adminNachname: '',
      adminTel: '',
      adminEmail: '',
      eRechnung: true,
      eRechnungEmail: '',
      sepaType: 'print_online',
      sepaAccountHolder: '',
      sepaRef: '',
      sepaAddress: '',
      sepaIban: '',
      sepaBic: '',
      newsletter: false,
      location: '',
      date: new Date().toISOString().split('T')[0],
      signature: null
    };
    ```

2.  **Text Content (`src/textContent.ts`):**
    Erstelle die Datei `src/textContent.ts`. Diese enthält **alle** Texte der Applikation.

    ```typescript
    export const textContent = {
      "app": {
        "title": "MANZ",
        "subTitle": "Digital-Order",
        "productTitle": "infoDienste Bestellung",
        "secure": "Sichere TLS-Übertragung",
        "saving": "Speichert...",
        "saved": "Entwurf gespeichert",
        "draft": "Draft bereit",
        "success": {
          "title": "Bestellung gesendet!",
          "message": "Ihre Bestellung für MANZ infoDienste wurde erfolgreich übermittelt. Eine Bestätigung wird an",
          "sentTo": "gesendet.",
          "button": "Neues Formular starten"
        },
        "sidebar": {
          "title": "Ihre Auswahl",
          "products": "Produkte:",
          "selected": "gewählt",
          "software": "Software-Anbindung:",
          "other": "Andere",
          "feeNote": "Für die Einrichtung wird ein einmaliges Aktivierungsentgelt von EUR 38,00 zzgl. MwSt. fällig.",
          "reset": "Formular zurücksetzen",
          "confirmReset": "Möchten Sie alle Eingaben löschen?"
        },
        "steps": {
          "1": { "title": "Produkte", "subtitle": "Auswahl" },
          "2": { "title": "Details", "subtitle": "Konfiguration" },
          "3": { "title": "Kundendaten", "subtitle": "Stammdaten" },
          "4": { "title": "Zahlung", "subtitle": "Rechtliches" },
          "5": { "title": "Abschluss", "subtitle": "Prüfung" }
        },
        "footer": {
          "back": "Schritt zurück",
          "next": "Nächster Schritt",
          "submit": "Verbindlich bestellen",
          "step": "Schritt",
          "of": "von"
        }
      },
      "ui": {
        "resetSelection": "Auswahl aufheben",
        "optional": "optional",
        "required": "*"
      },
      "serviceSelection": {
        "intro": {
          "main": "Bitte wählen Sie die gewünschten Datenbanken und Dienste.",
          "cost": "Für das Einrichten der Zugangsberechtigung wird einmalig ein Aktivierungsentgelt von",
          "price": "38,00 EUR netto",
          "vat": "zzgl. 20 % MwSt. verrechnet."
        },
        "errorNoProduct": "Bitte wählen Sie mindestens ein Produkt aus, um fortzufahren.",
        "productsTitle": "Produktauswahl",
        "bonitaetTitle": "Bonität & Compliance",
        "products": {
          "fb": { "title": "Firmenbuch", "desc": "Inkl. MANZ Firmenregister. Umfassende Unternehmensinformationen." },
          "gb": { "title": "Grundbuch", "desc": "Zugang zur Grundstücksdatenbank. Antrag für Personenverzeichnis erforderlich." },
          "wiereg": { "title": "WiEReG", "desc": "Register der wirtschaftlichen Eigentümer. Identitätsnachweis erforderlich.", "badge": "NEU" },
          "exda": { "title": "Exekutionsdaten", "desc": "EXDA. Zugang zu Exekutionsdaten für Rechtsanwälte & Notare." },
          "eae": { "title": "Elektronische Akteneinsicht", "desc": "Einsicht in Gerichtsakten der Justiz. Anschriftencode erforderlich." },
          "zmr": { "title": "Zentrales Melderegister", "desc": "ZMR. Zugang erfordert Gewerbe- oder Legitimationsnachweis." },
          "kv": { "title": "KV-System", "desc": "Kollektivvertragssystem. Verschiedene Varianten verfügbar." },
          "immonet": { "title": "ImmonetZT", "desc": "Immobiliendaten für Ziviltechniker." },
          "ksv": { "title": "KSV1870", "desc": "Verbandsdatenbank. Identitätsnachweis erforderlich." },
          "crif": { "title": "CRIF", "desc": "Wirtschaftsauskunftei. Identitätsnachweis erforderlich." },
          "compliance": { "title": "Compliance Screening", "desc": "Überprüfung von Geschäftspartnern (Sanktionslisten, PEP).", "badge": "NEU" }
        }
      },
      "serviceDetails": {
        "intro": {
          "title": "Details zu den gewählten Diensten",
          "text": "Bitte vervollständigen Sie die Konfiguration für Ihre gewählten Datenbanken. Falls Sie eine Auswahl rückgängig machen möchten, nutzen Sie das \"X\" in den jeweiligen Sektionen."
        },
        "wiereg": {
          "title": "WiEReG Konfiguration",
          "warning": "Für die Bestellung ist die Vorlage eines Identitätsnachweises erforderlich.",
          "personSection": "Vertretungsbefugte Person",
          "typeSection": "Typ der Abfrage",
          "natural": "Natürliche Person",
          "legal": "Juristische Person",
          "proofId": "Identitätsnachweis/Berufsausweis beilegen.",
          "proofCompany": "Firmenbuch/Vereinsregister-Auszug beilegen.",
          "labels": {
            "titel": "Titel", "vorname": "Vorname", "nachname": "Nachname", "email": "E-Mail",
            "ordnungsnr": "Ordnungsnummer (ERSB) / Berufscode", "ordnungsnrSub": "ADVM-Code, WT-Code, Notars-ID",
            "firma": "Firma / Verein", "fn": "Firmenbuch-Nr. / ZVR-Zahl"
          }
        },
        "gb": {
          "title": "Grundbuch Konfiguration",
          "text": "Für das Personenverzeichnis der Grundstücksdatenbank ist ein Antrag erforderlich. Bitte füllen Sie die Felder in diesem Formular bei „Antrag – Personenverzeichnis im Grundbuch“ aus.",
          "anschriftencodes": "ANSCHRIFTENCODES",
          "anschriftencodesSub": "Für Rechtsanwält:innen/Notar:innen: für Personenverzeichnis hier den/die Anschriftencodes angeben:",
          "antrag": "Antrag – Personenverzeichnis im Grundbuch",
          "antragSub": "Ich/Wir beantrage/n die Einrichtung der Berechtigung zur Abfrage im Personenverzeichnis (Grundbuch) via Internetzugang:",
          "notar": "Als Notar:in bin ich gemäß § 6 Abs 2 Z 1 und Z 1b GUG zur Abfrage des Personenverzeichnisses befugt.",
          "ra": "Als Rechtsanwält:in bin ich gemäß § 6 Abs 2 Z 1a und Z 1b GUG zur Abfrage des Personenverzeichnisses befugt.",
          "dienststelle": "Für die Dienststelle ist gemäß § 6 Abs 2 Z 2 GUG die Abfrage des Personenverzeichnisses zur Erfüllung der übertragenen Aufgaben notwendig.",
          "usersSection": "Es wird daher gebeten, eine entsprechende Berechtigung für folgende Benutzer:innen einzurichten:",
          "specificUsers": "nur für nachfolgend genannte Benutzer:innen:",
          "specificUsersPlaceholder": "E-MAIL-ADRESSEN",
          "liability": "Der/Die Antragsteller:in verpflichtet sich, eine Personenabfrage ausschließlich in den in §§ 6 ff GUG genannten Fällen durchzuführen. Sollte der/die Antragsteller:in oder ihm/ihr zurechenbare Personen dennoch – aus welchen Gründen auch immer – eine unerlaubte Personenabfrage durchführen, wird der/die Antragsteller:in die MANZ´sche Verlags- und Universitätsbuchhandlung GmbH schad- und klaglos halten.",
          "reset": "Reset"
        },
        "software": {
          "title": "Software-Anbindung (optional)",
          "medix": "medix-Software (Medix Informatik GmbH)",
          "medixSub": "Direkte Schnittstelle vorhanden.",
          "other": "Andere Software / Drittanbieter:",
          "placeholder": "Name der Software/Firma"
        },
        "zmr": {
          "title": "ZMR Nachweis",
          "warning": "Gemäß § 16a Abs 5 MeldeG wird nur bestimmten Personen der Zugang zum Zentralen Melderegister gestattet. Dem Antrag ist ein Gewerbenachweis (Firmenbuchauszug, Bescheid, GISA-Auszug, etc.) oder bei Rechtsanwält:innen/Notar:innen ein Legitimationsnachweis (Anwaltsausweis, Auszug der jeweiligen Kammer) anzuschließen. Zusätzlich ist ein ZMR-Antrag des Bundesministeriums für Inneres auf Zuweisung einer Abfrageberechtigung auszufüllen, abrufbar unter: manz.at/fileadmin/media/produkte/zmr/zmr-antrag-zugang.pdf.",
          "uploadLabel": "Dokumentenupload",
          "uploadNote": "Unterstützte Formate: PDF, JPG, PNG (Max. 5MB)"
        },
        "kv": {
          "title": "KV-System Modell",
          "subtitle": "Bitte wählen Sie Ihr gewünschtes Tarifmodell.",
          "monthly": "Monatliche Grundgebühr",
          "query": "Abfragegebühr",
          "excl": "exkl. USt.",
          "incl": "inkl. 20% USt.",
          "v1": {
            "name": "Variante 1",
            "monthly": "Keine Grundgebühr",
            "monthlySub": "in dieser Variante",
            "query": "EUR 17,90",
            "queryGross": "EUR 21,48"
          },
          "v2": {
            "name": "Variante 2",
            "monthly": "EUR 14,50",
            "monthlyGross": "EUR 17,40",
            "query": "EUR 6,09",
            "queryGross": "EUR 7,31"
          },
          "v3": {
            "name": "Variante 3",
            "monthly": "EUR 199,00",
            "monthlyGross": "EUR 238,80",
            "query": "Inkludiert",
            "querySub": "Alle Abfragen enthalten"
          }
        },
        "legal": {
          "title": "Konfiguration",
          "ksv": "KSV1870 Konfiguration",
          "ksvText": "Für die Bestellung ist die Vorlage eines Identitätsnachweises erforderlich. Für die Inanspruchnahme der KSV-Datenbank gelten – soweit anwendbar – zusätzlich die Verpflichtungen aus den KSV-AGB, abrufbar unter ksv.at/agb. Der/Die Antragsteller:in verpflichtet sich, eine Abfrage in der KSV-Datenbank ausschließlich nur dann durchzuführen, wenn zum Zeitpunkt des Abrufs ein berechtigtes Interesse iSd Art 6 Abs 1 lit f DSGVO oder eine Einwilligung der betroffenen Person besteht.",
          "crif": "CRIF Konfiguration",
          "crifText": "Für die Bestellung ist die Vorlage eines Identitätsnachweises erforderlich. Für die Inanspruchnahme der CRIF-Datenbank gelten zusätzlich alle Verpflichtungen aus den CRIF-AGB, abrufbar unter crif.at/agb. Der/Die Antragsteller:in verpflichtet sich, eine Abfrage in der CRIF-Datenbank ausschließlich nur dann durchzuführen, wenn zum Zeitpunkt des Abrufs ein berechtigtes Interesse iSd Art 6 Abs 1 lit f DSGVO oder eine Einwilligung der betroffenen Person besteht. Bitte beachten Sie, dass bei LogIn in die CRIF-Datenbank automatisiert Daten (diese sind: Kundennummer, Kundenname, User-ID und Adressdaten) an CRIF zur Vertragserfüllung weitergeleitet werden. Weitere Informationen zum Datenschutz entnehmen Sie bitte der Rückseite des Formulars.",
          "compliance": "Compliance Screening Konfiguration",
          "complianceText": "Für die Bestellung ist die Vorlage eines Identitätsnachweises erforderlich. Für die Inanspruchnahme von Compliance Screenings gelten – soweit anwendbar – zusätzlich die Verpflichtungen aus den Compass-Webportal AGB abrufbar unter compass.at/compass-v3/agb/agb-compass-de-07-02-2025.pdf. Der/Die Antragsteller:in verpflichtet sich, ein Compliance Screening ausschließlich nur dann durchzuführen, wenn zum Zeitpunkt des Abrufs ein berechtigtes Interesse iSd Art 6 Abs lit f DSGVO oder eine Einwilligung der betroffenen Person besteht.",
          "eae": "Elektronische Akteneinsicht Konfiguration",
          "eaeLabels": {
            "anschriftencode": "Anschriftencode",
            "anschriftencodeSub": "Eindeutiger Identifizierungscode für die Akteneinsicht."
          },
          "exda": "Exekutionsdaten (EXDA) Konfiguration",
          "exdaLabels": {
            "anschriftencodes": "Anschriftencodes",
            "anschriftencodesSub": "Für Rechtsanwält:innen/Notar:innen: für Exekutionsdaten hier den/die Anschriftencodes (nur N, R, J) angeben:"
          }
        }
      },
      "customerData": {
        "title": "Kundendaten",
        "subtitle": "Bitte füllen Sie Ihre Daten vollständig aus.",
        "types": {
          "firma": "Firma",
          "andere": "andere (Verein, Behörde)",
          "frau": "Frau",
          "herr": "Herr",
          "neutral": "neutrale Anrede",
          "keine": "keine Angabe"
        },
        "labels": {
          "firma": "Firma / Organisation", "uid": "UID-Nr.", "fn": "Firmenbuch-Nr.", "gewerbe": "Gewerbeschein-Nr.",
          "titel": "Titel", "vorname": "Vorname", "nachname": "Nachname",
          "strasse": "Straße", "hausnr": "Hausnr.", "stiege": "Stiege", "tuer": "Tür",
          "plz": "PLZ", "ort": "Ort/Land", "gebDatum": "Geb. Datum",
          "email": "E-Mail", "website": "Website", "telefon": "Telefon", "fax": "Fax"
        },
        "admin": {
          "title": "Administrator:in",
          "subtitle": "Falls von Kundendaten abweichend.",
          "sameAs": "Ident mit Kundendaten",
          "gender": { "frau": "Frau", "herr": "Herr", "neutral": "Neutral" }
        }
      },
      "paymentLegal": {
        "erechnung": {
          "title": "Rechnungszustellung",
          "text": "Elektronische Rechnungszustellung als PDF per E-Mail",
          "yes": "Ja", "no": "Nein",
          "email": "E-Mail für Rechnungen",
          "emailSub": "Rechnungen können nur an eine einzige E-Mail-Adresse zugestellt werden."
        },
        "sepa": {
          "title": "SEPA-Lastschrift-Mandat",
          "auth": "Ermächtigung für Bankeinzug",
          "printOnline": "Print- und Online-Produkte",
          "onlineOnly": "Online-Produkte (ausschließlich)",
          "legalText": "Ich ermächtige/Wir ermächtigen die MANZ’sche Verlags- und Universitätsbuchhandlung GmbH Zahlungen von meinem/unserem Konto mittels SEPA-Lastschrift einzuziehen. Zugleich weise ich mein/weisen wir unser Kreditinstitut an, die von MANZ gezogenen SEPA-Lastschriften einzulösen.",
          "creditorId": "Creditor-ID: AT27ZZZ00000002554",
          "holder": "Kontoinhaber:in (Name/Firma)",
          "ref": "Mandatsreferenz",
          "refPlace": "MANZ-Kundennummer (falls bekannt)",
          "iban": "IBAN",
          "bic": "BIC"
        },
        "privacy": {
          "title": "Rechtliches & Datenschutz",
          "agb": "AGB & Entgelt: Es gelten die Allgemeinen Geschäftsbedingungen (AGB), Leistungsbeschreibungen (LB) und Entgeltbestimmungen (EB) von MANZ infoDienste (abrufbar unter manz.at/agb).",
          "wertsicherung": "Wertsicherung: Es wird Wertbeständigkeit vereinbart (VPI 2020).",
          "datenschutz": "Datenschutz: Ihre Daten werden zur Vertragserfüllung verarbeitet (Art 6 Abs 1 lit b DSGVO).",
          "newsletter": "Ja, ich möchte Informationen zu MANZ-Produkten, Einladungen und Updates per Newsletter erhalten. (Widerruf jederzeit möglich).",
          "ort": "Ort",
          "datum": "Datum",
          "signatureLabel": "Digitale Unterschrift",
          "signature": "Bitte unterschreiben Sie in das Feld oben."
        }
      },
      "summary": {
        "title": "Zusammenfassung",
        "subtitle": "Bitte überprüfen Sie Ihre Angaben vor dem Absenden.",
        "printButton": "Als PDF drucken / speichern",
        "manualSignatureBox": {
            "title": "Manuelle Unterschrift erforderlich?",
            "text": "Falls Sie dieses Formular ausdrucken und handschriftlich unterschreiben lassen, senden Sie den Scan bitte an:",
            "email": "bestellen@manz.at"
        },
        "servicesTitle": "Gewählte Dienste",
        "noServices": "Keine Dienste ausgewählt.",
        "customerTitle": "Kundendaten",
        "labels": {
          "name": "Name/Firma",
          "email": "E-Mail",
          "address": "Adresse",
          "payment": "Zahlung",
          "noPayment": "Keine Zahlungsdaten"
        }
      }
    }
    ```

3.  **Text Accessor (`src/hooks/useText.ts`):**
    Erstelle einen einfachen Hook, um auf den Text zuzugreifen:
    ```typescript
    import { textContent } from '../textContent';
    export const useText = () => {
      return textContent;
    };
    ```

**Erwartetes Ergebnis:** Drei neue Dateien (`types.ts`, `textContent.ts`, `hooks/useText.ts`), die exakt den Vorgaben entsprechen. Keine Änderungen an `App.tsx` oder anderen Dateien.