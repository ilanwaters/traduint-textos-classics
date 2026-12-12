/* Lliçó: L'article et diu el cas (Grec, Introducció)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-article",
  llengua: "Grec",
  apartat: "intro",
  titol: "L'article et diu el cas",
  ordre: 3,
  html: `
<p>El llatí no té article. El grec sí: <span lang="grc">ὁ, ἡ, τό</span>, com el nostre «el, la». I és una gran ajuda, perquè l'article canvia igual que el nom que acompanya: en cas, nombre i gènere. Si reconeixes l'article, sovint ja saps quina feina fa el nom, encara que no hagis vist mai aquest nom.</p>

<h3>1. L'article sencer</h3>
<p>És la taula més útil de tot el grec, i és curta:</p>
<table class="t">
  <tr><th></th><th>Masculí</th><th>Femení</th><th>Neutre</th></tr>
  <tr><th colspan="4">Singular</th></tr>
  <tr><td>Nominatiu</td><td lang="grc">ὁ</td><td lang="grc">ἡ</td><td lang="grc">τό</td></tr>
  <tr><td>Acusatiu</td><td lang="grc">τόν</td><td lang="grc">τήν</td><td lang="grc">τό</td></tr>
  <tr><td>Genitiu</td><td lang="grc">τοῦ</td><td lang="grc">τῆς</td><td lang="grc">τοῦ</td></tr>
  <tr><td>Datiu</td><td lang="grc">τῷ</td><td lang="grc">τῇ</td><td lang="grc">τῷ</td></tr>
  <tr><th colspan="4">Plural</th></tr>
  <tr><td>Nominatiu</td><td lang="grc">οἱ</td><td lang="grc">αἱ</td><td lang="grc">τά</td></tr>
  <tr><td>Acusatiu</td><td lang="grc">τούς</td><td lang="grc">τάς</td><td lang="grc">τά</td></tr>
  <tr><td>Genitiu</td><td lang="grc">τῶν</td><td lang="grc">τῶν</td><td lang="grc">τῶν</td></tr>
  <tr><td>Datiu</td><td lang="grc">τοῖς</td><td lang="grc">ταῖς</td><td lang="grc">τοῖς</td></tr>
</table>
<p>Fixa-t'hi: totes les formes comencen per <b>τ-</b>, menys quatre nominatius (<span lang="grc">ὁ, ἡ, οἱ, αἱ</span>), que comencen amb esperit aspre. Si veus una d'aquestes quatre, gairebé segur que tens el subjecte.</p>

<h3>2. Com et diu el cas</h3>
<ul class="notes">
  <li><span lang="grc">τοῦ, τῆς, τῶν</span>: <b>genitiu</b>, «de». <span lang="grc">ἐπιμελητὴς … <b>τῶν</b> ἀνέμων</span>, «guardià <b>dels</b> vents» (<a class="tl" href="#apollodor-eol">Odisseu a l'illa d'Èol</a>).</li>
  <li><span lang="grc">τῷ, τῇ, τοῖς, ταῖς</span>: <b>datiu</b>, «a», «per a», «amb». <span lang="grc">προσδεθῆναι <b>τῷ</b> ἱστῷ</span>, «ser lligat <b>al</b> pal» (<a class="tl" href="#apollodor-sirenes">Odisseu i les sirenes</a>).</li>
  <li><span lang="grc">τόν, τήν, τούς, τάς</span>: <b>acusatiu</b>, sovint el complement directe. <span lang="grc">κατέδησε <b>τοὺς</b> ἀνέμους</span>, «va lligar <b>els</b> vents».</li>
  <li><span lang="grc">ὁ, ἡ, οἱ, αἱ</span>: <b>nominatiu</b>, el subjecte. <span lang="grc"><b>ὁ</b> βασιλεύς</span>, «<b>el</b> rei».</li>
</ul>
<p>Només el neutre <span lang="grc">τό, τά</span> no distingeix el nominatiu de l'acusatiu. Aquí, com amb els neutres llatins, t'ha d'ajudar el verb.</p>
<div class="mes" data-t="Per què ajuda tant">
<p>Els noms grecs tenen tres declinacions, i les seves terminacions poden enganyar. L'article, en canvi, sempre és el mateix. A <span lang="grc">τοῖς ἀνθρώποις</span> o <span lang="grc">τοῖς πράγμασι</span>, potser no saps de quina declinació és el nom, però <span lang="grc">τοῖς</span> ja et diu que és un datiu plural.</p>
<p>L'article també et diu <b>quines paraules van juntes</b>. A <span lang="grc">εἰς <b>τὸ</b> τῆς Ἀθηνᾶς καὶ Ἡφαίστου <b>οἴκημα</b></span> (<a class="tl" href="#plato-prometeu">Prometeu roba el foc</a>), entre l'article <span lang="grc">τό</span> i el seu nom <span lang="grc">οἴκημα</span> hi ha tot un genitiu: «el taller d'Atena i d'Hefest». L'article obre el grup i el nom el tanca.</p>
</div>

<h3>3. L'article sol, sense nom</h3>
<p>De vegades l'article va sense nom i fa de pronom. Passa sobretot amb <span lang="grc">μέν</span> i <span lang="grc">δέ</span>:</p>
<ul class="notes">
  <li><span lang="grc"><b>ὁ δέ</b></span>: «i ell», «però ell». A <a class="tl" href="#isop-llop">El llop i el lleó</a>, <span lang="grc">ὁ δὲ πόρρωθεν σταθεὶς εἶπεν</span>: «i <b>ell</b> [el llop], després d'aturar-se lluny, va dir».</li>
  <li><span lang="grc"><b>οἱ μέν … οἱ δέ</b></span>: «els uns … els altres».</li>
</ul>
<p>Més endavant veuràs que l'article també pot convertir en nom un adjectiu, un participi o un infinitiu: <span lang="grc">τὸ καλόν</span>, «el que és bell». De moment, n'hi ha prou de saber que, quan veus un article, has de buscar amb quina paraula va.</p>
`
});
