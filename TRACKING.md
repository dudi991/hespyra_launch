# TRACKING.md — was HESPYRA zählt

Arbeitspapier, nicht veröffentlichen. tools/staging.js nimmt nur HTML-Seiten und die Ordner aus
MIT mit; diese Datei steht damit auf keinem Server.

Stand: T220. Zähldienst: Umami Cloud, Website-ID 1ecf682b-8921-492c-9b42-71f46a9cae65, eingebunden
als `<script defer src="https://cloud.umami.is/script.js">` auf jeder Seite.

## Grundsatz

An Umami geht nur der Name des Ereignisses und die eine Eigenschaft `quelle`. Nie eine Mailadresse,
nie der Inhalt eines Feldes, nie eine Kennung des Besuchers aus unserem Code. Die Adresse kennt nur
rapidmail. Auch der Merker in sessionStorage, der die Anmeldung über die Danke-Seite trägt, enthält
nur Sprache, Quelle und Zeitstempel.

## Die vier Ereignisse

| Name | Auslöser | Eigenschaften | Bedeutung |
|---|---|---|---|
| `anmeldung_geoeffnet` | Jemand klappt ein Anmeldefeld auf (Startmail im Hero, auf der Kakao- oder der Löffelseite). Nur beim Öffnen, nie beim Schließen, höchstens einmal je Seitenaufruf und Quelle. | `quelle`: hero, kakao, loeffel | Interesse. Der Knopf hat gewirkt, die Adresse steht noch nicht da. |
| `anmeldung_abgeschickt` | Das Formular wird abgesendet. Gezählt wird der Versuch, nicht der Erfolg. | `quelle`: hero, kakao, loeffel, artikel, newsletter-unten | Absicht. Ob rapidmail die Adresse annimmt, steht hier noch nicht fest. |
| `anmeldung_angenommen` | Die Danke-Seite (danke.html, danke-en.html) wird nach einer echten Anmeldung angezeigt. Genau einmal je Anmeldung: Der Merker aus T197 muss vorliegen und wird beim Lesen gelöscht. | `quelle`: die Quelle des Formulars, aus dem Merker; `unbekannt`, wenn der Merker aus der Zeit vor T220 stammt | rapidmail hat die Adresse angenommen und die Bestätigungsmail verschickt. |
| `anmeldung_bestaetigt` | bestaetigt.html bzw. bestaetigt-en.html wird geladen — das Ziel des Links aus der Bestätigungsmail. | `quelle`: immer `unbekannt` | Double Opt-in abgeschlossen. Erst hier steht jemand wirklich in der Liste. |

## Die Quellen

| Wert | Wo |
|---|---|
| `hero` | Startmail-Feld im Hero der Startseite (index.html, index-en.html) |
| `kakao` | Startmail-Feld unter dem Knopf der Kakaoseite |
| `loeffel` | Startmail-Feld unter dem Knopf der Löffelseite |
| `artikel` | Newsletter-Block am Fuß eines Journalartikels (artikel-*.html, 28 Seiten). Welcher Artikel es war, steht im Seitenaufruf, nicht im Ereignis. |
| `newsletter-unten` | Newsletter-Block am Fuß aller übrigen Seiten mit Formular (20 Seiten: Startseite, Kakao, Löffel, Rezeptur, Journal und Rubriken) |

## Seitenaufrufe

Für den Aufruf einer Produktseite gibt es kein eigenes Ereignis. Umami zählt Seitenaufrufe von
kakao.html, kakao-en.html, loeffel.html und loeffel-en.html ohnehin; ein zusätzliches Ereignis
wäre dieselbe Zahl zweimal. Dasselbe gilt für den Weg dorthin: Der Knopf „Zum Kakao" auf der
Startseite trägt seit T220 kein Ereignis mehr, sein Klick steht als Seitenaufruf der Zielseite da.

## Was mit T220 weggefallen ist

