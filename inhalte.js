/* =====================================================================
   Inhalte der Lernplattform
   ---------------------------------------------------------------------
   Neue Übung oder Animation hinzufügen:
   1. HTML-Datei in den Ordner "uebungen" oder "animationen" legen.
   2. Unten einen neuen Eintrag { ... }, ergänzen (Vorlage am Ende).
   Auf der Startseite wird nach Fach und darin nach Klasse sortiert.
   Innerhalb einer Klasse gilt die Reihenfolge in dieser Datei.
   ===================================================================== */

const SEITE = {
  titel: "Naturwissenschaften",
  untertitel: "Übungen und Animationen für den Unterricht"
};

const INHALTE = [

  /* ---------- Chemie ---------- */
  {
    symbol: "Ion",
    titel: "Atom oder Ion?",
    fach: "Chemie",
    klasse: 9,
    thema: "Atombau",
    art: "Übung",
    beschreibung: "Schalenmodelle lesen, Ionenladung bestimmen und Ionen nach der Oktettregel bilden.",
    link: "uebungen/atom-oder-ion.html"
  },
  {
    symbol: "Ie",                         // kurz, groß auf der Kachel
    titel: "Ionisierungsenergie und Schalenmodell",
    fach: "Chemie",
    klasse: 9,
    thema: "Atombau",
    art: "Animation",                     // "Übung" oder "Animation"
    beschreibung: "Elektronen nacheinander entfernen – vom Energiestufenmodell zum Schalenmodell.",
    link: "animationen/ionisierungsenergie-schalenmodell.html"
  },
  {
    symbol: "NaCl",
    titel: "Natriumchlorid aus den Elementen",
    fach: "Chemie",
    klasse: 9,
    thema: "Ionenbindung",
    art: "Animation",
    beschreibung: "Energie in Teilschritten: von Natrium und Chlor bis zum Ionengitter.",
    link: "animationen/natriumchlorid-ionengitter.html"
  },
  {
    symbol: "Oz",
    titel: "Oxidationszahlen üben",
    fach: "Chemie",
    klasse: 10,
    thema: "Redoxreaktionen",
    art: "Übung",
    beschreibung: "Strukturformeln mit Elektronegativität und Summenformeln mit Rechenregeln – in Stufen vom Einstieg bis zum Profi.",
    link: "uebungen/oxidationszahlen.html"
  },
  {
    symbol: "Gg",
    titel: "Einstellung des Gleichgewichts",
    fach: "Chemie",
    klasse: 11,
    thema: "Chemisches Gleichgewicht",
    art: "Animation",
    beschreibung: "Estersynthese und Esterhydrolyse: Wie sich ein dynamisches Gleichgewicht einstellt.",
    link: "animationen/gleichgewicht-einstellung.html"
  },
  {
    symbol: "Gc",
    titel: "Gleichgewicht: Einfluss der Konzentration",
    fach: "Chemie",
    klasse: 11,
    thema: "Chemisches Gleichgewicht",
    art: "Animation",
    beschreibung: "Eisenthiocyanat: Stoffe zugeben oder entziehen und Q mit K vergleichen.",
    link: "animationen/gleichgewicht-konzentration.html"
  },
  {
    symbol: "Gp",
    titel: "Gleichgewicht: Einfluss des Drucks",
    fach: "Chemie",
    klasse: 11,
    thema: "Chemisches Gleichgewicht",
    art: "Animation",
    beschreibung: "NO₂/N₂O₄ im Kolbenprober: zusammenpressen und auseinanderziehen.",
    link: "animationen/gleichgewicht-druck.html"
  },
  {
    symbol: "GT",
    titel: "Gleichgewicht: Einfluss der Temperatur",
    fach: "Chemie",
    klasse: 11,
    thema: "Chemisches Gleichgewicht",
    art: "Animation",
    beschreibung: "NO₂/N₂O₄ im Wasserbad: Wie die Temperatur Farbe und K verändert.",
    link: "animationen/gleichgewicht-temperatur.html"
  },

  /* ---------- Biologie ---------- */
  {
    symbol: "Hz",
    titel: "Der Herzschlag",
    fach: "Biologie",
    klasse: 8,
    thema: "Herz und Kreislauf",
    art: "Animation",
    beschreibung: "Die vier Phasen der Herztätigkeit mit Klappen, Blutfluss und Herztönen.",
    link: "animationen/herzschlag-phasen.html"
  },

  /* Vorlage – Kommentarzeichen entfernen und ausfüllen:
  {
    symbol: "Ab",
    titel: "Titel der Animation",
    fach: "NwT",
    klasse: 9,
    thema: "Thema",
    art: "Animation",
    beschreibung: "Kurzer Satz, worum es geht.",
    link: "animationen/dateiname.html"
  },
  */
];
