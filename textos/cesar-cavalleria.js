/* La cavalleria de Cèsar — Llatí
   Font: PAU 2026 (convocatòria ordinària, model 2), Universitat de les Illes Balears, Llatí II, text A. Juli Cèsar, De bello Gallico 4.37.2-4
   Format: vegeu README.md */
registraText({
  id: "cesar-cavalleria",
  autor: "Juli Cèsar",
  prova: "PAU 2026 · Illes Balears",
  nivell: "pau",  // inici | mitja | pau
  lang: "Llatí",
  title: "La cavalleria de Cèsar",
  source: "PAU 2026 (convocatòria ordinària, model 2), Universitat de les Illes Balears, Llatí II, text A. Juli Cèsar, De bello Gallico 4.37.2-4",
  sourceLink: "c-cesar",
  context: "Any 55 aC, en plena guerra de les Gàl·lies: Cèsar acaba de tornar de la primera expedició a Britània. A la costa de la Gàl·lia, els morins, un poble belga, ataquen uns tres-cents soldats romans que han desembarcat lluny del campament, i Cèsar hi envia la cavalleria.",
  notes: ["fortissime: adverbi en grau superlatiu, «amb molta valentia», «molt valentament».","in conspectum uenire: «aparèixer»."],
  text: [
    [["Hac"],["re"],["nuntiata,","s"],["Caesar"],["omnem"],["equitatum"],["ad"],["suos"],["misit.","v"]],
    [["Interim"],["nostri"],["milites"],["impetum"],["hostium"],["sustinuerunt","v"],["atque","p"],["fortissime"],["pugnauerunt","v"],["et,","p"],["paucis"],["uulneribus"],["acceptis,","s"],["complures"],["ex"],["iis"],["occiderunt.","v"]],
    [["Postquam","s"],["equitatus"],["noster"],["in"],["conspectum"],["uenit,","v"],["hostes"],["terga"],["uerterunt","v"],["magnusque","pe"],["eorum"],["numerus"],["occisus","v"],["est.","v"]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): misit, sustinuerunt, pugnauerunt, occiderunt, uenit, uerterunt, occisus est. Set verbs: set frases.","<b>Participis</b>: nuntiata i acceptis. Cadascun forma un ablatiu absolut amb el nom que l'acompanya (<i>hac re</i>, <i>paucis uulneribus</i>): dues frases més.","<b>atque</b> i <b>et</b>: coordinen els tres verbs de l'oració 2, que comparteixen el subjecte <i>nostri milites</i>.","<b>postquam</b>: «després que». Obre una subordinada temporal.","<b>-que</b> (magnusque): conjunció enclítica, equival a un et davant de la paraula. Coordina les dues oracions principals de l'oració 3."],
  vocab: [
    ["hic, haec, hoc","aquest"],
    ["res, rei","f. cosa"],
    ["nuntio, -as, -are, -aui, -atum","anunciar"],
    ["Caesar, -aris","m. Cèsar"],
    ["omnis, -e","tot"],
    ["equitatus, -us","m. cavalleria"],
    ["ad","prep. + ac. a. També: cap a"],
    ["suus, -a, -um","seu; sui: els seus"],
    ["mitto, -is, -ere, misi, missum","enviar"],
    ["interim","adv. mentrestant"],
    ["noster, -tra, -trum","nostre"],
    ["miles, -itis","m. soldat"],
    ["impetus, -us","m. atac"],
    ["hostis, -is","m. enemic"],
    ["sustineo, -es, -ere, -tinui, -tentum","sostenir. També: aguantar"],
    ["atque","conj. i"],
    ["fortiter","adv. amb valentia; fortissime (superlatiu): amb molta valentia. També: molt valentament"],
    ["pugno, -as, -are, -aui, -atum","lluitar"],
    ["et","conj. i"],
    ["paucus, -a, -um","poc"],
    ["uulnus, -eris","n. ferida"],
    ["accipio, -is, -ere, -cepi, -ceptum","rebre", ["e-capio"]],
    ["complures, -a","molts"],
    ["ex, e","prep. + abl. de; amb valor partitiu: d'entre"],
    ["is, ea, id","ell, ella"],
    ["occido, -is, -ere, -cidi, -cisum","matar"],
    ["postquam","conj. després que"],
    ["in","prep. + ac. a; + abl. en"],
    ["conspectus, -us","m. vista; in conspectum uenire: aparèixer"],
    ["uenio, -is, -ire, ueni, uentum","venir"],
    ["tergum, -i","n. esquena"],
    ["uerto, -is, -ere, uerti, uersum","girar"],
    ["-que","conj. enclítica i"],
    ["magnus, -a, -um","gran"],
    ["numerus, -i","m. nombre"]
  ],
  units: [
    {
      txt: "Hac re nuntiata",
      type: ["part","Ablatiu absolut"],
      fixat: "Nom i participi en ablatiu, entre comes: ablatiu absolut. «Anunciada aquesta cosa».",
      rows: [
        ["Hac","Abl. sg. f.","Abl. sg. f.","Determinant de re","aquesta"],
        ["re","Abl. sg. (5a decl.)","Abl. sg. f.","Subjecte de l'ablatiu absolut","cosa","g-decl5"],
        ["nuntiata","Nom. / Abl. sg. f. / Nom. / Ac. pl. n.","Abl. sg. f.","Participi (predicat)","anunciada","g-ablabs"]
      ],
      notes: ["Un ablatiu absolut és un nom i un participi en ablatiu, normalment separats per una coma. No depenen de cap altra paraula de la frase.","Es pot traduir de manera literal («anunciada aquesta cosa») o amb «un cop + participi» («un cop anunciat això»).","Nuntiata és participi de perfet passiu: l'acció és anterior a la del verb principal."],
      tr: ["aquesta cosa anunciada","anunciada aquesta cosa","un cop anunciat això"]
    },
    {
      txt: "Caesar omnem equitatum ad suos misit",
      type: ["princ","Principal"],
      fixat: "<i>Suos</i> no va amb cap nom: vol dir «els seus», els soldats de Cèsar.",
      rows: [
        ["Caesar","Nom. / Voc. sg.","Nom. sg. m.","Subjecte","Cèsar","c-cesar"],
        ["omnem","Ac. sg. m. / f.","Ac. sg. m.","CD →","tota"],
        ["equitatum","Ac. sg. (4a decl.)","Ac. sg. m.","","la cavalleria","c-cavalleria"],
        ["ad","preposició + ac.","—","CC de lloc (direcció) →","a"],
        ["suos","Ac. pl. m.","Ac. pl. m.","","els seus"],
        ["misit","3a sg. perfet ind. actiu (mitto)","","Verb","va enviar","",{parts:[["mis","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Suos és un possessiu substantivat: «els seus», és a dir, els seus soldats.","Omnem és un adjectiu que concorda amb equitatum.","Equitatus, -us és de la 4a declinació: l'acusatiu singular fa -um, com a la 2a.","La cavalleria de Cèsar sovint no eren ciutadans romans, sinó auxiliars gals i germànics."],
      tr: ["Cèsar tota la cavalleria als seus va enviar","Cèsar va enviar tota la cavalleria als seus","Cèsar va enviar tota la cavalleria a ajudar els seus"]
    },
    {
      txt: "Interim nostri milites impetum hostium sustinuerunt",
      type: ["princ","Principal"],
      fixat: "<i>Milites</i> podria ser acusatiu, però concorda amb <i>sustinuerunt</i>, que és plural: és el subjecte.",
      rows: [
        ["Interim","adverbi","—","CC de temps","mentrestant"],
        ["nostri","Gen. sg. m. / n. / Nom. pl. m.","Nom. pl. m.","Subjecte →","nostres"],
        ["milites","Nom. / Ac. pl.","Nom. pl. m.","","els soldats"],
        ["impetum","Ac. sg. (4a decl.)","Ac. sg. m.","CD","l'atac"],
        ["hostium","Gen. pl.","Gen. pl. m.","CN d'impetum","dels enemics","c-morins"],
        ["sustinuerunt","3a pl. perfet ind. actiu (sustineo)","","Verb","van sostenir","g-compostos",{parts:[["sus","preverbi","","sub, «sota» (sub- > sus-)"],["tin","arrel"],["u","temps","perfet"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["Per no perdre't en una frase llarga, busca primer tots els verbs conjugats: en aquesta oració n'hi ha tres. Les conjuncions atque i et et diuen que van coordinats i que comparteixen el subjecte.","Els enemics són els morins, un poble belga de la costa de la Gàl·lia.","Milites podria ser acusatiu, però concorda amb sustinuerunt (3a pl.): és el subjecte.","Sustineo és un verb compost: sub + teneo. Sustinuerunt, «van sostenir». També: van aguantar."],
      tr: ["Mentrestant els nostres soldats l'atac dels enemics van sostenir","Mentrestant, els nostres soldats van sostenir l'atac dels enemics","Mentrestant, els nostres soldats van aguantar l'atac dels enemics"]
    },
    {
      txt: "atque fortissime pugnauerunt",
      type: ["princ","Coordinada"],
      fixat: "<i>Fortissime</i> és un adverbi en superlatiu: «amb molta valentia».",
      rows: [
        ["atque","conjunció","—","Nexe (copulatiu)","i"],
        ["fortissime","adverbi superlatiu (de fortiter)","—","CC de mode","amb molta valentia","g-superl"],
        ["pugnauerunt","3a pl. perfet ind. actiu (pugno)","","Verb","van lluitar","",{parts:[["pugn","arrel"],["a","vocal temàtica"],["u","temps","perfet"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["Atque coordina aquesta oració amb l'anterior. El subjecte és el mateix: nostri milites.","Fortissime és el superlatiu de l'adverbi fortiter (nota 1 de l'examen). També: molt valentament."],
      tr: ["i amb molta valentia van lluitar","i van lluitar amb molta valentia","i van lluitar amb molta valentia"]
    },
    {
      txt: "et … complures ex iis occiderunt",
      type: ["princ","Coordinada"],
      fixat: "<i>Occido</i> amb CD és «matar», no «morir». I entre <i>et</i> i <i>complures</i> hi ha un ablatiu absolut: salta'l.",
      rows: [
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["complures","Nom. / Ac. pl. m. / f.","Ac. pl. m.","CD","molts"],
        ["ex","preposició + abl.","—","Complement partitiu →","d'entre"],
        ["iis","Dat. / Abl. pl.","Abl. pl. m.","","ells"],
        ["occiderunt","3a pl. perfet ind. actiu (occido)","","Verb","van matar","g-compostos",{parts:[["oc","preverbi","","ob, «contra» (ob- > oc-)"],["cid","arrel"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["Entre et i complures hi ha l'ablatiu absolut paucis uulneribus acceptis: el traiem i l'analitzem a part.","El subjecte és el mateix: nostri milites. Ex iis, «d'entre ells»: els enemics.","Compte: occīdo (de caedo) vol dir «matar»; occĭdo (de cado) vol dir «caure», «morir». Aquí porta CD, complures: és «matar».","A la traducció ajustada, el pronom «en» anticipa «d'entre ells», com fem en català."],
      tr: ["i molts d'entre ells van matar","i en van matar molts d'entre ells","i en van matar molts"]
    },
    {
      txt: "paucis uulneribus acceptis",
      type: ["part","Ablatiu absolut"],
      fixat: "<i>Acceptis</i> és neutre perquè <i>uulnus, -eris</i> és neutre: «rebudes poques ferides».",
      rows: [
        ["paucis","Dat. / Abl. pl.","Abl. pl. n.","Concorda amb uulneribus","poques"],
        ["uulneribus","Dat. / Abl. pl.","Abl. pl. n.","Subjecte de l'ablatiu absolut","ferides"],
        ["acceptis","Dat. / Abl. pl. m. / f. / n.","Abl. pl. n.","Participi (predicat)","rebudes","g-ablabs"]
      ],
      notes: ["Nom + participi en ablatiu, entre comes i sense relació gramatical amb la resta de la frase: ablatiu absolut.","Acceptis és participi de perfet passiu d'accipio: l'acció és anterior a la del verb principal.","Uulnus, -eris és neutre de la 3a declinació: per això acceptis és neutre."],
      tr: ["poques ferides rebudes","rebudes poques ferides","després de rebre poques ferides"]
    },
    {
      txt: "Postquam equitatus noster in conspectum uenit",
      type: ["sub","Sub. temporal"],
      fixat: "<i>In conspectum uenire</i>, literalment «venir a la vista», vol dir «aparèixer».",
      rows: [
        ["Postquam","conjunció","—","Nexe (temporal)","després que"],
        ["equitatus","Nom. / Gen. sg. / Nom. / Ac. pl. (4a decl.)","Nom. sg. m.","Subjecte →","la cavalleria","g-decl4"],
        ["noster","Nom. sg. m.","Nom. sg. m.","","nostra"],
        ["in","preposició + ac.","—","CC de lloc (direcció) →","a"],
        ["conspectum","Ac. sg. (4a decl.)","Ac. sg. m.","","la vista"],
        ["uenit","3a sg. ind. actiu: present (uĕnit) o perfet (uēnit) (uenio)","","Verb","va venir","",{parts:[["uen","arrel","arrel de perfet (ē llarga)"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["In conspectum uenire, literalment «venir a la vista», vol dir «aparèixer» (nota 2 de l'examen). Per això la traducció ajustada diu «va aparèixer».","Uenit pot ser present o perfet: només ho distingeix la quantitat de la e. Després de postquam i en una narració en passat, és perfet.","Equitatus podria ser genitiu singular o plural, però concorda amb uenit (3a sg.): és el subjecte."],
      tr: ["Després que la cavalleria nostra a la vista va venir","després que la nostra cavalleria va aparèixer","Quan va aparèixer la nostra cavalleria"]
    },
    {
      txt: "hostes terga uerterunt",
      type: ["princ","Principal"],
      fixat: "<i>Hostes</i> i <i>terga</i> poden ser nominatiu o acusatiu: el sentit decideix qui gira l'esquena. I «girar les esquenes» vol dir fugir.",
      rows: [
        ["hostes","Nom. / Ac. pl.","Nom. pl. m.","Subjecte","els enemics","c-morins"],
        ["terga","Nom. / Ac. pl. n.","Ac. pl. n.","CD","les esquenes"],
        ["uerterunt","3a pl. perfet ind. actiu (uerto)","","Verb","van girar","",{parts:[["uert","arrel","arrel de perfet"],["erunt","desinència","3a pl. perfet"]]}]
      ],
      notes: ["Hostes i terga poden ser nominatiu o acusatiu. Qui fa l'acció són els enemics: hostes és el subjecte i terga, el CD.","«Girar les esquenes» vol dir fugir."],
      tr: ["els enemics les esquenes van girar","els enemics van girar les esquenes","els enemics van fugir"]
    },
    {
      txt: "magnusque eorum numerus occisus est",
      type: ["princ","Coordinada"],
      fixat: "<i>Numerus</i> és singular, encara que siguin molts enemics: per això el verb, <i>occisus est</i>, va en singular.",
      rows: [
        ["magnusque","Nom. sg. m. (+ -que)","Nom. sg. m.","Concorda amb numerus","i un gran","g-que"],
        ["eorum","Gen. pl. m. / n.","Gen. pl. m.","CN de numerus","d'ells"],
        ["numerus","Nom. sg.","Nom. sg. m.","Subjecte","nombre"],
        ["occisus est","3a sg. perfet ind. passiu (occido)","","Verb (passiva)","va ser mort","g-perfpas",{veu:"passiva"}]
      ],
      notes: ["-que enganxat al final d'una paraula equival a «i» posat davant d'aquella paraula: magnusque = «i un gran…». Coordina aquesta oració amb l'anterior.","Occisus est és perfet passiu: participi (occisus, que concorda amb numerus) + est.","Numerus és singular: per això el verb va en singular, encara que parli de molts enemics."],
      tr: ["i un gran d'ells nombre va ser mort","i un gran nombre d'ells va ser mort","i en van morir molts"]
    }
  ],
  umap: [[1,1,1,2,2,2,2,2,2],[3,3,3,3,3,3,4,4,4,5,6,6,6,5,5,5,5],[7,7,7,7,7,7,8,8,8,9,9,9,9,9]],
  uvoc: [
    ["hic","res","nuntio"],
    ["Caesar","omnis","equitatus","ad","suus","mitto"],
    ["interim","noster","miles","impetus","hostis","sustineo"],
    ["atque","fortiter","pugno"],
    ["et","complures","ex","is","occido"],
    ["paucus","uulnus","accipio"],
    ["postquam","equitatus","noster","in","conspectus","uenio"],
    ["hostis","tergum","uerto"],
    ["-que","magnus","is","numerus","occido"]
  ],
  order: [1,0,2,3,4,5,7,8,6],
  lab: ["1a","1b","2a","2b","2c","2d","3a","3b","3c"],
  indep: [
    ["Haec res nuntiata est.","Ablatiu absolut → posa el nom i el participi en nominatiu i afegeix est: hac re nuntiata → haec res nuntiata est, «aquesta cosa va ser anunciada»."],
    ["Caesar omnem equitatum ad suos misit.","Ja és una frase independent."],
    ["Interim nostri milites impetum hostium sustinuerunt.","Ja és una frase independent."],
    ["Nostri milites fortissime pugnauerunt.","Treu atque i fes explícit el subjecte: nostri milites."],
    ["Nostri milites complures ex iis occiderunt.","Treu et i fes explícit el subjecte: nostri milites."],
    ["Pauca uulnera accepta sunt.","Ablatiu absolut → nominatiu + sunt: paucis uulneribus acceptis → pauca uulnera accepta sunt, «van ser rebudes poques ferides»."],
    ["Equitatus noster in conspectum uenit.","Treu postquam."],
    ["Hostes terga uerterunt.","Ja és una frase independent."],
    ["Magnus eorum numerus occisus est.","Treu el -que."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: posa els ablatius absoluts en nominatiu amb est o sunt, treu les conjuncions i fes explícits els subjectes el·líptics.",
  otr: ["Anunciada aquesta cosa, Cèsar va enviar tota la cavalleria als seus.","Mentrestant, els nostres soldats van sostenir l'atac dels enemics i van lluitar amb molta valentia i, rebudes poques ferides, en van matar molts d'entre ells.","Després que la nostra cavalleria va aparèixer, els enemics van girar les esquenes i un gran nombre d'ells va ser mort."],
  fulltr: "Anunciada aquesta cosa, Cèsar va enviar tota la cavalleria als seus. Mentrestant, els nostres soldats van sostenir l'atac dels enemics i van lluitar amb molta valentia i, rebudes poques ferides, en van matar molts d'entre ells. Després que la nostra cavalleria va aparèixer, els enemics van girar les esquenes i un gran nombre d'ells va ser mort.",
  links: {

  },
  preguntes: [
    {
      num: "A.2", tipus: "Sintaxi", punts: 2, frase: "1a",
      enunciat: "Anàlisi sintàctica del període següent: <i>Hac re nuntiata, Caesar omnem equitatum ad suos misit. Interim nostri milites impetum hostium sustinuerunt atque fortissime pugnauerunt.</i>",
      solucio: "<p><b>Primera oració</b>: és simple.</p><ul><li><i>Hac re nuntiata</i>: ablatiu absolut amb valor de CC de temps. <i>re</i> fa de subjecte, <i>nuntiata</i> és el predicat (participi) i <i>hac</i> és el determinant de <i>re</i>.</li><li><i>Caesar</i>: subjecte.</li><li><i>misit</i>: nucli del predicat.</li><li><i>omnem equitatum</i>: CD (<i>omnem</i> és un adjectiu que concorda amb <i>equitatum</i>).</li><li><i>ad suos</i>: CC de lloc (direcció). <i>suos</i> és un adjectiu possessiu substantivat.</li></ul><p><b>Segona oració</b>: són dues oracions coordinades copulatives, unides per <i>atque</i>.</p><ul><li><i>nostri milites</i>: subjecte comú de les dues oracions (<i>nostri</i> és un adjectiu que concorda amb <i>milites</i>).</li><li><i>Interim</i>: CC de temps.</li><li>1a coordinada: <i>sustinuerunt</i> és el nucli del predicat i <i>impetum</i> és el CD. <i>hostium</i> és el CN d'<i>impetum</i>.</li><li>2a coordinada: <i>pugnauerunt</i> és el nucli del predicat i <i>fortissime</i> és el CC de mode.</li></ul>"
    },
    {
      num: "A.3", tipus: "Morfologia", punts: 1,
      enunciat: "Indiqueu quina morfologia tenen les paraules subratllades al text: <i>re, milites, sustinuerunt, acceptis, equitatus</i>.",
      adaptat: "Enunciat original en català balear (UIB): «Indicau…»; adaptat al català central.",
      solucio: "<ul><li><b>re</b>: ablatiu singular femení de <i>res, rei</i> (5a declinació).</li><li><b>milites</b>: nominatiu plural masculí de <i>miles, militis</i> (3a declinació).</li><li><b>sustinuerunt</b>: 3a persona plural del perfet d'indicatiu actiu de <i>sustineo, -ere</i> (2a conjugació).</li><li><b>acceptis</b>: participi de perfet passiu, ablatiu plural neutre (concorda amb <i>uulneribus</i>), d'<i>accipio, -ere</i> (3a conjugació mixta).</li><li><b>equitatus</b>: nominatiu singular masculí d'<i>equitatus, -us</i> (4a declinació).</li></ul>"
    }
  ]
});
