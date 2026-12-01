/* Taules de consulta de llatí (📋 Taules). Format: vegeu README.md, «Taules de consulta».
   Cada taula: {id, bloc, titol, html, info}. Blocs: noms, adjectius, pronoms, verb.
   Per escriure els paradigmes sense errors, l'HTML es fa amb unes funcions petites (només dins d'aquest fitxer).
   Com s'escriu una forma:
     "ros|am"   arrel | terminació: l'arrel surt en gris i la terminació en negre
     "ros|*ae"  terminació traïdora (pot ser més d'un cas, nombre o forma): surt en negreta
     "*haec"    forma sencera traïdora (pronoms)
     "a, b" i "a / b" separen formes dins d'una cel·la */
{
const fm=x=>{if(x=="—")return x;let b=false;if(x[0]=="*"){b=true;x=x.slice(1)}
 const k=x.indexOf("|");if(k<0)return `<span class="tf">${b?`<b>${x}</b>`:x}</span>`;
 const r=x.slice(0,k),d=x.slice(k+1);
 return `<span class="tf"><span class="ta">${r}</span>${d[0]=="*"?`<b>${d.slice(1)}</b>`:d}</span>`};
const F=s=>s.split(/(, | \/ )/).map((x,i)=>i%2?x:fm(x)).join("");
const tr=(cap,c,n)=>`<tr><th scope="row">${cap.includes("*")?F(cap):cap}</th>${c.length==1&&n>2?`<td colspan="${n-1}">${F(c[0])}</td>`:c.map(x=>`<td>${F(x)}</td>`).join("")}</tr>`;
const sec=(t,n)=>`<tr class="tsec"><th colspan="${n}">${t}</th></tr>`;
const head=(h,first="")=>`<tr><th>${first}</th>${h.map(x=>`<th scope="col">${x}</th>`).join("")}</tr>`;
const tab=rows=>`<table class="t">${rows.join("")}</table>`;
const CAS=["Nom.","Voc.","Ac.","Gen.","Dat.","Abl."],PCAS=["Nom.","Ac.","Gen.","Dat.","Abl."],PCASP=["Nom.","Ac.","Gen.","Dat./Abl."];
/* Un sol model: singular i plural, un al costat de l'altre */
const nom1=(sg,pl)=>tab([head(["Singular","Plural"]),...CAS.map((c,i)=>tr(c,[sg[i],pl[i]],3))]);
/* Diversos models (o gèneres) en columnes; el singular i el plural, un sota l'altre. M: [[singular], [plural]] per columna */
const cols=(caps,M,cas=CAS)=>{const n=caps.length+1;
 return tab([head(caps),sec("Singular",n),...cas.map((c,i)=>tr(c,M.map(m=>m[0][i]),n)),sec("Plural",n),...cas.map((c,i)=>tr(c,M.map(m=>m[1][i]),n))])};
/* Pronoms: una fila per cas (una sola cel·la = la mateixa forma per als tres gèneres) */
const pron=(sg,pl,cp=PCASP)=>{const caps=["Masc.","Fem.","Neutre"],n=4;
 return tab([head(caps),sec("Singular",n),...sg.map((r,i)=>tr(PCAS[i],r,n)),sec("Plural",n),...pl.map((r,i)=>tr(cp[i],r,n))])};
/* Marques verbals: marca | temps i mode, amb els exemples a sota (dues columnes, per al mòbil) */
const marques=rows=>tab([head(["Temps i mode"],"Marca"),...rows.map(([m,t,ex])=>`<tr><th scope="row">${F(m)}</th><td>${t}<span class="tx">${F(ex)}</span></td></tr>`)]);
const files=(caps,rows,first="")=>{const n=caps.length+1;return tab([head(caps,first),...rows.map(r=>typeof r=="string"?sec(r,n):tr(r[0],r.slice(1),n))])};

registraTaules("Llatí",[

/* ---------- Noms ---------- */
{id:"decl1",bloc:"noms",titol:"1a declinació: <i>rosa, -ae</i>",
 html:nom1(["ros|*a","ros|*a","ros|am","ros|*ae","ros|*ae","ros|*a"],
           ["ros|*ae","ros|*ae","ros|as","ros|arum","ros|*is","ros|*is"]),
 info:`<p>Gairebé tots són femenins; alguns noms d'home són masculins: <i>nauta</i> (mariner), <i>agricola</i> (pagès), <i>poeta</i>.</p>
<p><b>-ae</b> pot ser genitiu singular, datiu singular o nominatiu plural. Mira el verb: si és en plural i no hi ha cap altre subjecte, és nominatiu plural (<i>puellae cantant</i>). Si depèn d'un nom, és genitiu (<i>filia reginae</i>).</p>
<p><b>-a</b> és nominatiu o ablatiu (l'ablatiu té la <i>a</i> llarga, però als textos no es marca). Si va darrere d'una preposició d'ablatiu (<i>cum, in, ex, a</i>…), és ablatiu.</p>
<p><b>-is</b>: datiu o ablatiu plural. Pregunta't: «a qui?» (datiu) o «com, on, amb què?» (ablatiu).</p>
<p>No fallen mai: <i>-am</i> (ac. sg.), <i>-as</i> (ac. pl.) i <i>-arum</i> (gen. pl.).</p>`},

{id:"decl2",bloc:"noms",titol:"2a declinació: <i>dominus, -i</i> · <i>puer, -i</i> · <i>templum, -i</i>",
 html:cols(["dominus (m.)","puer (m.)","templum (n.)"],[
  [["domin|*us","domin|*e","domin|um","domin|*i","domin|*o","domin|*o"],["domin|*i","domin|*i","domin|os","domin|orum","domin|*is","domin|*is"]],
  [["puer","puer","puer|um","puer|*i","puer|*o","puer|*o"],["puer|*i","puer|*i","puer|os","puer|orum","puer|*is","puer|*is"]],
  [["templ|*um","templ|*um","templ|*um","templ|*i","templ|*o","templ|*o"],["templ|*a","templ|*a","templ|*a","templ|orum","templ|*is","templ|*is"]]]),
 info:`<p><b>-i</b>: genitiu singular o nominatiu plural. Si el verb és en plural, és nominatiu (<i>domini veniunt</i>); si depèn d'un nom, genitiu (<i>filius domini</i>).</p>
<p><b>-o</b>: datiu o ablatiu singular. Amb preposició (<i>in templo</i>), ablatiu.</p>
<p><b>Neutres</b>: el nominatiu i l'acusatiu sempre són iguals, i el plural acaba en <b>-a</b> (<i>templa</i>): no el confonguis amb la 1a. El verb i el sentit diuen si és subjecte o CD.</p>
<p><i>puer, pueri</i> conserva la <i>e</i>; <i>ager, agri</i> la perd. Per això l'enunciat dona el genitiu: hi veus l'arrel.</p>
<p>El vocatiu només és diferent als noms en <i>-us</i>: <i>domine</i>; <i>filius</i> fa <i>fili</i>.</p>`},

{id:"decl3",bloc:"noms",titol:"3a declinació: <i>consul, -is</i> · <i>corpus, -oris</i>",
 html:cols(["consul (m.)","corpus (n.)"],[
  [["consul","consul","consul|em","consul|*is","consul|*i","consul|*e"],["consul|*es","consul|*es","consul|*es","consul|um","consul|*ibus","consul|*ibus"]],
  [["*corpus","*corpus","*corpus","corpor|*is","corpor|*i","corpor|*e"],["corpor|*a","corpor|*a","corpor|*a","corpor|um","corpor|*ibus","corpor|*ibus"]]]),
 info:`<p>El nominatiu singular no es pot endevinar (<i>consul, corpus, rex, nomen</i>). Per això l'enunciat dona el genitiu en <i>-is</i>: et mostra l'arrel (<i>corpus, corpor-is</i>) i et diu que és de la 3a.</p>
<p>Aquí les terminacions canvien de sentit respecte de la 1a i la 2a: <b>-is</b> és genitiu singular (no datiu o ablatiu plural), <b>-i</b> és datiu singular (no genitiu), <b>-e</b> és ablatiu singular i <b>-um</b> és genitiu plural (no acusatiu).</p>
<p><b>-es</b>: nominatiu o acusatiu plural. Si el verb és en plural i no hi ha cap altre subjecte, nominatiu; si no, mira si el verb necessita CD.</p>
<p><i>corpus</i> no és de la 2a ni de la 4a: el genitiu <i>corporis</i> ho diu. Com que és neutre, nominatiu i acusatiu són iguals.</p>`},

{id:"decl3i",bloc:"noms",titol:"3a declinació, tema en -i: <i>civis, -is</i> · <i>mare, -is</i>",
 html:cols(["civis (m./f.)","mare (n.)"],[
  [["civ|*is","civ|*is","civ|em","civ|*is","civ|*i","civ|*e"],["civ|*es","civ|*es","civ|*es / civ|*is","civ|ium","civ|*ibus","civ|*ibus"]],
  [["mar|*e","mar|*e","mar|*e","mar|*is","mar|*i","mar|*i"],["mar|*ia","mar|*ia","mar|*ia","mar|ium","mar|*ibus","mar|*ibus"]]]),
 info:`<p>Es reconeixen per la <i>i</i>: genitiu plural en <b>-ium</b> i, als neutres, plural en <b>-ia</b> i ablatiu singular en <b>-i</b>.</p>
<p>Hi van els noms que tenen les mateixes síl·labes al nominatiu i al genitiu (<i>civis, civis</i>; <i>hostis, hostis</i>), els que tenen dues consonants davant de <i>-is</i> (<i>urbs, urbis</i>; <i>mons, montis</i>) i els neutres en <i>-e, -al, -ar</i> (<i>mare, animal</i>).</p>
<p><b>civis</b> pot ser nominatiu singular, genitiu singular o acusatiu plural (forma antiga, freqüent a Cèsar). Decideixen el verb, les preposicions i la concordança.</p>
<p><b>mari</b>: datiu o ablatiu singular (<i>in mari</i>, «al mar»).</p>`},

{id:"decl4",bloc:"noms",titol:"4a declinació: <i>exitus, -us</i> · <i>cornu, -us</i>",
 html:cols(["exitus (m.)","cornu (n.)"],[
  [["exit|*us","exit|*us","exit|um","exit|*us","exit|ui","exit|u"],["exit|*us","exit|*us","exit|*us","exit|uum","exit|*ibus","exit|*ibus"]],
  [["corn|*u","corn|*u","corn|*u","corn|*us","corn|*u","corn|*u"],["corn|*ua","corn|*ua","corn|*ua","corn|uum","corn|*ibus","corn|*ibus"]]]),
 info:`<p><b>-us</b> pot ser quatre coses: nominatiu singular, genitiu singular, nominatiu plural i acusatiu plural. I s'assembla al <i>-us</i> de la 2a (<i>dominus</i>). L'enunciat (<i>-us, -us</i>) et diu que és de la 4a; després, el verb (singular o plural) i la funció decideixen.</p>
<p><i>exitu</i> és ablatiu singular, i <i>-uum</i>, genitiu plural: no tenen pèrdua.</p>
<p>Quasi tots són masculins; <i>manus</i> (mà) i <i>domus</i> (casa) són femenins. Neutres, molt pocs: <i>cornu</i> (banya, ala d'un exèrcit), <i>genu</i> (genoll).</p>`},

{id:"decl5",bloc:"noms",titol:"5a declinació: <i>res, rei</i>",
 html:nom1(["r|*es","r|*es","r|em","r|*ei","r|*ei","r|*e"],
           ["r|*es","r|*es","r|*es","r|erum","r|*ebus","r|*ebus"]),
 info:`<p>Pocs noms, però molt freqüents: <i>res</i> (cosa), <i>dies</i> (dia), <i>spes</i> (esperança), <i>fides</i> (confiança) i <i>res publica</i> (l'estat), que es declinen les dues paraules (<i>rei publicae</i>).</p>
<p><b>res</b> pot ser nominatiu singular o nominatiu o acusatiu plural: mira si el verb és en singular o en plural. <b>rei</b>: genitiu o datiu singular.</p>
<p><i>res</i> té molts significats: tria'l pel context (cosa, fet, assumpte, afer; <i>res gestae</i>, «les gestes»).</p>`},

/* ---------- Adjectius ---------- */
{id:"adj1",bloc:"adjectius",titol:"1a i 2a declinació: <i>bonus, -a, -um</i>",
 html:cols(["Masc.","Fem.","Neutre"],[
  [["bon|*us","bon|*e","bon|*um","bon|*i","bon|*o","bon|*o"],["bon|*i","bon|*i","bon|os","bon|orum","bon|*is","bon|*is"]],
  [["bon|*a","bon|*a","bon|am","bon|*ae","bon|*ae","bon|*a"],["bon|*ae","bon|*ae","bon|as","bon|arum","bon|*is","bon|*is"]],
  [["bon|*um","bon|*um","bon|*um","bon|*i","bon|*o","bon|*o"],["bon|*a","bon|*a","bon|*a","bon|orum","bon|*is","bon|*is"]]]),
 info:`<p>Masculí com <i>dominus</i>, femení com <i>rosa</i> i neutre com <i>templum</i>. Alguns fan el masculí en <i>-er</i>: <i>miser, -era, -erum</i> (conserva la <i>e</i>), <i>pulcher, -chra, -chrum</i> (la perd).</p>
<p>L'adjectiu concorda amb el nom en <b>gènere, nombre i cas</b>, però no sempre té la mateixa terminació: <i>agricolae boni</i>, <i>nautam bonum</i>. Busca el nom que concorda, no el que «rima».</p>
<p>Quan una terminació és traïdora, el nom que l'acompanya sol desfer el dubte, i al revés: a <i>bonae rosae</i> poden ser tres casos, però a <i>bonae puellae dant</i>, el verb en plural ho decideix.</p>
<p>Els participis de perfet (<i>amatus</i>), de futur (<i>amaturus</i>) i el gerundiu (<i>amandus</i>) es declinen igual.</p>`},

{id:"adj3",bloc:"adjectius",titol:"3a declinació, dues terminacions: <i>fortis, -e</i>",
 html:cols(["Masc./fem.","Neutre"],[
  [["fort|*is","fort|*is","fort|em","fort|*is","fort|*i","fort|*i"],["fort|*es","fort|*es","fort|*es / fort|*is","fort|ium","fort|*ibus","fort|*ibus"]],
  [["fort|*e","fort|*e","fort|*e","fort|*is","fort|*i","fort|*i"],["fort|*ia","fort|*ia","fort|*ia","fort|ium","fort|*ibus","fort|*ibus"]]]),
 info:`<p>Una forma per al masculí i el femení (<i>fortis</i>) i una altra per al neutre (<i>forte</i>). Són de tema en <i>-i</i>, com <i>civis</i> i <i>mare</i>: ablatiu singular en <b>-i</b>, genitiu plural en <i>-ium</i> i neutre plural en <b>-ia</b>.</p>
<p>Compte: aquí <b>-i</b> és datiu o ablatiu (no genitiu, com a la 2a), i <b>-e</b> és el neutre (no l'ablatiu, com a <i>consule</i>).</p>
<p>Alguns tenen tres formes al nominatiu (<i>acer, acris, acre</i>), però la resta es declina igual.</p>`},

{id:"adj3-ingens",bloc:"adjectius",titol:"3a declinació, una terminació: <i>ingens, -ntis</i>",
 html:cols(["Masc./fem.","Neutre"],[
  [["*ingens","*ingens","ingent|em","ingent|*is","ingent|*i","ingent|*i"],["ingent|*es","ingent|*es","ingent|*es / ingent|*is","ingent|ium","ingent|*ibus","ingent|*ibus"]],
  [["*ingens","*ingens","*ingens","ingent|*is","ingent|*i","ingent|*i"],["ingent|*ia","ingent|*ia","ingent|*ia","ingent|ium","ingent|*ibus","ingent|*ibus"]]]),
 info:`<p>Una sola forma de nominatiu per als tres gèneres (<i>ingens</i>). L'enunciat dona el genitiu, <i>-ntis</i>, que et mostra l'arrel: <i>ingent-</i>. Altres: <i>felix, -icis</i>; <i>potens, -ntis</i>; <i>sapiens, -ntis</i>.</p>
<p>Es declina com <i>fortis</i>: ablatiu en <b>-i</b>, genitiu plural en <i>-ium</i> i neutre plural en <b>-ia</b>.</p>
<p>Els participis de present (<i>amans, -ntis</i>) es declinen així, però a l'ablatiu absolut fan <b>-e</b>: <i>regnante Tito</i>, «regnant Tit».</p>`},

/* ---------- Pronoms ---------- */
{id:"personals",bloc:"pronoms",titol:"Pronoms personals: <i>ego, tu, nos, vos, se</i>",
 html:files(["1a persona","2a persona","Reflexiu"],[
  "Singular",["Nom.","ego","tu","—"],["Ac.","*me","*te","*se"],["Gen.","mei","tui","*sui"],["Dat.","mihi","tibi","*sibi"],["Abl.","*me","*te","*se"],
  "Plural",["Nom.","*nos","*vos","—"],["Ac.","*nos","*vos","*se"],["Gen.","nostrum / nostri","vestrum / vestri","*sui"],["Dat.","*nobis","*vobis","*sibi"],["Abl.","*nobis","*vobis","*se"]]),
 info:`<p><b>me, te, se</b>: acusatiu o ablatiu. Darrere d'una preposició d'ablatiu (<i>a, ab, de, ex, pro</i>) són ablatiu; si no, solen ser CD. <i>cum</i> s'enganxa al darrere: <i>mecum, tecum, secum, nobiscum, vobiscum</i>.</p>
<p><b>nos, vos</b>: nominatiu o acusatiu. Si el verb és en 1a o 2a persona del plural, nominatiu.</p>
<p>El <b>reflexiu</b> (<i>se</i> o <i>sese, sui, sibi</i>) remet al subjecte i serveix per al singular i el plural: <i>Caesar se recepit</i>, «Cèsar es va retirar». No té nominatiu. Per dir «ell, ella» sense que sigui el subjecte, el llatí fa servir <i>is, ea, id</i>.</p>
<p><i>nostrum, vestrum</i>: «de nosaltres» d'un grup (<i>unus nostrum</i>, «un de nosaltres»); <i>nostri, vestri</i>: objecte (<i>memoria nostri</i>, «el record de nosaltres»).</p>`},

{id:"hic",bloc:"pronoms",titol:"Demostratiu <i>hic, haec, hoc</i>",
 html:pron([["hic","*haec","*hoc"],["hunc","hanc","*hoc"],["huius"],["huic"],["*hoc","hac","*hoc"]],
           [["hi","hae","*haec"],["hos","has","*haec"],["horum","harum","horum"],["*his"]]),
 info:`<p>«Aquest, aquesta, això»: el més proper a qui parla. Als textos narratius, sovint remet al que s'acaba de dir: <i>Huic Titus filius successit</i>, «a aquest el succeí el seu fill Tit».</p>
<p><b>haec</b> pot ser femení singular (nominatiu) o neutre plural (nominatiu o acusatiu): mira el verb i el nom que l'acompanya. <b>hoc</b> pot ser nominatiu, acusatiu o ablatiu.</p>
<p><i>hic</i> també és l'adverbi «aquí».</p>`},

{id:"iste",bloc:"pronoms",titol:"Demostratiu <i>iste, ista, istud</i>",
 html:pron([["iste","*ista","*istud"],["istum","istam","*istud"],["istius"],["*isti"],["isto","*ista","isto"]],
           [["*isti","istae","*ista"],["istos","istas","*ista"],["istorum","istarum","istorum"],["*istis"]]),
 info:`<p>«Aqueix, aqueixa, això»: el que és a prop de qui escolta. Als discursos (Ciceró), sovint amb menyspreu: <i>iste</i>, «aquest individu».</p>
<p>Com <i>ille</i> i <i>ipse</i>, fa el genitiu singular en <i>-ius</i> i el datiu singular en <i>-i</i>, iguals per als tres gèneres. Per això <b>isti</b> pot ser datiu singular o nominatiu plural masculí: mira el verb.</p>
<p>En canvi, <i>istae</i> només pot ser nominatiu plural: aquí <i>-ae</i> no és traïdora.</p>`},

{id:"ille",bloc:"pronoms",titol:"Demostratiu <i>ille, illa, illud</i>",
 html:pron([["ille","*illa","*illud"],["illum","illam","*illud"],["illius"],["*illi"],["illo","*illa","illo"]],
           [["*illi","illae","*illa"],["illos","illas","*illa"],["illorum","illarum","illorum"],["*illis"]]),
 info:`<p>«Aquell, aquella, allò»; als textos, sovint «ell, ella», o «aquell famós» (<i>Medea illa</i>).</p>
<p><b>illi</b>: datiu singular (dels tres gèneres) o nominatiu plural masculí. Si el verb és en plural i no hi ha cap altre subjecte, és nominatiu; si respon a «a qui?», datiu.</p>
<p><b>illa</b>: femení singular (nominatiu o ablatiu) o neutre plural (nominatiu o acusatiu).</p>
<p>I avui: de <i>ille, illa</i> vénen els articles catalans <i>el, la</i> i el pronom <i>li</i> (de <i>illi</i>).</p>`},

{id:"is",bloc:"pronoms",titol:"Anafòric <i>is, ea, id</i>",
 html:pron([["is","*ea","*id"],["eum","eam","*id"],["eius"],["*ei"],["eo","*ea","eo"]],
           [["*ei / ii","eae","*ea"],["eos","eas","*ea"],["eorum","earum","eorum"],["*eis / iis"]]),
 info:`<p>Remet a algú que ja ha sortit: «ell, ella, allò», o «aquest, aquell». Amb un relatiu, «el que, aquell que»: <i>is qui…</i></p>
<p><b>eius</b> vol dir «d'ell, d'ella» i no és reflexiu: <i>Caesar eius filium vidit</i>, «Cèsar va veure el fill d'ell» (d'un altre). Si fos el seu propi fill, diria <i>suum filium</i>.</p>
<p><b>ei</b>: datiu singular o nominatiu plural. <b>ea</b>: femení singular (nominatiu o ablatiu) o neutre plural.</p>
<p>Compte: <i>eo, eam, eunt</i> poden ser formes del verb <i>eo, ire</i> (anar), i <i>eo</i> també és l'adverbi «allà».</p>`},

{id:"ipse",bloc:"pronoms",titol:"Intensiu <i>ipse, ipsa, ipsum</i>",
 html:pron([["ipse","*ipsa","*ipsum"],["*ipsum","ipsam","*ipsum"],["ipsius"],["*ipsi"],["ipso","*ipsa","ipso"]],
           [["*ipsi","ipsae","*ipsa"],["ipsos","ipsas","*ipsa"],["ipsorum","ipsarum","ipsorum"],["*ipsis"]]),
 info:`<p>«Mateix, ell mateix», per reforçar: <i>Caesar ipse</i>, «el mateix Cèsar, Cèsar en persona». <i>et ipse</i>: «també ell» (<i>qui et ipse Vespasianus est dictus</i>). No és «el mateix, igual», que es diu <i>idem</i>.</p>
<p>El neutre fa <i>-um</i> (<i>ipsum</i>), no <i>-ud</i>. Per això <b>ipsum</b> pot ser acusatiu masculí o nominatiu o acusatiu neutre.</p>
<p><b>ipsi</b>: datiu singular o nominatiu plural masculí.</p>`},

{id:"relatiu",bloc:"pronoms",titol:"Relatiu <i>qui, quae, quod</i>",
 html:pron([["*qui","*quae","*quod"],["quem","quam","*quod"],["cuius"],["cui"],["quo","qua","quo"]],
           [["*qui","*quae","*quae"],["quos","quas","*quae"],["quorum","quarum","quorum"],["*quibus"]]),
 info:`<p><b>Regla d'or:</b> concorda amb l'antecedent en gènere i nombre; el cas depèn de la seva funció dins la subordinada.</p>
<p><b>qui</b>: masculí singular o plural; ho decideix el verb de la subordinada. <b>quae</b>: femení singular o plural, o neutre plural: mira l'antecedent.</p>
<p>Compte amb les paraules que s'hi assemblen: <i>quod</i> també és la conjunció «perquè, que»; <i>quam</i>, el «que» dels comparatius; <i>cum</i>, conjunció o preposició. Si té antecedent i hi concorda, és relatiu.</p>
<p>A l'inici d'una oració, el relatiu sovint enllaça amb l'anterior (relatiu de connexió): <i>Quae cum ita sint</i>, «com que aquestes coses són així».</p>`},

/* ---------- Verb ---------- */
{id:"desinencies",bloc:"verb",titol:"Desinències personals",
 html:files(["Activa","Passiva","Perfet actiu"],[
  ["1a sg.","-o / *-m","*-or / -r","*-i"],["2a sg.","-s","-ris / *-re","-isti"],["3a sg.","-t","-tur","-it"],
  ["1a pl.","-mus","-mur","-imus"],["2a pl.","-tis","-mini","-istis"],["3a pl.","-nt","-ntur","-erunt / *-ere"]]),
 info:`<p>La desinència et dona la persona i, per tant, el subjecte: si el verb acaba en <i>-nt</i> i no hi ha subjecte escrit, és «ells, elles».</p>
<p><b>-m</b> (<i>amabam, sim</i>) és 1a singular: no és l'acusatiu dels noms. <b>-or</b> (<i>amor</i>, «soc estimat») pot ser un nom de la 3a (<i>amor, -oris</i>, «l'amor»): l'enunciat ho decideix.</p>
<p><b>-re</b> és 2a singular passiva (<i>amabare</i> = <i>amabaris</i>), però sobretot la terminació de l'infinitiu (<i>amare</i>). Si no hi ha cap «tu», és infinitiu.</p>
<p><b>-i</b> i <b>-ere</b> (= <i>-erunt</i>: <i>amavere</i>, «estimaren») només van darrere del tema de perfet (<i>amav-, dix-, fu-</i>). Si darrere de <i>-ere</i> hi ha el tema de present (<i>regere</i>), és infinitiu.</p>
<p><i>-or, -tur, -ntur</i>: passiva, o verb deponent (forma passiva i sentit actiu: <i>sequitur</i>, «segueix»). Al perfet, la passiva es fa amb participi + <i>sum</i>: <i>amatus est</i>.</p>`},

{id:"marques-present",bloc:"verb",titol:"Marques de temps i mode: tema de present",
 html:marques([
  ["—","Present d'indicatiu (sense marca)","amat, monet, regit, audit"],
  ["-ba-","Imperfet d'indicatiu","ama-ba-t, mone-ba-t, reg-eba-t, audi-eba-t"],
  ["-bi- (-b-, -bu-)","Futur d'indicatiu (1a i 2a conj.)","ama-bi-t, ama-b-o, mone-bu-nt"],
  ["*-a- / *-e-","Futur d'indicatiu (3a i 4a conj.)","reg-a-m, reg-e-t, audi-e-nt"],
  ["*-e-","Present de subjuntiu (1a conj.)","am-e-t, am-e-nt"],
  ["*-a-","Present de subjuntiu (2a, 3a i 4a conj.)","mone-a-t, reg-a-t, audi-a-t"],
  ["*-re-","Imperfet de subjuntiu","ama-re-t, mone-re-t, reg-ere-t, audi-re-t"]]),
 info:`<p>Llegeix el verb des del final: primer la desinència (persona), després la marca (temps i mode); el que queda és el tema.</p>
<p>Compte amb <b>-a-</b> i <b>-e-</b>: a la 3a i la 4a conjugació, <i>-e-</i> és futur (<i>reget</i>, «regirà»), però a la 1a és present de subjuntiu (<i>amet</i>). I <i>regam</i> pot ser futur o subjuntiu. Decideix la frase: <i>ut, ne, cum</i>… demanen subjuntiu.</p>
<p>La conjugació és a l'enunciat: <i>amo, -as</i> (1a); <i>moneo, -es</i> (2a); <i>rego, -is</i> (3a); <i>audio, -is</i> (4a).</p>
<p>L'imperfet de subjuntiu és l'infinitiu + desinència (<i>amare → amaret</i>): si després de <b>-re-</b> hi ha una desinència, és subjuntiu, no infinitiu.</p>`},

{id:"marques-perfet",bloc:"verb",titol:"Marques de temps i mode: tema de perfet",
 html:marques([
  ["-v- / -u- / -s-","Perfet d'indicatiu (tema de perfet + -i, -isti, -it…)","ama-v-it, mon-u-it, dix-it (dic + s)"],
  ["-era-","Plusquamperfet d'indicatiu","amav-era-t, monu-era-nt"],
  ["*-eri- (-er-o)","Futur perfet d'indicatiu","amav-eri-t, amav-er-o"],
  ["*-eri-","Perfet de subjuntiu","amav-eri-t, amav-eri-m"],
  ["-isse-","Plusquamperfet de subjuntiu","amav-isse-t, dix-isse-nt"]]),
 info:`<p>El tema de perfet és a l'enunciat: <i>amo, -as, -are, amavi</i> → <i>amav-</i>. Si és molt diferent del de present (<i>dico / dixi</i>, <i>do / dedi</i>, <i>venio / veni</i>), busca'l al lèxic.</p>
<p>Totes aquestes formes són actives. La passiva es fa amb el participi + <i>sum</i>: <i>amatus est, erat, sit, esset</i>.</p>
<p><b>-eri-</b> és traïdora: futur perfet d'indicatiu o perfet de subjuntiu (només canvia la 1a singular: <i>amavero / amaverim</i>). Si la frase demana subjuntiu (<i>ut, cum</i>, pregunta indirecta), és perfet de subjuntiu.</p>
<p><i>-isse</i> sense desinència és l'infinitiu perfet (<i>amavisse</i>); amb desinència, plusquamperfet de subjuntiu, molt freqüent amb <i>cum</i>: <i>cum venisset</i>, «quan va haver arribat».</p>`},

{id:"sum",bloc:"verb",titol:"El verb <i>sum</i>",
 html:files(["De la 1a sg. a la 3a pl."],[
  "Indicatiu",
  ["Present","sum, es, est, sumus, estis, sunt"],
  ["Imperfet","eram, eras, erat, eramus, eratis, erant"],
  ["Futur","ero, eris, erit, erimus, eritis, erunt"],
  ["Perfet","fui, fuisti, fuit, fuimus, fuistis, fuerunt / fuere"],
  ["Plusquamperfet","fueram, fueras, fuerat, fueramus, fueratis, fuerant"],
  ["Futur perfet","fuero, *fueris, *fuerit, *fuerimus, *fueritis, *fuerint"],
  "Subjuntiu",
  ["Present","sim, sis, sit, simus, sitis, sint"],
  ["Imperfet","essem, esses, esset, essemus, essetis, essent"],
  ["Perfet","fuerim, *fueris, *fuerit, *fuerimus, *fueritis, *fuerint"],
  ["Plusquamperfet","fuissem, fuisses, fuisset, fuissemus, fuissetis, fuissent"]],"Temps"),
 info:`<p>És irregular, però les desinències són les de sempre. I fixa-t'hi: <i>eram</i> i <i>ero</i> són les marques <i>-era-</i> i <i>-ero</i> del plusquamperfet i el futur perfet de tots els verbs (<i>amav-eram, amav-ero</i>).</p>
<p>El futur perfet i el perfet de subjuntiu només es distingeixen a la 1a singular (<i>fuero / fuerim</i>): si la frase demana subjuntiu, és subjuntiu.</p>
<p><i>sit, sint, esset, essent</i>: subjuntiu, gairebé sempre en una subordinada (<i>ut, cum, ne</i>…).</p>
<p>També és auxiliar: <i>amatus est</i>, «va ser estimat»; <i>delenda est</i>, «ha de ser destruïda». Amb datiu indica possessió: <i>mihi est liber</i>, «tinc un llibre». Els compostos es conjuguen igual: <i>potest, poterat, potuit</i> (de <i>possum</i>); <i>abest, adest</i>.</p>`},

{id:"infinitius",bloc:"verb",titol:"Infinitius",
 html:files(["Actiu","Passiu"],[
  ["Present","ama|*re / reg|*ere","ama|ri / reg|*i"],
  ["Perfet","amav|isse","amatum, -am, -um esse"],
  ["Futur","amaturum, -am, -um esse","amatum iri"]],"Temps"),
 info:`<p>L'infinitiu és el nucli de l'oració d'infinitiu, i el seu subjecte va en acusatiu: <i>dicit Caesarem venisse</i>, «diu que Cèsar ha vingut». Present: alhora que el verb principal; perfet: abans; futur: després.</p>
<p><b>-re</b>: infinitiu present actiu, però també 2a singular passiva (<i>amare = amaris</i>) i ablatiu de la 3a (<i>patre</i>, de <i>pater</i>). Si depèn d'un verb de dir, pensar, saber, voler o poder, és infinitiu.</p>
<p><b>-i</b>: infinitiu passiu de la 3a (<i>regi, capi</i>), que es pot confondre amb el genitiu de la 2a o un perfet (<i>rexi</i>). La 1a, la 2a i la 4a fan <i>-ri</i> (<i>amari, moneri, audiri</i>).</p>
<p>Als infinitius compostos, el participi concorda amb el subjecte en acusatiu, i sovint falta <i>esse</i>: <i>se venturum</i>, «que ell vindria».</p>`},

{id:"participis",bloc:"verb",titol:"Participis i gerundiu",
 html:files(["Forma","Es declina com"],[
  ["Present (actiu)","ama|ns, ama|ntis / reg|ens, reg|entis","<i>ingens</i>"],
  ["Perfet (passiu)","amat|us, -a, -um","<i>bonus</i>"],
  ["Futur (actiu)","amatur|us, -a, -um","<i>bonus</i>"],
  ["Gerundiu (passiu)","amand|us, -a, -um","<i>bonus</i>"]],"Temps i veu"),
 info:`<p><b>Present</b>: alhora que el verb principal, «que estima, estimant». A l'ablatiu absolut fa <i>-e</i>: <i>regnante Tito</i>. No confonguis <i>-ns</i> (participi: <i>amans</i>) amb <i>-nt</i> (verb conjugat: <i>amant</i>, «estimen»).</p>
<p><b>Perfet</b>: anterior i passiu, «estimat»: <i>urbe capta</i>, «un cop presa la ciutat». Als deponents és actiu: <i>hortatus</i>, «havent exhortat».</p>
<p><b>Futur</b>: posterior, «que ha de, que està a punt de»: <i>moriturus</i>, «que ha de morir».</p>
<p><b>Gerundiu</b>: «que ha de ser», sovint amb <i>sum</i>: <i>Carthago delenda est</i>, «Cartago ha de ser destruïda».</p>`}
]);
}
