/* Què entra a la PAU: Llatí (#pau-llati)
   Font: docs/orientacions-pau-llati.pdf (PAU 2027, curs 2026-27). La versió anterior és a docs/arxiu/.
   Resum fidel al document: no s'hi afegeix res que no hi sigui.
   Format: vegeu README.md, «Què entra a la PAU». */
registraPau("Llatí", {
  materia: "Llengua i Cultura Llatines",
  curs: "2026-27",
  font: [
    ["https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/llati/02.-PAU27.-Orientacions-examen-de-Llengua-i-cultura-llatines.pdf", "Orientacions (PDF)"],
    ["https://universitats.gencat.cat", "Canal Universitats (Generalitat de Catalunya)"]
  ],
  blocs: [
    { titol: "Bloc 1. La llengua llatina", punts: [
      { t: "Característiques d'una llengua flexiva. Nocions bàsiques de fonètica i de prosòdia.", on: ["llati-ordre"] },
      { t: "Morfosintaxi nominal: flexió del nom i de l'adjectiu, valor sintàctic bàsic dels casos i formes irregulars freqüents.", on: ["llati-terminacions", "llati-traidores", "taules-llati"] },
      { t: "Morfosintaxi pronominal: pronoms anafòrics, demostratius, indefinits, interrogatius, personals, possessius i relatius.", on: ["taules-llati", "llati-relatiu"] },
      { t: "Morfosintaxi verbal: formes actives i passives freqüents (present, perfet, imperfet i plusquamperfet d'indicatiu i de subjuntiu); participis de present i de passat; infinitius de present i de passat; formes irregulars freqüents. Construccions de participi i d'infinitiu.", on: ["llati-temps", "llati-passiva", "llati-participis", "llati-infinitius", "taules-llati"] },
      { t: "Sintaxi de l'oració simple.", on: ["llati-verb"] },
      { t: "Sintaxi de l'oració complexa: coordinació i subordinació més freqüent. Oracions de relatiu i construccions amb <i>cum</i> (temporals i temporals-causals), <i>ut</i> (completives, finals, consecutives) / <i>ne</i> (completives i finals), <i>ut non</i> (consecutives) i <i>quod</i> (causal).", on: ["llati-relatiu", "llati-subjuntiu"] },
      { t: "Preposicions i conjuncions més habituals.", on: [] }
    ]},
    { titol: "Bloc 2. Els textos llatins i la seva interpretació", punts: [
      { t: "Traducció de textos en prosa, originals o parcialment adaptats, de qualsevol època, llevat dels que tenen variants fonètiques o morfològiques que en dificulten la comprensió.", on: ["textos-llati", "metode"] },
      { t: "Anàlisi morfosintàctica dels elements del text.", on: ["metode"] },
      { t: "Ús del diccionari de llatí.", on: ["llati-diccionari"] }
    ]},
    { titol: "Bloc 3. El lèxic llatí", punts: [
      { t: "Els ètims llatins i la formació del lèxic (Annex 1).", on: ["etims-llati"] },
      { t: "Expressions llatines dels registres estàndard i culte (Annex 2).", on: ["expressions-llati"] }
    ]},
    { titol: "Bloc 4. Roma i el llegat de la cultura clàssica", punts: [
      { t: "Patrimoni arqueològic.", sub: [
        { t: "La presència romana a Catalunya: Barcino, Emporiae, Ilerda, Tarraco.", on: ["historia-roma-romanitzacio"] },
        { t: "La presència romana a la resta d'Hispània: Emerita Augusta (Annex 3).", on: [] }
      ]},
      { t: "Literatura: principals gèneres i autors llatins.", sub: [
        { t: "Poesia dramàtica: Plaute i Terenci.", on: [] },
        { t: "Poesia èpica: Virgili.", on: [] },
        { t: "Poesia lírica: Horaci.", on: [] },
        { t: "Poesia epicodidàctica i poesia elegíaca: Ovidi.", on: [] },
        { t: "Prosa historiogràfica: Tit Livi.", on: [] },
        { t: "Oratòria: Ciceró.", on: [] },
        { t: "Convé presentar junts els autors de l'època d'August (Virgili, Horaci, Ovidi i Livi), en relació amb el context sociopolític de finals del segle I aC; i també Plaute i Terenci, amb les semblances i les diferències.", on: ["historia-roma-august"] }
      ]}
    ]},
    { titol: "Lectures obligatòries (PAU 2027)", punts: [
      { t: "Plaute, <i>Mostellaria</i> (obra completa).", on: [] },
      { t: "Ovidi, <i>Metamorfosis</i> (selecció):", sub: [
        { t: "Deucalió i Pirra (I, 313-415).", on: [] },
        { t: "Dafne (I, 452-567).", on: [] },
        { t: "Faetont (II, 1-400).", on: [] },
        { t: "Actèon i Diana (III, 138-252).", on: [] },
        { t: "Narcís (III, 339-510).", on: [] },
        { t: "Píram i Tisbe (IV, 53-166).", on: [] },
        { t: "Ceres i Prosèrpina (V, 341-571).", on: [] },
        { t: "Aracne (VI, 1-145).", on: [] },
        { t: "Ariadna i el Laberint (VIII, 152-182).", on: ["cultura-teseu-ariadna", "cultura-laberint"] },
        { t: "Dèdal i Ícar (VIII, 183-235).", on: ["cultura-dedal", "cultura-icar", "dedal"] },
        { t: "Ifis i Iante (IX, 669-797).", on: [] },
        { t: "Orfeu i Eurídice (X, 1-77).", on: [] },
        { t: "Apol·lo i Jacint (X, 162-219).", on: [] }
      ]}
    ]},
    { titol: "Annex 3. Monuments romans", punts: [
      { t: "Els monuments romans de Catalunya i d'Hispània que cal conèixer: els de les ciutats i territoris de Barcino, Emporiae, Ilerda, Tarraco i Emerita Augusta.", on: ["historia-roma-romanitzacio"] }
    ]}
  ]
});
