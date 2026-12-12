/* Fabi Màxim reconquereix Tàrent — Llatí
   Font: PAU 2026 (convocatòria ordinària, model 2), Universitat de les Illes Balears, Llatí II, text B. Eutropi, Breviarium Historiae Romanae 3.16
   Format: vegeu README.md */
registraText({
  id: "fabi-tarent",
  autor: "Eutropi",
  prova: "PAU 2026 · Illes Balears",
  nivell: "inici",  // inici | mitja | pau
  recomanat: true,  // primer text recomanat d'aquesta llengua
  lang: "Llatí",
  title: "Fabi Màxim reconquereix Tàrent",
  source: "PAU 2026 (convocatòria ordinària, model 2), Universitat de les Illes Balears, Llatí II, text B. Eutropi, Breviarium Historiae Romanae 3.16",
  sourceLink: "c-eutropi",
  context: "Segona guerra púnica, any 209 aC. Anníbal fa anys que lluita a Itàlia, i algunes ciutats aliades de Roma s'han passat al seu bàndol. Eutropi, que al segle IV va resumir tota la història de Roma en un breviari, explica com el cònsol Fabi Màxim reconquereix Tàrent.",
  notes: ["Fabius Maximus (gen. -i): cat. Fabi Màxim; cast. Fabio Máximo (cònsol de Roma).","recipio: «recuperar», «reconquerir».","Carthalo, -onis: cat. Cartaló; cast. Cartalón (general cartaginès, enemic dels romans).","dispertiuit: verb transitiu.","fiscus, -i: «el tresor públic», «el fisc».","transierant: pretèrit plusquamperfet d'indicatiu de transeo.","rursus: adverbi, «novament», «una altra vegada»."],
  text: [
    [["Interea"],["in"],["Italia"],["consul"],["Fabius"],["Maximus"],["Tarentum"],["recepit.","v"]],
    [["Ibi"],["etiam"],["Carthalonem,"],["ducem"],["Hannibalis,"],["occidit;","v"]],
    [["XXV"],["milia"],["hominum"],["captiuorum"],["uendidit;","v"]],
    [["praedam"],["militibus"],["dispertiuit;","v"]],
    [["pecuniam"],["hominum"],["uenditorum"],["ad"],["fiscum"],["rettulit.","v"]],
    [["Tum"],["multae"],["ciuitates"],["Romanorum,"],["quae","s"],["ad"],["Hannibalem"],["transierant,","v"],["rursus"],["se"],["Fabio"],["Maximo"],["dediderunt.","v"]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): recepit, occidit, uendidit, dispertiuit, rettulit, transierant, dediderunt. Set verbs: set frases.","<b>Punts i comes</b>: les oracions 2, 3, 4 i 5 van juxtaposades, sense conjunció (asíndeton). Totes tenen el mateix subjecte el·líptic, Fabi Màxim.","<b>quae</b>: pronom relatiu. Obre una subordinada de relatiu, que queda al mig de la principal.","<b>uenditorum</b>: és un participi, però concorda amb <i>hominum</i> i no forma cap frase: fa d'adjectiu, «venuts»."],
  vocab: [
    ["interea","adv. mentrestant"],
    ["in","prep. + ac. a; + abl. a, en"],
    ["Italia, -ae","f. Itàlia"],
    ["consul, -is","m. cònsol"],
    ["Fabius Maximus, -i","m. Fabi Màxim"],
    ["Tarentum, -i","n. Tàrent"],
    ["recipio, -is, -ere, -cepi, -ceptum","reconquerir. També: recuperar", ["e-capio"]],
    ["ibi","adv. allà"],
    ["etiam","adv. també"],
    ["Carthalo, -onis","m. Cartaló"],
    ["dux, ducis","m. general"],
    ["Hannibal, -alis","m. Anníbal"],
    ["occido, -is, -ere, -cidi, -cisum","matar"],
    ["XXV","vint-i-cinc"],
    ["milia, -ium","n. pl. milers (sg. mille: mil)"],
    ["homo, -inis","m. home"],
    ["captiuus, -a, -um","captiu"],
    ["uendo, -is, -ere, uendidi, uenditum","vendre"],
    ["praeda, -ae","f. botí"],
    ["miles, -itis","m. soldat"],
    ["dispertio, -is, -ire, -iui, -itum","repartir"],
    ["pecunia, -ae","f. diners"],
    ["ad","prep. + ac. a. També: cap a"],
    ["fiscus, -i","m. tresor públic. També: fisc"],
    ["refero, -fers, -ferre, rettuli, relatum","portar. També: tornar a portar"],
    ["tum","adv. aleshores"],
    ["multus, -a, -um","molt"],
    ["ciuitas, -atis","f. ciutat"],
    ["Romanus, -a, -um","romà; Romani: els romans"],
    ["qui, quae, quod","pron. relatiu el qual"],
    ["transeo, -is, -ire, -ii, -itum","passar-se (al bàndol d'algú). També: travessar"],
    ["rursus","adv. novament. També: una altra vegada"],
    ["se, sui","pron. reflexiu es"],
    ["dedo, -is, -ere, dedidi, deditum","lliurar; se dedere: lliurar-se, rendir-se"]
  ],
  units: [
    {
      txt: "Interea in Italia consul Fabius Maximus Tarentum recepit",
      type: ["princ","Principal"],
      fixat: "Amb <i>in</i>, <i>Italia</i> és ablatiu: «a Itàlia». I <i>consul</i> és aposició de <i>Fabius Maximus</i>.",
      rows: [
        ["Interea","adverbi","—","CC de temps","mentrestant"],
        ["in","preposició + abl.","—","CC de lloc (on) →","a"],
        ["Italia","Nom. / Abl. sg.","Abl. sg. f.","","Itàlia"],
        ["consul","Nom. / Voc. sg.","Nom. sg. m.","Aposició de Fabius Maximus","el cònsol"],
        ["Fabius","Nom. sg.","Nom. sg. m.","Subjecte →","Fabi","c-fabi-maxim"],
        ["Maximus","Nom. sg.","Nom. sg. m.","","Màxim","c-fabi-maxim"],
        ["Tarentum","Nom. / Ac. sg. n.","Ac. sg. n.","CD","Tàrent","c-tarent"],
        ["recepit","3a sg. perfet ind. actiu (recipio)","","Verb","va reconquerir","g-compostos",{parts:[["re","preverbi","","re-, «de nou»"],["cep","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Italia podria ser nominatiu, però va regida per in, que aquí porta ablatiu: lloc on.","Consul és aposició de Fabius Maximus: va en el mateix cas, nominatiu.","Els fets passen durant la segona guerra púnica, el 209 aC.","Recipio, «reconquerir» (nota 2 de l'examen). També: recuperar. És un verb compost: re + capio."],
      tr: ["Mentrestant a Itàlia el cònsol Fabi Màxim Tàrent va reconquerir","Mentrestant, a Itàlia, el cònsol Fabi Màxim va reconquerir Tàrent","Mentrestant, a Itàlia, el cònsol Fabi Màxim va reconquerir Tàrent"]
    },
    {
      txt: "Ibi etiam Carthalonem, ducem Hannibalis, occidit",
      type: ["princ","Principal"],
      fixat: "<i>Ducem Hannibalis</i> és aposició de <i>Carthalonem</i>: va en el mateix cas, acusatiu.",
      rows: [
        ["Ibi","adverbi","—","CC de lloc","allà"],
        ["etiam","adverbi","—","Adverbi","també"],
        ["Carthalonem","Ac. sg.","Ac. sg. m.","CD","Cartaló","c-cartalo"],
        ["ducem","Ac. sg.","Ac. sg. m.","Aposició de Carthalonem","general"],
        ["Hannibalis","Gen. sg.","Gen. sg. m.","CN de ducem","d'Anníbal","c-hannibal"],
        ["occidit","3a sg. ind. actiu: present o perfet (occido)","","Verb","va matar","g-compostos",{parts:[["oc","preverbi","","ob, «contra» (ob- > oc-)"],["cid","arrel"],["it","desinència","3a sg."]]}]
      ],
      notes: ["El subjecte és el·líptic: Fabi Màxim.","Una aposició va en el mateix cas que la paraula a la qual s'enganxa: Carthalonem i ducem, tots dos en acusatiu.","Occidit té la mateixa forma en present i en perfet. En una narració en passat, és perfet."],
      tr: ["Allà també Cartaló, general d'Anníbal, va matar","Allà també va matar Cartaló, general d'Anníbal","Allà també va matar Cartaló, general d'Anníbal"]
    },
    {
      txt: "XXV milia hominum captiuorum uendidit",
      type: ["princ","Coordinada (asíndeton)"],
      fixat: "<i>Milia</i> porta genitiu: «milers <b>d'</b>homes». I no confonguis <i>uendo</i> («vendre») amb <i>uenio</i> («venir»).",
      rows: [
        ["XXV","numeral (indeclinable)","—","CD →","vint-i-cinc"],
        ["milia","Nom. / Ac. pl. n.","Ac. pl. n.","","milers"],
        ["hominum","Gen. pl.","Gen. pl. m.","CN (genitiu partitiu) →","d'homes"],
        ["captiuorum","Gen. pl. m. / n.","Gen. pl. m.","","captius","c-captius"],
        ["uendidit","3a sg. perfet ind. actiu (uendo)","","Verb","va vendre","",{parts:[["uend","arrel"],["id","temps","perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Els captius, presoners de guerra, es venien com a esclaus.","Milia és un substantiu neutre plural i porta el que es compta en genitiu, com en català «milers de…».","No confonguis uendo («vendre») amb uenio («venir»).","Captiuorum és un adjectiu que concorda amb hominum."],
      tr: ["vint-i-cinc milers d'homes captius va vendre","va vendre vint-i-cinc milers d'homes captius","va vendre vint-i-cinc mil presoners"]
    },
    {
      txt: "praedam militibus dispertiuit",
      type: ["princ","Coordinada (asíndeton)"],
      fixat: "<i>Militibus</i> podria ser ablatiu, però amb «repartir» és datiu: «<b>als</b> soldats».",
      rows: [
        ["praedam","Ac. sg.","Ac. sg. f.","CD","el botí"],
        ["militibus","Dat. / Abl. pl.","Dat. pl. m.","CI","als soldats"],
        ["dispertiuit","3a sg. perfet ind. actiu (dispertio)","","Verb","va repartir","g-compostos",{parts:[["dis","preverbi","","dis-, «en diverses direccions»"],["pert","arrel"],["i","vocal temàtica"],["u","temps","perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Militibus podria ser ablatiu, però amb un verb de repartir és el datiu de qui rep: CI.","Dispertiuit és transitiu (nota 4 de l'examen): praedam n'és el CD."],
      tr: ["el botí als soldats va repartir","va repartir el botí als soldats","va repartir el botí entre els soldats"]
    },
    {
      txt: "pecuniam hominum uenditorum ad fiscum rettulit",
      type: ["princ","Coordinada (asíndeton)"],
      fixat: "<i>Rettulit</i> és el perfet de <i>refero</i>: busca'l per <i>refero</i>. I <i>uenditorum</i> és «venuts», no «que venien».",
      rows: [
        ["pecuniam","Ac. sg.","Ac. sg. f.","CD","els diners"],
        ["hominum","Gen. pl.","Gen. pl. m.","CN de pecuniam →","dels homes"],
        ["uenditorum","Gen. pl. m. / n.","Gen. pl. m.","","venuts"],
        ["ad","preposició + ac.","—","CC de lloc (direcció) →","a"],
        ["fiscum","Ac. sg.","Ac. sg. m.","","el tresor públic","c-fiscus"],
        ["rettulit","3a sg. perfet ind. actiu (refero)","","Verb","va portar","",{parts:[["re","preverbi","","re-, «enrere»"],["t","reduplicació","","resta de tetuli, l'antic perfet de fero"],["tul","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Rettulit és el perfet irregular de refero (refero, refers, referre, rettuli, relatum). Busca'l al diccionari per refero.","Uenditorum és el participi de perfet passiu de uendo: «venuts». Concorda amb hominum.","Pecunia és singular en llatí, però es tradueix en plural: «els diners».","Fiscus és un anacronisme: a l'època de Fabi Màxim, el tresor públic era l'aerarium. Eutropi fa servir la paraula del seu temps."],
      tr: ["els diners dels homes venuts al tresor públic va portar","va portar al tresor públic els diners dels homes venuts","va ingressar al tresor públic els diners de la venda dels presoners"]
    },
    {
      txt: "Tum multae ciuitates Romanorum … rursus se Fabio Maximo dediderunt",
      type: ["princ","Principal"],
      fixat: "La relativa queda al mig de l'oració. Treu-la i llegeix seguit: <i>Tum multae ciuitates … rursus se Fabio Maximo dediderunt</i>.",
      rows: [
        ["Tum","adverbi","—","CC de temps","aleshores"],
        ["multae","Gen. / Dat. sg. / Nom. pl. f.","Nom. pl. f.","Subjecte →","moltes"],
        ["ciuitates","Nom. / Ac. pl.","Nom. pl. f.","","ciutats","c-socii"],
        ["Romanorum","Gen. pl. m. / n.","Gen. pl. m.","CN de ciuitates","dels romans"],
        ["rursus","adverbi","—","CC de temps","novament"],
        ["se","Ac. / Abl. sg. / pl.","Ac. pl. f.","CD","es"],
        ["Fabio","Dat. / Abl. sg.","Dat. sg. m.","CI →","a Fabi","c-fabi-maxim"],
        ["Maximo","Dat. / Abl. sg.","Dat. sg. m.","","Màxim"],
        ["dediderunt","3a pl. perfet ind. actiu (dedo)","","Verb","van lliurar","g-compostos",{parts:[["de","preverbi","","de, «des de»"],["did","arrel","arrel de perfet"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["La relativa quae ad Hannibalem transierant queda al mig: la traiem i l'analitzem a part.","Aquestes ciutats eren aliades de Roma (socii) que s'havien passat a Anníbal després de Cannes.","Ciuitates podria ser acusatiu, però concorda amb dediderunt (3a pl.): és el subjecte. Multae és un adjectiu que hi concorda.","Se és reflexiu: es refereix al subjecte, les ciutats. Se dedere vol dir literalment «lliurar-se», és a dir, rendir-se.","Compte: dedo, dedere («lliurar») no és do, dare («donar»)."],
      tr: ["Aleshores moltes ciutats dels romans novament es a Fabi Màxim van lliurar","Aleshores moltes ciutats dels romans es van lliurar novament a Fabi Màxim","Aleshores moltes ciutats dels romans es van tornar a rendir a Fabi Màxim"]
    },
    {
      txt: "quae ad Hannibalem transierant",
      type: ["sub","Subordinada de relatiu"],
      fixat: "<i>Transierant</i> és plusquamperfet: «s'havien passat», abans de tornar a Fabi.",
      rows: [
        ["quae","Nom. sg. f. / Nom. pl. f. / Nom. / Ac. pl. n.","Nom. pl. f.","Subjecte","les quals","g-relsubj"],
        ["ad","preposició + ac.","—","CC de lloc (direcció) →","a"],
        ["Hannibalem","Ac. sg.","Ac. sg. m.","","Anníbal","c-hannibal"],
        ["transierant","3a pl. plusquamperfet ind. actiu (transeo)","","Verb","s'havien passat","g-compostos",{parts:[["trans","preverbi","","trans, «a l'altra banda»"],["i","arrel"],["era","temps","plusquamperfet"],["nt","desinència","3a pl."]]}]
      ],
      notes: ["Antecedent de quae: ciuitates (femení plural). Per això quae és nominatiu plural femení i fa de subjecte de transierant.","Transierant és plusquamperfet (nota 6 de l'examen): l'acció és anterior a la del verb principal.","Transire ad aliquem: «passar-se al bàndol d'algú»."],
      tr: ["les quals a Anníbal s'havien passat","que s'havien passat a Anníbal","que s'havien passat al bàndol d'Anníbal"]
    }
  ],
  umap: [[1,1,1,1,1,1,1,1],[2,2,2,2,2,2],[3,3,3,3,3],[4,4,4],[5,5,5,5,5,5],[6,6,6,6,7,7,7,7,6,6,6,6,6]],
  uvoc: [
    ["interea","in","Italia","consul","Fabius","Tarentum","recipio"],
    ["ibi","etiam","Carthalo","dux","Hannibal","occido"],
    ["XXV","milia","homo","captiuus","uendo"],
    ["praeda","miles","dispertio"],
    ["pecunia","homo","uendo","ad","fiscus","refero"],
    ["tum","multus","ciuitas","Romanus","rursus","se","Fabius","dedo"],
    ["qui","ad","Hannibal","transeo"]
  ],
  lab: ["1a","2a","3a","4a","5a","6a","6b"],
  indep: [
    ["Interea in Italia consul Fabius Maximus Tarentum recepit.","Ja és una frase independent."],
    ["Fabius Maximus ibi etiam Carthalonem, ducem Hannibalis, occidit.","Fes explícit el subjecte el·líptic: Fabius Maximus."],
    ["Fabius Maximus XXV milia hominum captiuorum uendidit.","Fes explícit el subjecte el·líptic."],
    ["Fabius Maximus praedam militibus dispertiuit.","Fes explícit el subjecte el·líptic."],
    ["Fabius Maximus pecuniam hominum uenditorum ad fiscum rettulit.","Fes explícit el subjecte el·líptic."],
    ["Tum multae ciuitates Romanorum rursus se Fabio Maximo dediderunt.","Treu la relativa i ajunta els dos trossos de la frase."],
    ["Ciuitates ad Hannibalem transierant.","Canvia el relatiu pel seu antecedent: quae → ciuitates."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: canvia el relatiu pel seu antecedent i fes explícit el subjecte el·líptic.",
  otr: ["Mentrestant, a Itàlia, el cònsol Fabi Màxim va reconquerir Tàrent.","Allà també va matar Cartaló, general d'Anníbal;","va vendre vint-i-cinc milers d'homes captius;","va repartir el botí als soldats;","va portar al tresor públic els diners dels homes venuts.","Aleshores moltes ciutats dels romans, que s'havien passat a Anníbal, es van lliurar novament a Fabi Màxim."],
  fulltr: "Mentrestant, a Itàlia, el cònsol Fabi Màxim va reconquerir Tàrent. Allà també va matar Cartaló, general d'Anníbal; va vendre vint-i-cinc milers d'homes captius; va repartir el botí als soldats; va portar al tresor públic els diners dels homes venuts. Aleshores moltes ciutats dels romans, que s'havien passat a Anníbal, es van lliurar novament a Fabi Màxim.",
  links: {

  },
  preguntes: [
    {
      num: "B.2", tipus: "Sintaxi", punts: 2, frase: "1a",
      enunciat: "Anàlisi sintàctica del període següent: <i>Interea in Italia consul Fabius Maximus Tarentum recepit. Ibi etiam Carthalonem, ducem Hannibalis, occidit; XXV milia hominum captiuorum uendidit.</i>",
      solucio: "<p><b>Primera oració</b>: és simple.</p><ul><li><i>Fabius Maximus</i>: subjecte. <i>consul</i> n'és l'aposició.</li><li><i>recepit</i>: nucli del predicat.</li><li><i>Tarentum</i>: CD.</li><li><i>Interea</i>: CC de temps.</li><li><i>in Italia</i>: CC de lloc (on).</li></ul><p><b>Segona oració</b>: són dues oracions coordinades per juxtaposició (asíndeton). El subjecte és el·líptic (Fabi Màxim).</p><ul><li>1a coordinada: <i>occidit</i> és el nucli del predicat i <i>Carthalonem</i> és el CD. <i>ducem</i> és l'aposició de <i>Carthalonem</i> i <i>Hannibalis</i> és el CN de <i>ducem</i>. <i>Ibi</i> és CC de lloc i <i>etiam</i> és un adverbi.</li><li>2a coordinada: <i>uendidit</i> és el nucli del predicat. <i>XXV milia</i> és el CD i <i>hominum</i> n'és el CN (genitiu partitiu). <i>captiuorum</i> és un adjectiu que concorda amb <i>hominum</i>.</li></ul>"
    },
    {
      num: "B.3", tipus: "Morfologia", punts: 1,
      enunciat: "Indiqueu quina morfologia tenen les paraules subratllades al text elegit: <i>recepit, ducem, hominum, multae, quae</i>.",
      adaptat: "Enunciat original en català balear (UIB): «Indicau…»; adaptat al català central.",
      solucio: "<ul><li><b>recepit</b>: 3a persona singular del perfet d'indicatiu actiu de <i>recipio, -ere</i> (3a conjugació mixta).</li><li><b>ducem</b>: acusatiu singular masculí de <i>dux, ducis</i> (3a declinació).</li><li><b>hominum</b>: genitiu plural masculí d'<i>homo, -inis</i> (3a declinació).</li><li><b>multae</b>: nominatiu plural femení de l'adjectiu <i>multus, -a, -um</i> (1a classe, 2a-1a declinació). Concorda amb <i>ciuitates</i>.</li><li><b>quae</b>: pronom relatiu, nominatiu plural femení. L'antecedent és <i>ciuitates</i> i fa de subjecte de <i>transierant</i>.</li></ul>"
    }
  ]
});
