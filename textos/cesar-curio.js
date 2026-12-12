/* El campament de Curió — Llatí
   Font: PAU 2025-2026 (convocatòria ordinària), Universidad de Oviedo (Principat d'Astúries), Latín II. Adaptat de Juli Cèsar, De bello civili 2.24
   Format: vegeu README.md */
registraText({
  id: "cesar-curio",
  autor: "Juli Cèsar",
  prova: "PAU 2026 · Astúries",
  nivell: "mitja",  // inici | mitja | pau
  lang: "Llatí",
  title: "El campament de Curió",
  source: "PAU 2025-2026 (convocatòria ordinària), Universidad de Oviedo (Principat d'Astúries), Latín II. Adaptat de Juli Cèsar, De bello civili 2.24",
  sourceLink: "c-cesar",
  context: "Any 49 aC, al començament de la guerra civil entre Cèsar i Pompeu. Gai Escriboni Curió, partidari de Cèsar, desembarca a l'Àfrica, a l'actual Tunísia, per lluitar contra els pompeians i el seu aliat, el rei Juba de Numídia. Acampa en un turó vora el mar, prop de la ciutat d'Útica, i ha d'esperar la resta de les seves tropes.",
  notes: ["Curio, -onis (m.): «Curió»."],
  text: [
    [["Castra"],["erant","v"],["ad"],["bellum"],["aptissima"],["et"],["loci"],["munitione"],["et"],["maris"],["propinquitate"],["et"],["aquae"],["copia."]],
    [["Non"],["frumentum,"],["cuius","s"],["erant","v"],["plenissimi"],["agri,"],["deficere"],["poterat.","v"]],
    [["Itaque","p"],["omnium"],["suorum"],["consensu"],["Curio"],["reliquas"],["copias"],["exspectare"],["et"],["bellum"],["ducere"],["parabat.","v"]]
  ],
  sepnotes: ["<b>Verbs conjugats</b> (subratllats): erant, erant, poterat, parabat. Quatre verbs: quatre frases.","<b>cuius</b>: relatiu. Obre una subordinada de relatiu dins de l'oració 2; el seu antecedent és <i>frumentum</i>.","<b>Infinitius</b>: deficere, exspectare i ducere no són verbs conjugats i no obren cap frase nova. Depenen de <i>poterat</i> i de <i>parabat</i>.","<b>et … et … et</b> (oració 1): no uneix verbs, sinó tres ablatius. No separa frases.","<b>itaque</b>: connector, «per tant». Lliga l'oració 3 amb el que s'ha dit abans."],
  vocab: [
    ["castra, -orum","n. pl. campament"],
    ["sum, es, esse, fui","ser"],
    ["ad","prep. + ac. per a. També: a, cap a"],
    ["bellum, -i","n. guerra"],
    ["aptus, -a, -um","apte; aptissimus (superlatiu): molt apte. També: adequat, idoni"],
    ["et","conj. i; et … et: tant … com"],
    ["locus, -i","m. lloc"],
    ["munitio, -onis","f. fortificació. També: defensa"],
    ["mare, -is","n. mar"],
    ["propinquitas, -atis","f. proximitat"],
    ["aqua, -ae","f. aigua"],
    ["copia, -ae","f. abundància; copiae (pl.): tropes"],
    ["non","adv. no"],
    ["frumentum, -i","n. blat"],
    ["qui, quae, quod","pron. rel. el qual, la qual, que"],
    ["plenus, -a, -um","ple; + gen.: ple de; plenissimus (superlatiu): molt ple"],
    ["ager, agri","m. camp"],
    ["deficio, -is, -ere, -feci, -fectum","faltar. També: mancar", ["e-facio"]],
    ["possum, potes, posse, potui","poder"],
    ["itaque","conj. per tant. També: per això, així doncs"],
    ["omnis, -e","tot"],
    ["suus, -a, -um","seu; sui: els seus"],
    ["consensus, -us","m. consentiment. També: acord", ["e-sentio"]],
    ["Curio, -onis","m. Curió"],
    ["reliquus, -a, -um","restant. També: la resta de"],
    ["exspecto, -as, -are, -aui, -atum","esperar"],
    ["duco, -is, -ere, duxi, ductum","conduir; bellum ducere: allargar la guerra"],
    ["paro, -as, -are, -aui, -atum","preparar; + inf.: disposar-se a. També: preparar-se per a"]
  ],
  units: [
    {
      txt: "Castra erant ad bellum aptissima et loci munitione et maris propinquitate et aquae copia",
      type: ["princ","Principal"],
      fixat: "És una frase molt llarga, però només té un verb, <i>erant</i>: és una sola frase. Els tres <i>et</i> no uneixen verbs, sinó els tres motius pels quals el campament era tan bo.",
      rows: [
        ["Castra","Nom. / Ac. pl. n.","Nom. pl. n.","Subjecte","el campament"],
        ["erant","3a pl. imperfet ind. (sum)","","Verb (copulatiu)","era","",{parts:[["er","arrel","","es- (s > r entre vocals)"],["a","temps","imperfet"],["nt","desinència","3a pl."]]}],
        ["ad","preposició + ac.","—","Complement d'aptissima (finalitat) →","per a"],
        ["bellum","Nom. / Ac. sg. n.","Ac. sg. n.","","la guerra"],
        ["aptissima","Nom. / Abl. sg. f. / Nom. / Ac. pl. n.","Nom. pl. n.","Atribut","molt apte","g-superl"],
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["loci","Gen. sg. / Nom. pl. m.","Gen. sg. m.","CN de munitione","del lloc"],
        ["munitione","Abl. sg. (3a decl.)","Abl. sg. f.","CC de causa","per la fortificació"],
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["maris","Gen. sg. (3a decl.)","Gen. sg. n.","CN de propinquitate","del mar"],
        ["propinquitate","Abl. sg. (3a decl.)","Abl. sg. f.","CC de causa","per la proximitat"],
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["aquae","Gen. / Dat. sg. / Nom. pl. f.","Gen. sg. f.","CN de copia","d'aigua"],
        ["copia","Nom. / Abl. sg. (1a decl.)","Abl. sg. f.","CC de causa","per l'abundància"]
      ],
      notes: ["Castra, -orum és un neutre plural amb significat singular: «el campament». Per això erant va en plural, però en català el traduïm en singular: «era».","Aptissima és el superlatiu d'aptus: «molt apte». També: idoni, molt adequat. Concorda amb castra (nom. pl. n.) i fa d'atribut.","Et … et … et coordina tres ablatius que diuen per què el campament era tan bo: munitione, propinquitate i copia. La primera et anuncia la sèrie: la literal diu «i … i … i»; en català també es pot dir «tant per … com per … com per …».","Són ablatius de causa: diuen per què el campament era molt apte. També s'hi pot veure un ablatiu de respecte («quant a la fortificació…»).","Copia podria ser nominatiu, però va coordinat amb munitione i propinquitate, que són ablatius: és ablatiu (copiā).","Loci munitione: munitio és «fortificació». Aquí parla de com el lloc ajudava a defensar el campament. També: «per la defensa del lloc»."],
      tr: ["El campament era per a la guerra molt apte i per la fortificació del lloc i per la proximitat del mar i per l'abundància d'aigua","El campament era molt apte per a la guerra per la fortificació del lloc, per la proximitat del mar i per l'abundància d'aigua","El campament era idoni per a la guerra, per la seva posició fortificada, per la proximitat del mar i per l'abundància d'aigua"]
    },
    {
      txt: "Non frumentum … deficere poterat",
      type: ["princ","Principal"],
      fixat: "La relativa talla l'oració pel mig. Si la treus, queda <i>Non frumentum … deficere poterat</i>: «el blat no podia faltar».",
      rows: [
        ["Non","adverbi","—","Negació","no"],
        ["frumentum","Nom. / Ac. sg. n.","Nom. sg. n.","Subjecte","el blat"],
        ["deficere","infinitiu present actiu (deficio)","","Verb (poder + infinitiu) →","faltar","g-compostos",{parts:[["de","preverbi","","de, «des de», «lluny de»"],["fic","arrel","","facio (a > i en els compostos)"],["e","vocal temàtica"],["re","desinència","infinitiu present"]]}],
        ["poterat","3a sg. imperfet ind. (possum)","","","podia","",{parts:[["pot","arrel","","potis, «capaç»"],["er","arrel","","sum (es-)"],["a","temps","imperfet"],["t","desinència","3a sg."]]}]
      ],
      notes: ["Entre frumentum i deficere hi ha la relativa cuius erant plenissimi agri: la traiem i l'analitzem a part (frase 2b).","Possum + infinitiu funciona com en català: poterat deficere, «podia faltar».","Deficio vol dir aquí «faltar», «mancar», i no porta CD. És compost de de + facio: la a de facio es torna i (defic-).","Non va al davant de tot per remarcar-ho: el blat no podia faltar de cap manera.","Frumentum podria ser acusatiu, però deficere no porta CD i poterat necessita un subjecte en 3a sg.: és el subjecte."],
      tr: ["No el blat … faltar podia","El blat … no podia faltar","No podia faltar el blat"]
    },
    {
      txt: "cuius erant plenissimi agri",
      type: ["sub","Subordinada de relatiu"],
      fixat: "<i>Agri</i> sembla un genitiu, però és el subjecte: concorda amb <i>erant</i>. I <i>cuius</i> va en genitiu per <i>plenissimi</i>: «ple <b>de</b>».",
      rows: [
        ["cuius","Gen. sg. m. / f. / n.","Gen. sg. n.","Complement de plenissimi","del qual","g-relatiu"],
        ["erant","3a pl. imperfet ind. (sum)","","Verb (copulatiu)","eren","",{parts:[["er","arrel","","es- (s > r entre vocals)"],["a","temps","imperfet"],["nt","desinència","3a pl."]]}],
        ["plenissimi","Gen. sg. m. / n. / Nom. pl. m.","Nom. pl. m.","Atribut","molt plens","g-superl"],
        ["agri","Gen. sg. / Nom. pl. m.","Nom. pl. m.","Subjecte","els camps"]
      ],
      notes: ["Cuius és el genitiu del relatiu. És neutre singular perquè el seu antecedent és frumentum.","Va en genitiu perquè depèn de plenissimi: plenus porta genitiu («ple de»). Literalment: «del qual (blat) els camps eren molt plens».","Agri podria ser genitiu singular, però concorda amb erant (3a pl.): és el subjecte, nominatiu plural.","Plenissimi és el superlatiu de plenus: «molt plens». Fa d'atribut d'agri."],
      tr: ["del qual eren molt plens els camps","del qual els camps eren molt plens","que abundava als camps"]
    },
    {
      txt: "Itaque omnium suorum consensu Curio reliquas copias exspectare et bellum ducere parabat",
      type: ["princ","Principal"],
      fixat: "<i>Copias</i> no vol dir «abundàncies»: en plural, <i>copiae</i> són les «tropes». I <i>bellum ducere</i> no és «conduir la guerra», sinó «allargar-la».",
      rows: [
        ["Itaque","conjunció","—","Nexe (conclusiu)","per tant"],
        ["omnium","Gen. pl. m. / f. / n.","Gen. pl. m.","CN de consensu →","de tots"],
        ["suorum","Gen. pl. m. / n.","Gen. pl. m.","","els seus"],
        ["consensu","Abl. sg. (4a decl.)","Abl. sg. m.","CC de mode","amb el consentiment","g-decl4"],
        ["Curio","Nom. sg. (3a decl.)","Nom. sg. m.","Subjecte","Curió"],
        ["reliquas","Ac. pl. f.","Ac. pl. f.","CD d'exspectare →","restants"],
        ["copias","Ac. pl. f.","Ac. pl. f.","","les tropes"],
        ["exspectare","infinitiu present actiu (exspecto)","","CD de parabat (infinitiu)","esperar","g-compostos",{parts:[["ex","preverbi","","ex, «fora»"],["spect","arrel"],["a","vocal temàtica"],["re","desinència","infinitiu present"]]}],
        ["et","conjunció","—","Nexe (copulatiu)","i"],
        ["bellum","Nom. / Ac. sg. n.","Ac. sg. n.","CD de ducere","la guerra"],
        ["ducere","infinitiu present actiu (duco)","","CD de parabat (infinitiu)","allargar"],
        ["parabat","3a sg. imperfet ind. actiu (paro)","","Verb","es disposava a","",{parts:[["par","arrel"],["a","vocal temàtica"],["ba","temps","imperfet"],["t","desinència","3a sg."]]}]
      ],
      notes: ["Parabat porta dos infinitius coordinats per et, exspectare i ducere: fan de CD i diuen què es disposava a fer. Tenen el mateix subjecte que parabat, Curio: són infinitius concertats.","Compte amb copia: en singular vol dir «abundància» (aquae copia, a l'oració 1); en plural, copiae, vol dir «tropes».","Bellum ducere, literalment «conduir la guerra», vol dir «allargar la guerra»: no presentar batalla i esperar. També: dilatar la guerra.","Suorum és un possessiu substantivat: «els seus», és a dir, els seus oficials i soldats. Consensus és de la 4a declinació: l'ablatiu singular fa -u.","Curió havia portat a l'Àfrica només dues de les quatre legions que li havia confiat Cèsar: les reliquas copias són les altres dues."],
      tr: ["Per tant, amb el consentiment de tots els seus, Curió les tropes restants esperar i la guerra allargar es disposava a","Per tant, amb el consentiment de tots els seus, Curió es disposava a esperar les tropes restants i a allargar la guerra","Per això, amb l'acord de tots els seus, Curió es preparava per esperar la resta de les tropes i allargar la guerra"]
    }
  ],
  umap: [[1,1,1,1,1,1,1,1,1,1,1,1,1,1],[2,2,3,3,3,3,2,2],[4,4,4,4,4,4,4,4,4,4,4,4]],
  uvoc: [
    ["castra","sum","ad","bellum","aptus","et","locus","munitio","mare","propinquitas","aqua","copia"],
    ["non","frumentum","deficio","possum"],
    ["qui","sum","plenus","ager"],
    ["itaque","omnis","suus","consensus","Curio","reliquus","copia","exspecto","et","bellum","duco","paro"]
  ],
  lab: ["1a","2a","2b","3a"],
  indep: [
    ["Castra erant ad bellum aptissima et loci munitione et maris propinquitate et aquae copia.","Ja és una frase independent."],
    ["Non frumentum deficere poterat.","Treu la relativa."],
    ["Agri erant plenissimi frumenti.","Relativa → canvia el relatiu per l'antecedent en el mateix cas: cuius → frumenti, «els camps eren molt plens de blat»."],
    ["Omnium suorum consensu Curio reliquas copias exspectare et bellum ducere parabat.","Treu el connector itaque."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: treu la relativa de dins de l'oració 2, canvia el relatiu per l'antecedent i treu el connector.",
  otr: ["El campament era molt apte per a la guerra per la fortificació del lloc, per la proximitat del mar i per l'abundància d'aigua.","El blat, del qual els camps eren molt plens, no podia faltar.","Per tant, amb el consentiment de tots els seus, Curió es disposava a esperar les tropes restants i a allargar la guerra."],
  fulltr: "El campament era molt apte per a la guerra per la fortificació del lloc, per la proximitat del mar i per l'abundància d'aigua. El blat, del qual els camps eren molt plens, no podia faltar. Per tant, amb el consentiment de tots els seus, Curió es disposava a esperar les tropes restants i a allargar la guerra.",
  links: {

  },
  preguntes: [
    {
      num: "2.A", tipus: "Morfologia", punts: 1,
      enunciat: "Analitza morfològicament, tal com apareixen al text, les paraules següents: <i>deficere, cuius, poterat, munitione</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      original: "Analice morfológicamente, en referencia al texto de la traducción, las palabras de uno de los dos apartados (A o B). Apartado A: <i>Deficere, Cuius, Poterat, Munitione</i>.",
      solucio: "<ul><li><b>deficere</b>: infinitiu de present actiu de <i>deficio, -is, -ere, -feci, -fectum</i> (3a conjugació mixta).</li><li><b>cuius</b>: genitiu singular neutre del pronom relatiu <i>qui, quae, quod</i>. És neutre singular com el seu antecedent, <i>frumentum</i>, i genitiu perquè depèn de <i>plenissimi</i>.</li><li><b>poterat</b>: 3a persona singular de l'imperfet d'indicatiu de <i>possum, potes, posse, potui</i>.</li><li><b>munitione</b>: ablatiu singular femení de <i>munitio, -onis</i> (3a declinació).</li></ul>"
    },
    {
      num: "2.B", tipus: "Morfologia", punts: 1,
      enunciat: "Analitza morfològicament, tal com apareixen al text, les paraules següents: <i>bellum, plenissimi, agri, copias</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      original: "Analice morfológicamente, en referencia al texto de la traducción, las palabras de uno de los dos apartados (A o B). Apartado B: <i>Bellum, Plenissimi, Agri, Copias</i>.",
      solucio: "<ul><li><b>bellum</b>: acusatiu singular neutre de <i>bellum, -i</i> (2a declinació).</li><li><b>plenissimi</b>: nominatiu plural masculí del superlatiu de l'adjectiu <i>plenus, -a, -um</i> (1a classe: 2a i 1a declinació). Superlatiu en <i>-issimus</i>.</li><li><b>agri</b>: nominatiu plural masculí d'<i>ager, agri</i> (2a declinació).</li><li><b>copias</b>: acusatiu plural femení de <i>copia, -ae</i> (1a declinació). En plural vol dir «tropes».</li></ul>"
    },
    {
      num: "3.A", tipus: "Sintaxi", punts: 1, frase: "1a",
      enunciat: "1) Analitza sintàcticament l'oració <i>castra erant ad bellum aptissima</i>.<br>2) Indica dos adjectius del text i digues quina funció fan.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      original: "Apartado A. 1) Analice sintácticamente la oración: <i>castra erant ad bellum aptissima</i>. 2) Señale dos adjetivos del texto y diga su función.",
      solucio: "<p><b>1)</b> És una oració simple copulativa.</p><ul><li><i>castra</i>: subjecte (nominatiu plural neutre; significa «el campament»).</li><li><i>erant</i>: verb copulatiu.</li><li><i>aptissima</i>: atribut. És el superlatiu d'<i>aptus</i> i concorda amb <i>castra</i> en nominatiu plural neutre.</li><li><i>ad bellum</i>: complement de l'adjectiu <i>aptissima</i>, amb valor de finalitat (<i>ad</i> + acusatiu).</li></ul><p><b>2)</b> Per exemple:</p><ul><li><i>aptissima</i>: atribut de <i>castra</i>.</li><li><i>plenissimi</i>: atribut d'<i>agri</i>, a la relativa.</li><li><i>reliquas</i>: complement de <i>copias</i>, amb què concorda en acusatiu plural femení, dins del CD d'<i>exspectare</i>.</li></ul>"
    },
    {
      num: "3.B", tipus: "Sintaxi", punts: 1, frase: "3a",
      enunciat: "1) Analitza sintàcticament l'oració <i>Curio bellum ducere parabat</i>.<br>2) Analitza internament el sintagma <i>maris propinquitate</i> i digues quina funció fa al text.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      original: "Apartado B. 1) Analice sintácticamente la oración: <i>Curio bellum ducere parabat</i>. 2) Analice internamente y diga qué función tiene en el texto el sintagma: <i>maris propinquitate</i>.",
      solucio: "<p><b>1)</b></p><ul><li><i>Curio</i>: subjecte (nominatiu singular masculí).</li><li><i>parabat</i>: nucli del predicat.</li><li><i>ducere</i>: infinitiu concertat (el seu subjecte és el mateix que el de <i>parabat</i>, <i>Curio</i>) que fa de CD de <i>parabat</i>.</li><li><i>bellum</i>: CD de <i>ducere</i>.</li></ul><p>Al text, <i>ducere</i> va coordinat per <i>et</i> amb un altre infinitiu, <i>exspectare</i>.</p><p><b>2)</b> <i>propinquitate</i> és el nucli: ablatiu singular femení de <i>propinquitas, -atis</i> (3a declinació). <i>maris</i> és el seu CN: genitiu singular neutre de <i>mare, -is</i>. Tot el sintagma és un ablatiu de causa (també es pot veure com a ablatiu de respecte) que complementa <i>aptissima</i>: diu per què el campament era molt apte. Va coordinat per <i>et … et … et</i> amb <i>loci munitione</i> i <i>aquae copia</i>.</p>"
    },
    {
      num: "4.A", tipus: "Lèxic", punts: 2, etims: ["e-facio"],
      enunciat: "1) Explica l'evolució fonètica de <i>munitione</i> fins al català i digues quin n'és el resultat.<br>2) Què vol dir en català <i>deficiència</i>? Amb quina paraula del text es relaciona?",
      adaptat: "Enunciat traduït de l'original en castellà; s'hi demana el català en lloc del castellà.",
      original: "Apartado A. 1) Escriba la evolución fonética del latín al castellano de <i>munitione</i> e indique el resultado de esa evolución. 2) Diga qué significa en español \"deficiencia\" y con qué término del texto se relaciona.",
      solucio: "<p><b>1)</b> <i>munitione(m)</i> &gt; <b>munició</b>.</p><ul><li>Cau la <i>-m</i> final de l'acusatiu: <i>munitione</i>.</li><li>Cau la <i>-e</i> final: <i>munition</i>.</li><li>Cau la <i>-n</i> que queda a final de paraula, com a <i>leonem</i> &gt; <i>lleó</i>: <i>munitio</i>.</li><li>El grup <i>-ti-</i> + vocal s'escriu <i>-ci-</i> i es pronuncia [s]: <i>munició</i>.</li></ul><p>És un <b>cultisme</b>: ha conservat gairebé intacta la forma llatina. En un mot patrimonial, la <i>-t-</i> entre vocals hauria desaparegut, com a <i>rationem</i> &gt; <i>raó</i> (el cultisme del mateix ètim és <i>ració</i>). En castellà, el resultat és <i>munición</i>, que conserva la <i>-n</i>.</p><p><b>2)</b> <i>Deficiència</i> és un defecte, una mancança o una insuficiència d'alguna cosa (per exemple, una deficiència de vitamines). Es relaciona amb <i>deficere</i>, de <i>deficio</i>, «faltar», «mancar»: una deficiència és allò que falta.</p>"
    },
    {
      num: "4.B", tipus: "Lèxic", punts: 2, etims: ["e-omnis"],
      enunciat: "1) Digues dues paraules catalanes relacionades etimològicament amb <i>omnium</i> i explica què volen dir.<br>2) Indica dues paraules relacionades etimològicament amb <i>plenissimi</i>; almenys una ha de ser un cultisme.",
      adaptat: "Enunciat traduït de l'original en castellà; s'hi demanen paraules catalanes en lloc de castellanes.",
      original: "Apartado B. 1) Diga dos términos del español relacionados etimológicamente con <i>omnium</i> y explique su significado. 2) Indique dos palabras relacionadas etimológicamente con <i>plenissimi</i>, siendo al menos una de ellas un cultismo.",
      solucio: "<p><b>1)</b> <i>omnium</i> és el genitiu plural d'<i>omnis</i>, «tot». Per exemple:</p><ul><li><b>omnipotent</b>: que ho pot tot.</li><li><b>omnívor</b>: que s'alimenta de tota mena d'aliments, animals i vegetals.</li><li><b>omnipresent</b>: que és present a tot arreu.</li></ul><p><b>2)</b> <i>plenissimi</i> és el superlatiu de <i>plenus</i>, «ple».</p><ul><li><b>ple</b>: mot patrimonial (ha perdut la <i>-n-</i> i la terminació).</li><li><b>plenitud</b>, <b>plenari</b> (com a <i>sessió plenària</i>) i <b>plenipotenciari</b>: cultismes, que conserven el grup <i>plen-</i> del llatí.</li></ul>"
    }
  ]
});
