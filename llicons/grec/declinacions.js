/* Lliçó: Les tres declinacions (Grec, Morfologia)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-declinacions",
  llengua: "Grec",
  apartat: "morfologia",
  titol: "Les tres declinacions",
  ordre: 3,
  html: `
<p>Els noms grecs es reparteixen en tres declinacions. Com en llatí, no cal saber-les de memòria: el que cal és saber de quina és cada nom, per saber quina taula mirar. I en grec tens una ajuda extra: l'article, que sempre és el mateix i et diu el cas encara que el nom t'enganyi.</p>

<h3>1. El genitiu t'ho diu</h3>
<table class="t">
  <tr><th>Genitiu en…</th><th>Declinació</th><th>Exemple</th></tr>
  <tr><td lang="grc">-ας, -ης</td><td>1a</td><td><span lang="grc">χώρα, -ας ἡ</span>; <span lang="grc">τιμή, -ῆς ἡ</span>; <span lang="grc">πολίτης, -ου ὁ</span></td></tr>
  <tr><td lang="grc">-ου</td><td>2a</td><td><span lang="grc">λόγος, -ου ὁ</span>; <span lang="grc">δῶρον, -ου τό</span></td></tr>
  <tr><td lang="grc">-ος, -ως</td><td>3a</td><td><span lang="grc">φύλαξ, -ακος ὁ</span>; <span lang="grc">πόλις, -εως ἡ</span></td></tr>
</table>
<p>L'enunciat del diccionari també porta l'article (<span lang="grc">ὁ, ἡ, τό</span>), que et diu el gènere. Els masculins de la 1a en <span lang="grc">-ης</span> (com <span lang="grc">πολίτης</span>) fan el genitiu en <span lang="grc">-ου</span>, com la 2a: l'article ho aclareix.</p>

<h3>2. La 3a, la que enganya</h3>
<p>A la 3a declinació, el nominatiu no s'assembla a la resta de formes: <span lang="grc">φύλαξ</span> → <span lang="grc">φύλακ-ος, φύλακ-ι, φύλακ-α</span>. L'arrel bona és la del genitiu. I les terminacions s'assemblen a les de les altres declinacions, però volen dir altres coses:</p>
<ul class="notes">
  <li><span lang="grc">-ος</span> és <b>genitiu</b>, no un nominatiu de la 2a: <span lang="grc">σώματος</span>, «del cos».</li>
  <li><span lang="grc">-α</span> és acusatiu singular o neutre plural, no un nominatiu de la 1a.</li>
  <li><span lang="grc">-σι(ν)</span> és datiu plural, no un verb.</li>
</ul>
<p>Per això, a la 3a, l'article val or: <span lang="grc">τοῦ σώματος</span> no deixa dubtes.</p>

<h3>3. Els neutres</h3>
<p>Com en llatí, els neutres tenen el nominatiu i l'acusatiu iguals, i en plural acaben en <span lang="grc">-α</span>: <span lang="grc">τὰ δῶρα</span>, <span lang="grc">τὰ σώματα</span>. I recorda la regla grega: el neutre plural porta el verb en singular (<a href="#grec-verb">El verb: persona i nombre</a>).</p>
<p>Totes les declinacions senceres són a les <a href="#taules-grec" data-taula="grec:decl1">Taules de consulta</a>.</p>
`
});
