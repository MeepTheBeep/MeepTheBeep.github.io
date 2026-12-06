# Lernplattform – Chemie & NwT

Adresse für die Schülerinnen und Schüler: **https://meepthebeep.github.io**

## Aufbau

| Datei / Ordner      | Inhalt                                              |
|---------------------|-----------------------------------------------------|
| `index.html`        | Startseite mit Suche, Fach-Filter und Kacheln       |
| `inhalte.js`        | **Liste aller Übungen und Animationen** – nur hier wird gepflegt |
| `uebungen/`         | Übungen (je eine HTML-Datei)                        |
| `animationen/`      | Animationen (je eine HTML-Datei)                    |

## Neue Übung oder Animation hinzufügen

1. HTML-Datei in `uebungen/` oder `animationen/` hochladen
   (auf GitHub: Ordner öffnen → *Add file* → *Upload files*).
   Dateinamen ohne Leerzeichen und Umlaute, z. B. `chemisches-gleichgewicht.html`.
2. `inhalte.js` öffnen (Stift-Symbol) und einen Eintrag ergänzen:

   ```js
   {
     symbol: "Gg",
     titel: "Chemisches Gleichgewicht",
     fach: "Chemie",
     thema: "Gleichgewichte",
     art: "Animation",
     beschreibung: "Kurzer Satz, worum es geht.",
     link: "animationen/chemisches-gleichgewicht.html"
   },
   ```

3. *Commit changes* – nach etwa einer Minute ist die Kachel online.

Ein neues Fach (z. B. `"NwT"`) erscheint automatisch als Filter-Knopf,
neue Themen automatisch als Überschrift.

**Optional:** Damit die Schüler aus der Übung zurückfinden, oben in die Datei einen Link
`<a href="../index.html">Übersicht</a>` setzen (wie in `uebungen/oxidationszahlen.html`).

## Datenschutz

Die Seiten laden keine externen Schriften, Skripte oder Tracker. Fortschritt in den Übungen
wird nur im Browser des jeweiligen Geräts gespeichert (localStorage).
