/* El llop i el lleó — Grec
   Font: PAU 2025-2026 (ordinària), Universidad de Castilla-La Mancha, Griego II, text d'Isop. Adaptat d'Isop, Faules (ed. Chambry)
   L'examen escriu «πρὸβατον» (amb accent greu) a la segona aparició: aquí es corregeix a «πρόβατον».
   Format: vegeu README.md */
registraText({
  id: "isop-llop",
  autor: "Isop",
  prova: "PAU 2026 · Castella-la Manxa",
  nivell: "pau",  // inici | mitja | pau
  lang: "Grec",
  title: "El llop i el lleó",
  source: "PAU 2025-2026 (ordinària), Universidad de Castilla-La Mancha, Griego II, text d'Isop. Adaptat d'Isop, Faules (ed. Chambry)",
  sourceLink: "c-isop",
  context: "Un llop roba una ovella, però un lleó li la pren. El llop es queixa que és una injustícia, i el lleó li respon amb una pregunta. És una faula d'Isop: una història breu amb animals que fa pensar en les persones.",
  notes: ["ἀφεῖλε: aorist d'ἀφαιρέω.","σταθείς: participi d'aorist passiu del verb ἵστημι.","ἀφείλου: segona persona del singular de l'aorist d'indicatiu mitjà del verb ἀφαιρέω."],
  text: [
    [["Λύκος"],["ποτὲ"],["ἄρας","s"],["πρόβατον"],["ἐκ"],["ποίμνης"],["ἐκόμιζεν","v"],["εἰς"],["κοίτην."]],
    [["Λέων"],["δὲ","p"],["αὐτῷ"],["συναντήσας","s"],["ἀφεῖλε","v"],["τὸ"],["πρόβατον."]],
    [["Ὁ"],["δὲ","p"],["πόρρωθεν"],["σταθεὶς","s"],["εἶπεν·","v"],["«Ἀδίκως"],["ἀφείλου","v"],["τὸ"],["ἐμόν»."]],
    [["Ὁ"],["δὲ","p"],["λέων"],["γελάσας","s"],["ἔφη·","v"],["«Σοὶ"],["γὰρ"],["δικαίως"],["ὑπὸ"],["φίλου"],["ἐδόθη;»","v"]]
  ],
  sepnotes: [
    "<b>Verbs conjugats</b> (subratllats): ἐκόμιζεν, ἀφεῖλε, εἶπεν, ἀφείλου, ἔφη, ἐδόθη. Sis verbs, i a més quatre participis: ἄρας, συναντήσας, σταθείς, γελάσας.",
    "<b>ἄρας, συναντήσας, σταθείς, γελάσας</b>: participis concertats amb el subjecte de cada oració. Cadascun forma una frase simple.",
    "<b>δέ</b>: enllaça cada oració amb l'anterior. No separa frases dins de l'oració.",
    "<b>Les cometes</b>: el que diuen el llop i el lleó va en estil directe. Cada parlament és una frase a part.",
    "<b>γάρ</b>: aquí no és «perquè». Dins d'una pregunta, la reforça: «doncs», «és que…». No separa res."
  ],
  vocab: [
    ["λύκος, -ου ὁ","llop", ["e-lykos"]],
    ["ποτέ","adv. una vegada. També: un cop, una vegada"],
    ["αἴρω","agafar. També: aixecar, endur-se"],
    ["πρόβατον, -ου τό","ovella. També: bestiar (oví)"],
    ["ἐκ, ἐξ","prep. + gen. de. També: des de"],
    ["ποίμνη, -ης ἡ","ramat"],
    ["κομίζω","portar. També: endur-se"],
    ["εἰς","prep. + ac. a. També: cap a"],
    ["κοίτη, -ης ἡ","cau. També: jaç, llit"],
    ["λέων, -οντος ὁ","lleó"],
    ["δέ","partícula i. També: però"],
    ["αὐτός, -ή, -ό","ell, ella; mateix", ["e-autos"]],
    ["συναντάω","trobar-se (amb algú: + dat.). També: sortir al pas"],
    ["ἀφαιρέω","prendre; en veu mitjana: prendre (per a si). També: arrabassar"],
    ["ὁ, ἡ, τό","article; ὁ δέ, ἡ δέ…: i ell, i ella…"],
    ["πόρρωθεν","adv. de lluny"],
    ["ἵστημι","posar dret; en passiva: aturar-se. També: quedar-se dret"],
    ["λέγω","dir; aorist: εἶπον"],
    ["ἀδίκως","adv. injustament", ["e-dike"]],
    ["ἐμός, -ή, -όν","meu; τὸ ἐμόν: el que és meu"],
    ["γελάω","riure"],
    ["φημί","dir", ["e-phemi"]],
    ["σύ","pron. tu"],
    ["γάρ","partícula perquè; en una pregunta: doncs. També: és que"],
    ["δικαίως","adv. justament. També: amb justícia, legítimament", ["e-dike"]],
    ["ὑπό","prep. + gen. per (agent). També: sota", ["e-hypo"]],
    ["φίλος, -ου ὁ","amic", ["e-philos"]],
    ["δίδωμι","donar"]
  ],
  units: [
    {
      txt: "Λύκος ποτὲ … ἐκόμιζεν εἰς κοίτην",
      type: ["princ","Principal"],
      fixat: "Ἐκόμιζεν és imperfet: «portava». El seu CD, πρόβατον, és a la frase del participi.",
      rows: [
        ["Λύκος","Nom. sg. (2a decl.)","Nom. sg. m.","Subjecte","llop"],
        ["ποτὲ","adverbi (enclític)","—","CC de temps","una vegada"],
        ["ἐκόμιζεν","3a sg. imperfet ind. actiu (κομίζω)","","Verb","portava","",{parts:[["ἐ","augment"],["κομίζ","arrel","tema de present"],["ε","vocal temàtica"],["ν","desinència","3a sg. (amb ν efelcística)"]]}],
        ["εἰς","preposició + ac.","—","CC de direcció →","cap a"],
        ["κοίτην","Ac. sg. (1a decl.)","Ac. sg. f.","","cau"]
      ],
      notes: ["És l'oració principal, partida pel participi ἄρας i el seu complement.","Λύκος no porta article: «un llop». El grec no té article indeterminat.","Ἐκόμιζεν és un imperfet: l'acció dura. El llop «portava» l'ovella, i és llavors quan apareix el lleó.","El complement directe d'ἐκόμιζεν és πρόβατον, que ja ha sortit amb el participi. El grec no el repeteix; en català hi posem un pronom: «la portava».","Κοίτη és el lloc on es jeu: per a una persona, el llit; per a un animal, el jaç o el cau.","A la traducció ajustada afegim el pronom «la» i l'article: «la portava cap al cau»."],
      tr: ["Llop una vegada portava cap a cau","Una vegada un llop la portava cap al cau","Una vegada, un llop se l'enduia cap al seu cau"]
    },
    {
      txt: "ἄρας πρόβατον ἐκ ποίμνης",
      type: ["part","Participi concertat"],
      fixat: "Ἄρας és l'aorist d'αἴρω: la σ ha caigut. «Havent agafat».",
      rows: [
        ["ἄρας","Nom. sg. m. (participi aorist actiu d'αἴρω)","Nom. sg. m.","Participi concertat amb Λύκος","havent agafat","g-partgr",{parts:[["ἄρ","arrel","arrel (ἀρ-)"],["ας","temps","aorist sigmàtic (la σ ha caigut)"]]}],
        ["πρόβατον","Nom. / Ac. / Voc. sg. (2a decl.)","Ac. sg. n.","CD","ovella"],
        ["ἐκ","preposició + gen.","—","CC de lloc (d'on) →","de"],
        ["ποίμνης","Gen. sg. (1a decl.)","Gen. sg. f.","","ramat"]
      ],
      notes: ["Ἄρας concorda amb Λύκος (nominatiu masculí singular): és un participi concertat.","Participi d'aorist: l'acció és anterior a la del verb principal. Primer agafa l'ovella, després se l'endú.","Ἄρας és l'aorist d'αἴρω (ἦρα). Davant de líquida (ρ), la σ de l'aorist cau i la vocal s'allarga: per això no veiem la σ.","Πρόβατον és neutre en grec, però en català és «ovella», femení. Per això, després, diem «la portava»."],
      tr: ["havent agafat ovella de ramat","havent agafat una ovella d'un ramat","després d'agafar una ovella d'un ramat"]
    },
    {
      txt: "Λέων δὲ … ἀφεῖλε τὸ πρόβατον",
      type: ["princ","Principal"],
      fixat: "Ἀφεῖλε és l'aorist d'ἀφαιρέω, fet amb una altra arrel: busca'l per ἀφαιρέω.",
      rows: [
        ["Λέων","Nom. sg. (3a decl.)","Nom. sg. m.","Subjecte","lleó"],
        ["δὲ","partícula","—","Nexe","i"],
        ["ἀφεῖλε","3a sg. aorist ind. actiu (ἀφαιρέω)","","Verb","va prendre","",{parts:[["ἀφ","preverbi","","ἀπό, «des de»"],["εῖλ","arrel","augment + arrel d'aorist (ἑλ-)"],["ε","desinència","3a sg."]]}],
        ["τὸ","Nom. / Ac. sg. n. (article)","Ac. sg. n.","CD →","l'"],
        ["πρόβατον","Nom. / Ac. / Voc. sg. (2a decl.)","Ac. sg. n.","","ovella"]
      ],
      notes: ["Δέ enllaça amb l'oració anterior i canvia de personatge: entra el lleó.","Ἀφεῖλε és l'aorist d'ἀφαιρέω (nota 1). L'aorist es fa amb una altra arrel, ἑλ- (εἷλον), i l'augment s'hi fon: ε + ἑ → εἱ. La π d'ἀπό es fa φ davant de l'esperit aspre.","Ara πρόβατον porta article: «l'ovella», la que ja coneixem.","En català cal dir a qui la pren: «li va prendre». El grec no ho diu, perquè ja s'entén per αὐτῷ."],
      tr: ["Lleó i va prendre l'ovella","I un lleó li va prendre l'ovella","Però un lleó li va prendre l'ovella"]
    },
    {
      txt: "αὐτῷ συναντήσας",
      type: ["part","Participi concertat"],
      fixat: "Συναντάω porta datiu: «trobar-se amb algú». Αὐτῷ és el llop.",
      rows: [
        ["αὐτῷ","Dat. sg. m. / n. (αὐτός, -ή, -ό)","Dat. sg. m.","Complement de συναντήσας","amb ell"],
        ["συναντήσας","Nom. sg. m. (participi aorist actiu de συναντάω)","Nom. sg. m.","Participi concertat amb Λέων","havent-se trobat","g-partgr",{parts:[["συν","preverbi","","σύν, «amb»"],["αντή","arrel","arrel allargada"],["σ","temps","aorist"],["ας","desinència","participi nom. sg. m."]]}]
      ],
      notes: ["Συναντήσας concorda amb Λέων: participi concertat.","Συναντάω porta datiu: «trobar-se amb algú». Αὐτῷ és el llop.","Participi d'aorist: primer el lleó es troba amb el llop, després li pren l'ovella."],
      tr: ["amb ell havent-se trobat","havent-se trobat amb ell","que li va sortir al pas"]
    },
    {
      txt: "Ὁ δὲ … εἶπεν",
      type: ["princ","Principal"],
      fixat: "Ὁ δέ a principi d'oració: «i ell». Canvia qui parla.",
      rows: [
        ["Ὁ","Nom. sg. m. (article amb valor de pronom)","Nom. sg. m.","Subjecte","ell"],
        ["δὲ","partícula","—","Nexe","i"],
        ["εἶπεν","3a sg. aorist ind. actiu (λέγω)","","Verb","va dir","",{parts:[["εἶπ","arrel","augment + arrel d'aorist (ἐπ-)"],["ε","vocal temàtica"],["ν","desinència","3a sg. (amb ν efelcística)"]]}]
      ],
      notes: ["Ὁ δέ a l'inici d'una oració: l'article fa de pronom i indica canvi de subjecte. Ara parla el llop: «i ell».","Εἶπον és l'aorist que fa servir λέγω, «dir»: una altra arrel.","El que diu (3c) va en estil directe."],
      tr: ["ell i va dir","i ell va dir","I el llop va dir"]
    },
    {
      txt: "πόρρωθεν σταθεὶς",
      type: ["part","Participi concertat"],
      fixat: "Σταθείς és d'ἵστημι en passiva: «aturar-se».",
      rows: [
        ["πόρρωθεν","adverbi de lloc","—","CC de lloc","de lluny"],
        ["σταθεὶς","Nom. sg. m. (participi aorist passiu d'ἵστημι)","Nom. sg. m.","Participi concertat amb ὁ","havent-se aturat","g-partgr",{veu:"mitjana",veuNota:"la forma és d'aorist passiu (amb -θη-, aquí -θει-), però el sentit no és passiu: «aturar-se», «quedar-se dret».",parts:[["στα","arrel","arrel breu (στα-)"],["θ","temps","aorist passiu (-θη-)"],["εὶς","desinència","participi nom. sg. m."]]}]
      ],
      notes: ["Σταθείς concorda amb ὁ (el llop): participi concertat.","És un participi d'aorist passiu d'ἵστημι (nota 2). Ἵστημι vol dir «posar dret»; en passiva, «posar-se dret», «aturar-se».","Πόρρωθεν vol dir «des de lluny»: el llop parla a una distància prudent. No s'atreveix a acostar-se al lleó."],
      tr: ["de lluny havent-se aturat","havent-se aturat de lluny","aturant-se a una distància prudent"]
    },
    {
      txt: "Ἀδίκως ἀφείλου τὸ ἐμόν",
      type: ["princ","Principal (estil directe)"],
      fixat: "Ἀφείλου és 2a persona: el llop parla al lleó, «m'has pres».",
      rows: [
        ["Ἀδίκως","adverbi (d'ἄδικος, «injust»)","—","CC de manera","injustament"],
        ["ἀφείλου","2a sg. aorist ind. mitjà (ἀφαιρέω)","","Verb","vas prendre","",{veu:"mitjana",parts:[["ἀφ","preverbi","","ἀπό, «des de»"],["είλ","arrel","augment + arrel d'aorist (ἑλ-)"],["ου","desinència","2a sg. mitjana (ε + σο)"]]}],
        ["τὸ","Nom. / Ac. sg. n. (article)","Ac. sg. n.","CD →","el"],
        ["ἐμόν","Nom. / Ac. sg. n. (possessiu ἐμός)","Ac. sg. n.","","meu"]
      ],
      notes: ["Ἀφείλου és la 2a persona de l'aorist mitjà d'ἀφαιρέω (nota 3): «tu vas prendre». La -ου ve de -ε-σο: la σ cau entre vocals i les vocals es contrauen.","Veu mitjana: el lleó pren l'ovella per a ell mateix.","Τὸ ἐμόν: l'article substantiva el possessiu neutre, «el que és meu». El llop parla com si l'ovella fos seva.","Ἀδίκως va al principi perquè és la paraula important: la queixa del llop és que és injust.","A la traducció ajustada, l'aorist passa a perfet («m'has pres»), que és el que diem en català per a una acció que acaba de passar."],
      tr: ["Injustament vas prendre el meu","Injustament m'has pres el que és meu","M'has pres el que és meu, i això no és just"]
    },
    {
      txt: "Ὁ δὲ λέων … ἔφη",
      type: ["princ","Principal"],
      rows: [
        ["Ὁ","Nom. sg. m. (article)","Nom. sg. m.","Subjecte →","el"],
        ["δὲ","partícula","—","Nexe","i"],
        ["λέων","Nom. sg. (3a decl.)","Nom. sg. m.","","lleó"],
        ["ἔφη","3a sg. imperfet ind. actiu (φημί)","","Verb","va dir","",{parts:[["ἔ","augment"],["φη","arrel","arrel llarga (φη-)"]]}]
      ],
      notes: ["Ara δέ porta l'article seguit del nom: ὁ δὲ λέων, «i el lleó». Torna a canviar qui parla.","Ἔφη és la forma de passat de φημί, «dir». Formalment és un imperfet, però s'usa com a aorist: «va dir».","Φημί és un verb atemàtic: la desinència s'afegeix directament a l'arrel, sense vocal temàtica."],
      tr: ["El i lleó va dir","I el lleó va dir","I el lleó va contestar"]
    },
    {
      txt: "γελάσας",
      type: ["part","Participi concertat"],
      rows: [
        ["γελάσας","Nom. sg. m. (participi aorist actiu de γελάω)","Nom. sg. m.","Participi concertat amb λέων","havent rigut","g-partgr",{parts:[["γελά","arrel"],["σ","temps","aorist"],["ας","desinència","participi nom. sg. m."]]}]
      ],
      notes: ["Γελάσας concorda amb λέων: participi concertat.","Participi d'aorist: primer riu, després parla. En català és més natural la simultaneïtat: «rient».","El riure del lleó ja és mitja resposta: es burla de la queixa del llop."],
      tr: ["havent rigut","havent rigut","rient"]
    },
    {
      txt: "Σοὶ γὰρ δικαίως ὑπὸ φίλου ἐδόθη;",
      type: ["princ","Principal (estil directe, interrogativa)"],
      fixat: "El signe ; és l'interrogant grec: és una pregunta.",
      rows: [
        ["Σοὶ","Dat. sg. (pronom personal de 2a pers.)","Dat. sg.","CI","a tu"],
        ["γὰρ","partícula","—","Reforç de la pregunta","doncs"],
        ["δικαίως","adverbi (de δίκαιος, «just»)","—","CC de manera","justament"],
        ["ὑπὸ","preposició + gen.","—","Complement agent →","per"],
        ["φίλου","Gen. sg. (2a decl.)","Gen. sg. m.","","amic"],
        ["ἐδόθη","3a sg. aorist ind. passiu (δίδωμι)","","Verb","va ser donada","",{veu:"passiva-aorist",parts:[["ἐ","augment"],["δό","arrel","arrel breu (δο-)"],["θη","temps","aorist passiu"]]}]
      ],
      notes: ["És una pregunta: ho marca el signe ; que, en grec, és el nostre interrogant.","El subjecte d'ἐδόθη és l'ovella (πρόβατον), que no es repeteix. En català, «va ser donada», en femení, perquè «ovella» és femení.","Ὑπό + genitiu amb un verb en passiva: complement agent, «per un amic».","Δικαίως respon a l'ἀδίκως del llop: el lleó li retorna la paraula. Tampoc el llop no havia obtingut l'ovella amb justícia.","En català, «justament» també vol dir «precisament». Aquí vol dir «amb justícia». També: amb justícia, legítimament.","Γάρ dins d'una pregunta no és causal: dona un to de sorpresa o d'ironia. També: és que, que potser.","Pregunta retòrica: el lleó no espera resposta. Vol dir que el llop també l'havia robada."],
      tr: ["A tu doncs justament per un amic va ser donada?","Doncs a tu et va ser donada justament per un amic?","Que potser a tu te la va donar honradament un amic?"]
    }
  ],
  umap: [[1,1,2,2,2,2,1,1,1],[3,3,4,4,3,3,3],[5,5,6,6,5,7,7,7,7],[8,8,8,9,8,10,10,10,10,10,10]],
  uvoc: [["λύκος","ποτέ","κομίζω","εἰς","κοίτη"],["αἴρω","πρόβατον","ἐκ","ποίμνη"],["λέων","δέ","ἀφαιρέω","ὁ","πρόβατον"],["αὐτός","συναντάω"],["ὁ","δέ","λέγω"],["πόρρωθεν","ἵστημι"],["ἀδίκως","ἀφαιρέω","ὁ","ἐμός"],["ὁ","δέ","λέων","φημί"],["γελάω"],["σύ","γάρ","δικαίως","ὑπό","φίλος","δίδωμι"]],
  lab: ["1a","1b","2a","2b","3a","3b","3c","4a","4b","4c"],
  indep: [
    ["Λύκος ποτὲ πρόβατον εἰς κοίτην ἐκόμιζεν.","Ajunta els dos trossos de la principal i fes explícit el complement directe: πρόβατον."],
    ["Λύκος πρόβατον ἐκ ποίμνης ἦρεν.","Conjuga el participi amb el mateix subjecte: ἄρας passa a ser ἦρε, «va agafar»."],
    ["Λέων ἀφεῖλε τὸ πρόβατον.","Treu δέ i ajunta els trossos."],
    ["Λέων τῷ λύκῳ συνήντησεν.","Conjuga el participi i canvia αὐτῷ pel nom a què es refereix: συναντήσας passa a ser συνήντησε, «es va trobar», i αὐτῷ, τῷ λύκῳ."],
    ["Ὁ λύκος εἶπεν.","Treu δέ. Sense δέ, l'article ὁ ha de dur el nom: ὁ λύκος."],
    ["Ὁ λύκος πόρρωθεν ἐστάθη.","Conjuga el participi: σταθείς passa a ser ἐστάθη, «es va aturar»."],
    ["Ἀδίκως ἀφείλου τὸ ἐμόν.","Ja és una frase independent."],
    ["Ὁ λέων ἔφη.","Treu δέ i ajunta els trossos."],
    ["Ὁ λέων ἐγέλασεν.","Conjuga el participi: γελάσας passa a ser ἐγέλασε, «va riure»."],
    ["Σοὶ δικαίως ὑπὸ φίλου ἐδόθη τὸ πρόβατον;","Treu γάρ i fes explícit el subjecte: τὸ πρόβατον."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: conjuga els participis, treu les partícules i canvia els pronoms pel nom a què es refereixen.",
  otr: ["Una vegada, un llop, després d'agafar una ovella d'un ramat, la portava cap al cau.", "I un lleó, que es va trobar amb ell, li va prendre l'ovella.", "I el llop, després d'aturar-se lluny, va dir: «Injustament m'has pres el que és meu.»", "I el lleó, rient, va dir: «I a tu, potser te la va donar justament un amic?»"],
  fulltr: "Una vegada, un llop, després d'agafar una ovella d'un ramat, la portava cap al cau. I un lleó, que es va trobar amb ell, li va prendre l'ovella. I el llop, després d'aturar-se lluny, va dir: «Injustament m'has pres el que és meu.» I el lleó, rient, va dir: «I a tu, potser te la va donar justament un amic?»",
  links: {},
  preguntes: [
    {
      num: "2", tipus: "Sintaxi", punts: 1, frase: "1a",
      enunciat: "Analitza sintàcticament el fragment següent del text que has triat per traduir: <i>Λύκος ποτὲ ἄρας πρόβατον ἐκ ποίμνης ἐκόμιζεν εἰς κοίτην. Λέων δὲ αὐτῷ συναντήσας ἀφεῖλε τὸ πρόβατον.</i>",
      original: "Analiza sintácticamente el siguiente fragmento del texto que has elegido para traducir: <i>Λύκος ποτὲ ἄρας πρόβατον ἐκ ποίμνης ἐκόμιζεν εἰς κοίτην. Λέων δὲ αὐτῷ συναντήσας ἀφεῖλε τὸ πρὸβατον.</i>",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<p>Dues oracions coordinades per <i>δέ</i>, cadascuna amb un participi concertat.</p><ul><li><b>1a oració</b> (principal): subjecte <i>Λύκος</i>; CC de temps <i>ποτέ</i>; verb <i>ἐκόμιζεν</i> (imperfet); CC de direcció <i>εἰς κοίτην</i>. El complement directe no es repeteix: és <i>πρόβατον</i>.<ul><li>Participi concertat <i>ἄρας</i>, en nominatiu masculí singular, concertat amb <i>Λύκος</i>. Té de CD <i>πρόβατον</i> i de CC de lloc (d'on) <i>ἐκ ποίμνης</i>. Valor temporal, d'anterioritat.</li></ul></li><li><b>2a oració</b>, coordinada copulativa per <i>δέ</i>: subjecte <i>Λέων</i>; verb <i>ἀφεῖλε</i> (aorist); CD <i>τὸ πρόβατον</i>.<ul><li>Participi concertat <i>συναντήσας</i>, concertat amb <i>Λέων</i>. Porta un complement en datiu, <i>αὐτῷ</i> (el llop), que demana el verb <i>συναντάω</i>. Valor temporal, d'anterioritat.</li></ul></li></ul>"
    },
    {
      num: "3", tipus: "Morfologia", punts: 1, frase: "1a",
      enunciat: "Analitza morfològicament els termes següents del text que has triat per traduir: <i>πρόβατον, ποίμνης, ἐκόμιζεν, κοίτην</i>.",
      original: "Analiza morfológicamente los siguientes términos que aparecen en el texto que has elegido para traducir: <i>πρόβατον, ποίμνης, ἐκόμιζεν, κοίτην</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>πρόβατον</b>: neutre, singular, acusatiu (fora de context, també nominatiu o vocatiu). Nominatiu singular: <i>πρόβατον</i> (2a declinació).</li><li><b>ποίμνης</b>: femení, singular, genitiu. Nominatiu singular: <i>ποίμνη</i> (1a declinació).</li><li><b>ἐκόμιζεν</b>: 3a persona del singular de l'imperfet d'indicatiu, veu activa. Verb: <i>κομίζω</i>.</li><li><b>κοίτην</b>: femení, singular, acusatiu. Nominatiu singular: <i>κοίτη</i> (1a declinació).</li></ul>"
    },
    {
      num: "4.1", tipus: "Etimologia", punts: 1,
      enunciat: "Escriu almenys una paraula en català relacionada etimològicament amb cadascun d'aquests termes grecs, segons el text que has triat per traduir: <i>αὐτῷ, ἔφη (φημί), ὑπό, φίλου</i>.",
      original: "Escribe al menos una palabra en español relacionada etimológicamente con cada uno de los siguientes términos griegos en función del texto elegido para traducir: <i>αὐτῷ, ἔφη (φημί), ὑπὸ, φίλου</i>.",
      adaptat: "Enunciat traduït de l'original en castellà. L'original demana paraules en castellà; aquí, en català.",
      etims: ["e-autos","e-phemi","e-hypo","e-philos"],
      solucio: "<ul><li><b>αὐτῷ</b> (<i>αὐτός</i>, «mateix»): autonomia, automòbil, autògraf.</li><li><b>ἔφη</b> (<i>φημί</i>, «dir»): profeta, eufemisme, afàsia.</li><li><b>ὑπό</b> («sota»): hipòtesi, hipotens.</li><li><b>φίλου</b> (<i>φίλος</i>, «amic»): filosofia, filantrop, bibliòfil.</li></ul>"
    },
    {
      num: "4.2", tipus: "Etimologia", punts: 1,
      enunciat: "Indica les paraules del text que has triat per traduir que estan relacionades etimològicament amb les paraules catalanes següents, i explica el significat d'aquestes paraules a partir de la seva etimologia: <i>licantrop, sindicat</i>.",
      original: "Indica las palabras del texto que has elegido para traducir que están relacionadas etimológicamente con las siguientes palabras españolas y explica el significado de las palabras españolas en relación con su etimología: <i>Licántropo, sindicato</i>.",
      adaptat: "Enunciat traduït de l'original en castellà. L'original dona les paraules en castellà («licántropo», «sindicato»); aquí, en català.",
      etims: ["e-lykos","e-anthropos","e-syn","e-dike"],
      solucio: "<ul><li><b>licantrop</b>: de <i>λύκος</i> (al text, <i>Λύκος</i>), «llop», i <i>ἄνθρωπος</i>, «home». És l'home llop: la persona que, segons la llegenda, es transforma en llop, o que creu que s'hi transforma.</li><li><b>sindicat</b>: de <i>σύν</i>, «amb», i <i>δίκη</i>, «justícia, judici» (al text, <i>ἀδίκως</i> i <i>δικαίως</i>). El <i>σύνδικος</i> era qui assistia algú en un judici, el seu defensor; d'aquí <i>síndic</i>. Un sindicat és una associació que defensa els interessos dels seus membres, sobretot dels treballadors.</li></ul>"
    }
  ]
});
