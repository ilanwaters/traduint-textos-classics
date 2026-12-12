/* El mal temps a Britània — Llatí
   Font: PAU 2021 (convocatòria extraordinària), Comunitat Valenciana, Llatí II, opció 1. Juli Cèsar, De bello Gallico 4.34
   Format: vegeu README.md */
registraText({
  id: "cesar",
  autor: "Juli Cèsar",
  prova: "PAU 2021 · Comunitat Valenciana",
  nivell: "pau",  // inici | mitja | pau
  lang: "Llatí",
  title: "El mal temps a Britània",
  source: "PAU 2021 (convocatòria extraordinària), Comunitat Valenciana, Llatí II, opció 1. Juli Cèsar, De bello Gallico 4.34",
  sourceLink: "c-cesar",
  context: "Any 55 aC: Cèsar ha desembarcat a Britània amb part del seu exèrcit. El mal temps atura els combats, i els britans n'aprofiten la pausa.",
  text: [
    [
      ["Secutae","v"],
      ["sunt","v"],
      ["continuos"],
      ["complures"],
      ["dies"],
      ["tempestates"],
      ["quae","s"],
      ["et","p"],
      ["nostros"],
      ["in"],
      ["castris"],
      ["continerent","v"],
      ["et","p"],
      ["hostem"],
      ["a"],
      ["pugna"],
      ["prohiberent.","v"]
    ],
    [["Interim"],["barbari"],["nuntios"],["in"],["omnes"],["partes"],["dimiserunt","v"],["paucitatemque","pe"],["nostrorum"],["militum"],["suis"],["praedicaverunt","v"],["[…]."]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): secutae sunt, continerent, prohiberent, dimiserunt, praedicaverunt. Cinc verbs: cinc frases.","<b>quae</b>: pronom relatiu. Obre una subordinada de relatiu, amb el verb en subjuntiu.","<b>et … et</b>: «tant… com». Coordinen els dos verbs de la relativa, continerent i prohiberent.","<b>-que</b> (paucitatemque): conjunció enclítica, equival a un et davant de la paraula. Coordina les dues oracions de la frase 2."],
  vocab: [
    ["sequor, -eris, -i, secutus sum","(deponent) seguir. També: venir després"],
    ["continuus, -a, -um","seguit. També: continu"],
    ["complures, -a","molts"],
    ["dies, -ei","m. dia"],
    ["tempestas, -atis","f. temporal. També: tempesta"],
    ["qui, quae, quod","pron. relatiu el qual"],
    ["et","conj. i; et … et: tant… com"],
    ["noster, -tra, -trum","nostre; nostri: els nostres (soldats)"],
    ["in","prep. + ac. a; + abl. en. També: cap a (+ ac.)"],
    ["castra, -orum","n. pl. campament"],
    ["contineo, -es, -ere, -tinui, -tentum","retenir"],
    ["hostis, -is","m. enemic"],
    ["a, ab","prep. + abl. de. També: des de"],
    ["pugna, -ae","f. combat"],
    ["prohibeo, -es, -ere, -hibui, -hibitum","apartar. També: impedir"],
    ["interim","adv. mentrestant"],
    ["barbarus, -i","m. bàrbar"],
    ["nuntius, -ii","m. missatger"],
    ["omnis, -e","tot"],
    ["pars, partis","f. part"],
    ["dimitto, -is, -ere, -misi, -missum","enviar (en diverses direccions)", ["e-mitto"]],
    ["paucitas, -atis","f. petit nombre"],
    ["-que","conj. enclítica i"],
    ["miles, -itis","m. soldat"],
    ["suus, -a, -um","seu; sui: els seus"],
    ["praedico, -as, -are, -avi, -atum","proclamar. També: fer saber"]
  ],
  units: [
    {
      txt: "Secutae sunt continuos complures dies tempestates",
      type: ["princ","Principal"],
      fixat: "<i>Secutae sunt</i> sembla una passiva, però <i>sequor</i> és deponent: «van seguir». I el subjecte, <i>tempestates</i>, és al final.",
      rows: [
        ["Secutae sunt","3a pl. perfet ind. (sequor, deponent)","","Verb","van seguir","g-deponent"],
        ["continuos","Ac. pl. m.","Ac. pl. m.","CC de temps (ac. d'extensió) →","seguits","g-acext"],
        ["complures","Nom. / Ac. pl. m. / f.","Ac. pl. m.","","molts"],
        ["dies","Nom. sg. / Nom. / Ac. pl.","Ac. pl. m.","","dies"],
        ["tempestates","Nom. / Ac. pl.","Nom. pl.","Subjecte","temporals"]
      ],
      notes: ["Sequor és deponent: forma passiva i significat actiu. Secutae sunt vol dir «van seguir», no «van ser seguides».","Secutae és femení plural perquè concorda amb el subjecte, tempestates, que va al final de la frase.","Continuos complures dies és acusatiu d'extensió en el temps: «durant molts dies seguits»."],
      tr: ["Van seguir seguits molts dies temporals","Van seguir durant molts dies seguits uns temporals","Durant molts dies seguits hi va haver temporals"]
    },
    {
      txt: "quae et nostros in castris continerent",
      type: ["sub","Sub. de relatiu (consecutiva)"],
      fixat: "<i>Quae</i> va amb <i>tempestates</i>, i el verb és en subjuntiu: la relativa diu la conseqüència, «uns temporals que retenien…».",
      rows: [
        ["quae","Nom. sg. f. / Nom. pl. f. / Nom. / Ac. pl. n.","Nom. pl. f.","Subjecte","els quals","g-relsubj"],
        ["et","conjunció","—","Nexe (et … et)","tant"],
        ["nostros","Ac. pl. m.","Ac. pl. m.","CD","els nostres"],
        ["in","preposició + abl.","—","CC de lloc on →","a"],
        ["castris","Dat. / Abl. pl.","Abl. pl. n.","","el campament"],
        ["continerent","3a pl. imperfet subj. actiu (contineo)","","Verb","retinguessin","",{parts:[["con","preverbi","","cum, «amb»"],["tin","arrel"],["e","vocal temàtica"],["re","temps","imperfet subj."],["nt","desinència","3a pl."]]}]
      ],
      notes: ["Antecedent de quae: tempestates (femení plural). Per això quae és nominatiu plural femení i fa de subjecte.","La relativa porta el verb en subjuntiu: té valor consecutiu, «uns temporals tals que retenien…».","Castra, -orum és un plural amb significat singular: «el campament».","Nostros: els nostres, és a dir, els soldats romans."],
      tr: ["els quals tant els nostres en el campament retinguessin","que retinguessin tant els nostres al campament","que retenien els nostres al campament"]
    },
    {
      txt: "et hostem a pugna prohiberent",
      type: ["sub","Sub. de relatiu (coordinada)"],
      fixat: "<i>Pugna</i> sembla un nominatiu, però va amb <i>a</i>: és ablatiu. <i>Prohibere aliquem a re</i>, «apartar algú d'una cosa».",
      rows: [
        ["et","conjunció","—","Nexe (correlació amb et)","com"],
        ["hostem","Ac. sg.","Ac. sg. m.","CD","l'enemic"],
        ["a","preposició + abl.","—","CC de separació →","de"],
        ["pugna","Nom. / Abl. sg.","Abl. sg.","","el combat"],
        ["prohiberent","3a pl. imperfet subj. actiu (prohibeo)","","Verb","apartessin","",{parts:[["pro","preverbi","","pro, «davant»"],["hib","arrel"],["e","vocal temàtica"],["re","temps","imperfet subj."],["nt","desinència","3a pl."]]}]
      ],
      notes: ["El subjecte és el mateix de la frase anterior: quae, els temporals.","Pugna podria ser nominatiu, però va regit per a, que vol ablatiu.","Prohibere aliquem a re: «apartar algú d'alguna cosa», «impedir-li-la»."],
      tr: ["com l'enemic del combat apartessin","com apartessin l'enemic del combat","i impedien a l'enemic de combatre"]
    },
    {
      txt: "Interim barbari nuntios in omnes partes dimiserunt",
      type: ["princ","Principal"],
      fixat: "<i>Barbari</i> podria ser genitiu singular, però el verb és plural: és el subjecte, «els bàrbars».",
      rows: [
        ["Interim","adverbi","—","CC de temps","mentrestant"],
        ["barbari","Gen. sg. / Nom. / Voc. pl.","Nom. pl. m.","Subjecte","els bàrbars","c-britania"],
        ["nuntios","Ac. pl.","Ac. pl. m.","CD","missatgers"],
        ["in","preposició + ac.","—","CC de direcció →","a"],
        ["omnes","Nom. / Ac. pl. m. / f.","Ac. pl. f.","","totes"],
        ["partes","Nom. / Ac. pl.","Ac. pl. f.","","parts"],
        ["dimiserunt","3a pl. perfet ind. actiu (dimitto)","","Verb","van enviar","g-compostos",{parts:[["di","preverbi","","dis-, «en diverses direccions»"],["mis","arrel","arrel de perfet"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["Barbari podria ser genitiu singular, però concorda amb dimiserunt (3a pl.): és el subjecte. Els bàrbars són els britans.","In + acusatiu indica direcció.","Dimitto és un verb compost: dis + mitto, «enviar en diverses direccions»."],
      tr: ["Mentrestant els bàrbars missatgers a totes parts van enviar","Mentrestant, els bàrbars van enviar missatgers a totes parts","Mentrestant, els bàrbars van enviar missatgers arreu"]
    },
    {
      txt: "paucitatemque nostrorum militum suis praedicaverunt",
      type: ["princ","Coordinada"],
      fixat: "<i>-que</i>, enganxat a <i>paucitatem</i>, és «i» davant de la paraula. I <i>praedico, -are</i> és «proclamar», no «predir».",
      rows: [
        ["paucitatemque","Ac. sg. (+ -que)","Ac. sg. f.","CD","i el petit nombre","g-que"],
        ["nostrorum","Gen. pl. m. / n.","Gen. pl. m.","CN de paucitatem →","nostres"],
        ["militum","Gen. pl.","Gen. pl. m.","","soldats"],
        ["suis","Dat. / Abl. pl.","Dat. pl. m.","CI","als seus"],
        ["praedicaverunt","3a pl. perfet ind. actiu (praedico)","","Verb","van proclamar","",{parts:[["prae","preverbi","","prae, «davant»"],["dic","arrel"],["a","vocal temàtica"],["v","temps","perfet"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["-que equival a un et posat davant de paucitatem: coordina aquesta frase amb l'anterior.","El subjecte és el mateix: els bàrbars. Suis: «als seus», els seus compatriotes.","Compte: praedico, -are (1a conjugació) vol dir «proclamar»; praedico, -ere (3a) vol dir «predir»."],
      tr: ["i el petit nombre dels nostres soldats als seus van proclamar","i van proclamar als seus el petit nombre dels nostres soldats","i van fer saber als seus que els nostres soldats eren pocs"]
    }
  ],
  umap: [[1,1,1,1,1,1,2,2,2,2,2,2,3,3,3,3,3],[4,4,4,4,4,4,4,5,5,5,5,5,5]],
  uvoc: [
    ["sequor","continuus","complures","dies","tempestas"],
    ["qui","et","noster","in","castra","contineo"],
    ["et","hostis","a","pugna","prohibeo"],
    ["interim","barbarus","nuntius","in","omnis","pars","dimitto"],
    ["paucitas","-que","noster","miles","suus","praedico"]
  ],
  lab: ["1a","1b","1c","2a","2b"],
  indep: [
    ["Secutae sunt continuos complures dies tempestates.","Ja és una frase independent."],
    ["Tempestates nostros in castris continebant.","Canvia el relatiu pel seu antecedent: quae → tempestates. El subjuntiu de la relativa passa a indicatiu: continerent → continebant."],
    ["Tempestates hostem a pugna prohibebant.","Fes explícit el subjecte (els temporals) i passa el verb a indicatiu: prohiberent → prohibebant."],
    ["Interim barbari nuntios in omnes partes dimiserunt.","Ja és una frase independent."],
    ["Barbari paucitatem nostrorum militum suis praedicaverunt.","Treu el -que i fes explícit el subjecte: els bàrbars."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: canvia el relatiu pel seu antecedent, posa els verbs de les subordinades en indicatiu i fes explícits els subjectes el·líptics.",
  otr: ["Durant molts dies seguits van venir uns temporals que retenien els nostres al campament i apartaven l'enemic del combat.", "Mentrestant, els bàrbars van enviar missatgers a totes parts i van fer saber als seus que els nostres soldats eren pocs."],
  fulltr: "Durant molts dies seguits van venir uns temporals que retenien els nostres al campament i apartaven l'enemic del combat. Mentrestant, els bàrbars van enviar missatgers a totes parts i van fer saber als seus que els nostres soldats eren pocs.",
  links: {

  }
});
