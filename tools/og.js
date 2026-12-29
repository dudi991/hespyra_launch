#!/usr/bin/env node
// T221: Schreibt den Block für die Linkvorschauen (Open Graph, Twitter Card) in jede Seite.
// Aufruf: node tools/og.js [--pruefen]
//
// Hier steht die eine Konstante für den Projektpfad. Jede absolute Adresse in den Metadaten wird
// daraus gebaut — Bild und Seite. Zieht die Seite um, ändert sich diese Zeile und das Skript läuft
// einmal durch; sonst müsste man 57 Seiten einzeln anfassen.
const BASIS = "https://hespyra.com/";

const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const pruefen = process.argv.includes("--pruefen");

// Die Vorschaubilder liegen in img/og/, alle 1200 × 630. Fotos als JPG, Navy-Karten als PNG.
// Erzeugt mit dem Canvas im Browser (T192, T221); die Quellen stehen in img/ und uploads/.
const FOTO = {           // Artikel mit Foto: dieses Foto, auf 1200 × 630 beschnitten
  "artikel-muenchen-1836": "artikel-muenchen-1836.jpg",
  "artikel-november": "artikel-november.jpg",
  "artikel-oldenburg-2052": "artikel-oldenburg-2052.jpg",
  "artikel-see": "artikel-see.jpg",
  "artikel-zweiter-abend": "artikel-zweiter-abend.jpg",
};
const SATZ = ["artikel-2114-mail", "artikel-abendkultur-01", "artikel-balkon", "artikel-dienstag",
  "artikel-italien", "artikel-letzte-runde", "artikel-stadt-nebenan", "artikel-tisch",
  "artikel-unterschaetzte-abende-01"];   // Artikel mit Satzfläche: Navy-Karte je Sprache

function bild(datei) {
  const en = /-en\.html$/.test(datei);
  const stamm = datei.replace(/(-en)?\.html$/, "");
  if (stamm === "kakao") return "kakao.jpg";
  if (stamm === "loeffel") return "loeffel.jpg";
  if (/^journal/.test(stamm)) return en ? "journal-en.png" : "journal.png";
  if (FOTO[stamm]) return FOTO[stamm];                       // beide Sprachen, gleiches Foto
  if (SATZ.includes(stamm)) return stamm + (en ? "-en" : "") + ".png";
  return "start.jpg";                                         // Startseite und alle übrigen Seiten
}

function block(datei, titel, beschreibung) {
  const en = /-en\.html$/.test(datei);
  const b = BASIS + "img/og/" + bild(datei);
  const u = BASIS + (datei === "index.html" ? "" : datei);
  const e = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return [
    `<meta property="og:title" content="${e(titel)}">`,
    `<meta property="og:description" content="${e(beschreibung)}">`,
    `<meta property="og:type" content="${/^artikel-/.test(datei) ? "article" : "website"}">`,
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:locale" content="${en ? "en_GB" : "de_DE"}">`,
    `<meta property="og:locale:alternate" content="${en ? "de_DE" : "en_GB"}">`,
    `<meta property="og:image" content="${b}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${e(titel)}">`,
    `<meta name="twitter:description" content="${e(beschreibung)}">`,
    `<meta name="twitter:image" content="${b}">`,
  ];
}

const fehler = [];
let gezaehlt = 0;
for (const datei of fs.readdirSync(ROOT).filter((n) => n.endsWith(".html")).sort()) {
  const roh = fs.readFileSync(path.join(ROOT, datei), "utf8");
  const NL = roh.includes("\r\n") ? "\r\n" : "\n";
  const zeilen = roh.split(/\r?\n/);
  const titel = (/^<title>([^<]*)<\/title>/m.exec(roh) || [])[1];
  const besch = (/<meta name="description" content="([^"]*)">/.exec(roh) || [])[1];
  if (!titel || !besch) { fehler.push(datei + ": Titel oder Beschreibung fehlt"); continue; }
  const dort = zeilen.findIndex((z) => /^<meta name="description" content=/.test(z));
  const alt = zeilen.filter((z) => /^<meta (property="og:|name="twitter:)/.test(z));
  const neu = block(datei, titel, besch);
  if (pruefen) {
    if (alt.join("|") !== neu.join("|")) fehler.push(datei + ": Block weicht ab");
    const bd = path.join(ROOT, "img", "og", bild(datei));
    if (!fs.existsSync(bd)) fehler.push(datei + ": Vorschaubild fehlt — " + bild(datei));
    gezaehlt++;
    continue;
  }
  const ohne = zeilen.filter((z) => !/^<meta (property="og:|name="twitter:)/.test(z));
  const stelle = ohne.findIndex((z) => /^<meta name="description" content=/.test(z));
  if (stelle < 0 || dort < 0) { fehler.push(datei + ": Beschreibungszeile nicht gefunden"); continue; }
  ohne.splice(stelle + 1, 0, ...neu);
  fs.writeFileSync(path.join(ROOT, datei), ohne.join(NL));
  gezaehlt++;
}
if (fehler.length) { console.error(fehler.join("\n")); process.exitCode = 1; }
console.log((pruefen ? "geprüft: " : "geschrieben: ") + gezaehlt + " Seiten, Basis " + BASIS);
