/* La fugida del laberint — Grec
   Font: PAU 2025-2026 (ordinària), Universidad de Extremadura, Griego II, text B. Adaptat d'Apol·lodor, Epítome
   Format: vegeu README.md */
registraFitxes({
  "g-genabs": {k:"g", t:"El genitiu absolut", h:`<h3>Què és</h3><p>Un nom (o pronom) i un participi, tots dos en <b>genitiu</b>, que formen un bloc independent de la resta de la frase. És l'equivalent grec de l'<b>ablatiu absolut</b> llatí.</p><p><i>τακείσης τῆς κόλλης ὑπὸ τοῦ ἡλίου</i>: «fosa la cola pel sol». Compara-ho amb el text llatí de Dèdal: <i>a sole cerā calefactā</i>, «escalfada la cera pel sol».</p><h3>Com reconèixer-lo</h3><ol class="notes"><li>Hi ha un <b>participi en genitiu</b> (<i>τακείσης</i>).</li><li>Hi ha un <b>nom en genitiu</b> que hi concorda (<i>τῆς κόλλης</i>).</li><li>El bloc no depèn de cap preposició, de cap nom ni del verb principal.</li></ol><h3>Com traduir-lo</h3><p>Amb un participi («fosa la cola»), un gerundi («havent-se fos la cola») o, millor, una subordinada temporal o causal: «quan el sol va fondre la cola». Si el participi és d'aorist, l'acció és anterior a la del verb principal.</p><p class="tmore">Més a la lliçó: <a href="#grec-genabs" data-close="1">El genitiu absolut</a></p>`},
  "g-infcomp": {k:"g", t:"Completives d'infinitiu", h:`<p>Amb verbs de manar, demanar, aconsellar o impedir, el que es mana s'expressa amb un <b>infinitiu</b>, que fa de complement directe: <i>ἐνετείλατο αὐτῷ … πέτεσθαι</i>, «li va ordenar … volar», és a dir, «li va ordenar que volés».</p><p>La persona a qui es mana sol anar en <b>datiu</b> (<i>αὐτῷ</i>), i fa alhora de subjecte de l'infinitiu. Amb aquests infinitius, la negació és <b>μή</b> (<i>μήτε … μήτε</i>), no οὐ.</p><p>En català, gairebé sempre es tradueix amb «que» + subjuntiu.</p><p class="tmore">Més a la lliçó: <a href="#grec-infinitius" data-close="1">Infinitius</a></p>`}
});
registraText({
  id: "icar-grec",
  autor: "Apol·lodor",
  prova: "PAU 2026 · Extremadura",
  nivell: "pau",  // inici | mitja | pau
  lang: "Grec",
  title: "La fugida del laberint",
  source: "PAU 2025-2026 (ordinària), Universidad de Extremadura, Griego II, text B. Adaptat d'Apol·lodor, Epítome",
  sourceLink: "c-apollodor",
  context: "Minos, rei de Creta, castiga Dèdal i el seu fill Ícar tancant-los al laberint. Apol·lodor explica com en van fugir. És el mateix mite que el text llatí «Dèdal i Ícar»: val la pena comparar-los.",
  notes: ["καθεῖρξεν: tema d'aorist de καθείργω.","κατασκευάσας: tema d'aorist de κατασκευάζω.","ἐνετείλατο: tema d'aorist mitjà d'ἐντέλλομαι.","ἀναπτάντι: «quan va alçar el vol».","τακείσης: participi d'aorist passiu, en genitiu, de τήκω.","πεσών: participi d'aorist de πίπτω.","ἀπέθανε: indicatiu d'aorist d'ἀποθνῄσκω."],
  text: [
    [["Μίνως"],["Δαίδαλον"],["ἐν"],["τῷ"],["λαβυρίνθῳ"],["μετὰ"],["τοῦ"],["παιδὸς"],["Ἰκάρου"],["καθεῖρξεν.","v"]],
    [["Δαίδαλος"],["δὲ","p"],["πτερὰ"],["ἑαυτῷ"],["καὶ"],["τῷ"],["παιδὶ"],["κατασκευάσας","s"],["ἐνετείλατο","v"],["αὐτῷ"],["ἀναπτάντι","s"],["μήτε","s"],["εἰς"],["ὕψος"],["πέτεσθαι,","s"],["μήτε","s"],["ἐγγὺς"],["θαλάσσης."]],
    [["Ἴκαρος"],["δὲ","p"],["ἀμελήσας","s"],["τῶν"],["τοῦ"],["πατρὸς"],["ἐντολῶν"],["ψυχαγωγούμενος","s"],["ἀεὶ"],["ὑψηλότερον"],["ἐπέτετο.","v"]],
    [["τακείσης","s"],["δὲ","p"],["τῆς"],["κόλλης"],["ὑπὸ"],["τοῦ"],["ἡλίου,"],["Ἴκαρος"],["πεσὼν","s"],["εἰς"],["τὴν"],["θάλασσαν"],["ἀπέθανε.","v"]]
  ],
  sepnotes: [
    "<b>Verbs conjugats</b> (subratllats): καθεῖρξεν, ἐνετείλατο, ἐπέτετο, ἀπέθανε. Un per oració. Però hi ha moltes més frases, perquè el text és ple de participis.",
    "<b>Participis</b>: κατασκευάσας, ἀναπτάντι, ἀμελήσας, ψυχαγωγούμενος, τακείσης, πεσών. Cadascun forma una frase simple.",
    "<b>πέτεσθαι</b>: infinitiu que depèn d'ἐνετείλατο. Diu què li ordena Dèdal.",
    "<b>μήτε … μήτε</b>: «ni … ni». Coordinen les dues parts de l'ordre.",
    "<b>δέ</b>: enllaça cada oració amb l'anterior. No separa frases dins de l'oració.",
    "<b>τακείσης … τῆς κόλλης</b>: participi i nom en genitiu, independents de la resta. És un genitiu absolut."
  ],
  vocab: [
    ["Μίνως, -ωος ὁ","Minos"],["Δαίδαλος, -ου ὁ","Dèdal"],["ἐν","prep. + dat. en"],["ὁ, ἡ, τό","article"],["λαβύρινθος, -ου ὁ","laberint"],["μετά","prep. + gen. amb"],["παῖς, παιδός ὁ","fill"],["Ἴκαρος, -ου ὁ","Ícar"],["καθείργω","tancar"],["δέ","i. També: però, aleshores"],
    ["πτερόν, -οῦ τό","ploma; en plural, ales"],["ἑαυτοῦ, -ῆς, -οῦ","pron. reflexiu: de si mateix"],["καί","i"],["κατασκευάζω","fabricar", ["e-kata"]],["ἐντέλλομαι","ordenar (veu mitjana)"],["αὐτός, -ή, -ό","ell, ella; mateix"],["ἀναπέτομαι","alçar el vol"],["μήτε … μήτε","ni … ni"],["εἰς","prep. + ac. a. També: cap a"],["ὕψος, -ους τό","l'altura. També: el que és alt"],["πέτομαι","volar"],["ἐγγύς","adv. a prop de (+ gen.)"],["θάλασσα, -ης ἡ","mar"],
    ["ἀμελέω","no fer cas de (+ gen.)"],["πατήρ, πατρός ὁ","pare"],["ἐντολή, -ῆς ἡ","ordre"],["ψυχαγωγέω","en veu mitjana: deixar-se endur per l'entusiasme", ["e-psyche"]],["ἀεί","adv. sempre"],["ὑψηλός, -ή, -όν","alt; ὑψηλότερον: més amunt"],
    ["τήκω","fondre; en passiva: ser fos, fondre's"],["κόλλα, -ης ἡ","cola"],["ὑπό","prep. + gen. per (agent)"],["ἥλιος, -ου ὁ","sol"],["πίπτω","caure"],["ἀποθνῄσκω","morir", ["e-thanatos"]]
  ],
  units: [
    {
      txt: "Μίνως Δαίδαλον ἐν τῷ λαβυρίνθῳ μετὰ τοῦ παιδὸς Ἰκάρου καθεῖρξεν",
      type: ["princ","Principal"],
      fixat: "Μετά amb genitiu és «amb»; amb acusatiu seria «després de».",
      rows: [
        ["Μίνως","Nom. sg. (3a decl.)","Nom. sg. m.","Subjecte","Minos","c-minos"],
        ["Δαίδαλον","Ac. sg. (2a decl.)","Ac. sg. m.","CD","Dèdal","c-dedal"],
        ["ἐν","preposició + dat.","—","CC de lloc on →","en"],
        ["τῷ","Dat. sg. m. / n. (article)","Dat. sg. m.","","el"],
        ["λαβυρίνθῳ","Dat. sg. (2a decl.)","Dat. sg. m.","","laberint","c-laberint"],
        ["μετὰ","preposició + gen.","—","CC de companyia →","amb"],
        ["τοῦ","Gen. sg. m. / n. (article)","Gen. sg. m.","","el"],
        ["παιδὸς","Gen. sg. (3a decl.)","Gen. sg. m.","","fill"],
        ["Ἰκάρου","Gen. sg. (2a decl.)","Gen. sg. m.","","Ícar","c-icar"],
        ["καθεῖρξεν","3a sg. aorist ind. actiu (καθείργω)","","Verb","va tancar","",{parts:[["καθ","preverbi","","κατά, «avall»"],["εῖρ","arrel","arrel (augment amagat)"],["ξ","temps","aorist (γ+σ)"],["εν","desinència","3a sg."]]}]
      ],
      notes: ["Μετά amb genitiu indica companyia, «amb»; amb acusatiu vol dir «després de».","Ἰκάρου és aposició de τοῦ παιδός: «el fill, Ícar».","Καθεῖρξεν és un verb compost (κατα- + εἵργω) en aorist sigmàtic: la σ de la terminació s'ha unit a la consonant de l'arrel (γ + σ = ξ)."],
      tr: ["Minos Dèdal en el laberint amb el fill Ícar va tancar","Minos va tancar Dèdal en el laberint amb el fill Ícar","Minos va tancar Dèdal al laberint juntament amb el seu fill Ícar"]
    },
    {
      txt: "Δαίδαλος δὲ … ἐνετείλατο αὐτῷ",
      type: ["princ","Principal"],
      fixat: "Αὐτῷ és Ícar, a qui dona l'ordre. L'ordre mateixa ve després, en infinitiu.",
      rows: [
        ["Δαίδαλος","Nom. sg. (2a decl.)","Nom. sg. m.","Subjecte","Dèdal","c-dedal"],
        ["δὲ","partícula","—","Nexe","aleshores"],
        ["ἐνετείλατο","3a sg. aorist ind. mitjà (ἐντέλλομαι)","","Verb","va ordenar","g-infcomp",{veu:"deponent",parts:[["ἐν","preverbi","","ἐν, «en»"],["ε","augment"],["τείλ","arrel"],["α","temps","aorist"],["το","desinència","3a sg. mitjana"]]}],
        ["αὐτῷ","Dat. sg. m. / n. (αὐτός)","Dat. sg. m.","CI","a ell"]
      ],
      notes: ["Ἐντέλλομαι és un verb de manament: porta un datiu (a qui es mana, αὐτῷ) i un infinitiu (què es mana, la frase 2d).","Αὐτῷ és Ícar.","A ἐνετείλατο, l'augment ε va entre el preverbi i l'arrel: ἐν-ε-τείλατο."],
      tr: ["Dèdal aleshores va ordenar a ell","Aleshores Dèdal li va ordenar","Aleshores Dèdal li va ordenar"]
    },
    {
      txt: "πτερὰ ἑαυτῷ καὶ τῷ παιδὶ κατασκευάσας",
      type: ["part","Participi concertat"],
      fixat: "Ἑαυτῷ és reflexiu: Dèdal fa les ales «per a si mateix».",
      rows: [
        ["πτερὰ","Nom. / Ac. pl. n. (2a decl.)","Ac. pl. n.","CD","ales"],
        ["ἑαυτῷ","Dat. sg. m. (reflexiu)","Dat. sg. m.","CI (datiu d'interès) →","per a si mateix"],
        ["καὶ","conjunció","—","","i"],
        ["τῷ","Dat. sg. m. / n. (article)","Dat. sg. m.","","el"],
        ["παιδὶ","Dat. sg. (3a decl.)","Dat. sg. m.","","fill"],
        ["κατασκευάσας","Nom. sg. m. (participi aorist actiu de κατασκευάζω)","Nom. sg. m.","Participi concertat amb Δαίδαλος","havent fabricat","g-partgr"]
      ],
      notes: ["Κατασκευάσας concorda amb Δαίδαλος (nominatiu masculí singular).","Participi d'aorist: l'acció és anterior a la del verb principal, «després de fabricar».","Ἑαυτῷ és reflexiu: es refereix al subjecte, Dèdal."],
      tr: ["ales per a si mateix i per al fill havent fabricat","havent fabricat ales per a si mateix i per al fill","després de fabricar unes ales per a ell i per al seu fill"]
    },
    {
      txt: "ἀναπτάντι",
      type: ["part","Participi concertat"],
      fixat: "Ἀναπτάντι va en datiu: no concorda amb Dèdal, sinó amb αὐτῷ, Ícar. Mira sempre el cas del participi.",
      rows: [
        ["ἀναπτάντι","Dat. sg. m. / n. (participi aorist actiu d'ἀναπέτομαι)","Dat. sg. m.","Participi concertat amb αὐτῷ","havent alçat el vol","g-partgr"]
      ],
      notes: ["Ἀναπτάντι concorda amb αὐτῷ (datiu masculí singular): qui alça el vol és Ícar.","La nota de l'examen el tradueix com una temporal: «quan va alçar el vol».","Un participi pot concordar amb qualsevol paraula de la frase, no només amb el subjecte: mira sempre el cas."],
      tr: ["havent alçat el vol","un cop hagués alçat el vol","quan s'enlairés"]
    },
    {
      txt: "μήτε εἰς ὕψος πέτεσθαι, μήτε ἐγγὺς θαλάσσης",
      type: ["sub","Completiva d'infinitiu"],
      fixat: "La negació és μή, no οὐ, perquè és una ordre: «que no volés».",
      rows: [
        ["μήτε","conjunció negativa","—","Nexe (μήτε … μήτε)","ni"],
        ["εἰς","preposició + ac.","—","CC de direcció →","cap a"],
        ["ὕψος","Nom. / Ac. sg. n. (3a decl.)","Ac. sg. n.","","l'altura"],
        ["πέτεσθαι","infinitiu present mitjà (πέτομαι)","","Verb (infinitiu)","volar","g-infcomp",{veu:"deponent"}],
        ["μήτε","conjunció negativa","—","Nexe","ni"],
        ["ἐγγὺς","adverbi (+ gen.)","—","CC de lloc →","a prop"],
        ["θαλάσσης","Gen. sg. (1a decl.)","Gen. sg. f.","","del mar"]
      ],
      notes: ["És una completiva d'infinitiu: fa de complement directe d'ἐνετείλατο i diu què li ordena.","El subjecte de l'infinitiu és el mateix αὐτῷ (Ícar).","La negació és μή (μήτε … μήτε) i no οὐ, perquè és una ordre.","Al segon membre se sobreentén πέτεσθαι: «ni (volar) a prop del mar».","Ὕψος és un neutre de la 3a declinació: el nominatiu i l'acusatiu són iguals."],
      tr: ["ni cap a l'altura volar, ni a prop del mar","no volar ni cap a l'altura ni a prop del mar","que no volés ni gaire amunt ni gaire a prop del mar"]
    },
    {
      txt: "Ἴκαρος δὲ … ἀεὶ ὑψηλότερον ἐπέτετο",
      type: ["princ","Principal"],
      fixat: "Ὑψηλότερον és un comparatiu que fa d'adverbi: «més amunt».",
      rows: [
        ["Ἴκαρος","Nom. sg. (2a decl.)","Nom. sg. m.","Subjecte","Ícar","c-icar"],
        ["δὲ","partícula","—","Nexe","però"],
        ["ἀεὶ","adverbi","—","CC de temps","sempre"],
        ["ὑψηλότερον","Nom. / Ac. sg. n. (comparatiu d'ὑψηλός)","Ac. sg. n.","CC de lloc (adverbi)","més amunt"],
        ["ἐπέτετο","3a sg. imperfet ind. mitjà (πέτομαι)","","Verb","volava","",{veu:"deponent",parts:[["ἐ","augment"],["πέτ","arrel"],["ε","vocal temàtica"],["το","desinència","3a sg. mitjana"]]}]
      ],
      notes: ["Ὑψηλότερον és un comparatiu en neutre que fa d'adverbi: «més amunt». Amb ἀεί: «cada vegada més amunt».","Ἐπέτετο és imperfet: una acció que dura, «volava»."],
      tr: ["Ícar però sempre més amunt volava","Però Ícar volava sempre més amunt","Però Ícar volava cada vegada més amunt"]
    },
    {
      txt: "ἀμελήσας τῶν τοῦ πατρὸς ἐντολῶν",
      type: ["part","Participi concertat"],
      fixat: "Ἀμελέω porta genitiu: «no fer cas <b>de</b>».",
      rows: [
        ["ἀμελήσας","Nom. sg. m. (participi aorist actiu d'ἀμελέω)","Nom. sg. m.","Participi concertat amb Ἴκαρος","no havent fet cas","g-partgr"],
        ["τῶν","Gen. pl. (article)","Gen. pl. f.","Complement d'ἀμελήσας (genitiu) →","les"],
        ["τοῦ","Gen. sg. m. / n. (article)","Gen. sg. m.","","del"],
        ["πατρὸς","Gen. sg. (3a decl.)","Gen. sg. m.","","pare"],
        ["ἐντολῶν","Gen. pl. (1a decl.)","Gen. pl. f.","","ordres"]
      ],
      notes: ["Ἀμελέω regeix genitiu: per això τῶν … ἐντολῶν va en genitiu.","Τοῦ πατρός, entre l'article i el nom, és complement del nom de ἐντολῶν: «les ordres del pare»."],
      tr: ["no havent fet cas de les del pare ordres","sense fer cas de les ordres del pare","sense fer cas de les ordres del seu pare"]
    },
    {
      txt: "ψυχαγωγούμενος",
      type: ["part","Participi concertat"],
      rows: [
        ["ψυχαγωγούμενος","Nom. sg. m. (participi present mitjà-passiu de ψυχαγωγέω)","Nom. sg. m.","Participi concertat amb Ἴκαρος","deixant-se endur per l'entusiasme","g-partgr",{veu:"mitjana",veuNota:"És l'ús de la mitjana «deixar-se fer»: el subjecte permet que li passi alguna cosa."}]
      ],
      notes: ["Participi de present: l'acció és simultània a la del verb principal.","Ψυχαγωγέω és un verb contracte (-έω): -εόμενος es contrau en -ούμενος.","És un compost de ψυχή, «ànima», i ἄγω, «portar»: el que s'emporta l'ànima."],
      tr: ["deixant-se endur per l'entusiasme","deixant-se endur per l'entusiasme","endut per l'entusiasme"]
    },
    {
      txt: "Ἴκαρος … ἀπέθανε",
      type: ["princ","Principal"],
      fixat: "A ἀπέθανε, l'augment va entre el preverbi i l'arrel: ἀπ-έ-θανε.",
      rows: [
        ["Ἴκαρος","Nom. sg. (2a decl.)","Nom. sg. m.","Subjecte","Ícar","c-icar"],
        ["ἀπέθανε","3a sg. aorist ind. actiu (ἀποθνῄσκω)","","Verb","va morir","",{parts:[["ἀπ","preverbi","","ἀπό, «des de»"],["έ","augment"],["θαν","arrel","arrel d'aorist"],["ε","vocal temàtica"]]}]
      ],
      notes: ["Ἀπέθανε és un aorist radical: ἀπ-έ-θανε, amb l'augment entre el preverbi ἀπο- i l'arrel."],
      tr: ["Ícar va morir","Ícar va morir","Ícar va morir"]
    },
    {
      txt: "τακείσης δὲ τῆς κόλλης ὑπὸ τοῦ ἡλίου",
      type: ["part","Genitiu absolut"],
      fixat: "Nom i participi en genitiu, sense dependre de res: genitiu absolut, com l'ablatiu absolut del llatí.",
      rows: [
        ["τακείσης","Gen. sg. f. (participi aorist passiu de τήκω)","Gen. sg. f.","Participi del genitiu absolut","havent estat fosa","g-genabs",{veu:"passiva-aorist"}],
        ["δὲ","partícula","—","Nexe","i"],
        ["τῆς","Gen. sg. f. (article)","Gen. sg. f.","Subjecte del genitiu absolut →","la"],
        ["κόλλης","Gen. sg. (1a decl.)","Gen. sg. f.","","cola"],
        ["ὑπὸ","preposició + gen.","—","Complement agent →","per"],
        ["τοῦ","Gen. sg. m. / n. (article)","Gen. sg. m.","","el"],
        ["ἡλίου","Gen. sg. (2a decl.)","Gen. sg. m.","","sol"]
      ],
      notes: ["Participi i nom en genitiu, independents de la resta de l'oració: genitiu absolut.","És la mateixa construcció que l'ablatiu absolut del text llatí: a sole cerā calefactā.","Participi d'aorist passiu: l'acció és anterior i passiva, «un cop fosa la cola».","Ὑπό + genitiu amb un verb en passiva: complement agent."],
      tr: ["i havent estat fosa la cola pel sol","i un cop fosa la cola pel sol","quan el sol va fondre la cola"]
    },
    {
      txt: "πεσὼν εἰς τὴν θάλασσαν",
      type: ["part","Participi concertat"],
      fixat: "Πεσών és anterior: primer cau, després mor.",
      rows: [
        ["πεσὼν","Nom. sg. m. (participi aorist actiu de πίπτω)","Nom. sg. m.","Participi concertat amb Ἴκαρος","havent caigut","g-partgr"],
        ["εἰς","preposició + ac.","—","CC de direcció →","a"],
        ["τὴν","Ac. sg. f. (article)","Ac. sg. f.","","el"],
        ["θάλασσαν","Ac. sg. (1a decl.)","Ac. sg. f.","","mar"]
      ],
      notes: ["Πεσών concorda amb Ἴκαρος. Participi d'aorist: primer cau, després mor.","En català sovint és més natural traduir dos verbs coordinats: «va caure al mar i va morir»."],
      tr: ["havent caigut al mar","després de caure al mar","va caure al mar i"]
    }
  ],
  umap: [[1,1,1,1,1,1,1,1,1,1],[2,2,3,3,3,3,3,3,2,2,4,5,5,5,5,5,5,5],[6,6,7,7,7,7,7,8,6,6,6],[10,10,10,10,10,10,10,9,11,11,11,11,9]],
  uvoc: [["Μίνως","Δαίδαλος","ἐν","ὁ","λαβύρινθος","μετά","παῖς","Ἴκαρος","καθείργω"],["Δαίδαλος","δέ","ἐντέλλομαι","αὐτός"],["πτερόν","ἑαυτοῦ","καί","ὁ","παῖς","κατασκευάζω"],["ἀναπέτομαι"],["μήτε","εἰς","ὕψος","πέτομαι","ἐγγύς","θάλασσα"],["Ἴκαρος","δέ","ἀεί","ὑψηλός"],["ἀμελέω","ὁ","πατήρ","ἐντολή"],["ψυχαγωγέω"],["Ἴκαρος","ἀποθνῄσκω"],["τήκω","δέ","ὁ","κόλλα","ὑπό","ἥλιος"],["πίπτω","εἰς","ὁ","θάλασσα"]],
  lab: ["1a","2a","2b","2c","2d","3a","3b","3c","4a","4b","4c"],
  indep: [
    ["Μίνως Δαίδαλον ἐν τῷ λαβυρίνθῳ μετὰ τοῦ παιδὸς Ἰκάρου καθεῖρξεν.","Ja és una frase independent."],
    ["Δαίδαλος ἐνετείλατο τῷ Ἰκάρῳ.","Treu δέ, ajunta els trossos i canvia αὐτῷ pel nom a qui es refereix: Ícar."],
    ["Δαίδαλος πτερὰ ἑαυτῷ καὶ τῷ παιδὶ κατεσκεύασεν.","Conjuga el participi amb el mateix subjecte: κατασκευάσας passa a ser κατεσκεύασεν, «va fabricar»."],
    ["Ἴκαρος ἀνέπτη.","Conjuga el participi i fes explícit qui alça el vol: ἀναπτάντι passa a ser Ἴκαρος ἀνέπτη, «Ícar va alçar el vol»."],
    ["Μήτε εἰς ὕψος πέτου, μήτε ἐγγὺς θαλάσσης.","Passa l'ordre a estil directe: l'infinitiu πέτεσθαι es converteix en l'imperatiu πέτου, «vola»."],
    ["Ἴκαρος ἀεὶ ὑψηλότερον ἐπέτετο.","Treu δέ i ajunta els trossos."],
    ["Ἴκαρος τῶν τοῦ πατρὸς ἐντολῶν ἠμέλησεν.","Conjuga el participi: ἀμελήσας passa a ser ἠμέλησεν, «no va fer cas»."],
    ["Ἴκαρος ἐψυχαγωγεῖτο.","Conjuga el participi en imperfet: ψυχαγωγούμενος passa a ser ἐψυχαγωγεῖτο, «es deixava endur per l'entusiasme»."],
    ["Ἴκαρος ἀπέθανε.","Ajunta els trossos."],
    ["Ἡ κόλλα ὑπὸ τοῦ ἡλίου ἐτάκη.","Genitiu absolut: posa el nom en nominatiu i conjuga el participi. Τακείσης τῆς κόλλης passa a ser ἡ κόλλα ἐτάκη, «la cola es va fondre»."],
    ["Ἴκαρος εἰς τὴν θάλασσαν ἔπεσεν.","Conjuga el participi: πεσών passa a ser ἔπεσεν, «va caure»."]
  ],
  indepTask: "Reescriu cada frase com una oració simple: conjuga els participis, posa el genitiu absolut en nominatiu amb el verb conjugat, passa l'ordre a estil directe i fes explícits els subjectes.",
  otr: [
    "Minos va tancar Dèdal al laberint juntament amb el seu fill Ícar.",
    "Aleshores Dèdal, després de fabricar unes ales per a ell i per al seu fill, li va ordenar que, quan s'enlairés, no volés ni gaire amunt ni gaire a prop del mar.",
    "Però Ícar, sense fer cas de les ordres del seu pare i endut per l'entusiasme, volava cada vegada més amunt.",
    "Quan el sol va fondre la cola, Ícar va caure al mar i va morir."
  ],
  fulltr: "Minos va tancar Dèdal al laberint juntament amb el seu fill Ícar. Aleshores Dèdal, després de fabricar unes ales per a ell i per al seu fill, li va ordenar que, quan s'enlairés, no volés ni gaire amunt ni gaire a prop del mar. Però Ícar, sense fer cas de les ordres del seu pare i endut per l'entusiasme, volava cada vegada més amunt. Quan el sol va fondre la cola, Ícar va caure al mar i va morir.",
  links: {},
  preguntes: [
    {
      num: "B.1", tipus: "Morfologia", punts: 1, frase: "2d",
      enunciat: "Defineix morfològicament: <i>αὐτῷ, ὕψος, πέτεσθαι, ψυχαγωγούμενος</i>. En el cas dels noms, pronoms i adjectius, cal indicar-ne el gènere, el nombre, el cas i el grau (si en tenen), i també el nominatiu singular. En el cas dels verbs, cal indicar, per a les formes personals: persona, nombre, temps, mode i veu; per als infinitius: temps i veu; per als participis: gènere, nombre, cas, temps i veu.",
      original: "Defina morfológicamente: <i>αὐτῷ, ὕψος, πέτεσθαι, ψυχαγωγούμενος</i>. En el caso de los nombres, pronombres y adjetivos, hay que indicar género, número, caso y grado (si lo hay para los adjetivos), así como el nominativo singular del término de que se trate. En el caso de los verbos, hay que indicar, para las formas personales: persona, número, tiempo, modo y voz; para los infinitivos: tiempo y voz; para los participios: género, número, caso, tiempo y voz (1 punto; 0,25 cada término).",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>αὐτῷ</b>: pronom personal-anafòric, masculí, singular, datiu. Nominatiu singular: <i>αὐτός</i>. (La forma també podria ser neutre, però es refereix a Ícar.)</li><li><b>ὕψος</b>: substantiu neutre, singular, acusatiu. Nominatiu singular: <i>ὕψος</i> (3a declinació, genitiu <i>ὕψους</i>).</li><li><b>πέτεσθαι</b>: infinitiu present, veu mitjana. Verb: <i>πέτομαι</i>.</li><li><b>ψυχαγωγούμενος</b>: participi present, veu mitjana-passiva (aquí, passiva), masculí, singular, nominatiu. Verb: <i>ψυχαγωγέω</i>.</li></ul>"
    },
    {
      num: "B.2", tipus: "Sintaxi", punts: 1, frase: "4b",
      enunciat: "Assenyala un genitiu absolut, indicant clarament quin és el participi i quin n'és el subjecte, i una oració completiva o substantiva d'infinitiu, indicant clarament el verb principal i l'infinitiu.",
      original: "Señale un genitivo absoluto, indicando con claridad cuál es el participio y su sujeto, y una oración completiva o sustantiva de infinitivo, indicando claramente el verbo principal y el infinitivo (valor 1 punto; 0,5 por sección).",
      adaptat: "Enunciat traduït de l'original en castellà.",
      solucio: "<ul><li><b>Genitiu absolut</b>: <i>τακείσης δὲ τῆς κόλλης ὑπὸ τοῦ ἡλίου</i>. El participi és <i>τακείσης</i> (aorist passiu de <i>τήκω</i>), i el seu subjecte, <i>τῆς κόλλης</i>. <i>Ὑπὸ τοῦ ἡλίου</i> n'és el complement agent. (Frase 4b.)</li><li><b>Completiva d'infinitiu</b>: <i>μήτε εἰς ὕψος πέτεσθαι, μήτε ἐγγὺς θαλάσσης</i>. El verb principal és <i>ἐνετείλατο</i> i l'infinitiu, <i>πέτεσθαι</i>. Fa de complement directe d'<i>ἐνετείλατο</i>, i el subjecte de l'infinitiu és <i>αὐτῷ</i> (Ícar). (Frase 2d.)</li></ul>"
    },
    {
      num: "2.1", tipus: "Hel·lenismes", punts: 1,
      enunciat: "Assenyala dos hel·lenismes de la frase següent, indica clarament cadascun dels dos ètims grecs que els formen i defineix-ne el significat. Els ètims s'han d'escriure en grec. Exemple: <i>cinemòmetre</i>, de κίνημα (moviment) + μέτρον (mesura).<br>«Segimon, el protagonista de <i>La vida és somni</i>, recita un monòleg celebèrrim al principi del drama.»",
      original: "Señale dos helenismos en la frase indicada, indique claramente cada uno de los dos étimos griegos que los forman y defina el significado de dichos étimos. Los étimos identificados deben escribirse en griego. Ejemplo: cinemómetro, de κίνημα (movimiento) + μέτρον (medida) (1 punto).<br>«Segismundo, el protagonista de <i>La vida es sueño</i>, recita un monólogo celebérrimo al principio del drama.»",
      adaptat: "Enunciat traduït i adaptat: a l'original, la frase és en castellà.",
      etims: ["e-protos", "e-monos", "e-logos", "e-agon"],
      solucio: "<ul><li><b>protagonista</b>: <i>πρῶτος</i>, «primer», i <i>ἀγωνιστής</i>, «competidor, actor». El primer actor, el personatge principal.</li><li><b>monòleg</b>: <i>μόνος</i>, «sol, únic», i <i>λόγος</i>, «paraula, discurs». Discurs d'un sol personatge.</li></ul><p><i>Drama</i> també és un hel·lenisme (<i>δρᾶμα</i>, «acció»), però té un sol ètim, i l'enunciat en demana dos.</p>"
    },
    {
      num: "2.2", tipus: "Ètims", punts: 1,
      enunciat: "Amb cadascun dels ètims següents, construeix una frase en què aparegui un hel·lenisme format amb aquest ètim. La frase ha de tenir un sentit coherent i ha de demostrar que coneixes el significat de l'ètim.<br>Exemple: πῦρ. Correcte: «La majoria de piròmans no pateixen cap malaltia mental, sinó que volen fer mal o tenen interessos econòmics.» Incorrecte: «El piròman es va enfilar a un arbre.»<br>1) νόμος 2) κρατέω",
      original: "Con cada uno de los siguientes étimos, construya una frase en la que aparezca un helenismo compuesto por el étimo proporcionado. El sentido de la frase debe ser congruente y debe demostrar que se conoce el significado del étimo (1 punto).<br>Ejemplo: πῦρ. Correcto: «En su mayoría, los pirómanos no están afectados por una enfermedad mental, sino que desean hacer daño o tienen intereses económicos.» Incorrecto: «El pirómano se subió a un árbol. Me gustan los pirómanos.»<br>1) νόμος 2) κρατέω",
      adaptat: "Enunciat traduït de l'original en castellà; les frases s'han de fer en català.",
      etims: ["e-nomos", "e-autos", "e-demos", "e-kratos"],
      solucio: "<ul><li><b>νόμος</b>, «llei»: «Gràcies a l'<b>autonomia</b>, Catalunya pot fer les seves pròpies lleis en moltes matèries.» (<i>αὐτός</i>, «un mateix», + <i>νόμος</i>, «llei».)</li><li><b>κρατέω</b>, «tenir el poder, dominar»: «En una <b>democràcia</b>, el poder és del poble, que l'exerceix votant.» (<i>δῆμος</i>, «poble», + <i>κράτος</i>, «poder».)</li></ul><p>Fixa't que la frase ha de mostrar el significat de l'ètim: parlar de lleis amb <i>autonomia</i> i de poder amb <i>democràcia</i>.</p>"
    }
  ]
});
