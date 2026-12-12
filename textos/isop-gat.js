/* El gat i les gallines — Grec
   Font: PAU 2025-2026 (ordinària), Universidad de Extremadura, Griego II, text A. Adaptat d'Isop, Faules 14 (ed. Chambry)
   Format: vegeu README.md */
registraFitxes({
  "c-isop": {k:"c", t:"Isop", h:`<p>Autor grec de faules, potser del segle VI aC. Segons Heròdot, havia estat esclau a l'illa de Samos. Se'n van explicar moltes llegendes, però no en sabem gairebé res de segur.</p><p>Sota el seu nom ens han arribat unes tres-centes cinquanta faules en prosa, breus i amb una moralitat al final. Aquest text n'és una.</p>`},
  "g-completiva": {k:"g", t:"Completives amb ὅτι", h:`<p>Amb verbs de dir, sentir, saber o pensar, el que es diu o se sap pot anar en una oració introduïda per <b>ὅτι</b> (o <b>ὡς</b>), «que». Aquesta oració fa de <b>complement directe</b> del verb.</p><p><i>ἀκούσας ὅτι … ὄρνιθες νοσοῦσι</i>: «havent sentit que les gallines estaven malaltes». Què va sentir? Que les gallines estaven malaltes.</p><h3>Compte amb el temps</h3><p>El grec manté el temps de l'original: les gallines «estan» malaltes (<i>νοσοῦσι</i>, present). En català, si el verb principal és en passat, adaptem el temps: «va sentir que <b>estaven</b> malaltes».</p>`},
  "g-condic": {k:"g", t:"Les condicionals", h:`<p>Una condicional diu què ha de passar perquè es compleixi la principal: «estarem bé <b>si</b> te'n vas». El grec en té diversos tipus, segons el nexe i el mode del verb:</p><ul class="notes"><li><b>εἰ</b> + indicatiu: real. «Si fas això…»</li><li><b>ἐάν</b> (o <b>ἤν</b>, <b>ἄν</b>) + subjuntiu: eventual. Es refereix al futur o a una cosa que passa sovint: «si mai…», «si arribes a…».</li><li><b>εἰ</b> + optatiu: potencial. «Si fessis això…»</li><li><b>εἰ</b> + indicatiu passat, amb <b>ἄν</b> a la principal: irreal. «Si haguessis fet això…»</li></ul><p><i>Ἐάν</i> és <i>εἰ</i> + <i>ἄν</i> ajuntats. Si veus <i>ἐάν</i>, busca un subjuntiu: <i>ἐὰν σὺ ἐντεῦθεν ἀπαλλαγῇς</i>, «si tu te'n vas d'aquí».</p>`},
  "g-concess": {k:"g", t:"Les concessives", h:`<p>Una concessiva presenta una dificultat que no impedeix el que diu la principal: «no enganyen els assenyats, <b>encara que</b> facin veure que són bons».</p><p>En grec es pot fer de diverses maneres:</p><ul class="notes"><li><b>καίπερ</b> + participi: <i>καίπερ πλούσιος ὤν</i>, «tot i ser ric».</li><li><b>εἰ καί</b> o <b>καὶ εἰ</b> + indicatiu: «encara que…».</li><li><b>κἄν</b> (<i>καὶ ἐάν</i>) + subjuntiu: «encara que…», «per molt que…».</li></ul><p><i>Κἄν</i> és una <b>crasi</b>: dues paraules que es fonen en una (<i>καί</i> + <i>ἐάν</i>). El signe sobre la α (<i>κἂν</i>) n'és la marca.</p><p>En català, gairebé sempre: «encara que» + subjuntiu.</p>`}
});
registraText({
  id: "isop-gat",
  autor: "Isop",
  prova: "PAU 2026 · Extremadura",
  nivell: "pau",  // inici | mitja | pau
  lang: "Grec",
  title: "El gat i les gallines",
  source: "PAU 2025-2026 (ordinària), Universidad de Extremadura, Griego II, text A. Adaptat d'Isop, Faules 14 (ed. Chambry)",
  sourceLink: "c-isop",
  context: "Un gat es disfressa de metge per intentar enganyar unes gallines malaltes. És una faula d'Isop: una història breu amb animals que acaba amb una lliçó per a les persones.",
  notes: ["σχηματίσας: tema d'aorist de σχηματίζω.","ἀναλαβών: participi d'aorist actiu d'ἀναλαμβάνω.","παρεγένετο: indicatiu d'aorist de παραγίγνομαι.","ἀπεκρίναντο: indicatiu d'aorist mitjà d'ἀποκρίνομαι.","ὑγιῶς ἕξομεν: «estarem bé de salut».","ἀπαλλαγῇς: «te'n vas».","κἄν: «encara que» (+ subjuntiu)."],
  text: [
    [["Αἴλουρος"],["ἀκούσας","s"],["ὅτι","s"],["ἔν"],["τινι"],["ἐπαύλει"],["ὄρνιθες"],["νοσοῦσι,","v"],["σχηματίσας","s"],["ἑαυτὸν"],["εἰς"],["ἰατρὸν"],["καὶ","p"],["τὰ"],["τῆς"],["ἐπιστήμης"],["πρόσφορα"],["ἐργαλεῖα"],["ἀναλαβών,","s"],["παρεγένετο","v"],["πρὸ"],["τῆς"],["ἐπαύλεως"],["καὶ","p"],["ἠρώτησεν","v"],["αὐτὰς"],["περὶ"],["τῆς"],["ὑγιείας."]],
    [["αἱ"],["δὲ","p"],["ἀπεκρίναντο·","v"],["«ὑγιῶς"],["ἕξομεν,","v"],["ἐὰν","s"],["σὺ"],["ἐντεῦθεν"],["ἀπαλλαγῇς».","v"]],
    [["οὕτως"],["καὶ"],["οἱ"],["πονηροὶ"],["τοὺς"],["φρονίμους"],["οὐ"],["λανθάνουσι,","v"],["κἂν","s"],["χρηστότητα"],["ὑποκρίνωνται.","v"]]
  ],
  sepnotes: [
    "<b>Verbs conjugats</b> (subratllats): νοσοῦσι, παρεγένετο, ἠρώτησεν, ἀπεκρίναντο, ἕξομεν, ἀπαλλαγῇς, λανθάνουσι, ὑποκρίνωνται. Vuit verbs, i a més tres participis: ἀκούσας, σχηματίσας, ἀναλαβών.",
    "<b>ἀκούσας, σχηματίσας, ἀναλαβών</b>: participis concertats amb Αἴλουρος. Cadascun forma una frase simple: tot el que fa el gat abans de presentar-se al corral.",
    "<b>ὅτι</b>: «que». Obre una completiva: diu què va sentir el gat.",
    "<b>καί</b>: els dos primers uneixen frases (ἀναλαβών amb σχηματίσας, i ἠρώτησεν amb παρεγένετο). El tercer, a οὕτως καί, vol dir «també» i no separa res.",
    "<b>ἐάν</b>: «si». Obre una condicional.",
    "<b>κἄν</b>: «encara que». Obre una concessiva.",
    "<b>Les cometes</b>: el que diuen les gallines va en estil directe."
  ],
  vocab: [
    ["αἴλουρος, -ου ὁ","gat"],
    ["ἀκούω","sentir. També: escoltar"],
    ["ὅτι","conj. que"],
    ["ἐν","prep. + dat. en"],
    ["τις, τι","pron. indefinit un. També: algun"],
    ["ἔπαυλις, -εως ἡ","corral"],
    ["ὄρνις, -ιθος ἡ","gallina"],
    ["νοσέω","estar malalt"],
    ["σχηματίζω","disfressar; amb ἑαυτόν + εἰς: disfressar-se de"],
    ["ἑαυτοῦ, -ῆς, -οῦ","pron. reflexiu de si mateix"],
    ["εἰς","prep. + ac. a; en (transformació). També: cap a"],
    ["ἰατρός, -οῦ ὁ","metge"],
    ["καί","conj. i; adv. també"],
    ["ὁ, ἡ, τό","article; ὁ δέ, ἡ δέ…: i ell, i ella…"],
    ["ἐπιστήμη, -ης ἡ","ciència. També: coneixement"],
    ["πρόσφορος, -ον","apropiat (+ gen.). També: propi", ["e-phero"]],
    ["ἐργαλεῖον, -ου τό","instrument. També: eina", ["e-ergon"]],
    ["ἀναλαμβάνω","agafar"],
    ["παραγίγνομαι","presentar-se. També: acudir"],
    ["πρό","prep. + gen. davant de"],
    ["ἐρωτάω","preguntar"],
    ["αὐτός, -ή, -ό","ell, ella; mateix"],
    ["περί","prep. + gen. sobre. També: a propòsit de"],
    ["ὑγίεια, -ας ἡ","salut"],
    ["δέ","partícula i. També: però"],
    ["ἀποκρίνομαι","respondre"],
    ["ὑγιῶς","adv. bé de salut. També: sanament"],
    ["ἔχω","tenir; + adverbi: estar"],
    ["ἐάν","conj. si (+ subj.)"],
    ["σύ","pron. tu"],
    ["ἐντεῦθεν","adv. d'aquí"],
    ["ἀπαλλάσσω","en passiva: anar-se'n. També: marxar"],
    ["οὕτως","adv. així"],
    ["πονηρός, -ά, -όν","malvat. També: dolent"],
    ["φρόνιμος, -ον","assenyat"],
    ["οὐ, οὐκ, οὐχ","no"],
    ["λανθάνω","passar desapercebut (a algú: + ac.)"],
    ["κἄν","encara que (+ subj.)"],
    ["χρηστότης, -ητος ἡ","bondat"],
    ["ὑποκρίνομαι","fingir", ["e-hypo"]]
  ],
  units: [
    {
      txt: "Αἴλουρος … παρεγένετο πρὸ τῆς ἐπαύλεως",
      type: ["princ","Principal"],
      fixat: "Entre el subjecte, Αἴλουρος, i el verb, παρεγένετο, hi ha tres participis i una completiva. Salta'ls i ajunta el subjecte i el verb.",
      rows: [
        ["Αἴλουρος","Nom. sg. (2a decl.)","Nom. sg. m.","Subjecte","gat"],
        ["παρεγένετο","3a sg. aorist ind. mitjà (παραγίγνομαι)","","Verb","es va presentar","",{veu:"deponent",parts:[["παρ","preverbi","","παρά, «al costat»"],["ε","augment"],["γέν","arrel","arrel d'aorist"],["ε","vocal temàtica"],["το","desinència","3a sg. mitjana"]]}],
        ["πρὸ","preposició + gen.","—","CC de lloc →","davant de"],
        ["τῆς","Gen. sg. f. (article)","Gen. sg. f.","","el"],
        ["ἐπαύλεως","Gen. sg. (3a decl., tema en -ι)","Gen. sg. f.","","corral"]
      ],
      notes: ["És l'oració principal, però queda partida: entre el subjecte (Αἴλουρος) i el verb (παρεγένετο) hi ha tres participis i una completiva.","Αἴλουρος no porta article: «un gat». El grec no té article indeterminat.","Παρεγένετο és un aorist de παραγίγνομαι (nota 3). L'augment va entre el prefix i l'arrel: παρ-ε-γένετο.","Ἐπαύλεως és el genitiu d'ἔπαυλις, de la 3a declinació (com πόλις, πόλεως)."],
      tr: ["Gat es va presentar davant del corral","Un gat es va presentar davant del corral","Un gat es va plantar davant del corral"]
    },
    {
      txt: "ἀκούσας",
      type: ["part","Participi concertat"],
      rows: [
        ["ἀκούσας","Nom. sg. m. (participi aorist actiu d'ἀκούω)","Nom. sg. m.","Participi concertat amb Αἴλουρος","havent sentit","g-partgr"]
      ],
      notes: ["Ἀκούσας concorda amb Αἴλουρος (nominatiu masculí singular): és un participi concertat.","Participi d'aorist: l'acció és anterior a la del verb principal. Primer el gat ho sent, i després es presenta al corral.","Què va sentir? Ho diu la frase 1c, que en fa de complement directe."],
      tr: ["havent sentit","havent sentit [que…]","quan va sentir [que…]"]
    },
    {
      txt: "ὅτι ἔν τινι ἐπαύλει ὄρνιθες νοσοῦσι",
      type: ["sub","Sub. completiva"],
      fixat: "Ὅτι és «que»: diu què va sentir el gat.",
      rows: [
        ["ὅτι","conjunció completiva","—","Nexe","que"],
        ["ἔν","preposició + dat.","—","CC de lloc →","en"],
        ["τινι","Dat. sg. m./f./n. (indefinit τις, τι)","Dat. sg. f.","","un"],
        ["ἐπαύλει","Dat. sg. (3a decl.)","Dat. sg. f.","","corral"],
        ["ὄρνιθες","Nom. / Voc. pl. (3a decl.)","Nom. pl. f.","Subjecte","gallines"],
        ["νοσοῦσι","3a pl. present ind. actiu (νοσέω); també datiu pl. del participi","","Verb","estan malaltes","",{parts:[["νοσ","arrel"],["οῦσι","desinència","3a pl. (amb ε contreta)"]]}]
      ],
      notes: ["Ὅτι introdueix una completiva que fa de complement directe d'ἀκούσας: és el que va sentir el gat.","Τινι és l'indefinit τις, τι: «un, algun». És enclític (no porta accent propi) i per això ἔν en porta.","Νοσοῦσι ve de νοσέ-ουσι: els verbs contractes en -έω fusionen les vocals.","Νοσοῦσι també podria ser datiu plural del participi, però aquí cal un verb conjugat per a la completiva, i ὄρνιθες n'és el subjecte.","El grec diu «estan» (present) perquè manté el temps de la notícia. En català, després d'un passat, diem «estaven».","A la traducció ajustada, «estan» passa a «estaven» per concordança de temps amb «va sentir»."],
      tr: ["que en un corral gallines estan malaltes","que en un corral les gallines estaven malaltes","que en un corral hi havia unes gallines malaltes"]
    },
    {
      txt: "σχηματίσας ἑαυτὸν εἰς ἰατρὸν",
      type: ["part","Participi concertat"],
      fixat: "Σχηματίζω ἑαυτὸν εἰς… és «disfressar-se de…».",
      rows: [
        ["σχηματίσας","Nom. sg. m. (participi aorist actiu de σχηματίζω)","Nom. sg. m.","Participi concertat amb Αἴλουρος","havent disfressat","g-partgr"],
        ["ἑαυτὸν","Ac. sg. m. (reflexiu ἑαυτοῦ)","Ac. sg. m.","CD","a si mateix"],
        ["εἰς","preposició + ac.","—","CC de transformació →","en"],
        ["ἰατρὸν","Ac. sg. (2a decl.)","Ac. sg. m.","","metge"]
      ],
      notes: ["Segon participi concertat amb Αἴλουρος.","Σχηματίσας és un aorist (nota 1): -σ- és la marca de l'aorist sigmàtic.","Σχηματίζω ἑαυτὸν εἰς…, literalment «donar-se a si mateix la forma de…», vol dir «disfressar-se de…».","Εἰς + acusatiu no indica aquí direcció, sinó allò en què es transforma: «en metge»."],
      tr: ["havent disfressat a si mateix en metge","havent-se disfressat de metge","es va disfressar de metge"]
    },
    {
      txt: "καὶ τὰ τῆς ἐπιστήμης πρόσφορα ἐργαλεῖα ἀναλαβών",
      type: ["part","Participi concertat"],
      fixat: "Τὰ … ἐργαλεῖα: l'article obre el grup i el nom el tanca. El que queda al mig el completa.",
      rows: [
        ["καὶ","conjunció copulativa","—","Nexe","i"],
        ["τὰ","Nom. / Ac. pl. n. (article)","Ac. pl. n.","CD →","els"],
        ["τῆς","Gen. sg. f. (article)","Gen. sg. f.","","de la"],
        ["ἐπιστήμης","Gen. sg. (1a decl.)","Gen. sg. f.","","ciència"],
        ["πρόσφορα","Nom. / Ac. / Voc. pl. n. (adjectiu)","Ac. pl. n.","","apropiats"],
        ["ἐργαλεῖα","Nom. / Ac. / Voc. pl. (2a decl.)","Ac. pl. n.","","instruments"],
        ["ἀναλαβών","Nom. sg. m. (participi aorist actiu d'ἀναλαμβάνω)","Nom. sg. m.","Participi concertat amb Αἴλουρος","havent agafat","g-partgr"]
      ],
      notes: ["Tercer participi concertat amb Αἴλουρος, coordinat amb σχηματίσας per καί.","Τὰ … ἐργαλεῖα: l'article i el nom tanquen tot el sintagma. El que queda entremig el completa.","Τῆς ἐπιστήμης depèn de πρόσφορα: «apropiats de la ciència», és a dir, propis de la medicina.","Ἀναλαβών és un aorist temàtic (nota 2): ἀναλαμβάνω fa l'aorist ἀνέλαβον, amb el tema λαβ-."],
      tr: ["i els de la ciència apropiats instruments havent agafat","i havent agafat els instruments apropiats de la ciència","i, amb els instruments propis de l'ofici"]
    },
    {
      txt: "καὶ ἠρώτησεν αὐτὰς περὶ τῆς ὑγιείας",
      type: ["princ","Coordinada"],
      fixat: "Αὐτάς és femení: són les gallines.",
      rows: [
        ["καὶ","conjunció copulativa","—","Nexe","i"],
        ["ἠρώτησεν","3a sg. aorist ind. actiu (ἐρωτάω)","","Verb","va preguntar","",{parts:[["ἠ","augment","augment (ε+ε)"],["ρώτη","arrel","arrel allargada"],["σ","temps","aorist"],["εν","desinència","3a sg."]]}],
        ["αὐτὰς","Ac. pl. f. (αὐτός, -ή, -ό)","Ac. pl. f.","CD","a elles"],
        ["περὶ","preposició + gen.","—","CC de tema →","sobre"],
        ["τῆς","Gen. sg. f. (article)","Gen. sg. f.","","la"],
        ["ὑγιείας","Gen. sg. / Ac. pl. (1a decl.)","Gen. sg. f.","","salut"]
      ],
      notes: ["Coordinada amb la principal per καί. El subjecte continua sent el gat.","Αὐτάς és femení plural perquè es refereix a les gallines (ὄρνιθες, femení).","Ἐρωτάω porta la persona a qui es pregunta en acusatiu.","Ἠρώτησεν: l'augment allarga la vocal inicial (ε → η). La -ν final s'afegeix davant de vocal (ν efelcística).","Ὑγιείας podria ser acusatiu plural, però després de περί el sentit demana genitiu singular: «sobre la salut»."],
      tr: ["i va preguntar a elles sobre la salut","i els va preguntar sobre la seva salut","i els va preguntar com es trobaven"]
    },
    {
      txt: "αἱ δὲ ἀπεκρίναντο",
      type: ["princ","Principal"],
      fixat: "Αἱ δέ a principi d'oració: l'article fa de pronom i canvia el subjecte, «i elles».",
      rows: [
        ["αἱ","Nom. pl. f. (article amb valor de pronom)","Nom. pl. f.","Subjecte","elles"],
        ["δὲ","partícula","—","Nexe","i"],
        ["ἀπεκρίναντο","3a pl. aorist ind. mitjà (ἀποκρίνομαι)","","Verb","van respondre","",{veu:"deponent",parts:[["ἀπ","preverbi","","ἀπό, «des de»"],["ε","augment"],["κρίν","arrel"],["α","temps","aorist"],["ντο","desinència","3a pl. mitjana"]]}]
      ],
      notes: ["Ὁ δέ, ἡ δέ, αἱ δέ… a l'inici d'una oració: l'article fa de pronom i indica canvi de subjecte. Ara parlen les gallines: «i elles».","Ἀπεκρίναντο és un aorist mitjà (nota 4). L'augment va entre el prefix i l'arrel: ἀπ-ε-κρίναντο.","El que responen (2b i 2c) va en estil directe."],
      tr: ["elles i van respondre","i elles van respondre","Però elles li van respondre"]
    },
    {
      txt: "ὑγιῶς ἕξομεν",
      type: ["princ","Principal (estil directe)"],
      fixat: "Ἔχω + adverbi és «estar»: ὑγιῶς ἕξομεν, «estarem bé de salut».",
      rows: [
        ["ὑγιῶς","adverbi (d'ὑγιής, «sa»)","—","CC de manera","bé de salut"],
        ["ἕξομεν","1a pl. futur ind. actiu (ἔχω)","","Verb","estarem","",{parts:[["ἕ","arrel","arrel (ἑχ)"],["ξ","temps","futur (χ+σ)"],["ο","vocal temàtica"],["μεν","desinència","1a pl."]]}]
      ],
      notes: ["Ἔχω + adverbi vol dir «estar»: ὑγιῶς ἔχω, «estic bé de salut» (nota 5).","Ἕξομεν és el futur d'ἔχω (ἕξω). Fixa't en l'esperit aspre: el futur el recupera.","El subjecte, «nosaltres», és dins del verb: són les gallines.","És la principal de la condicional que ve a continuació."],
      tr: ["bé de salut estarem","estarem bé de salut","Estarem perfectament"]
    },
    {
      txt: "ἐὰν σὺ ἐντεῦθεν ἀπαλλαγῇς",
      type: ["sub","Sub. condicional"],
      fixat: "Ἐάν + subjuntiu és «si», amb sentit de futur: «si te'n vas».",
      rows: [
        ["ἐὰν","conjunció condicional (+ subj.)","—","Nexe","si"],
        ["σὺ","Nom. sg. (pronom personal de 2a pers.)","Nom. sg.","Subjecte","tu"],
        ["ἐντεῦθεν","adverbi de lloc","—","CC de lloc (d'on)","d'aquí"],
        ["ἀπαλλαγῇς","2a sg. aorist subj. passiu (ἀπαλλάσσω)","","Verb","te'n vas","",{veu:"mitjana",veuNota:"la forma és d'aorist passiu (amb -η-), però el sentit és mitjà: «allunyar-se, anar-se'n».",parts:[["ἀπ","preverbi","","ἀπό, «des de»"],["αλλαγ","arrel","arrel d'aorist passiu"],["ῇ","temps","passiva (-η-) + subjuntiu"],["ς","desinència","2a sg."]]}]
      ],
      notes: ["Ἐάν + subjuntiu: condicional eventual. Es refereix al futur: «si te'n vas».","Ἀπαλλάσσω en passiva vol dir «marxar» (nota 6). Ἀπαλλαγῇς és un aorist passiu sense -θ- (ἀπηλλάγην); en subjuntiu no porta augment.","Σύ és explícit perquè és emfàtic: el problema ets tu."],
      tr: ["si tu d'aquí te'n vas","si tu te'n vas d'aquí","si tu te'n vas d'aquí"]
    },
    {
      txt: "οὕτως καὶ οἱ πονηροὶ τοὺς φρονίμους οὐ λανθάνουσι",
      type: ["princ","Principal"],
      fixat: "Λανθάνω + acusatiu: «passar desapercebut <b>a</b> algú».",
      rows: [
        ["οὕτως","adverbi","—","CC de manera","així"],
        ["καὶ","adverbi","—","Adverbi («també»)","també"],
        ["οἱ","Nom. pl. m. (article)","Nom. pl. m.","Subjecte →","els"],
        ["πονηροὶ","Nom. / Voc. pl. m. (adjectiu)","Nom. pl. m.","","malvats"],
        ["τοὺς","Ac. pl. m. (article)","Ac. pl. m.","CD →","els"],
        ["φρονίμους","Ac. pl. m. (adjectiu)","Ac. pl. m.","","assenyats"],
        ["οὐ","adverbi de negació","—","CC de negació","no"],
        ["λανθάνουσι","3a pl. present ind. actiu (λανθάνω); també datiu pl. del participi","","Verb","passen desapercebuts","",{parts:[["λανθάν","arrel","tema de present"],["ουσι","desinència","3a pl. (ο + νσι)"]]}]
      ],
      notes: ["És la moralitat de la faula. Moltes faules d'Isop acaben amb la fórmula οὕτως καί…, «així també…».","Οἱ πονηροί i τοὺς φρονίμους són adjectius substantivats per l'article: «els malvats», «els assenyats».","Λανθάνω + acusatiu: «passar desapercebut a algú». La persona que no se n'adona va en acusatiu.","Present gnòmic: expressa una veritat general, que val sempre."],
      tr: ["així també els malvats els assenyats no passen desapercebuts","així també els malvats no passen desapercebuts als assenyats","De la mateixa manera, la gent dolenta no enganya les persones assenyades"]
    },
    {
      txt: "κἂν χρηστότητα ὑποκρίνωνται",
      type: ["sub","Sub. concessiva"],
      fixat: "Κἄν és καί + ἐάν: «encara que».",
      rows: [
        ["κἂν","crasi de καὶ ἐάν (+ subj.)","—","Nexe","encara que"],
        ["χρηστότητα","Ac. sg. (3a decl.)","Ac. sg. f.","CD","bondat"],
        ["ὑποκρίνωνται","3a pl. present subj. mitjà (ὑποκρίνομαι)","","Verb","fingeixin","",{veu:"deponent",parts:[["ὑπο","preverbi","","ὑπό, «sota»"],["κρίν","arrel"],["ω","vocal temàtica","vocal de subjuntiu"],["νται","desinència","3a pl. mitjana"]]}]
      ],
      notes: ["Κἄν = καί + ἐάν (crasi). Amb subjuntiu, és concessiu: «encara que» (nota 7).","El subjecte són οἱ πονηροί, de la frase anterior.","Ὑποκρίνωνται: la -ω- llarga de la terminació és la marca del subjuntiu (indicatiu: ὑποκρίνονται).","D'ὑποκρίνομαι ve ὑποκριτής, «actor», i d'aquí el català «hipòcrita»: el que fa teatre."],
      tr: ["encara que bondat fingeixin","encara que fingeixin bondat","per molt que facin veure que són bons"]
    }
  ],
  umap: [[1,2,3,3,3,3,3,3,4,4,4,4,5,5,5,5,5,5,5,1,1,1,1,6,6,6,6,6,6],[7,7,7,8,8,9,9,9,9],[10,10,10,10,10,10,10,10,11,11,11]],
  uvoc: [["αἴλουρος","παραγίγνομαι","πρό","ὁ","ἔπαυλις"],["ἀκούω"],["ὅτι","ἐν","τις","ἔπαυλις","ὄρνις","νοσέω"],["σχηματίζω","ἑαυτοῦ","εἰς","ἰατρός"],["καί","ὁ","ἐπιστήμη","πρόσφορος","ἐργαλεῖον","ἀναλαμβάνω"],["καί","ἐρωτάω","αὐτός","περί","ὑγίεια"],["ὁ","δέ","ἀποκρίνομαι"],["ὑγιῶς","ἔχω"],["ἐάν","σύ","ἐντεῦθεν","ἀπαλλάσσω"],["οὕτως","καί","ὁ","πονηρός","φρόνιμος","οὐ","λανθάνω"],["κἄν","χρηστότης","ὑποκρίνομαι"]],
  lab: ["1a","1b","1c","1d","1e","1f","2a","2b","2c","3a","3b"],
  indep: [
    ["Αἴλουρος παρεγένετο πρὸ τῆς ἐπαύλεως.","Ajunta els dos trossos de la principal: subjecte i verb."],
    ["Αἴλουρος ἤκουσεν.","Conjuga el participi amb el mateix subjecte: ἀκούσας passa a ser ἤκουσε, «va sentir». El que va sentir és la frase 1c."],
    ["Ἔν τινι ἐπαύλει ὄρνιθες νοσοῦσιν.","Treu la conjunció ὅτι."],
    ["Αἴλουρος ἐσχημάτισεν ἑαυτὸν εἰς ἰατρόν.","Conjuga el participi: σχηματίσας passa a ser ἐσχημάτισε, «es va disfressar»."],
    ["Αἴλουρος τὰ τῆς ἐπιστήμης πρόσφορα ἐργαλεῖα ἀνέλαβεν.","Treu καί i conjuga el participi: ἀναλαβών passa a ser ἀνέλαβε, «va agafar»."],
    ["Αἴλουρος ἠρώτησε τὰς ὄρνιθας περὶ τῆς ὑγιείας.","Treu καί, fes explícit el subjecte i canvia αὐτάς pel nom a què es refereix: τὰς ὄρνιθας."],
    ["Αὗται ἀπεκρίναντο.","Treu δέ. Sense δέ, l'article αἱ ha de passar a pronom: αὗται, «elles» (les gallines)."],
    ["Ὑγιῶς ἕξομεν.","Ja és una frase independent."],
    ["Σὺ ἐντεῦθεν ἀπαλλαγήσῃ.","Treu ἐάν i posa el verb en indicatiu. Com que parla del futur, futur: «tu te'n vas (te n'aniràs) d'aquí»."],
    ["Οἱ πονηροὶ τοὺς φρονίμους οὐ λανθάνουσιν.","Treu οὕτως καί, que lliga la moralitat amb la història."],
    ["Οἱ πονηροὶ χρηστότητα ὑποκρίνονται.","Treu κἄν, fes explícit el subjecte i posa el verb en indicatiu: ὑποκρίνωνται passa a ser ὑποκρίνονται."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: conjuga els participis, treu les conjuncions, canvia els pronoms pel nom a què es refereixen i posa els subjuntius en indicatiu.",
  otr: ["Un gat, quan va sentir que en un corral les gallines estaven malaltes, es va disfressar de metge, va agafar els instruments apropiats de la ciència, es va presentar davant del corral i els va preguntar per la seva salut.", "I elles van respondre: «Estarem bé de salut si tu te'n vas d'aquí.»", "Així també els malvats no passen desapercebuts als assenyats, encara que fingeixin bondat."],
  fulltr: "Un gat, quan va sentir que en un corral les gallines estaven malaltes, es va disfressar de metge, va agafar els instruments apropiats de la ciència, es va presentar davant del corral i els va preguntar per la seva salut. I elles van respondre: «Estarem bé de salut si tu te'n vas d'aquí.» Així també els malvats no passen desapercebuts als assenyats, encara que fingeixin bondat.",
  links: {},
  preguntes: [
    {
      num: "A.1", tipus: "Morfologia", punts: 1, frase: "1c",
      enunciat: "Analitza morfològicament: <i>ἀκούσας, νοσοῦσι, ἐπαύλεως, χρηστότητα</i>. Per als noms, pronoms i adjectius, indica'n el gènere, el nombre, el cas i el grau (si és un adjectiu que en té), i també el nominatiu singular. Per als verbs, indica, per a les formes personals, la persona, el nombre, el temps, el mode i la veu; per als infinitius, el temps i la veu; i per als participis, el gènere, el nombre, el cas, el temps i la veu.",
      original: "Defina morfológicamente (1 punto; 0,25 cada término): <i>ἀκούσας, νοσοῦσι, ἐπαύλεως, χρηστότητα</i>. En el caso de los nombres, pronombres y adjetivos, hay que indicar género, número, caso y grado (si lo hay para los adjetivos), así como el nominativo singular del término de que se trate. En el caso de los verbos, hay que indicar, para las formas personales: persona, número, tiempo, modo y voz; para los infinitivos: tiempo y voz; para los participios: género, número, caso, tiempo y voz.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>ἀκούσας</b>: participi d'aorist, veu activa, masculí, singular, nominatiu. Verb: <i>ἀκούω</i>.</li><li><b>νοσοῦσι</b>: 3a persona del plural del present d'indicatiu, veu activa. Verb: <i>νοσέω</i> (contracte: <i>νοσέ-ουσι</i> → <i>νοσοῦσι</i>). Fora de context també podria ser datiu plural masculí o neutre del participi de present, però aquí és el verb de la completiva.</li><li><b>ἐπαύλεως</b>: femení, singular, genitiu. Nominatiu singular: <i>ἔπαυλις</i> (3a declinació, tema en -ι).</li><li><b>χρηστότητα</b>: femení, singular, acusatiu. Nominatiu singular: <i>χρηστότης</i> (3a declinació, tema en dental).</li></ul>"
    },
    {
      num: "A.2", tipus: "Sintaxi", punts: 1, frase: "1c",
      enunciat: "Assenyala un participi concertat i indica'n el subjecte, i una oració subordinada completiva o substantiva amb conjunció, indicant amb precisió on comença i on acaba.",
      original: "Señale un participio concertado indicando cuál es su sujeto y una oración subordinada completiva o sustantiva con conjunción indicando con precisión su comienzo y su final (valor 1 punto; 0,5 por sección).",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>Participi concertat</b>: <i>ἀκούσας</i> (nominatiu masculí singular), concertat amb el subjecte <i>Αἴλουρος</i>. També valen <i>σχηματίσας</i> i <i>ἀναλαβών</i>, concertats amb el mateix subjecte.</li><li><b>Completiva amb conjunció</b>: <i>ὅτι ἔν τινι ἐπαύλει ὄρνιθες νοσοῦσι</i>. Comença a <i>ὅτι</i> i acaba a <i>νοσοῦσι</i>. Fa de complement directe del participi <i>ἀκούσας</i>: és el que va sentir el gat.</li></ul>"
    }
  ]
});