`newsletter_submit`, `newsletter_angenommen`, `hero-startmail-klick`, `bestellen_click`,
`faq_open`, `formel_liste`, `sprachwechsel`, `erreicht_bestellen`. Die ersten drei sind in den
neuen Namen aufgegangen, die übrigen sind ersatzlos weg. In Umami bleiben die alten Namen in der
Historie stehen; sie werden ab T220 nicht mehr befüllt.

Die Hilfen stehen auf jeder Seite im selben Block: `window.hespyraSpur(name, quelle)` meldet ein
Ereignis, `window.hespyraSpurGeoeffnet(quelle)` meldet `anmeldung_geoeffnet` höchstens einmal je
Seitenaufruf und Quelle. Die Zähler selbst stehen bei den Formularen.

## Grenzen

- **Die Bestätigung ist nur über die Zielseite nachweisbar.** rapidmail meldet uns nicht, wer den
  Link in der Mail geklickt hat. `anmeldung_bestaetigt` zählt nur, wenn rapidmail nach der
  Bestätigung auf bestaetigt.html weiterleitet. Ist das nicht eingetragen, bleibt das Ereignis bei
  null, ohne dass deshalb weniger Leute bestätigt hätten.
- **Die Quelle überlebt die Bestätigung nicht.** Der Merker liegt in sessionStorage und gilt nur in
  dem Tab, in dem das Formular abgeschickt wurde. Der Bestätigungslink wird oft Stunden später und
  auf einem anderen Gerät geklickt. Darum trägt `anmeldung_bestaetigt` immer `unbekannt`. Ein
  längerlebiger Speicher würde das lösen, kostet aber einen Eintrag im Datenschutz und wäre für
  eine Herkunftsangabe zu viel.
- **Eine Sprache je Formular.** Beide Sprachfassungen tragen in dieselbe rapidmail-Liste ein und
  benutzen dasselbe Formular. rapidmail kennt dafür nur eine Erfolgs- und eine Bestätigungsseite.
  Die Sprachweiche der Danke-Seite löst das über den Merker; für die Bestätigungsseite gibt es
  diesen Weg nicht. bestaetigt-en.html steht bereit, wird aber erst erreichbar, wenn es in
  rapidmail eine zweite Liste oder ein zweites Formular gibt.
- **Werbeblocker.** cloud.umami.is steht auf gängigen Blocklisten. Ein spürbarer Teil der Aufrufe
  und Ereignisse fehlt deshalb. Die Zahlen taugen zum Vergleich untereinander, nicht als absolute
  Menge. Fehlt das Script, passiert nichts: Jeder Aufruf steht hinter einer Prüfung auf
  `window.umami`.
- **Abschicken und Verlassen fallen zusammen.** `anmeldung_abgeschickt` wird im selben Moment
  gemeldet, in dem der Browser die Seite verlässt. Hat Umami bis dahin nicht geladen — das Script
  kommt mit `defer` —, geht das Ereignis verloren. Die Wiederholungsversuche in
  `window.hespyraSpur` helfen nur dort, wo die Seite stehen bleibt. `anmeldung_angenommen` ist
  deshalb die verlässlichere Zahl.
- **Kein Personenbezug, keine Verknüpfung.** Aus den Ereignissen lässt sich nicht ablesen, welche
  Anmeldung zu welcher Bestätigung gehört, und erst recht nicht, wer sich angemeldet hat. Die
  Trichterrechnung geht nur über Summen.

## Offen

- Der Satz in LAUNCH-REGELN.md zu `bestellen_click` (Abschnitt zum Bestellen-Knopf) nennt ein
  Ereignis, das es seit T220 nicht mehr gibt. Die Datei wird nur auf ausdrückliche Anweisung
  geändert; der Satz steht also bis dahin falsch da.
- Auf den sieben Seiten ohne Newsletter-Formular (404, danke, danke-en, datenschutz,
  datenschutz-en, impressum, impressum-en) steht noch ein Handler aus der Zeit vor T182
  („Newsletter: nach Absenden eine Zeile", sucht `#nlform` und findet nichts). Er zählt nichts und
  tut nichts; aufräumen, wenn ohnehin jemand an diesen Seiten ist.
