# Traduint textos clàssics

Web per traduir pas a pas textos de llatí i grec de la PAU: separadors, frases simples, frases independents, graella d'anàlisi i traducció.

Autor: Ilan.
Web: https://ilanwaters.github.io/traduint-textos-classics/

## Estructura

```
index.html            pàgina base: capçalera, menú i la llista de scripts
css/estils.css        estils
js/registre.js        crea TEXTS, FITXES, LLICONS, ENTRADES, CATEGORIES, HISTORIES, TAULES, ETIMS, EXPRESSIONS i PAU (es carrega primer)
js/motor.js           dibuixa les pantalles; no cal tocar-lo per afegir textos
fitxes/gramatica.js   fitxes de gramàtica (claus g-…)
taules/*.js           taules de consulta de morfologia, una per llengua (llati.js, grec.js)
etims/*.js            ètims, un fitxer per llengua (llati.js, grec.js)
expressions/*.js      expressions llatines (llati.js)
pau/*.js              «Què entra a la PAU»: resum de les orientacions oficials, un per llengua (llati.js, grec.js)
cultura/*.js          entrades del Diccionari de cultura (un fitxer per entrada)
cultura/categories.js categories del Diccionari, amb la seva introducció
historia/*.js         guies d'història (un fitxer per història: roma.js, grecia.js)
img/cultura/          imatges de les entrades
img/historia/         mapes històrics de la guia d'història
textos/*.js           un fitxer per text
llicons/llati/*.js    lliçons de la Gramàtica llatina
llicons/grec/*.js     lliçons de la Gramàtica grega
llicons/metode.js     pàgina «El mètode»
llicons/sobre.js      pàgina «Qui som i per què»
docs/                 orientacions oficials de la PAU (orientacions-pau-llati.pdf, orientacions-pau-grec.pdf); les versions anteriors, a docs/arxiu/
PENDENT.md            feina pendent
```

