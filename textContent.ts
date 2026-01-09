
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
    "productsTitle": "Produktauswahl",
    "bonitaetTitle": "Bonität & Compliance",
    "products": {
      "fb": { "title": "Firmenbuch", "desc": "Inkl. MANZ Firmenregister. Umfassende Unternehmensinformationen." },
      "gb": { "title": "Grundbuch", "desc": "Zugang zur Grundstücksdatenbank. Antrag für Personenverzeichnis erforderlich." },
      "wiereg": { "title": "WiEReG", "desc": "Register der wirtschaftlichen Eigentümer. Identitätsnachweis erforderlich.", "badge": "NEU" },
      "exda": { "title": "Exekutionsdaten", "desc": "EXDA. Zugang zu Exekutionsdaten für Rechtsanwälte & Notare." },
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
      "anschriftencodes": "Anschriftencodes (nur RA/Notare)",
      "permissions": "Berechtigung",
      "allUsers": "Für alle Benutzer:innen",
      "specificUsers": "Nur spezifische Benutzer:innen",
      "specificUsersPlaceholder": "E-Mail-Adressen (kommagetrennt)",
      "reset": "Reset",
      "antrag": "Antrag PV-GB",
      "antragSub": "Befugnis gemäß Grundbuchumstellungsgesetz (GUG):",
      "notar": "Notar:in gemäß § 6 Abs 2 Z 1 GUG",
      "ra": "Rechtsanwalt/anwältin gemäß § 6 Abs 2 Z 1a GUG",
      "dienststelle": "Dienststelle gemäß § 6 Abs 2 Z 2 GUG"
    },
    "software": {
      "title": "Software – Drittanbieter",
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
      "title": "Rechtliche Bestätigungen",
      "ksv": "KSV1870",
      "ksvText": "Bestätigung des berechtigten Interesses gemäß Art 6 Abs 1 lit f DSGVO.",
      "crif": "CRIF",
      "crifText": "Bestätigung zur Abfrage ausschließlich bei berechtigtem Interesse."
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
      "email": "E-Mail", "website": "Website", "telefon": "Telefon", "fax": "Fax",
      "telSub": "+43 1 123456"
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
};
