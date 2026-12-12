/* Guia d'història: Roma. Format: vegeu README.md */
registraHistoria({
  id: "roma",
  titol: "Història de Roma",
  intro: "Un mapa de la història de Roma, des de la fundació fins a la caiguda de l'Imperi d'Occident, per saber en quin moment passa cada cosa. Cada època té un resum breu i, a sota, les entrades del Diccionari i els textos que hi pertanyen: el detall és allà.",
  epoques: [
    { id: "origens", titol: "Els orígens", dates: "s. X-VIII aC",
      html: `<p>Segons la llegenda, Eneas va fugir de Troia fins al Laci, i un descendent seu, Ròmul, va fundar Roma el 753 aC després de matar el seu germà Rem. La data la van calcular els mateixos romans molts segles després: és una tradició, no un fet comprovat.</p>
<p>L'arqueologia explica una altra història: des del segle X aC hi havia poblats de cabanes de pastors i pagesos llatins als turons vora el Tíber, sobretot al Palatí. A poc a poc es van unir en una sola ciutat, entre veïns més avançats: els etruscs al nord i les colònies gregues al sud.</p>`,
      entrades: [],
      textos: [] },
    { id: "monarquia", titol: "La monarquia", dates: "753-509 aC",
      html: `<p>La tradició parla de set reis. Els tres últims eren etruscs, i amb ells Roma es converteix en una ciutat de debò: s'assequen els aiguamolls del fòrum, es construeixen temples i muralles. El rei governava amb el consell dels caps de les famílies principals, el senat.</p>
<p>Segons els historiadors romans, el 509 aC els aristòcrates van expulsar l'últim rei, Tarquini el Superb, per la seva tirania. Des d'aleshores, la paraula <i>rex</i> va ser odiosa per als romans.</p>`,
      entrades: [],
      textos: [] },
    { id: "republica", titol: "La República i les seves institucions", dates: "des del 509 aC",
      html: `<p>En lloc d'un rei, dos cònsols elegits cada any, que governaven i comandaven l'exèrcit. Per sota hi havia altres magistrats (pretors, edils, qüestors). El senat, format per antics magistrats, guiava la política, i les assemblees del poble votaven les lleis i elegien els càrrecs. En una emergència, es nomenava un dictador per a sis mesos com a màxim.</p>
<p>Al principi, només els patricis, les famílies nobles, podien ocupar els càrrecs. Els plebeus van lluitar durant dos segles per tenir-hi accés: van aconseguir els tribuns de la plebs, que els defensaven, lleis escrites (les Dotze Taules, cap al 450 aC) i, el 367 aC, el dret a ser cònsols. Tot i així, ciutadans amb vot només ho eren els homes lliures: les dones no votaven ni podien ocupar càrrecs, i els esclaus no tenien cap dret.</p>`,
      entrades: [],
      textos: [] },
    { id: "italia", titol: "La conquesta d'Itàlia", dates: "s. V-III aC",
      html: `<p>Roma va anar sotmetent els seus veïns: els llatins, la ciutat etrusca de Veïs (396 aC) i, després de llargues guerres, els samnites de les muntanyes del centre. Va patir derrotes greus, com el saqueig de la ciutat pels gals cap al 390 aC, però sempre es refeia. L'any 272 aC va prendre Tàrent, la gran ciutat grega del sud, després de la guerra contra el rei Pirros.</p>
<p>La clau de l'èxit va ser com tractava els vençuts: no els destruïa, sinó que en feia aliats (<i>socii</i>) que havien d'aportar soldats, i hi fundava colònies. Cap al 264 aC, tota la península al sud del riu Po era sota el seu control.</p>`,
      entrades: ["volscs", "coriola"],
      textos: ["eutropi-coriola"],
      mapa: {fitxer: "roma-italia.png",
             peu: `Roma, senyora d'Itàlia, el 264 aC: territori romà i aliats. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Roma_de_los_or%C3%ADgenes_a_la_Rep%C3%BAblica_-_264_a._C._-_Roma,_due%C3%B1a_de_Italia.svg">Wikimedia Commons</a>.`} },
    { id: "puniques", titol: "Les guerres púniques", dates: "264-146 aC",
      html: `<p>Tres guerres contra Cartago, la gran potència comercial del nord d'Àfrica. A la primera (264-241 aC) Roma va construir per primer cop una flota i va guanyar Sicília, la seva primera província. A la segona (218-201 aC) Anníbal va sortir d'Hispània, va travessar els Alps i va derrotar els romans a Itàlia, sobretot a Cannes (216 aC). Roma va resistir perquè la majoria dels aliats li van ser fidels i perquè va evitar més batalles campals, fins que Escipió va portar la guerra a Àfrica i va vèncer a Zama (202 aC).</p>
<p>La tercera (149-146 aC) va acabar amb la destrucció de Cartago. Roma ja no tenia rival a la Mediterrània occidental.</p>`,
      entrades: ["guerra-punica", "hannibal", "fabi-maxim", "socii", "tarent", "cartalo"],
      textos: ["fabi-tarent"],
      mapa: {fitxer: "roma-146.png",
             peu: `El Mediterrani occidental el 146 aC, després de la destrucció de Cartago. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Roma_de_los_or%C3%ADgenes_a_la_Rep%C3%BAblica_-_146_a._C._-_El_Mediterr%C3%A1neo_occidental,_para_Roma.svg">Wikimedia Commons</a>.`} },
    { id: "mediterrania", titol: "L'expansió per la Mediterrània", dates: "s. II aC",
      html: `<p>Al mateix temps, Roma es va girar cap a l'est: va vèncer els reis de Macedònia (Pidna, 168 aC) i el 146 aC, el mateix any que Cartago, va destruir Corint. A l'oest, la conquesta d'Hispània va durar gairebé dos segles. Els territoris conquerits es van organitzar en províncies, governades per magistrats romans.</p>
<p>Les conquestes van portar a Roma riqueses, milers d'esclaus i la cultura grega, que els romans van admirar i imitar. Però també van portar problemes: els rics van acumular grans finques treballades per esclaus, i molts petits pagesos, que havien passat anys a l'exèrcit, es van arruïnar.</p>`,
      entrades: [],
      textos: [],
      mapa: {fitxer: "roma-133.png",
             peu: `Les conquestes romanes fins al 133 aC. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Imperio_romano_%E2%80%94_Expansi%C3%B3n_-_133_a._C._-_La_conquista_del_Mediterr%C3%A1neo.svg">Wikimedia Commons</a>.`} },
    { id: "romanitzacio", titol: "La romanització d'Hispània i de Catalunya", dates: "218 aC - s. I dC",
      html: `<p>El 218 aC, en plena segona guerra púnica, un exèrcit romà dirigit per Gneu Corneli Escipió va desembarcar a Empúries per tallar els reforços d'Anníbal. Era el començament de dos segles de conquesta, que no va ser pacífica: ciutats com Numància van ser destruïdes (133 aC) i milers de presoners es van vendre com a esclaus. Hispània no va quedar del tot sotmesa fins al 19 aC, amb August. Tarraco (Tarragona), que havia nascut com a campament militar, es va convertir en la capital de la província Tarraconense; al costat de l'Empúries grega es va construir una ciutat romana, i en temps d'August es va fundar Barcino (Barcelona).</p>
<p>A poc a poc, els ibers van adoptar el llatí, el dret, la moneda i la manera de viure dels romans, i les seves llengües es van perdre. La Via Augusta, els ponts i els aqüeductes lligaven ciutats amb fòrum, temples, teatre i termes. Avui en queda molt: el català ve del llatí que s'hi parlava, i encara es poden veure les ruïnes d'Empúries, l'amfiteatre i l'aqüeducte de les Ferreres a Tarragona, i les muralles i les columnes del temple de Barcino.</p>`,
      entrades: [],
      textos: [] },
    { id: "crisi-republica", titol: "La crisi de la República", dates: "133-31 aC",
      html: `<p>Un segle de lluites polítiques i guerres civils. Els germans Grac van intentar repartir terres als pobres i van morir assassinats (133 i 121 aC). Després, els generals es van fer més forts que les institucions: Màrius va obrir l'exèrcit als pobres, que eren fidels al seu general més que a l'Estat, i Sul·la va marxar sobre Roma i s'hi va fer dictador. Els itàlics, després d'una guerra contra Roma, van aconseguir la ciutadania (89 aC).</p>
<p>Juli Cèsar va conquerir la Gàl·lia (58-50 aC), va guanyar la guerra civil contra Pompeu i es va fer dictador. El van assassinar el 44 aC. El seu fill adoptiu, Octavi, va vèncer Marc Antoni i Cleòpatra a Àccium (31 aC) i es va quedar sol al poder.</p>`,
      entrades: ["cesar", "guerra-galies", "galia", "britania", "morins", "cavalleria", "curio", "vercingetorix", "eduus", "bibracte"],
      textos: ["cesar", "cesar-cavalleria", "cesar-curio", "cesar-vercingetorix"],
      mapa: {fitxer: "roma-44.jpg",
             peu: `El territori de la República romana el 44 aC, l'any de la mort de Cèsar. Mapa: Ifly6, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ca">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Roman_republic,_territory_44_BC.svg">Wikimedia Commons</a>.`} },
    { id: "august", titol: "August i l'Imperi", dates: "27 aC - 14 dC",
      html: `<p>Octavi no es va proclamar rei: va dir que restaurava la República i el 27 aC el senat li va donar el títol d'August. Però ell controlava l'exèrcit, les províncies principals i les decisions: era el <i>princeps</i>, el primer ciutadà, i en realitat el primer emperador.</p>
<p>Després de tantes guerres civils, el seu llarg govern va portar pau (la <i>pax Augusta</i>), obres públiques i una gran literatura: Virgili, Horaci, Ovidi i l'historiador Livi. El sistema que va crear va durar segles.</p>`,
      entrades: [],
      textos: [] },
    { id: "alt-imperi", titol: "L'Alt Imperi", dates: "14-235 dC",
      html: `<p>Els emperadors es van succeir en dinasties: els successors d'August (amb Neró, l'últim), els Flavis (Vespasià i els seus fills Tit i Domicià), els Antonins (Trajà, sota el qual l'Imperi arriba a la màxima extensió el 117, Adrià, Marc Aureli) i els Severs. N'hi va haver de bons i de dolents, però l'Imperi va viure dos segles de relativa pau, la <i>pax Romana</i>.</p>
<p>És l'època de les grans ciutats, les calçades i el comerç per tota la Mediterrània. Les províncies es van romanitzar, i el 212 dC tots els habitants lliures de l'Imperi van rebre la ciutadania romana, tot i que la societat continuava dividida entre lliures i esclaus, i entre rics i pobres. Per les mateixes rutes circulaven persones, idees i religions d'Orient, com el culte d'Isis o el cristianisme.</p>`,
      entrades: ["tit", "fiscus", "higi"],
      textos: ["tit"],
      mapa: {fitxer: "roma-117.png",
             peu: `L'Imperi el 117 dC, en la seva màxima extensió, amb les fases de la conquesta. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Imperio_romano_%E2%80%94_Expansi%C3%B3n_-_117_d._C._-_La_m%C3%A1xima_extensi%C3%B3n,_con_Trajano.svg">Wikimedia Commons</a>.`} },
    { id: "baix-imperi", titol: "La crisi del s. III i el Baix Imperi", dates: "235-395 dC",
      html: `<p>Durant cinquanta anys, els exèrcits van fer i desfer emperadors, que gairebé sempre morien assassinats, mentre els pobles germànics i els perses atacaven les fronteres i la moneda perdia valor. Dioclecià (284-305) va refer l'Estat: va repartir el poder entre quatre emperadors i va fer l'administració més gran i més rígida.</p>
<p>Constantí va permetre el cristianisme (313) i va fundar una nova capital a l'est, Constantinoble (330). Teodosi en va fer la religió oficial (380) i, quan va morir el 395, l'Imperi es va dividir definitivament entre els seus dos fills: Orient i Occident.</p>`,
      entrades: ["eutropi"],
      textos: [],
      mapa: {fitxer: "roma-395.png",
             peu: `La divisió de l'Imperi el 395 dC: Occident i Orient. Mapa: Atlasabierto, <a href="https://creativecommons.org/licenses/by/4.0/deed.ca">CC BY 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_Imperio_romano_%E2%80%94_Expansi%C3%B3n_-_395_d._C._-_La_divisi%C3%B3n_entre_Oriente_y_Occidente.svg">Wikimedia Commons</a>.`} },
    { id: "fi", titol: "La fi de l'Imperi d'Occident", dates: "395-476 dC",
      html: `<p>L'Occident, més pobre i més exposat, no va poder aturar els pobles germànics, que s'hi van instal·lar i hi van fundar regnes propis. Els visigots d'Alaric van saquejar Roma el 410, i els vàndals, el 455. El 476 el cap germànic Odoacre va deposar l'últim emperador d'Occident, un nen anomenat Ròmul Augústul: és la data que es fa servir com a final de l'Edat Antiga.</p>
<p>L'Imperi d'Orient, amb capital a Constantinoble, va durar encara mil anys, fins al 1453. El llatí, el dret romà i l'Església van sobreviure a la caiguda.</p>`,
      entrades: [],
      textos: [] }
  ]
});
