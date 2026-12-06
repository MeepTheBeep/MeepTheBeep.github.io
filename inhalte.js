/* =====================================================================
   Inhalte der Lernplattform
   ---------------------------------------------------------------------
   Neue Übung oder Animation hinzufügen:
   1. HTML-Datei in den Ordner "uebungen" oder "animationen" legen.
   2. Unten einen neuen Eintrag { ... }, ergänzen (Vorlage am Ende).
   Reihenfolge der Einträge = Reihenfolge auf der Startseite.
   ===================================================================== */

const SEITE = {
  titel: "Chemie & NwT",
  untertitel: "Übungen und Animationen für den Unterricht"
};

const INHALTE = [
  {
    symbol: "Oz",                         // 1–2 Zeichen, groß auf der Kachel
    titel: "Oxidationszahlen üben",
    fach: "Chemie",
    thema: "Redoxreaktionen",
    art: "Übung",                         // "Übung" oder "Animation"
    beschreibung: "Strukturformeln mit Elektronegativität und Summenformeln mit Rechenregeln – in Stufen vom Einstieg bis zum Profi.",
    link: "uebungen/oxidationszahlen.html"
  },

  /* Vorlage – Kommentarzeichen entfernen und ausfüllen:
  {
    symbol: "Gg",
    titel: "Chemisches Gleichgewicht",
    fach: "Chemie",
    thema: "Gleichgewichte",
    art: "Animation",
    beschreibung: "Kurzer Satz, worum es geht.",
    link: "animationen/gleichgewicht.html"
  },
  */
];
