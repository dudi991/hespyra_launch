Beim Einbau von Preis, Warenkorb und Checkout bleibt unverändert:
– keine Rabatte, Badges, Countdowns, Icons, Versalien (außer Kicker)
– Rahmenknöpfe: seit T143/T144 nur im Bestellbereich der Startseite — die beiden Wege auf die
  Verkaufsseiten („Zum Kakao", „Zum Löffel"). 1px Rand in Tinte, transparenter Grund, sonst wie der
  gefüllte Knopf. Sonst nirgends.
– kein Rabatt fürs Newsletter-Anmelden, kein Popup, kein Overlay
– Farben: paper #fbfbf9, ink #14140f, hairline #dedcd4, navy #141F33, Safran #C24F16 im Punkt
  (Trennpunkt und, seit T154, Jetzt-Punkt) und in Links — siehe unten
– Ortszeit, Schlusszeile, Wahrheit-Band, Reihenfolge der Abschnitte
– Mono nur für Zeit, Menge, Preis, Charge
– Kauf-Knopf auf den Verkaufsseiten: „In den Warenkorb", sonst nichts
– Startseite: Buttons führen auf die Verkaufsseiten, Anmeldung nur dort
– Dose statt Standbeutel: Die Verpackung heißt in sichtbarem Text und Meta „Dose" (EN „tin"), die Produktzeile
  überall „Dose · 180 g · 30 Abende" (EN „Tin · 180 g · 30 evenings"). Die Klasse .beutel bleibt,
  bis die Bilder eine Dose zeigen. Seit T122 nennen auch die Alt-Texte die Dose, obwohl die Bilder noch
  den Beutel zeigen. Die Portionsangabe „pro Portion (6 g)" in der Formel bleibt.

Bis Launch ersetzt (T94): Auf kakao.html und loeffel.html steht statt „In den Warenkorb" ein Knopf im
gleichen Stil mit „Noch nicht zu haben. Eine Mail, wenn doch." (EN seit T122 „Let me know when it’s
ready."). Seit T123 springt er nicht mehr zum Newsletter, sondern klappt darunter ein E-Mail-Feld auf.
Es trägt seit T124 in dieselbe rapidmail-Liste ein wie der Newsletter — eine Liste, eine Abmeldung.
Seit T144 steht das auf der Startseite nicht mehr: dort führen „Zum Kakao" und „Zum Löffel" auf die
Verkaufsseiten, die Anmeldung gibt es nur dort. Die Kennung cartbtn bleibt am Knopf der Startseite.
Ereignisse und ihre Bedeutung stehen in TRACKING.md.
Zum Launch zurück auf „In den Warenkorb"; der Rückweg steht als Kommentar im HTML.

Geschmacksgarantie: Bedingungen vor Launch festlegen und rechtlich prüfen.

Löffel: Edelstahl, Gravur „6 g", kein Logo. Produktbilder zeigen den echten Löffel.

Schriften (T198): Plex Sans spricht für das Produkt, Newsreader für Abend und Journal, Plex Mono
für Messbares.

Stempel (T198): Ort · Uhrzeit steht nur unter echten Situationen. Freisteller bleiben ohne
Unterschrift. Deshalb trägt das Bild zu „Kakao und echte Vanille." auf der Startseite seit T198
keine vorbereitete Unterschrift mehr.

Änderungen daran nur mit ausdrücklicher Anweisung „Launch-Regel ändern".

Humor: höchstens ein trockener Satz pro Abschnitt. Der interessante Satz darf klein sein; danach nicht erklären.

Journal: fünf Rubriken (Beobachtungen, Abendkultur, 100 Menschen. 100 Abende., ORTSZEIT, Unternehmungen). Unternehmungen-Bilder und -Texte nur in Abendwelt und Journal, nie in Produktabschnitten.
Artikelvorlage: Nummer, Datum und Lesezeit, Vorspann, optional ein herausgehobener Gedanke,
Ortszeit-Stempel als Schlusszeichen, genau eine Empfehlung.
N° zählt Artikel nach Veröffentlichungsdatum. Die Reihe „100 Menschen. 100 Abende." zählt Menschen
und trägt statt einer Reihennummer „X von 100" — die Position des Beitrags in der Reihe.

