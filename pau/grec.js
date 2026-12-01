/* Què entra a la PAU: Grec (#pau-grec)
   Font: docs/orientacions-pau-grec.pdf (curs 2026-27).
   Resum fidel al document: no s'hi afegeix res que no hi sigui.
   Format: vegeu README.md, «Què entra a la PAU». */
registraPau("Grec", {
  materia: "Llengua i Cultura Gregues",
  curs: "2026-27",
  font: [
    ["https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/grec/02.-Altra-info-de-materia-Orientacions-examen-Grec-27-cat.pdf", "Orientacions (PDF)"],
    ["https://universitats.gencat.cat", "Canal Universitats (Generalitat de Catalunya)"]
  ],
  blocs: [
    { titol: "1. La llengua grega", punts: [
      { t: "Les lletres, els accents i els altres signes de l'alfabet, i els signes de puntuació.", on: ["grec-alfabet"] },
      { t: "Morfosintaxi nominal (identificar formes o escriure la que es demani):", sub: [
        { t: "Les tres declinacions.", on: [] },
        { t: "L'article.", on: ["grec-article"] },
        { t: "Adjectius de 1a i 2a classe.", on: [] },
        { t: "Adjectius com <i>πολύς</i> i <i>μέγας</i>.", on: [] },
        { t: "Els graus de l'adjectiu.", on: [] }
      ]},
      { t: "Morfosintaxi pronominal (identificar formes o escriure la que es demani):", sub: [
        { t: "Els demostratius.", on: [] },
        { t: "L'indefinit <i>τις</i>, l'interrogatiu <i>τίς</i> i el negatiu <i>οὐδείς</i>.", on: [] },
        { t: "Els pronoms personals i <i>αὐτός</i>.", on: [] },
        { t: "El relatiu <i>ὅς, ἥ, ὅ</i>.", on: [] }
      ]},
      { t: "Morfosintaxi verbal: formes personals de la veu activa i mitjana, i formes no personals.", sub: [
        { t: "Verbs en <i>-ω</i>, no contractes i contractes: temes de present, de futur i d'aorist, en indicatiu, imperatiu, participi i infinitiu.", on: ["grec-verb", "grec-aorist", "grec-mitjana"] },
        { t: "<i>εἰμί</i>: present i imperfet d'indicatiu, infinitiu i participi.", on: [] },
        { t: "Verbs en <i>-μι</i>: present d'indicatiu.", on: [] },
        { t: "Tema de present i d'aorist d'altres verbs irregulars freqüents: <i>οἶδα, ἔρχομαι, γίγνομαι, ἔχω, λέγω, λαμβάνω, χρή, δεῖ, ὁράω</i>, etc.", on: [] }
      ]},
      { t: "Sintaxi nominal, verbal i oracional per interpretar textos breus; identificar les oracions en textos de dificultat mitjana.", sub: [
        { t: "Sintaxi de l'infinitiu i del participi.", on: ["grec-participi", "grec-genabs", "grec-infinitius"] },
        { t: "Preposicions i conjuncions.", on: ["grec-particules"] },
        { t: "Oracions subordinades: completives, de relatiu i adverbials (temporals i causals).", on: [] }
      ]}
    ]},
    { titol: "2. Els textos dels autors grecs i la seva interpretació", punts: [
      { t: "Traducció, amb diccionari, de textos de prosa àtica de dificultat mitjana-baixa, amb anàlisi morfosintàctica implícita, i explícita quan es demani.", on: ["textos-grec", "metode", "grec-diccionari"] },
      { t: "Interpretar els aclariments que es donen a peu de text (per exemple, de formes de subjuntiu i optatiu, de perfet o de passiva) i incloure'ls a la traducció.", on: ["grec-mitjana"] },
      { t: "Haver llegit les lectures obligatòries i conèixer-ne el contingut, la trama, els personatges i el context.", on: [] }
    ]},
    { titol: "Lectures obligatòries (PAU 2027 i 2028)", punts: [
      { t: "<i>Odissea</i>.", on: ["cultura-odissea"] },
      { t: "<i>Medea</i>, d'Eurípides.", on: [] },
      { t: "<i>Els núvols</i>, d'Aristòfanes.", on: [] }
    ]},
    { titol: "3. El lèxic grec i la seva vigència en la terminologia culta de les llengües modernes", punts: [
      { t: "Pràctica de maneig del diccionari.", on: ["grec-diccionari"] },
      { t: "Familiarització amb els mots habituals de la prosa àtica.", on: [] },
      { t: "Vocabulari culte i científic d'origen grec en català (o en castellà).", on: ["etims-grec", "grec-transcripcio"] }
    ]},
    { titol: "4. La idiosincràsia dels grecs i el seu llegat", punts: [
      { t: "Comprensió d'obres senceres o de parts escollides de la literatura grega, sobretot de l'epopeia homèrica i del drama: temàtica, protagonistes i característiques del gènere.", on: ["cultura-odissea"] },
      { t: "Les restes arqueològiques dels jaciments (Empúries) i els museus que tenim a l'abast.", on: ["historia-grecia-arcaica"] },
      { t: "Els gèneres literaris en prosa, sobretot la historiografia d'època clàssica, i els fets històrics que expliquen.", on: ["historia-grecia"] },
      { t: "Les produccions artístiques dels grecs antics i la seva funció (temples i teatres), i la seva influència fins avui.", on: [] }
    ]}
  ]
});
