/* Lliçó: Com es busca una paraula al diccionari (Grec, Introducció)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior.
   practica: formes reals dels textos de la web (vegeu README.md, «Pràctica»). */
registraLlico({
  id: "grec-diccionari",
  llengua: "Grec",
  apartat: "intro",
  titol: "Com es busca una paraula al diccionari",
  ordre: 2,
  html: `
<p>A la PAU tradueixes amb diccionari. Però al diccionari no hi trobaràs <i>ἀπέθανε</i> ni <i>νυκτός</i>: de cada paraula només n'hi ha una forma, l'<b>enunciat</b>. Abans de buscar, has de saber quina forma busques, i on és en l'ordre de l'alfabet grec.</p>

<h3>1. L'ordre alfabètic</h3>
<p class="la" style="font-size:22px">α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω</p>
<p>Els <b>esperits</b>, els <b>accents</b> i la iota subscrita <b>no compten</b>: <i>ἥλιος</i> s'ordena com <i>ηλιος</i>, a la <i>η</i>.</p>
<div class="mes" data-t="Més sobre l'ordre">
<p>Compte amb les lletres que no són on les esperaries pel nostre alfabet: la <i>θ</i> va després de la <i>η</i>, la <i>ξ</i> després de la <i>ν</i>, la <i>ψ</i> després de la <i>χ</i>, i la <i>ω</i> és l'última.</p>
<p>L'esperit aspre es transcriu amb <i>h</i> (<i>ἥλιος</i>, «hèlios»), però al diccionari no hi ha cap lletra <i>h</i>: busca per la vocal. La <i>ς</i> final és la mateixa lletra que la <i>σ</i>.</p>
</div>

<h3>2. L'enunciat</h3>
<table class="t">
  <tr><th>Paraula</th><th>Enunciat</th><th>Què et diu</th></tr>
  <tr><td>Nom</td><td><i>λόγος, -ου ὁ</i></td><td>Nominatiu, genitiu i article (el gènere)</td></tr>
  <tr><td>Adjectiu</td><td><i>δεινός, -ή, -όν</i><br><i>φρόνιμος, -ον</i></td><td>Masculí, femení i neutre</td></tr>
  <tr><td>Verb</td><td><i>λύω</i></td><td>1a persona del singular del present</td></tr>
</table>
<div class="mes" data-t="Més sobre l'enunciat">
<p><b>El genitiu diu la declinació</b>: <i>-ας</i> o <i>-ης</i>, 1a; <i>-ου</i>, 2a (i els masculins de la 1a en <i>-ης</i>, com <i>στρατιώτης, -ου ὁ</i>); <i>-ος</i>, 3a. A la 3a, a més, et dona l'arrel: <i>νύξ, νυκτός</i> → <i>νυκτ-</i>.</p>
<p><b>L'article</b> diu el gènere: <i>ὁ</i>, masculí; <i>ἡ</i>, femení; <i>τό</i>, neutre. <i>ὁδός, -οῦ ἡ</i> és de la 2a, però femení.</p>
<p><b>Els adjectius</b> s'enuncien pel masculí. Si només en donen dues formes (<i>φρόνιμος, -ον</i>), el femení és igual que el masculí.</p>
<p><b>Els verbs</b> s'enuncien per la 1a persona del present: <i>λύω</i>. Si acaben en <i>-ομαι</i> (<i>γίγνομαι</i>), són deponents. Molts diccionaris hi afegeixen el futur, l'aorist i el perfet: són els temes que cal saber quan el verb és irregular.</p>
</div>

<h3>3. Del text al diccionari</h3>
<ul class="notes">
  <li><b>Treu la terminació</b> i reconstrueix el nominatiu o el present: <i>στρατιώτας</i> → <i>στρατιώτης</i>.</li>
  <li><b>Treu l'augment</b>: <i>ἔλυσε</i> → <i>λύω</i>; <i>ἠρώτησεν</i> → <i>ἐρωτάω</i>.</li>
  <li><b>Als compostos, l'augment va darrere del preverbi</b>: <i>ἀπέθανε</i> → <i>ἀπο-θνῄσκω</i>.</li>
</ul>
<div class="mes" data-t="Més sobre l'augment">
<p><b>L'augment</b> només surt a l'indicatiu dels temps passats (imperfet, aorist i plusquamperfet). Pot ser una <i>ἐ-</i> davant de consonant (<i>ἔ-λυσε</i>) o l'allargament de la vocal inicial: <i>α, ε</i> → <i>η</i>; <i>ο</i> → <i>ω</i>; <i>αι</i> → <i>ῃ</i>; <i>οι</i> → <i>ῳ</i>. Per això <i>ἠρώτ-</i> es busca a <i>ἐρωτ-</i>.</p>
<p>Els participis i els infinitius <b>no porten augment</b>: <i>ἀκούσας</i> es busca a <i>ἀκούω</i> sense treure res del principi.</p>
<p><b>Compostos.</b> El preverbi perd la vocal final davant de l'augment: <i>ἀπο-</i> → <i>ἀπ-έ-</i>; <i>παρα-</i> → <i>παρ-ε-</i>; <i>κατα-</i> → <i>κατ-έ-</i>. <i>ἐν-</i> i <i>συν-</i> recuperen la <i>ν</i>: <i>ἐν-ε-τείλατο</i> → <i>ἐντέλλομαι</i>. Treu l'augment i torna a posar el preverbi sencer.</p>
</div>

<h3>4. Paranys</h3>
<ul class="notes">
  <li><b>Verbs contractes</b>: el diccionari els dona sense contreure. <i>νοσοῦσι</i> → <i>νοσέω</i>; <i>τιμῶ</i> → <i>τιμάω</i>.</li>
  <li><b>Aorists i futurs irregulars</b>: cal buscar-los a la taula de verbs irregulars del diccionari. <i>ἔπεσον</i> → <i>πίπτω</i>; <i>ἕξω</i> → <i>ἔχω</i>.</li>
  <li><b>Deponents</b>: s'enuncien en <i>-ομαι</i>. <i>παρεγένετο</i> → <i>παραγίγνομαι</i>.</li>
</ul>
<div class="mes" data-t="Més sobre els paranys">
<p><b>Contractes.</b> Hi ha tres tipus: <i>τιμάω</i>, <i>ποιέω</i>, <i>δηλόω</i>. Una forma en <i>-οῦ-</i> pot venir d'un verb en <i>-έω</i> o en <i>-όω</i>: prova primer <i>-έω</i>, que és el més freqüent. Davant de <i>σ</i>, la vocal s'allarga: <i>ἐρωτή-σω</i>, <i>ποιή-σω</i>, <i>δηλώ-σω</i>. Per això <i>ἠρώτη-σεν</i> ve de <i>ἐρωτάω</i>.</p>
<p><b>Irregulars freqüents.</b> Aorists: <i>ἦλθον</i> (<i>ἔρχομαι</i>), <i>εἶπον</i> (<i>λέγω</i>), <i>εἶδον</i> (<i>ὁράω</i>), <i>ἔλαβον</i> (<i>λαμβάνω</i>), <i>ἔσχον</i> (<i>ἔχω</i>), <i>ἤνεγκα</i> (<i>φέρω</i>), <i>ἐγενόμην</i> (<i>γίγνομαι</i>), <i>ἀπέθανον</i> (<i>ἀποθνῄσκω</i>). Futurs: <i>ἕξω</i> (<i>ἔχω</i>), <i>οἴσω</i> (<i>φέρω</i>), <i>ἐρῶ</i> (<i>λέγω</i>), <i>ὄψομαι</i> (<i>ὁράω</i>).</p>
<p><b>Altres.</b> <i>εἰμί</i> (ser) i <i>φημί</i> (dir) són irregulars: <i>ἦν</i>, <i>ἔφη</i>. <i>οἶδα</i> (sé) és un perfet amb sentit de present: <i>ἴσασι</i>, «saben», es busca a <i>οἶδα</i>.</p>
</div>

<h3>5. Triar el significat</h3>
<p>Una paraula pot tenir deu significats. No et quedis amb el primer.</p>
<ul class="notes">
  <li><b>Llegeix tota l'entrada.</b></li>
  <li><b>Mira les construccions</b>: amb quin cas o preposició va el verb.</li>
  <li><b>Decideix pel context</b>: què té sentit en aquesta frase?</li>
</ul>
<div class="mes" data-t="Exemples i criteri">
<p><b>Construccions.</b> <i>ἔχω</i> vol dir «tenir», però amb un adverbi és «estar»: a <i>El gat i les gallines</i>, <i>ὑγιῶς ἕξομεν</i>, «estarem bé de salut». Les preposicions també canvien segons el cas: <i>ἐπί</i> + acusatiu, «cap a, contra» (<i>ἐπὶ τοὺς πολεμίους</i>, al <i>Retrat del general Clearc</i>); + datiu, «sobre, a».</p>
<p><b>La veu.</b> Alguns verbs canvien de sentit en mitjana o passiva: <i>ἀπαλλάσσω</i> és «allunyar», però <i>ἀπαλλαγῇς</i> vol dir «te'n vas».</p>
<p><b>El nostre criteri.</b> A la graella posem una sola traducció: la més literal que funcioni en català i que puguis justificar. Les altres opcions van a les observacions, amb «També: …». Fes el mateix al teu full: tria'n una i apunta les alternatives.</p>
</div>

<h3>6. Les abreviatures</h3>
<p>Cada diccionari en té la llista al principi. Aquestes són les més freqüents:</p>
<table class="t">
  <tr><th>Abreviatura</th><th>Vol dir</th></tr>
  <tr><td>m., f., n.</td><td>masculí, femení, neutre</td></tr>
  <tr><td>adj.</td><td>adjectiu</td></tr>
  <tr><td>adv.</td><td>adverbi</td></tr>
  <tr><td>prep.</td><td>preposició</td></tr>
  <tr><td>conj.</td><td>conjunció</td></tr>
  <tr><td>pron.</td><td>pronom</td></tr>
  <tr><td>fut., aor., pf.</td><td>futur, aorist, perfet</td></tr>
  <tr><td>med., pass.</td><td>veu mitjana, passiva</td></tr>
  <tr><td>dep.</td><td>deponent</td></tr>
  <tr><td>tr., intr.</td><td>transitiu, intransitiu</td></tr>
  <tr><td>+ gen., + dat.</td><td>es construeix amb genitiu, datiu…</td></tr>
  <tr><td>v.</td><td>vegeu (remet a una altra entrada)</td></tr>
</table>
`,
  practica: [
    {forma: "νυκτός", text: "clearc", lema: "νύξ", enunciat: "νύξ, νυκτός ἡ",
     per: `<p><i>-ος</i> aquí és el genitiu singular de la 3a, no el nominatiu de la 2a (<i>λόγος</i>). Queda l'arrel <i>νυκτ-</i>; al nominatiu, <i>νυκτ-</i> + <i>ς</i> fa <i>νύξ</i>. Al text, <i>ἡμέρας καὶ νυκτός</i>: «de dia i de nit».</p>`},
    {forma: "στρατιώτας", text: "clearc", lema: "στρατιώτης", enunciat: "στρατιώτης, -ου ὁ",
     per: `<p><i>-ας</i>: acusatiu plural. L'article <i>τούς</i> diu que és masculí: és un masculí de la 1a, amb el nominatiu en <i>-ης</i> i el genitiu en <i>-ου</i>.</p>`},
    {forma: "ἠρώτησεν", text: "isop-gat", lema: "ἐρωτάω", enunciat: "ἐρωτάω",
     per: `<p><i>-σε(ν)</i>: aorist, 3a sg. <i>ἠ-</i> és l'augment: la <i>ε</i> inicial s'ha allargat en <i>η</i>. Queda <i>ἐρωτη-</i>: la <i>η</i> davant de <i>σ</i> és la <i>α</i> allargada d'un verb contracte, que s'enuncia sense contreure.</p>`},
    {forma: "νοσοῦσι", text: "isop-gat", lema: "νοσέω", enunciat: "νοσέω",
     per: `<p><i>-οῦσι</i>: 3a pl. del present d'un verb contracte (<i>ε</i> + <i>ουσι</i> → <i>οῦσι</i>). Per la forma també podria ser <i>-όω</i>; prova primer <i>-έω</i>, el més freqüent: <i>νοσέω</i>, «estar malalt».</p>`},
    {forma: "ἀπέθανε", text: "icar-grec", lema: "ἀποθνῄσκω", enunciat: "ἀποθνῄσκω",
     per: `<p><i>ἀπ-</i> és el preverbi (<i>ἀπό</i>) i <i>-έ-</i> l'augment, que va darrere del preverbi. Queda <i>θαν-</i>: un aorist irregular. A la taula de verbs irregulars, <i>ἔθανον</i> remet a <i>θνῄσκω</i>; amb el preverbi, <i>ἀποθνῄσκω</i>, «morir».</p>`},
    {forma: "παρεγένετο", text: "isop-gat", lema: "παραγίγνομαι", enunciat: "παραγίγνομαι",
     per: `<p><i>παρ-</i> és el preverbi (<i>παρά</i>, que perd la <i>α</i>) i <i>-ε-</i> l'augment. <i>γεν-</i> és el tema d'aorist de <i>γίγνομαι</i> (<i>ἐγενόμην</i>), i <i>-ετο</i>, la 3a sg. mitjana: és deponent. Busca <i>παραγίγνομαι</i>, «presentar-se».</p>`},
    {forma: "πεσών", text: "icar-grec", lema: "πίπτω", enunciat: "πίπτω",
     per: `<p><i>-ών</i>: participi d'aorist, nominatiu masculí singular. Els participis no porten augment, però <i>πεσ-</i> tampoc no s'assembla al present: és l'aorist irregular de <i>πίπτω</i> (<i>ἔπεσον</i>). Cal la taula de verbs irregulars.</p>`},
    {forma: "ἕξομεν", text: "isop-gat", lema: "ἔχω", enunciat: "ἔχω",
     per: `<p><i>-ομεν</i>: 1a pl. <i>ἑξ-</i> = <i>ἑχ-</i> + <i>σ</i>: és un futur. El futur d'<i>ἔχω</i> té esperit aspre (<i>ἕξω</i>), i per això costa de reconèixer. Amb un adverbi (<i>ὑγιῶς</i>), <i>ἔχω</i> vol dir «estar».</p>`},
    {forma: "ἴσασιν", text: "aristip", lema: "οἶδα", enunciat: "οἶδα",
     per: `<p>No hi ha cap tema que s'hi assembli: és una forma de <i>οἶδα</i>, «saber», un perfet amb sentit de present. El plural (<i>ἴσμεν, ἴστε, ἴσασι</i>) canvia de tema: cal la taula de verbs irregulars.</p>`},
    {forma: "ἔφη", text: "aristip", lema: "φημί", enunciat: "φημί",
     per: `<p><i>ἐ-</i> és l'augment; <i>ἔφη</i> és l'imperfet, 3a sg., de <i>φημί</i>, «dir». És un verb en <i>-μι</i> irregular: busca'l a la taula o recorda'n l'enunciat.</p>`}
  ]
});
