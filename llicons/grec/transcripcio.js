/* Lliçó: Com passa el grec al català (Grec, Lèxic)
   Bloc 2 del marc curricular (Plurilingüisme): alfabets i transcripció. Els exemples són de la llista d'ètims (etims/grec.js).
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-transcripcio",
  llengua: "Grec",
  apartat: "lexic",
  titol: "Com passa el grec al català",
  ordre: 1,
  html: `
<p>Els cultismes d'origen grec no ens arriben directament: passen pel <b>llatí</b>, que els escrivia amb el seu alfabet. Per això, si saps unes poques equivalències, reconeixes l'ètim grec dins de la paraula catalana: <span lang="grc">ψυχή</span> → <i>psicologia</i>.</p>

<h3>1. Les lletres que canvien</h3>
<table class="t">
  <tr><th>Grec</th><th>Català</th><th>Exemple</th></tr>
  <tr><td lang="grc">θ</td><td>t</td><td><span lang="grc">θεός</span> → <i>teologia</i></td></tr>
  <tr><td lang="grc">φ</td><td>f</td><td><span lang="grc">φωνή</span> → <i>fonètica</i></td></tr>
  <tr><td lang="grc">χ</td><td>c; qu davant de e, i</td><td><span lang="grc">χρόνος</span> → <i>cronologia</i>; <span lang="grc">ψυχή</span> → <i>psiquiatria</i></td></tr>
  <tr><td lang="grc">κ</td><td>c</td><td><span lang="grc">κόσμος</span> → <i>cosmos</i>; <span lang="grc">κεφαλή</span> → <i>cefalàlgia</i></td></tr>
  <tr><td lang="grc">ψ</td><td>ps</td><td><span lang="grc">ψεῦδος</span> → <i>pseudònim</i></td></tr>
  <tr><td lang="grc">ξ</td><td>x</td><td><span lang="grc">ξένος</span> → <i>xenòfob</i></td></tr>
  <tr><td lang="grc">ζ</td><td>z</td><td><span lang="grc">ζῷον</span> → <i>zoologia</i></td></tr>
  <tr><td lang="grc">υ</td><td>i</td><td><span lang="grc">γυνή</span> → <i>ginecologia</i></td></tr>
  <tr><td lang="grc">η, ω</td><td>e, o</td><td><span lang="grc">ἡμέρα</span> → <i>hemeroteca</i>; <span lang="grc">φωνή</span> → <i>fonema</i></td></tr>
  <tr><td lang="grc">γγ, γκ</td><td>ng, nc</td><td><span lang="grc">εὐαγγέλιον</span> → <i>evangeli</i>; <span lang="grc">ἐγκέφαλος</span> → <i>encèfal</i></td></tr>
</table>
<div class="mes" data-t="Per què, i on enganya">
<p>El llatí escrivia <i>th</i>, <i>ph</i>, <i>ch</i>, <i>y</i> i <i>rh</i> per a les lletres gregues que no tenia: <span lang="grc">θέατρον</span> → <i>theatrum</i>, <span lang="grc">φιλοσοφία</span> → <i>philosophia</i>. El català n'ha simplificat la grafia: <i>teatre</i>, <i>filosofia</i>. Altres llengües, com l'anglès o el francès, encara la mantenen (<i>philosophy</i>, <i>théâtre</i>).</p>
<p>La <i>c</i> de <span lang="grc">κ</span> davant de <i>e</i>, <i>i</i> es llegeix /s/ en català (<i>cefalàlgia</i>), però en grec sempre era /k/. La <span lang="grc">χ</span>, en canvi, es fa <i>qu</i> davant de <i>e</i>, <i>i</i> per mantenir el so /k/: <i>psique</i>, <i>quiromància</i>.</p>
</div>

<h3>2. Els diftongs i els esperits</h3>
<table class="t">
  <tr><th>Grec</th><th>Català</th><th>Exemple</th></tr>
  <tr><td lang="grc">αι</td><td>e</td><td><span lang="grc">αἷμα</span> → <i>hemorràgia</i>; <span lang="grc">παλαιός</span> → <i>paleolític</i></td></tr>
  <tr><td lang="grc">οι</td><td>e</td><td><span lang="grc">οἶκος</span> → <i>ecologia</i>; <span lang="grc">ὅμοιος</span> → <i>homeopatia</i></td></tr>
  <tr><td lang="grc">ει</td><td>i</td><td><span lang="grc">εἰκών</span> → <i>iconografia</i></td></tr>
  <tr><td lang="grc">ου</td><td>u</td><td><span lang="grc">Μοῦσα</span> → <i>música</i></td></tr>
  <tr><td lang="grc">αυ, ευ</td><td>au, eu</td><td><span lang="grc">αὐτός</span> → <i>autonomia</i>; <span lang="grc">νεῦρον</span> → <i>neurona</i></td></tr>
  <tr><td>esperit aspre (<span lang="grc">ἁ, ὑ…</span>)</td><td>h</td><td><span lang="grc">ἵππος</span> → <i>hipòdrom</i>; <span lang="grc">ὕδωρ</span> → <i>hidrogen</i></td></tr>
  <tr><td>esperit suau (<span lang="grc">ἀ, ὀ…</span>)</td><td>res</td><td><span lang="grc">ἄνθρωπος</span> → <i>antropologia</i></td></tr>
  <tr><td lang="grc">ῥ, ρρ</td><td>r, rr</td><td><span lang="grc">ῥίς</span> → <i>rinitis</i>; <span lang="grc">αἱμορραγία</span> → <i>hemorràgia</i></td></tr>
</table>
<div class="mes" data-t="Compte amb la h">
<p>La <i>h</i> d'<i>hipòdrom</i> o <i>hidrogen</i> no ve de cap lletra: és l'esperit aspre, el signe ‘ que marca una aspiració a l'inici de la paraula. Per això <i>hipòdrom</i> (de <span lang="grc">ἵππος</span>) porta <i>h</i> i <i>antropologia</i> (de <span lang="grc">ἄνθρωπος</span>, amb esperit suau) no en porta.</p>
<p>El mateix passa a dins dels compostos: <span lang="grc">ἀ-</span> + <span lang="grc">ὕδωρ</span> → <i>anhidre</i>.</p>
</div>

<h3>3. Les terminacions</h3>
<table class="t">
  <tr><th>Grec</th><th>Català</th><th>Exemple</th></tr>
  <tr><td lang="grc">-ία</td><td>-ia</td><td><span lang="grc">φιλοσοφία</span> → <i>filosofia</i></td></tr>
  <tr><td lang="grc">-ικός</td><td>-ic</td><td><span lang="grc">κυβερνητικός</span> → <i>cibernètic</i></td></tr>
  <tr><td lang="grc">-σις</td><td>-si</td><td><span lang="grc">μεταμόρφωσις</span> → <i>metamorfosi</i></td></tr>
  <tr><td lang="grc">-μα</td><td>-ma</td><td><span lang="grc">τραῦμα</span> → <i>trauma</i></td></tr>
  <tr><td lang="grc">-της</td><td>-ta</td><td><span lang="grc">ἀθλητής</span> → <i>atleta</i></td></tr>
</table>
<p>Ho tens aplicat a tota la llista d'<a href="#etims-grec">ètims grecs</a>.</p>
`
});
