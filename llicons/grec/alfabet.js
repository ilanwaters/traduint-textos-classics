/* Lliçó: L'alfabet (Grec, Introducció)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-alfabet",
  llengua: "Grec",
  apartat: "intro",
  titol: "L'alfabet",
  ordre: 1,
  html: `
<p>L'alfabet grec té 24 lletres, i segurament ja en coneixes unes quantes: <span lang="grc">α</span>, <span lang="grc">β</span>, <span lang="grc">π</span> o <span lang="grc">Ω</span> surten a matemàtiques i a física. A més, el nostre alfabet ve del grec (a través del llatí), i moltes lletres s'assemblen. Aprendre a llegir-lo és qüestió de pocs dies. No cal saber-lo escriure bé: n'hi ha prou de <b>reconèixer</b> les lletres.</p>

<h3>1. Les 24 lletres</h3>
<table class="t">
  <tr><th>Lletra</th><th>Nom</th><th>Es llegeix (pronúncia escolar)</th></tr>
  <tr><td lang="grc">Α α</td><td>alfa</td><td>a</td></tr>
  <tr><td lang="grc">Β β</td><td>beta</td><td>b</td></tr>
  <tr><td lang="grc">Γ γ</td><td>gamma</td><td>g, sempre dura: <span lang="grc">γε</span> = «gue»</td></tr>
  <tr><td lang="grc">Δ δ</td><td>delta</td><td>d</td></tr>
  <tr><td lang="grc">Ε ε</td><td>èpsilon</td><td>e (breu)</td></tr>
  <tr><td lang="grc">Ζ ζ</td><td>zeta</td><td>dz</td></tr>
  <tr><td lang="grc">Η η</td><td>eta</td><td>e (llarga)</td></tr>
  <tr><td lang="grc">Θ θ</td><td>theta</td><td>th (com la t anglesa de <i>think</i>)</td></tr>
  <tr><td lang="grc">Ι ι</td><td>iota</td><td>i</td></tr>
  <tr><td lang="grc">Κ κ</td><td>kappa</td><td>k</td></tr>
  <tr><td lang="grc">Λ λ</td><td>lambda</td><td>l</td></tr>
  <tr><td lang="grc">Μ μ</td><td>my</td><td>m</td></tr>
  <tr><td lang="grc">Ν ν</td><td>ny</td><td>n</td></tr>
  <tr><td lang="grc">Ξ ξ</td><td>xi</td><td>ks</td></tr>
  <tr><td lang="grc">Ο ο</td><td>òmicron</td><td>o (breu)</td></tr>
  <tr><td lang="grc">Π π</td><td>pi</td><td>p</td></tr>
  <tr><td lang="grc">Ρ ρ</td><td>ro</td><td>r</td></tr>
  <tr><td lang="grc">Σ σ ς</td><td>sigma</td><td>s (<span lang="grc">ς</span> a final de paraula)</td></tr>
  <tr><td lang="grc">Τ τ</td><td>tau</td><td>t</td></tr>
  <tr><td lang="grc">Υ υ</td><td>ípsilon</td><td>u francesa (ü)</td></tr>
  <tr><td lang="grc">Φ φ</td><td>fi</td><td>f</td></tr>
  <tr><td lang="grc">Χ χ</td><td>khi</td><td>kh (una k amb aire; a classe, sovint com la j castellana)</td></tr>
  <tr><td lang="grc">Ψ ψ</td><td>psi</td><td>ps</td></tr>
  <tr><td lang="grc">Ω ω</td><td>omega</td><td>o (llarga)</td></tr>
</table>

<h3>2. Les lletres traïdores</h3>
<p>Les que costen no són les estranyes, sinó les que s'assemblen a una lletra nostra però sonen diferent:</p>
<ul class="notes">
  <li><span lang="grc">η</span> sembla una <i>n</i>, però és una <b>e</b>. I la majúscula, <span lang="grc">Η</span>, sembla una <i>H</i>.</li>
  <li><span lang="grc">ν</span> sembla una <i>v</i>, però és una <b>n</b>.</li>
  <li><span lang="grc">ρ</span> sembla una <i>p</i>, però és una <b>r</b>. La majúscula, <span lang="grc">Ρ</span>, sembla una <i>P</i>.</li>
  <li><span lang="grc">υ</span> sembla una <i>u</i> o una <i>v</i>, però és una <b>ü</b> (en català, sovint <i>i</i> o <i>y</i>).</li>
  <li><span lang="grc">χ</span> sembla una <i>x</i>, però és una <b>kh</b>.</li>
  <li><span lang="grc">ω</span> sembla una <i>w</i>, però és una <b>o</b>.</li>
</ul>
<p>Si en llegir una paraula et surt una cosa impossible, segurament hi ha una d'aquestes sis.</p>

<h3>3. Tres detalls que trobaràs als textos</h3>
<ul class="notes">
  <li><b>Esperits.</b> Damunt de la vocal inicial hi ha un signe petit. Si sembla una <i>c</i> petita (<span lang="grc">ἁ</span>, <b>esperit aspre</b>), se li posa una <b>h</b> al davant: <span lang="grc">ὁ</span> és «ho», <span lang="grc">Ὅμηρος</span> és Homer. Si sembla un apòstrof (<span lang="grc">ἀ</span>, <b>esperit suau</b>), no sona.</li>
  <li><b>γγ, γκ, γχ.</b> La <span lang="grc">γ</span> davant d'una altra gutural sona <b>n</b>: <span lang="grc">ἄγγελος</span> és «ànguelos», d'on ve <i>àngel</i>.</li>
  <li><b>ου.</b> Junts sonen <b>u</b>: <span lang="grc">οὐ</span>, «no», és «u».</li>
</ul>
<div class="mes" data-t="I la iota petita?">
<p>De vegades veuràs una <b>iota petita</b> a sota d'una vocal (<span lang="grc">ᾳ</span>, <span lang="grc">ῃ</span>, <span lang="grc">ῳ</span>). Es diu <b>iota subscrita</b>, no es pronuncia i sol indicar un datiu: <span lang="grc">τῷ ἱστῷ</span>, «al pal».</p>
</div>

<h3>4. Com sonava el grec?</h3>
<p>La veritat és que no ho sabem del tot. El grec antic es va parlar durant molts segles i en molts llocs, i la pronúncia va anar canviant. La reconstruïm a partir de pistes: com els romans transcrivien les paraules gregues, què deien els gramàtics antics, les faltes d'ortografia de les inscripcions o els sons dels animals que imitaven els poetes (les ovelles fan <span lang="grc">βῆ βῆ</span>).</p>
<p>A classe fem servir una pronúncia convencional, la <b>pronúncia erasmiana</b>, que va proposar l'humanista Erasme de Rotterdam l'any 1528: cada lletra sona d'una manera, tal com està escrita. És la que surt a la taula d'aquesta lliçó. El grec modern pronuncia diferent (per exemple, <span lang="grc">η</span>, <span lang="grc">ι</span>, <span lang="grc">υ</span>, <span lang="grc">ει</span> i <span lang="grc">οι</span> sonen totes «i»), i també hi ha qui llegeix el grec antic així.</p>
<p>Per traduir, la pronúncia no és el més important. El que compta és llegir sempre de la mateixa manera, perquè t'ajuda a reconèixer i recordar les paraules.</p>

<h3>5. I els accents?</h3>
<p>Gairebé totes les paraules gregues porten un accent: agut (<span lang="grc">ά</span>), greu (<span lang="grc">ὰ</span>) o circumflex (<span lang="grc">ᾶ</span>). En grec antic l'accent era <b>musical</b>: la síl·laba accentuada es deia més aguda, en un to més alt, no pas més forta com en català. Els signes els van inventar els gramàtics d'Alexandria, cap al 200 aC, per ajudar a llegir els textos antics.</p>
<p>Les normes d'accentuació del grec són complexes, però per començar n'hi ha prou amb unes nocions bàsiques: saber que hi són, llegir la síl·laba que porta l'accent una mica més marcada i saber que algunes paraules només es distingeixen per l'accent o per l'esperit (<span lang="grc">ἤ</span>, «o», i <span lang="grc">ἡ</span>, «la»). No cal que els escriguis, i al diccionari les paraules s'ordenen per les lletres, no pels accents.</p>


<h3>6. Prova-ho</h3>
<p>Llegeix aquestes paraules en veu alta i mira si les reconeixes:</p>
<table class="t">
  <tr><th>Grec</th><th>Es llegeix</th><th>En català</th></tr>
  <tr><td lang="grc">θέατρον</td><td>théatron</td><td>teatre</td></tr>
  <tr><td lang="grc">φιλοσοφία</td><td>philosophía</td><td>filosofia</td></tr>
  <tr><td lang="grc">χρόνος</td><td>khrónos</td><td>temps (cronologia)</td></tr>
  <tr><td lang="grc">ψυχή</td><td>psykhḗ</td><td>ànima (psicologia)</td></tr>
  <tr><td lang="grc">Ὀδυσσεύς</td><td>Odysseús</td><td>Odisseu</td></tr>
</table>
<p>Per què <span lang="grc">θ</span> passa a <i>t</i>, <span lang="grc">φ</span> a <i>f</i> i <span lang="grc">υ</span> a <i>i</i> en les paraules catalanes ho expliquem a <a href="#grec-transcripcio">Com passa el grec al català</a>.</p>
`
});
