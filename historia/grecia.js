/* Guia d'història: Grècia. Format: vegeu README.md */
registraHistoria({
  id: "grecia",
  titol: "Història de Grècia",
  intro: "Un mapa de la història de Grècia, des dels palaus de Creta fins a la conquesta romana, per saber en quin moment passa cada cosa. Cada època té un resum breu i, a sota, les entrades del Diccionari i els textos que hi pertanyen: el detall és allà.",
  epoques: [
    { id: "minoics", titol: "Minoics i micènics", dates: "c. 2000-1200 aC",
      html: `<p>A l'edat del bronze, a l'illa de Creta, va florir una civilització de grans palaus, com el de Cnossos, que vivia del comerç pel mar. L'arqueòleg que la va descobrir la va anomenar «minoica» pel rei Minos de la llegenda. Escrivien amb una escriptura que encara no sabem llegir, el lineal A.</p>
<p>Al continent, els micènics, que ja eren grecs, van construir ciutats fortificades com Micenes i Pilos, i cap al 1450 aC van dominar també Creta. La seva escriptura, el lineal B, es va desxifrar el 1952: és la forma més antiga de grec que coneixem. Cap al 1200 aC els palaus micènics van ser destruïts. La guerra de Troia és una llegenda, però potser conserva el record d'aquest món.</p>`,
      entrades: ["minos", "cnossos"],
      textos: [],
      mapa: {fitxer: "grecia-micenics.png",
             peu: `Minoics i micènics cap al 1450 aC. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Grecia_antigua_-_c._1450_a._C._-_Minoicos_y_mic%C3%A9nicos.svg">Wikimedia Commons</a>.`} },
    { id: "fosca", titol: "L'època fosca i Homer", dates: "c. 1200-750 aC",
      html: `<p>Després de la caiguda dels palaus, la població es va reduir, les ciutats es van buidar i es va perdre l'escriptura. Per això en sabem tan poc: d'aquí el nom d'«època fosca». Es van començar a fer servir eines de ferro, i molts grecs van emigrar a les illes i a la costa de l'Àsia Menor.</p>
<p>Cap al segle VIII aC tot es reactiva: els grecs adapten l'alfabet dels fenicis, i cap a finals de segle es componen la <i>Ilíada</i> i l'<i>Odissea</i>, que la tradició atribueix a Homer i que recullen segles de poesia oral. Quan es van fixar per escrit és discutit. Segons la tradició, els primers Jocs Olímpics es van celebrar el 776 aC.</p>`,
      entrades: [],
      textos: [] },
    { id: "arcaica", titol: "L'època arcaica: polis i colonització", dates: "c. 750-480 aC",
      html: `<p>Grècia no era un país, sinó centenars de ciutats estat independents, les <i>polis</i>, cadascuna amb les seves lleis i els seus déus protectors. Molts grecs, per falta de terres o per comerciar, van fundar colònies per tota la Mediterrània i el mar Negre: Siracusa, Tàrent i les altres ciutats del sud d'Itàlia (la Magna Grècia), Marsella i, a Catalunya, Empúries. Moltes ciutats van passar per tiranies o van posar les lleis per escrit. És també l'època de la lírica de Safo, dels primers filòsofs de Milet i de les faules d'Isop.</p>
<p>Cap al 575 aC, grecs de Focea instal·lats a Massalia (Marsella) van fundar Emporion, «el mercat», primer en un illot (on avui hi ha Sant Martí d'Empúries) i després a terra ferma. Una mica més al nord hi havia Rhode (Roses): la tradició antiga la feia colònia dels rodis, però l'arqueologia indica que era una fundació massaliota. Aquestes ciutats comerciaven amb els ibers: vi, oli i ceràmica a canvi de cereals i metalls. Per mar circulaven mercaderies, però també idees: el Mediterrani era una cruïlla on grecs, fenicis, etruscs i ibers es trobaven i s'influïen.</p>`,
      entrades: ["tarent", "isop"],
      textos: ["isop-gat"],
      mapa: {fitxer: "grecia-colonitzacio.png",
             peu: `El món grec i les colònies cap al 600 aC. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Grecia_antigua_-_c._600_a._C._-_%C3%89poca_arcaica_las_polis_y_la_colonizaci%C3%B3n.svg">Wikimedia Commons</a>.`} },
    { id: "esparta-atenes", titol: "Esparta i Atenes", dates: "s. VII-VI aC",
      html: `<p>Les dues ciutats més poderoses van triar camins oposats. Esparta era una societat militar: els ciutadans eren soldats des de nens, governaven amb dos reis i un consell d'ancians, i vivien del treball dels hilots, la població sotmesa. Dirigia una aliança de ciutats, la Lliga del Peloponès.</p>
<p>Atenes, en canvi, va anar repartint el poder: Soló va reformar les lleis (594 aC), i després d'una època de tirans, Clístenes va establir la democràcia (508 aC). Les decisions les prenia l'assemblea de tots els ciutadans, que només eren els homes lliures fills d'atenesos: no hi comptaven les dones, els estrangers ni els esclaus.</p>`,
      entrades: [],
      textos: [] },
    { id: "mediques", titol: "Les guerres mèdiques", dates: "490-479 aC",
      html: `<p>L'Imperi persa, el més gran del món, dominava les ciutats gregues d'Àsia Menor, que es van revoltar el 499 aC amb l'ajuda d'Atenes. En venjança, els perses van envair Grècia dues vegades. La primera, els atenesos els van vèncer a Marató (490 aC). La segona, el rei Xerxes va arribar amb un exèrcit enorme: els espartans el van frenar a les Termòpiles, i la flota grega, dirigida pels atenesos, el va derrotar a Salamina (480 aC). L'any següent, la victòria de Platea va acabar la guerra.</p>
<p>Els grecs van sortir-ne convençuts que la seva llibertat era superior al poder d'un rei. Heròdot va escriure la història d'aquestes guerres.</p>`,
      entrades: [],
      textos: [],
      mapa: {fitxer: "grecia-mediques.png",
             peu: `Les guerres mèdiques (490-479 aC): els grecs, l'Imperi persa i les grans batalles. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Grecia_antigua_-_490%E2%80%93479_a._C._-_Las_guerras_m%C3%A9dicas.svg">Wikimedia Commons</a>.`} },
    { id: "pericles", titol: "L'Atenes de Pericles", dates: "479-431 aC",
      html: `<p>Després de la victòria, Atenes va dirigir una aliança de ciutats contra els perses, la Lliga de Delos, que de mica en mica va convertir en el seu imperi. Amb aquests diners i amb Pericles com a polític principal, la ciutat va viure la seva edat d'or: la democràcia pagava els ciutadans que exercien càrrecs, es va construir el Partenó i es van representar les tragèdies d'Èsquil, Sòfocles i Eurípides.</p>
<p>Per això, quan parlem de «Grècia clàssica», sovint pensem en l'Atenes d'aquests anys. Aquesta prosperitat, però, es pagava amb els tributs dels aliats i amb el treball de milers d'esclaus, i les dones atenenques no tenien drets polítics i gairebé no tenien vida pública. I el poder d'Atenes inquietava Esparta.</p>`,
      entrades: [],
      textos: [] },
    { id: "peloponnes", titol: "La guerra del Peloponès", dates: "431-404 aC",
      html: `<p>Atenes i els seus aliats contra Esparta i els seus: gairebé trenta anys de guerra que van arrossegar tot el món grec. Atenes es va tancar dins les muralles, i una pesta hi va matar molta gent, entre ells Pericles (429 aC). L'expedició atenesa contra Siracusa (415-413 aC) va acabar en desastre.</p>
<p>Esparta, amb diners perses, va construir una flota, va destruir l'atenesa a Egospòtams (405 aC) i Atenes es va rendir el 404 aC. Tucídides, un general atenès, en va escriure la història.</p>`,
      entrades: [],
      textos: [],
      mapa: {fitxer: "grecia-peloponnes.png",
             peu: `Atenes, Esparta i els seus aliats el 431 aC. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Grecia_antigua_-_431_a._C._-_Atenas_y_Esparta_la_guerra_del_Peloponeso.svg">Wikimedia Commons</a>.`} },
    { id: "segle-iv", titol: "El segle IV", dates: "404-338 aC",
      html: `<p>Cap ciutat no va aconseguir dominar les altres per gaire temps: Esparta, després Tebes i una Atenes recuperada es van anar enfrontant. Molts grecs es guanyaven la vida com a mercenaris, com els Deu Mil que van lluitar per Cir el Jove a Pèrsia (401 aC). A Sicília, els tirans de Siracusa tenien una de les corts més riques del món grec.</p>
<p>Atenes va condemnar a mort Sòcrates (399 aC), però va continuar sent el centre de la filosofia: Plató hi va fundar l'Acadèmia, i Aristòtil, el Liceu. Mentrestant, al nord, Filip II de Macedònia es va fer fort i el 338 aC va vèncer Atenes i Tebes a Queronea: les polis van perdre la independència.</p>`,
      entrades: ["clearc", "anabasi", "aristip", "dionis"],
      textos: ["clearc", "aristip"] },
    { id: "alexandre", titol: "Alexandre Magne", dates: "336-323 aC",
      html: `<p>Fill de Filip II i alumne d'Aristòtil, Alexandre va ser rei als vint anys. En poc més de deu anys va conquerir tot l'Imperi persa, d'Egipte, on va fundar Alexandria, fins al riu Indus. Va morir a Babilònia el 323 aC, amb trenta-dos anys, sense deixar un hereu capaç de governar.</p>
<p>Les seves conquestes van portar la llengua i la cultura gregues fins a l'Índia.</p>`,
      entrades: [],
      textos: [],
      mapa: {fitxer: "grecia-alexandre.png",
             peu: `L'imperi d'Alexandre (330-323 aC). Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Alejandro_Magno_y_el_helenismo_-_330%E2%80%93323_a._C._-_El_imperio_de_Alejandro.svg">Wikimedia Commons</a>.`} },
    { id: "hellenistica", titol: "L'època hel·lenística", dates: "323-31 aC",
      html: `<p>Els generals d'Alexandre es van repartir l'imperi en grans regnes: els Ptolemeus a Egipte, els Selèucides a Àsia i els Antigònides a Macedònia. El grec comú, la <i>koiné</i>, es parlava de la Mediterrània a l'Àsia central, i Alexandria, amb la seva Biblioteca, es va convertir en la capital de la cultura i la ciència (Euclides, Arquimedes, Eratòstenes). Van néixer noves filosofies, com l'estoïcisme i l'epicureisme.</p>
<p>Un a un, aquests regnes van caure en mans de Roma. L'últim, l'Egipte de Cleòpatra, va caure després de la batalla d'Àccium (31 aC).</p>`,
      entrades: [],
      textos: [],
      mapa: {fitxer: "grecia-hellenistics.png",
             peu: `Els regnes hel·lenístics cap al 240 aC. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Alejandro_Magno_y_el_helenismo_-_c._240_a._C._-_Los_reinos_helen%C3%ADsticos.svg">Wikimedia Commons</a>.`} },
    { id: "roma", titol: "Grècia sota Roma", dates: "146 aC - s. IV dC",
      html: `<p>El 146 aC Roma va destruir Corint, i Grècia va quedar sota el seu control. Però, com va escriure Horaci, «la Grècia conquerida va conquerir el seu ferotge vencedor»: els romans cultes parlaven grec, estudiaven a Atenes i imitaven la literatura, l'art i la filosofia gregues.</p>
<p>A l'Imperi, el grec va continuar sent la llengua de l'Orient, i s'hi van escriure obres importants, com les biografies de Plutarc. Quan l'Imperi es va dividir, l'Orient grec va continuar, amb capital a Constantinoble, durant tota l'Edat Mitjana.</p>`,
      entrades: ["apollodor", "diogenes"],
      textos: [] }
  ]
});
