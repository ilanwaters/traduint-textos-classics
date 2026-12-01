/* Lliçó: Com es busca una paraula al diccionari (Llatí, Introducció)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior.
   practica: formes reals dels textos de la web (vegeu README.md, «Pràctica»). */
registraLlico({
  id: "llati-diccionari",
  llengua: "Llatí",
  apartat: "intro",
  titol: "Com es busca una paraula al diccionari",
  ordre: 4,
  html: `
<p>A la PAU tradueixes amb diccionari. Però al diccionari no hi trobaràs <i>misit</i> ni <i>uulneribus</i>: de cada paraula només n'hi ha una forma, l'<b>enunciat</b>. Abans de buscar, has de saber quina forma busques.</p>

<h3>1. L'enunciat</h3>
<table class="t">
  <tr><th>Paraula</th><th>Enunciat</th><th>Què et diu</th></tr>
  <tr><td>Nom</td><td><i>rosa, <span class="nw">-ae</span></i> f.</td><td>Nominatiu, genitiu i gènere</td></tr>
  <tr><td>Adjectiu</td><td><i>bonus, <span class="nw">-a</span>, <span class="nw">-um</span></i><br><i>omnis, <span class="nw">-e</span></i></td><td>Masculí, femení i neutre</td></tr>
  <tr><td>Verb</td><td><i>capio, <span class="nw">-is</span>, <span class="nw">-ere</span>, cepi, captum</i></td><td>Els temes: present, infinitiu, perfet i supí</td></tr>
  <tr class="dep"><td><b>Verb deponent</b></td><td><i>sequor, <span class="nw">-eris</span>, sequi, secutus sum</i><br><i>hortor, <span class="nw">-aris</span>, <span class="nw">-ari</span>, hortatus sum</i></td><td>Forma passiva, sentit actiu. L'enunciat és passiu: present en <i><span class="nw">-or</span></i>, infinitiu passiu (<i><span class="nw">-ari</span>, <span class="nw">-eri</span>, <span class="nw">-i</span>, <span class="nw">-iri</span></i>) i perfet amb participi + <i>sum</i>. No té supí a part.<span class="tdl"><a class="tl" href="#llati-passiva">La passiva i els deponents</a></span></td></tr>
</table>
<div class="mes" data-t="Més sobre l'enunciat">
<p><b>El genitiu diu la declinació</b>: <i>-ae</i>, 1a; <i>-i</i>, 2a; <i>-is</i>, 3a; <i>-us</i>, 4a; <i>-ei</i>, 5a. A la 3a, a més, et dona l'arrel: <i>miles, -itis</i> → <i>milit-</i>.</p>
<p><b>El gènere</b> (m., f., n.) serveix per fer concordar els adjectius. Al lèxic d'aquesta web surt, quan cal, al principi del significat: <i>dies, -ei</i>, «m. dia».</p>
<p><b>Els adjectius</b> s'enuncien pel masculí: si al text trobes <i>bonam</i>, busques <i>bonus</i>. Els de la 3a en donen dues formes (<i>omnis, -e</i>) o el genitiu (<i>ingens, -ntis</i>).</p>
<p><b>Els verbs</b> tenen cinc formes: <i>capio</i> (1a sg. del present), <i>capis</i> (2a sg.), <i>capere</i> (infinitiu, que diu la conjugació), <i>cepi</i> (1a sg. del perfet: tema <i>cep-</i>) i <i>captum</i> (supí: d'aquí surt el participi <i>captus</i>). Les formes del text surten d'un d'aquests temes.</p>
</div>

<h3>2. Del text al diccionari</h3>
<ul class="notes">
  <li><b>Treu la terminació</b> i mira què queda: <i>militibus</i> → <i>milit-</i>.</li>
  <li><b>Reconstrueix el nominatiu</b> (noms i adjectius) o la <b>1a persona del present</b> (verbs): <i>milit-</i> → <i>miles</i>.</li>
  <li><b>Si és un perfet o un supí</b>, busca el present: <i>cepit</i> → <i>capio</i>; <i>captus</i> → <i>capio</i>.</li>
</ul>
<div class="mes" data-t="Com es reconstrueix">
<p><b>Noms de la 3a.</b> El nominatiu no sempre es pot endevinar, però hi ha models: <i>civitat-</i> → <i>civitas</i>; <i>milit-</i> → <i>miles</i>; <i>gener-</i> (neutre) → <i>genus</i>; <i>homin-</i> → <i>homo</i>; <i>nomin-</i> → <i>nomen</i>. Si no la trobes a la primera, prova'n un altre.</p>
<p><b>Verbs.</b> Treu la desinència i la marca de temps (les tens a les <a href="#taules-llati">Taules</a>): <i>pugna-ba-nt</i> → <i>pugno</i>. Si queda un tema de perfet (amb <i>-v-</i>, <i>-u-</i>, <i>-s-</i> o una vocal canviada), molts diccionaris tenen una entrada que remet al present: <i>cepi</i>, v. <i>capio</i>. Fes el mateix amb els participis: <i>nuntiata</i> → <i>nuntio</i>.</p>
</div>

<h3>3. Paranys</h3>
<ul class="notes">
  <li><b>Irregulars</b>: <i>sum, eo, fero, volo</i>. <i>fuit</i> → <i>sum</i>; <i>tulit</i> → <i>fero</i>.</li>
  <li><b>Compostos amb prefix</b>: <i>con-, ex-, in-, re-, trans-</i>… <i>transierant</i> → <i>transeo</i>.</li>
  <li><b>Deponents</b>: forma passiva, sentit actiu. <i>secutae sunt</i> → <i>sequor</i>. Vegeu <a class="tl" href="#llati-passiva">La passiva i els deponents</a>.</li>
  <li><b>Canvi de vocal</b> als compostos: <i>facio</i> → <i>efficio</i>; <i>iacio</i> → <i>conicio</i>.</li>
</ul>
<div class="mes" data-t="Més sobre els paranys">
<p><b>Irregulars.</b> Canvien de tema i cal saber-ne l'enunciat: <i>sum, es, esse, fui</i>; <i>eo, is, ire, ii, itum</i> (anar); <i>fero, fers, ferre, tuli, latum</i> (portar); <i>volo, vis, velle, volui</i> (voler). Els seus compostos fan igual: <i>rettulit</i> → <i>refero</i>; <i>transierant</i> → <i>transeo</i>.</p>
<p><b>Prefixos.</b> Sovint s'assimilen a la consonant següent: <i>con-</i> → <i>col-, com-</i> (<i>colligo</i>); <i>in-</i> → <i>im-</i> (<i>impono</i>); <i>ad-</i> → <i>ac-</i> (<i>accipio</i>); <i>ex-</i> → <i>ef-</i> (<i>efficio</i>). Busca el compost: té un significat propi, que no sempre és la suma de les parts.</p>
<p><b>Deponents.</b> L'enunciat ja és passiu: <i>sequor, -eris, -i, secutus sum</i>; <i>hortor, -aris, -ari, hortatus sum</i>. Si busques «sequo», no el trobaràs. Més a <a class="tl" href="#llati-passiva">La passiva i els deponents</a>.</p>
<p><b>Canvi de vocal.</b> Dins d'un compost, la <i>a</i> o la <i>e</i> del verb simple sovint passa a <i>i</i>: <i>facio</i> → <i>efficio</i>; <i>capio</i> → <i>accipio, recipio</i>; <i>iacio</i> → <i>conicio</i>. Per tant, <i>effecit</i> es busca a <i>efficio</i>, no a <i>facio</i>.</p>
</div>

<h3>4. Triar el significat</h3>
<p>Una paraula pot tenir deu significats. No et quedis amb el primer.</p>
<ul class="notes">
  <li><b>Llegeix tota l'entrada.</b></li>
  <li><b>Mira les construccions</b>: amb quin cas o preposició va el verb.</li>
  <li><b>Decideix pel context</b>: què té sentit en aquesta frase?</li>
</ul>
<div class="mes" data-t="Exemples i criteri">
<p><b>Construccions.</b> El diccionari t'avisa amb què es construeix el verb, i el sentit canvia: <i>consulo</i> + acusatiu, «consultar»; + datiu, «vetllar per». <i>peto</i> + acusatiu, «atacar» o «dirigir-se a»; <i>aliquid ab aliquo</i>, «demanar alguna cosa a algú».</p>
<p><b>Expressions.</b> Al final de l'entrada hi ha els usos especials. A <i>Les virtuts de l'emperador Tit</i>, <i>causas egit</i>: <i>ago</i> vol dir «portar, fer», però <i>causas agere</i> és «pledejar».</p>
<p><b>El nostre criteri.</b> A la graella posem una sola traducció: la més literal que funcioni en català i que puguis justificar. Les altres opcions van a les observacions, amb «També: …». Fes el mateix al teu full: tria'n una i apunta les alternatives.</p>
</div>

<h3>5. Les abreviatures</h3>
<p>Cada diccionari en té la llista al principi. Aquestes són les més freqüents:</p>
<table class="t">
  <tr><th>Abreviatura</th><th>Vol dir</th></tr>
  <tr><td>m., f., n.</td><td>masculí, femení, neutre</td></tr>
  <tr><td>sg., pl.</td><td>singular, plural</td></tr>
  <tr><td>adj.</td><td>adjectiu</td></tr>
  <tr><td>adv.</td><td>adverbi</td></tr>
  <tr><td>prep.</td><td>preposició</td></tr>
  <tr><td>conj.</td><td>conjunció</td></tr>
  <tr><td>pron.</td><td>pronom</td></tr>
  <tr><td>tr., intr.</td><td>transitiu, intransitiu</td></tr>
  <tr><td>dep.</td><td>deponent</td></tr>
  <tr><td>impers.</td><td>impersonal</td></tr>
  <tr><td>perf., sup.</td><td>perfet, supí</td></tr>
  <tr><td>+ ac., + abl.</td><td>es construeix amb acusatiu, ablatiu…</td></tr>
  <tr><td>fig.</td><td>sentit figurat</td></tr>
  <tr><td>v.</td><td>vegeu (remet a una altra entrada)</td></tr>
</table>
`,
  practica: [
    {forma: "tempestates", text: "cesar", lema: "tempestas", enunciat: "tempestas, -atis f.",
     per: `<p><i>-es</i>: nominatiu o acusatiu plural de la 3a. La traiem i queda l'arrel <i>tempestat-</i>. Les arrels en <i>-tat-</i> fan el nominatiu en <i>-tas</i>, com <i>civitas</i> o <i>paucitas</i>.</p>`},
    {forma: "uulneribus", text: "cesar-cavalleria", lema: "vulnus", enunciat: "vulnus, -eris n.",
     per: `<p><i>-ibus</i>: datiu o ablatiu plural de la 3a. Queda <i>uulner-</i>. Els neutres en <i>-eris</i> fan el nominatiu en <i>-us</i>, com <i>genus, -eris</i>.</p><p>Aquest text escriu <i>u</i> on altres posen <i>v</i>: al diccionari, busca-la a la <i>v</i>.</p>`},
    {forma: "dies", text: "cesar", lema: "dies", enunciat: "dies, -ei m.",
     per: `<p>Ja és la forma de l'enunciat, però al text és acusatiu plural (<i>continuos complures dies</i>): a la 5a, el nominatiu singular i el nominatiu i l'acusatiu plural són iguals. Compte, doncs: que una forma coincideixi amb l'enunciat no vol dir que sigui nominatiu.</p>`},
    {forma: "omnem", text: "cesar-cavalleria", lema: "omnis", enunciat: "omnis, -e",
     per: `<p><i>-em</i>: acusatiu singular de la 3a. Queda <i>omn-</i>. Els adjectius s'enuncien pel nominatiu masculí: <i>omnis</i>, que té una altra forma per al neutre, <i>omne</i>.</p>`},
    {forma: "misit", text: "cesar-cavalleria", lema: "mitto", enunciat: "mitto, -is, -ere, misi, missum",
     per: `<p><i>-it</i> darrere d'un tema de perfet: <i>mis-</i> és el perfet (<i>misi</i>), que no s'assembla gaire al present. No trobaràs «miso»: molts diccionaris tenen una entrada <i>misi</i> que remet a <i>mitto</i>, i si no, cal saber-se l'enunciat.</p>`},
    {forma: "egit", text: "tit", lema: "ago", enunciat: "ago, -is, -ere, egi, actum",
     per: `<p><i>egi</i> és el perfet d'<i>ago</i>: la <i>a</i> del present s'ha convertit en <i>e</i> llarga. Llegeix tota l'entrada: amb <i>causas</i>, <i>agere</i> vol dir «pledejar».</p>`},
    {forma: "coniecit", text: "dedal", lema: "conicio", enunciat: "conicio, -is, -ere, -ieci, -iectum",
     per: `<p>És un compost: <i>con-</i> + <i>iacio</i> (llançar). Dins del compost, la <i>a</i> de <i>iacio</i> passa a <i>i</i> (<i>conicio</i>) i el perfet <i>ieci</i> queda <i>-ieci</i>. Per tant, <i>coniec-it</i> es busca a <i>conicio</i>.</p>`},
    {forma: "rettulit", text: "fabi-tarent", lema: "refero", enunciat: "refero, -fers, -ferre, rettuli, relatum",
     per: `<p><i>rettuli</i> és el perfet irregular de <i>refero</i> (<i>re-</i> + <i>fero</i>). <i>fero</i> canvia de tema al perfet i al supí: <i>fero, tuli, latum</i>. Per això cal saber-se'n l'enunciat.</p>`},
    {forma: "transierant", text: "fabi-tarent", lema: "transeo", enunciat: "transeo, -is, -ire, -ii, -itum",
     per: `<p><i>-era-nt</i>: plusquamperfet, 3a pl. Queda el tema de perfet <i>transi-</i>. És un compost d'<i>eo, ire</i> (anar): <i>trans-</i> + <i>eo</i>, «passar a l'altra banda».</p>`},
    {forma: "secutae sunt", text: "cesar", lema: "sequor", enunciat: "sequor, -eris, -i, secutus sum",
     per: `<p>Participi + <i>sunt</i>: té forma de perfet passiu. El participi <i>secutus</i> ve de <i>sequor</i>, un verb deponent: forma passiva i sentit actiu, «van seguir». L'enunciat ja és passiu: no busquis «sequo».</p>`}
  ]
});
