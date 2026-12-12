/* Odisseu i les sirenes — Grec
   Font: PAU 2025-2026 (ordinària), Universidad de Castilla-La Mancha, Griego II, text d'Apol·lodor. Adaptat d'Apol·lodor, Epítome 7.18-19
   «[Αἱ Σειρῆνες]» va entre claudàtors a l'examen: no és al text original, s'hi afegeix perquè el fragment s'entengui.
   Format: vegeu README.md */
registraText({
  id: "apollodor-sirenes",
  autor: "Apol·lodor",
  prova: "PAU 2026 · Castella-la Manxa",
  nivell: "pau",  // inici | mitja | pau
  lang: "Grec",
  title: "Odisseu i les sirenes",
  source: "PAU 2025-2026 (ordinària), Universidad de Castilla-La Mancha, Griego II, text d'Apol·lodor. Adaptat d'Apol·lodor, Epítome 7.18-19",
  sourceLink: "c-apollodor",
  context: "Odisseu torna cap a casa després de la guerra de Troia. La maga Circe l'ha avisat del perill de les sirenes, que atreuen els mariners amb el seu cant. Apol·lodor explica com en va sortir. És un episodi del mite, el mateix que narra l'Odissea d'Homer.",
  notes: ["ὑποθεμένης: participi d'aorist mitjà del verb ὑποτίθημι.","προσδεθῆναι: infinitiu d'aorist passiu del verb προσδέω."],
  text: [
    [["[Αἱ"],["Σειρῆνες]"],["εἶχον","v"],["δὲ","p"],["ἀπὸ"],["τῶν"],["μηρῶν"],["ὀρνίθων"],["μορφάς."]],
    [["ταύτας"],["παραπλέων","s"],["Ὀδυσσεύς,"],["τῆς"],["ᾠδῆς"],["βουλόμενος","s"],["ὑπακοῦσαι,","s"],["Κίρκης"],["ὑποθεμένης","s"],["τῶν"],["μὲν","p"],["ἑταίρων"],["τὰ"],["ὦτα"],["ἔβυσε","v"],["κηρῷ,"],["ἑαυτὸν"],["δὲ","p"],["ἐκέλευσε","v"],["προσδεθῆναι","s"],["τῷ"],["ἱστῷ."]]
  ],
  sepnotes: [
    "<b>Verbs conjugats</b> (subratllats): εἶχον, ἔβυσε, ἐκέλευσε. Només tres, però la segona oració és llarga: és plena de participis i infinitius.",
    "<b>παραπλέων, βουλόμενος</b>: participis concertats amb Ὀδυσσεύς. Cadascun forma una frase simple.",
    "<b>ὑπακοῦσαι</b>: infinitiu que depèn de βουλόμενος. Diu què vol Odisseu.",
    "<b>Κίρκης ὑποθεμένης</b>: nom i participi en genitiu, independents de la resta. És un genitiu absolut.",
    "<b>μέν … δέ</b>: «d'una banda … de l'altra». Coordinen les dues coses que fa Odisseu: tapar les orelles als companys i fer-se lligar.",
    "<b>προσδεθῆναι</b>: infinitiu que depèn d'ἐκέλευσε. Diu què ordena Odisseu. El seu subjecte és ἑαυτόν, en acusatiu.",
    "<b>δέ</b> de la primera oració: l'enllaça amb el que venia abans al text d'Apol·lodor. No separa res."
  ],
  vocab: [
    ["Σειρήν, -ῆνος ἡ","sirena"],
    ["ἔχω","tenir"],
    ["δέ","partícula i. També: però"],
    ["ἀπό","prep. + gen. des de. També: a partir de", ["e-apo"]],
    ["ὁ, ἡ, τό","article"],
    ["μηρός, -οῦ ὁ","cuixa"],
    ["ὄρνις, -ιθος ὁ, ἡ","ocell", ["e-ornis"]],
    ["μορφή, -ῆς ἡ","forma", ["e-morphe"]],
    ["οὗτος, αὕτη, τοῦτο","pron. aquest"],
    ["παραπλέω","navegar pel costat de (+ ac.). També: passar navegant"],
    ["Ὀδυσσεύς, -έως ὁ","Odisseu"],
    ["ᾠδή, -ῆς ἡ","cant"],
    ["βούλομαι","voler"],
    ["ὑπακούω","escoltar (+ gen.). També: sentir, obeir", ["e-hypo","e-akouo"]],
    ["Κίρκη, -ης ἡ","Circe"],
    ["ὑποτίθημι","en veu mitjana: aconsellar. També: suggerir", ["e-hypo"]],
    ["μέν … δέ","d'una banda … de l'altra"],
    ["ἑταῖρος, -ου ὁ","company"],
    ["οὖς, ὠτός τό","orella", ["e-ous"]],
    ["βύω","tapar"],
    ["κηρός, -οῦ ὁ","cera"],
    ["ἑαυτοῦ, -ῆς, -οῦ","pron. reflexiu de si mateix"],
    ["κελεύω","ordenar. També: manar"],
    ["προσδέω","lligar (a: + dat.)"],
    ["ἱστός, -οῦ ὁ","pal (de la nau). També: màstil"]
  ],
  units: [
    {
      txt: "[Αἱ Σειρῆνες] εἶχον δὲ ἀπὸ τῶν μηρῶν ὀρνίθων μορφάς",
      type: ["princ","Principal"],
      fixat: "Εἶχον pot ser «jo tenia» o «ells tenien»: el subjecte, plural, ho decideix.",
      rows: [
        ["[Αἱ","Nom. pl. f. (article)","Nom. pl. f.","Subjecte →","les"],
        ["Σειρῆνες]","Nom. / Voc. pl. (3a decl.)","Nom. pl. f.","","sirenes"],
        ["εἶχον","1a sg. / 3a pl. imperfet ind. actiu (ἔχω)","","Verb","tenien","",{parts:[["εἶχ","arrel","augment + arrel (ἐχ-)"],["ο","vocal temàtica"],["ν","desinència","3a pl."]]}],
        ["δὲ","partícula","—","Nexe","i"],
        ["ἀπὸ","preposició + gen.","—","CC de lloc →","des de"],
        ["τῶν","Gen. pl. (article)","Gen. pl. m.","","les"],
        ["μηρῶν","Gen. pl. (2a decl.)","Gen. pl. m.","","cuixes"],
        ["ὀρνίθων","Gen. pl. (3a decl.)","Gen. pl.","CN de μορφάς","ocells"],
        ["μορφάς","Ac. pl. / Gen. sg. (1a decl.)","Ac. pl. f.","CD","formes"]
      ],
      notes: ["Αἱ Σειρῆνες va entre claudàtors perquè no és a l'original: l'examen ho afegeix perquè el fragment s'entengui.","Εἶχον pot ser 1a persona del singular o 3a del plural. El subjecte, Σειρῆνες, és plural: «tenien».","L'augment d'ἔχω és irregular: ε + ἐχ- dona εἶχ-.","Ἀπὸ τῶν μηρῶν, «des de les cuixes»: de cuixes avall, el cos de les sirenes era d'ocell.","Μορφάς podria ser genitiu singular, però aquí cal un complement directe d'εἶχον: és acusatiu plural.","Les sirenes de la mitologia grega són meitat dona i meitat ocell. Les sirenes amb cua de peix són una imatge molt posterior, medieval."],
      tr: ["Les sirenes i tenien des de les cuixes d'ocells formes","I les sirenes tenien, des de les cuixes, formes d'ocells","Les sirenes, de cuixes avall, tenien forma d'ocell"]
    },
    {
      txt: "Ὀδυσσεύς … τῶν μὲν ἑταίρων τὰ ὦτα ἔβυσε κηρῷ",
      type: ["princ","Principal"],
      fixat: "El subjecte i el verb queden molt lluny: entremig hi ha un participi, un infinitiu i un genitiu absolut.",
      rows: [
        ["Ὀδυσσεύς","Nom. sg. (3a decl.)","Nom. sg. m.","Subjecte","Odisseu"],
        ["τῶν","Gen. pl. (article)","Gen. pl. m.","CN →","els"],
        ["μὲν","partícula","—","Correlació amb δέ (2f)","d'una banda","g-mende"],
        ["ἑταίρων","Gen. pl. (2a decl.)","Gen. pl. m.","","companys"],
        ["τὰ","Nom. / Ac. pl. n. (article)","Ac. pl. n.","CD →","les"],
        ["ὦτα","Nom. / Ac. / Voc. pl. (3a decl.)","Ac. pl. n.","","orelles"],
        ["ἔβυσε","3a sg. aorist ind. actiu (βύω)","","Verb","va tapar","",{parts:[["ἔ","augment"],["βυ","arrel"],["σ","temps","aorist"],["ε","desinència","3a sg."]]}],
        ["κηρῷ","Dat. sg. (2a decl.)","Dat. sg. m.","CC d'instrument","amb cera"]
      ],
      notes: ["És l'oració principal, però queda partida: entre el subjecte (Ὀδυσσεύς) i el verb (ἔβυσε) hi ha un participi, un infinitiu i un genitiu absolut.","Μέν anuncia el δέ de 2f: Odisseu fa dues coses. En català, «d'una banda … de l'altra», o simplement «i».","Τῶν ἑταίρων depèn de τὰ ὦτα: «les orelles dels companys».","Ὦτα és el plural d'οὖς, ὠτός, «orella» (3a decl., neutre). D'aquí ve otitis.","Κηρῷ és un datiu d'instrument: «amb cera»."],
      tr: ["Odisseu d'una banda dels companys les orelles va tapar amb cera","Odisseu, d'una banda, va tapar amb cera les orelles dels companys","Odisseu va tapar amb cera les orelles dels seus companys"]
    },
    {
      txt: "ταύτας παραπλέων",
      type: ["part","Participi concertat"],
      fixat: "Παραπλέω porta acusatiu: ταύτας són les sirenes.",
      rows: [
        ["ταύτας","Ac. pl. f. (οὗτος, αὕτη, τοῦτο)","Ac. pl. f.","CD","aquestes"],
        ["παραπλέων","Nom. sg. m. (participi present actiu de παραπλέω)","Nom. sg. m.","Participi concertat amb Ὀδυσσεύς","navegant pel costat de","g-partgr",{parts:[["παρα","preverbi","","παρά, «al costat»"],["πλέ","arrel"],["ων","desinència","participi nom. sg. m."]]}]
      ],
      notes: ["Παραπλέων concorda amb Ὀδυσσεύς: participi concertat.","Participi de present: l'acció és simultània a la del verb principal. Odisseu ho fa «mentre» navega pel costat de les sirenes.","Ταύτας, «aquestes», es refereix a les sirenes de l'oració anterior. Παραπλέω porta acusatiu: el lloc pel costat del qual es navega."],
      tr: ["aquestes navegant pel costat de","navegant pel costat d'aquestes","quan passava amb la nau pel costat de les sirenes"]
    },
    {
      txt: "βουλόμενος",
      type: ["part","Participi concertat"],
      fixat: "Βούλομαι és deponent: forma mitjana, sentit actiu, «volent».",
      rows: [
        ["βουλόμενος","Nom. sg. m. (participi present mitjà de βούλομαι)","Nom. sg. m.","Participi concertat amb Ὀδυσσεύς","volent","g-partgr",{veu:"deponent",parts:[["βουλ","arrel"],["ό","vocal temàtica"],["μενος","desinència","participi mitjà nom. sg. m."]]}]
      ],
      notes: ["Segon participi concertat amb Ὀδυσσεύς.","Βούλομαι és deponent: té forma mitjana, però es tradueix en actiu, «voler».","Aquí té valor causal: «com que volia». Explica per què Odisseu fa el que fa.","El que vol és la frase 2d: escoltar el cant."],
      tr: ["volent","volent [escoltar…]","com que volia"]
    },
    {
      txt: "τῆς ᾠδῆς … ὑπακοῦσαι",
      type: ["sub","Completiva d'infinitiu"],
      fixat: "Ὑπακούω porta genitiu: τῆς ᾠδῆς és el que vol escoltar.",
      rows: [
        ["τῆς","Gen. sg. f. (article)","Gen. sg. f.","CD →","el"],
        ["ᾠδῆς","Gen. sg. (1a decl.)","Gen. sg. f.","","cant"],
        ["ὑπακοῦσαι","infinitiu aorist actiu (ὑπακούω)","","Verb (infinitiu)","escoltar","g-infcomp",{parts:[["ὑπ","preverbi","","ὑπό, «sota»"],["ακοῦ","arrel"],["σ","temps","aorist"],["αι","desinència","infinitiu"]]}]
      ],
      notes: ["L'infinitiu fa de complement directe de βουλόμενος: és el que vol Odisseu. El subjecte és el mateix, Odisseu, i no es repeteix.","Els verbs de sentir, com ἀκούω i ὑπακούω, porten el complement en genitiu: τῆς ᾠδῆς, «el cant».","Ὑπακούω sovint vol dir «obeir», però aquí té el sentit d'ἀκούω: «escoltar».","Infinitiu d'aorist: no indica temps passat, sinó l'acció en bloc."],
      tr: ["el cant escoltar","escoltar el cant","sentir-ne el cant"]
    },
    {
      txt: "Κίρκης ὑποθεμένης",
      type: ["part","Genitiu absolut"],
      fixat: "Circe no fa res a la frase principal: nom i participi en genitiu, sols, són un genitiu absolut.",
      rows: [
        ["Κίρκης","Gen. sg. (1a decl.)","Gen. sg. f.","Subjecte del genitiu absolut","Circe"],
        ["ὑποθεμένης","Gen. sg. f. (participi aorist mitjà d'ὑποτίθημι)","Gen. sg. f.","Participi del genitiu absolut","havent aconsellat","g-genabs",{veu:"mitjana",parts:[["ὑπο","preverbi","","ὑπό, «sota»"],["θε","arrel","arrel breu (θε-)"],["μένης","desinència","participi mitjà gen. sg. f."]]}]
      ],
      notes: ["Nom i participi en genitiu, independents de la resta de l'oració: genitiu absolut. Circe no és el subjecte de cap verb conjugat.","Ὑποθεμένης és un participi d'aorist mitjà (nota 1). Ὑποτίθημι vol dir «posar a sota»; en veu mitjana, «suggerir, aconsellar».","Participi d'aorist: l'acció és anterior. Primer Circe ho aconsella, després Odisseu ho fa.","El que aconsella Circe no es diu: s'entén que és el que fa Odisseu tot seguit. Per això a la traducció ajustada hi posem «ho»."],
      tr: ["Circe havent aconsellat","havent-ho aconsellat Circe","seguint el consell de Circe"]
    },
    {
      txt: "δὲ ἐκέλευσε",
      type: ["princ","Coordinada"],
      fixat: "Δέ fa parella amb el μέν d'abans: Odisseu fa dues coses.",
      rows: [
        ["δὲ","partícula","—","Nexe (correlació amb μέν)","de l'altra","g-mende"],
        ["ἐκέλευσε","3a sg. aorist ind. actiu (κελεύω)","","Verb","va ordenar","",{parts:[["ἐ","augment"],["κέλευ","arrel"],["σ","temps","aorist"],["ε","desinència","3a sg."]]}]
      ],
      notes: ["Coordinada amb la principal per μέν … δέ. El subjecte continua sent Odisseu.","No es diu a qui dona l'ordre: s'entén que als companys.","El que ordena és la frase 2g."],
      tr: ["de l'altra va ordenar","i, de l'altra, va ordenar","i va manar"]
    },
    {
      txt: "ἑαυτὸν … προσδεθῆναι τῷ ἱστῷ",
      type: ["sub","Completiva d'infinitiu"],
      fixat: "L'infinitiu porta el subjecte en acusatiu, ἑαυτόν: «que ell mateix fos lligat».",
      rows: [
        ["ἑαυτὸν","Ac. sg. m. (reflexiu ἑαυτοῦ)","Ac. sg. m.","Subjecte de l'infinitiu","a si mateix"],
        ["προσδεθῆναι","infinitiu aorist passiu (προσδέω)","","Verb (infinitiu)","ser lligat","g-infcomp",{veu:"passiva-aorist",parts:[["προσ","preverbi","","πρός, «cap a, al costat de»"],["δε","arrel"],["θῆ","temps","aorist passiu"],["ναι","desinència","infinitiu"]]}],
        ["τῷ","Dat. sg. m. / n. (article)","Dat. sg. m.","Complement de προσδεθῆναι →","el"],
        ["ἱστῷ","Dat. sg. (2a decl.)","Dat. sg. m.","","pal"]
      ],
      notes: ["L'infinitiu fa de complement directe d'ἐκέλευσε: és el que ordena Odisseu.","El subjecte de l'infinitiu va en acusatiu: ἑαυτόν. És reflexiu perquè es refereix al subjecte del verb principal, Odisseu: «que ell mateix fos lligat».","Προσδεθῆναι és un infinitiu d'aorist passiu (nota 2). El preverbi προσ- demana un datiu: «lligat al pal».","Ἱστός és el pal de la nau, on va la vela.","A la traducció ajustada, l'infinitiu passa a subjuntiu: «que fos lligat»."],
      tr: ["a si mateix ser lligat al pal","que ell mateix fos lligat al pal","que a ell el lliguessin al pal de la nau"]
    }
  ],
  umap: [[1,1,1,1,1,1,1,1,1],[3,3,2,5,5,4,5,6,6,2,2,2,2,2,2,2,8,7,7,8,8,8]],
  uvoc: [["Σειρήν","ἔχω","δέ","ἀπό","ὁ","μηρός","ὄρνις","μορφή"],["Ὀδυσσεύς","ὁ","μέν","ἑταῖρος","οὖς","βύω","κηρός"],["οὗτος","παραπλέω"],["βούλομαι"],["ὁ","ᾠδή","ὑπακούω"],["Κίρκη","ὑποτίθημι"],["μέν","κελεύω"],["ἑαυτοῦ","προσδέω","ὁ","ἱστός"]],
  lab: ["1a","2a","2b","2c","2d","2e","2f","2g"],
  indep: [
    ["Αἱ Σειρῆνες ἀπὸ τῶν μηρῶν ὀρνίθων μορφὰς εἶχον.","Treu δέ i els claudàtors."],
    ["Ὀδυσσεὺς τῶν ἑταίρων τὰ ὦτα κηρῷ ἔβυσεν.","Treu μέν i ajunta els trossos."],
    ["Ὀδυσσεὺς τὰς Σειρῆνας παρέπλει.","Conjuga el participi en imperfet i canvia ταύτας pel nom a què es refereix: παραπλέων passa a ser παρέπλει, «navegava pel costat de», i ταύτας, τὰς Σειρῆνας."],
    ["Ὀδυσσεὺς ἐβούλετο.","Conjuga el participi en imperfet: βουλόμενος passa a ser ἐβούλετο, «volia». El que volia és la frase 2d."],
    ["Ὀδυσσεὺς τῆς ᾠδῆς ὑπήκουσεν.","Conjuga l'infinitiu amb el mateix subjecte: ὑπακοῦσαι passa a ser ὑπήκουσε, «va escoltar»."],
    ["Κίρκη ὑπέθετο.","Genitiu absolut: posa el nom en nominatiu i conjuga el participi. Κίρκης ὑποθεμένης passa a ser Κίρκη ὑπέθετο, «Circe ho va aconsellar»."],
    ["Ὀδυσσεὺς ἐκέλευσεν.","Treu δέ i fes explícit el subjecte."],
    ["Ὀδυσσεὺς προσεδέθη τῷ ἱστῷ.","Conjuga l'infinitiu: προσδεθῆναι passa a ser προσεδέθη, «va ser lligat». El subjecte, ἑαυτόν, passa a nominatiu i al nom a què es refereix: Ὀδυσσεύς."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: conjuga els participis i els infinitius, treu les partícules i canvia els pronoms pel nom a què es refereixen.",
  otr: ["Les sirenes, de cuixes avall, tenien forma d'ocell.","Quan Odisseu passava amb la nau pel costat de les sirenes, com que en volia sentir el cant, seguint el consell de Circe va tapar amb cera les orelles dels seus companys i va manar que a ell el lliguessin al pal de la nau."],
  fulltr: "Les sirenes, de cuixes avall, tenien forma d'ocell. Quan Odisseu passava amb la nau pel costat de les sirenes, com que en volia sentir el cant, seguint el consell de Circe va tapar amb cera les orelles dels seus companys i va manar que a ell el lliguessin al pal de la nau.",
  links: {},
  preguntes: [
    {
      num: "2", tipus: "Sintaxi", punts: 1, frase: "2a",
      enunciat: "Analitza sintàcticament el fragment següent del text que has triat per traduir: <i>Ὀδυσσεύς, […] Κίρκης ὑποθεμένης, τῶν μὲν ἑταίρων τὰ ὦτα ἔβυσε κηρῷ, ἑαυτὸν δὲ ἐκέλευσε προσδεθῆναι τῷ ἱστῷ.</i>",
      original: "Analiza sintácticamente el siguiente fragmento del texto que has elegido para traducir: <i>Ὀδυσσεύς, […] Κίρκης ὑποθεμένης, τῶν μὲν ἑταίρων τὰ ὦτα ἔβυσε κηρῷ, ἑαυτὸν δὲ ἐκέλευσε προσδεθῆναι τῷ ἱστῷ.</i>",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<p>Dues oracions coordinades per <i>μέν … δέ</i>, amb el mateix subjecte, <i>Ὀδυσσεύς</i>, i un genitiu absolut.</p><ul><li><b>Genitiu absolut</b>: <i>Κίρκης ὑποθεμένης</i>. Subjecte <i>Κίρκης</i>; participi d'aorist mitjà <i>ὑποθεμένης</i>. Valor temporal (anterioritat) o causal: «per consell de Circe».</li><li><b>1a oració</b>: subjecte <i>Ὀδυσσεύς</i>; verb <i>ἔβυσε</i> (aorist); CD <i>τὰ ὦτα</i>, amb el CN <i>τῶν ἑταίρων</i>; CC d'instrument <i>κηρῷ</i> (datiu). <i>Μέν</i> anuncia la correlació amb <i>δέ</i>.</li><li><b>2a oració</b>, coordinada per <i>δέ</i>: verb <i>ἐκέλευσε</i> (aorist), amb el mateix subjecte. El seu CD és una <b>completiva d'infinitiu</b>: <i>ἑαυτὸν προσδεθῆναι τῷ ἱστῷ</i>.<ul><li>Subjecte de l'infinitiu, en acusatiu: <i>ἑαυτόν</i> (reflexiu: Odisseu mateix).</li><li>Infinitiu d'aorist passiu: <i>προσδεθῆναι</i>.</li><li>Complement en datiu, regit pel preverbi <i>προσ-</i>: <i>τῷ ἱστῷ</i>.</li></ul></li></ul>"
    },
    {
      num: "3", tipus: "Morfologia", punts: 1, frase: "2a",
      enunciat: "Analitza morfològicament els termes següents del text que has triat per traduir: <i>ἑταίρων, ὦτα, ἐκέλευσε, ἱστῷ</i>.",
      original: "Analiza morfológicamente los siguientes términos que aparecen en el texto que has elegido para traducir: <i>ἑταίρων, ὦτα, ἐκέλευσε, ἱστῷ</i>.",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>ἑταίρων</b>: masculí, plural, genitiu. Nominatiu singular: <i>ἑταῖρος</i> (2a declinació).</li><li><b>ὦτα</b>: neutre, plural, acusatiu (fora de context, també nominatiu o vocatiu). Nominatiu singular: <i>οὖς</i>, genitiu <i>ὠτός</i> (3a declinació).</li><li><b>ἐκέλευσε</b>: 3a persona del singular de l'aorist d'indicatiu, veu activa. Verb: <i>κελεύω</i>.</li><li><b>ἱστῷ</b>: masculí, singular, datiu. Nominatiu singular: <i>ἱστός</i> (2a declinació).</li></ul>"
    },
    {
      num: "4.1", tipus: "Etimologia", punts: 1,
      enunciat: "Escriu almenys una paraula en català relacionada etimològicament amb cadascun d'aquests termes grecs, segons el text que has triat per traduir: <i>ἀπό, ὑπό, ἀκούω, ὦτα</i>.",
      original: "Escribe al menos una palabra en español relacionada etimológicamente con cada uno de los siguientes términos griegos en función del texto elegido para traducir: <i>ἀπό, ὐπό, ἀκούω, ὦτα</i>.",
      adaptat: "Enunciat traduït de l'original en castellà. L'original demana paraules en castellà; aquí, en català.",
      etims: ["e-apo","e-hypo","e-akouo","e-ous"],
      solucio: "<ul><li><b>ἀπό</b> («des de, lluny de»): apogeu, apòstol, apòcope.</li><li><b>ὑπό</b> («sota»; al text, dins d'<i>ὑπακοῦσαι</i> i <i>ὑποθεμένης</i>): hipòtesi, hipotens.</li><li><b>ἀκούω</b> («sentir, escoltar»; al text, dins d'<i>ὑπακοῦσαι</i>): acústic.</li><li><b>ὦτα</b> (<i>οὖς, ὠτός</i>, «orella»): otitis, òtic, otorrinolaringòleg.</li></ul>"
    },
    {
      num: "4.2", tipus: "Etimologia", punts: 1,
      enunciat: "Indica les paraules del text que has triat per traduir que estan relacionades etimològicament amb les paraules catalanes següents, i explica el significat d'aquestes paraules a partir de la seva etimologia: <i>ornitologia, antropomorf</i>.",
      original: "Indica las palabras del texto que has elegido para traducir que están relacionadas etimológicamente con las siguientes palabras españolas y explica el significado de las palabras españolas en relación con su etimología: <i>Ornitología, antropomorfo</i>.",
      adaptat: "Enunciat traduït de l'original en castellà. L'original dona les paraules en castellà («ornitología», «antropomorfo»); aquí, en català.",
      etims: ["e-ornis","e-logos","e-anthropos","e-morphe"],
      solucio: "<ul><li><b>ornitologia</b>: de <i>ὄρνις, ὄρνιθος</i> (al text, <i>ὀρνίθων</i>), «ocell», i <i>λόγος</i>, «estudi». És la ciència que estudia els ocells.</li><li><b>antropomorf</b>: d'<i>ἄνθρωπος</i>, «ésser humà», i <i>μορφή</i> (al text, <i>μορφάς</i>), «forma». Vol dir «que té forma humana». Les sirenes ho són només en part: de cuixes avall tenen forma d'ocell.</li></ul>"
    }
  ]
});