És una web estàtica: no necessita servidor ni base de dades. Per provar-la, obre `index.html` al navegador (o fes servir l'extensió Live Server de VS Code).

## Afegir un text

1. Copia un fitxer de `textos/` (per exemple `tit.js`) amb un nom nou, com `textos/catul.js`.
2. Canvia'n el contingut (vegeu el format a sota). L'`id` ha de ser únic: és l'adreça del text (`.../#catul`).
3. Afegeix-ne la línia a `index.html`, al bloc de textos:
   `<script src="textos/catul.js"></script>`
   La portada mostra els 4 últims textos de cada llengua; l'índex (`#textos`) els mostra tots.

També es pot fer amb Claude Code: l'ordre `/afegeix-examen <PDF de l'examen> <A|B>` (a `.claude/commands/afegeix-examen.md`) crea el text a partir d'un examen, amb les preguntes que depenen del text, els enllaços a fitxes, Cultura i ètims, la línia a `index.html` i la font al README, i al final diu quines decisions de traducció cal revisar.

## Pàgines i menú

Les pàgines generals tenen un menú lateral. Al mòbil, el menú s'obre amb el botó «Menú». «Gramàtica llatina» i «Gramàtica grega» són plegables, i dins de cadascuna també ho són els apartats (vegeu «Afegir o omplir una lliçó»). Per defecte surten plegades; si ets dins d'una lliçó o a les Taules, la seva llengua i el seu apartat surten desplegats. Un apartat sense lliçons no surt. Els textos tenen el seu propi menú de passos.

| Adreça | Pàgina |
|---|---|
| `#` | Inici (portada) |
| `#textos`, `#textos-llati`, `#textos-grec` | Índex de textos |
| `#metode` | El mètode (contingut a `llicons/metode.js`) |
| `#llati-…`, `#grec-…` | Lliçons de la gramàtica (vegeu a sota) |
| `#cultura` | Diccionari de cultura: totes les entrades (A–Z), amb cercador i filtre per categoria |
| `#cultura-mapa` | Mapa dels textos: totes les entrades amb `lloc` en un mapa gran |
| `#cultura-cat-<categoria>` | Una categoria: `#cultura-cat-mitologia`, `#cultura-cat-autors-i-obres`… |
| `#cultura-<id>` | Una entrada: `#cultura-dedal` |
| `#historia-roma`, `#historia-grecia` | Guia d'història: línia del temps per èpoques |
| `#historia-<història>-<època>` | Una època dins de la guia: `#historia-roma-puniques` |
| `#taules-llati`, `#taules-grec` | Taules de consulta (contingut a `taules/llati.js` i `taules/grec.js`) |
| `#etims-llati`, `#etims-grec` | Ètims (contingut a `etims/*.js`) |
| `#expressions-llati` | Expressions llatines (contingut a `expressions/llati.js`) |
| `#pau-llati`, `#pau-grec` | Què entra a la PAU (contingut a `pau/*.js`) |
| `#sobre` | Qui som i per què (contingut a `llicons/sobre.js`) |
| `#<id del text>` | Un text |

## Orientació per a qui arriba sol

- **Portada: «Per on començo?».** Tres targetes desplegables (`<details>`) abans de la llista de textos, totes tancades per defecte: «Preparo la PAU», «No he fet mai llatí ni grec» i «M'interessa la història». Tancades, només mostren el títol; tota la targeta s'obre amb un clic o amb el teclat. Obertes, mostren una línia d'explicació, una llista curta d'enllaços, cadascun amb mitja línia que diu per a què serveix, i els botons de sempre («Comença», «Llatí» i «Grec», «Obre la guia»). Els enllaços es fan sols a `home()` (`js/motor.js`): una pàgina que no existeix (per exemple, `#taules-grec`) no hi surt. La web recorda quines targetes són obertes fins que es recarrega la pàgina.
- **«Següent», al final de cada pàgina** (es calcula sol, no cal escriure'l):
  - lliçó: la lliçó següent, en l'ordre del menú (apartat i `ordre`); a l'última lliçó de cada apartat, a més, «Ara posa-ho en pràctica» amb el text `recomanat` de la llengua;
  - «El mètode»: «Tradueix el teu primer text», amb el text recomanat de llatí i el de grec;
  - text (a l'últim pas): «Un altre text», el següent de la mateixa llengua amb un `nivell` igual o una mica més alt.
- **Visita guiada.** La primera vegada que algú obre un text surt una visita de 4 passos: una bombolla que assenyala l'element real i enfosqueix la resta (els passos del text, una paraula subratllada amb punts, una icona ⓘ i el botó «Accepta»). Es fa sobre la graella de la primera frase que té paraules clicables i, en acabar, torna al pas on era l'alumne. Té «Següent», «Salta», una creu i la tecla Esc. Es desa al `localStorage` (clau `ttc-visita-vista`) que ja s'ha vist; si el navegador no deixa desar, no torna a sortir fins que es recarrega la pàgina. L'enllaç «Com funciona?» (al final del menú de passos a l'ordinador i a la capçalera al mòbil) la torna a obrir. Està feta a mà, sense llibreries, a `js/motor.js` (`startTour`).

## Afegir o omplir una lliçó

Cada lliçó és un fitxer a `llicons/llati/` o `llicons/grec/`:

```js
registraLlico({
  id: "llati-relatiu",            // adreça: .../#llati-relatiu
  llengua: "Llatí",               // "Llatí" o "Grec": grup del menú
  apartat: "pau",                 // id d'un apartat (vegeu a sota)
  titol: "El relatiu",
  ordre: 1,                       // posició dins de l'apartat
  html: `<p>…</p>`,               // contingut (HTML)
  practica: [ … ]                 // (opcional) exercici al final; vegeu «Pràctica»
});
```

La gramàtica s'organitza per apartats temàtics, com una gramàtica de butxaca. Són els mateixos per a les dues llengües i es defineixen, en ordre, a `APARTATS` (`js/motor.js`), amb `id`, `nom` i una `intro` opcional:

| `apartat` | Nom | Què hi va |
|---|---|---|
| `intro` | Introducció | Per a qui no ha fet mai llatí o grec |
| `morfologia` | Morfologia | Noms, adjectius, pronoms i verb. El primer element són les Taules de consulta de la llengua |
| `lexic` | Lèxic | Ètims, expressions i transcripció (vegeu «Lèxic»). Els primers elements són les pàgines d'Ètims i d'Expressions |
| `formes` | Formes nominals del verb | Participi, infinitiu, gerundi i gerundiu, supí |
| `casos` | Sintaxi dels casos | Usos dels casos i preposicions |
| `oracio` | Sintaxi de l'oració | Concordança, relatives, subordinades, estil indirecte |
| `pau` | Les construccions de la PAU | El que més surt a les preguntes de gramàtica i més costa de traduir |

- Al menú i a la capçalera de la lliçó surt el nom de l'apartat, sense números: «Gramàtica llatina · Morfologia».
- Un apartat sense lliçons no surt al menú. Morfologia i Lèxic surten també si tenen pàgines fixes (`APFIX`, a `js/motor.js`): les Taules, els Ètims i les Expressions de la llengua, que van abans de les lliçons.
- `intro`: un paràgraf breu, en un requadre, a dalt de la primera lliçó de l'apartat. `{llengua}` es canvia per «llatí» o «grec». Ara en tenen la Introducció i Les construccions de la PAU.

Per afegir una lliçó nova, crea el fitxer i afegeix-ne la línia a `index.html`, al bloc de lliçons. El menú es fa sol a partir de `llengua`, `apartat` i `ordre`. Totes les lliçons tenen contingut, i tots els apartats de les dues gramàtiques en tenen almenys una. Totes segueixen el mateix estil: per a qui no sap gramàtica però sense infantilitzar, amb exemples dels textos de la web, les explicacions llargues darrere de la ⓘ i enllaços a les Taules de consulta.

**Enllaços entre lliçons i fitxes.** Les lliçons s'enllacen entre elles amb `<a href="#<id>">` i amb les Taules amb `data-taula` (vegeu «Taules de consulta»). Una fitxa de gramàtica pot acabar amb `<p class="tmore">Més a la lliçó: <a href="#llati-passiva" data-close="1">…</a></p>`: `data-close` tanca la finestra abans d'anar-hi. Ara el porten `g-perfpas` (El participi i La passiva), `g-deponent` (La passiva), `g-partconc` i `g-ablabs` (Participis: concertat i ablatiu absolut).

**Explicacions llargues (ⓘ).** Dins de l'`html`, un `<div class="mes" data-t="Més sobre l'enunciat">…</div>` no es veu: la seva icona ⓘ surt al final del títol `<h3>` anterior i, en clicar-la, s'hi desplega a sota. `data-t` és el text de la icona (si no n'hi ha, «Més explicació»). Posa'l darrere del contingut breu de cada apartat.

### Lliçons de diccionari

«Com es busca una paraula al diccionari» (bloc 1 del marc curricular, Traducció): `llicons/llati/diccionari.js` (`#llati-diccionari`, Introducció, ordre 4, després de «Les terminacions que delaten el cas») i `llicons/grec/diccionari.js` (`#grec-diccionari`, Introducció, ordre 2, després de «L'alfabet»). Expliquen l'enunciat, com passar de la forma del text a la del diccionari, els paranys, com triar el significat (lligat als «Criteris de traducció») i les abreviatures. Les enllacen, amb una icona ⓘ discreta («Com es busca al diccionari») que porta a la lliçó de la llengua del text:

- el títol de la finestra del 📖 Lèxic;
- el títol «Vocabulari de la frase» de cada graella.

### Pràctica

`practica` (opcional) afegeix un exercici al final de la lliçó: per a cada forma, l'alumne escriu sota quina paraula la buscaria al diccionari i prem «Comprova» (o Retorn). Surt l'enunciat correcte (en vermell, com les solucions) i, darrere d'una ⓘ, el raonament.

```js
practica: [
  { forma: "coniecit",           // tal com surt al text
    text: "dedal",               // id del text d'on surt: se n'hi posa l'enllaç
    lema: "conicio",             // resposta correcta (o una llista: ["vulnus", "uulnus"])
    enunciat: "conicio, -is, -ere, -ieci, -iectum",  // el que es mostra (HTML)
    per: `<p>És un compost…</p>` }  // raonament: quina terminació hem tret i per què
]
```

- Es compara la primera paraula de la resposta (l'alumne pot escriure tot l'enunciat) amb `lema`, sense majúscules, accents, esperits ni iota subscrita. En llatí, a més, *u* = *v* i *i* = *j*.
- Les formes han de sortir de debò als textos (`textos/*.js`) de la mateixa llengua.


`llicons/metode.js` i `llicons/sobre.js` fan servir el mateix format amb `llengua: "general"`: no surten als grups del menú, sinó a les seves entrades fixes.

## Taules de consulta

Taules de morfologia per reconèixer formes mentre es tradueix, no per memoritzar (bloc 1 del marc curricular, Traducció). Hi ha un fitxer per llengua, `taules/llati.js` i `taules/grec.js`, que s'afegeixen a `index.html` just després de les fitxes. A `taules/grec.js` les formes van marcades amb `lang="grc"` i hi ha un bloc més, `article`, que surt el primer:

```js
registraTaules("Llatí", [              // "Llatí" o "Grec": la llengua dels textos on surten
  { id: "decl4",                       // únic dins de la llengua; serveix per enllaçar-hi
    bloc: "noms",                      // "article" (només grec), "noms", "adjectius", "pronoms" o "verb"
    titol: "4a declinació: <i>exitus, -us</i> · <i>cornu, -us</i>", // admet <i>
    html: `<table class="t">…</table>`,  // la taula, amb class="t" com a les fitxes
    info: `<p>…</p>` }                 // trucs per desfer l'ambigüitat: surten en clicar la ⓘ del títol
]);
```

- **Ordre.** Les taules surten en l'ordre del fitxer, agrupades per bloc. L'ordre i el nom dels blocs són a `TBLOCS`, a `js/motor.js`; un bloc sense taules no surt.
- **Com s'escriuen.** A `taules/llati.js`, l'HTML es fa amb unes funcions petites del mateix fitxer, perquè els paradigmes no tinguin errors de còpia. Una forma s'escriu `"ros|am"` (arrel en gris, terminació en negre), `"ros|*ae"` (terminació traïdora, en negreta) o `"*haec"` (forma sencera traïdora). Dins d'una cel·la, les formes se separen amb `, ` o ` / `.
- **Negreta = traïdora**: la terminació pot ser més d'un cas, nombre o forma (`-ae`, `-i`, `-is`, `-a`, `-us`, `-e`…). La ⓘ de cada taula explica com desfer el dubte (concordança, verb, preposicions, context). La ⓘ de la barra de blocs explica com es llegeixen les taules.
- **On surten:**
  - Als textos, el botó **📋 Taules**, als mateixos llocs que 📖 Lèxic (a la capçalera al mòbil i al menú de passos, just després de Lèxic). Obre una finestra emergent, com el Lèxic: no canvia de pas i, en tancar-la, l'alumne és on era. Mostra les taules de la llengua del text.
  - A la pàgina `#taules-<llengua>` (`#taules-llati`), que surt al menú com a primer element de l'apartat Morfologia de la gramàtica de la seva llengua («Gramàtica llatina › Morfologia › Taules de consulta»).
  - Totes dues fan servir les mateixes dades i la mateixa funció (`taulesHTML`, a `js/motor.js`): a dalt, la tria de bloc (Noms · Adjectius · Pronoms · Verb); a sota, les taules del bloc. El bloc triat es recorda mentre no es recarrega la pàgina.
- **Enllaç des de les fitxes.** Una fitxa de gramàtica pot portar al final `<p class="tmore"><a href="#taules-llati" data-taula="llati:decl4">Veure totes les taules</a></p>`: obre la finestra de Taules al bloc de la taula `decl4` i hi baixa. Si s'obre des d'una altra finestra, «← Enrere» hi torna. Ara el porten `g-adj3`, `g-decl4`, `g-decl5` i `g-relatiu`.
- **Mòbil.** Les taules tenen com a molt quatre columnes curtes, perquè hi càpiguen a 360 px. Si mai n'hi ha una de més ampla, es desplaça de costat dins del seu requadre, sense moure la pàgina.

## Lèxic

Bloc 2 del marc curricular (Plurilingüisme). A cada gramàtica, l'apartat «Lèxic» del menú porta:

- **Ètims** (`#etims-llati`, `#etims-grec`): tota la llista en fitxes petites, per ordre alfabètic, amb un cercador que troba per l'ètim o per una paraula catalana («agricultura» → *ager* i *colo*). Compara sense accents, esperits ni majúscules; en llatí, *u* = *v* i *i* = *j*; en grec, també troba per la clau transcrita («anthropos»). Una línia d'introducció a dalt, que enllaça a «Què entra a la PAU» (`#pau-llati` o `#pau-grec`); a la de grec, a més, l'enllaç a «Com passa el grec al català».
- **Expressions llatines** (`#expressions-llati`, només llatí): igual, amb cercador; la introducció també enllaça a `#pau-llati`.
- **Com passa el grec al català** (`llicons/grec/transcripcio.js`, només grec): una lliçó breu amb la transcripció (θ → t, φ → f, χ → c/qu, υ → i, αι → e, esperit aspre → h…), amb exemples de la llista.

### Ètims

Un fitxer per llengua a `etims/`, que s'afegeix a `index.html` després de les taules. Cada ètim té una clau única `e-…` (també entre llengües).

```js
registraEtims("Llatí", [
  { id: "e-ager",
    etim: "<i>ager</i>, <i>agri</i> (m.)",   // HTML: el llatí en cursiva
    patrimonial: "",                         // pot ser buit
    derivats: "agrari -ària, agrícola, agricultura, agroalimentari",
    lemes: ["ager"] }                        // (opcional) paraules que l'enllacen des dels textos; si no n'hi ha, la primera de l'ètim
]);
registraEtims("Grec", [
  { id: "e-anthropos",                       // e-<transcripció>
    mots: [["ἄνθρωπος, -ου ὁ", "ésser humà"]],        // un o més mots de la mateixa arrel, amb l'enunciat
    formes: [["antropo-", "antropologia, antropòfag"],  // [forma en composició, exemples]
             ["-antrop, -antropia, -antròpic", "misantrop, filantropia"]],
    noms: "Aristòtil, Aristòfanes",          // (opcional) noms propis: surten a part, com a «Noms propis»
    font: "es" }                             // (opcional) "es": llista castellana; "compl": PDF complementaris;
                                             //   "afegit": no surt a cap llista (afegit per a les preguntes dels textos)
]);
```

- **Llatí** (`etims/llati.js`): l'Annex 1 de les orientacions de la PAU (`docs/orientacions-pau-llati.pdf`), copiat tal com és: no s'hi afegeix ni se'n treu cap ètim ni cap derivat. Té `lemes` quan l'ètim té més d'una paraula (*concilium / consilium*, *filius, filia*, *magister, magistra*).
- **Grec** (`etims/grec.js`): no és oficial. Base: `docs/etims-grecs-ca.txt`; s'hi afegeixen els ètims i els exemples de `docs/etims-grecs.txt` (en castellà) que hi faltaven, passats al català, i, com a complement, els de `docs/grec-etimologia.pdf` i `docs/etimologia-i-lexic.pdf`. Aquestes quatre llistes són d'altres professors: es fan servir per treballar, però no es publiquen (són a `.gitignore`, com `docs/examens/`). Les orientacions oficials de la PAU sí que són al repositori. Els ètims amb `font: "afegit"` (κράτος, ἐπί, κέντρον, ἀγών, στόμα, φημί, λύκος, σύν, δίκη, ὄρνις, οὖς, ἀκούω, ἀπό) no surten a cap llista: hi són perquè els demanen les preguntes d'etimologia dels textos. Els mots porten l'enunciat complet (genitiu i article; adjectius amb les terminacions), com al lèxic dels textos.
- **Exemples al DIEC.** Tots els exemples catalans dels ètims grecs han de ser al DIEC o, si són termes científics o tècnics, al TERMCAT (Cercaterm). Es poden donar en femení o com a nom quan l'entrada és l'adjectiu: *fonètica*, *tècnica*. Els noms propis van al camp `noms`, només si són la forma catalana establerta i aclareixen l'ètim (*Aristòtil*, *Mesopotàmia*).

**Enllaços des dels textos.** Al 📖 Lèxic i al «Vocabulari de la frase» de cada graella, al costat de l'enunciat, surt una etiqueta discreta («ètim») que obre la fitxa de l'ètim en una finestra emergent; si n'hi ha més d'un, cada etiqueta porta el nom de l'ètim. Des de la finestra, «Tots els ètims» porta a la pàgina de la llengua.

- **Automàtic**: si el lema (la primera paraula de l'enunciat) coincideix amb un ètim, sense accents ni esperits. Si coincideix amb més d'un (*lego*), es queda el que comparteix una altra forma de l'enunciat (*legi*, *lectum*).
- **Manual**: per als compostos i derivats, que no es troben sols, la tercera posició de l'entrada de `vocab` porta les claus: `["Ἀρίστιππος, -ου ὁ","Aristip",["e-aristos","e-hippos"]]`. Si hi és, substitueix la cerca automàtica.
- **Preguntes d'etimologia**: el camp `etims` de la pregunta (vegeu «Preguntes d'examen»). Ara el porten Aristip A.4, Ícar 2.1 i 2.2, i les preguntes 4.1 i 4.2 del Llop i el lleó i d'Odisseu i les sirenes.

### Expressions

`expressions/llati.js`: l'Annex 2 de les orientacions de la PAU, amb la grafia de l'annex (*Veni, uidi, uici*). Surten per ordre alfabètic; el grup de l'annex (Àmbit jurídic, Tòpics literaris…) surt com una etiqueta a cada fitxa.

```js
registraExpressions("Llatí", [
  { id: "x-alter-ego",
    art: "un",                     // (opcional) article de l'annex: un, una, el, la, l'
    expr: "alter ego",
    grup: "Adaptades al català",   // grup de l'annex
    trad: "«un altre jo»",         // traducció literal (admet <i>)
    sentit: "Persona de tota confiança…" }  // sentit actual (admet <i>); si hi ha una llegenda, es diu
]);
```

## Què entra a la PAU

`#pau-llati` i `#pau-grec`: el resum de les orientacions oficials de la PAU de cada llengua, per blocs, en punts breus i fidels al document (no s'hi afegeix res que no hi sigui). Al costat de cada punt, els enllaços a les pàgines de la web que el treballen; si no n'hi ha cap, «Properament». És la primera entrada de l'apartat «Les construccions de la PAU» de cada gramàtica, i s'hi arriba també des de la portada i des de les pàgines de Lèxic.

- **Llatí** (`pau/llati.js`): `docs/orientacions-pau-llati.pdf` (PAU 2027, curs 2026-27), amb l'Annex 3 (monuments) i les lectures obligatòries. La versió del curs 2025-26 és a `docs/arxiu/orientacions-pau-llati-26.pdf`: només canvien els anys, les lectures (que ara són només per a la PAU 2027) i la zona 19 de l'equip; els annexos 1, 2 i 3 són idèntics. La font enllaça al PDF oficial i a la pàgina general del Canal Universitats.
- **Grec** (`pau/grec.js`): `docs/orientacions-pau-grec.pdf` (curs 2026-27), amb les lectures obligatòries (*Odissea*, *Medea*, *Els núvols*). La font enllaça al PDF oficial i a la pàgina general del Canal Universitats.

```js
registraPau("Llatí", {
  materia: "Llengua i Cultura Llatines",
  curs: "2026-27",
  font: [["https://universitats.gencat.cat", "Canal Universitats (Generalitat de Catalunya)"]],  // [adreça, nom], …
  blocs: [
    { titol: "Bloc 1. La llengua llatina", punts: [
      { t: "Sintaxi de l'oració simple.", on: ["llati-verb"] },   // t admet <i>
      { t: "Preposicions i conjuncions més habituals.", on: [] },  // sense enllaços: «Properament»
      { t: "Literatura: principals gèneres i autors llatins.", sub: [ /* punts */ ] }  // subpunts
    ]}
  ]
});
```

`on` porta adreces sense `#`: lliçons (`llati-relatiu`), textos (`dedal`), `metode`, `textos-llati`, `taules-llati`, `etims-grec`, `expressions-llati`, entrades de Cultura (`cultura-dedal`) i èpoques de les guies (`historia-roma-august`). El nom de l'enllaç surt sol (el títol de la pàgina), i una adreça que encara no existeix no es mostra: quan es fa la pàgina, l'enllaç apareix sol.

## Diccionari de cultura

Cada entrada és un fitxer a `cultura/` (per exemple `cultura/dedal.js`), que s'afegeix a `index.html` al bloc del Diccionari:

```js
registraEntrada({
  id: "dedal",                         // adreça: .../#cultura-dedal
  titol: "Dèdal",
  categoria: "Mitologia",              // una de les de cultura/categories.js
  formes: ["Dèdal", "Daedalus", "Daedalum", "Δαίδαλος", "Δαίδαλον"],
  resum: "Arquitecte i inventor mític…", // 2-3 línies: fitxes petites, índex i finestreta
  html: `<p>…</p>`,                    // text complet de l'entrada
  imatges: [{fitxer: "dedal-vas.jpg", peu: "Dèdal i Ícar en un vas grec."}], // fitxers a img/cultura/
  relacionades: ["icar", "minos", "laberint"], // id d'altres entrades
  lloc: {lat: 35.2978, lng: 25.1631, zoom: 9}  // (opcional) on és: mapa petit a l'entrada i xinxeta al Mapa dels textos
});
```

**Lloc i mapes.** Si una entrada té `lloc`, la seva pàgina mostra, després de les imatges, un mapa petit amb una xinxeta, i l'entrada surt al **Mapa dels textos** (`#cultura-mapa`), on la xinxeta obre el títol, el resum i l'enllaç a l'entrada. `zoom` va de 4 (tota la Mediterrània) a 11 (una ciutat); per a una regió, 5; per a una ciutat, 8 o 9. Les coordenades dels llocs antics es prenen de [Pleiades](https://pleiades.stoa.org) (camp *Representative point*). La finestreta de cultura dels textos no porta mapa.

- Els mapes fan servir [Leaflet](https://leafletjs.com) 1.9.4, carregat des d'unpkg amb `integrity`, i només a les pàgines que tenen mapa.
- Fons: el **Digital Atlas of the Roman Empire (DARE)**, de Johan Åhlfeldt, CC BY 4.0 (`https://dh.gu.se/tiles/imperium/{z}/{x}/{y}.png`, zoom 4-11). L'atribució surt al peu del mapa: «Mapa: Digital Atlas of the Roman Empire (DARE), CC BY 4.0», amb enllaç a https://imperium.ahlfeldt.se. El DARE no té tessel·les fora de l'Imperi (a l'Atlàntic surt el color del mar). Si no se'n carrega cap, el mapa passa sol a OpenStreetMap, amb la seva atribució.
- Al mòbil, un dit desplaça la pàgina i dos dits mouen i amplien el mapa. A l'ordinador, la rodeta no amplia fins que no s'ha clicat el mapa.

**Categories** (a `cultura/categories.js`, amb `id`, `nom` i `intro` opcional): Mitologia, Religió, Història, Art, Autors i obres, Llocs i Vida quotidiana. Cada una té la seva pàgina (`#cultura-cat-<id>`) amb la introducció i les entrades com a fitxes petites (títol, resum i la primera imatge en petit).

**Formes i enllaços automàtics.** `formes` són les paraules (llatines, gregues o catalanes) que s'enllacen a l'entrada. Cal posar-hi les formes declinades que surtin als textos (`Daedalus`, `Daedalum`…). La comparació no té en compte majúscules, accents ni esperits, i accepta formes de fins a tres paraules (`"Diògenes Laerci"`).

- **Als textos** s'enllacen al text original (pas «Text»), al context i a la font, a les paraules de les graelles i a les observacions, i a la traducció final. En clicar-les surt una finestreta amb el títol, el resum, la primera imatge i el botó «Llegeix l'entrada completa».
- **Dins de les entrades** s'enllacen només la primera vegada que surten, i mai a l'entrada mateixa. Hi porten directament.

**Generat automàticament:** «Apareix a» (els textos on surt alguna de les formes, o que enllacen l'entrada amb `c-<id>`) i els grups de l'índex A–Z.

**Enllaços antics.** Les claus `c-<id>` (a `sourceLink` i a la sisena columna de les graelles) continuen funcionant i obren la finestreta de l'entrada `<id>`. Si un fitxer de text porta encara una fitxa de cultura amb `registraFitxes({"c-…": {k:"c", t, h}})`, es converteix sola en una entrada sense categoria (només surt a l'índex A–Z), tret que ja n'hi hagi una amb el mateix id. El millor és passar-la a `cultura/`.

## Guies d'història

A Cultura, «Història» és un subgrup del menú amb la Història de Roma, la Història de Grècia i la categoria Història del Diccionari («Personatges i fets (A–Z)»). Les guies són un resum cronològic que serveix de mapa; el detall de cada personatge o fet és a les entrades del Diccionari.

Cada guia és un fitxer a `historia/`, que s'afegeix a `index.html` al bloc «Història» (després del Diccionari):

```js
registraHistoria({
  id: "roma",                          // adreça: .../#historia-roma
  titol: "Història de Roma",
  intro: "Dues o tres frases: què és aquesta guia i com fer-la servir.",
  epoques: [
    { id: "puniques",                  // ancoratge: .../#historia-roma-puniques
      titol: "Les guerres púniques",
      dates: "264-146 aC",
      html: `<p>…</p>`,                // 1-2 paràgrafs curts
      entrades: ["hannibal", "fabi-maxim"], // ids del Diccionari d'aquesta època
      textos: ["fabi-tarent"],         // ids dels textos d'aquesta època
      mapa: {fitxer: "puniques.png",   // (opcional) mapa històric, a img/historia/
             peu: `Mapa: <a href="https://commons.wikimedia.org/wiki/File:…">Atlasabierto</a>, CC BY 4.0, via Wikimedia Commons.`} }
  ]
});
```

- La pàgina és una línia del temps vertical: la intro i, per a cada època, el títol, les dates, el resum i el bloc «Als textos» (entrades i textos; si l'època no en té, no surt).
- Dins dels resums, les formes del Diccionari s'enllacen soles (la primera vegada de cada època).
- Una entrada pot sortir en més d'una època o en totes dues guies (Tàrent hi és dues vegades). A la seva pàgina surt, al final, «Situa-ho a la Història de …: <època>», amb l'enllaç a l'època.
- Les entrades mitològiques no hi van.
- `mapa` (opcional): imatge a `img/historia/`, d'uns 1400 px d'ample, que surt sota el resum de l'època; en clicar-la s'obre a mida completa. Només mapes amb llicència lliure (domini públic, CC BY o CC BY-SA). El peu ha de dir l'autor, la llicència i l'enllaç a la pàgina de Commons.

## Criteris de traducció

Valen per a tots els textos. L'alumne els veu a la pantalla «Instruccions».

1. **Una sola traducció per paraula a la graella**: la més literal que funcioni en català i respecti la funció gramatical.
2. **Les alternatives, només en nota**, amb el format «També: …».
3. **El mateix vocabulari a tot arreu**: al lèxic (`vocab`), a la graella (columna de significat) i a les traduccions literal i ordenada (`tr[0]` i `tr[1]`, que a la web es diuen «literal» i «ajustada»). La traducció de les oracions i del text sencer (`otr` i `fulltr`) segueix l'ajustada: ha de sonar natural en català, però prou fidel a l'original perquè l'alumne no s'hi perdi. Res d'adaptacions literàries ni de paraules elevades. No hi ha traducció «natural»: els alumnes no entenen les adaptacions.
   - La **ajustada pot adaptar la gramàtica**, però **no el vocabulari**: pronoms febles («a ell» → «li»), relatius («els quals» → «que»), participis resolts («havent caigut» → «després de caure»), concordança de temps i ordre de les paraules.
   - **Partícules**: la graella i la literal tradueixen sempre μέν i δέ; l'ajustada pot ometre μέν.
4. **Si hi ha ambigüitat real**, una nota que expliqui per què s'ha triat aquesta opció. Si l'ajustada fa una adaptació que pot sorprendre, també una nota breu.
5. **Lèxic**: primer la traducció de la graella; les altres, darrere, amb «També: …». Si la paraula té un ús especial, va després d'un punt i coma (`necessari; τὰ ἐπιτήδεια: les coses necessàries. També: provisions`).

## Format d'un text

| Camp | Què és |
|---|---|
| `id`, `lang`, `title` | identificador, llengua (`Llatí` o `Grec`) i títol |
| `autor`, `prova` | línia curta de la portada i de l'índex: «Eutropi · PAU 2021 · Comunitat Valenciana» |
| `nivell` | (opcional) dificultat: `"inici"`, `"mitja"` o `"pau"`. Surt com una etiqueta petita a les targetes de la portada i a l'índex («Per començar», «Nivell mitjà», «Nivell PAU»). Es decideix per la llargada, el nombre de verbs i les construccions (participis, infinitius, genitius absoluts, subordinades) |
| `recomanat` | (opcional) `true` en un sol text de cada llengua: el primer que es recomana. Surt l'etiqueta «Primer text recomanat», i és el text on porten «Tradueix el teu primer text» (al final d'«El mètode») i «Ara posa-ho en pràctica» (al final de l'última lliçó de cada apartat) |
| `source`, `sourceLink` | font i, si n'hi ha, entrada de cultura (`c-<id>`) que s'obre en clicar-la |
| `context` | paràgraf de context de la primera pantalla |
| `notes` | (opcional) notes de l'examen |
| `text` | una llista per oració; cada paraula és `["forma"]` o `["forma","marca"]`. Marca `"v"`: verb conjugat; `"s"`: element de separació; `"p"`: partícula connectiva (μέν, δέ, τε, autem, enim, itaque…), que es veu com a separador; al pas «Frases independents» i a les graelles surt en gris, la seva funció hi apareix com a «Connector: no forma part de l'oració» i el botó «Amaga les partícules» (un sol estat per a tot el text) la fa desaparèixer; `"pe"`: paraula amb partícula enclítica (-que, -ve, -ne), on només es ratlla la terminació |
| `sepnotes` | notes de la pantalla «Separadors» (admet `<b>` i `<i>`) |
| `vocab` | `["enunciat","significat"]` i, opcionalment, una tercera posició amb claus d'ètim: `["φιλόσοφος, -ου ὁ","filòsof",["e-philos"]]` (vegeu «Lèxic») |
| `units` | les frases simples, en l'ordre en què apareixen al text |
| `units[].type` | `["princ","Principal"]`, `["sub","Subordinada de relatiu"]`, `["part","Ablatiu absolut"]`… |
| `units[].rows` | graella: `[paraula, casos possibles, cas que és aquí, funció, significat, fitxa?]` (fitxa de gramàtica `g-…` o entrada de cultura `c-<id>`; si no n'hi ha, la paraula s'enllaça sola si és una forma del Diccionari). Una funció buida (`""`) s'uneix a la cel·la anterior; si la funció acaba amb ` →`, la fletxa no es mostra |
| `units[].rows[…]` (opcional, al final de la fila d'un verb) | `{parts:[[peça, tipus, detall?, nota?], …]}`: descomposició del verb. A la graella el verb queda subratllat amb punts i, en clicar-lo, s'obre un popup amb el verb en gran i les peces en línia, cadascuna amb el seu color i, a sota, el tipus, el detall i la nota. Tipus: `preverbi`, `augment`, `reduplicació`, `arrel`, `temps`, `vocal temàtica`, `desinència`. El detall i la nota són opcionals (per posar només nota, deixa el detall buit): `[["ἀπ","preverbi","","ἀπό, «des de»"],["ε","augment"],["κρίν","arrel"],["α","temps","aorist"],["ντο","desinència","3a pl. mitjana"]]`. Si la fila no té fitxa, posa `""` a la sisena posició. Les peces han de formar la paraula sencera. Al mateix objecte hi pot anar `veu: "deponent" | "passiva" | "passiva-aorist" | "mitjana"` i, opcionalment, `veuNota: "…"` (un avís que surt com a «Compte:»): al popup surt una caixeta amb l'etiqueta de la veu, una explicació breu (amb el lema i la traducció de la fila), la nota i l'enllaç a la lliçó de la veu (grec) o de la passiva (llatí). L'objecte pot portar només `veu`, sense `parts` (per a participis i infinitius) |
| `units[].notes`, `units[].tr` | observacions i traducció `[literal, ajustada]`. Si n'hi ha una tercera (la «natural» d'abans), ja no es mostra |
| `units[].fixat` | (opcional) «Fixa-t'hi»: el truc o la trampa de la frase, en una o dues línies, com es diria a classe (admet `<i>` i `<b>`). Surt a la pantalla de tancament de la frase, i tots junts al final del pas «Traducció», com a resum del text. Si la frase no té cap trampa, no es posa |
| (tancament de la frase) | Quan l'alumne prem l'últim «Accepta» de la graella, la graella deixa pas a una pantalla de tancament: la frase, la traducció ajustada (`tr[1]`), el «Fixa-t'hi» (si n'hi ha) i els botons «Torna a la graella» i «Següent frase» (a l'última frase, «Següent: la traducció del text»). Es fa sola a `js/motor.js` (`rTanca`). El tipus de frase (Principal, Ablatiu absolut…) no surt mentre l'alumne fa la graella, perquè l'ha de pensar ell: surt al requadre «Fixa-t'hi» del tancament i, al menú de passos, quan la frase ja s'ha acabat |
| `umap` | per a cada paraula de `text`, el número (1, 2…) de la frase simple a què pertany |
| `uvoc` | per a cada frase simple, les paraules del vocabulari (la primera paraula de l'enunciat) |
| `order` | (opcional) ordre d'anàlisi de les frases simples, si no és l'ordre del text |
| `lab` | etiquetes de les frases simples, en l'ordre d'anàlisi: `1a`, `1b`, `2a`… |
| `indep`, `indepTask` | versió independent de cada frase `[frase, regla]` i instrucció de la pantalla |
| `otr`, `fulltr` | traducció de cada oració i del text sencer |
| `links` | (opcional, en desús) ja no es fa servir: les paraules de cultura s'enllacen soles a partir de les `formes` del Diccionari |
| `preguntes` | (opcional) preguntes de l'examen. Si n'hi ha, apareix el pas «8. Preguntes» i l'etiqueta «Preguntes model PAU» a la portada i a l'índex, amb un title que llista els tipus de pregunta (camp `tipus`): «Morfologia i sintaxi». Vegeu a sota |

### Preguntes d'examen

`preguntes` és una llista d'objectes:

| Camp | Què és |
|---|---|
| `num` | número de la pregunta a l'examen, com a text: `"2"` o `"A.2"` |
| `tipus` | tipus de pregunta: `"Morfologia"`, `"Sintaxi"`, `"Lèxic"`… |
| `punts` | puntuació: `1`, `0.5`… Es guarda a les dades, però no es mostra a la web |
| `enunciat` | enunciat (admet `<i>` i `<b>`), sense la puntuació: res de «(1 punt)» |
| `solucio` | solució (admet `<i>`, `<b>` i llistes `<ul><li>`) |
| `frase` | (opcional) etiqueta de la frase simple relacionada, com `"2b"`: sota la solució surt un enllaç a la seva graella |
| `adaptat` | (opcional) nota curta sobre l'enunciat, per exemple si s'ha traduït o adaptat: surt sota l'enunciat, en gris i petit |
| `etims` | (opcional) claus dels ètims que surten a la pregunta i a la solució: `["e-philos", "e-anthropos"]`. Sota la solució surt «Ètims:» amb un botó per a cadascun, que obre la seva fitxa |
| `original` | (opcional) enunciat original de l'examen (per exemple, en castellà; admet `<i>` i `<b>`): surt un enllaç «Veure l'original» que el desplega |

```js
preguntes: [
  {num: "2", tipus: "Morfologia", punts: 1,
   enunciat: "Analitza morfològicament <i>tempestates</i>.",
   solucio: "<i>tempestates</i>: nom, nom. pl. f. de <i>tempestas, -atis</i>.",
   frase: "1a",
   adaptat: "Enunciat traduït de l'original en castellà.",
   original: "Analice morfológicamente <i>tempestates</i>."}
]
```

## Fonts dels textos

- Dèdal i Ícar: adaptat d'Higí, *Fàbules* 40.
- El mal temps a Britània: PAU 2021 (extraordinària), Comunitat Valenciana, Llatí II. Cèsar, *De bello Gallico* 4.34.
- Les virtuts de l'emperador Tit: PAU 2021 (extraordinària), Comunitat Valenciana, Llatí II. Eutropi, *Breviari* 7.21.
- Retrat del general Clearc: EvAU 2023-2024, Universidades Públicas de la Comunidad de Madrid, Griego II. Xenofont, *Anàbasi* 2.6.7-8.
- Els filòsofs i els rics: EvAU 2022-2023, Universidades Públicas de la Comunidad de Madrid, Griego II, text A. Adaptat de Diògenes Laerci, *Vides dels filòsofs* 2.69.3.
- La fugida del laberint: PAU 2025-2026 (ordinària), Universidad de Extremadura, Griego II, text B. Adaptat d'Apol·lodor, *Epítome*.
- El llop i el lleó: PAU 2025-2026 (ordinària), Universidad de Castilla-La Mancha, Griego II, text d'Isop. Adaptat d'Isop, *Faules* (ed. Chambry).
- Odisseu i les sirenes: PAU 2025-2026 (ordinària), Universidad de Castilla-La Mancha, Griego II, text d'Apol·lodor. Adaptat d'Apol·lodor, *Epítome* 7.18-19.
- La cavalleria de Cèsar: PAU 2026 (ordinària, model 2), Universitat de les Illes Balears, Llatí II, text A. Cèsar, *De bello Gallico* 4.37.2-4.
- Fabi Màxim reconquereix Tàrent: PAU 2026 (ordinària, model 2), Universitat de les Illes Balears, Llatí II, text B. Eutropi, *Breviarium Historiae Romanae* 3.16.
- Prometeu roba el foc: PAU 2021 (extraordinària), Comunitat Valenciana, Grec II, text B. Plató, *Protàgoras* 321de.
- Odisseu a l'illa d'Èol: PAU 2021 (extraordinària), Comunitat Valenciana, Grec II, text A. Apol·lodor, *Epítome* 7.10.
- Vercingetòrix, cap de tota la Gàl·lia: PAU 2025-2026 (extraordinària), Universidad Pública de Navarra, Latín II, text B. Adaptat de Cèsar, *De bello Gallico* 7.63.
- Coriolà contra Roma: PAU 2025-2026 (extraordinària), Universidad Pública de Navarra, Latín II, text A. Adaptat d'Eutropi, *Breviari* 1.15.
- El campament de Curió: PAU 2025-2026 (ordinària), Universidad de Oviedo (Principat d'Astúries), Latín II. Adaptat de Cèsar, *De bello civili* 2.24.

## Versió en castellà

La interfície (botons, menús, instruccions) és a `js/idiomes.js`: la clau de cada text és el text català i, al costat, la traducció castellana. El motor la crida amb `tx("…")`. Si una traducció falta, surt en català. L'idioma es tria amb el selector CA / ES de la capçalera.

Cada text traduït té un fitxer `textos/es/<id>.js`, carregat a `index.html` just després de l'original. Només conté els camps que canvien; la resta (el text llatí o grec, l'ordre, les marques, les fitxes) es pren de l'original:

```js
registraTraduccio("es", "fabi-tarent", {
  title, autor, source, context, notes, sepnotes, indepTask, otr, fulltr,  // es reemplacen sencers
  vocab: ["adv. mientras tanto", …],           // només els significats, en el mateix ordre
  indep: ["Ya es una frase independiente.", …], // només les instruccions
  units: [{ fixat, notes, tr,                   // en l'ordre del fitxer original (no el de «order»)
    rows: [[casos possibles, cas aquí, funció, significat, peces?], …] }],
  preguntes: [{ tipus, enunciat, solucio, adaptat }]
});
```

- A `rows`, `null` vol dir «igual que l'original» (les abreviatures dels casos solen ser iguals). La funció manté els mateixos `""` i ` →` que l'original.
- `peces`: `[[detall, nota], …]`, una per peça del verb; `null` deixa la peça igual.
- Les traduccions es refan en castellà, no es tradueixen del català, amb el mateix criteri: la més literal que funcioni.
- Si un text no té fitxer en castellà, es mostra en català amb un avís.
- Les fitxes, lliçons i entrades de Cultura encara són només en català.
