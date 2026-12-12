/* Odisseu a l'illa d'Èol — Grec
   Font: PAU 2021 (convocatòria extraordinària, juliol), Comunitat Valenciana, Grec II, text A. Apol·lodor, Epítome 7.10
   Format: vegeu README.md */
registraText({
  id: "apollodor-eol",
  autor: "Apol·lodor",
  prova: "PAU 2021 · Comunitat Valenciana",
  nivell: "pau",  // inici | mitja | pau
  lang: "Grec",
  title: "Odisseu a l'illa d'Èol",
  source: "PAU 2021 (convocatòria extraordinària, juliol), Comunitat Valenciana, Grec II, text A. Apol·lodor, Epítome 7.10",
  sourceLink: "c-apollodor",
  context: "Odisseu torna cap a Ítaca després de la guerra de Troia. Acaba d'escapar del cíclop Polifem i continua el viatge amb les seves naus. Apol·lodor, en un resum de mitologia, explica l'arribada a l'illa d'Èol, el senyor dels vents. És un episodi del mite, el mateix que narra el cant X de l'Odissea.",
  notes: ["ἀναχθείς: participi d'aorist passiu d'ἀνάγω (nom. masc. sing.).","Αἰολία, -ας ἡ: Eòlia.","Αἴολος, -ου ὁ: Èol.","καθεστήκει: 3a pers. sing. del plusquamperfet actiu de καθίστημι."],
  text: [
    [["ἀναχθεὶς","s"],["δὲ","p"],["συμπάσαις"],["ναυσὶ"],["παραγίνεται","v"],["εἰς"],["Αἰολίαν"],["νῆσον,"],["ἧς","s"],["ὁ"],["βασιλεὺς"],["ἦν","v"],["Αἴολος."]],
    [["οὗτος"],["ἐπιμελητὴς"],["ὑπὸ"],["Διὸς"],["τῶν"],["ἀνέμων"],["καθεστήκει","v"],["καὶ"],["παύειν","s"],["καὶ"],["προΐεσθαι."]],
    [["ὃς"],["ξενίσας","s"],["Ὀδυσσέα"],["δίδωσιν","v"],["αὐτῷ"],["ἀσκὸν"],["βόειον,"],["ἐν"],["ᾧ","s"],["κατέδησε","v"],["τοὺς"],["ἀνέμους."]]
  ],
  sepnotes: [
    "<b>Verbs conjugats</b> (subratllats): παραγίνεται, ἦν, καθεστήκει, δίδωσιν, κατέδησε. Cinc verbs: cinc frases.",
    "<b>ἀναχθείς, ξενίσας</b>: participis concertats. Cadascun forma una frase simple: set frases.",
    "<b>παύειν, προΐεσθαι</b>: infinitius. Diuen per a què va ser designat Èol, i formen una frase més: vuit en total.",
    "<b>ἧς, ᾧ</b>: relatius. Cadascun obre una subordinada de relatiu.",
    "<b>ὅς</b>, a principi de l'oració 3: és un relatiu, però després d'un punt no obre cap subordinada. Enllaça amb l'oració anterior: «i aquest».",
    "<b>δέ</b>: enllaça la primera oració amb el que venia abans al text d'Apol·lodor. No separa res.",
    "<b>καὶ … καί</b> (oració 2): «tant … com». Uneix els dos infinitius."
  ],
  vocab: [
    ["ἀνάγω","portar amunt; en passiva (ἀνάγομαι): salpar"],
    ["δέ","partícula i. També: però"],
    ["σύμπας, -πασα, -παν","tot, tot plegat", ["e-syn","e-pas"]],
    ["ναῦς, νεώς ἡ","nau"],
    ["παραγίγνομαι","arribar (veu mitjana)"],
    ["εἰς","prep. + ac. a. També: cap a"],
    ["Αἰολία, -ας ἡ","Eòlia"],
    ["νῆσος, -ου ἡ","illa"],
    ["ὅς, ἥ, ὅ","pron. relatiu el qual"],
    ["ὁ, ἡ, τό","article"],
    ["βασιλεύς, -έως ὁ","rei"],
    ["εἰμί","ser"],
    ["Αἴολος, -ου ὁ","Èol"],
    ["οὗτος, αὕτη, τοῦτο","pron. aquest"],
    ["ἐπιμελητής, -οῦ ὁ","guardià. També: encarregat"],
    ["ὑπό","prep. + gen. per (agent). També: sota"],
    ["Ζεύς, Διός ὁ","Zeus"],
    ["ἄνεμος, -ου ὁ","vent"],
    ["καθίστημι","establir; perfet i plusquamperfet (intransitius): estar establert, haver estat designat", ["e-kata"]],
    ["καί","i; καὶ … καί: tant … com"],
    ["παύω","aturar"],
    ["προΐημι","en veu mitjana: deixar anar. També: llançar"],
    ["ξενίζω","acollir com a hoste", ["e-xenos"]],
    ["Ὀδυσσεύς, -έως ὁ","Odisseu"],
    ["δίδωμι","donar"],
    ["αὐτός, -ή, -ό","ell, ella; mateix"],
    ["ἀσκός, -οῦ ὁ","odre"],
    ["βόειος, -α, -ον","de bou; aquí: de pell de bou"],
    ["ἐν","prep. + dat. en. També: dins de"],
    ["καταδέω","lligar. També: tancar lligat", ["e-kata"]]
  ],
  units: [
    {
      txt: "ἀναχθεὶς",
      type: ["part","Participi concertat"],
      fixat: "Ἀναχθείς sembla una passiva, «havent estat portat amunt». Però ἀνάγομαι és el verb dels mariners: vol dir «salpar».",
      rows: [
        ["ἀναχθεὶς","Nom. sg. m. (participi aorist passiu d'ἀνάγω)","Nom. sg. m.","Participi concertat amb el subjecte (Odisseu)","havent salpat","g-partgr",{veu:"passiva-aorist",parts:[["ἀν","preverbi","","ἀνά, «amunt»"],["αχ","arrel","ἀγ- (γ > χ davant de θ)"],["θ","temps","aorist passiu"],["είς","desinència","participi nom. sg. m."]]}]
      ],
      notes: ["Ἀναχθείς concorda amb el subjecte de παραγίνεται, que no s'escriu: Odisseu. És un participi concertat (nota de l'examen).","Participi d'aorist: l'acció és anterior a la del verb principal. Primer salpa, després arriba.","Ἀνάγω vol dir «portar amunt». En passiva, ἀνάγομαι, és «fer-se a la mar», «salpar»: les naus «pugen» cap a alta mar."],
      tr: ["havent salpat","després de salpar"]
    },
    {
      txt: "δὲ συμπάσαις ναυσὶ παραγίνεται εἰς Αἰολίαν νῆσον",
      type: ["princ","Principal"],
      fixat: "No hi ha subjecte escrit: és Odisseu, que ve del text anterior. I παραγίνεται està en present, però explica una cosa passada: és un present històric, i el mantenim.",
      rows: [
        ["δὲ","partícula","—","Nexe","i"],
        ["συμπάσαις","Dat. pl. f.","Dat. pl. f.","CC de companyia →","amb totes"],
        ["ναυσὶ","Dat. pl. (3a decl.)","Dat. pl. f.","","les naus"],
        ["παραγίνεται","3a sg. present ind. mitjà (παραγίγνομαι)","","Verb","arriba","",{veu:"deponent",parts:[["παρα","preverbi","","παρά, «al costat»"],["γίν","arrel"],["ε","vocal temàtica"],["ται","desinència","3a sg. mitjana"]]}],
        ["εἰς","preposició + ac.","—","CC de lloc (direcció) →","a"],
        ["Αἰολίαν","Ac. sg. (1a decl.)","Ac. sg. f.","","Eòlia"],
        ["νῆσον","Ac. sg. (2a decl.)","Ac. sg. f.","","l'illa"]
      ],
      notes: ["Νῆσος és femení, encara que sigui de la 2a declinació, com ὁδός («camí»).","Σύμπας és πᾶς reforçat amb σύν: «tots plegats». Συμπάσαις ναυσί, «amb totes les naus»: és un datiu de companyia.","Παραγίνεται és la forma tardana de παραγίγνεται. És un verb en veu mitjana amb sentit actiu: «arribar».","Αἰολίαν νῆσον, literalment «l'illa Eòlia». En català diem «l'illa d'Eòlia»."],
      tr: ["i amb totes les naus arriba a Eòlia l'illa","i arriba amb totes les naus a l'illa d'Eòlia"]
    },
    {
      txt: "ἧς ὁ βασιλεὺς ἦν Αἴολος",
      type: ["sub","Subordinada de relatiu"],
      fixat: "Ἧς no és el subjecte: és genitiu, «de la qual». El subjecte és ὁ βασιλεύς, que porta article, i Αἴολος n'és l'atribut.",
      rows: [
        ["ἧς","Gen. sg. f. (relatiu ὅς, ἥ, ὅ)","Gen. sg. f.","CN de βασιλεύς","de la qual"],
        ["ὁ","Nom. sg. m. (article)","Nom. sg. m.","Subjecte →","el"],
        ["βασιλεὺς","Nom. sg. (3a decl.)","Nom. sg. m.","","rei"],
        ["ἦν","3a sg. imperfet ind. (εἰμί)","","Verb (copulatiu)","era","",{parts:[["ἦ","arrel","augment + arrel (ἐ + ἐσ-)"],["ν","desinència","3a sg."]]}],
        ["Αἴολος","Nom. sg. (2a decl.)","Nom. sg. m.","Atribut","Èol"]
      ],
      notes: ["Ἧς és femení singular perquè el seu antecedent és νῆσον, l'illa. Va en genitiu perquè depèn de βασιλεύς: «el rei de la qual».","Βασιλεύς i Αἴολος són tots dos nominatius. El que porta article, ὁ βασιλεύς, és el subjecte; l'altre, Αἴολος, és l'atribut.","A la traducció ajustada, «de la qual» va darrere de «rei», com és normal en català."],
      tr: ["de la qual el rei era Èol","el rei de la qual era Èol"]
    },
    {
      txt: "οὗτος ἐπιμελητὴς ὑπὸ Διὸς τῶν ἀνέμων καθεστήκει",
      type: ["princ","Principal"],
      fixat: "Καθεστήκει té forma activa, però vol dir «havia estat designat». Per això porta ὑπὸ Διός, el complement agent: «per Zeus».",
      rows: [
        ["οὗτος","Nom. sg. m. (οὗτος, αὕτη, τοῦτο)","Nom. sg. m.","Subjecte","aquest"],
        ["ἐπιμελητὴς","Nom. sg. (1a decl. masc.)","Nom. sg. m.","Predicatiu","guardià"],
        ["ὑπὸ","preposició + gen.","—","Complement agent →","per"],
        ["Διὸς","Gen. sg. (Ζεύς)","Gen. sg. m.","","Zeus"],
        ["τῶν","Gen. pl. (article)","Gen. pl. m.","CN d'ἐπιμελητής →","dels"],
        ["ἀνέμων","Gen. pl. (2a decl.)","Gen. pl. m.","","vents"],
        ["καθεστήκει","3a sg. plusquamperfet ind. actiu (καθίστημι)","","Verb","havia estat designat","",{parts:[["καθ","preverbi","","κατά, «avall» (κατ- > καθ- davant d'aspiració)"],["ε","reduplicació","σε- > ἑ-"],["στή","arrel"],["κ","temps","perfet"],["ει","desinència","3a sg. plusquamperfet"]]}]
      ],
      notes: ["Οὗτος, «aquest», és Èol, de la frase anterior.","El perfet i el plusquamperfet de καθίστημι són intransitius: «estar establert», «haver estat designat». Per això el verb pot portar complement agent, ὑπὸ Διός, encara que la forma sigui activa (nota de l'examen).","Ἐπιμελητής concorda amb el subjecte i diu el càrrec que té: és un predicatiu. «Va ser designat guardià».","Διός és el genitiu de Ζεύς: és irregular."],
      tr: ["Aquest guardià per Zeus dels vents havia estat designat","Aquest havia estat designat per Zeus guardià dels vents"]
    },
    {
      txt: "καὶ παύειν καὶ προΐεσθαι",
      type: ["sub","Infinitiu (finalitat)"],
      fixat: "Els infinitius no tenen subjecte ni complement escrits: és Èol qui atura i deixa anar els vents. En català els afegim: «per aturar-los i per deixar-los anar».",
      rows: [
        ["καὶ","conjunció","—","Nexe (correlació)","tant"],
        ["παύειν","infinitiu present actiu (παύω)","","Verb (infinitiu)","aturar","",{parts:[["παύ","arrel"],["ειν","desinència","infinitiu present actiu"]]}],
        ["καὶ","conjunció","—","Nexe (correlació)","com"],
        ["προΐεσθαι","infinitiu present mitjà (προΐημι)","","Verb (infinitiu)","deixar anar","",{veu:"mitjana",parts:[["προ","preverbi","","πρό, «endavant»"],["ΐε","arrel"],["σθαι","desinència","infinitiu mitjà"]]}]
      ],
      notes: ["Els dos infinitius completen ἐπιμελητής: diuen per a què havia estat designat Èol, quina era la seva feina.","Καὶ … καί: «tant … com».","Προΐεσθαι és infinitiu mitjà de προΐημι: «deixar anar». La dièresi (ΐ) indica que la ι es pronuncia a part.","A l'ajustada afegim «per» i el pronom «-los» (els vents), que en grec no s'escriuen."],
      tr: ["tant aturar com deixar anar","tant per aturar-los com per deixar-los anar"]
    },
    {
      txt: "ὃς … δίδωσιν αὐτῷ ἀσκὸν βόειον",
      type: ["princ","Principal"],
      fixat: "Ὅς a principi d'oració, després d'un punt, no obre una subordinada: enllaça amb l'anterior. Es tradueix «i aquest».",
      rows: [
        ["ὃς","Nom. sg. m. (relatiu ὅς, ἥ, ὅ)","Nom. sg. m.","Subjecte","el qual"],
        ["δίδωσιν","3a sg. present ind. actiu (δίδωμι)","","Verb","dona","",{parts:[["δί","reduplicació"],["δω","arrel"],["σιν","desinència","3a sg."]]}],
        ["αὐτῷ","Dat. sg. m. / n.","Dat. sg. m.","CI","a ell"],
        ["ἀσκὸν","Ac. sg. (2a decl.)","Ac. sg. m.","CD","un odre"],
        ["βόειον","Ac. sg. m. / Nom. / Ac. sg. n.","Ac. sg. m.","Concorda amb ἀσκόν","de pell de bou"]
      ],
      notes: ["Ὅς és un relatiu de connexió: després d'un punt, equival a καὶ οὗτος, «i aquest». És Èol.","Δίδωσιν és present històric, com παραγίνεται: el mantenim en present.","Αὐτῷ és Odisseu. A l'ajustada passa a pronom feble: «li dona».","Un odre és un sac de pell per guardar líquids, com el vi. Aquest és de pell de bou."],
      tr: ["El qual … dona a ell un odre de pell de bou","I aquest … li dona un odre de pell de bou"]
    },
    {
      txt: "ξενίσας Ὀδυσσέα",
      type: ["part","Participi concertat"],
      fixat: "Ξενίσας va amb ὅς, Èol: és ell qui acull Odisseu, no al revés. Ὀδυσσέα, en acusatiu, és el CD.",
      rows: [
        ["ξενίσας","Nom. sg. m. (participi aorist actiu de ξενίζω)","Nom. sg. m.","Participi concertat amb ὅς","havent acollit com a hoste","g-partgr",{parts:[["ξενί","arrel"],["σ","temps","aorist"],["ας","desinència","participi nom. sg. m."]]}],
        ["Ὀδυσσέα","Ac. sg. (3a decl.)","Ac. sg. m.","CD","Odisseu"]
      ],
      notes: ["Ξενίσας concorda amb ὅς (nom. sg. m.): és un participi concertat. Participi d'aorist: primer l'acull, després li dona l'odre.","Ξενίζω ve de ξένος, que vol dir «estranger» i també «hoste». Acollir un foraster a casa era un deure sagrat per als grecs, protegit per Zeus.","Ὀδυσσέα és l'acusatiu d'Ὀδυσσεύς (3a decl.)."],
      tr: ["havent acollit com a hoste Odisseu","després d'acollir Odisseu com a hoste"]
    },
    {
      txt: "ἐν ᾧ κατέδησε τοὺς ἀνέμους",
      type: ["sub","Subordinada de relatiu"],
      fixat: "Ἐν ᾧ és «en el qual», «dins del qual». El relatiu ᾧ és masculí perquè es refereix a ἀσκόν, l'odre.",
      rows: [
        ["ἐν","preposició + dat.","—","CC de lloc (on) →","en"],
        ["ᾧ","Dat. sg. m. / n. (relatiu ὅς, ἥ, ὅ)","Dat. sg. m.","","el qual"],
        ["κατέδησε","3a sg. aorist ind. actiu (καταδέω)","","Verb","va lligar","",{parts:[["κατ","preverbi","","κατά, «avall»"],["έ","augment"],["δη","arrel"],["σ","temps","aorist"],["ε","desinència","3a sg."]]}],
        ["τοὺς","Ac. pl. m. (article)","Ac. pl. m.","CD →","els"],
        ["ἀνέμους","Ac. pl. (2a decl.)","Ac. pl. m.","","vents"]
      ],
      notes: ["L'antecedent de ᾧ és ἀσκόν, l'odre: ᾧ és masculí singular. Va en datiu per la preposició ἐν.","El subjecte de κατέδησε és Èol.","L'augment va entre el preverbi i l'arrel: κατ-έ-δησε.","A l'Odissea, Èol hi tanca tots els vents menys el que ha de portar Odisseu cap a casa. Els companys, pensant que l'odre era ple de riqueses, el van obrir quan ja veien Ítaca."],
      tr: ["en el qual va lligar els vents","en el qual va lligar els vents"]
    }
  ],
  umap: [[1,2,2,2,2,2,2,2,3,3,3,3,3],[4,4,4,4,4,4,4,5,5,5,5],[6,7,7,6,6,6,6,8,8,8,8,8]],
  uvoc: [
    ["ἀνάγω"],
    ["δέ","σύμπας","ναῦς","παραγίγνομαι","εἰς","Αἰολία","νῆσος"],
    ["ὅς","ὁ","βασιλεύς","εἰμί","Αἴολος"],
    ["οὗτος","ἐπιμελητής","ὑπό","Ζεύς","ὁ","ἄνεμος","καθίστημι"],
    ["καί","παύω","προΐημι"],
    ["ὅς","δίδωμι","αὐτός","ἀσκός","βόειος"],
    ["ξενίζω","Ὀδυσσεύς"],
    ["ἐν","ὅς","καταδέω","ὁ","ἄνεμος"]
  ],
  order: [1,0,2,3,4,5,6,7],
  lab: ["1a","1b","1c","2a","2b","3a","3b","3c"],
  indep: [
    ["Συμπάσαις ναυσὶ παραγίνεται εἰς Αἰολίαν νῆσον.","Treu δέ. El subjecte és Odisseu."],
    ["Ἀνήχθη.","Participi concertat → verb conjugat amb el mateix subjecte: ἀναχθείς → ἀνήχθη, «va salpar»."],
    ["Τῆς νήσου ὁ βασιλεὺς ἦν Αἴολος.","Relativa → canvia el relatiu pel seu antecedent en el mateix cas: ἧς → τῆς νήσου."],
    ["Οὗτος ἐπιμελητὴς ὑπὸ Διὸς τῶν ἀνέμων καθεστήκει.","Ja és una frase independent."],
    ["Αἴολος καὶ ἔπαυε καὶ προΐετο τοὺς ἀνέμους.","Infinitius → verbs conjugats, amb el subjecte (Èol) i el complement (els vents) explícits."],
    ["Αἴολος δίδωσιν αὐτῷ ἀσκὸν βόειον.","Relatiu de connexió → canvia ὅς pel nom: Αἴολος."],
    ["Αἴολος ἐξένισεν Ὀδυσσέα.","Participi concertat → verb conjugat: ξενίσας → ἐξένισεν, «va acollir»."],
    ["Ἐν τῷ ἀσκῷ κατέδησε τοὺς ἀνέμους.","Relativa → canvia el relatiu pel seu antecedent en el mateix cas: ἐν ᾧ → ἐν τῷ ἀσκῷ."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: passa els participis i els infinitius a verbs conjugats, canvia els relatius pel seu antecedent, treu les partícules i fes explícits els subjectes.",
  otr: ["Després de salpar, arriba amb totes les naus a l'illa d'Eòlia, el rei de la qual era Èol.","Aquest havia estat designat per Zeus guardià dels vents, tant per aturar-los com per deixar-los anar.","I aquest, després d'acollir Odisseu com a hoste, li dona un odre de pell de bou, en el qual va lligar els vents."],
  fulltr: "Després de salpar, arriba amb totes les naus a l'illa d'Eòlia, el rei de la qual era Èol. Aquest havia estat designat per Zeus guardià dels vents, tant per aturar-los com per deixar-los anar. I aquest, després d'acollir Odisseu com a hoste, li dona un odre de pell de bou, en el qual va lligar els vents.",
  links: {

  },
  preguntes: [
    {
      num: "2a", tipus: "Morfologia", punts: 0.5,
      enunciat: "Analitza morfològicament una d'aquestes formes: <i>συμπάσαις</i> o <i>κατέδησε</i>.",
      adaptat: "Enunciat original en valencià; adaptat al català central. L'examen dona quatre formes per triar, dues de cada text: aquí hi ha les del text A.",
      original: "Analitza morfològicament una d'aquestes quatre formes (que no ha de correspondre necessàriament al text que es traduïsca): <i>συμπάσαις</i> (text A), <i>κατέδησε</i> (text A), <i>εἰσέρχεται</i> (text B) o <i>κλέψας</i> (text B).",
      solucio: "<ul><li><b>συμπάσαις</b>: datiu plural femení de l'adjectiu <i>σύμπας, σύμπασα, σύμπαν</i> (de la 3a i la 1a declinació), compost de <i>σύν</i> i <i>πᾶς</i>, «tot». Concorda amb <i>ναυσί</i>.</li><li><b>κατέδησε</b>: 3a persona singular de l'aorist d'indicatiu actiu de <i>καταδέω</i>, «lligar». Preverbi <i>κατ-</i>, augment <i>-έ-</i>, arrel <i>δη-</i>, sufix d'aorist <i>-σ-</i> i desinència <i>-ε</i>.</li></ul>"
    },
    {
      num: "2b", tipus: "Sintaxi", punts: 0.5, frase: "2a",
      enunciat: "Digues quina funció sintàctica fa una d'aquestes construccions: <i>ὑπὸ Διός</i> o <i>ξενίσας</i>.",
      adaptat: "Enunciat original en valencià; adaptat al català central. L'examen dona quatre construccions per triar, dues de cada text: aquí hi ha les del text A.",
      original: "Funció sintàctica d'una d'aquestes quatre construccions (que no ha de correspondre necessàriament al text que es traduïsca): <i>ὑπὸ Διὸς</i> (text A), <i>ξενίσας</i> (text A), <i>λαθὼν</i> (text B) o <i>ἐκ τούτου</i> (text B).",
      solucio: "<ul><li><b>ὑπὸ Διός</b>: complement agent de <i>καθεστήκει</i> (<i>ὑπό</i> + genitiu). El plusquamperfet de <i>καθίστημι</i> és intransitiu i té sentit passiu, «havia estat designat»: per això porta agent, «per Zeus».</li><li><b>ξενίσας</b>: participi d'aorist actiu de <i>ξενίζω</i>, nominatiu singular masculí. És un participi concertat amb el subjecte, el relatiu <i>ὅς</i> (Èol), i té valor temporal d'anterioritat: «després d'acollir Odisseu com a hoste». <i>Ὀδυσσέα</i> n'és el CD.</li></ul>"
    },
    {
      num: "3", tipus: "Etimologia", punts: 1, etims: ["e-nesos","e-hypo"],
      enunciat: "Indica dos derivats moderns d'un d'aquests ètims: <i>νῆσον</i> o <i>ὑπό</i>.",
      adaptat: "Enunciat original en valencià; adaptat al català central. L'examen dona quatre ètims per triar, dos de cada text: aquí hi ha els del text A.",
      original: "Indica dos derivats moderns d'un dels quatre següents ètims (que no ha de correspondre necessàriament al text que es traduïsca): <i>νῆσον</i> (text A), <i>ὑπὸ</i> (text A), <i>κράτος</i> (text B) o <i>τέχνην</i> (text B).",
      solucio: "<ul><li><b>νῆσος</b>, «illa»: <i>Polinèsia</i> («moltes illes»), <i>Indonèsia</i> («illes de l'Índia»), <i>Micronèsia</i> («illes petites»), <i>Peloponnès</i> («l'illa de Pèlops»), <i>polinesi</i>.</li><li><b>ὑπό</b>, «sota»: <i>hipòtesi</i>, <i>hipotens</i>, <i>hipotenusa</i>, <i>hipotèrmia</i>, <i>hipodèrmic</i>.</li></ul>"
    }
  ]
});