Artikel der Reihe „100 Menschen. 100 Abende." tragen ihren Ortszeit-Stempel unter dem Titel und
keinen zweiten am Textende.

Das Journal-Band der Startseite zeigt einen empfohlenen Artikel, nicht automatisch den neuesten.

Bild zum Abend (T207): Text und Bild spielen am selben Abend. Gibt es kein passendes Foto, bekommt
der Artikel eine Satzfläche. Die Satzfläche steht in derselben Kachel wie sonst das Foto, trägt
einen Satz aus dem Artikel in Newsreader und ersetzt es überall, wo der Artikel als Karte
erscheint. Im Artikel selbst steht dann kein Bild — auch kein zweites, ausgeliehenes.

Navy nie mit einem menschenleeren Nachtbild kombinieren (T207).

Die Kopfzeile ist ab 860 px nicht fest und hat keine Trennlinie. Unter 860 px bleibt sie fest, weil
das Menü dort der einzige Weg durch die Seite ist.

Kopfzeile (T180): links das Logo, in der Bildschirmmitte die Ortszeit mit dem Abendfoto als Vorschau
beim Überfahren, rechts die Navigation mit „Journal", „Was drin ist", „Bestellen" und „EN". Die
Trennlinie unter der Kopfzeile erscheint erst beim Scrollen. „Fragen" steht nur im Footer.
„Bestellen" führt auf die Verkaufsseite (kakao.html), nicht auf einen Abschnitt der Startseite.

Kopfzeile am Abend (T200): Von 18:00 bis 04:59 Uhr steht die Kopfzeile in Navy. Die Uhrzeit ist
die des Besuchers. Leiste #141F33, Schrift #eef1f6, der gedämpfte Ton #93a0ba; der Safranpunkt
bleibt, Hover und Fokus bleiben Safran. Ohne JavaScript bleibt die helle Fassung.

Safranpunkt (T154, T155): Der Punkt in Safran #C24F16 bedeutet auf der ganzen Website „jetzt". Er
steht zwischen Ort und Uhrzeit in der Kopfzeile und in den Bildunterschriften der Momente. In der
Sprechzeit (dienstags und donnerstags, 18:00–20:59 Uhr, Europe/Berlin, nicht die Uhr des Besuchers;
Wochentag und Uhrzeit beide dort, Sommerzeit über Intl) färbt sich der Trennpunkt zwischen E-Mail
und Telefonnummer im Footer safran. Außerhalb der Sprechzeit bleibt er grau. Es gibt keinen
zusätzlichen Punkt. Der Footer nennt dieselbe Zeit: „Abendsprechstunde. Dienstags und donnerstags,
18–21 Uhr." (T219). Ändert sich die Sprechzeit, ändern sich beide Stellen zusammen — die
Wochentage stehen als TAGE am Anfang des Footer-Skripts jeder Seite.

Safran (T198): Safran steht im Punkt und färbt Links beim Überfahren und bei Tastaturfokus. Sonst
wird Safran nicht benutzt: kein Hinweis, kein Knopf, keine Fläche.

Projektpfad (T154): 404.html trägt <base href="/hespyra_launch/">. Der Server liefert die Datei unter
jeder falschen Adresse aus, auch aus Unterordnern — relative Pfade zeigten dann ins Leere. Beim Umzug
auf die eigene Domain wird dort aus /hespyra_launch/ ein /. Eine Stelle, eine Zeile. Alle übrigen
Seiten bleiben bei relativen Pfaden.

Erfolgsseite der Anmeldung (T184): Beim Umzug auf die Domain: Erfolgsseite im rapidmail-Formular auf
https://hespyra.com/danke.html ändern. rapidmail kennt nur eine; die englische erreicht, wer sich auf
einer englischen Seite angemeldet hat — das Formular merkt sich die Sprache, danke.html leitet dann
auf danke-en.html weiter.

Bestätigungsseite (T220/T222): Beim Umzug auf die Domain: Zielseite nach Bestätigung im
rapidmail-Formular auf https://hespyra.com/bestaetigt.html ändern. Auch hier kennt rapidmail nur
eine; bestaetigt.html leitet nach der Browsersprache auf bestaetigt-en.html weiter.
