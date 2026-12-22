/* Beispieldaten für die Vorschau des Teilnehmerbereichs. Später liefert sie der Konto-Dienst je angemeldeter Person. */
window.DEVUNOX_PORTAL = {
 "kurs": {
  "titel": "SAP-Anwendungsbetreuung Qualitätsmanagement",
  "umfang": "Bausteine 1, 5 und 6 · 240 Unterrichtseinheiten · 6 Wochen"
 },
 "zeit": "Montag bis Freitag, 08:30 bis 15:45 Uhr",
 "zeitKurz": "08:30 bis 15:45 Uhr",
 "bausteine": [
  {
   "id": "grundlagen",
   "nr": 1,
   "kurz": "Grundlagen",
   "titel": "SAP S/4HANA Grundlagen und Navigation",
   "ue": 40,
   "tage": 5,
   "seite": "sap-s4hana-grundlagen-schulung.html",
   "wochen": [
    {
     "titel": "Woche 1: Einstieg in SAP S/4HANA",
     "tage": [
      {
       "t": "SAP und SAP S/4HANA im Überblick",
       "inh": "Was ein ERP-System leistet; Entwicklung von SAP R/3 über SAP ERP 6.0 zu SAP S/4HANA; In-Memory-Datenbank SAP HANA; Betriebsmodelle On-Premise, Private Cloud und Public Cloud; Systemlandschaft und Mandantenkonzept",
       "ueb": "Erste Anmeldung, Kennwort ändern, Benutzerdaten und Festwerte pflegen, Oberfläche erkunden"
      },
      {
       "t": "Navigation",
       "inh": "SAP Fiori Launchpad mit Bereichen, Kacheln, Suche und App-Finder; SAP GUI mit Menübaum, Favoriten und mehreren Modi; Feldhilfe und Wertehilfe; Listen mit Layouts und Varianten; Export nach Excel",
       "ueb": "Launchpad einrichten, Favoriten anlegen, Liste filtern, Layout sichern, Daten exportieren"
      },
      {
       "t": "Organisationsstrukturen und Stammdaten",
       "inh": "Mandant, Buchungskreis, Werk, Lagerort, Einkaufsorganisation, Verkaufsorganisation; Geschäftspartner als zentrales Stammdatum mit Rollen; Materialstamm mit Materialarten und Sichten",
       "ueb": "Organisationsstruktur des Modellunternehmens anzeigen; je einen Geschäftspartner und ein Material mit eigenem Kürzel anlegen"
      },
      {
       "t": "Integrierte Geschäftsprozesse",
       "inh": "Beschaffung von der Bestellanforderung bis zur Rechnung; Vertrieb vom Kundenauftrag bis zur Faktura; Produktion vom Bedarf bis zum Wareneingang; Qualitätsprüfung im Ablauf; Belegfluss; Verbindung von Materialbeleg und Buchhaltungsbeleg",
       "ueb": "Geführt eine Bestellung mit Wareneingang und Rechnung buchen; geführt einen Kundenauftrag mit Lieferung und Faktura buchen; Belegfluss anzeigen"
      },
      {
       "t": "Auswertungen, Berechtigungen, Abschluss",
       "inh": "Standardlisten und analytische Fiori-Apps; Rollen und Berechtigungen aus Anwendersicht; Hilfequellen; Wiederholung",
       "ueb": "Bestands- und Bestelllisten auswerten; Abschlussprüfung Theorie und Praxis"
      }
     ]
    }
   ]
  },
  {
   "id": "qm",
   "nr": 5,
   "kurz": "SAP QM",
   "titel": "SAP QM: Qualitätsmanagement",
   "ue": 160,
   "tage": 20,
   "seite": "sap-qm-schulung.html",
   "wochen": [
    {
     "titel": "Woche 1: Qualitätsplanung",
     "tage": [
      {
       "t": "SAP QM im Überblick",
       "inh": "Qualitätsplanung, Qualitätsprüfung, Qualitätslenkung, Qualitätsmeldungen; Einbindung in Beschaffung, Produktion und Vertrieb; Neuerungen in SAP S/4HANA; Bezug zu ISO 9001",
       "ueb": "Einen vorbereiteten Wareneingang mit Prüflos verfolgen: Bestand, Prüflos, Status"
      },
      {
       "t": "Prüfeinstellungen im Materialstamm",
       "inh": "Sicht Qualitätsmanagement; Prüfarten und ihre Auslöser; Prüfung mit Plan, mit Spezifikation, ohne Plan; QM-Steuerschlüssel; Zeugnispflicht",
       "ueb": "Prüfarten für eigene Materialien aktivieren und die Wirkung testen"
      },
      {
       "t": "Grundstammdaten, Teil 1",
       "inh": "Kataloge mit Codegruppen und Auswahlmengen für Merkmalsausprägungen, Fehlerarten, Ursachen, Maßnahmen und Verwendungsentscheide; Stammprüfmerkmale quantitativ und qualitativ; Prüfmethoden",
       "ueb": "Codegruppen und Auswahlmenge anlegen; Stammprüfmerkmale und Prüfmethode anlegen"
      },
      {
       "t": "Grundstammdaten, Teil 2",
       "inh": "Stichprobenverfahren und Stichprobenplan; Prüfschärfe; Dynamisierungsregel mit Prüfstufen und Skip; Qualitätslage",
       "ueb": "Stichprobenverfahren und Dynamisierungsregel anlegen"
      },
      {
       "t": "Prüfplan",
       "inh": "Plankopf, Vorgänge, Prüfmerkmale; Material-Plan-Zuordnung; Toleranzen; Standardplan und Referenzvorgänge; Stichtag und Änderungsdienst",
       "ueb": "Prüfplan mit quantitativen und qualitativen Merkmalen anlegen; Kurztest"
      }
     ]
    },
    {
     "titel": "Woche 2: Qualität in der Beschaffung",
     "tage": [
      {
       "t": "SAP QM in der Beschaffung",
       "inh": "Qualitätsinfosatz; Lieferantenfreigabe und Sperrfunktionen; technische Lieferbedingungen und Qualitätssicherungsvereinbarung; Statusprofil für die Lieferbeziehung",
       "ueb": "Qualitätsinfosatz anlegen; Bestellung bei gesperrtem Lieferanten testen; Freigabe erteilen"
      },
      {
       "t": "Wareneingangsprüfung",
       "inh": "Prüfloseröffnung beim Wareneingang; Qualitätsprüfbestand; Stichprobenberechnung; Prüflosstatus; Prüfanweisung",
       "ueb": "Wareneingang buchen und das Prüflos anzeigen"
      },
      {
       "t": "Ergebniserfassung",
       "inh": "Arbeitsvorrat; summarische Erfassung und Einzelwerte; Bewertung und Abschluss von Merkmalen; Fehlererfassung zum Merkmal; ungeplante Merkmale",
       "ueb": "Ergebnisse erfassen; Fehler zum Merkmal erfassen"
      },
      {
       "t": "Verwendungsentscheid",
       "inh": "Entscheidungscodes; Bestandsbuchungen in frei, gesperrt, Rücklieferung, Ausschuss; Qualitätskennzahl; Wirkung auf die Dynamisierung bis zum Skip-Lot",
       "ueb": "Verwendungsentscheid treffen; mehrere Lose prüfen, bis ein Skip entsteht"
      },
      {
       "t": "Zeugnisse im Wareneingang, Lieferantenbewertung",
       "inh": "Zeugniseingang überwachen; Qualitätskennzahlen als Teil der Lieferantenbeurteilung",
       "ueb": "Zeugniseingang erfassen; Wochenübung Beschaffung; Kurztest"
      }
     ]
    },
    {
     "titel": "Woche 3: Produktion, Vertrieb und Prüfmittel",
     "tage": [
      {
       "t": "Fertigungsbegleitende Prüfung",
       "inh": "Prüfmerkmale im Arbeitsplan; Prüfpunkte nach Zeit, Menge oder frei; Ergebniserfassung zum Vorgang",
       "ueb": "Arbeitsplan um Prüfmerkmale erweitern; Fertigungsauftrag freigeben; Ergebnisse zu Prüfpunkten erfassen"
      },
      {
       "t": "Prüfung beim Wareneingang aus der Produktion, Chargen",
       "inh": "Frühe Prüfloseröffnung; Chargenklassifizierung; Übernahme von Prüfergebnissen in Chargenmerkmale",
       "ueb": "Wareneingang aus dem Fertigungsauftrag prüfen; Messwerte in die Charge übernehmen und anzeigen"
      },
      {
       "t": "SAP QM im Vertrieb",
       "inh": "Prüfung zur Lieferung; Steuerdaten je Kunde; Qualitätszeugnis im Warenausgang mit Zeugnisvorlage, Zuordnung und Ausgabe",
       "ueb": "Steuerdaten pflegen; Zeugnisvorlage anlegen und zuordnen; Lieferung prüfen und Zeugnis ausgeben"
      },
      {
       "t": "Weitere Prüfanlässe",
       "inh": "Wiederkehrende Prüfung von Chargen mit Terminüberwachung; Prüfung bei Umlagerung; sonstiger Wareneingang; manuelles Prüflos",
       "ueb": "Terminüberwachung einplanen; manuelles Prüflos anlegen"
      },
      {
       "t": "Prüfmittelverwaltung",
       "inh": "Prüfmittel als Equipment; Wartungsplan; Kalibrierprüfung; Sperren des Prüfmittels bei negativem Ergebnis",
       "ueb": "Prüfmittel anlegen, Kalibrierauftrag prüfen und entscheiden; Kurztest"
      }
     ]
    },
    {
     "titel": "Woche 4: Qualitätsmeldungen, Customizing und Abschluss",
     "tage": [
      {
       "t": "Qualitätsmeldungen",
       "inh": "Meldungsarten Kundenreklamation, Mängelrüge an den Lieferanten, interne Problemmeldung; Aufbau mit Positionen, Fehlern, Ursachen, Maßnahmen; Sofortmaßnahmen; Status",
       "ueb": "Je eine Meldung der drei Arten anlegen und bearbeiten"
      },
      {
       "t": "Reklamationsprozesse und Auswertungen",
       "inh": "Lieferantenreklamation mit Rücklieferung; Kundenreklamation mit Retoure; 8D-Bericht; Prüflos- und Meldungslisten; Ergebnishistorie; Regelkarten im Überblick",
       "ueb": "Mängelrüge mit Rücklieferung durchgängig buchen; Listen auswerten"
      },
      {
       "t": "Customizing SAP QM",
       "inh": "Prüfarten und Vorschlagswerte; Prüfloseröffnung; Kataloge für den Verwendungsentscheid; Meldungsarten, Prioritäten, Nummernkreise",
       "ueb": "Eigene Meldungsart mit Katalogprofil einrichten; Vorschlagswerte einer Prüfart ändern und testen"
      },
      {
       "t": "Fallstudie",
       "inh": "Durchgängiger Qualitätsfall: neues Material mit Prüfplan, Wareneingangsprüfung mit Fehler, Mängelrüge, fertigungsbegleitende Prüfung, Lieferung mit Zeugnis",
       "ueb": "Selbstständige Bearbeitung; Vorstellung der Lösung anhand von Prüflosen und Meldungen"
      },
      {
       "t": "Wiederholung und Abschluss",
       "inh": "Offene Fragen; Prüfung; Auswertung und Rückmeldung",
       "ueb": "Abschlussprüfung Theorie (60 Minuten) und Praxis (120 Minuten)"
      }
     ]
    }
   ]
  },
  {
   "id": "fallstudie",
   "nr": 6,
   "kurz": "Fallstudie",
   "titel": "Integrationsfallstudie und Berufseinstieg",
   "ue": 40,
   "tage": 5,
   "seite": "sap-s4hana-integrationsfallstudie.html",
   "wochen": [
    {
     "titel": "Woche 1: Fallstudie und Berufseinstieg",
     "tage": [
      {
       "t": "Arbeiten im SAP-Projekt",
       "inh": "Methode SAP Activate mit den Phasen Discover, Prepare, Explore, Realize, Deploy, Run; Rollen von Berater, Key-User und Entwickler; Fit-to-Standard-Workshop; Fachkonzept, Testfall, Anwenderdokumentation; Ticketbearbeitung im Support",
       "ueb": "Auftrag der Fallstudie lesen; Prozesslandkarte des Falls zeichnen; Aufgaben im Team verteilen"
      },
      {
       "t": "Fallstudie, Teil 1: vom Kundenauftrag zum Material",
       "inh": "Kundenauftrag löst Bedarf aus; Bedarfsplanung; Beschaffung der Komponenten; Wareneingang mit Qualitätsprüfung",
       "ueb": "Kundenauftrag anlegen, Planungslauf starten, Bestellung und Wareneingang buchen, Prüflos entscheiden"
      },
      {
       "t": "Fallstudie, Teil 2: von der Fertigung zur Rechnung",
       "inh": "Fertigungsauftrag mit fertigungsbegleitender Prüfung; Wareneingang des Erzeugnisses; Lieferung mit Qualitätszeugnis; Faktura; Kundenreklamation",
       "ueb": "Fertigungsauftrag durchführen, liefern, fakturieren; Reklamation als Qualitätsmeldung mit Retoure bearbeiten"
      },
      {
       "t": "Testen, Dokumentieren, Übergeben",
       "inh": "Aufbau eines Testfalls; Testdurchführung und Fehlerprotokoll; Anwenderdokumentation; Kurzschulung für Key-User",
       "ueb": "Zwei Testfälle schreiben und gegenseitig ausführen; Kurzanleitung erstellen; Ergebnis in 10 Minuten präsentieren"
      },
      {
       "t": "Berufseinstieg",
       "inh": "Stellenprofile Inhouse-Betreuung, Beratung, Key-User; SAP-Kompetenzprofil; Lebenslauf und Anschreiben; Fachinterview; Stellensuche; Abschlussgespräch",
       "ueb": "Kompetenzprofil und Lebenslauf fertigstellen; Fachinterview in Zweiergruppen üben"
      }
     ]
    }
   ]
  }
 ],
 "dokumente": [
  {
   "baustein": "grundlagen",
   "art": "Lehrplan",
   "titel": "Lehrplan Baustein 1: Grundlagen",
   "datei": "unterlagen/lehrplan-sap-s4hana-grundlagen-schulung.pdf",
   "umfang": "151 KB"
  },
  {
   "baustein": "grundlagen",
   "art": "Foliensatz",
   "woche": 0,
   "titel": "Folien Woche 1: Einstieg in SAP S/4HANA",
   "datei": "unterlagen/folien-sap-s4hana-grundlagen-schulung-woche-1.pdf",
   "umfang": "245 KB"
  },
  {
   "baustein": "grundlagen",
   "art": "Skript",
   "titel": "Skript Baustein 1: Grundlagen",
   "datei": null
  },
  {
   "baustein": "grundlagen",
   "art": "Übungsheft",
   "titel": "Übungsheft mit Musterlösungen, Baustein 1",
   "datei": null
  },
  {
   "baustein": "qm",
   "art": "Lehrplan",
   "titel": "Lehrplan Baustein 5: SAP QM",
   "datei": "unterlagen/lehrplan-sap-qm-schulung.pdf",
   "umfang": "184 KB"
  },
  {
   "baustein": "qm",
   "art": "Foliensatz",
   "woche": 0,
   "titel": "Folien Woche 1: Qualitätsplanung",
   "datei": "unterlagen/folien-sap-qm-schulung-woche-1.pdf",
   "umfang": "242 KB"
  },
  {
   "baustein": "qm",
   "art": "Foliensatz",
   "woche": 1,
   "titel": "Folien Woche 2: Qualität in der Beschaffung",
   "datei": "unterlagen/folien-sap-qm-schulung-woche-2.pdf",
   "umfang": "242 KB"
  },
  {
   "baustein": "qm",
   "art": "Foliensatz",
   "woche": 2,
   "titel": "Folien Woche 3: Produktion, Vertrieb und Prüfmittel",
   "datei": "unterlagen/folien-sap-qm-schulung-woche-3.pdf",
   "umfang": "236 KB"
  },
  {
   "baustein": "qm",
   "art": "Foliensatz",
   "woche": 3,
   "titel": "Folien Woche 4: Qualitätsmeldungen, Customizing und Abschluss",
   "datei": "unterlagen/folien-sap-qm-schulung-woche-4.pdf",
   "umfang": "254 KB"
  },
  {
   "baustein": "qm",
   "art": "Skript",
   "titel": "Skript Baustein 5: SAP QM",
   "datei": null
  },
  {
   "baustein": "qm",
   "art": "Übungsheft",
   "titel": "Übungsheft mit Musterlösungen, Baustein 5",
   "datei": null
  },
  {
   "baustein": "fallstudie",
   "art": "Lehrplan",
   "titel": "Lehrplan Baustein 6: Fallstudie",
   "datei": "unterlagen/lehrplan-sap-s4hana-integrationsfallstudie.pdf",
   "umfang": "147 KB"
  },
  {
   "baustein": "fallstudie",
   "art": "Foliensatz",
   "woche": 0,
   "titel": "Folien Woche 1: Fallstudie und Berufseinstieg",
   "datei": "unterlagen/folien-sap-s4hana-integrationsfallstudie-woche-1.pdf",
   "umfang": "241 KB"
  },
  {
   "baustein": "fallstudie",
   "art": "Skript",
   "titel": "Skript Baustein 6: Fallstudie",
   "datei": null
  },
  {
   "baustein": "fallstudie",
   "art": "Übungsheft",
   "titel": "Übungsheft mit Musterlösungen, Baustein 6",
   "datei": null
  },
  {
   "baustein": null,
   "art": "Glossar",
   "titel": "Glossar Deutsch und Englisch",
   "datei": null
  }
 ],
 "tagesablauf": [
  [
   "08:30 bis 10:00",
   "Wiederholung des Vortags, neues Thema, Vorführung im System",
   1
  ],
  [
   "10:00 bis 10:15",
   "Pause",
   0
  ],
  [
   "10:15 bis 11:45",
   "Geführte Übung im SAP-System",
   1
  ],
  [
   "11:45 bis 12:30",
   "Mittagspause",
   0
  ],
  [
   "12:30 bis 14:00",
   "Vertiefung, zweites Thema, Vorführung im System",
   1
  ],
  [
   "14:00 bis 14:15",
   "Pause",
   0
  ],
  [
   "14:15 bis 15:45",
   "Selbstständige Fallaufgabe im SAP-System, Besprechung, Tagesabschluss",
   1
  ]
 ],
 "ergebnisse": {
  "grundlagen:abschluss": [
   [
    "Theorie",
    88
   ],
   [
    "Praxis",
    92
   ]
  ],
  "qm:w1": [
   [
    "Kurztest",
    87
   ],
   [
    "Systemübung",
    80
   ]
  ]
 },
 "regeln": [
  "Bestanden ab 60 %",
  "Gesamtnote eines Bausteins: 60 % Praxis, 40 % Theorie",
  "Eine kostenlose Wiederholungsprüfung innerhalb von vier Wochen",
  "Teilnahmebescheinigung für alle, bei bestandener Prüfung zusätzlich ein Zertifikat mit Note"
 ],
 "zugang": {
  "sap": [
   [
    "System",
    "SAP S/4HANA, Anmeldesprache Deutsch"
   ],
   [
    "Benutzer",
    "eigener, persönlicher Benutzer"
   ],
   [
    "Zugang",
    "SAP Fiori Launchpad im Browser und SAP GUI"
   ],
   [
    "Verfügbar",
    "rund um die Uhr während der Kurslaufzeit"
   ],
   [
    "Adresse und Benutzername",
    "werden hier hinterlegt"
   ]
  ],
  "klassenzimmer": [
   [
    "Unterricht",
    "Montag bis Freitag, 08:30 bis 15:45 Uhr"
   ],
   [
    "Gruppe",
    "höchstens 12 Teilnehmende"
   ],
   [
    "Kamera",
    "im Unterricht eingeschaltet"
   ],
   [
    "Link zum Klassenzimmer",
    "wird hier hinterlegt"
   ]
  ]
 },
 "technik": [
  "PC oder Notebook mit aktuellem Browser",
  "Kamera und Headset",
  "Zweiter Bildschirm empfohlen",
  "Internetanschluss mit mindestens 16 Mbit/s"
 ],
 "hilfe": [
  [
   "Fachliche Fragen",
   "Ihr Trainer, im Unterricht oder per E-Mail"
  ],
  [
   "Organisatorisches",
   "Verträge, Anwesenheit und Bescheinigungen"
  ],
  [
   "SAP-System",
   "Störungen und Zugangsprobleme"
  ]
 ],
 "kontakt": {
  "mail": "yigit@devunox-consulting.com",
  "tel": "+49 6142 330 60 55"
 }
};
