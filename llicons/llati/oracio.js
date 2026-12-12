/* Lliçó: Coordinació i subordinació (Llatí, Sintaxi de l'oració)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-oracio",
  llengua: "Llatí",
  apartat: "oracio",
  titol: "Coordinació i subordinació",
  ordre: 1,
  html: `
<p>Una <b>oració</b> és el tros de text que va d'un punt al següent. Pot tenir un sol verb (oració simple) o més d'un (oració composta). Quan n'hi ha més d'un, les frases que la formen es poden unir de dues maneres: com a iguals (coordinació) o l'una depenent de l'altra (subordinació). Saber-ho t'ajuda a desmuntar-la i a tornar-la a muntar en català.</p>

<h3>1. Coordinació: dues frases del mateix nivell</h3>
<p>Les frases coordinades podrien anar cadascuna sola. Les uneix una conjunció:</p>
<table class="t">
  <tr><th>Tipus</th><th>Conjuncions</th><th>En català</th></tr>
  <tr><td>Copulatives</td><td><i>et, atque, ac, -que</i>; negatives <i>neque, nec</i></td><td>«i»; «i no», «ni»</td></tr>
  <tr><td>Disjuntives</td><td><i>aut, vel, -ve</i></td><td>«o»</td></tr>
  <tr><td>Adversatives</td><td><i>sed, at, autem, tamen</i></td><td>«però», «sinó», «en canvi»</td></tr>
  <tr><td>Causals</td><td><i>nam, enim</i></td><td>«perquè», «ja que»</td></tr>
  <tr><td>Conclusives</td><td><i>itaque, igitur, ergo</i></td><td>«per tant», «així doncs»</td></tr>
</table>
<p>Exemple: <i>Romanos saepe vicit <b>et</b> usque ad urbem fere accessit</i> (<a class="tl" href="#eutropi-coriola">Coriolà contra Roma</a>), «va vèncer sovint els romans <b>i</b> es va acostar gairebé fins a la ciutat».</p>
<div class="mes" data-t="Les que van en segon lloc i les que no hi són">
<p><i>Autem</i>, <i>enim</i> i <i>igitur</i> van en segon lloc, com les partícules gregues: <i>Caesar <b>autem</b> …</i>, «<b>però</b> Cèsar…». En català les posem al principi.</p>
<p><i>-que</i> s'enganxa al final de la paraula: <i>magnus<b>que</b></i>, «<b>i</b> un gran…».</p>
<p>De vegades no hi ha cap conjunció: les frases van una darrere l'altra, només amb comes. És l'<b>asíndeton</b>: <i>XXV milia hominum uendidit, praedam militibus dispertiuit…</i> (<a class="tl" href="#fabi-tarent">Fabi Màxim</a>). En català hi podem posar «i».</p>
</div>

<h3>2. Subordinació: una frase que depèn d'una altra</h3>
<p>Una subordinada no pot anar sola: fa una feina dins de la frase principal, com si fos una paraula. N'hi ha de tres tipus:</p>
<table class="t">
  <tr><th>Tipus</th><th>Fa de…</th><th>Exemple</th></tr>
  <tr><td>Substantiva</td><td>CD o subjecte: com un nom</td><td><i>petunt <b>ut ad se veniat</b></i>, «demanen <b>que vingui</b>»</td></tr>
  <tr><td>Adjectiva (de relatiu)</td><td>complement d'un nom: com un adjectiu</td><td><i>Marcius, <b>qui Coriolos ceperat</b></i>, «Marci, <b>que havia pres Corioli</b>»</td></tr>
  <tr><td>Adverbial</td><td>complement circumstancial: quan, per què, per a què…</td><td><i><b>postquam</b> equitatus … uenit</i>, «<b>després que</b> la cavalleria va arribar»</td></tr>
</table>

<h3>3. Com desmuntar una oració composta</h3>
<ol>
  <li>Subratlla els <b>verbs conjugats</b>: cada un és una frase.</li>
  <li>Marca les <b>conjuncions i els relatius</b>: et diuen on comença cada frase i de quin tipus és.</li>
  <li>Busca la <b>principal</b>: la frase que no comença per cap conjunció de subordinació ni cap relatiu.</li>
  <li>Tradueix primer la principal i després hi enganxa les altres.</li>
</ol>
<p>És el que fem als passos «Separadors» i «Frases simples» de cada text (<a href="#metode">El mètode</a>).</p>
`
});
