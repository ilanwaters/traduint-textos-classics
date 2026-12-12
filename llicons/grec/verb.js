/* Lliçó: El verb: persona i nombre (Grec, Introducció)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-verb",
  llengua: "Grec",
  apartat: "intro",
  titol: "El verb: persona i nombre",
  ordre: 4,
  html: `
<p>Com en llatí, el verb és el centre de la frase, i el primer que cal buscar. La seva terminació diu <b>qui</b> fa l'acció, encara que no hi hagi cap paraula que ho digui. En català fem el mateix: «cantem» ja vol dir «nosaltres».</p>

<h3>1. Les terminacions que més surten</h3>
<p>Els textos de la PAU solen narrar el que fa algú, i per això gairebé tots els verbs estan en tercera persona («ell», «ells»). N'hi ha prou de reconèixer aquestes terminacions:</p>
<table class="t">
  <tr><th></th><th>Ell, ella</th><th>Ells, elles</th></tr>
  <tr><td>Present</td><td><span lang="grc">-ει</span>, <span lang="grc">-σι</span></td><td><span lang="grc">-ουσι(ν)</span>, <span lang="grc">-ασι(ν)</span></td></tr>
  <tr><td>Passat (imperfet, aorist)</td><td><span lang="grc">-ε(ν)</span></td><td><span lang="grc">-ον</span>, <span lang="grc">-αν</span></td></tr>
  <tr><td>Veu mitjana, present</td><td><span lang="grc">-ται</span></td><td><span lang="grc">-νται</span></td></tr>
  <tr><td>Veu mitjana, passat</td><td><span lang="grc">-το</span></td><td><span lang="grc">-ντο</span></td></tr>
</table>
<p>Exemples dels textos: <span lang="grc">δίδω<b>σιν</b></span>, «dona»; <span lang="grc">κατέδησ<b>ε</b></span>, «va lligar»; <span lang="grc">παραγίνε<b>ται</b></span>, «arriba» (<a class="tl" href="#apollodor-eol">Odisseu a l'illa d'Èol</a>). La veu mitjana, que és especial del grec, té una lliçó pròpia: <a href="#grec-mitjana">Veu mitjana i passiva</a>.</p>
<div class="mes" data-t="Totes les persones">
<p>El verb grec té sis persones, com el català. Aquestes són les terminacions de l'activa:</p>
<table class="t">
  <tr><th>Persona</th><th>Present</th><th>Passat</th></tr>
  <tr><td>jo</td><td lang="grc">-ω</td><td lang="grc">-ον, -α</td></tr>
  <tr><td>tu</td><td lang="grc">-εις</td><td lang="grc">-ες, -ας</td></tr>
  <tr><td>ell, ella</td><td lang="grc"><b>-ει</b></td><td lang="grc"><b>-ε(ν)</b></td></tr>
  <tr><td>nosaltres</td><td lang="grc">-ομεν</td><td lang="grc">-ομεν, -αμεν</td></tr>
  <tr><td>vosaltres</td><td lang="grc">-ετε</td><td lang="grc">-ετε, -ατε</td></tr>
  <tr><td>ells, elles</td><td lang="grc"><b>-ουσι(ν)</b></td><td lang="grc"><b>-ον, -αν</b></td></tr>
</table>
<p>La <span lang="grc">ν</span> entre parèntesis s'hi afegeix de vegades, sobretot davant de vocal: <span lang="grc">δίδωσιν αὐτῷ</span>. No canvia res.</p>
</div>

<h3>2. Compte amb -ον</h3>
<p>Al passat, <span lang="grc">-ον</span> pot ser «jo» o «ells». <span lang="grc">εἶχον</span> pot voler dir «jo tenia» o «ells tenien». El subjecte t'ho aclareix: a <a class="tl" href="#apollodor-sirenes">Odisseu i les sirenes</a>, <span lang="grc">αἱ Σειρῆνες εἶχον</span> és «les sirenes <b>tenien</b>».</p>

<h3>3. El verb t'ajuda a trobar el subjecte</h3>
<p>El subjecte concorda amb el verb: si el verb és singular, busca un subjecte singular; si és plural, un de plural. I recorda que el subjecte va en nominatiu, sovint amb l'article <span lang="grc">ὁ, ἡ, οἱ, αἱ</span> (<a href="#grec-article">L'article et diu el cas</a>).</p>
<div class="mes" data-t="Dues excepcions del grec">
<p><b>El neutre plural porta el verb en singular.</b> És una de les trampes més típiques del grec: <span lang="grc">τὰ ζῷα τρέχει</span>, literalment «els animals corre», vol dir «els animals corren». Si el verb és singular i no trobes cap subjecte singular, busca un neutre plural.</p>
<p><b>El dual.</b> El grec té formes especials per a dues persones o coses, però surten poc. A <a class="tl" href="#plato-prometeu">Prometeu roba el foc</a>, <span lang="grc">ἐφιλοτεχνείτην</span>, amb la terminació <span lang="grc">-την</span>, vol dir «tots dos practicaven les seves arts»: Atena i Hefest.</p>
</div>

<h3>4. Un verb, una frase</h3>
<p>Cada verb conjugat és el centre d'una frase simple. Per això, a cada text, el primer pas és subratllar els verbs. Els participis i els infinitius no tenen terminació de persona: no són el centre de cap frase principal, i els trobaràs després.</p>
<p>Al passat, molts verbs porten una <b><span lang="grc">ἐ-</span></b> al davant, l'<b>augment</b>: <span lang="grc">ἔ-λυσε</span>, «va deslligar». És una altra pista per saber que el verb està en passat. Ho veurem a <a href="#grec-aorist">L'augment i l'aorist</a>.</p>
`
});
