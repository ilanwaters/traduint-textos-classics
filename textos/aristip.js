/* Els filòsofs i els rics — Grec
   Font: EvAU 2022-2023, Universidades Públicas de la Comunidad de Madrid, Griego II, text A. Adaptat de Diògenes Laerci, Vides dels filòsofs 2.69.3
   Format: vegeu README.md */
registraFitxes({
  "g-intind": {k:"g", t:"Interrogatives indirectes", h:`<p>Són preguntes que depenen d'un verb de preguntar, dir o saber: «li va preguntar <b>per què</b> els filòsofs van a casa dels rics».</p><p>Comencen amb un interrogatiu (<i>τίς, τί, διὰ τί, πῶς, ποῦ</i>…) o amb <i>εἰ</i> («si»). Fan de complement directe del verb del qual depenen.</p>`}
});
registraText({
  id: "aristip",
  autor: "Diògenes Laerci",
  prova: "EvAU 2023 · Madrid",
  nivell: "mitja",  // inici | mitja | pau
  lang: "Grec",
  title: "Els filòsofs i els rics",
  source: "EvAU 2022-2023, Universidades Públicas de la Comunidad de Madrid, Griego II, text A. Adaptat de Diògenes Laerci, Vides dels filòsofs 2.69.3",
  sourceLink: "c-diogenes",
  context: "Aristip de Cirene, deixeble de Sòcrates, va passar una temporada a la cort de Dionís, el tirà de Siracusa. Diògenes Laerci en recull aquesta resposta enginyosa.",
  notes: ["Ἀρίστιππος, -ου ὁ: «Aristip».","ἐρωτηθείς: d'ἐρωτάω, participi d'aorist passiu, nominatiu masculí singular.","Διονύσιος, -ου ὁ: «Dionís».","διὰ τί: «per què».","ἔφη: de φημί, 3a persona singular de l'imperfet d'indicatiu.","ἴσασιν: d'οἶδα, 3a persona plural.","δέονται: de δέω, «necessitar». Regeix genitiu."],
  text: [
    [["Ἀρίστιππος"],["ὁ"],["φιλόσοφος,"],["ἐρωτηθεὶς","s"],["ὑπὸ"],["Διονυσίου"],["διὰ","s"],["τί","s"],["οἱ"],["μὲν","p"],["φιλόσοφοι"],["ἐπὶ"],["τὰς"],["τῶν"],["πλουσίων"],["θύρας"],["ἔρχονται,","v"],["οἱ"],["δὲ","p"],["πλούσιοι"],["ἐπὶ"],["τὰς"],["τῶν"],["φιλοσόφων"],["οὐκ"],["ἔρχονται,","v"],["ἔφη:","v"]],
    [["«διότι","s"],["οἱ"],["μὲν","p"],["ἴσασιν","v"],["ταῦτα"],["ὧν","s"],["δέονται,","v"],["οἱ"],["δ᾽","p"],["οὐκ"],["ἴσασιν».","v"]]
  ],
  sepnotes: [
    "<b>Verbs conjugats</b> (subratllats): ἔρχονται, ἔρχονται, ἔφη, ἴσασιν, δέονται, ἴσασιν. Sis verbs, i a més un participi: ἐρωτηθείς.",
    "<b>ἐρωτηθείς</b>: participi concertat amb Ἀρίστιππος. Forma una frase simple.",
    "<b>διὰ τί</b>: «per què». Introdueix la pregunta que fa Dionís: una interrogativa indirecta.",
    "<b>μέν … δέ</b>: contraposen dues frases, primer a la pregunta (els filòsofs / els rics) i després a la resposta (els uns / els altres).",
    "<b>διότι</b>: «perquè». Comença la resposta d'Aristip, en estil directe (entre cometes).",
    "<b>ὧν</b>: pronom relatiu. Obre una subordinada de relatiu."
  ],
  vocab: [
    ["Ἀρίστιππος, -ου ὁ","Aristip", ["e-aristos", "e-hippos"]],
    ["ὁ, ἡ, τό","article; οἱ μέν… οἱ δέ: els uns… els altres"],
    ["φιλόσοφος, -ου ὁ","filòsof", ["e-philos"]],
    ["φημί","dir"],
    ["ἐρωτάω","preguntar"],
    ["ὑπό","prep. + gen. per (agent)"],
    ["Διονύσιος, -ου ὁ","Dionís"],
    ["διά","prep. + ac. per (causa); διὰ τί: per què"],
    ["τίς, τί","pron. interrogatiu qui?, què?"],
    ["μέν … δέ","d'una banda… de l'altra"],
    ["ἐπί","prep. + ac. a. També: cap a"],
    ["πλούσιος, -α, -ον","ric"],
    ["θύρα, -ας ἡ","porta"],
    ["ἔρχομαι","anar. També: venir"],
    ["οὐ, οὐκ, οὐχ","no"],
    ["διότι","conj. perquè"],
    ["οἶδα","saber (perfet amb valor de present)"],
    ["οὗτος, αὕτη, τοῦτο","aquest"],
    ["ὅς, ἥ, ὅ","pron. relatiu el qual"],
    ["δέω","necessitar (+ gen.); sovint en veu mitjana, δέομαι"]
  ],
  units: [
    {
      txt: "Ἀρίστιππος ὁ φιλόσοφος … ἔφη",
      type: ["princ","Principal"],
      fixat: "Entre el subjecte, Ἀρίστιππος, i el verb, ἔφη, hi ha tota la pregunta de Dionís: el verb principal arriba al final.",
      rows: [
        ["Ἀρίστιππος","Nom. sg. (2a decl.)","Nom. sg. m.","Subjecte","Aristip","c-aristip"],
        ["ὁ","Nom. sg. m. (article)","Nom. sg. m.","Aposició de Ἀρίστιππος","el"],
        ["φιλόσοφος","Nom. sg. (2a decl.)","Nom. sg. m.","","filòsof"],
        ["ἔφη","3a sg. imperfet ind. actiu (φημί)","","Verb","va dir","",{parts:[["ἔ","augment"],["φη","arrel"]]}]
      ],
      notes: ["Ὁ φιλόσοφος és aposició d'Ἀρίστιππος: concorda amb ell en cas.","Ἔφη és l'imperfet de φημί (nota 5). Aquí es tradueix com un passat puntual: «va dir».","El que diu Aristip (2a, 2b i 2c) és en estil directe i fa de complement directe d'ἔφη."],
      tr: ["Aristip el filòsof va dir","Aristip, el filòsof, va dir","El filòsof Aristip va respondre"]
    },
    {
      txt: "ἐρωτηθεὶς ὑπὸ Διονυσίου",
      type: ["part","Participi concertat"],
      fixat: "Ἐρωτηθείς és passiu: Aristip és qui és preguntat, «per Dionís» (ὑπό + genitiu).",
      rows: [
        ["ἐρωτηθεὶς","Nom. sg. m. (participi aorist passiu d'ἐρωτάω)","Nom. sg. m.","Participi concertat amb Ἀρίστιππος","preguntat","g-partgr",{veu:"passiva-aorist"}],
        ["ὑπὸ","preposició + gen.","—","Complement agent →","per"],
        ["Διονυσίου","Gen. sg. (2a decl.)","Gen. sg. m.","","Dionís","c-dionis"]
      ],
      notes: ["Ἐρωτηθείς concorda amb Ἀρίστιππος (nominatiu masculí singular): és un participi concertat.","Participi d'aorist passiu: l'acció és anterior a la del verb principal i passiva, «havent estat preguntat».","Ὑπό + genitiu amb un verb en passiva: complement agent, «per Dionís».","D'aquest participi depenen les dues preguntes, 1c i 1d."],
      tr: ["preguntat per Dionís","havent estat preguntat per Dionís","quan Dionís li va preguntar"]
    },
    {
      txt: "διὰ τί οἱ μὲν φιλόσοφοι ἐπὶ τὰς τῶν πλουσίων θύρας ἔρχονται",
      type: ["sub","Sub. interrogativa indirecta"],
      fixat: "Θύρας podria ser genitiu singular, però l'article τάς diu que és acusatiu plural: «les portes».",
      rows: [
        ["διὰ","preposició + ac.","—","CC de causa →","per"],
        ["τί","Nom. / Ac. sg. n. (interrogatiu τίς, τί)","Ac. sg. n.","","què"],
        ["οἱ","Nom. pl. m. (article)","Nom. pl. m.","Subjecte →","els"],
        ["μὲν","partícula","—","","d'una banda"],
        ["φιλόσοφοι","Nom. pl. (2a decl.)","Nom. pl. m.","","filòsofs"],
        ["ἐπὶ","preposició + ac.","—","CC de direcció →","a"],
        ["τὰς","Ac. pl. f. (article)","Ac. pl. f.","","les"],
        ["τῶν","Gen. pl. (article)","Gen. pl. m.","","dels"],
        ["πλουσίων","Gen. pl. (adjectiu substantivat)","Gen. pl. m.","","rics"],
        ["θύρας","Gen. sg. / Ac. pl. (1a decl.)","Ac. pl. f.","","portes"],
        ["ἔρχονται","3a pl. present ind. mitjà (ἔρχομαι)","","Verb","van","",{veu:"deponent",parts:[["ἔρχ","arrel"],["ο","vocal temàtica"],["νται","desinència","3a pl. mitjana"]]}]
      ],
      notes: ["Διὰ τί, «per què» (nota 4), introdueix una interrogativa indirecta: és la pregunta de Dionís i depèn d'ἐρωτηθείς.","Θύρας podria ser genitiu singular, però concorda amb τάς, que només pot ser acusatiu plural.","Τῶν πλουσίων, entre l'article i el nom, és complement del nom de θύρας: «les portes dels rics».","Ἔρχομαι té forma mitjana però significat actiu: «anar»."],
      tr: ["per què els d'una banda filòsofs a les dels rics portes van","per què els filòsofs van a les portes dels rics","per què els filòsofs van a trucar a la porta dels rics"]
    },
    {
      txt: "οἱ δὲ πλούσιοι ἐπὶ τὰς τῶν φιλοσόφων οὐκ ἔρχονται",
      type: ["sub","Sub. interrogativa indirecta (coordinada)"],
      fixat: "Τάς no porta nom: s'hi sobreentén θύρας, «les (portes) dels filòsofs».",
      rows: [
        ["οἱ","Nom. pl. m. (article)","Nom. pl. m.","Subjecte →","els"],
        ["δὲ","partícula","—","","d'altra banda"],
        ["πλούσιοι","Nom. pl. (adjectiu substantivat)","Nom. pl. m.","","rics"],
        ["ἐπὶ","preposició + ac.","—","CC de direcció →","a"],
        ["τὰς","Ac. pl. f. (article)","Ac. pl. f.","","les [portes]"],
        ["τῶν","Gen. pl. (article)","Gen. pl. m.","","dels"],
        ["φιλοσόφων","Gen. pl. (2a decl.)","Gen. pl. m.","","filòsofs"],
        ["οὐκ","adverbi de negació","—","CC de negació","no"],
        ["ἔρχονται","3a pl. present ind. mitjà (ἔρχομαι)","","Verb","van","",{veu:"deponent",parts:[["ἔρχ","arrel"],["ο","vocal temàtica"],["νται","desinència","3a pl. mitjana"]]}]
      ],
      notes: ["És la segona part de la pregunta, coordinada amb 1c per μέν … δέ.","Τάς no porta nom: se sobreentén θύρας, que ja ha sortit a la frase anterior (el·lipsi).","Οὐ pren la forma οὐκ davant de vocal amb esperit suau.","Δέ, «d'altra banda»: fa parella amb el μέν de la frase 1c («d'una banda»). També: en canvi."],
      tr: ["els d'altra banda rics a les dels filòsofs no van","d'altra banda, els rics no van a les dels filòsofs","i, en canvi, els rics no van a casa dels filòsofs"]
    },
    {
      txt: "διότι οἱ μὲν ἴσασιν ταῦτα",
      type: ["sub","Sub. causal"],
      fixat: "Οἱ μέν … οἱ δέ: «els uns… els altres». L'article fa de pronom.",
      rows: [
        ["διότι","conjunció causal","—","Nexe","perquè"],
        ["οἱ","Nom. pl. m. (article amb valor de pronom)","Nom. pl. m.","Subjecte","els uns"],
        ["μὲν","partícula","—","Correlació amb δ᾽ (2c)","d'una banda"],
        ["ἴσασιν","3a pl. perfet ind. actiu (οἶδα), amb valor de present","","Verb","saben","",{parts:[["ἴσ","arrel"],["ασιν","desinència","3a pl. perfet"]]}],
        ["ταῦτα","Nom. / Ac. pl. n. (οὗτος)","Ac. pl. n.","CD (antecedent de ὧν)","aquestes coses"]
      ],
      notes: ["Οἱ μέν … οἱ δέ: «els uns … els altres». Aquí l'article fa de pronom: els uns són els filòsofs, i els altres, els rics.","Οἶδα és un perfet amb significat de present: ἴσασιν, «saben» (nota 6).","Ταῦτα és l'antecedent del relatiu ὧν de la frase 2b."],
      tr: ["perquè els uns d'una banda saben aquestes coses","perquè els uns saben aquestes coses","perquè els filòsofs saben"]
    },
    {
      txt: "ὧν δέονται",
      type: ["sub","Subordinada de relatiu"],
      fixat: "Ὧν va en genitiu perquè δέομαι porta genitiu, encara que en català diem «el que necessiten».",
      rows: [
        ["ὧν","Gen. pl. (relatiu ὅς, ἥ, ὅ)","Gen. pl. n.","Complement de δέονται (genitiu)","de les quals"],
        ["δέονται","3a pl. present ind. mitjà (δέω, δέομαι)","","Verb","necessiten","",{veu:"deponent",parts:[["δέ","arrel"],["ο","vocal temàtica"],["νται","desinència","3a pl. mitjana"]]}]
      ],
      notes: ["Antecedent de ὧν: ταῦτα (neutre plural).","Δέομαι regeix genitiu (nota 7): per això el relatiu va en genitiu, encara que en català diem «el que necessiten»."],
      tr: ["de les quals necessiten","de les quals tenen necessitat","què necessiten"]
    },
    {
      txt: "οἱ δ᾽ οὐκ ἴσασιν",
      type: ["sub","Sub. causal (coordinada)"],
      rows: [
        ["οἱ","Nom. pl. m. (article amb valor de pronom)","Nom. pl. m.","Subjecte","els altres"],
        ["δ᾽","partícula (δέ elidit)","—","Correlació amb μέν (2a)","en canvi"],
        ["οὐκ","adverbi de negació","—","CC de negació","no"],
        ["ἴσασιν","3a pl. perfet ind. actiu (οἶδα), amb valor de present","","Verb","saben","",{parts:[["ἴσ","arrel"],["ασιν","desinència","3a pl. perfet"]]}]
      ],
      notes: ["Se sobreentén el complement de la frase 2a: els rics no saben «què necessiten».","Δ᾽ és δέ amb la vocal elidida davant de vocal."],
      tr: ["els altres en canvi no saben","en canvi, els altres no ho saben","i els rics, no"]
    }
  ],
  umap: [[1,1,1,2,2,2,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,1],[5,5,5,5,5,6,6,7,7,7,7]],
  uvoc: [["Ἀρίστιππος","ὁ","φιλόσοφος","φημί"],["ἐρωτάω","ὑπό","Διονύσιος"],["διά","τίς","ὁ","μέν","φιλόσοφος","ἐπί","πλούσιος","θύρα","ἔρχομαι"],["ὁ","μέν","πλούσιος","ἐπί","φιλόσοφος","οὐ","ἔρχομαι"],["διότι","ὁ","μέν","οἶδα","οὗτος"],["ὅς","δέω"],["ὁ","οὐ","οἶδα"]],
  lab: ["1a","1b","1c","1d","2a","2b","2c"],
  indep: [
    ["Ἀρίστιππος ὁ φιλόσοφος ἔφη.","Ja és una frase independent: només cal ajuntar els dos trossos."],
    ["Ἀρίστιππος ἠρωτήθη ὑπὸ Διονυσίου.","Conjuga el participi amb el mateix subjecte: ἐρωτηθείς passa a ser ἠρωτήθη (aorist passiu), «va ser preguntat»."],
    ["Οἱ φιλόσοφοι ἐπὶ τὰς τῶν πλουσίων θύρας ἔρχονται.","Treu l'interrogatiu διὰ τί i la partícula μέν."],
    ["Οἱ πλούσιοι ἐπὶ τὰς τῶν φιλοσόφων θύρας οὐκ ἔρχονται.","Treu δέ i afegeix el nom que se sobreentén: θύρας."],
    ["Οἱ φιλόσοφοι ἴσασι ταῦτα.","Treu διότι i μέν. Sense μέν, l'article οἱ sol ja no s'entén: aquí feia de pronom, «els uns». Posa-hi el nom a què es refereix: οἱ φιλόσοφοι, «els filòsofs»."],
    ["Οἱ φιλόσοφοι τούτων δέονται.","Canvia el relatiu ὧν pel seu antecedent, en genitiu perquè δέομαι regeix genitiu: τούτων."],
    ["Οἱ πλούσιοι οὐκ ἴσασι ταῦτα.","Treu δ᾽. Sense δ᾽, l'article οἱ sol ja no s'entén: aquí feia de pronom, «els altres». Posa-hi el nom a què es refereix (οἱ πλούσιοι, «els rics») i el complement que se sobreentén."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: conjuga el participi, treu les conjuncions i els interrogatius, canvia el relatiu pel seu antecedent i fes explícit tot el que se sobreentén.",
  otr: ["El filòsof Aristip, quan Dionís li va preguntar per què els filòsofs van a les portes dels rics i, en canvi, els rics no van a les dels filòsofs, va respondre:", "«Perquè els filòsofs saben de què tenen necessitat, i els rics, no.»"],
  fulltr: "El filòsof Aristip, quan Dionís li va preguntar per què els filòsofs van a les portes dels rics i, en canvi, els rics no van a les dels filòsofs, va respondre: «Perquè els filòsofs saben de què tenen necessitat, i els rics, no.»",
  links: {},
  preguntes: [
    {
      num: "A.2", tipus: "Morfologia", punts: 1, frase: "1c",
      enunciat: "Analitza morfològicament els termes següents tal com apareixen al text. Per als noms, pronoms i adjectius, indica'n el gènere, el nombre i el cas, i també el nominatiu singular. Per als verbs, indica la primera persona del singular del present d'indicatiu del verb d'on provenen. A més, per a les formes personals, indica'n la persona, el nombre, el temps, el mode i la veu; per als infinitius, el temps i la veu; i per als participis, el gènere, el nombre, el cas, el temps i la veu: <i>θύρας, ἔρχονται, φιλοσόφων, δέονται</i>.",
      original: "Analice morfológicamente los siguientes términos en la forma en que están usados en el texto. Para los nombres, pronombres y adjetivos, hay que indicar género, número y caso, así como el nominativo singular del término de que se trate. Para los verbos, hay que indicar la primera persona del singular del presente de indicativo del verbo del que proceda. Además, hay que indicar, para las formas personales: persona, número, tiempo, modo y voz; para los infinitivos: tiempo y voz; para los participios: género, número, caso, tiempo y voz (1 punto): <i>θύρας, ἔρχονται, φιλοσόφων, δέονται</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>θύρας</b>: femení, plural, acusatiu. Nominatiu singular: <i>θύρα</i>. (Podria ser genitiu singular, però aquí concorda amb <i>τάς</i>.)</li><li><b>ἔρχονται</b>: 3a persona del plural del present d'indicatiu, veu mitjana. Verb: <i>ἔρχομαι</i>.</li><li><b>φιλοσόφων</b>: masculí, plural, genitiu. Nominatiu singular: <i>φιλόσοφος</i>.</li><li><b>δέονται</b>: 3a persona del plural del present d'indicatiu, veu mitjana. Verb: <i>δέω</i> (en veu mitjana, <i>δέομαι</i>), «necessitar».</li></ul>"
    },
    {
      num: "A.3", tipus: "Sintaxi", punts: 1, frase: "1c",
      enunciat: "Analitza sintàcticament: <i>οἱ μὲν φιλόσοφοι ἐπὶ τὰς τῶν πλουσίων θύρας ἔρχονται, οἱ δὲ πλούσιοι ἐπὶ τὰς τῶν φιλοσόφων οὐκ ἔρχονται</i>.",
      original: "Analice sintácticamente (1 punto): <i>οἱ μὲν φιλόσοφοι ἐπὶ τὰς τῶν πλουσίων θύρας ἔρχονται, οἱ δὲ πλούσιοι ἐπὶ τὰς τῶν φιλοσόφων οὐκ ἔρχονται</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<p>Són <b>dues oracions subordinades interrogatives indirectes</b>, introduïdes per <i>διὰ τί</i> («per què»). Fan de complement directe del participi <i>ἐρωτηθείς</i> i estan <b>coordinades</b> entre elles per la correlació <i>μέν … δέ</i>, amb valor adversatiu.</p><ul><li><b>1a oració</b>: <i>οἱ φιλόσοφοι</i>, subjecte. <i>ἐπὶ τὰς τῶν πλουσίων θύρας</i>, CC de direcció (<i>ἐπί</i> + acusatiu); dins d'aquest complement, <i>τῶν πλουσίων</i> és complement del nom de <i>θύρας</i>. <i>ἔρχονται</i>, verb, nucli del predicat.</li><li><b>2a oració</b>: <i>οἱ πλούσιοι</i>, subjecte. <i>ἐπὶ τὰς τῶν φιλοσόφων</i> [<i>θύρας</i>], CC de direcció, amb el·lipsi de <i>θύρας</i>; <i>τῶν φιλοσόφων</i> n'és el complement del nom. <i>οὐκ</i>, CC de negació. <i>ἔρχονται</i>, verb.</li></ul>"
    },
    {
      num: "A.4", tipus: "Etimologia", punts: 1,
      enunciat: "Busca al text paraules relacionades etimològicament amb les paraules catalanes següents i explica'n el significat a partir de l'etimologia: <i>filantrop, hipotèrmia, epicentre, eufemisme</i>.",
      original: "Busque en el texto palabras relacionadas etimológicamente con las siguientes palabras españolas, y explique el significado de las españolas en relación con su etimología (1 punto): <i>filántropo, hipotermia, epicentro, eufemismo</i>.",
      adaptat: "Enunciat traduït i adaptat: a l'original, les paraules són castellanes (filántropo, hipotermia, epicentro, eufemismo).",
      etims: ["e-philos", "e-anthropos", "e-hypo", "e-thermos", "e-eu", "e-epi", "e-kentron"],
      solucio: "<ul><li><b>filantrop</b>: <i>φιλόσοφος</i> (<i>φιλ-</i>, de <i>φίλος</i>, «que estima»). Amb <i>ἄνθρωπος</i>, «ésser humà»: persona que estima els altres i els ajuda.</li><li><b>hipotèrmia</b>: <i>ὑπό</i>, «sota». Amb <i>θερμός</i>, «calent»: temperatura del cos per sota de la normal.</li><li><b>epicentre</b>: <i>ἐπί</i>, «sobre». Amb <i>κέντρον</i>, «centre»: punt de la superfície situat just a sobre del focus d'un terratrèmol.</li><li><b>eufemisme</b>: <i>ἔφη</i>, de <i>φημί</i>, «dir». Amb <i>εὖ</i>, «bé»: manera suau, «ben dita», d'expressar una cosa desagradable.</li></ul>"
    }
  ]
});
