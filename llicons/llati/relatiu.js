/* Lliçó: El relatiu (Llatí, Les construccions de la PAU)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-relatiu",
  llengua: "Llatí",
  apartat: "pau",
  titol: "El relatiu",
  ordre: 1,
  html: `
<p>Una oració de relatiu diu alguna cosa d'un nom que acaba de sortir, l'<b>antecedent</b>. En català la fem amb «que» o «el qual»: «el soldat <b>que</b> va arribar». En llatí, amb el pronom <i>qui, quae, quod</i>. A la PAU surt gairebé a cada text, i sovint a les preguntes de sintaxi.</p>

<h3>1. Com el reconeixes</h3>
<p>Totes les formes del relatiu comencen per <b>qu-</b> o <b>cu-</b>: <i>qui, quae, quod, quem, quam, cuius, cui, quo, qua, quorum, quarum, quibus, quos, quas</i>. Si en veus una, has trobat l'inici d'una frase nova: als textos de la web, el relatiu és un element de separació, en vermell.</p>
<p>La taula sencera és a les <a href="#taules-llati" data-taula="llati:relatiu">Taules de consulta</a>.</p>
<div class="mes" data-t="Les formes traïdores">
<p><b>quae</b>: nominatiu femení singular, nominatiu femení plural o nominatiu i acusatiu neutre plural. Decideix l'antecedent.</p>
<p><b>qui</b>: nominatiu masculí singular o plural. Decideix el verb de la relativa.</p>
<p><b>quod</b>: relatiu neutre (nominatiu o acusatiu) o conjunció causal, «perquè». Si davant hi ha un nom neutre al qual es pot referir, és relatiu; si no, sol ser «perquè».</p>
<p><b>quibus</b>: datiu o ablatiu plural, dels tres gèneres.</p>
</div>

<h3>2. La regla d'or</h3>
<p>El relatiu agafa coses de dos llocs diferents:</p>
<ul class="notes">
  <li>El <b>gènere i el nombre</b>, de l'antecedent.</li>
  <li>El <b>cas</b>, de la feina que fa <b>dins de la relativa</b>.</li>
</ul>
<p>Mira aquests exemples dels textos de la web:</p>
<ul class="notes">
  <li><i>Q. Marcius, <b>qui</b> Coriolos ceperat</i> (<a class="tl" href="#eutropi-coriola">Coriolà contra Roma</a>): masculí singular, com <i>Marcius</i>; nominatiu, perquè és el subjecte de <i>ceperat</i>. «Quint Marci, <b>que</b> havia pres Corioli».</li>
  <li><i>frumentum, <b>cuius</b> erant plenissimi agri</i> (<a class="tl" href="#cesar-curio">El campament de Curió</a>): neutre singular, com <i>frumentum</i>; però genitiu, perquè depèn de <i>plenissimi</i>, «plens <b>de</b>». «El blat, <b>del qual</b> els camps eren molt plens».</li>
  <li><i>ciuitates, <b>quae</b> ad Hannibalem transierant</i> (<a class="tl" href="#fabi-tarent">Fabi Màxim reconquereix Tàrent</a>): femení plural, com <i>ciuitates</i>; nominatiu, subjecte de <i>transierant</i>. «Les ciutats <b>que</b> s'havien passat a Anníbal».</li>
</ul>
<p>Per això, l'antecedent i el relatiu poden anar en casos diferents. No els facis concordar en cas: no ho fan.</p>

<h3>3. Com es tradueix</h3>
<p>La forma més segura és «el qual, la qual, els quals, les quals», perquè també té gènere i nombre i t'ajuda a no perdre't. Després, a la traducció ajustada, sovint queda millor «que».</p>
<table class="t">
  <tr><th>Cas del relatiu</th><th>En català</th></tr>
  <tr><td>Nominatiu, acusatiu</td><td>«que», «el qual»</td></tr>
  <tr><td>Genitiu (<i>cuius, quorum</i>)</td><td>«del qual», «dels quals»</td></tr>
  <tr><td>Datiu (<i>cui, quibus</i>)</td><td>«al qual», «a qui»</td></tr>
  <tr><td>Ablatiu, amb preposició</td><td>«amb el qual», «en el qual», «on»…</td></tr>
</table>

<h3>4. El truc de canviar-lo per l'antecedent</h3>
<p>Si una relativa se't resisteix, posa l'antecedent on hi ha el relatiu, <b>en el cas del relatiu</b>. T'apareix una frase normal:</p>
<p><i>cuius erant plenissimi agri</i> → <i>agri erant plenissimi <b>frumenti</b></i>, «els camps eren molt plens de blat».</p>
<p>És el que fem al pas «Frases independents» de cada text.</p>
<div class="mes" data-t="El relatiu a principi d'oració">
<p>De vegades el relatiu va a l'inici d'una oració, just després d'un punt: <i>Qui cum venisset…</i> No obre cap subordinada, sinó que enllaça amb el que s'acaba de dir. Es diu <b>relatiu de connexió</b>, i es tradueix per «i aquest», «aquest»: «I aquest, quan va arribar…». El grec també el fa servir: <i>ὃς ξενίσας Ὀδυσσέα</i>, a <a class="tl" href="#apollodor-eol">Odisseu a l'illa d'Èol</a>.</p>
<p>I alguna vegada la relativa porta el verb en <b>subjuntiu</b>: aleshores sol indicar una finalitat o una conseqüència (<i>legatos misit qui dicerent</i>, «va enviar ambaixadors <b>perquè</b> diguessin»).</p>
</div>
`
});
