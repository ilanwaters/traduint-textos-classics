/* Taules de consulta de grec (📋 Taules). Format: vegeu README.md, «Taules de consulta».
   Cada taula: {id, bloc, titol, html, info}. Blocs: article, noms, adjectius, pronoms, verb.
   Com s'escriu una forma (igual que a taules/llati.js):
     "χώρ|α"   arrel | terminació: l'arrel surt en gris i la terminació en negre
     "χώρ|*ας" terminació traïdora (pot ser més d'un cas, nombre o forma): surt en negreta
     "*τό"     forma sencera traïdora (article, pronoms)
     "a, b" i "a / b" separen formes dins d'una cel·la
   Paradigmes: verb λύω («deslligar»), el model de les gramàtiques. */
{
const fm=x=>{if(x=="—")return x;let b=false;if(x[0]=="*"){b=true;x=x.slice(1)}
 const k=x.indexOf("|");if(k<0)return `<span class="tf" lang="grc">${b?`<b>${x}</b>`:x}</span>`;
 const r=x.slice(0,k),d=x.slice(k+1);
 return `<span class="tf" lang="grc"><span class="ta">${r}</span>${d[0]=="*"?`<b>${d.slice(1)}</b>`:d}</span>`};
const F=s=>s.split(/(, | \/ )/).map((x,i)=>i%2?x:fm(x)).join("");
const tr=(cap,c,n)=>`<tr><th scope="row">${cap}</th>${c.length==1&&n>2?`<td colspan="${n-1}">${F(c[0])}</td>`:c.map(x=>`<td>${F(x)}</td>`).join("")}</tr>`;
const sec=(t,n)=>`<tr class="tsec"><th colspan="${n}">${t}</th></tr>`;
const head=(h,first="")=>`<tr><th>${first}</th>${h.map(x=>`<th scope="col">${x}</th>`).join("")}</tr>`;
const tab=rows=>`<table class="t">${rows.join("")}</table>`;
const CAS=["Nom.","Voc.","Ac.","Gen.","Dat."],CAS4=["Nom.","Ac.","Gen.","Dat."];
/* Diversos models (o gèneres) en columnes; el singular i el plural, un sota l'altre. M: [[singular], [plural]] per columna */
const cols=(caps,M,cas=CAS)=>{const n=caps.length+1;
 return tab([head(caps),sec("Singular",n),...cas.map((c,i)=>tr(c,M.map(m=>m[0][i]),n)),sec("Plural",n),...cas.map((c,i)=>tr(c,M.map(m=>m[1][i]),n))])};
/* Article, adjectius i pronoms: una fila per cas, tres gèneres (una sola cel·la = la mateixa forma per als tres) */
const gen3=(sg,pl,cas=CAS4)=>{const n=4;
 return tab([head(["Masc.","Fem.","Neutre"]),sec("Singular",n),...sg.map((r,i)=>tr(cas[i],r,n)),sec("Plural",n),...pl.map((r,i)=>tr(cas[i],r,n))])};
const marques=rows=>tab([head(["Temps i mode"],"Marca"),...rows.map(([m,t,ex])=>`<tr><th scope="row">${F(m)}</th><td>${t}<span class="tx">${F(ex)}</span></td></tr>`)]);
const files=(caps,rows,first="")=>{const n=caps.length+1;return tab([head(caps,first),...rows.map(r=>typeof r=="string"?sec(r,n):tr(r[0],r.slice(1),n))])};

registraTaules("Grec",[

/* ---------- Article ---------- */
{id:"article",bloc:"article",titol:"L'article: <i lang=\"grc\">ὁ, ἡ, τό</i>",
 html:gen3([["ὁ","ἡ","*τό"],["τόν","τήν","*τό"],["*τοῦ","τῆς","*τοῦ"],["*τῷ","τῇ","*τῷ"]],
           [["οἱ","αἱ","*τά"],["τούς","τάς","*τά"],["τῶν"],["*τοῖς","ταῖς","*τοῖς"]]),
 info:`<p>És la taula més útil del grec: l'article concorda amb el seu nom en cas, nombre i gènere, i et diu el cas encara que no coneguis el nom. Ho expliquem a <a href="#grec-article" data-close="1">L'article et diu el cas</a>.</p>
<p>Totes les formes comencen per <b>τ-</b> menys quatre nominatius: <i lang="grc">ὁ, ἡ, οἱ, αἱ</i>. Si en veus un, gairebé segur que tens el subjecte.</p>
<p>Només és traïdor el neutre: <b>τό, τά</b> poden ser nominatiu o acusatiu (decideix el verb), i <b>τοῦ, τῷ, τοῖς</b> són masculí o neutre (decideix el nom).</p>
<p>La iota petita de <i lang="grc">τῷ, τῇ</i> (iota subscrita) és la marca del datiu singular. També la porten els noms: <i lang="grc">τῷ λόγῳ, τῇ τιμῇ</i>.</p>`},

/* ---------- Noms ---------- */
{id:"decl1",bloc:"noms",titol:"1a declinació: <i lang=\"grc\">χώρα, τιμή, πολίτης</i>",
 html:cols(["χώρα (f.)","τιμή (f.)","πολίτης (m.)"],[
  [["χώρ|*α","χώρ|*α","χώρ|αν","χώρ|*ας","χώρ|ᾳ"],["χῶρ|*αι","χῶρ|*αι","χώρ|*ας","χωρ|ῶν","χώρ|αις"]],
  [["τιμ|ή","τιμ|ή","τιμ|ήν","τιμ|ῆς","τιμ|ῇ"],["τιμ|*αί","τιμ|*αί","τιμ|άς","τιμ|ῶν","τιμ|αῖς"]],
  [["πολίτ|ης","πολῖτ|α","πολίτ|ην","πολίτ|ου","πολίτ|ῃ"],["πολῖτ|*αι","πολῖτ|*αι","πολίτ|ας","πολιτ|ῶν","πολίτ|αις"]]]),
 info:`<p>Gairebé tots són femenins, en <i lang="grc">-α</i> o <i lang="grc">-η</i>. Els masculins acaben en <i lang="grc">-ης</i> o <i lang="grc">-ας</i> (<i lang="grc">πολίτης, νεανίας</i>) i fan el genitiu en <i lang="grc">-ου</i>, com la 2a.</p>
<p><b>-ας</b>: a <i lang="grc">χώρα</i> pot ser genitiu singular o acusatiu plural. Mira l'article: <i lang="grc">τῆς χώρας</i> (genitiu) o <i lang="grc">τὰς χώρας</i> (acusatiu).</p>
<p><b>-αι</b>: sempre nominatiu (o vocatiu) plural. Amb un verb en plural, és el subjecte.</p>
<p>Alguns noms en <i lang="grc">-α</i> fan el genitiu en <i lang="grc">-ης</i>: <i lang="grc">θάλασσα, θαλάσσης</i>. L'enunciat del diccionari t'ho diu.</p>`},

{id:"decl2",bloc:"noms",titol:"2a declinació: <i lang=\"grc\">λόγος, δῶρον</i>",
 html:cols(["λόγος (m.)","δῶρον (n.)"],[
  [["λόγ|ος","λόγ|ε","λόγ|*ον","λόγ|ου","λόγ|ῳ"],["λόγ|οι","λόγ|οι","λόγ|ους","λόγ|ων","λόγ|οις"]],
  [["δῶρ|*ον","δῶρ|*ον","δῶρ|*ον","δώρ|ου","δώρ|ῳ"],["δῶρ|*α","δῶρ|*α","δῶρ|*α","δώρ|ων","δώρ|οις"]]]),
 info:`<p>La majoria són masculins en <i lang="grc">-ος</i> o neutres en <i lang="grc">-ον</i>. Alguns en <i lang="grc">-ος</i> són femenins i es declinen igual: <i lang="grc">ἡ ὁδός</i> (camí), <i lang="grc">ἡ νῆσος</i> (illa). L'article t'ho diu.</p>
<p><b>-ον</b>: acusatiu masculí o nominatiu i acusatiu neutre. Si l'enunciat diu que és neutre, el verb decideix si és subjecte o CD.</p>
<p><b>-α</b> neutre plural: no el confonguis amb la 1a. I recorda que el <b>neutre plural porta el verb en singular</b>: <i lang="grc">τὰ δῶρα ἐστί</i>, «els regals són».</p>
<p><i lang="grc">-ου</i> és sempre genitiu singular, i <i lang="grc">-ους</i>, acusatiu plural.</p>`},

{id:"decl3",bloc:"noms",titol:"3a declinació: <i lang=\"grc\">φύλαξ, σῶμα</i>",
 html:cols(["φύλαξ (m.)","σῶμα (n.)"],[
  [["φύλαξ","φύλαξ","φύλακ|*α","φύλακ|*ος","φύλακ|*ι"],["φύλακ|ες","φύλακ|ες","φύλακ|*ας","φυλάκ|ων","φύλα|*ξι(ν)"]],
  [["σῶμα","σῶμα","σῶμα","σώματ|*ος","σώματ|*ι"],["σώματ|*α","σώματ|*α","σώματ|*α","σωμάτ|ων","σώμα|*σι(ν)"]]]),
 info:`<p>El nominatiu no es pot endevinar (<i lang="grc">φύλαξ, σῶμα, ἀνήρ, πατήρ</i>). Per això l'enunciat dona el genitiu: <i lang="grc">φύλαξ, -ακος</i> et mostra l'arrel, <i lang="grc">φυλακ-</i>.</p>
<p>Aquí les terminacions enganyen, perquè s'assemblen a les de la 1a i la 2a:</p>
<p><b>-ος</b> és el <b>genitiu</b> singular, no el nominatiu de la 2a: <i lang="grc">σώματος</i>, «del cos».</p>
<p><b>-α</b> és l'acusatiu singular (<i lang="grc">φύλακα</i>) o el neutre plural (<i lang="grc">σώματα</i>). <b>-ας</b> és l'acusatiu plural, no un genitiu de la 1a.</p>
<p><b>-σι(ν)</b> és el datiu plural: sembla un verb en 3a persona del plural (<i lang="grc">λύουσι</i>), però no ho és. L'article (<i lang="grc">τοῖς, ταῖς</i>) i l'enunciat t'ho aclareixen.</p>`},

{id:"decl3v",bloc:"noms",titol:"3a declinació, temes en vocal: <i lang=\"grc\">πόλις, βασιλεύς</i>",
 html:cols(["πόλις (f.)","βασιλεύς (m.)"],[
  [["πόλ|ις","πόλ|ι","πόλ|ιν","πόλ|εως","πόλ|*ει"],["πόλ|*εις","πόλ|*εις","πόλ|*εις","πόλ|εων","πόλ|εσι(ν)"]],
  [["βασιλ|εύς","βασιλ|εῦ","βασιλ|έα","βασιλ|έως","βασιλ|*εῖ"],["βασιλ|*εῖς","βασιλ|*εῖς","βασιλ|έας","βασιλ|έων","βασιλ|εῦσι(ν)"]]]),
 info:`<p>Són molt freqüents: <i lang="grc">πόλις</i> (ciutat), <i lang="grc">φύσις</i> (natura), <i lang="grc">βασιλεύς</i> (rei), <i lang="grc">ἱερεύς</i> (sacerdot), <i lang="grc">Ὀδυσσεύς</i>.</p>
<p><b>-εως</b> és el genitiu singular: <i lang="grc">τῆς πόλεως</i>, «de la ciutat».</p>
<p><b>-ει</b> (datiu singular) s'assembla a la 3a persona d'un verb (<i lang="grc">λύει</i>). <b>-εις</b> (nominatiu o acusatiu plural de <i lang="grc">πόλις</i>) s'assembla a la 2a persona (<i lang="grc">λύεις</i>). Mira si hi ha article davant.</p>
<p><i lang="grc">Ὀδυσσεύς</i> es declina com <i lang="grc">βασιλεύς</i>: <i lang="grc">Ὀδυσσέα</i> és l'acusatiu.</p>`},

/* ---------- Adjectius ---------- */
{id:"adj1",bloc:"adjectius",titol:"2a i 1a declinació: <i lang=\"grc\">ἀγαθός, -ή, -όν</i>",
 html:gen3([["ἀγαθ|ός","ἀγαθ|ή","ἀγαθ|*όν"],["ἀγαθ|*όν","ἀγαθ|ήν","ἀγαθ|*όν"],["ἀγαθ|*οῦ","ἀγαθ|ῆς","ἀγαθ|*οῦ"],["ἀγαθ|*ῷ","ἀγαθ|ῇ","ἀγαθ|*ῷ"]],
           [["ἀγαθ|οί","ἀγαθ|αί","ἀγαθ|*ά"],["ἀγαθ|ούς","ἀγαθ|άς","ἀγαθ|*ά"],["ἀγαθ|ῶν"],["ἀγαθ|*οῖς","ἀγαθ|αῖς","ἀγαθ|*οῖς"]]),
 info:`<p>El masculí i el neutre es declinen com <i lang="grc">λόγος</i> i <i lang="grc">δῶρον</i>; el femení, com <i lang="grc">τιμή</i> (o <i lang="grc">χώρα</i>, si l'arrel acaba en <i lang="grc">ε, ι, ρ</i>: <i lang="grc">δίκαιος, δικαία</i>).</p>
<p>L'adjectiu concorda amb el nom: busca'l per saber-ne el cas. Si va entre l'article i el nom (<i lang="grc">ὁ ἀγαθὸς ἀνήρ</i>), és un adjectiu normal, «l'home bo».</p>
<p>Alguns adjectius tenen només dues terminacions: el femení és igual que el masculí (<i lang="grc">ἄδικος, -ον</i>, <i lang="grc">ἔμπυρος, -ον</i>).</p>`},

{id:"adj-pas",bloc:"adjectius",titol:"3a i 1a declinació: <i lang=\"grc\">πᾶς, πᾶσα, πᾶν</i>",
 html:gen3([["πᾶς","πᾶσ|α","πᾶν"],["πάντ|*α","πᾶσ|αν","πᾶν"],["παντ|ός","πάσ|ης","παντ|ός"],["παντ|ί","πάσ|ῃ","παντ|ί"]],
           [["πάντ|ες","πᾶσ|αι","πάντ|*α"],["πάντ|ας","πάσ|ας","πάντ|*α"],["πάντ|ων","πασ|ῶν","πάντ|ων"],["πᾶ|*σι(ν)","πάσ|αις","πᾶ|*σι(ν)"]]),
 info:`<p><i lang="grc">πᾶς</i>, «tot», és dels més freqüents. Compostos: <i lang="grc">ἅπας, σύμπας</i> («tot plegat»), que es declinen igual.</p>
<p>El masculí i el neutre van per la 3a declinació (arrel <i lang="grc">παντ-</i>); el femení, per la 1a (<i lang="grc">πᾶσα</i>).</p>
<p><b>πάντα</b>: acusatiu singular masculí o nominatiu i acusatiu plural neutre. <b>πᾶσι(ν)</b>: datiu plural, no un verb.</p>
<p>Els participis actius es declinen igual: <i lang="grc">λύων, λύουσα, λῦον</i>; <i lang="grc">λύσας, λύσασα, λῦσαν</i>.</p>`},

/* ---------- Pronoms ---------- */
{id:"personals",bloc:"pronoms",titol:"Pronoms personals: <i lang=\"grc\">ἐγώ, σύ, ἡμεῖς, ὑμεῖς</i>",
 html:files(["1a persona","2a persona"],[
  "Singular",["Nom.","ἐγώ","σύ"],["Ac.","ἐμέ / με","σέ / σε"],["Gen.","ἐμοῦ / μου","σοῦ / σου"],["Dat.","ἐμοί / μοι","σοί / σοι"],
  "Plural",["Nom.","ἡμεῖς","ὑμεῖς"],["Ac.","ἡμᾶς","ὑμᾶς"],["Gen.","ἡμῶν","ὑμῶν"],["Dat.","ἡμῖν","ὑμῖν"]]),
 info:`<p>Com en llatí, el nominatiu només s'escriu quan es vol remarcar: el verb ja diu la persona.</p>
<p>Les formes curtes (<i lang="grc">με, μου, μοι</i>) són àtones, com els nostres pronoms febles «em, et».</p>
<p>Compte: <i lang="grc">ἡμεῖς</i> (nosaltres) i <i lang="grc">ὑμεῖς</i> (vosaltres) només es distingeixen per l'esperit i la primera vocal.</p>
<p>Per a la 3a persona («ell, ella») es fa servir <i lang="grc">αὐτός</i> en els casos oblics: <i lang="grc">αὐτόν</i>, «a ell»; <i lang="grc">αὐτῷ</i>, «li».</p>`},

{id:"autos",bloc:"pronoms",titol:"<i lang=\"grc\">αὐτός, αὐτή, αὐτό</i>",
 html:gen3([["αὐτ|ός","αὐτ|ή","αὐτ|*ό"],["αὐτ|όν","αὐτ|ήν","αὐτ|*ό"],["αὐτ|*οῦ","αὐτ|ῆς","αὐτ|*οῦ"],["αὐτ|*ῷ","αὐτ|ῇ","αὐτ|*ῷ"]],
           [["αὐτ|οί","αὐτ|αί","αὐτ|*ά"],["αὐτ|ούς","αὐτ|άς","αὐτ|*ά"],["αὐτ|ῶν"],["αὐτ|*οῖς","αὐτ|αῖς","αὐτ|*οῖς"]]),
 info:`<p>Té tres usos, i el lloc on va et diu quin és:</p>
<p><b>Sol, en un cas que no és el nominatiu</b>: «ell, ella». <i lang="grc">δίδωσιν αὐτῷ</i>, «li dona».</p>
<p><b>Sense article, al costat d'un nom</b>: «mateix», per remarcar. <i lang="grc">αὐτὸς ὁ βασιλεύς</i>, «el rei mateix».</p>
<p><b>Entre l'article i el nom</b>: «el mateix». <i lang="grc">ὁ αὐτὸς βασιλεύς</i>, «el mateix rei».</p>
<p>No el confonguis amb <i lang="grc">αὑτοῦ</i> (esperit aspre), forma curta del reflexiu <i lang="grc">ἑαυτοῦ</i>, «de si mateix».</p>`},

{id:"houtos",bloc:"pronoms",titol:"Demostratiu <i lang=\"grc\">οὗτος, αὕτη, τοῦτο</i>",
 html:gen3([["οὗτος","αὕτη","*τοῦτο"],["τοῦτον","ταύτην","*τοῦτο"],["*τούτου","ταύτης","*τούτου"],["*τούτῳ","ταύτῃ","*τούτῳ"]],
           [["οὗτοι","αὗται","*ταῦτα"],["τούτους","ταύτας","*ταῦτα"],["τούτων"],["*τούτοις","ταύταις","*τούτοις"]]),
 info:`<p>«Aquest, aquesta, això». Als textos sovint remet al que s'acaba de dir: <i lang="grc">οὗτος</i>, «aquest» (el que acabem d'esmentar).</p>
<p>És com l'article amb <i lang="grc">-ουτ-</i> o <i lang="grc">-αυτ-</i> al mig: <i lang="grc">ὁ → οὗτος, τόν → τοῦτον, ταῖς → ταύταις</i>. Si coneixes l'article, el reconeixes.</p>
<p>Amb un nom, va fora de l'article: <i lang="grc">οὗτος ὁ ἀνήρ</i>, «aquest home».</p>
<p>No confonguis <i lang="grc">αὕτη</i> (aquesta, esperit aspre) amb <i lang="grc">αὐτή</i> (ella, mateixa).</p>`},

{id:"relatiu",bloc:"pronoms",titol:"Relatiu <i lang=\"grc\">ὅς, ἥ, ὅ</i>",
 html:gen3([["ὅς","ἥ","*ὅ"],["ὅν","ἥν","*ὅ"],["*οὗ","ἧς","*οὗ"],["*ᾧ","ᾗ","*ᾧ"]],
           [["οἵ","αἵ","*ἅ"],["οὕς","ἅς","*ἅ"],["ὧν"],["*οἷς","αἷς","*οἷς"]]),
 info:`<p>És com l'article sense la <i lang="grc">τ-</i> i amb esperit aspre i accent: <i lang="grc">τοῦ → οὗ, τῆς → ἧς, τῶν → ὧν</i>.</p>
<p>Concorda amb el seu antecedent en gènere i nombre, però el cas depèn de la funció que fa dins de la relativa: <i lang="grc">ἀσκόν, ἐν ᾧ κατέδησε τοὺς ἀνέμους</i>, «un odre, en el qual va lligar els vents».</p>
<p>Compte amb les formes que s'assemblen a l'article: <b>ὁ</b> (article) i <b>ὅ</b> (relatiu neutre); <b>ἡ</b> i <b>ἥ</b>; <b>οἱ</b> i <b>οἵ</b>. Només els distingeix l'accent.</p>
<p>Després d'un punt, <i lang="grc">ὅς</i> pot enllaçar amb l'oració anterior: és un relatiu de connexió, «i aquest».</p>`},

{id:"tis",bloc:"pronoms",titol:"Interrogatiu <i lang=\"grc\">τίς, τί</i> i indefinit <i lang=\"grc\">τις, τι</i>",
 html:files(["Masc. / fem.","Neutre"],[
  "Singular",["Nom.","τίς / τις","*τί / τι"],["Ac.","τίνα / τινά","*τί / τι"],["Gen.","τίνος / τινός"],["Dat.","τίνι / τινί"],
  "Plural",["Nom.","τίνες / τινές","*τίνα / τινά"],["Ac.","τίνας / τινάς","*τίνα / τινά"],["Gen.","τίνων / τινῶν"],["Dat.","τίσι(ν) / τισί(ν)"]]),
 info:`<p>Les dues formes són iguals, i només les distingeix l'accent: amb accent agut a la primera síl·laba, <b>interrogatiu</b> (<i lang="grc">τίς;</i>, «qui?»; <i lang="grc">τί;</i>, «què?», «per què?»). Sense accent o amb l'accent a la segona, <b>indefinit</b> (<i lang="grc">τις</i>, «algú», «un»).</p>
<p>L'indefinit sol anar darrere d'un nom: <i lang="grc">ἀνήρ τις</i>, «un home», «un cert home».</p>
<p><i lang="grc">διὰ τί;</i>, «per què?», surt molt a les preguntes.</p>`},

/* ---------- Verb ---------- */
{id:"desinencies",bloc:"verb",titol:"Desinències personals",
 html:files(["Present","Passat"],[
  "Activa",
  ["1a sg.","-ω","*-ον / -α"],["2a sg.","-εις","-ες / -ας"],["3a sg.","-ει","-ε(ν)"],
  ["1a pl.","-ομεν","-ομεν / -αμεν"],["2a pl.","-ετε","-ετε / -ατε"],["3a pl.","-ουσι(ν)","*-ον / -αν"],
  "Mitjana i passiva",
  ["1a sg.","-ομαι","-όμην"],["2a sg.","-ῃ / -ει","-ου"],["3a sg.","-εται","-ετο"],
  ["1a pl.","-όμεθα","-όμεθα"],["2a pl.","-εσθε","-εσθε"],["3a pl.","-ονται","-οντο"]],"Persona"),
 info:`<p>Les del <b>present</b> serveixen per al present i el futur; les del <b>passat</b>, per a l'imperfet i l'aorist (amb augment). Les formes amb <i lang="grc">-α-</i> (<i lang="grc">-α, -ας, -αμεν, -αν</i>) són de l'aorist en <i lang="grc">-σα</i>: <i lang="grc">ἔλυσα, ἔλυσαν</i>.</p>
<p><b>-ον</b>: 1a singular o 3a plural del passat. <i lang="grc">ἔλυον</i>, «jo deslligava» o «ells deslligaven»: decideix el subjecte.</p>
<p>La veu <b>mitjana</b> sovint es tradueix en activa (verbs deponents com <i lang="grc">βούλομαι, ἔρχομαι, γίγνομαι</i>). Més a <a href="#grec-mitjana" data-close="1">Veu mitjana i passiva</a>.</p>
<p>La <i lang="grc">ν</i> de <i lang="grc">-ε(ν), -σι(ν)</i> s'hi afegeix de vegades, sobretot davant de vocal. No canvia res.</p>`},

{id:"marques",bloc:"verb",titol:"Marques de temps i mode",
 html:marques([
  ["ἐ- (augment)","Passat d'indicatiu: imperfet, aorist i plusquamperfet","ἔ-λυ-ον, ἔ-λυ-σα, ἐ-λύ-θη-ν"],
  ["—","Present (sense marca)","λύ-ει, λύ-ουσι"],
  ["-σ-","Futur","λύ-σ-ει, λύ-σ-ουσι"],
  ["-σα- (amb augment)","Aorist","ἔ-λυ-σα, ἔ-λυ-σε"],
  ["reduplicació + -κ-","Perfet","λέ-λυ-κα, λε-λύ-κ-ασι"],
  ["-θη- (amb augment)","Aorist passiu","ἐ-λύ-θη, ἐ-λύ-θη-σαν"],
  ["*-ω- / -η- (vocal llarga)","Subjuntiu","λύ-ω-μεν, λύ-ῃ, λύ-σ-ω-σι"],
  ["*-οι- / -αι-","Optatiu","λύ-οι, λύ-σαι-μι"]]),
 info:`<p>Llegeix el verb de fora cap a dins: l'augment davant (passat), la desinència al final (persona) i, entre l'arrel i la desinència, la marca de temps.</p>
<p>Als verbs compostos, l'<b>augment</b> va entre el preverbi i l'arrel: <i lang="grc">κατ-έ-δησε</i>, <i lang="grc">παρ-ε-γένετο</i>. Si una vocal inicial s'allarga (<i lang="grc">ἄγω → ἦγον</i>), també és augment.</p>
<p>Molts verbs fan l'<b>aorist temàtic</b>, sense <i lang="grc">-σα-</i> i amb una arrel diferent: <i lang="grc">λαμβάνω → ἔλαβον</i>, <i lang="grc">λανθάνω → ἔλαθον</i>. Busca'ls al lèxic.</p>
<p>El subjuntiu i l'optatiu no porten augment. El subjuntiu surt sobretot a les subordinades (<i lang="grc">ἵνα, ἐάν, ὅταν</i>); l'optatiu, en desitjos i a l'estil indirecte en passat.</p>`},

{id:"eimi",bloc:"verb",titol:"El verb <i lang=\"grc\">εἰμί</i>, «ser»",
 html:files(["De la 1a sg. a la 3a pl."],[
  "Indicatiu",
  ["Present","εἰμί, εἶ, ἐστί(ν), ἐσμέν, ἐστέ, εἰσί(ν)"],
  ["Imperfet","ἦ / ἦν, ἦσθα, ἦν, ἦμεν, ἦτε, ἦσαν"],
  ["Futur","ἔσομαι, ἔσῃ, ἔσται, ἐσόμεθα, ἔσεσθε, ἔσονται"],
  "Altres modes",
  ["Subjuntiu","ὦ, ᾖς, ᾖ, ὦμεν, ἦτε, ὦσι(ν)"],
  ["Optatiu","εἴην, εἴης, εἴη, εἶμεν, εἶτε, εἶεν"],
  ["Infinitiu","εἶναι"],
  ["Participi","ὤν, οὖσα, ὄν (gen. ὄντος, οὔσης, ὄντος)"]],"Temps i mode"),
 info:`<p>És irregular i surt a tots els textos. Val la pena reconèixer-ne almenys <i lang="grc">ἐστί</i> («és»), <i lang="grc">εἰσί</i> («són»), <i lang="grc">ἦν</i> («era») i <i lang="grc">ἦσαν</i> («eren»).</p>
<p><b>ἦν</b> pot ser 1a o 3a persona del singular de l'imperfet: «jo era» o «ell era».</p>
<p><b>εἶ</b> («tu ets») no és la conjunció <i lang="grc">εἰ</i>, «si»: només els distingeix l'accent.</p>
<p>El participi <i lang="grc">ὤν, οὖσα, ὄν</i> serveix de model per a tots els participis de present actiu: <i lang="grc">λύ-ων, λύ-ουσα, λῦ-ον</i>.</p>`},

{id:"infinitius",bloc:"verb",titol:"Infinitius",
 html:files(["Actiu","Mitjà","Passiu"],[
  ["Present","λύ|ειν","λύ|εσθαι","λύ|εσθαι"],
  ["Futur","λύσ|ειν","λύσ|εσθαι","λυθήσ|εσθαι"],
  ["Aorist","λῦσ|αι","λύσ|ασθαι","λυθ|ῆναι"],
  ["Perfet","λελυκ|έναι","λελύ|σθαι","λελύ|σθαι"]],"Temps"),
 info:`<p>Totes les terminacions són fàcils de reconèixer: <b>-ειν</b>, <b>-αι</b>, <b>-σθαι</b>, <b>-ναι</b>.</p>
<p>L'infinitiu sovint completa un altre verb (<i lang="grc">βούλεται ἀκοῦσαι</i>, «vol escoltar») o fa de complement d'un verb de dir, ordenar o pensar, amb el subjecte en acusatiu.</p>
<p>L'infinitiu d'aorist no indica passat: indica l'acció en bloc. <i lang="grc">ἀκοῦσαι</i> es tradueix «escoltar», no «haver escoltat».</p>
<p>Amb article, es converteix en un nom: <i lang="grc">τὸ φιλοσοφεῖν</i>, «el fet de filosofar».</p>`},

{id:"participis",bloc:"verb",titol:"Participis",
 html:files(["Masc., fem., neutre","Es declina com"],[
  ["Present actiu","λύ|ων, λύ|ουσα, λῦ|ον (λύοντος)","<i lang=\"grc\">πᾶς</i>"],
  ["Aorist actiu","λύσ|ας, λύσ|ασα, λῦσ|αν (λύσαντος)","<i lang=\"grc\">πᾶς</i>"],
  ["Aorist passiu","λυθ|είς, λυθ|εῖσα, λυθ|έν (λυθέντος)","<i lang=\"grc\">πᾶς</i>"],
  ["Perfet actiu","λελυκ|ώς, λελυκ|υῖα, λελυκ|ός (λελυκότος)","3a i 1a decl."],
  ["Mitjà i passiu","λυ|όμενος, λυσ|άμενος, λελυ|μένος","<i lang=\"grc\">ἀγαθός</i>"]],"Temps i veu"),
 info:`<p>El participi és l'estrella del grec: surt a cada text. Concorda amb un nom com un adjectiu: busca amb quin va. Més a <a href="#grec-participi" data-close="1">El participi</a>.</p>
<p>El temps és relatiu al verb principal: el present és <b>simultani</b> («mentre deslliga») i l'aorist, <b>anterior</b> («després de deslligar»).</p>
<p><b>-μενος, -η, -ον</b>: sempre mitjà o passiu. Als deponents es tradueix en activa: <i lang="grc">βουλόμενος</i>, «volent».</p>
<p>Si el participi i el seu nom van en genitiu i no depenen de res, és un <b>genitiu absolut</b>: <i lang="grc">Κίρκης ὑποθεμένης</i>, «havent-ho aconsellat Circe».</p>`}
]);
}
