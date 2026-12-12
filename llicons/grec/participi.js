/* Lliçó: El participi (Grec, Les construccions de la PAU)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-participi",
  llengua: "Grec",
  apartat: "pau",
  titol: "El participi",
  ordre: 1,
  html: `
<p>Si el llatí té el relatiu a cada text, el grec té el <b>participi</b>. N'hi ha a tot arreu, sovint dos o tres a la mateixa oració.</p>
<p>El participi és un <b>adjectiu verbal</b>: un verb convertit en adjectiu. «Trencar» és un verb: «trenco un plat». En participi, «el plat <b>trencat</b>», ja no explica l'acció, sinó com és el plat. I com que és un adjectiu, concorda amb la paraula que acompanya: «el plat trencat», «la cadira trencada». En grec, a més, concorda en cas.</p>
<p>Però continua sent una mica verb: té temps i veu, i pot portar complements.</p>

<h3>1. Com el reconeixes</h3>
<table class="t">
  <tr><th>Acaba en…</th><th>Participi</th><th>Exemple</th></tr>
  <tr><td><span lang="grc">-ων, -ουσα, -ον</span></td><td>present actiu</td><td><span lang="grc">ἄγων</span>, «conduint»</td></tr>
  <tr><td><span lang="grc">-ας, -ασα, -αν</span></td><td>aorist actiu</td><td><span lang="grc">γελάσας</span>, «havent rigut»</td></tr>
  <tr><td><span lang="grc">-εις, -εισα, -εν</span></td><td>aorist passiu</td><td><span lang="grc">ἐρωτηθείς</span>, «havent estat preguntat»</td></tr>
  <tr><td><span lang="grc">-μενος, -η, -ον</span></td><td>mitjà o passiu</td><td><span lang="grc">βουλόμενος</span>, «volent»</td></tr>
</table>
<p>Els exemples surten de <a class="tl" href="#clearc">Clearc</a>, <a class="tl" href="#isop-llop">El llop i el lleó</a>, <a class="tl" href="#aristip">Els filòsofs i els rics</a> i <a class="tl" href="#apollodor-sirenes">Odisseu i les sirenes</a>. Totes les formes són a les <a href="#taules-grec" data-taula="grec:participis">Taules de consulta</a>.</p>

<h3>2. Busca amb qui concorda</h3>
<p>El participi va amb un nom, en el mateix cas, nombre i gènere. Trobar aquest nom és la clau: et diu qui fa l'acció del participi.</p>
<ul class="notes">
  <li><span lang="grc">Ὁ δὲ λέων <b>γελάσας</b> ἔφη</span>: <span lang="grc">γελάσας</span> és nominatiu masculí singular, com <span lang="grc">λέων</span>. «I el lleó, <b>havent rigut</b>, va dir». Qui riu és el lleó.</li>
  <li><span lang="grc">ὃς <b>ξενίσας</b> Ὀδυσσέα</span>: <span lang="grc">ξενίσας</span> va amb <span lang="grc">ὅς</span> (Èol), no amb <span lang="grc">Ὀδυσσέα</span>, que és acusatiu. És Èol qui acull Odisseu (<a class="tl" href="#apollodor-eol">Odisseu a l'illa d'Èol</a>).</li>
</ul>
<p>Si va en genitiu i no depèn de cap altra paraula, és un genitiu absolut: té una lliçó pròpia, <a href="#grec-genabs">El genitiu absolut</a>.</p>

<h3>3. El temps: abans o alhora</h3>
<p>El temps del participi no és el del rellotge, sinó la relació amb el verb principal:</p>
<ul class="notes">
  <li><b>Present</b>: alhora. <span lang="grc">ἄγων τοὺς στρατιώτας</span>, «<b>conduint</b> els soldats» (mentre ho fa).</li>
  <li><b>Aorist</b>: abans. <span lang="grc">ἄρας πρόβατον</span>, «<b>havent agafat</b> una ovella», «<b>després d'agafar</b> una ovella».</li>
</ul>

<h3>4. Com es tradueix</h3>
<p>Comença sempre per la forma més literal: el gerundi («conduint») o «havent + participi» («havent agafat»). Després, a la traducció ajustada, tria la que quedi més clara en català:</p>
<table class="t">
  <tr><th>Si el participi diu…</th><th>En català</th></tr>
  <tr><td>quan</td><td>«quan…», «després de…», «mentre…»</td></tr>
  <tr><td>per què</td><td>«com que…», «perquè…»</td></tr>
  <tr><td>com</td><td>un gerundi: «rient», «conduint»</td></tr>
</table>
<p>Quan n'hi ha molts seguits, com a <a class="tl" href="#isop-gat">El gat i les gallines</a> (<span lang="grc">ἀκούσας … σχηματίσας … ἀναλαβών … παρεγένετο</span>), no els traduguis tots igual: ordena'ls com passen, i el verb principal, al final. «Quan va sentir…, es va disfressar…, va agafar… i es va presentar».</p>
<div class="mes" data-t="El participi amb article">
<p>Amb article davant, el participi es converteix en un nom: <span lang="grc">ὁ λέγων</span>, «el que parla»; <span lang="grc">οἱ φεύγοντες</span>, «els que fugen». En català, «el que…», «els que…».</p>
<p>I alguns verbs porten un participi com a complement: <span lang="grc">λανθάνω</span> («passar desapercebut»), <span lang="grc">τυγχάνω</span> («resultar que»), <span lang="grc">φαίνομαι</span> («semblar»). Al text de Prometeu, <span lang="grc">λαθὼν εἰσέρχεται</span> és «entra d'amagat», literalment «entra passant desapercebut».</p>
</div>
`
});
