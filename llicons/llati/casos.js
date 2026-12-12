/* Lliçó: Usos dels casos (Llatí, Sintaxi dels casos)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-casos",
  llengua: "Llatí",
  apartat: "casos",
  titol: "Usos dels casos",
  ordre: 1,
  html: `
<p>A la Introducció hem vist que cada cas té una feina principal: el nominatiu és el subjecte, l'acusatiu el complement directe, etc. Però cada cas en pot fer més d'una. Aquí tens les feines que més surten als textos de la PAU, cas per cas, amb una pregunta per reconèixer-les.</p>

<h3>1. Nominatiu: qui?</h3>
<ul class="notes">
  <li><b>Subjecte</b>: <i>Caesar omnem equitatum ad suos misit</i>, «<b>Cèsar</b> va enviar…».</li>
  <li><b>Atribut</b>, amb el verb «ser»: <i>castra erant ad bellum <b>aptissima</b></i>, «el campament era <b>molt apte</b>».</li>
  <li><b>Predicatiu</b>, amb verbs com «ser anomenat» o «ser considerat»: <i>Vespasianus est dictus</i>, «va ser anomenat <b>Vespasià</b>».</li>
</ul>

<h3>2. Acusatiu: què? cap a on? quant de temps?</h3>
<ul class="notes">
  <li><b>Complement directe</b>: <i>Romanos saepe vicit</i>, «va vèncer sovint <b>els romans</b>».</li>
  <li><b>Direcció</b>, amb <i>ad</i> o <i>in</i>: <i>ad urbem</i>, «cap a la ciutat».</li>
  <li><b>Durada</b>, sense preposició: <i>continuos complures dies</i>, «<b>durant</b> molts dies seguits».</li>
  <li><b>Subjecte d'un infinitiu</b>: <i>dicit <b>hostes</b> fugere</i>, «diu que els enemics fugen» (<a href="#llati-infinitius">Infinitius</a>).</li>
</ul>
<div class="mes" data-t="Dos acusatius alhora">
<p>Alguns verbs porten dos acusatius: el complement directe i un predicatiu que diu què és. <i>omnes <b>Vercingetorigem</b> probant <b>imperatorem</b></i> (<a class="tl" href="#cesar-vercingetorix">Vercingetòrix</a>): «tots reconeixen <b>Vercingetòrix</b> <b>com a general</b>». En català cal afegir «com a».</p>
</div>

<h3>3. Genitiu: de qui? de què?</h3>
<ul class="notes">
  <li><b>Complement del nom</b>: <i>impetum <b>hostium</b></i>, «l'atac <b>dels enemics</b>».</li>
  <li><b>Partitiu</b>, el tot del qual es pren una part: <i>XXV milia <b>hominum</b></i>, «vint-i-cinc milers <b>d'homes</b>».</li>
  <li><b>Complement d'un adjectiu</b>: <i>plenus</i>, «ple <b>de</b>», porta genitiu. <i><b>cuius</b> erant plenissimi agri</i>, «<b>del qual</b> els camps eren molt plens».</li>
</ul>

<h3>4. Datiu: a qui? per a qui?</h3>
<ul class="notes">
  <li><b>Complement indirecte</b>: <i>praedam <b>militibus</b> dispertiuit</i>, «va repartir el botí <b>als soldats</b>».</li>
  <li><b>Interès</b>, per a qui es fa: <i>pennas <b>sibi et Icaro</b> fecit</i>, «es va fer plomes <b>per a ell i per a Ícar</b>».</li>
  <li><b>Complement de certs verbs</b>: <i>succedo</i>, <i>permitto</i>… <i><b>Huic</b> Titus successit</i>, «Tit va succeir <b>aquest</b>».</li>
</ul>
<div class="mes" data-t="El datiu possessiu">
<p>Amb el verb «ser», el datiu indica qui té una cosa: <i><b>mihi</b> est liber</i>, literalment «hi ha un llibre <b>per a mi</b>», és a dir, «<b>tinc</b> un llibre». En català cal canviar la frase i fer servir «tenir».</p>
</div>

<h3>5. Ablatiu: com? amb què? per què? quan? on?</h3>
<p>És el cas més polivalent. Sense preposició, fes-li les preguntes de la taula; amb preposició, la preposició ja et diu què és.</p>
<table class="t">
  <tr><th>Pregunta</th><th>Ús</th><th>Exemple</th></tr>
  <tr><td>Amb què?</td><td>instrument</td><td><i>gladio</i>, «amb l'espasa»</td></tr>
  <tr><td>Per què?</td><td>causa</td><td><i>fletu et precatione superatus</i>, «vençut <b>pel</b> plor i la súplica»</td></tr>
  <tr><td>Quan?</td><td>temps</td><td><i>octavo decimo anno</i>, «<b>l'any</b> divuitè»</td></tr>
  <tr><td>On?</td><td>lloc, amb <i>in</i></td><td><i>in Italia</i>, «a Itàlia»</td></tr>
  <tr><td>D'on?</td><td>origen, amb <i>ex</i>, <i>a</i></td><td><i>ex urbe</i>, «de la ciutat»</td></tr>
  <tr><td>Per qui?</td><td>agent d'una passiva, amb <i>a</i>, <i>ab</i></td><td><i>a sole</i>, «pel sol»</td></tr>
  <tr><td>Amb qui?</td><td>companyia, amb <i>cum</i></td><td><i>cum militibus</i>, «amb els soldats»</td></tr>
</table>
<p>I un nom amb un participi, tots dos en ablatiu, formen un <b>ablatiu absolut</b>: <a href="#llati-participis">Participis: concertat i ablatiu absolut</a>.</p>

<h3>6. Vocatiu: per cridar</h3>
<p>Serveix per adreçar-se a algú: <i>Vale, <b>amice</b>!</i>, «Adéu, <b>amic</b>!». Sol anar entre comes i, sovint, és igual que el nominatiu (només canvia en els noms en <i>-us</i>: <i>amicus → amice</i>).</p>
`
});
