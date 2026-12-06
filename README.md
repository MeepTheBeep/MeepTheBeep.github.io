# Lernplattform – Naturwissenschaften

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
     symbol: "Ab",
     titel: "Titel der Animation",
     fach: "Chemie",
     klasse: 9,
     thema: "Atombau",
     art: "Animation",
     beschreibung: "Kurzer Satz, worum es geht.",
     link: "animationen/dateiname.html"
   },
   ```

3. *Commit changes* – nach etwa einer Minute ist die Kachel online.

Die Startseite sortiert nach **Fach** und darin nach **Klasse** (aufsteigend).
Ein neues Fach (z. B. `"NwT"`) erscheint automatisch als Filter-Knopf, eine neue
Klasse automatisch als Überschrift. Einträge ohne `klasse` landen unter „Weitere“.
Das Thema steht klein oben links auf der Kachel.

**Optional:** Damit die Schüler aus der Übung zurückfinden, oben in die Datei einen Link
`<a href="../index.html">Übersicht</a>` setzen (wie in `uebungen/oxidationszahlen.html`).

## Datenschutz

Die Seiten laden keine externen Schriften, Skripte oder Tracker. Fortschritt in den Übungen
wird nur im Browser des jeweiligen Geräts gespeichert (localStorage).
