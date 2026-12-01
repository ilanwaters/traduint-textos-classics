/* Lliçó: Veu mitjana i passiva (Grec, Morfologia)
   Format: vegeu README.md */
registraLlico({
  id: "grec-mitjana",
  llengua: "Grec",
  apartat: "morfologia",
  titol: "Veu mitjana i passiva",
  ordre: 2,
  html: `
<p>En català, un verb pot estar en <b>veu activa</b> («rento») o en <b>veu passiva</b> («sóc rentat»). El grec en té una tercera: la <b>veu mitjana</b>, que diu que el subjecte fa l'acció sobre ell mateix o per a ell mateix («em rento»).</p>

<h3>Les tres veus</h3>
<table class="t">
  <tr><th>Veu</th><th>Grec</th><th>Català</th><th>Qui fa l'acció i qui la rep</th></tr>
  <tr><td>Activa</td><td><i>λούω</i></td><td>«rento»</td><td>El subjecte fa l'acció sobre un altre.</td></tr>
  <tr><td>Passiva</td><td><i>λούομαι</i></td><td>«sóc rentat»</td><td>El subjecte rep l'acció; la fa un altre.</td></tr>
  <tr><td>Mitjana</td><td><i>λούομαι</i></td><td>«em rento»</td><td>El subjecte fa l'acció i en rep l'efecte.</td></tr>
</table>

<h3>Per què «mitjà-passiu»</h3>
<p>Fixa't que la passiva i la mitjana s'escriuen igual: <i>λούομαι</i>. Al <b>present</b> i a l'<b>imperfet</b>, mitjana i passiva tenen exactament les mateixes formes. Per això a les graelles diem «mitjà-passiu»: la forma no t'ho diu, i és el <b>context</b> el que decideix si és «sóc rentat» o «em rento».</p>
<p>A l'aorist i al futur, en canvi, la passiva té formes pròpies, amb <i>-θη-</i> o <i>-η-</i> (<i>ἐλύθη</i>, «va ser deslligat»), i ja no es confonen amb la mitjana. Aquestes formes les anomenem <b>aorist passiu</b>.</p>
<p>Compte: alguns aorists passius tenen sentit mitjà. Al text d'Isop, <i>ἀπαλλαγῇς</i> té forma d'aorist passiu, però vol dir «te'n vas», no «ets allunyat».</p>

<h3>Per a què serveix la mitjana</h3>
<ul class="notes">
  <li><b>Reflexiu directe</b>: el subjecte fa l'acció sobre ell mateix. <i>λούομαι</i>, «em rento».</li>
  <li><b>Indirecte o d'interès</b>: el subjecte fa l'acció per a ell mateix, en profit propi. <i>λούομαι τὰς χεῖρας</i>, «em rento les mans». És com quan en català diem «em compro un llibre»: el llibre és per a mi.</li>
  <li><b>Recíproc</b>: dos o més subjectes fan l'acció l'un sobre l'altre. «Es barallen».</li>
</ul>

<h3>Els verbs deponents</h3>
<p>Alguns verbs <b>només tenen formes mitjanes</b>, però es tradueixen en <b>actiu</b>. S'anomenen <b>deponents</b>. Per exemple, <i>γίγνομαι</i> vol dir «esdevenir», no «sóc esdevingut».</p>
<p>Els reconeixes al vocabulari perquè el verb <b>acaba en -ομαι</b>: <i>γίγνομαι</i>, <i>ἀποκρίνομαι</i> («respondre»), <i>ἔρχομαι</i> («anar»).</p>

<h3>El reflexiu «fort»: amb pronom</h3>
<p>Quan el grec vol remarcar que algú fa una cosa sobre si mateix o per a si mateix, fa servir un <b>pronom reflexiu</b>: <i>ἑαυτόν</i>, «a si mateix»; <i>ἑαυτοῦ</i>, «de si mateix». Al text de Clearc, <i>τῇ ἑαυτοῦ στρατιᾷ</i> vol dir «al seu propi exèrcit», literalment «a l'exèrcit de si mateix».</p>

<div class="task"><b>Truc</b>Si el vocabulari et dona el verb en <b>-ομαι</b>, és deponent: tradueix en <b>actiu</b>. Si te'l dona en <b>-ω</b> i al text hi trobes una forma mitjà-passiva, prova primer la <b>passiva</b>.</div>

<h3>Com ho trobaràs a les graelles</h3>
<p>Quan cliques un verb a la graella, s'obre una finestra. Si el verb té una veu que cal tenir en compte, hi veuràs una caixeta amb una d'aquestes etiquetes:</p>
<table class="t">
  <tr><th>Etiqueta</th><th>Què vol dir</th><th>Com el tradueixes</th></tr>
  <tr><td><b>Verb deponent</b></td><td>Al vocabulari acaba en <i>-ομαι</i>: només té formes mitjanes.</td><td>En actiu: <i>ἐγίγνετο</i>, «esdevenia».</td></tr>
  <tr><td><b>Veu passiva</b></td><td>Forma mitjà-passiva (present o imperfet) d'un verb en <i>-ω</i>, amb sentit passiu.</td><td>En passiva: <i>ἐνομίζετο</i>, «era considerat».</td></tr>
  <tr><td><b>Aorist passiu</b></td><td>Forma pròpia de la passiva a l'aorist, amb <i>-θη-</i> o <i>-η-</i>.</td><td>En passiva: «va ser…», «havent estat…».</td></tr>
  <tr><td><b>Veu mitjana</b></td><td>El subjecte fa l'acció sobre ell mateix o per a ell mateix.</td><td>Amb un pronom: «es…», «per a ell».</td></tr>
</table>
<p>De vegades, a sota, hi ha una nota que comença per <b>Compte</b>: avisa d'un cas que no segueix la norma.</p>

<h3>Exemples dels nostres textos</h3>
<ul class="notes">
  <li><i>ἐγίγνετο</i>, de <i>γίγνομαι</i> (<b>deponent</b>): «es feia, era». <a href="#clearc">Retrat del general Clearc</a>, frase 2a.</li>
  <li><i>ἐνομίζετο</i>, de <i>νομίζω</i> (<b>passiva</b>): el vocabulari dona <i>-ω</i>, i per tant la forma mitjà-passiva és passiva: «era considerat». <a href="#clearc">Retrat del general Clearc</a>, frase 3a.</li>
  <li><i>ἀπεκρίναντο</i>, de <i>ἀποκρίνομαι</i> (<b>deponent</b>): «van respondre». <a href="#isop-gat">El gat i les gallines</a>, frase 2a.</li>
</ul>
<p>A les graelles, en clicar aquests verbs, també t'ho recorda una nota.</p>
`
});
