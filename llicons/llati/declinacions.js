/* Lliçó: Les cinc declinacions (Llatí, Morfologia)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "llati-declinacions",
  llengua: "Llatí",
  apartat: "morfologia",
  titol: "Les cinc declinacions",
  ordre: 3,
  html: `
<p>Els noms llatins es reparteixen en cinc grups, les <b>declinacions</b>. Cada grup té les seves terminacions. No cal saber-les totes de memòria: el que cal és saber <b>de quina declinació és</b> cada nom, perquè així saps quina taula has de mirar.</p>

<h3>1. El genitiu t'ho diu</h3>
<p>Al diccionari, cada nom té dues formes: el nominatiu i el genitiu. És el <b>genitiu</b> el que diu la declinació:</p>
<table class="t">
  <tr><th>Genitiu en…</th><th>Declinació</th><th>Exemple</th><th>Gènere habitual</th></tr>
  <tr><td><b>-ae</b></td><td>1a</td><td><i>rosa, rosae</i>; <i>copia, -ae</i></td><td>femení</td></tr>
  <tr><td><b>-i</b></td><td>2a</td><td><i>dominus, -i</i>; <i>bellum, -i</i></td><td>masculí o neutre</td></tr>
  <tr><td><b>-is</b></td><td>3a</td><td><i>miles, militis</i>; <i>corpus, corporis</i></td><td>tots tres</td></tr>
  <tr><td><b>-us</b></td><td>4a</td><td><i>exercitus, -us</i>; <i>consensus, -us</i></td><td>masculí</td></tr>
  <tr><td><b>-ei</b></td><td>5a</td><td><i>res, rei</i>; <i>dies, diei</i></td><td>femení</td></tr>
</table>
<p>Fixa't que el nominatiu no t'ho diu: <i>dominus</i> (2a) i <i>exercitus</i> (4a) acaben igual. Per això cal mirar l'enunciat sencer.</p>

<h3>2. El genitiu també et dona l'arrel</h3>
<p>A la 3a declinació, el nominatiu sovint és molt diferent de la resta de formes: <i>miles</i> → <i>milit-is, milit-i, milit-em</i>. L'arrel bona és la del genitiu: <b>treu-li la terminació</b> i ja la tens. Per això, si al text trobes <i>militibus</i>, al diccionari no l'has de buscar per <i>milit-</i>, sinó per <i>miles</i>.</p>
<p>És el pas més difícil de buscar al diccionari, i l'expliquem a <a href="#llati-diccionari">Com es busca una paraula al diccionari</a>.</p>

<h3>3. Els neutres</h3>
<p>A totes les declinacions, els noms neutres tenen dues regles fixes:</p>
<ul class="notes">
  <li>El nominatiu i l'acusatiu són <b>iguals</b>. Decideix el verb si és subjecte o complement directe.</li>
  <li>El plural del nominatiu i l'acusatiu acaba en <b>-a</b>: <i>bella</i>, <i>corpora</i>, <i>castra</i>. No el confonguis amb un femení singular de la 1a.</li>
</ul>
<p>Totes les declinacions senceres, amb les terminacions traïdores en negreta, són a les <a href="#taules-llati" data-taula="llati:decl1">Taules de consulta</a>.</p>
<div class="mes" data-t="La 4a i la 5a, les petites">
<p>La 4a i la 5a declinació tenen pocs noms, però molt freqüents. A la 4a: <i>exercitus</i> (exèrcit), <i>equitatus</i> (cavalleria), <i>impetus</i> (atac), <i>senatus</i> (senat), <i>domus</i> (casa). A la 5a: <i>res</i> (cosa), <i>dies</i> (dia), <i>spes</i> (esperança), <i>fides</i> (confiança) i <i>res publica</i> (l'Estat).</p>
<p>A la 4a, <i>-us</i> pot ser nominatiu singular, genitiu singular o nominatiu i acusatiu plural: <i>equitatus</i> pot ser quatre coses. Mira el verb i les paraules que hi concorden.</p>
</div>
`
});
