/* Lliçó: El participi (Llatí, Formes nominals del verb)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-participi",
  llengua: "Llatí",
  apartat: "formes",
  titol: "El participi",
  ordre: 1,
  html: `
<p>El participi és un <b>adjectiu verbal</b>: un verb convertit en adjectiu. Quan un verb es presenta en participi, ja no explica una acció, sinó una <b>característica</b> de la paraula que acompanya.</p>
<p>Pensa en «trencar». És un verb: «trenco un plat». Però si el posem en participi, «el plat <b>trencat</b>», ja no parlem de l'acció de trencar, sinó de com és el plat: està trencat. Hem convertit el verb en un adjectiu.</p>
<p>I com que és un adjectiu, concorda en gènere i nombre amb la paraula que acompanya, com qualsevol adjectiu: «el plat trencat», «la cadira trencada», «els plats trencats». En llatí, a més, concorda en cas.</p>
<p>Però continua sent una mica verb: té temps i veu, i pot portar complements. A <a class="tl" href="#dedal">Dèdal i Ícar</a>, <i>altius volans</i>: <i>volans</i> concorda amb <i>Icarus</i> (com un adjectiu) i porta l'adverbi <i>altius</i> (com un verb), «volant més amunt».</p>

<h3>1. Els tres participis</h3>
<table class="t">
  <tr><th>Participi</th><th>Com el reconeixes</th><th>Traducció literal</th></tr>
  <tr><td>Present</td><td><i>-ns, -ntis</i>: <i>amans, amantis</i></td><td>«que estima», «estimant»</td></tr>
  <tr><td>Perfet</td><td><i>-tus</i> o <i>-sus, -a, -um</i>: <i>captus</i>, <i>occisus</i></td><td>«capturat», «que ha estat capturat»</td></tr>
  <tr><td>Futur</td><td><i>-turus, -a, -um</i>: <i>capturus</i></td><td>«que capturarà», «a punt de capturar»</td></tr>
</table>
<div class="mes" data-t="Com es formen i es declinen">
<p><b>Present</b>: tema de present + <i>-ns</i> (<i>ama-ns, mone-ns, reg-ens, audi-ens, capi-ens</i>). Es declina com un adjectiu de la 3a, com <i>ingens, -ntis</i>: l'arrel és la del genitiu, <i>amant-</i>.</p>
<p><b>Perfet</b>: surt del supí, l'última forma de l'enunciat (<i>capio … captum</i> → <i>captus</i>; <i>occido … occisum</i> → <i>occisus</i>). Es declina com <i>bonus, -a, -um</i>. Per això, si no el reconeixes, busca el verb que té aquest supí.</p>
<p><b>Futur</b>: el mateix tema + <i>-urus</i> (<i>capt-urus</i>). També es declina com <i>bonus</i>.</p>
<p><b>Temps.</b> El temps del participi és relatiu al verb principal: el present és <b>simultani</b>, el perfet és <b>anterior</b> i el futur és <b>posterior</b>.</p>
<p>Les declinacions completes són a les <a href="#taules-llati" data-taula="llati:participis">Taules de consulta</a>.</p>
</div>

<h3>2. El perfet és passiu</h3>
<p>El participi perfet té sentit <b>passiu</b>: <i>hominum uenditorum</i> (Fabi Màxim), «dels homes venuts», no «que han venut». <i>re cognitā</i> (Dèdal): «el fet conegut».</p>
<p><b>Excepte en els deponents</b>, on és actiu: <i>secutus</i>, «havent seguit»; <i>hortatus</i>, «havent exhortat».</p>
<div class="mes" data-t="Per què">
<p>El present i el futur són actius (<i>amans</i>, «que estima»; <i>capturus</i>, «que capturarà»). El perfet, en canvi, és passiu: <i>captus</i> és qui ha estat capturat, no qui ha capturat. Per dir «havent capturat», el llatí ha de fer servir una altra construcció (per exemple, un ablatiu absolut: <i>urbe captā</i>).</p>
<p>Els deponents (<i>sequor, -eris, sequi, secutus sum</i>) tenen forma passiva i sentit actiu a tot arreu, també al participi.</p>
</div>

<h3>3. Concorda: busca amb qui va</h3>
<p>Com un adjectiu, el participi concorda en <b>cas, nombre i gènere</b> amb un nom. Busca'l: és la clau per entendre la frase.</p>
<ul class="notes">
  <li><i>volans</i> (nom. sg. m.) → <i>Icarus</i>: Ícar és qui vola.</li>
  <li><i>uenditorum</i> (gen. pl. m.) → <i>hominum</i>: els homes venuts.</li>
  <li><i>acceptis</i> (abl. pl. n.) → <i>uulneribus</i>: és neutre perquè <i>uulnus, -eris</i> ho és.</li>
</ul>
<div class="mes" data-t="Un truc">
<p>Quan trobis un participi, pregunta't qui fa (o qui rep) l'acció. Ha de ser un nom en el mateix cas, nombre i gènere, i ha de tenir sentit amb el verb: a Dèdal, <i>volans</i> només pot anar amb <i>Icarus</i>, perquè és l'únic nominatiu masculí singular que pot volar.</p>
<p>Si no hi ha cap nom que hi concordi, el participi fa de nom: <i>capti</i>, «els capturats, els presoners».</p>
</div>

<p class="next">On el trobaràs: <a href="#llati-passiva">La passiva i els deponents</a> (perfet passiu: <i>conclusus est</i>) · <a href="#llati-participis">Participis: concertat i ablatiu absolut</a></p>
`
});
