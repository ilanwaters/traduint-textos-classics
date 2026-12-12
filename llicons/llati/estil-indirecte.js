/* Lliçó: L'estil indirecte (Llatí, Sintaxi de l'oració)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-estil-indirecte",
  llengua: "Llatí",
  apartat: "oracio",
  titol: "L'estil indirecte",
  ordre: 3,
  html: `
<p>Quan un autor explica què va dir algú, ho pot fer amb les seves paraules exactes, entre cometes (estil directe), o explicant-ho ell (estil indirecte): «Cèsar va dir: “Els enemics fugen”» o «Cèsar va dir <b>que</b> els enemics fugien». Cèsar i els historiadors fan servir molt l'estil indirecte, i els discursos llargs poden ocupar mig text.</p>

<h3>1. Què canvia</h3>
<table class="t">
  <tr><th>En estil directe</th><th>En estil indirecte</th></tr>
  <tr><td>Verb principal en indicatiu</td><td><b>Acusatiu + infinitiu</b></td></tr>
  <tr><td>Verbs de les subordinades</td><td>En <b>subjuntiu</b></td></tr>
  <tr><td>Preguntes</td><td>En <b>subjuntiu</b></td></tr>
  <tr><td>Ordres (imperatiu)</td><td>En <b>subjuntiu</b>, sovint amb <i>ut</i> o <i>ne</i></td></tr>
  <tr><td>«jo», «nosaltres» (qui parla)</td><td><i>se</i>, <i>sui</i>, <i>suus</i></td></tr>
</table>
<p>Exemple:</p>
<ul class="notes">
  <li>Directe: <i>Caesar dixit: «Hostes fugiunt, quod timent».</i> «Cèsar va dir: “Els enemics fugen perquè tenen por”».</li>
  <li>Indirecte: <i>Caesar dixit <b>hostes fugere</b>, quod <b>timerent</b>.</i> «Cèsar va dir que els enemics fugien perquè tenien por».</li>
</ul>

<h3>2. Com es tradueix</h3>
<ol>
  <li>Busca el verb de dir o pensar (<i>dixit, nuntiavit, respondit, putabat</i>…). De vegades no hi és, i s'entén pel context.</li>
  <li>Tradueix els acusatius + infinitius amb «que» + verb conjugat (<a href="#llati-infinitius">Infinitius</a>).</li>
  <li>Tradueix els subjuntius de les subordinades com si fossin indicatius.</li>
  <li>Ajusta els temps en català: si el verb de dir és en passat, «va dir que <b>fugien</b>».</li>
</ol>
<div class="mes" data-t="Se, sui, suus: qui parla">
<p>En estil indirecte, <i>se</i> i <i>suus</i> es refereixen a qui parla, no al subjecte de la frase on són: <i>Ariovistus respondit <b>se</b> prius in Galliam venisse quam populum Romanum</i>, «Ariovist va respondre que <b>ell</b> havia vingut a la Gàl·lia abans que el poble romà». <i>Se</i> és Ariovist.</p>
</div>
`
});
