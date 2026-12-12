/* Dèdal i Ícar — Llatí
   Font: Adaptat d'Higí, Fàbules 40
   Format: vegeu README.md */
registraText({
  id: "dedal",
  autor: "Higí",
  prova: "Text adaptat",
  nivell: "inici",  // inici | mitja | pau
  lang: "Llatí",
  title: "Dèdal i Ícar",
  source: "Adaptat d'Higí, Fàbules 40",
  context: "Dèdal, arquitecte i inventor atenès, treballa a Creta per al rei Minos. El text explica què va fer per al Minotaure, com el rei el va castigar i com va intentar escapar amb el seu fill Ícar.",
  text: [
    [["Tunc"],["Daedalus"],["Minotauro"],["labyrinthum"],["inextricabili"],["exitu"],["fecit,","v"],["in","s"],["quo","s"],["est","v"],["conclusus.","v"]],
    [["Minos,"],["re"],["cognitā,","s"],["Daedalum"],["in"],["custodiam"],["coniecit.","v"]],
    [["Itaque","p"],["Daedalus"],["pennas"],["sibi"],["et"],["Icaro"],["filio"],["suo"],["fecit","v"],["et","p"],["inde"],["avolarunt.","v"]],
    [["Icarus"],["altius"],["volans,","s"],["a"],["sole"],["cerā"],["calefactā,","s"],["decidit","v"],["in"],["mare."]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): fecit, est conclusus, coniecit, fecit, avolarunt, decidit. Sis verbs: com a mínim sis frases.","<b>in quo</b>: pronom relatiu amb preposició. Obre una subordinada de relatiu.","<b>cognitā</b>: participi en ablatiu amb un nom en ablatiu (re): ablatiu absolut.","<b>Itaque</b>: connector («per tant»). Enllaça amb la frase anterior.","<b>et</b> (el segon): uneix dues frases. Compte: el primer <i>et</i> (sibi et Icaro) uneix només dues paraules, no separa res.","<b>volans</b>: participi de present concertat amb Icarus.","<b>calefactā</b>: participi en ablatiu amb un nom en ablatiu (cerā): un altre ablatiu absolut."],
  vocab: [
    ["tunc","adv. aleshores"],
    ["Daedalus, -i","m. Dèdal"],
    ["Minotaurus, -i","m. el Minotaure"],
    ["labyrinthus, -i","m. laberint"],
    ["inextricabilis, -e","impossible (de desfer, de trobar). També: inextricable"],
    ["exitus, -us","m. sortida"],
    ["facio, -is, -ere, feci, factum","fer"],
    ["in","prep. + ac. a; + abl. en. També: cap a (+ ac.)"],
    ["qui, quae, quod","pron. relatiu el qual"],
    ["concludo, -is, -ere, -clusi, -clusum","tancar"],
    ["Minos, -ois","m. Minos"],
    ["res, rei","f. fet. També: cosa"],
    ["cognosco, -is, -ere, -novi, -nitum","conèixer. També: assabentar-se"],
    ["custodia, -ae","f. presó. També: custòdia"],
    ["conicio, -is, -ere, -ieci, -iectum","llançar. També: ficar"],
    ["itaque","conj. per tant. També: així doncs"],
    ["penna, -ae","f. ploma. També: ales (en plural)"],
    ["sui, sibi, se","pron. reflexiu de 3a persona; sibi: per a ell"],
    ["et","conj. i"],
    ["Icarus, -i","m. Ícar"],
    ["filius, -ii","m. fill"],
    ["suus, -a, -um","seu, seva"],
    ["inde","adv. d'allà"],
    ["avolo, -as, -are, -avi, -atum","fugir volant"],
    ["altius","adv. (comparatiu) més amunt"],
    ["volo, -as, -are, -avi, -atum","volar"],
    ["a, ab","prep. + abl. per (agent). També: des de"],
    ["sol, solis","m. sol"],
    ["cera, -ae","f. cera"],
    ["calefacio, -is, -ere, -feci, -factum","escalfar", ["e-facio"]],
    ["decido, -is, -ere, -cidi","caure"],
    ["mare, -is","n. mar"]
  ],
  units: [
    {
      txt: "Tunc Daedalus Minotauro labyrinthum inextricabili exitu fecit",
      type: ["princ","Principal"],
      fixat: "<i>Minotauro</i> no és ablatiu, sinó datiu: «<b>per al</b> Minotaure». I <i>inextricabili exitu</i>, en ablatiu, descriu el laberint: «de sortida impossible».",
      rows: [
        ["Tunc","adverbi (no es declina)","—","CC de temps","aleshores"],
        ["Daedalus","Nom. sg.","Nom. sg.","Subjecte","Dèdal","c-dedal"],
        ["Minotauro","Dat. / Abl. sg.","Dat. sg.","CI (datiu d'interès)","per al Minotaure","c-minotaure"],
        ["labyrinthum","Ac. sg.","Ac. sg.","CD","un laberint","c-laberint"],
        ["inextricabili","Dat. / Abl. sg.","Abl. sg.","Compl. del nom de labyrinthum (abl. de qualitat) →","impossible","g-adj3"],
        ["exitu","Abl. sg.","Abl. sg.","","de sortida","g-decl4"],
        ["fecit","3a sg. perfet ind. actiu (facio)","","Verb","va fer","",{parts:[["fec","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Minotauro és datiu, no ablatiu: indica per a qui es fa el laberint.","Inextricabili només pot ser ablatiu aquí perquè concorda amb exitu, que només pot ser ablatiu.","Inextricabili exitu descriu el laberint: és un ablatiu de qualitat. «De sortida impossible»: no se'n podia sortir. També: de sortida inextricable."],
      tr: ["Aleshores Dèdal per al Minotaure un laberint de sortida impossible va fer","Aleshores Dèdal va fer per al Minotaure un laberint de sortida impossible","Aleshores Dèdal va construir per al Minotaure un laberint del qual era impossible sortir"]
    },
    {
      txt: "in quo est conclusus",
      type: ["sub","Subordinada de relatiu"],
      fixat: "<i>Est conclusus</i> és un sol verb: no tradueixis <i>est</i> per «és». És una passiva, «va ser tancat».",
      rows: [
        ["in","preposició + abl.","—","CC de lloc on →","en","g-relatiu"],
        ["quo","Abl. sg. m. / n.","Abl. sg. m.","","el qual (el laberint)","g-relatiu"],
        ["est conclusus","3a sg. perfet ind. passiu (concludo)","","Verb","va ser tancat","g-perfpas"]
      ],
      notes: ["Antecedent de quo: labyrinthum. Per gènere i nombre també podria ser Minotauro o Daedalus; decideix el sentit, perquè «en el qual» és un lloc.","Subjecte el·líptic: el Minotaure. Conclusus (masc. sg.) hi concorda.","Est conclusus és una sola forma verbal: no tradueixis est per «és»."],
      tr: ["en el qual va ser tancat","en el qual va ser tancat","i allà el van tancar"]
    },
    {
      txt: "re cognitā",
      type: ["part","Ablatiu absolut"],
      fixat: "Nom i participi en ablatiu, sols entre comes: ablatiu absolut. «Un cop conegut el fet».",
      rows: [
        ["re","Abl. sg. (5a decl.)","Abl. sg.","Subjecte de l'ablatiu absolut","el fet","g-decl5"],
        ["cognitā","Abl. sg. f. (la ā ho marca; sense la vocal llarga podria ser Nom. sg. f. o Nom./Ac. pl. n.)","Abl. sg. f.","Participi (predicat)","conegut","g-ablabs"]
      ],
      notes: ["Nom + participi en ablatiu, sense relació gramatical amb la resta de la frase: ablatiu absolut.","El participi perfet és passiu i anterior al verb principal: «un cop conegut el fet»."],
      tr: ["el fet conegut","un cop conegut el fet","quan se'n va assabentar"]
    },
    {
      txt: "Minos Daedalum in custodiam coniecit",
      type: ["princ","Principal"],
      fixat: "<i>In</i> amb acusatiu (<i>in custodiam</i>) diu cap a on: «a la presó». Compara-ho amb <i>in quo</i>, amb ablatiu, que diu on.",
      rows: [
        ["Minos","Nom. sg. (3a decl., nom grec)","Nom. sg.","Subjecte","Minos","c-minos"],
        ["Daedalum","Ac. sg.","Ac. sg.","CD","Dèdal","c-dedal"],
        ["in","preposició + ac.","—","CC de lloc a on →","a"],
        ["custodiam","Ac. sg.","Ac. sg.","","la presó"],
        ["coniecit","3a sg. perfet ind. actiu (conicio)","","Verb","va llançar","g-compostos",{parts:[["con","preverbi","","cum, «amb»"],["iec","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["In amb acusatiu indica direcció (lloc a on); amb ablatiu, lloc on. Compara-ho amb in quo.","Coniecit és un verb compost: con + iacio.","Coniecit, «va llançar». També: va ficar."],
      tr: ["Minos Dèdal a la presó va llançar","Minos va llançar Dèdal a la presó","Minos va fer tancar Dèdal a la presó"]
    },
    {
      txt: "Itaque Daedalus pennas sibi et Icaro filio suo fecit",
      type: ["princ","Principal"],
      fixat: "<i>Sibi</i> i <i>Icaro</i> van en datiu perquè els uneix <i>et</i>: «per a ell i per al seu fill Ícar».",
      rows: [
        ["Itaque","conjunció","—","Nexe (conclusiu)","per tant"],
        ["Daedalus","Nom. sg.","Nom. sg.","Subjecte","Dèdal","c-dedal"],
        ["pennas","Ac. pl.","Ac. pl.","CD","plomes"],
        ["sibi","Dat. sg. / pl.","Dat. sg.","CI →","per a ell"],
        ["et","conjunció","—","uneix sibi i Icaro","i"],
        ["Icaro","Dat. / Abl. sg.","Dat. sg.","CI (coordinat amb sibi)","per a Ícar","c-icar"],
        ["filio","Dat. / Abl. sg.","Dat. sg.","Aposició d'Icaro","fill"],
        ["suo","Dat. / Abl. sg. m. / n.","Dat. sg. m.","Concorda amb filio","seu"],
        ["fecit","3a sg. perfet ind. actiu (facio)","","Verb","va fer","",{parts:[["fec","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Icaro és datiu perquè va coordinat amb sibi, que és datiu: les paraules unides per et van en el mateix cas.","Filio suo és aposició d'Icaro: concorda amb ell en cas.","Pennas, «plomes». En plural també pot voler dir ales.","Sibi és reflexiu: es refereix al subjecte, Dèdal."],
      tr: ["Per tant Dèdal plomes per a ell i per a Ícar fill seu va fer","Per tant, Dèdal va fer plomes per a ell i per al seu fill Ícar","Així doncs, Dèdal es va fer unes ales de plomes per a ell i per al seu fill Ícar"]
    },
    {
      txt: "et inde avolarunt",
      type: ["princ","Coordinada"],
      fixat: "<i>Avolarunt</i> és la forma curta d'<i>avolaverunt</i>: «van fugir volant». El subjecte, plural, són Dèdal i Ícar.",
      rows: [
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["inde","adverbi","—","CC de lloc (d'on)","d'allà"],
        ["avolarunt","3a pl. perfet ind. actiu (avolo) = avolaverunt","","Verb","van fugir volant","g-compostos",{parts:[["a","preverbi","","ab, «lluny de»"],["vol","arrel"],["a","vocal temàtica"],["runt","desinència","3a pl. perfet (= -verunt)"]]}]
      ],
      notes: ["Avolarunt és la forma contracta d'avolaverunt.","El subjecte és el·líptic i plural: Dèdal i Ícar.","Avolo és un verb compost: a(b) + volo, «volar lluny d'un lloc»."],
      tr: ["i d'allà van fugir volant","i d'allà van fugir volant","i se'n van anar volant"]
    },
    {
      txt: "altius volans",
      type: ["part","Participi concertat"],
      fixat: "<i>Volans</i> no és un verb conjugat: és un participi que va amb <i>Icarus</i>, «volant».",
      rows: [["altius","adverbi comparatiu (d'alte)","—","CC de lloc","més amunt"],["volans","Nom. sg. m. / f. / n. (o Ac. sg. n.)","Nom. sg. m.","Participi concertat amb Icarus","volant","g-partconc"]],
      notes: ["Volans concorda amb Icarus (Nom. sg. m.): és un participi concertat.","Es pot traduir amb un gerundi o amb una subordinada: «com que volava»."],
      tr: ["més amunt volant","volant més amunt","com que volava massa amunt"]
    },
    {
      txt: "a sole cerā calefactā",
      type: ["part","Ablatiu absolut"],
      fixat: "<i>A sole</i> no és «des del sol»: amb un participi passiu, <i>a</i> + ablatiu és el complement agent, «<b>pel</b> sol».",
      rows: [
        ["a","preposició + abl.","—","Complement agent →","per"],
        ["sole","Abl. sg.","Abl. sg.","","el sol"],
        ["cerā","Abl. sg.","Abl. sg.","Subjecte de l'ablatiu absolut","la cera"],
        ["calefactā","Abl. sg. f.","Abl. sg. f.","Participi (predicat)","escalfada","g-ablabs"]
      ],
      notes: ["El nucli és cerā calefactā (ablatiu absolut). A sole n'és el complement agent, perquè el participi és passiu.","Calefacio és un verb compost: cale(o) + facio, «fer calent»."],
      tr: ["pel sol la cera escalfada","escalfada la cera pel sol","quan el sol li va fondre la cera"]
    },
    {
      txt: "Icarus decidit in mare",
      type: ["princ","Principal"],
      fixat: "<i>Mare</i> acaba en <i>-e</i>, però és acusatiu: va amb <i>in</i> de direcció, «cau <b>al</b> mar».",
      rows: [
        ["Icarus","Nom. sg.","Nom. sg.","Subjecte","Ícar","c-icar"],
        ["decidit","3a sg. ind. actiu: present (dēcĭdit) o perfet (dēcīdit)","","Verb","va caure","g-compostos",{parts:[["de","preverbi","","de, «avall»"],["cid","arrel"],["it","desinència","3a sg."]]}],
        ["in","preposició + ac.","—","CC de lloc a on →","a"],
        ["mare","Nom. / Ac. sg. n.","Ac. sg.","","el mar"]
      ],
      notes: ["Decidit pot ser present o perfet: només ho distingeix la quantitat de la i. En una narració en passat, és perfet.","Mare és acusatiu perquè va amb in de direcció (cau cap al mar)."],
      tr: ["Ícar va caure al mar","Ícar va caure al mar","Ícar va caure al mar"]
    }
  ],
  umap: [[1,1,1,1,1,1,1,2,2,2,2],[4,3,3,4,4,4,4],[5,5,5,5,5,5,5,5,5,6,6,6],[9,7,7,8,8,8,8,9,9,9]],
  uvoc: [
    ["tunc","Daedalus","Minotaurus","labyrinthus","inextricabilis","exitus","facio"],
    ["in","qui","concludo"],
    ["res","cognosco"],
    ["Minos","Daedalus","in","custodia","conicio"],
    ["itaque","Daedalus","penna","sui","et","Icarus","filius","suus","facio"],
    ["et","inde","avolo"],
    ["altius","volo"],
    ["a","sol","cera","calefacio"],
    ["Icarus","decido","in","mare"]
  ],
  order: [0,1,3,2,4,5,8,6,7],
  lab: ["1a","1b","2a","2b","3a","3b","4a","4b","4c"],
  indep: [
    ["Tunc Daedalus Minotauro labyrinthum inextricabili exitu fecit.","Ja és una frase independent."],
    ["Minotaurus in labyrintho est conclusus.","Canvia el relatiu pel seu antecedent, en el cas que demana la frase: quo (abl.) → labyrintho (abl.). El subjecte el·líptic és el Minotaure."],
    ["Res cognita est.","Ablatiu absolut → posa el nom i el participi en nominatiu i afegeix est: re cognitā → res cognita est, «el fet va ser conegut»."],
    ["Minos Daedalum in custodiam coniecit.","Ja és una frase independent: només cal ajuntar els dos trossos."],
    ["Daedalus pennas sibi et Icaro filio suo fecit.","Treu Itaque: només enllaça amb la frase anterior."],
    ["Daedalus et Icarus inde avolarunt.","Fes explícit el subjecte el·líptic: qui fuig volant són Dèdal i Ícar."],
    ["Icarus altius volabat.","Participi concertat → verb conjugat amb el mateix subjecte: volans → volabat, «volava»."],
    ["Cera a sole calefacta est.","Ablatiu absolut → nominatiu + est: cerā calefactā → cera calefacta est. A sole es manté com a complement agent."],
    ["Icarus in mare decidit.","Ja és una frase independent: només cal ajuntar els dos trossos."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: canvia el relatiu pel seu antecedent, posa els ablatius absoluts en nominatiu amb est, conjuga els participis i fes explícits els subjectes el·líptics.",
  otr: ["Aleshores Dèdal va fer per al Minotaure un laberint de sortida impossible, en el qual va ser tancat.", "Minos, un cop conegut el fet, va llançar Dèdal a la presó.", "Per tant, Dèdal va fer plomes per a ell i per al seu fill Ícar, i d'allà van fugir volant.", "Ícar, com que volava més amunt, va caure al mar, perquè el sol va escalfar la cera."],
  fulltr: "Aleshores Dèdal va fer per al Minotaure un laberint de sortida impossible, en el qual va ser tancat. Minos, un cop conegut el fet, va llançar Dèdal a la presó. Per tant, Dèdal va fer plomes per a ell i per al seu fill Ícar, i d'allà van fugir volant. Ícar, com que volava més amunt, va caure al mar, perquè el sol va escalfar la cera.",
  links: {
    Daedalus: "c-dedal",
    Minotauro: "c-minotaure",
    labyrinthum: "c-laberint",
    "Minos,": "c-minos",
    Icaro: "c-icar",
    Icarus: "c-icar",
    inextricabili: "g-adj3",
    exitu: "g-decl4",
    quo: "g-relatiu",
    "cognitā,": "g-ablabs",
    "calefactā,": "g-ablabs",
    "volans,": "g-partconc",
    decidit: "g-compostos"
  }
});
