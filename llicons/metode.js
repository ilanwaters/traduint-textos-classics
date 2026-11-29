/* Pàgina «El mètode». Format: registraLlico({id, llengua, titol, ordre, html}) */
registraLlico({
  id: "metode",
  llengua: "general",
  titol: "El mètode",
  ordre: 0,
  html: `
<p>Les oracions llatines i gregues solen ser llargues: tenen més d'un verb, i les paraules no van en l'ordre del català. Si intentes traduir-les de cop, et perds.</p>
<p>El mètode consisteix a <b>desmuntar el text en frases simples</b>, traduir-les una per una i, al final, <b>tornar-les a muntar</b>. Una frase simple té <b>un sol verb</b>, amb el seu subjecte i els seus complements.</p>

<h3>Els passos</h3>
<ol class="notes method">
  <li><b>Oracions.</b> Separa el text per punts: punt, punt i coma, dos punts i, en grec, el punt alt (·). Numera cada oració.</li>
  <li><b>Separadors.</b> Subratlla els verbs conjugats: cada un és el nucli d'una frase. Encercla les paraules que separen frases: relatius, conjuncions, connectors i participis.</li>
  <li><b>Frases simples.</b> Marca-les al text i numera-les dins de cada oració: 1a, 1b, 2a… Posa entre claudàtors les subordinades i les construccions de participi.</li>
  <li><b>Llista de frases.</b> Escriu cada frase simple en una línia. Si una frase ha quedat partida per una altra, ajunta'n els trossos.</li>
  <li><b>Frases independents.</b> Converteix les subordinades i els participis en oracions simples: canvia el relatiu pel seu antecedent, conjuga el participi, fes explícit el subjecte… Així entens què diu cada frase.</li>
  <li><b>Graella.</b> Per a cada frase, fila a fila: casos possibles, cas que és aquí, funció, significat i traducció literal, ajustada i natural.</li>
  <li><b>Traducció.</b> Torna a ajuntar les frases simples, primer en oracions i després en el text sencer, en un català natural.</li>
</ol>

<h3>Un exemple</h3>
<p class="la" style="font-size:24px">Huic Titus filius successit, qui et ipse Vespasianus est dictus.</p>
<p>Hi ha dos verbs conjugats, <i>successit</i> i <i>est dictus</i>, de manera que hi ha dues frases. El relatiu <i>qui</i> marca on comença la segona:</p>
<table class="t">
  <tr><th></th><th>Frase</th><th>Frase independent</th></tr>
  <tr><td>1a</td><td><i>Huic Titus filius successit</i></td><td><i>Huic Titus filius successit.</i></td></tr>
  <tr><td>1b</td><td><i>qui et ipse Vespasianus est dictus</i></td><td><i>Titus et ipse Vespasianus est dictus.</i></td></tr>
</table>
<p>Cada frase es tradueix per separat: «Tit, el fill, va succeir aquest» i «Tit també va ser anomenat Vespasià». Després es tornen a lligar: <b>«El va succeir el seu fill Tit, que també es deia Vespasià.»</b></p>

<h3>Com es treballa a la web</h3>
<ul class="notes">
  <li><b>Primer, al paper.</b> Cada pas es fa al paper. Quan acabes, prems «Mostra la solució» i et corregeixes amb un altre color.</li>
  <li><b>Les paraules subratllades</b> obren una fitxa: en blau, de gramàtica; amb punts daurats, de cultura.</li>
  <li><b>El menú lateral</b> et deixa anar a qualsevol pas o a qualsevol frase quan vulguis.</li>
</ul>
<p>No es tracta de fer-ho de pressa, sinó d'entendre cada frase. Amb la pràctica, molts passos acabaràs fent-los de cap.</p>
`
});
