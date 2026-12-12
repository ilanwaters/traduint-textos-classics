/* Lliçó: L'ordre no importa, les terminacions sí (Llatí, Introducció)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-ordre",
  llengua: "Llatí",
  apartat: "intro",
  titol: "L'ordre no importa, les terminacions sí",
  ordre: 1,
  html: `
<p>En català, l'ordre de les paraules diu qui fa què. «El gos mossega l'home» i «l'home mossega el gos» tenen les mateixes paraules, però no volen dir el mateix. En llatí no és així: qui fa l'acció i qui la rep no ho diu el lloc on és la paraula, sinó <b>com acaba</b>.</p>

<h3>1. Una frase, sis ordres</h3>
<p>Totes aquestes frases volen dir exactament el mateix: «el gos mossega l'home».</p>
<table class="t">
  <tr><td><i>Canis hominem mordet.</i></td><td><i>Hominem canis mordet.</i></td></tr>
  <tr><td><i>Canis mordet hominem.</i></td><td><i>Hominem mordet canis.</i></td></tr>
  <tr><td><i>Mordet canis hominem.</i></td><td><i>Mordet hominem canis.</i></td></tr>
</table>
<p>I si volem dir «l'home mossega el gos», no canviem l'ordre: canviem les terminacions. <i>Canem homo mordet.</i></p>

<h3>2. La terminació és una etiqueta</h3>
<p>Cada paraula porta enganxada una etiqueta que diu quina feina fa a la frase:</p>
<ul class="notes">
  <li><i>canis</i>, <i>homo</i>: és qui fa l'acció, el <b>subjecte</b>.</li>
  <li><i>canem</i>, <i>hominem</i>: és qui rep l'acció, el <b>complement directe</b>. Aquí, la <i>-m</i> final és l'etiqueta.</li>
</ul>
<p>Aquestes formes diferents d'una mateixa paraula es diuen <b>casos</b>. No és tan estrany com sembla: el català també en té, però només als pronoms. Diem «<b>ell</b> la veu», però «ella <b>el</b> veu» i «ella <b>li</b> parla». És la mateixa persona amb tres formes, segons la feina que fa a la frase. El llatí fa això amb gairebé totes les paraules.</p>
<div class="mes" data-t="Quants casos hi ha">
<p>En llatí n'hi ha sis. No cal aprendre'ls ara de memòria: n'hi ha prou de saber que existeixen i per a què serveixen.</p>
<table class="t">
  <tr><th>Cas</th><th>Feina que fa</th><th>En català, sovint…</th></tr>
  <tr><td>Nominatiu</td><td>Subjecte: qui fa l'acció</td><td>(cap preposició)</td></tr>
  <tr><td>Acusatiu</td><td>Complement directe: qui la rep</td><td>(cap preposició)</td></tr>
  <tr><td>Genitiu</td><td>De qui és, de què</td><td>«de»</td></tr>
  <tr><td>Datiu</td><td>A qui, per a qui</td><td>«a», «per a»</td></tr>
  <tr><td>Ablatiu</td><td>Com, amb què, on, quan, des d'on</td><td>«amb», «per», «de», «en»</td></tr>
  <tr><td>Vocatiu</td><td>Per cridar algú</td><td>«oh…!»</td></tr>
</table>
<p>Les terminacions que els delaten són a la lliçó <a href="#llati-terminacions">Les terminacions que delaten el cas</a>.</p>
</div>

<h3>3. Als textos de la web</h3>
<p>Als textos de la PAU passa contínuament. Fixa't en aquests tres:</p>
<ul class="notes">
  <li><i>Romanos saepe vicit</i> (<a class="tl" href="#eutropi-coriola">Coriolà contra Roma</a>): <i>Romanos</i> va primer, però no és el subjecte. Acaba en <i>-os</i>, una de les etiquetes del complement directe en plural: «va vèncer sovint <b>els romans</b>». Qui els venç és Coriolà.</li>
  <li><i>Petunt a Vercingetorige Aedui</i> (<a class="tl" href="#cesar-vercingetorix">Vercingetòrix</a>): el subjecte, <i>Aedui</i>, va al final. «<b>Els eduus</b> demanen a Vercingetòrix».</li>
  <li><i>Hostes terga uerterunt</i> (<a class="tl" href="#cesar-cavalleria">La cavalleria de Cèsar</a>): aquí sí que l'ordre coincideix amb el català, «els enemics van girar les esquenes». Però és casualitat: no ho saps per l'ordre, sinó perquè <i>hostes</i> concorda amb el verb.</li>
</ul>

<h3>4. Aleshores, com es llegeix?</h3>
<p>No llegeixis d'esquerra a dreta traduint paraula per paraula: et perdràs. Fes-ho en aquest ordre:</p>
<ol>
  <li>Busca el <b>verb</b>. Diu què passa i quanta gent ho fa (<a href="#llati-verb">Primer, el verb</a>).</li>
  <li>Busca el <b>subjecte</b>: la paraula que porta l'etiqueta del subjecte (el nominatiu) i que concorda amb el verb.</li>
  <li>Després, la resta: el complement directe i els altres complements, segons la seva terminació.</li>
  <li>Al final, ordena-ho com en català.</li>
</ol>
<p>És el que fem a cada text, pas a pas: <a href="#metode">El mètode</a>.</p>
<div class="mes" data-t="Un truc i un perquè">
<p><b>Un truc.</b> L'ordre és lliure, però té preferències: el llatí sol posar el verb <b>al final</b> de la frase. Si una frase s'acaba amb una paraula que sembla un verb, comença per aquí.</p>
<p><b>Un perquè.</b> Si l'ordre no canvia el sentit, per què el canvien? Per remarcar coses. El que va al principi destaca. A <a class="tl" href="#cesar-curio">El campament de Curió</a>, <i>Non frumentum … deficere poterat</i> posa <i>non</i> al davant de tot: «el blat no podia faltar de cap manera». En català fem el mateix amb la veu, quan diem una paraula amb més força.</p>
</div>
`
});
