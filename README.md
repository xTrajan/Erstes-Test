# Marcels Platin-Trophäen

Persönliche PlayStation-Trophäen-Website mit 40 Platin-Spielen.

## Start

`index.html` direkt im Browser öffnen. Es werden weder ein Build-Schritt noch externe JavaScript-Bibliotheken benötigt. Die Cover liegen lokal unter `images/`. Links zu Kritikerwertungen öffnen die jeweiligen Websites.

## Aufbau

- `games.js` enthält die zentralen Spieldaten und die geschätzte Schwierigkeit.
- `app.js` erstellt die Ansichten und verwaltet Suche, Filter, Sortierung und persönliche Bewertungen.
- `styles.css` enthält die Gestaltung und die Anpassungen für kleine Bildschirme.
- `tests/app.test.js` prüft Kennzahlen und die Auswahl der Spiele.

Persönliche Bewertungen und Schwierigkeit werden im lokalen Browser-Speicher unter `marcel-platin-v1` abgelegt. Vorhandene Werte aus der früheren Version werden übernommen, sofern sie gültig sind. Browser können die Speicherung bei lokal geöffneten Dateien einschränken.

## Tests

Mit Node.js 18 oder neuer `node --test tests/app.test.js` ausführen.

Die Gesamtwerte für alle 120 Spiele und alle Trophäen sind separat erfasste Angaben. Die Kennzahlen der 40 Platin-Spiele werden aus `games.js` berechnet.

## Entdecken und Favoriten

Die Sammlung lädt jeweils zwölf Karten. Über „Zufälliges Spiel“ öffnet sich eine Detailansicht. Favoriten werden getrennt von Bewertungen im Browser gespeichert und lassen sich über den Filter anzeigen. Eigene Bewertungen sind pro Karte aufklappbar.

## Minecraft-Cover

Das Minecraft-Motiv stammt aus dem [offiziellen Key-Art-Update](https://www.minecraft.net/en-us/article/key-art-update). Bildrechte liegen bei Microsoft/Mojang.

## Spiele vergleichen

Über „Vergleichen“ auf einer Karte oder den Bereich „Vergleich“ lassen sich zwei Spiele anhand ihrer Kennzahlen gegenüberstellen.

## Interaktive Statistiken

Das aufklappbare Statistik-Menü zeigt Genres, Platin-Jahre, Spielstunden und Schwierigkeit. Ein Klick auf einen Balken öffnet die zugehörigen Spiele. Die Diagramme werden erst beim Öffnen erstellt.

## Sprachen

Oben rechts lässt sich zwischen Deutsch, Englisch und Dari wechseln. Die Auswahl wird lokal gespeichert. Dari verwendet die Leserichtung von rechts nach links. Übersetzungen und Spielbeschreibungen liegen in `i18n.js`.

## Bedienung und Leistung

Spielkarten werden wiederverwendet und beim Nachladen ergänzt. Bewertungen werden nach kurzer Pause gespeichert und beim Verlassen der Seite abgeschlossen. Die Detailansicht bietet ähnliche Spiele und eine weitere Zufallsauswahl. Animationen respektieren die Systemeinstellung für reduzierte Bewegung.
