/* Coriolà contra Roma — Llatí
   Font: PAU 2025-2026 (convocatòria extraordinària), Universidad Pública de Navarra, Latín II, text A. Adaptat d'Eutropi, Breviari 1.15
   Format: vegeu README.md */
registraText({
  id: "eutropi-coriola",
  autor: "Eutropi",
  prova: "PAU 2026 · Navarra",
  nivell: "pau",  // inici | mitja | pau
  lang: "Llatí",
  title: "Coriolà contra Roma",
  source: "PAU 2025-2026 (convocatòria extraordinària), Universidad Pública de Navarra, Latín II, text A. Adaptat d'Eutropi, Breviari 1.15",
  sourceLink: "c-eutropi",
  context: "Divuit anys després de l'expulsió dels reis, cap al 491 aC. Quint Marci, un general romà que havia conquerit la ciutat volsca de Corioli (d'aquí el seu sobrenom, Coriolà), és desterrat de Roma i es passa als seus antics enemics, els volscs. És una història de la Roma arcaica que els historiadors consideren en bona part llegendària.",
  notes: ["Q. Marcius, -ii: Quint Marci.","Corioli, -orum (pl.): Corioli, ciutat dels volscs.","Volsci, -orum (pl.): els volscs, poble del Laci.","contendo, contendi, contentum: dirigir-se.","auxilia, -orum (pl.): tropes auxiliars.","usque ad (+ ac.): fins a.","accedo, accessi, accessum: acostar-se.","Veturia, -ae: Vetúria. Volumnia, -ae: Volúmnia.","superatus, -a, -um: participi de perfet de supero, «vèncer».","removeo, removi, remotum: retirar."],
  text: [
    [["Octavo"],["decimo"],["anno"],["Q."],["Marcius,"],["qui","s"],["Coriolos"],["ceperat,","v"],["ad"],["ipsos"],["Volscos"],["contendit","v"],["et","p"],["auxilia"],["contra"],["Romanos"],["accepit.","v"]],
    [["Romanos"],["saepe"],["vicit","v"],["et","p"],["usque"],["ad"],["urbem"],["fere"],["accessit.","v"]],
    [["Cum","s"],["ad"],["eum"],["mater"],["Veturia"],["et"],["uxor"],["Volumnia"],["ex"],["urbe"],["venissent,","v"],["earum"],["fletu"],["et"],["precatione"],["superatus","s"],["removit","v"],["exercitum."]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): ceperat, contendit, accepit, vicit, accessit, venissent, removit. Set verbs: set frases.","<b>Participi</b>: superatus, «vençut». Concorda amb el subjecte de removit (Marci) i forma una frase més: vuit frases en total.","<b>qui</b>: relatiu. Obre una subordinada de relatiu; el seu antecedent és <i>Q. Marcius</i>.","<b>et</b> (oracions 1 i 2): coordina dos verbs que tenen el mateix subjecte, Marci. Els <i>et</i> de l'oració 3 no separen frases: uneixen dues persones (<i>mater … et uxor</i>) i dos noms (<i>fletu et precatione</i>).","<b>Cum</b> + subjuntiu (venissent): conjunció, «quan». Obre una subordinada."],
  vocab: [
    ["octauus, -a, -um","vuitè; octauus decimus: divuitè"],
    ["decimus, -a, -um","desè"],
    ["annus, -i","m. any"],
    ["Q.","abreviatura de Quintus: Quint"],
    ["Marcius, -ii","m. Marci"],
    ["qui, quae, quod","pron. rel. el qual, la qual, que"],
    ["Corioli, -orum","m. pl. Corioli"],
    ["capio, -is, -ere, cepi, captum","prendre. També: conquerir"],
    ["ad","prep. + ac. a. També: cap a; usque ad: fins a"],
    ["ipse, ipsa, ipsum","mateix"],
    ["Volsci, -orum","m. pl. volscs"],
    ["contendo, -is, -ere, -tendi, -tentum","dirigir-se"],
    ["et","conj. i"],
    ["auxilia, -orum","n. pl. tropes auxiliars"],
    ["contra","prep. + ac. contra"],
    ["Romani, -orum","m. pl. romans"],
    ["accipio, -is, -ere, -cepi, -ceptum","rebre", ["e-capio"]],
    ["saepe","adv. sovint"],
    ["uinco, -is, -ere, uici, uictum","vèncer"],
    ["usque","adv. fins; usque ad: fins a"],
    ["urbs, urbis","f. ciutat; aquí: Roma"],
    ["fere","adv. gairebé"],
    ["accedo, -is, -ere, -cessi, -cessum","acostar-se"],
    ["cum","conj. + subj. quan. També: com que"],
    ["is, ea, id","ell, ella"],
    ["mater, -tris","f. mare"],
    ["Veturia, -ae","f. Vetúria"],
    ["uxor, -oris","f. esposa"],
    ["Volumnia, -ae","f. Volúmnia"],
    ["ex, e","prep. + abl. de"],
    ["uenio, -is, -ire, ueni, uentum","venir"],
    ["fletus, -us","m. plor. També: llàgrimes"],
    ["precatio, -onis","f. súplica"],
    ["supero, -as, -are, -aui, -atum","vèncer. També: superar"],
    ["remoueo, -es, -ere, -moui, -motum","retirar", ["e-moueo"]],
    ["exercitus, -us","m. exèrcit"]
  ],
  units: [
    {
      txt: "Octavo decimo anno Q. Marcius … ad ipsos Volscos contendit",
      type: ["princ","Principal"],
      fixat: "<i>Q.</i> és l'abreviatura de <i>Quintus</i>. I la relativa talla la frase: el subjecte és <i>Q. Marcius</i> i el seu verb, uns quants mots més enllà, és <i>contendit</i>.",
      rows: [
        ["Octavo","Dat. / Abl. sg. m. / n.","Abl. sg. m.","CC de temps →","divuitè"],
        ["decimo","Dat. / Abl. sg. m. / n.","Abl. sg. m.","",""],
        ["anno","Dat. / Abl. sg.","Abl. sg. m.","","l'any"],
        ["Q.","abreviatura (Quintus)","Nom. sg. m.","Subjecte →","Quint"],
        ["Marcius","Nom. sg.","Nom. sg. m.","","Marci","c-coriola"],
        ["ad","preposició + ac.","—","CC de lloc (direcció) →","a"],
        ["ipsos","Ac. pl. m.","Ac. pl. m.","","mateixos"],
        ["Volscos","Ac. pl.","Ac. pl. m.","","els volscs","c-volscs"],
        ["contendit","3a sg. ind. actiu: present o perfet (contendo)","","Verb","es va dirigir","g-compostos",{parts:[["con","preverbi","","cum, «amb»"],["tend","arrel"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Octavo decimo són dos ordinals que fan un sol número: «vuitè desè», és a dir, «divuitè». Concorden amb anno.","Anno, en ablatiu i sense preposició, és un ablatiu de temps: diu quan passa. El text original d'Eutropi deia «l'any divuitè després de l'expulsió dels reis».","Ad ipsos Volscos: «als mateixos volscs», és a dir, precisament al poble que ell havia vençut a Corioli.","Contendit pot ser present o perfet; en una narració en passat, com aquesta, és perfet."],
      tr: ["L'any divuitè Quint Marci … als mateixos volscs es va dirigir","L'any divuitè, Quint Marci … es va dirigir als mateixos volscs"]
    },
    {
      txt: "qui Coriolos ceperat",
      type: ["sub","Subordinada de relatiu"],
      fixat: "<i>Coriolos</i> és el nom d'una ciutat que en llatí va en plural (<i>Corioli, -orum</i>), com <i>castra</i>. En català, un sol nom: Corioli.",
      rows: [
        ["qui","Nom. sg. m. / Nom. pl. m.","Nom. sg. m.","Subjecte","el qual","g-relatiu"],
        ["Coriolos","Ac. pl.","Ac. pl. m.","CD","Corioli","c-coriola"],
        ["ceperat","3a sg. plusquamperfet ind. actiu (capio)","","Verb","havia pres","",{parts:[["cep","arrel","arrel de perfet"],["era","temps","plusquamperfet"],["t","desinència","3a sg."]]}]
      ],
      notes: ["Qui és masculí singular perquè el seu antecedent és Q. Marcius.","Ceperat és plusquamperfet: l'acció és anterior a la del verb principal (primer va prendre Corioli; després es va passar als volscs).","D'aquesta victòria li ve el sobrenom: Coriolà (Coriolanus), «el de Corioli»."],
      tr: ["el qual Corioli havia pres","que havia pres Corioli"]
    },
    {
      txt: "et auxilia contra Romanos accepit",
      type: ["princ","Coordinada"],
      fixat: "<i>Auxilia</i> en plural no són «ajudes», sinó «tropes auxiliars» (nota de l'examen).",
      rows: [
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["auxilia","Nom. / Ac. pl. n.","Ac. pl. n.","CD","tropes auxiliars"],
        ["contra","preposició + ac.","—","CC →","contra"],
        ["Romanos","Ac. pl.","Ac. pl. m.","","els romans"],
        ["accepit","3a sg. perfet ind. actiu (accipio)","","Verb","va rebre","g-compostos",{parts:[["ac","preverbi","","ad, «a» (ad- > ac-)"],["cep","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Et coordina aquesta oració amb contendit: el subjecte és el mateix, Marci.","Accipio és compost d'ad + capio: la a de capio es torna e (accep-)."],
      tr: ["i tropes auxiliars contra els romans va rebre","i va rebre tropes auxiliars contra els romans"]
    },
    {
      txt: "Romanos saepe vicit",
      type: ["princ","Principal"],
      fixat: "<i>Romanos</i> va al davant, però és el CD (acusatiu). El subjecte no hi és: és Marci.",
      rows: [
        ["Romanos","Ac. pl.","Ac. pl. m.","CD","els romans"],
        ["saepe","adverbi","—","CC de temps","sovint"],
        ["vicit","3a sg. perfet ind. actiu (uinco)","","Verb","va vèncer","",{parts:[["vic","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["El subjecte és el·líptic: Marci.","Vicit és perfet de uinco (arrel de perfet uic-)."],
      tr: ["Els romans sovint va vèncer","Va vèncer sovint els romans"]
    },
    {
      txt: "et usque ad urbem fere accessit",
      type: ["princ","Coordinada"],
      rows: [
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["usque","adverbi","—","CC de lloc (direcció) →","fins"],
        ["ad","preposició + ac.","—","","a"],
        ["urbem","Ac. sg.","Ac. sg. f.","","la ciutat"],
        ["fere","adverbi","—","CC de quantitat","gairebé"],
        ["accessit","3a sg. perfet ind. actiu (accedo)","","Verb","es va acostar","g-compostos",{parts:[["ac","preverbi","","ad, «a» (ad- > ac-)"],["cess","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Usque ad + acusatiu: «fins a» (nota de l'examen).","Urbs, sense cap altre nom, és Roma: «la Ciutat».","Fere, «gairebé»: va arribar molt a prop de Roma, però no hi va entrar."],
      tr: ["i fins a la ciutat gairebé es va acostar","i es va acostar gairebé fins a la ciutat"]
    },
    {
      txt: "Cum ad eum mater Veturia et uxor Volumnia ex urbe venissent",
      type: ["sub","Sub. temporal (cum)"],
      fixat: "<i>Cum</i> amb subjuntiu no és «amb»: és una conjunció, «quan». I el subjuntiu llatí (<i>venissent</i>) en català es tradueix en indicatiu.",
      rows: [
        ["Cum","conjunció","—","Nexe (temporal)","quan","g-cumut"],
        ["ad","preposició + ac.","—","CC de lloc (direcció) →","cap a"],
        ["eum","Ac. sg. m.","Ac. sg. m.","","ell"],
        ["mater","Nom. sg.","Nom. sg. f.","Subjecte →","la mare"],
        ["Veturia","Nom. / Abl. sg.","Nom. sg. f.","","Vetúria"],
        ["et","conjunció","—","","i"],
        ["uxor","Nom. sg.","Nom. sg. f.","","l'esposa"],
        ["Volumnia","Nom. / Abl. sg.","Nom. sg. f.","","Volúmnia"],
        ["ex","preposició + abl.","—","CC de lloc (origen) →","de"],
        ["urbe","Abl. sg.","Abl. sg. f.","","la ciutat"],
        ["venissent","3a pl. plusquamperfet subj. actiu (uenio)","","Verb","havien vingut","",{parts:[["ven","arrel","arrel de perfet (ē llarga)"],["isse","temps","plusquamperfet subj."],["nt","desinència","3a pl."]]}]
      ],
      notes: ["Cum + subjuntiu en una narració és el cum «històric»: es tradueix per «quan» (o «com que», si té valor causal). El plusquamperfet de subjuntiu diu que l'acció és anterior a la principal: «quan havien vingut».","El subjecte és doble, mater … et uxor: per això el verb va en plural. Veturia i Volumnia són aposicions: diuen el nom de la mare i de l'esposa.","Eum és Marci. Ad eum, «cap a ell»: van anar a trobar-lo al campament.","Veturia i Volumnia podrien ser ablatius (-ā), però concorden amb mater i uxor, que només poden ser nominatius."],
      tr: ["Quan cap a ell la mare Vetúria i l'esposa Volúmnia de la ciutat havien vingut","Quan la mare Vetúria i l'esposa Volúmnia havien vingut de la ciutat cap a ell"]
    },
    {
      txt: "earum fletu et precatione superatus",
      type: ["part","Participi concertat"],
      fixat: "<i>Superatus</i> és masculí singular: no va amb les dones, sinó amb el subjecte de <i>removit</i>, Marci. És ell qui queda «vençut».",
      rows: [
        ["earum","Gen. pl. f.","Gen. pl. f.","CN de fletu i precatione","d'elles"],
        ["fletu","Dat. / Abl. sg. (4a decl.)","Abl. sg. m.","CC de causa →","pel plor","g-decl4"],
        ["et","conjunció","—","","i"],
        ["precatione","Abl. sg. (3a decl.)","Abl. sg. f.","","per la súplica"],
        ["superatus","Nom. sg. m.","Nom. sg. m.","Participi concertat amb el subjecte (Marci)","vençut","g-partconc",{veu:"passiva"}]
      ],
      notes: ["Superatus és participi de perfet passiu de supero (nota de l'examen). Concorda amb el subjecte el·líptic de removit, Marci: és un participi concertat.","Fletu i precatione són ablatius de causa: diuen per què va quedar vençut. Fletus és de la 4a declinació (abl. -u).","Fletu i precatione són singulars: «pel plor» i «per la súplica». En català sonaria més natural en plural («per les llàgrimes i les súpliques»), però mantenim el singular per ser fidels al text.","Earum, «d'elles», són la mare i l'esposa. A l'ajustada es pot posar darrere: «pel plor i la súplica d'elles».","Es pot traduir amb el participi («vençut per…») o amb una subordinada: «com que el van vèncer el plor i les súpliques»."],
      tr: ["d'elles pel plor i per la súplica vençut","vençut pel plor i per la súplica d'elles"]
    },
    {
      txt: "removit exercitum",
      type: ["princ","Principal"],
      fixat: "La frase principal és la més curta i va al final: primer, el <i>cum</i> i el participi; després, el que va fer Marci.",
      rows: [
        ["removit","3a sg. perfet ind. actiu (remoueo)","","Verb","va retirar","g-compostos",{parts:[["re","preverbi","","re-, «enrere»"],["mov","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}],
        ["exercitum","Ac. sg. (4a decl.)","Ac. sg. m.","CD","l'exèrcit","g-decl4"]
      ],
      notes: ["El subjecte és el·líptic: Marci.","Exercitus, -us és de la 4a declinació: l'acusatiu singular fa -um, com a la 2a."],
      tr: ["va retirar l'exèrcit","va retirar l'exèrcit"]
    }
  ],
  umap: [[1,1,1,1,1,2,2,2,1,1,1,1,3,3,3,3,3],[4,4,4,5,5,5,5,5,5],[6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,8,8]],
  uvoc: [
    ["octauus","decimus","annus","Q.","Marcius","ad","ipse","Volsci","contendo"],
    ["qui","Corioli","capio"],
    ["et","auxilia","contra","Romani","accipio"],
    ["Romani","saepe","uinco"],
    ["et","usque","ad","urbs","fere","accedo"],
    ["cum","ad","is","mater","Veturia","et","uxor","Volumnia","ex","urbs","uenio"],
    ["is","fletus","et","precatio","supero"],
    ["remoueo","exercitus"]
  ],
  order: [0,1,2,3,4,7,6,5],
  lab: ["1a","1b","1c","2a","2b","3a","3b","3c"],
  indep: [
    ["Octavo decimo anno Q. Marcius ad ipsos Volscos contendit.","Treu la relativa."],
    ["Q. Marcius Coriolos ceperat.","Relativa → canvia el relatiu pel seu antecedent: qui → Q. Marcius."],
    ["Q. Marcius auxilia contra Romanos accepit.","Treu et i fes explícit el subjecte: Q. Marcius."],
    ["Q. Marcius Romanos saepe vicit.","Fes explícit el subjecte: Q. Marcius."],
    ["Q. Marcius usque ad urbem fere accessit.","Treu et i fes explícit el subjecte."],
    ["Q. Marcius removit exercitum.","Fes explícit el subjecte: Q. Marcius."],
    ["Q. Marcius earum fletu et precatione superatus est.","Participi concertat → posa'l amb est i el subjecte: superatus → superatus est, «va ser vençut»."],
    ["Ad eum mater Veturia et uxor Volumnia ex urbe venerant.","Treu cum i passa el verb a indicatiu: venissent → venerant, «havien vingut»."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: canvia el relatiu pel seu antecedent, posa el participi amb est, treu les conjuncions, passa el subjuntiu a indicatiu i fes explícits els subjectes el·líptics.",
  otr: ["L'any divuitè, Quint Marci, que havia pres Corioli, es va dirigir als mateixos volscs i va rebre tropes auxiliars contra els romans.","Va vèncer sovint els romans i es va acostar gairebé fins a la ciutat.","Quan la mare Vetúria i l'esposa Volúmnia havien vingut de la ciutat cap a ell, vençut pel plor i per la súplica d'elles, va retirar l'exèrcit."],
  fulltr: "L'any divuitè, Quint Marci, que havia pres Corioli, es va dirigir als mateixos volscs i va rebre tropes auxiliars contra els romans. Va vèncer sovint els romans i es va acostar gairebé fins a la ciutat. Quan la mare Vetúria i l'esposa Volúmnia havien vingut de la ciutat cap a ell, vençut pel plor i per la súplica d'elles, va retirar l'exèrcit.",
  links: {

  },
  preguntes: [
    {
      num: "2.1", tipus: "Morfologia", punts: 0.75, frase: "3a",
      enunciat: "Analitza morfològicament el fragment subratllat del text: <i>Cum ad eum mater Veturia et uxor Volumnia ex urbe venissent, earum fletu et precatione superatus removit exercitum</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      original: "2.1. Realiza el análisis morfológico de la parte subrayada del texto que has traducido. a. Texto A (Eutropio): desde <i>Cum</i> hasta <i>exercitum</i>.",
      solucio: "<ul><li><b>Cum</b>: conjunció subordinant temporal (cum històric).</li><li><b>ad</b>: preposició d'acusatiu.</li><li><b>eum</b>: pronom anafòric <i>is, ea, id</i>, acusatiu singular masculí.</li><li><b>mater</b>: nominatiu singular femení de <i>mater, matris</i> (3a declinació).</li><li><b>Veturia</b>: nominatiu singular femení de <i>Veturia, -ae</i> (1a declinació).</li><li><b>et</b>: conjunció coordinant copulativa.</li><li><b>uxor</b>: nominatiu singular femení d'<i>uxor, -oris</i> (3a declinació).</li><li><b>Volumnia</b>: nominatiu singular femení de <i>Volumnia, -ae</i> (1a declinació).</li><li><b>ex</b>: preposició d'ablatiu.</li><li><b>urbe</b>: ablatiu singular femení d'<i>urbs, urbis</i> (3a declinació).</li><li><b>venissent</b>: 3a persona plural del plusquamperfet de subjuntiu actiu de <i>uenio, -ire, ueni, uentum</i> (4a conjugació).</li><li><b>earum</b>: pronom anafòric <i>is, ea, id</i>, genitiu plural femení.</li><li><b>fletu</b>: ablatiu singular masculí de <i>fletus, -us</i> (4a declinació).</li><li><b>precatione</b>: ablatiu singular femení de <i>precatio, -onis</i> (3a declinació).</li><li><b>superatus</b>: participi de perfet passiu de <i>supero, -are</i> (1a conjugació), nominatiu singular masculí.</li><li><b>removit</b>: 3a persona singular del perfet d'indicatiu actiu de <i>remoueo, -ere, -moui, -motum</i> (2a conjugació).</li><li><b>exercitum</b>: acusatiu singular masculí d'<i>exercitus, -us</i> (4a declinació).</li></ul>"
    },
    {
      num: "2.2", tipus: "Sintaxi", punts: 0.75, frase: "3a",
      enunciat: "Analitza sintàcticament el mateix fragment: <i>Cum ad eum mater Veturia et uxor Volumnia ex urbe venissent, earum fletu et precatione superatus removit exercitum</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      original: "2.2. Realiza el análisis sintáctico de la parte subrayada del texto que has traducido. a. Texto A (Eutropio): desde <i>Cum</i> hasta <i>exercitum</i>.",
      solucio: "<p>És una oració composta.</p><p><b>Oració principal</b>: <i>removit exercitum</i>.</p><ul><li>Subjecte el·líptic: Marci (<i>Q. Marcius</i>, de l'oració 1).</li><li><i>removit</i>: nucli del predicat.</li><li><i>exercitum</i>: CD.</li></ul><p><b>Participi concertat</b>: <i>earum fletu et precatione superatus</i>.</p><ul><li><i>superatus</i> concorda amb el subjecte el·líptic de <i>removit</i> (Marci) i fa de predicatiu, amb valor causal.</li><li><i>fletu et precatione</i>: dos ablatius coordinats per <i>et</i>, CC de causa del participi.</li><li><i>earum</i>: CN de <i>fletu</i> i de <i>precatione</i>.</li></ul><p><b>Subordinada adverbial temporal</b> (cum històric, amb plusquamperfet de subjuntiu): <i>Cum ad eum mater Veturia et uxor Volumnia ex urbe venissent</i>.</p><ul><li><i>Cum</i>: nexe subordinant.</li><li><i>mater … et uxor</i>: subjecte (dos nuclis coordinats per <i>et</i>); <i>Veturia</i> i <i>Volumnia</i> són aposicions de <i>mater</i> i d'<i>uxor</i>.</li><li><i>venissent</i>: nucli del predicat.</li><li><i>ad eum</i>: CC de lloc (direcció).</li><li><i>ex urbe</i>: CC de lloc (origen).</li></ul>"
    }
  ]
});
