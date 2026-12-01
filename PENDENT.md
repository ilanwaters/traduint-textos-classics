# Pendent

## Orientacions de la PAU

- Quan es publiquin les orientacions de llatí del curs 2027-28, actualitzar `docs/orientacions-pau-llati.pdf` (l'antic, a `docs/arxiu/`), `#pau-llati` (`pau/llati.js`) i, si cal, l'Annex 1 (`etims/llati.js`) i l'Annex 2 (`expressions/llati.js`).
- Posar a `pau/llati.js` l'enllaç directe al PDF oficial de llatí, al costat de la pàgina general del Canal Universitats.

## Taules de consulta de grec

`taules/grec.js` amb el mateix format que `taules/llati.js` (vegeu README.md, «Taules de consulta»): article, 1a, 2a i 3a declinació, adjectius, pronoms (αὐτός, οὗτος, ὅς) i verb (desinències, augment, marques de temps, εἰμί, participis). Quan hi sigui, el botó 📋 Taules sortirà sol als textos de grec.

## Versió en castellà

Objectiu: que la web es pugui fer servir en català o en castellà, amb un selector «CA / ES» a la capçalera.

### 1. La interfície
- Treure tots els textos fixos de `js/motor.js` (botons, títols de pantalla, instruccions, missatges de la graella…) a un fitxer `js/idiomes.js` amb dos diccionaris, `ca` i `es`.
- El motor fa servir sempre una funció `t("clau")`.
- L'idioma triat es desa al navegador (localStorage, amb try/catch) i, si no n'hi ha cap, es fa servir el del navegador.

### 2. El contingut dels textos
- El text llatí o grec, el vocabulari (els enunciats) i la divisió en frases no canvien.
- Cal traduir: `context`, `notes`, `sepnotes`, la columna de funció i de significat de les graelles, `units[].notes`, les traduccions (`tr`, `otr`, `fulltr`), les regles de `indep`, `indepTask`, els significats del vocabulari i les fitxes.
- Proposta: un fitxer per text i idioma, `textos/es/aristip.js`, que només conté els camps traduïts i sobreescriu els catalans. Si un text no té versió castellana, es mostra en català amb un avís.
- Les traduccions (literal, ajustada i natural) s'han de refer, no traduir del català: el castellà té els seus propis girs.

### 3. Les preguntes d'examen
- A la versió castellana, els enunciats de l'examen es mostren tal com són (`original`), sense la nota d'adaptació.
- A les preguntes d'etimologia, es fan servir les paraules castellanes de l'original.

### Ordre recomanat
1. Interfície (`js/idiomes.js`) i selector.
2. Un text de prova en castellà.
3. La resta de textos i les fitxes.
