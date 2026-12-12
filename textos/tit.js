/* Les virtuts de l'emperador Tit — Llatí
   Font: PAU 2021 (convocatòria extraordinària), Comunitat Valenciana, Llatí II, opció 2. Eutropi, Breviari 7.21
   Format: vegeu README.md */
registraText({
  id: "tit",
  autor: "Eutropi",
  prova: "PAU 2021 · Comunitat Valenciana",
  nivell: "mitja",  // inici | mitja | pau
  lang: "Llatí",
  title: "Les virtuts de l'emperador Tit",
  source: "PAU 2021 (convocatòria extraordinària), Comunitat Valenciana, Llatí II, opció 2. Eutropi, Breviari 7.21",
  sourceLink: "c-eutropi",
  context: "L'emperador Vespasià acaba de morir. Eutropi, que al segle IV va resumir tota la història de Roma en un breviari, presenta el seu fill i successor.",
  text: [
    [["Huic"],["Titus"],["filius"],["successit,","v"],["qui","s"],["et"],["ipse"],["Vespasianus"],["est","v"],["dictus:","v"]],
    [["vir"],["omnium"],["virtutum"],["genere"],["mirabilis"],["adeo","s"],["ut","s"],["«amor"],["et"],["deliciae"],["humani"],["generis»"],["diceretur;","v"]],
    [["facundissimus,"],["bellicosissimus,"],["moderatissimus"],["[fuit].","v"]],
    [["Causas"],["Latine"],["egit,","v"],["poemata"],["et"],["tragoedias"],["Graece"],["composuit.","v"]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): successit, est dictus, diceretur, [fuit], egit, composuit. El fuit no és al text original: l'afegeix l'examen entre claudàtors.","<b>qui</b>: pronom relatiu. Obre una subordinada de relatiu.","<b>adeo … ut</b>: «fins a tal punt… que». Anuncien una subordinada consecutiva amb el verb en subjuntiu.","<b>Compte amb els et</b>: el de <i>et ipse</i> és un adverbi («també»), i els de <i>amor et deliciae</i> i <i>poemata et tragoedias</i> només uneixen paraules. Cap no separa frases.","<b>La coma abans de poemata</b>: les dues últimes oracions van juxtaposades, sense conjunció (asíndeton)."],
  vocab: [
    ["hic, haec, hoc","aquest"],
    ["Titus, -i","m. Tit"],
    ["filius, -ii","m. fill"],
    ["succedo, -is, -ere, -cessi, -cessum","succeir (+ dat.)"],
    ["qui, quae, quod","pron. relatiu el qual"],
    ["et","conj. i; adv. també"],
    ["ipse, -a, -um","ell mateix"],
    ["Vespasianus, -i","m. Vespasià"],
    ["dico, -is, -ere, dixi, dictum","dir; en passiva, ser anomenat"],
    ["vir, viri","m. home"],
    ["omnis, -e","tot"],
    ["virtus, -utis","f. virtut"],
    ["genus, -eris","n. gènere. També: mena"],
    ["mirabilis, -e","admirable"],
    ["adeo","adv. fins a tal punt"],
    ["ut","conj. + subj. que (consecutiu)"],
    ["amor, -oris","m. amor"],
    ["deliciae, -arum","f. pl. delícia. També: encant"],
    ["humanus, -a, -um","humà", ["e-homo"]],
    ["facundus, -a, -um","eloqüent"],
    ["bellicosus, -a, -um","bel·licós. També: valent a la guerra", ["e-bellum"]],
    ["moderatus, -a, -um","moderat"],
    ["sum, es, esse, fui","ser"],
    ["causa, -ae","f. causa. També: causa judicial, judici"],
    ["Latine","adv. en llatí"],
    ["ago, -is, -ere, egi, actum","portar; causas agere: pledejar. També: fer"],
    ["poema, -atis","n. poema"],
    ["tragoedia, -ae","f. tragèdia"],
    ["Graece","adv. en grec"],
    ["compono, -is, -ere, -posui, -positum","compondre"]
  ],
  units: [
    {
      txt: "Huic Titus filius successit",
      type: ["princ","Principal"],
      fixat: "<i>Huic</i> no és el subjecte: és datiu, perquè <i>succedo</i> porta datiu. «El va succeir», literalment «va succeir <b>a</b> aquest».",
      rows: [
        ["Huic","Dat. sg. m. / f. / n.","Dat. sg. m.","Complement de successit","a aquest"],
        ["Titus","Nom. sg.","Nom. sg.","Subjecte","Tit","c-tit"],
        ["filius","Nom. sg.","Nom. sg.","Aposició de Titus","fill"],
        ["successit","3a sg. perfet ind. actiu (succedo)","","Verb","va succeir","g-compostos",{parts:[["suc","preverbi","","sub, «sota» (sub- > suc-)"],["cess","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Succedo regeix datiu: huic, «a aquest», és a dir, a Vespasià, de qui parlava el text anterior.","Filius és aposició de Titus: concorda amb ell en cas.","Succedo és un verb compost: sub + cedo, «venir darrere»."],
      tr: ["A aquest Tit fill va succeir","Tit, el fill, va succeir aquest","El va succeir el seu fill Tit"]
    },
    {
      txt: "qui et ipse Vespasianus est dictus",
      type: ["sub","Subordinada de relatiu"],
      fixat: "Aquí <i>et</i> no uneix res: vol dir «també». I <i>dicor</i> porta un nominatiu: «va ser anomenat Vespasià».",
      rows: [
        ["qui","Nom. sg. m. / Nom. pl. m.","Nom. sg. m.","Subjecte","el qual","g-relatiu"],
        ["et","adverbi","—","Modifica ipse","també"],
        ["ipse","Nom. sg. m.","Nom. sg. m.","Reforça el subjecte","ell mateix"],
        ["Vespasianus","Nom. sg.","Nom. sg.","Predicatiu del subjecte","Vespasià"],
        ["est dictus","3a sg. perfet ind. passiu (dico)","","Verb (passiva)","va ser anomenat","g-dicor"]
      ],
      notes: ["Antecedent de qui: Titus.","Aquí et no és conjunció: és un adverbi, «també», com etiam.","Dicor (dico en passiva), «ser anomenat», porta un predicatiu en nominatiu: Vespasianus."],
      tr: ["el qual també ell mateix Vespasià va ser anomenat","el qual també va ser anomenat ell mateix Vespasià","que també es deia Vespasià"]
    },
    {
      txt: "vir omnium virtutum genere mirabilis adeo",
      type: ["princ","Principal (verb sobreentès)"],
      fixat: "No hi ha verb: s'hi sobreentén <i>fuit</i>, «va ser». I <i>adeo</i>, «tant», anuncia l'<i>ut</i> de la frase següent.",
      rows: [
        ["vir","Nom. / Voc. sg.","Nom. sg. m.","Aposició de Titus","un home"],
        ["omnium","Gen. pl.","Gen. pl. f.","CN de genere →","de totes"],
        ["virtutum","Gen. pl.","Gen. pl. f.","","les virtuts"],
        ["genere","Abl. sg.","Abl. sg. n.","CC de causa (ablatiu)","per la mena"],
        ["mirabilis","Nom. / Gen. sg. m. / f.","Nom. sg. m.","Complement de vir","admirable"],
        ["adeo","adverbi","—","Correlatiu d'ut","fins a tal punt"]
      ],
      notes: ["Aquesta frase no té verb: continua parlant de Tit, i s'hi sobreentén fuit.","Omnium virtutum genere: «per tota mena de virtuts». Genere és ablatiu de causa.","Adeo anuncia l'ut de la frase següent: és una consecutiva.","A la traducció ajustada, «de totes les virtuts per la mena» s'ordena com «per tota mena de virtuts»: és un canvi d'ordre, no de vocabulari."],
      tr: ["home de totes les virtuts per la mena admirable fins a tal punt","un home admirable fins a tal punt per tota mena de virtuts","un home tan admirable per tota mena de virtuts"]
    },
    {
      txt: "ut «amor et deliciae humani generis» diceretur",
      type: ["sub","Sub. consecutiva"],
      fixat: "<i>Ut</i> + subjuntiu després d'<i>adeo</i> («tant») és una consecutiva: «tant… que l'anomenaven».",
      rows: [
        ["ut","conjunció","—","Nexe (consecutiu)","que","g-consec"],
        ["amor","Nom. sg.","Nom. sg. m.","Predicatiu del subjecte →","amor"],
        ["et","conjunció","—","","i"],
        ["deliciae","Gen. / Dat. sg. / Nom. pl.","Nom. pl. f.","","delícia"],
        ["humani","Gen. sg. m. / n. / Nom. pl. m.","Gen. sg. n.","CN →","humà"],
        ["generis","Gen. sg.","Gen. sg. n.","","del gènere"],
        ["diceretur","3a sg. imperfet subj. passiu (dico)","","Verb (passiva)","fos anomenat","g-dicor",{parts:[["dic","arrel"],["e","vocal temàtica"],["re","temps","imperfet subj."],["tur","desinència","3a sg. passiva"]]}]
      ],
      notes: ["Ut + subjuntiu després d'adeo: subordinada consecutiva.","Com a la frase 1b, dicor porta predicatius en nominatiu: amor et deliciae.","Deliciae, -arum només té plural, però es tradueix en singular: «la delícia»."],
      tr: ["que «amor i delícia del gènere humà» fos anomenat","que fos anomenat «amor i delícia del gènere humà»","que l'anomenaven «l'amor i la delícia del gènere humà»"]
    },
    {
      txt: "facundissimus, bellicosissimus, moderatissimus [fuit]",
      type: ["princ","Principal"],
      fixat: "Tres superlatius en <i>-issimus</i>: «molt eloqüent, molt bel·licós, molt moderat».",
      rows: [
        ["facundissimus","Nom. sg. m. (superlatiu)","Nom. sg. m.","Atribut →","molt eloqüent","g-superl"],
        ["bellicosissimus","Nom. sg. m. (superlatiu)","Nom. sg. m.","","molt bel·licós","g-superl"],
        ["moderatissimus","Nom. sg. m. (superlatiu)","Nom. sg. m.","","molt moderat","g-superl"],
        ["[fuit]","3a sg. perfet ind. (sum)","","Verb copulatiu","va ser","",{parts:[["fu","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]
      ],
      notes: ["Tres superlatius en -issimus, tots atributs del subjecte el·líptic, Tit.","Fuit no és al text d'Eutropi: l'examen l'afegeix entre claudàtors perquè la frase s'entengui."],
      tr: ["molt eloqüent, molt bel·licós, molt moderat va ser","va ser molt eloqüent, molt bel·licós, molt moderat","Va ser eloqüentíssim, molt valent a la guerra i d'una gran moderació"]
    },
    {
      txt: "Causas Latine egit",
      type: ["princ","Principal"],
      fixat: "<i>Latine</i> és un adverbi, «en llatí». I <i>egit</i> és el perfet d'<i>ago</i>: l'arrel canvia.",
      rows: [["Causas","Ac. pl.","Ac. pl. f.","CD","causes"],["Latine","adverbi","—","CC de manera","en llatí"],["egit","3a sg. perfet ind. actiu (ago)","","Verb","va portar","",{parts:[["eg","arrel","arrel de perfet"],["it","desinència","3a sg. perfet"]]}]],
      notes: ["Causas agere és una expressió del dret: «pledejar», «defensar causes als tribunals».","Latine és un adverbi, no un adjectiu: «en llatí».","Egit és el perfet d'ago (egi): compte, l'arrel canvia.","Causas: aquí, causes judicials (judicis)."],
      tr: ["Causes en llatí va portar","Va portar causes en llatí","Va pledejar en llatí"]
    },
    {
      txt: "poemata et tragoedias Graece composuit",
      type: ["princ","Coordinada (asíndeton)"],
      fixat: "No hi ha cap conjunció entre les dues oracions (asíndeton): en català hi posem «i».",
      rows: [
        ["poemata","Nom. / Ac. pl. n.","Ac. pl. n.","CD →","poemes"],
        ["et","conjunció","—","","i"],
        ["tragoedias","Ac. pl.","Ac. pl. f.","","tragèdies"],
        ["Graece","adverbi","—","CC de manera","en grec"],
        ["composuit","3a sg. perfet ind. actiu (compono)","","Verb","va compondre","g-compostos",{parts:[["com","preverbi","","cum, «amb»"],["pos","arrel"],["u","temps","perfet"],["it","desinència","3a sg."]]}]
      ],
      notes: ["Aquesta oració va juxtaposada a l'anterior, sense conjunció: és un asíndeton. En català hi podem posar una «i».","Poema, -atis és un neutre de la 3a declinació, d'origen grec: el plural fa -ata.","Latine… Graece: el contrast entre les dues llengües de la cultura romana."],
      tr: ["poemes i tragèdies en grec va compondre","va compondre poemes i tragèdies en grec","i va escriure poemes i tragèdies en grec"]
    }
  ],
  umap: [[1,1,1,1,2,2,2,2,2,2],[3,3,3,3,3,3,4,4,4,4,4,4,4],[5,5,5,5],[6,6,6,7,7,7,7,7]],
  uvoc: [
    ["hic","Titus","filius","succedo"],
    ["qui","et","ipse","Vespasianus","dico"],
    ["vir","omnis","virtus","genus","mirabilis","adeo"],
    ["ut","amor","et","deliciae","humanus","genus","dico"],
    ["facundus","bellicosus","moderatus","sum"],
    ["causa","Latine","ago"],
    ["poema","et","tragoedia","Graece","compono"]
  ],
  lab: ["1a","1b","2a","2b","3a","4a","4b"],
  indep: [
    ["Huic Titus filius successit.","Ja és una frase independent."],
    ["Titus et ipse Vespasianus est dictus.","Canvia el relatiu pel seu antecedent: qui → Titus."],
    ["Titus vir omnium virtutum genere mirabilis fuit.","Afegeix el subjecte i el verb que se sobreentenen (Titus … fuit) i treu adeo, que només anuncia la consecutiva."],
    ["Titus «amor et deliciae humani generis» dicebatur.","Treu l'ut, fes explícit el subjecte i passa el verb a indicatiu: diceretur → dicebatur."],
    ["Titus facundissimus, bellicosissimus, moderatissimus fuit.","Fes explícit el subjecte el·líptic."],
    ["Titus causas Latine egit.","Fes explícit el subjecte el·líptic."],
    ["Titus poemata et tragoedias Graece composuit.","Fes explícit el subjecte el·líptic."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: canvia el relatiu pel seu antecedent, treu les conjuncions subordinants, posa els verbs en indicatiu i afegeix el subjecte i el verb que se sobreentenen.",
  otr: ["El va succeir el seu fill Tit, que també es deia Vespasià:", "un home tan admirable per tota mena de virtuts que l'anomenaven «amor i delícia del gènere humà».", "Va ser molt eloqüent, molt bel·licós i molt moderat.", "Va portar causes en llatí i va compondre poemes i tragèdies en grec."],
  fulltr: "El va succeir el seu fill Tit, que també es deia Vespasià: un home tan admirable per tota mena de virtuts que l'anomenaven «amor i delícia del gènere humà». Va ser molt eloqüent, molt bel·licós i molt moderat. Va portar causes en llatí i va compondre poemes i tragèdies en grec.",
  links: {

  }
});
