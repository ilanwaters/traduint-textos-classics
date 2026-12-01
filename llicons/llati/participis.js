/* Lliçó: Participis: concertat i ablatiu absolut (Llatí, Les construccions de la PAU)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-participis",
  llengua: "Llatí",
  apartat: "pau",
  titol: "Participis: concertat i ablatiu absolut",
  ordre: 2,
  html: `
<p class="hint">Si no tens clar com es forma el participi, mira primer <a href="#llati-participi">El participi</a>.</p>
<p>Gairebé tots els textos de la PAU tenen participis. N'hi ha de dues menes: el <b>concertat</b>, que va amb un nom de la frase, i l'<b>ablatiu absolut</b>, que forma un bloc a part.</p>

<h3>1. El participi concertat</h3>
<p>Concorda en cas, nombre i gènere amb un nom que fa una funció a la frase (subjecte, CD…). A Dèdal, <i>altius volans</i> va amb el subjecte, <i>Icarus</i>.</p>
<p>Es tradueix de la manera més literal a la més natural, com a les nostres traduccions:</p>
<table class="t">
  <tr><th>Traducció</th><th><i>altius volans</i> (Dèdal)</th><th><i>hominum uenditorum</i> (Fabi Màxim)</th></tr>
  <tr><td>Participi o gerundi</td><td>«volant més amunt»</td><td>«dels homes venuts»</td></tr>
  <tr><td>Relativa</td><td>«(Ícar,) que volava més amunt»</td><td>«dels homes que havien estat venuts»</td></tr>
  <tr><td>Subordinada</td><td>«com que volava massa amunt»</td><td>—</td></tr>
</table>
<div class="mes" data-t="Com tries la traducció">
<p><b>El nostre criteri.</b> A la literal i l'ajustada, mantén el participi o el gerundi. La relativa i la subordinada són adaptacions de la gramàtica: van bé a l'ajustada quan el participi sol sona forçat, i a la natural.</p>
<p><b>El temps.</b> El participi present és simultani al verb principal («mentre volava»); el perfet és anterior («després que…», «un cop…»).</p>
<p><b>La subordinada</b> la tries pel context: temporal (<i>quan, mentre</i>), causal (<i>com que, perquè</i>) o concessiva (<i>encara que</i>). A Dèdal, Ícar cau perquè vola massa amunt: per això, a la natural, «com que volava».</p>
</div>

<h3>2. L'ablatiu absolut</h3>
<p>Un <b>nom i un participi en ablatiu</b> que formen un bloc independent: no fan cap funció del verb principal. Equival a una subordinada circumstancial.</p>
<ol class="notes">
  <li>Hi ha un <b>participi en ablatiu</b> (<i>nuntiata, cognitā, acceptis</i>).</li>
  <li>Hi ha un <b>nom en ablatiu</b> que hi concorda (<i>re, uulneribus</i>).</li>
  <li>El bloc <b>no depèn</b> de cap preposició ni del verb principal, i sovint va entre comes.</li>
</ol>
<p>Es tradueix de la manera més literal a la més natural: «presa la ciutat» → «havent estat presa la ciutat» → «un cop presa la ciutat» → «quan van prendre la ciutat».</p>
<div class="mes" data-t="Truc i compte">
<p><b>Truc.</b> Passa'l a frase independent: posa el nom i el participi en nominatiu i afegeix <i>est</i>. <i>re cognitā</i> → <i>res cognita est</i>, «el fet va ser conegut».</p>
<p><b>El temps.</b> Amb participi perfet, l'acció és anterior i passiva (<i>urbe captā</i>, «presa la ciutat»). Amb participi present, simultània i activa (<i>Caesare regnante</i>, «regnant Cèsar»). També n'hi ha sense participi, on se sobreentén «ser»: <i>Cicerone consule</i>, «sent Ciceró cònsol».</p>
<p><b>L'agent.</b> Si el participi és passiu, pot portar un complement agent dins del bloc: <i>a sole cerā calefactā</i>, «escalfada la cera pel sol».</p>
<p><b>A la traducció natural</b>, sovint hi ha d'aparèixer qui fa l'acció, encara que el llatí no ho digui: <i>re cognitā</i>, «quan se'n va assabentar» (Minos).</p>
</div>

<h3>3. Als nostres textos</h3>
<table class="t">
  <tr><th>Ablatiu absolut</th><th>Ajustada</th><th>Natural</th></tr>
  <tr><td><i>Hac re nuntiata</i><br><a class="tl" href="#cesar-cavalleria">La cavalleria de Cèsar</a></td><td>«anunciada aquesta cosa»</td><td>«un cop anunciat això»</td></tr>
  <tr><td><i>paucis uulneribus acceptis</i><br><a class="tl" href="#cesar-cavalleria">La cavalleria de Cèsar</a></td><td>«rebudes poques ferides»</td><td>«després de rebre poques ferides»</td></tr>
  <tr><td><i>re cognitā</i><br><a class="tl" href="#dedal">Dèdal i Ícar</a></td><td>«un cop conegut el fet»</td><td>«quan se'n va assabentar»</td></tr>
  <tr><td><i>a sole cerā calefactā</i><br><a class="tl" href="#dedal">Dèdal i Ícar</a></td><td>«escalfada la cera pel sol»</td><td>«quan el sol li va fondre la cera»</td></tr>
</table>
`
});
