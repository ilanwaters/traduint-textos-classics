/* Motor de la web: llegeix els textos registrats i dibuixa cada pantalla.
   Per afegir un text no cal tocar aquest fitxer. */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fl=(id,txt)=>`<a class="${id[0]}" data-f="${id}">${txt}</a>`;
/* ---- Diccionari de cultura: enllaços automàtics ----
   Les paraules es comparen sense accents, esperits ni majúscules, i es proven grups de fins a 3 paraules
   (per a formes com «Diògenes Laerci»). */
const norm=w=>w.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/ς/g,"σ");
const FMAP=new Map();for(const e of Object.values(ENTRADES))for(const f of e.formes)FMAP.set(f.split(/\s+/).map(norm).join(" "),e.id);
const WRE=/[\p{L}\p{M}]+(?:·[\p{L}\p{M}]+)*/gu;
function findForms(str,skip){const T=[...str.matchAll(WRE)],out=[];
 for(let i=0;i<T.length;i++){for(let n=Math.min(3,T.length-i);n>=1;n--){
  let ok=true;for(let j=i;j<i+n-1;j++)if(!/^\s+$/.test(str.slice(T[j].index+T[j][0].length,T[j+1].index))){ok=false;break}
  if(!ok)continue;const id=FMAP.get(T.slice(i,i+n).map(t=>norm(t[0])).join(" "));
  if(id&&id!==skip){out.push({a:T[i].index,b:T[i+n-1].index+T[i+n-1][0].length,id});i+=n-1;break}}}
 return out}
/* Enllaça les formes dins d'un HTML. mode "popup" (als textos: obre la finestreta) o "nav" (a les entrades: hi porta).
   once: només la primera vegada de cada entrada (comparteix el Set «used» entre blocs). skip: id que no s'enllaça mai. */
function autoLink(html,o={}){if(!FMAP.size)return html;const tpl=document.createElement("template");tpl.innerHTML=html;const used=o.used||new Set();
 const W=document.createTreeWalker(tpl.content,NodeFilter.SHOW_TEXT),nodes=[];while(W.nextNode())nodes.push(W.currentNode);
 for(const nd of nodes){if(nd.parentElement&&nd.parentElement.closest("a,h1,h2,h3,.btn"))continue;
  const M=findForms(nd.data,o.skip).filter(m=>!(o.once&&used.has(m.id)));if(!M.length)continue;
  const fr=document.createDocumentFragment();let pos=0;const seen=new Set();
  for(const m of M){if(o.once&&(used.has(m.id)||seen.has(m.id)))continue;seen.add(m.id);if(o.once)used.add(m.id);
   fr.append(nd.data.slice(pos,m.a));const a=document.createElement("a");a.className="c";a.textContent=nd.data.slice(m.a,m.b);
   if(o.mode=="nav")a.href="#cultura-"+m.id;else a.dataset.f="c-"+m.id;fr.append(a);pos=m.b}
  fr.append(nd.data.slice(pos));nd.replaceWith(fr)}
 return tpl.innerHTML}
const lk=(html,once)=>autoLink(html,{mode:"popup",once});
let TEXT,SEPNOTES,VOCAB,UNITS,UMAP,UVOC,FULLTR,LINKS,INDEP,LAB,STEPS,CURT=null,st={};const SAVED={};
function load(T){CURT=T;const O=T.order||T.units.map((u,i)=>i);
 TEXT=T.text;SEPNOTES=T.sepnotes;VOCAB=T.vocab;FULLTR=T.fulltr;LINKS=T.links;LAB=T.lab;
 UNITS=O.map(k=>T.units[k]);UVOC=O.map(k=>T.uvoc[k]);INDEP=O.map(k=>T.indep[k]);
 UMAP=T.umap.map(p=>p.map(v=>O.indexOf(v-1)+1));
 st=SAVED[T.id]||(SAVED[T.id]={step:0,seen:new Set([0]),sep:false,units:false,stage:{}});
 STEPS=[["Text",rText],["Instruccions",rInstr],["1. Oracions",rOrac],["2. Separadors",rSep],["3. Frases simples",rUnits],["4. Llista de frases",rList],["5. Frases independents",rIndep],...UNITS.map((u,i)=>[`Frase ${LAB[i]}`,()=>rUnit(i)]),["7. Traducció",rFull],...(T.preguntes&&T.preguntes.length?[["8. Preguntes",rPreg]]:[])];}

function textHTML(mode){return TEXT.map((p,pi)=>`<p class="num"><span class="pn">${pi+1}</span><span>${p.map(([w,m])=>{let s=esc(w);
 if(mode=="links"&&LINKS[w])s=fl(LINKS[w],s);
 if(mode=="sep"&&m){if(m.includes("v"))s=`<span class="vb">${s}</span>`;if(m.includes("s")||m.includes("p"))s=`<span class="sep">${s}</span>`}
 return s}).join(" ")}</span></p>`).join("")}

function rText(){return `<h2>El text</h2>
<div class="la"><p>${lk(TEXT.map(p=>p.map(([w])=>esc(w)).join(" ")).join(" "))}</p></div>
${CURT.notes?`<ol class="notes exn">${CURT.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ol>`:""}
<div class="card"><h3>Context</h3><p style="margin:0">${lk(esc(CURT.context),true)}</p><p class="hint" style="margin:8px 0 0">${CURT.sourceLink?fl(CURT.sourceLink,esc(CURT.source)):lk(esc(CURT.source),true)}</p></div>`}

function rInstr(){return `<h2>Com treballarem aquest text</h2>
<p class="lead">L'objectiu és dividir el text en unitats simples, fàcils de traduir. Ho farem a poc a poc.</p>
<div class="task"><b>Primer pas: separa per punts</b>Copia el text al paper i comença una línia nova cada cop que trobis un punt (.), un punt i coma (;) o dos punts (:). En grec, també el punt alt (·). Cada línia és una oració. Numera-les: 1, 2, 3…</div>
<p class="hint">Criteris de traducció ${infoBtn("instr",1)}</p>
<div class="btns"><button class="btn pri big" data-go="2">D'acord</button></div>`}
function rOrac(){return `<h2>Separa el text en oracions</h2>
${st.orac?`<div class="la fade">${textHTML("")}</div><p class="hint">${TEXT.length} oracions.</p>`:`<div class="la"><p>${TEXT.map(p=>p.map(([w])=>esc(w)).join(" ")).join(" ")}</p></div><div class="btns"><button class="btn pri" data-act="orac">Mostra la solució</button></div>`}`}

function rSep(){return `<h2>Busca els elements de separació</h2>
<details class="task"><summary>Al paper</summary><div class="tb">Al text copiat, subratlla els verbs conjugats (cadascun és el nucli d'una frase) i encercla les paraules que poden separar frases: relatius, conjuncions, connectors i participis.</div></details>
<div class="la">${textHTML(st.sep?"sep":"")}</div>
${st.sep?`<div class="card fade"><div class="legend" style="margin-bottom:6px"><span><b class="lr">vermell</b> element de separació</span><span><u>subratllat</u> verb conjugat</span></div><ul class="notes">${SEPNOTES.map(n=>`<li>${n}</li>`).join("")}</ul></div>`:`<div class="btns"><button class="btn pri" data-act="sep">Mostra la solució</button></div>`}`}

function splitHTML(hint){const seen=new Set();return TEXT.map((p,pi)=>{let out="",cur=null,buf=[];
 const flush=()=>{if(!buf.length)return;const u=UNITS[cur-1],br=!hint&&u.type[0]!="princ",first=!seen.has(cur);seen.add(cur);
  let tail="";if(br){const m=buf[buf.length-1].match(/[,.;:·]$/);if(m){tail=m[0];buf[buf.length-1]=buf[buf.length-1].slice(0,-1)}}
  out+=hint?`${first?`<sup class="hn">${LAB[cur-1]}</sup>`:""}${buf.join(" ")}${tail} `:`<a class="seg ${u.type[0]}" data-go="${cur+6}">${first?`<sup>${LAB[cur-1]}</sup>`:""}${br?"[":""}${buf.join(" ")}${br?"]":""}</a>${tail} `;buf=[]};
 p.forEach(([w,m],ti)=>{const u=UMAP[pi][ti];if(u!==cur){flush();cur=u}let x=esc(w);if(hint&&m){if(m.includes("v"))x=`<span class="vb">${x}</span>`;if(m.includes("s")||m.includes("p"))x=`<span class="sep">${x}</span>`}buf.push(x)});flush();return `<p>${out}</p>`}).join("")}
function rUnits(){return `<h2>Marca les frases simples al text</h2>
<details class="task"><summary>Al paper</summary><div class="tb">Al text copiat, posa entre claudàtors les subordinades i les construccions de participi, i numera cada frase simple: 1a, 1b, 2a…</div></details>
${st.units?`<div class="la fade">${splitHTML()}</div><div class="legend"><span>[ ] subordinades i construccions de participi</span><span>número = oració; lletra = frase simple</span></div>`:`<div class="la">${textHTML("sep")}</div><div class="btns"><button class="btn pri" data-act="units">Mostra la solució</button></div>`}`}
function rList(){return `<h2>Escriu les ${UNITS.length} frases simples</h2>
<details class="task"><summary>Al paper</summary><div class="tb">Escriu cada frase simple en una línia. Si una frase ha quedat partida per una altra, ajunta'n els trossos.</div></details>
${st.list?`<div class="card fade">${UNITS.map((u,i)=>`<button class="unit" data-go="${i+7}" aria-label="Analitza la frase ${LAB[i]}"><span class="n">${LAB[i]}</span><span class="t">${esc(u.txt)}</span><span class="k"><span class="tag ${u.type[0]}">${u.type[1]}</span> <span class="go">Analitza</span></span></button>`).join("")}</div>
<p class="hint">Toca una frase per obrir-ne la graella.</p>`:`<div class="la">${splitHTML()}</div><div class="btns"><button class="btn pri" data-act="list">Mostra la solució</button></div>`}`}

/* Partícules connectives (marca "p" o "pe" a text): es mostren ratllades a la frase original del pas «Frases independents».
   Les paraules de units[].txt s'aparellen, en ordre, amb les paraules del text que pertanyen a la mateixa frase simple (umap). */
const hasPtc=()=>TEXT.some(p=>p.some(([,m])=>m&&m.includes("p")));
const bare=w=>norm(w.replace(/[^\p{L}\p{M}᾽’']/gu,""));
const isP=m=>/p(?!e)/.test(m),isPE=m=>m.includes("pe");
/* Marca de cada paraula d'una llista (units[].txt o la primera columna de la graella), aparellada en ordre amb el text. */
function marksFor(i,words){const toks=[];TEXT.forEach((p,pi)=>p.forEach(([w,m],ti)=>{if(UMAP[pi][ti]==i+1)toks.push([bare(w),m||""])}));
 let k=0;return words.map(w=>{const n=bare(w);if(!n)return "";let j=k;while(j<toks.length&&toks[j][0]!==n)j++;if(j==toks.length)return "";k=j+1;return toks[j][1]})}
/* Una paraula amb la partícula embolcallada: sencera ("p") o només la terminació enclítica ("pe"). */
function ptcWord(w,m){if(isPE(m)){const r=w.match(/(que|ve|ne)([^\p{L}]*)$/u);if(r)return `${esc(w.slice(0,r.index))}<span class="ptc">-${esc(r[1])}</span>${esc(r[2])}`}
 return isP(m)?`<span class="ptc">${esc(w)}</span>`:esc(w)}
function ptcHTML(i){const parts=UNITS[i].txt.split(/(\s+)/),M=marksFor(i,parts);return parts.map((w,j)=>ptcWord(w,M[j])).join("")}
/* Descomposició de verbs: units[].rows[j] pot portar, al final, un objecte {parts:[[peça, tipus, detall?, nota?],…]}.
   Tipus: preverbi, augment, reduplicació, arrel, temps (o temps/aspecte), vocal temàtica, desinència.
   A la graella el verb només queda marcat; en clicar-lo s'obre el popup de la paraula (openWord). */
const VPT={preverbi:"pre",augment:"aug",reduplicacio:"red",arrel:"arr",temps:"tmp","temps/aspecte":"tmp",aspecte:"tmp",vocal:"voc","vocal tematica":"voc",desinencia:"des"};
const VPL={pre:"preverbi",aug:"augment",red:"reduplicació",arr:"arrel",tmp:"temps",voc:"vocal temàtica",des:"desinència"};
const vpType=t=>VPT[norm(t||"")]||"arr";
const extraOf=r=>r.find(x=>x&&typeof x=="object"&&!Array.isArray(x))||{};
const partsOf=r=>{const o=extraOf(r);return o.parts&&o.parts.length?o.parts:null};
/* Veu del verb (camp opcional veu: "deponent" | "passiva" | "passiva-aorist" | "mitjana", i veuNota opcional per a un «Compte»):
   caixeta al popup amb etiqueta, explicació, nota i enllaç a la lliçó de la veu de la seva llengua. */
const VEULL={"Grec":["grec-mitjana","Més sobre la veu mitjana i passiva →"],"Llatí":["llati-passiva","Més sobre la veu passiva →"]};
function veuHTML(r){const x=extraOf(r),v=norm(x.veu||"");if(!v)return "";
 const par=((r[1]||"").match(/\(([^()]*)\)\s*$/)||[,""])[1].split(/[\s,]+/).filter(Boolean),L=par.find(w=>/μαι$|r$/.test(w))||par[par.length-1]||"",tr=esc(r[4]||"");
 const V={deponent:["Verb deponent",`${L?`<i>${esc(L)}</i> és un verb deponent`:"És un verb deponent"}: té formes mitjanes, però es tradueix en actiu («${tr}»).`],
  passiva:["Veu passiva",`Forma mitjà-passiva amb sentit passiu: «${tr}».`],
  "passiva-aorist":["Aorist passiu",`A l'aorist, la passiva té formes pròpies (amb <i>-θη-</i> o <i>-η-</i>) i no es confon amb la mitjana. Es tradueix en passiva: «${tr}».`],
  mitjana:["Veu mitjana","El subjecte fa l'acció sobre ell mateix o per a ell mateix."]}[v];if(!V)return "";
 const [id,txt]=VEULL[CURT&&CURT.lang]||[];
 return `<div class="veu"><div class="veut">${V[0]}</div><p>${V[1]}</p>${x.veuNota?`<p class="veun"><b>Compte:</b> ${esc(x.veuNota)}</p>`:""}${id&&LLICONS.some(l=>l.id==id)?`<a href="#${id}" data-close="1">${txt}</a>`:""}</div>`}
const fitxaOf=r=>typeof r[5]=="string"?r[5]:"";
/* El detall no repeteix el tipus: «arrel de perfet» sota «arrel» es mostra com «de perfet». */
const vpDet=(d,t)=>{d=(d||"").trim();const L=VPL[t];return norm(d).startsWith(norm(L))?d.slice(L.length).trim():d};
/* Popup únic per paraula de la graella: paraula en gran, peces (si té parts) i fitxes (la de la fila i la de cultura, si la
   paraula és una forma del Diccionari). */
function wordFitxes(r){const ids=[],fx=fitxaOf(r);if(fx)ids.push(fx);
 for(const m of findForms(r[0].replace(/[\[\]]/g,"")))if(!ids.includes("c-"+m.id))ids.push("c-"+m.id);
 return ids.filter(id=>id.startsWith("c-")?ENTRADES[id.slice(2)]:FITXES[id])}
const clickable=r=>!!(partsOf(r)||extraOf(r).veu||wordFitxes(r).length);
function openWord(i,j){const r=UNITS[i]&&UNITS[i].rows[j];if(!r)return;const P=partsOf(r),F=wordFitxes(r),V=veuHTML(r);if(!P&&!V&&!F.length)return;
 let h=`<div class="kind">${P?"Verb · peces":V?"Verb":"Paraula"}</div><h2 class="vword">${esc(r[0].replace(/[\[\]]/g,""))}</h2>`;
 if((P||V)&&r[1])h+=`<p class="van">${esc(r[1])}</p>`;h+=V;
 if(P){const T=P.map(p=>vpType(p[1]));
  const tips=[];if(T.some((t,k)=>t=="pre"&&T[k+1]=="aug"))tips.push("L'augment va entre el preverbi i el verb.");if(T.includes("red"))tips.push("Reduplicació: marca del perfet.");
  const pcs=P.map((p,k)=>{const d=vpDet(p[2],T[k]);return `<span class="vpw">${k?`<span class="vsep" aria-hidden="true">-</span>`:""}<span class="vpc vp-${T[k]}"><b>${esc(p[0])}</b><span class="t">${VPL[T[k]]}</span>${d?`<span class="d">${esc(d)}</span>`:""}${p[3]?`<span class="n">${esc(p[3])}</span>`:""}</span></span>`}).join("");
  h+=`<div class="vp" role="group" aria-label="${esc(P.map(p=>p[0]).join("-"))}">${pcs}</div>
  ${tips.length?`<ul class="vtips">${tips.map(t=>`<li>${t}</li>`).join("")}</ul>`:""}
  <div class="vleg">${Object.keys(VPL).map(t=>`<span><i class="vp-${t}"></i>${VPL[t]}</span>`).join("")}</div>`}
 F.forEach((id,k)=>{h+=`${P||V||k?`<hr class="vhr">`:""}<section class="wfx">${fitxaHTML(id,true)}</section>`});
 showModal((!P&&F.every(id=>id.startsWith("c-"))?"c":"g")+(P?" wpop":""),h,!!P,()=>openWord(i,j))}
const ptcBar=()=>`<div class="ptcbar"><button class="btn" data-act="ptc" aria-pressed="${!!st.noptc}">${st.noptc?"Mostra les partícules":"Amaga les partícules"}</button> ${infoBtn("ptc",1)}</div>`;
/* Funció d'una partícula a la graella: sempre «connector», i al darrere l'explicació que ja tingués (sense «Nexe»). */
function connLabel(f){let x=(f||"").replace(/ →$/,"").replace(/^(nexe|connector)\b[:.]?\s*/i,"").replace(/^\((.*)\)$/,"$1").trim();
 return "Connector: no forma part de l'oració"+(x?` — ${x.charAt(0).toLowerCase()+x.slice(1)}`:"")}
function rIndep(){return `<h2>Converteix-les en frases independents</h2>
<details class="task"><summary>Al paper</summary><div class="tb">${esc(CURT.indepTask)}</div></details>
${st.indep?`${hasPtc()?ptcBar():""}<div class="card fade${st.noptc?" noptc":""}">${UNITS.map((u,i)=>`<button class="unit" data-go="${i+7}" aria-label="Analitza la frase ${LAB[i]}"><span class="n">${LAB[i]}</span><span class="t"><span style="color:var(--mut);font-size:18px">${ptcHTML(i)}</span><br><span style="color:var(--red)">${esc(INDEP[i][0])}</span></span><span class="k">${esc(INDEP[i][1])}</span></button>`).join("")}</div>
<p class="hint">Les frases independents serveixen per entendre el text. A la graella analitzarem la forma original, i a la traducció final tornarem a lligar les frases.</p>`:`<div class="card">${UNITS.map((u,i)=>`<div class="unit" style="cursor:default"><span class="n">${LAB[i]}</span><span class="t">${esc(u.txt)}</span></div>`).join("")}</div><div class="btns"><button class="btn pri" data-act="indep">Mostra la solució</button></div>`}`}
function typeF(t){const L={"Ablatiu absolut":"g-ablabs","Participi concertat":CURT.lang=="Grec"?"g-partgr":"g-partconc","Subordinada de relatiu":"g-relatiu","Sub. de relatiu (consecutiva)":"g-relsubj","Sub. consecutiva":"g-consec","Genitiu absolut":"g-genabs","Completiva d'infinitiu":"g-infcomp","Sub. completiva":"g-completiva","Sub. condicional":"g-condic","Sub. concessiva":"g-concess","Completiva (ut + subj.)":"g-cumut","Sub. temporal (cum)":"g-cumut"};return L[t]||""}
const STAGES=["Casos","Funció i significat","Traducció"];
const UNIT_ITEMS=[["Casos possibles",1],["Cas que és aquí",2],["Funció",3],["Significat",4],["Trad. literal","t0"],["Trad. ajustada","t1"]];
/* Explicació de cada fila de la graella (ⓘ al costat de l'etiqueta): [què has de fer, per què / com]. */
function ROWINFO(){const G=CURT.lang=="Grec";return [
  ["Mira cada paraula sola, sense pensar en la frase, i apunta tots els casos que pot ser.",G?"Moltes paraules tenen la mateixa forma en casos diferents: <i>θύρας</i> pot ser genitiu singular o acusatiu plural. Per això, primer les mires soles.":"Moltes paraules tenen la mateixa forma en casos diferents: <i>rosae</i> pot ser genitiu singular, datiu singular o nominatiu plural. Per això, primer les mires soles."],
  ["Corregeix la fila anterior amb un altre color. Ara sí, mira la frase sencera i, de tots els casos possibles, tria el que té cada paraula aquí.","T'hi ajudaran el verb, les preposicions i la concordança: un adjectiu va en el mateix cas que el seu nom."],
  ["Escriu quina feina fa cada paraula o grup de paraules a l'oració.","Pista: el nominatiu sol ser el subjecte; l'acusatiu, el complement directe; el datiu, el complement indirecte."+(G?"":" L'ablatiu sol ser un complement circumstancial.")],
  ["Escriu què vol dir cada paraula en aquesta frase.","Una sola traducció per paraula: la més literal que funcioni en català i respecti la funció. Si no la saps, busca-la al vocabulari de la frase o al 📖 Lèxic i fes servir la primera que hi surt. Les altres opcions són a les observacions, amb «També: …»."],
  ["Tradueix paraula per paraula, en l'ordre original.","Fes servir les mateixes paraules de la fila «Significat». Quedarà estrany, i és normal. Recorda que sovint has d'afegir preposicions segons el cas: el genitiu, amb «de»; el datiu, amb «a» o «per a»"+(G?". Les partícules (μέν, δέ…) sempre es tradueixen.":"; l'ablatiu, amb «amb», «per» o «de». El llatí no té articles: afegeix-los tu.")],
  ["Ordena-la com en català: subjecte, verb i complements.","Pots adaptar la gramàtica (pronoms febles, relatius, participis, temps dels verbs), però mantén les mateixes paraules."+(G?" Aquí pots ometre μέν.":"")]]}
function rUnit(i){const u=UNITS[i],s=st.stage[i]||0;
 /* Partícules: M = marca de cada fila. Amagades, les columnes "p" desapareixen (les "pe" només perden la terminació).
    Visibles, cada partícula té la seva cel·la de funció; si partia un grup (funció ""), la resta del grup repeteix l'etiqueta. */
 const M0=marksFor(i,u.rows.map(r=>r[0])),anyP=M0.some(m=>m.includes("p"));
 const keep=u.rows.map((r,j)=>!(st.noptc&&isP(M0[j])));
 const R=u.rows.filter((r,j)=>keep[j]),M=M0.filter((m,j)=>keep[j]),IX=u.rows.map((r,j)=>j).filter(j=>keep[j]);
 const wcell=(r,j)=>{const w=ptcWord(r[0],M[j]);return clickable(r)?`<button class="vbt" data-w="${i}:${IX[j]}" aria-haspopup="dialog">${w}</button>`:w};
 const F=R.map((r,j)=>{if(isP(M[j]))return connLabel(r[3]);
  if(r[3]===""&&j&&isP(M[j-1])){let k=j-1;while(k>=0&&(isP(M[k])||R[k][3]===""))k--;return k>=0?R[k][3].replace(/ →$/,"")+" (continua)":""}
  return r[3]});
 const cell=(l,v,show,red)=>`<td data-l="${l}" class="${show?(red?"r fade":"fade"):"e"}">${show?esc(v):""}</td>`;
 const n=R.length;
 const ITEMS=UNIT_ITEMS;
 const done=s>=ITEMS.length;
 if(done&&!(st.grid&&st.grid.has(i)))return rTanca(i);
 const td=(v,on,cs,al,pc)=>`<td${cs>1?` colspan="${cs}"`:""}${al?` style="text-align:left"`:""} class="${on?"r":"e"}${on&&!done?" fade":""}${pc?" pc":""}">${on?esc(v):""}</td>`;
 const line=(it,idx)=>{const on=s>idx,k=it[1];if(typeof k=="string")return `<tr><th scope="row">${it[0]} ${infoBtn("row:"+idx,1)}</th>${td(u.tr[+k[1]],on,n,1)}</tr>`;
  let c="";for(let j=0;j<n;j++){let cs=1;if(k==3){while(j+cs<n&&F[j+cs]==="")cs++}c+=td(k==3?F[j].replace(/ →$/,""):R[j][k],on,cs,0,isP(M[j]));j+=cs-1}return `<tr><th scope="row">${it[0]} ${infoBtn("row:"+idx,1)}</th>${c}</tr>`};
 const head=`<tr><th scope="row">Paraules ${infoBtn("row:w",1)}</th>${R.map((r,j)=>`<td class="w${isP(M[j])?" pc":""}">${wcell(r,j)}</td>`).join("")}</tr>`;
 const body=ITEMS.filter((it,idx)=>idx<=s).map((it,idx)=>line(it,idx)).join("");
 const voc=UVOC[i].map(k=>VOCAB.find(v=>v[0].split(/[ ,]/)[0]==k)).filter(Boolean);
 return `<p class="hint" style="margin:14px 0 0"><a href="#" data-go="5" style="color:var(--mut)">Totes les frases</a></p><h2>Frase ${LAB[i]}</h2>
 <p class="la${st.noptc?" noptc":""}" style="margin:6px 0">${ptcHTML(i)}</p>
 ${voc.length?`<details class="card"><summary><h3 style="display:inline">Vocabulari de la frase</h3>${dicLink(CURT.lang)}</summary><dl class="voc" style="margin-top:10px">${voc.map(v=>`<dt>${esc(v[0])}${etBtns(vocEtims(v,CURT.lang))}</dt><dd>${esc(v[1])}</dd>`).join("")}</dl></details>`:""}
 ${anyP?ptcBar():""}<div class="scroll${st.noptc?" noptc":""}"><table class="gr">${head}${body}</table></div>
 ${done&&u.fixat?`<div class="card fixat fade"><h3>Fixa-t'hi</h3><p>${u.fixat}</p></div>`:""}
 ${s>=3?`<div class="card"><h3>Observacions</h3><ul class="notes">${(()=>{const used=new Set();return u.notes.map(n=>`<li>${autoLink(esc(n),{mode:"popup",once:true,used})}</li>`).join("")})()}</ul></div>`:""}
 ${done?"":`<div class="btns"><button class="btn pri" data-act="stage" data-i="${i}">Accepta</button></div>`}`}

/* Etiqueta del tipus de frase (Principal, Ablatiu absolut…). No surt a la graella perquè l'alumne ho ha de pensar: surt al tancament. */
function typeTag(u){return `${typeF(u.type[1])?`<button class="tag tagb ${u.type[0]}" style="vertical-align:middle" data-f="${typeF(u.type[1])}" aria-haspopup="dialog" title="Què és ${esc(/^(sub|completiva)/.test(u.type[1].toLowerCase())?"una "+u.type[1].toLowerCase().replace(/^sub\. /,"subordinada "):"un "+u.type[1].toLowerCase())}?">${u.type[1]}</button>`:`<span class="tag ${u.type[0]}" style="vertical-align:middle">${u.type[1]}</span>`}`}
/* Tancament de la frase: en acabar la graella, una pantalla amb la frase, la traducció i el «Fixa-t'hi». */
function rTanca(i){const u=UNITS[i],last=i==UNITS.length-1;
 return `<p class="hint" style="margin:14px 0 0"><a href="#" data-go="5" style="color:var(--mut)">Totes les frases</a></p><h2>Frase ${LAB[i]}</h2>
 <p class="la${st.noptc?" noptc":""}" style="margin:6px 0">${ptcHTML(i)}</p>
 <div class="card fade"><h3>Traducció</h3><p class="tanca-tr">${esc(u.tr[1])}</p></div>
 <div class="card fixat fade"><h3>Fixa-t'hi</h3><p class="ftipus">Tipus de frase: ${typeTag(u)}</p>${u.fixat?`<p>${u.fixat}</p>`:""}</div>
 <div class="btns"><button class="btn" data-act="grid" data-i="${i}">Torna a la graella</button><button class="btn pri" data-go="${i+8}">${last?"Següent: la traducció del text":"Següent frase: "+LAB[i+1]}</button></div>`}
/* «Fixa-t'hi»: el truc o la trampa de cada frase (camp units[].fixat). Al final del text, tots junts. */
function fixatsHTML(){const F=UNITS.map((u,i)=>[LAB[i],u.fixat,u.type[1]]).filter(f=>f[1]);
 return F.length?`<div class="card fixat fade"><h3>Fixa-t'hi: el que t'has d'endur d'aquest text</h3><ul class="notes">${F.map(([l,t,ty])=>`<li><b>${l}</b> (${esc(ty.toLowerCase())}). ${t}</li>`).join("")}</ul></div>`:""}
function rFull(){const s=st.fs||0,O=CURT.otr;
 const task=["Tradueix cada frase simple al català.","","Ara ajunta les frases simples de cada oració i tradueix l'oració sencera.","","Torna a muntar el text i escriu-ne la traducció completa.",""][s];
 const btn=["Mostra la solució","Següent: les oracions","Mostra la solució","Següent: el text sencer","Mostra la traducció",""][s];
 let body="";
 if(s<=1)body=`<div class="card">${UNITS.map((u,i)=>`<div class="unit tr2" style="cursor:default"><span class="n">${LAB[i]}</span><span class="t">${esc(u.txt)}</span>${s>=1?`<span class="k r fade">${esc(u.tr[1])}</span>`:""}</div>`).join("")}</div>`;
 else if(s<=3)body=`<div class="card">${TEXT.map((p,pi)=>`<div class="unit" style="cursor:default"><span class="n">${pi+1}</span><span class="t">${p.map(([w])=>esc(w)).join(" ")}</span>${s>=3?`<span class="k r fade" style="font-size:16px">${esc(O[pi])}</span>`:""}</div>`).join("")}</div>`;
 else body=`<div class="la"><p>${TEXT.map(p=>p.map(([w])=>esc(w)).join(" ")).join(" ")}</p></div>${s>=5?`<div class="card fade"><p style="font:20px/1.6 'EB Garamond',serif;margin:0;color:var(--red)">${lk(esc(FULLTR),true)}</p></div>${fixatsHTML()}`:""}`;
 return `<h2>${s<=1?"Tradueix les frases simples":s<=3?"Torna a muntar les oracions":"El text sencer"}</h2>
${task?`<details class="task"><summary>Al paper</summary><div class="tb">${task}</div></details>`:""}${body}
${btn?`<div class="btns"><button class="btn pri" data-act="fs">${btn}</button></div>`:""}`}

function rPreg(){const P=CURT.preguntes,sh=st.preg||(st.preg=new Set());
 return `<h2>Preguntes de l'examen</h2>${P.map((q,k)=>{const fi=q.frase?LAB.indexOf(q.frase):-1;
  return `<div class="card preg"><p class="pq">${esc(q.num)}. ${esc(q.tipus)}</p><div class="pe">${q.enunciat}</div>${q.original?`<details class="porig" data-po="${k}"${st.po&&st.po.has(k)?" open":""}><summary>${q.adaptat?`<span>${esc(q.adaptat)}</span>`:""}<span class="vo">Veure l'original</span></summary><div class="po">${q.original}</div></details>`:q.adaptat?`<p class="porig">${esc(q.adaptat)}</p>`:""}
  ${sh.has(k)?`<div class="psol r fade">${q.solucio}</div>${q.etims&&q.etims.length?`<p class="etq">Ètims: ${etBtns(q.etims.map(x=>ETID[x]).filter(Boolean),true)}</p>`:""}${fi>=0?`<p class="hint" style="margin:8px 0 0"><a href="#" data-go="${fi+7}">Mira la graella de la frase ${esc(q.frase)}</a></p>`:""}`:`<div class="btns" style="margin-bottom:0"><button class="btn pri" data-act="preg" data-i="${k}">Mostra la solució</button></div>`}</div>`}).join("")}`}

const nav=document.getElementById("steps"),panel=document.getElementById("panel");
const LANGS=["Llatí","Grec"],slug=l=>l=="Llatí"?"llati":"grec";
function setHead(brand,h1,sub){document.getElementById("brand").innerHTML=brand;document.getElementById("h1").textContent=h1;document.getElementById("sub").textContent=sub}
const meta=t=>[t.autor,t.prova].filter(Boolean).map(esc).join(" · ");
/* Etiqueta «Preguntes model PAU»; el title llista els tipus de pregunta: «Morfologia i sintaxi». */
const tipusP=t=>{const T=[...new Set(t.preguntes.map(q=>q.tipus).filter(Boolean))].map((x,i)=>i?x.toLocaleLowerCase("ca"):x);return T.length>1?T.slice(0,-1).join(", ")+" i "+T[T.length-1]:T.join("")};
const ambP=t=>t.preguntes&&t.preguntes.length?`<span class="ambp" title="${esc(tipusP(t))}">Preguntes model PAU</span>`:"";
/* Dificultat dels textos (camp opcional nivell: "inici" | "mitja" | "pau") i primer text recomanat de cada llengua (recomanat: true). */
const NIVT={inici:["Per començar",1],mitja:["Nivell mitjà",2],pau:["Nivell PAU",3]};
const nivT=t=>{const n=NIVT[t.nivell];return n?`<span class="niv" title="Dificultat: ${n[0].toLowerCase()}"><span class="nb" aria-hidden="true">${[1,2,3].map(k=>`<i${k<=n[1]?' class="on"':""}></i>`).join("")}</span>${n[0]}</span>`:""};
const recT=t=>t.recomanat?`<span class="rec">Primer text recomanat</span>`:"";
const tags=t=>{const x=nivT(t)+recT(t)+ambP(t);return x?`<span class="ttags">${x}</span>`:""};
const recText=l=>TEXTS.find(t=>t.lang==l&&t.recomanat)||TEXTS.find(t=>t.lang==l&&t.nivell=="inici")||TEXTS.find(t=>t.lang==l);
/* Text següent: de la mateixa llengua, de dificultat igual o una mica més alta (si no n'hi ha, el més proper). */
function nextText(T){const L=["inici","mitja","pau"],ci=L.indexOf(T.nivell),O=TEXTS.filter(t=>t.lang==T.lang),pos=O.indexOf(T);
 const C=O.filter(t=>t!==T).map(t=>{const d=ci<0||L.indexOf(t.nivell)<0?0:L.indexOf(t.nivell)-ci;return {t,d:d>=0?d:10-d,o:(O.indexOf(t)-pos+O.length)%O.length}});
 C.sort((a,b)=>a.d-b.d||a.o-b.o);return C.length?C[0].t:null}
const nextLink=(lbl,href,txt)=>`<p class="next">${lbl}: <a href="${href}">${esc(txt)}</a></p>`;
const HOMEA=`<a href="#" data-home="1" style="color:inherit">Inici</a>`;
const LLENG={"Llatí":"Gramàtica llatina","Grec":"Gramàtica grega"};
/* Apartats de la gramàtica, en ordre (els mateixos per a les dues llengües). Una lliçó hi va amb el camp «apartat».
   intro (opcional): paràgraf que surt a dalt de la primera lliçó de l'apartat; {llengua} es canvia per «llatí» o «grec». */
const APARTATS=[
 {id:"intro",nom:"Introducció",intro:"Per a qui no ha fet mai {llengua}: els senyals bàsics per començar a llegir un text, sense memoritzar declinacions senceres."},
 {id:"morfologia",nom:"Morfologia"},
 {id:"lexic",nom:"Lèxic"},
 {id:"formes",nom:"Formes nominals del verb"},
 {id:"casos",nom:"Sintaxi dels casos"},
 {id:"oracio",nom:"Sintaxi de l'oració"},
 {id:"pau",nom:"Les construccions de la PAU",intro:"Aquestes són les construccions que més surten a les preguntes de gramàtica de la PAU i les que més costen de traduir. No és una llista completa de la sintaxi (per això hi ha els altres apartats): és el que convé dominar abans de l'examen."}];
const APX=id=>APARTATS.findIndex(a=>a.id==id);
/* Lliçons d'una llengua en l'ordre del menú: apartat i, dins de l'apartat, «ordre». */
const llicsDe=l=>LLICONS.filter(x=>x.llengua==l&&APX(x.apartat)>=0).sort((a,b)=>APX(a.apartat)-APX(b.apartat)||a.ordre-b.ordre);
const MOPEN=new Set(),SOPEN=new Set();
function genMenu(cur){CURT=null;nav.hidden=false;nav.classList.add("gen");nav.classList.remove("open");document.getElementById("layout").classList.add("side");
 const it=(h,t)=>`<a href="#${h}"${h==""?' data-home="1"':""} class="${h==cur?"cur ":""}seen"${h==cur?' aria-current="page"':""}>${esc(t)}</a>`;
 const C=LLICONS.find(x=>x.id==cur);
 const grp=(key,cls,label,inner,has)=>`<details class="${cls}" data-mk="${key}"${has||MOPEN.has(key)?" open":""}><summary>${esc(label)}</summary>${inner}</details>`;
 /* Gramàtica de cada llengua: un grup per apartat. Les pàgines fixes (APFIX: Taules, Ètims, Expressions) van primer.
    Un apartat sense lliçons ni pàgines fixes no surt. */
 const lang=l=>{const L=llicsDe(l);let on=false;
  const ap=APARTATS.map(a=>{const A=L.filter(x=>x.apartat==a.id),X=APFIX(l,a.id);if(!A.length&&!X.length)return "";
   const has=(C&&C.llengua==l&&C.apartat==a.id)||X.some(([h])=>h==cur);if(has)on=true;
   return grp(l+"-"+a.id,"mn",a.nom,X.map(([h,t])=>it(h,t)).join("")+A.map(x=>it(x.id,x.titol)).join(""),has)}).join("");
  return ap?grp(l,"mg",LLENG[l],ap,on):""};
 const sb=LLICONS.find(x=>x.id=="sobre");
 /* Dins de Cultura, «Història» és un subgrup: les guies (historia/*.js) i la categoria del Diccionari. */
 const hist=grp("Cultura-historia","mn","Història",HISTORIES.map(h=>it("historia-"+h.id,h.titol)).join("")+it("cultura-cat-historia","Personatges i fets (A–Z)"),cur.startsWith("historia")||cur=="cultura-cat-historia");
 nav.innerHTML=`<button class="menubtn" aria-expanded="false" data-menu="1">Menú</button><div class="genlist">`+it("","Inici")+it("textos","Textos")+it("metode","El mètode")+
  LANGS.map(lang).join("")+
  grp("Cultura","mg","Cultura",it("cultura","Totes les entrades (A–Z)")+it("cultura-mapa","Mapa dels textos")+CATEGORIES.map(c=>c.id=="historia"?hist:it("cultura-cat-"+c.id,c.nom)).join(""),cur.startsWith("cultura")||cur.startsWith("historia"))+
  it("sobre",sb?sb.titol:"Qui som i per què")+`</div>`}
function home(){genMenu("");
 setHead("Llatí i grec","Traduint textos clàssics","Traduir textos de llatí i grec de la PAU, pas a pas.");
 const group=l=>{const L=TEXTS.filter(t=>t.lang==l);if(!L.length)return"";const R=L.slice(-4).reverse();
  return `<section class="lang"><div class="lh"><h2>${l}</h2><a class="more" href="#textos-${slug(l)}">Tots els textos de ${l.toLowerCase()} (${L.length})</a></div><div class="cards">${R.map(t=>`<a class="tcard" href="#${t.id}"><span class="tt">${esc(t.title)}</span><span class="ts">${meta(t)}</span>${tags(t)}</a>`).join("")}</div></section>`};
 const first=l=>llicsDe(l).find(x=>x.apartat=="intro"),fl=first("Llatí"),fg=first("Grec");
 /* «Per on començo?»: tres targetes desplegables (<details>). Tancades: només el títol; obertes: una línia, enllaços amb mitja línia
    que diu per a què serveixen, i els botons. Una pàgina que no existeix no surt; un enllaç sense cap pàgina, tampoc. */
 const lk=L=>{L=L.filter(([h])=>h!=null);return L.length?L.map(([h,t])=>`<a href="#${h}">${esc(t)}</a>`).join(" · "):""};
 const li=(L,d,pre)=>{const x=lk(L);return x?`<li><span class="sl">${pre?`<b>${esc(pre)}</b>: `:""}${x}</span><span class="sd">${d}</span></li>`:""};
 const lic=id=>LLICONS.some(x=>x.id==id)?id:null,pau1=l=>{const x=llicsDe(l).find(y=>y.apartat=="pau");return x?x.id:null};
 const LG=f=>LANGS.map(l=>[f(l),l.toLowerCase()]);
 const rt=LANGS.map(recText);
 const card=(k,t,p,L,b)=>`<details class="scard" data-sk="${k}"${SOPEN.has(k)?" open":""}><summary><span class="sh">${t}</span></summary><p class="sp">${p}</p><ul class="sll">${L.join("")}</ul><div class="sbtn">${b}</div></details>`;
 panel.innerHTML=`<section class="start" aria-labelledby="sth"><h2 id="sth">Per on començo?</h2><div class="scards">
  ${card("pau","Preparo la PAU","Aprèn el mètode en cinc minuts i posa'l en pràctica amb un examen real.",[
   li(LG(l=>PAU[l]?"pau-"+slug(l):null),"el resum de les orientacions oficials.","Què entra a la PAU"),
   li([["metode","El mètode"]],"com traduir pas a pas, en cinc minuts."),
   li([["textos","Textos d'exàmens reals"]],"amb les preguntes model PAU resoltes."),
   li(LG(pau1),"el que més surt a les preguntes de gramàtica.","Les construccions de la PAU"),
   li(LG(l=>hasTau(l)?"taules-"+slug(l):null),"declinacions, pronoms i verbs.","Taules de consulta"),
   li([...LANGS.map(l=>[hasEt(l)?"etims-"+slug(l):null,"Ètims "+ADJ[l][1]]),...LANGS.map(l=>[hasExp(l)?"expressions-"+slug(l):null,"Expressions "+ADJ[l][2]])],"els ètims i les expressions de la llista oficial de la PAU, i els ètims grecs.","Lèxic"),
   li([["cultura-cat-autors-i-obres","Autors i obres"],["cultura-cat-llocs","Llocs i patrimoni"],...HISTORIES.filter(h=>h.id=="roma"||h.id=="grecia").map(h=>["historia-"+h.id,h.titol])],"la cultura que entra a la PAU.","Cultura per a la PAU")
  ],`<a class="btn pri" href="#metode">Comença</a>`)}
  ${card("zero","No he fet mai llatí ni grec","Comença per la Introducció de la gramàtica i tradueix el teu primer text.",[
   li(LG(l=>{const x=llicsDe(l).find(y=>y.apartat=="intro");return x?x.id:null}),"els senyals bàsics per començar a llegir, sense memoritzar declinacions.","Introducció"),
   li([[lic("grec-alfabet"),"L'alfabet grec"]],"per llegir el grec des de zero."),
   li(LG(l=>lic(slug(l)+"-diccionari")),"com es busca una paraula.","El diccionari"),
   li([["metode","El mètode"]],"com traduir pas a pas."),
   li(rt.map(t=>[t?t.id:null,t?t.title:""]),"un primer text per posar-ho en pràctica.","Primer text")
  ],(fl?`<a class="btn" href="#${fl.id}">Llatí</a>`:"")+(fg?`<a class="btn" href="#${fg.id}">Grec</a>`:""))}
  ${card("hist","M'interessa la història","Una guia per situar Roma i Grècia, i els personatges que surten als textos.",[
   li(HISTORIES.map(h=>["historia-"+h.id,h.titol.replace(/^Història de /,"")]),"una línia del temps per èpoques.","Guia d'història"),
   li([["cultura-cat-historia","Personatges i fets"]],"les entrades d'història del Diccionari, de la A a la Z."),
   li([["cultura-cat-mitologia","Mitologia"]],"els mites que surten als textos, separats de la història."),
   li([["cultura-mapa","Mapa dels textos"]],"on passa cada text."),
   li([["cultura","Diccionari de cultura"]],"totes les entrades.")
  ],`<a class="btn" href="#${HISTORIES.some(h=>h.id=="roma")?"historia-roma":"cultura"}">Obre la guia</a>`)}
 </div></section>${LANGS.map(group).join("")}`}
function metode(){genMenu("metode");const L=LLICONS.find(x=>x.id=="metode");setHead(HOMEA,L?L.titol:"El mètode","");
 const R=LANGS.map(recText).filter(Boolean);
 panel.innerHTML=(L?`<div class="llico">${L.html}</div>`:`<p>Properament.</p>`)+(R.length?`<p class="next">Tradueix el teu primer text: ${R.map(t=>`<a href="#${t.id}">${esc(t.title)}</a> <span class="ts">(${t.lang.toLowerCase()})</span>`).join(" · ")}</p>`:"")}
function sobre(){genMenu("sobre");const L=LLICONS.find(x=>x.id=="sobre");setHead(HOMEA,L?L.titol:"Qui som i per què","");
 panel.innerHTML=L?`<div class="llico">${L.html}</div>`:`<p>Properament.</p>`}
/* Al final de cada lliçó: la següent (en l'ordre del menú) i, si és l'última de l'apartat, el text recomanat de la llengua.
   A dalt de la primera lliçó d'un apartat, la seva intro (si en té). */
/* Explicacions llargues de les lliçons: un <div class="mes"> s'amaga i la seva ⓘ va al títol (h3) anterior. */
function mesInfo(){panel.querySelectorAll(".llico .mes").forEach((d,k)=>{let p=d.previousElementSibling;while(p&&p.tagName!="H3")p=p.previousElementSibling;
 p=p||d.previousElementSibling;if(!p)return;d.classList.add("tinfo");d.dataset.tio="m"+k;d.hidden=true;p.insertAdjacentHTML("beforeend",tiBtn("m"+k,d.dataset.t||"Més explicació"))})}
/* Pràctica al final d'una lliçó (camp «practica»): l'alumne escriu sota quina paraula buscaria la forma al diccionari.
   Es compara la primera paraula de la resposta, sense majúscules, accents ni esperits (en llatí, u = v i i = j). */
const DICL={"Llatí":"llati-diccionari","Grec":"grec-diccionari"};
const dicLink=l=>{const id=DICL[l];return id&&LLICONS.some(x=>x.id==id)?`<a class="info dic" href="#${id}" data-close="1" aria-label="Com es busca al diccionari" title="Com es busca al diccionari"><span aria-hidden="true">i</span></a>`:""};
function pracHTML(L){const P=L.practica;if(!P||!P.length)return "";const gr=L.llengua=="Grec";
 return `<section class="prac" data-id="${L.id}"><h3>Practica: on ho buscaries? ${tiBtn("pi","Com funciona")}</h3>
 <div class="tinfo" data-tio="pi" hidden><p>Són formes dels textos de la web. Escriu la paraula que buscaries al diccionari (només la primera forma de l'enunciat, com <i>${gr?"λύω":"capio"}</i>) i prem «Comprova». No cal escriure ${gr?"accents ni esperits":"accents"}, i les majúscules no compten.</p><p>Si la cliques, la ⓘ de la solució t'explica el raonament: quina terminació hem tret i per què.</p></div>
 <ol class="pl">${P.map((p,k)=>{const T=TEXTS.find(t=>t.id==p.text);return `<li class="pi" data-k="${k}"><p class="pf"><span class="pw" ${gr?'lang="grc"':""}>${esc(p.forma)}</span>${T?` <a class="ts" href="#${T.id}">${esc(T.title)}</a>`:""}</p>
 <div class="prow"><input type="text" placeholder="Paraula del diccionari" aria-label="On buscaries ${esc(p.forma)}?" autocomplete="off" autocapitalize="off" spellcheck="false" ${gr?'lang="grc"':""}><button class="btn" data-pc="1">Comprova</button></div><div class="pres" aria-live="polite" hidden></div></li>`}).join("")}</ol></section>`}
function checkPrac(li){const sec=li.closest(".prac"),L=LLICONS.find(x=>x.id==sec.dataset.id),k=+li.dataset.k,p=L.practica[k],inp=li.querySelector("input"),v=inp.value.trim();
 if(!v){inp.focus();return}
 const n=s=>{let x=norm(s).replace(/[^\p{L}]/gu,"");return L.llengua=="Llatí"?x.replace(/v/g,"u").replace(/j/g,"i"):x};
 const ok=[].concat(p.lema).some(l=>n(l)==n(v.split(/[\s,;]+/)[0])),r=li.querySelector(".pres");
 li.classList.remove("ok","ko");li.classList.add(ok?"ok":"ko");
 r.innerHTML=`<p><span class="pv">${ok?"✓ Correcte.":"✗ No és aquesta."}</span> Al diccionari: <span class="pen" ${L.llengua=="Grec"?'lang="grc"':""}>${p.enunciat}</span>${tiBtn("p"+k,"Per què")}</p><div class="tinfo" data-tio="p${k}" hidden>${p.per}</div>`;r.hidden=false}
function llico(L){genMenu(L.id);const A=APARTATS[APX(L.apartat)]||{nom:""};setHead(HOMEA,L.titol,`${LLENG[L.llengua]} · ${A.nom}`);
 const O=llicsDe(L.llengua),i=O.indexOf(L),N=i<0?null:O[i+1],R=recText(L.llengua),first=i>=0&&(!i||O[i-1].apartat!=L.apartat);
 panel.innerHTML=(first&&A.intro?`<p class="apint">${esc(A.intro.replace("{llengua}",L.llengua.toLowerCase()))}</p>`:"")+`<div class="llico">${L.html}</div>`+pracHTML(L)+((!N||N.apartat!=L.apartat)&&R?nextLink("Ara posa-ho en pràctica","#"+R.id,R.title):"")+(N?nextLink("Següent","#"+N.id,N.titol):"");mesInfo()}
/* ---- Diccionari de cultura: pàgines ---- */
const CATID=nom=>(CATEGORIES.find(c=>c.nom==nom)||{}).id;
const ENTS=()=>Object.values(ENTRADES).sort((a,b)=>a.titol.localeCompare(b.titol,"ca"));
const lletra=t=>norm(t.replace(/^(el|la|els|les|l')\s*/i,"")).charAt(0).toUpperCase();
const ccard=e=>{const im=e.imatges[0];return `<a class="ccard" href="#cultura-${e.id}">${im?`<img src="img/cultura/${esc(im.fitxer)}" alt="" loading="lazy">`:""}<span><span class="tt">${esc(e.titol)}</span><span class="ts">${esc(e.resum)}</span></span></a>`};
let APAREIX=null;
function apareix(id){if(!APAREIX){APAREIX={};for(const T of TEXTS){const ids=new Set();
  const str=[T.title,T.context,T.source,T.fulltr,...(T.otr||[]),T.text.map(p=>p.map(w=>w[0]).join(" ")).join(" "),...T.units.map(u=>u.rows.map(r=>r[0]).join(" "))].join(" \n ");
  for(const m of findForms(str))ids.add(m.id);
  for(const m of JSON.stringify(T).matchAll(/"c-([a-z0-9-]+)"/g))ids.add(m[1]);
  for(const k of ids)(APAREIX[k]=APAREIX[k]||[]).push(T)}}
 return APAREIX[id]||[]}
let CX={cat:"",q:""};
function cultIndex(){genMenu("cultura");setHead(HOMEA,"Diccionari de cultura",`${Object.keys(ENTRADES).length} entrades · totes, de la A a la Z`);
 panel.innerHTML=`<div class="ixbar"><input type="search" id="cxq" placeholder="Cerca un nom, un lloc, una obra…" value="${esc(CX.q)}" aria-label="Cerca"><select id="cxc" aria-label="Categoria"><option value="">Totes les categories</option>${CATEGORIES.map(c=>`<option value="${esc(c.nom)}"${CX.cat==c.nom?" selected":""}>${esc(c.nom)}</option>`).join("")}</select></div><div id="cxl"></div>`;
 drawCx();document.getElementById("cxq").addEventListener("input",e=>{CX.q=e.target.value;drawCx()});document.getElementById("cxc").addEventListener("change",e=>{CX.cat=e.target.value;drawCx()})}
function drawCx(){const q=norm(CX.q.trim());
 const L=ENTS().filter(e=>(!CX.cat||e.categoria==CX.cat)&&(!q||norm([e.titol,e.resum,e.categoria,...e.formes].join(" ")).includes(q)));
 const G={};for(const e of L)(G[lletra(e.titol)]=G[lletra(e.titol)]||[]).push(e);
 document.getElementById("cxl").innerHTML=L.length?Object.keys(G).sort((a,b)=>a.localeCompare(b,"ca")).map(k=>`<h2 class="az">${k}</h2><ul class="azl">${G[k].map(e=>`<li><a href="#cultura-${e.id}">${esc(e.titol)}</a>${e.categoria?`<span class="ambp">${esc(e.categoria)}</span>`:""}<span class="ts">${esc(e.resum)}</span></li>`).join("")}</ul>`).join(""):`<p class="hint">Cap entrada no coincideix amb la cerca.</p>`}
function cultCat(c){genMenu("cultura-cat-"+c.id);setHead(HOMEA,c.nom,"Diccionari de cultura");const L=ENTS().filter(e=>e.categoria==c.nom);
 panel.innerHTML=`${c.intro?`<p class="lead">${c.intro}</p>`:""}${L.length?`<div class="ccards">${L.map(ccard).join("")}</div>`:`<p class="hint">Encara no hi ha entrades en aquesta categoria.</p>`}<p class="hint"><a href="#cultura" class="tl">Totes les entrades (A–Z)</a></p>`}
function entrada(e){const ci=CATID(e.categoria);genMenu(ci?"cultura-cat-"+ci:"cultura");setHead(HOMEA,e.titol,e.categoria?`Diccionari de cultura · ${e.categoria}`:"Diccionari de cultura");
 const A=apareix(e.id),Rl=e.relacionades.map(k=>ENTRADES[k]).filter(Boolean);
 panel.innerHTML=`${e.imatges.length?`<div class="cfigs">${e.imatges.map(im=>`<figure class="cimg"><img src="img/cultura/${esc(im.fitxer)}" alt="${esc((im.peu||e.titol).replace(/<[^>]+>/g,""))}"><figcaption>${im.peu||""}</figcaption></figure>`).join("")}</div>`:""}
 ${e.lloc?`<div class="cmap" id="cmap" role="region" aria-label="Mapa: ${esc(e.titol)}"></div><p class="hint cmapl"><a href="#cultura-mapa" class="tl">Mapa dels textos</a></p>`:""}
 <div class="llico">${autoLink(e.html,{mode:"nav",once:true,skip:e.id})}</div>
 ${A.length?`<h3 class="csec">Apareix a</h3><ul class="notes">${A.map(T=>`<li><a href="#${T.id}" class="tl">${esc(T.title)}</a> <span class="ts">${esc(meta(T))} · ${T.lang}</span></li>`).join("")}</ul>`:""}
 ${Rl.length?`<h3 class="csec">Entrades relacionades</h3><div class="ccards">${Rl.map(ccard).join("")}</div>`:""}
 ${hEpoques(e.id).map(([H,p])=>`<p class="hsit"><a href="#historia-${H.id}-${p.id}" class="tl">Situa-ho a la ${esc(H.titol)}: ${esc(p.titol)}</a></p>`).join("")}
 <p class="hint" style="margin-top:22px">${ci?`<a href="#cultura-cat-${ci}" class="tl">${esc(e.categoria)}</a> · `:""}<a href="#cultura" class="tl">Totes les entrades (A–Z)</a></p>`;
 if(e.lloc){const el=document.getElementById("cmap");leaflet().then(L=>{if(!el.isConnected)return;
  const m=mkMap(el).setView([e.lloc.lat,e.lloc.lng],e.lloc.zoom||7);L.marker([e.lloc.lat,e.lloc.lng],{icon:pin(),keyboard:false,title:e.titol}).addTo(m)}).catch(()=>{el.remove();document.querySelector(".cmapl")?.remove()})}}
/* ---- Mapes de localització (camp «lloc» de les entrades) ----
   Leaflet es carrega des del CDN només quan una pàgina té mapa. Fons: DARE; si les tessel·les fallen, OpenStreetMap.
   Al mòbil, un dit desplaça la pàgina i dos dits mouen i amplien el mapa. */
const LEAFLET={js:["https://unpkg.com/leaflet@1.9.4/dist/leaflet.js","sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="],
 css:["https://unpkg.com/leaflet@1.9.4/dist/leaflet.css","sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="]};
let LP=null;
function leaflet(){if(window.L)return Promise.resolve(window.L);if(LP)return LP;
 const css=new Promise(ok=>{const c=document.createElement("link");c.rel="stylesheet";[c.href,c.integrity]=LEAFLET.css;c.crossOrigin="";c.onload=c.onerror=ok;document.head.append(c)});
 const js=new Promise((ok,ko)=>{const x=document.createElement("script");[x.src,x.integrity]=LEAFLET.js;x.crossOrigin="";x.onload=()=>ok(window.L);x.onerror=()=>{LP=null;ko()};document.head.append(x)});
 return LP=Promise.all([js,css]).then(([L])=>L)}
const FONS={dare:["https://dh.gu.se/tiles/imperium/{z}/{x}/{y}.png",{minNativeZoom:4,maxNativeZoom:11,maxZoom:11,attribution:'Mapa: <a href="https://imperium.ahlfeldt.se">Digital Atlas of the Roman Empire (DARE)</a>, CC BY 4.0'}],
 osm:["https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:11,attribution:'Mapa: © <a href="https://www.openstreetmap.org/copyright">col·laboradors d\'OpenStreetMap</a>'}]};
/* El DARE no té tessel·les fora de l'Imperi (l'Atlàntic dona 404): només es canvia a OSM si, quan la primera vista
   ha acabat de carregar, no ha arribat cap tessel·la, o si el servidor no respon en 8 segons. El 404 deixa veure el fons (color del mar). */
function fons(m){const l=L.tileLayer(...FONS.dare);let ok=0;l.on("tileload",()=>ok++);
 const osm=()=>{if(!ok&&m.hasLayer(l)){m.removeLayer(l);m.getContainer().classList.add("osm");L.tileLayer(...FONS.osm).addTo(m)}};
 l.once("load",osm);setTimeout(osm,8000);l.addTo(m)}
const pin=()=>L.divIcon({className:"pin",html:"<span></span>",iconSize:[26,26],iconAnchor:[13,26],popupAnchor:[0,-24]});
function mkMap(el){const touch=L.Browser.mobile||matchMedia("(pointer:coarse)").matches;
 const m=L.map(el,{minZoom:3.5,zoomSnap:.25,zoomDelta:.5,maxZoom:11,scrollWheelZoom:false,dragging:!touch,tap:false});fons(m);
 if(touch){const h=document.createElement("div");h.className="maphint";h.textContent="Fes servir dos dits per moure el mapa";el.append(h);let t;
  el.addEventListener("touchmove",e=>{if(e.touches.length==1){h.classList.add("on");clearTimeout(t);t=setTimeout(()=>h.classList.remove("on"),1300)}else h.classList.remove("on")},{passive:true})}
 else{m.on("click",()=>m.scrollWheelZoom.enable());m.on("mouseout",()=>m.scrollWheelZoom.disable())}
 return m}
function cultMapa(){genMenu("cultura-mapa");setHead(HOMEA,"Mapa dels textos","Diccionari de cultura");const L0=ENTS().filter(e=>e.lloc);
 panel.innerHTML=`<p class="lead">Els llocs del Diccionari que surten als textos. Clica una xinxeta per veure'n el resum i anar a l'entrada.</p>
 <div class="cmap big" id="cmap" role="region" aria-label="Mapa dels textos"></div>
 <ul class="notes maplist">${L0.map(e=>`<li><a href="#cultura-${e.id}" class="tl">${esc(e.titol)}</a> <span class="ts">${esc(e.resum)}</span></li>`).join("")}</ul>`;
 const el=document.getElementById("cmap");
 leaflet().then(L=>{if(!el.isConnected)return;const m=mkMap(el);
  const M=L0.map(e=>L.marker([e.lloc.lat,e.lloc.lng],{icon:pin(),title:e.titol}).bindPopup(`<b class="pt">${esc(e.titol)}</b><span class="ps">${esc(e.resum)}</span><a href="#cultura-${e.id}" class="tl">Llegeix l'entrada</a>`).addTo(m));
  M.length?m.fitBounds(L.featureGroup(M).getBounds(),{padding:[24,24],maxZoom:6}):m.setView([40,15],4)}).catch(()=>{el.outerHTML=`<p class="hint">No s'ha pogut carregar el mapa.</p>`})}
/* ---- Guies d'història (historia/*.js): línia del temps vertical, una època per bloc ----
   Cada època té ancoratge propi: #historia-<id>-<època>. */
const hEpoques=id=>{const r=[];for(const H of HISTORIES)for(const p of H.epoques)if((p.entrades||[]).includes(id))r.push([H,p]);return r};
function historia(H,id){genMenu("historia-"+H.id);setHead(HOMEA,H.titol,"Cultura · Guia d'història");
 panel.innerHTML=`<p class="lead">${H.intro}</p><ol class="hline">${H.epoques.map(p=>{
  const E=(p.entrades||[]).map(k=>ENTRADES[k]).filter(Boolean),T=(p.textos||[]).map(k=>TEXTS.find(t=>t.id==k)).filter(Boolean);
  return `<li class="hep" id="historia-${H.id}-${p.id}"><h2>${esc(p.titol)}</h2><p class="hdt">${esc(p.dates)}</p><div class="llico">${autoLink(p.html,{mode:"nav",once:true})}</div>
  ${p.mapa?`<figure class="cimg hmap"><a href="img/historia/${esc(p.mapa.fitxer)}" target="_blank" rel="noopener"><img src="img/historia/${esc(p.mapa.fitxer)}" alt="${esc("Mapa: "+p.titol)}" loading="lazy"></a><figcaption>${p.mapa.peu||""}</figcaption></figure>`:""}
  ${E.length||T.length?`<div class="hal"><p class="hk">Als textos</p>${E.length?`<div class="htags">${E.map(e=>`<a class="htag" href="#cultura-${e.id}">${esc(e.titol)}</a>`).join("")}</div>`:""}${T.length?`<ul class="htx">${T.map(t=>`<li><a href="#${t.id}" class="tl">${esc(t.title)}</a> <span class="ts">${esc(meta(t))} · ${t.lang}</span></li>`).join("")}</ul>`:""}</div>`:""}</li>`}).join("")}</ol>`;
 const el=id!="historia-"+H.id&&document.getElementById(id);if(el)try{el.scrollIntoView()}catch(e){}}
let IX={lang:"",q:""};
function index(l){genMenu("textos");IX.lang=l||"";
 setHead(HOMEA,"Índex de textos",`${TEXTS.length} textos de llatí i grec`);
 panel.innerHTML=`<div class="ixbar"><input type="search" id="ixq" placeholder="Cerca per títol, autor o prova…" value="${esc(IX.q)}" aria-label="Cerca"><div class="seg">${[["","Tots"],...LANGS.map(x=>[x,x])].map(([v,t])=>`<button data-ix="${v}" class="${IX.lang==v?"on":""}">${t}</button>`).join("")}</div></div><div id="ixl"></div>`;
 drawIx();document.getElementById("ixq").addEventListener("input",e=>{IX.q=e.target.value;drawIx()})}
function drawIx(){const q=IX.q.trim().toLowerCase();
 const L=TEXTS.filter(t=>(!IX.lang||t.lang==IX.lang)&&(!q||[t.title,t.autor,t.prova,t.source].join(" ").toLowerCase().includes(q)));
 document.getElementById("ixl").innerHTML=L.length?`<table class="ix stack"><thead><tr><th>Text</th><th>Autor</th><th>Prova</th><th>Llengua</th></tr></thead><tbody>${L.map(t=>`<tr><td><a href="#${t.id}">${esc(t.title)}</a>${tags(t)}</td><td>${esc(t.autor||"")}</td><td>${esc(t.prova||"")}</td><td>${t.lang}</td></tr>`).join("")}</tbody></table>`:`<p class="hint">Cap text no coincideix amb la cerca.</p>`}
function route(){endTour();const id=(location.hash||"").slice(1),T=TEXTS.find(t=>t.id==id);
 if(id=="textos"||id.startsWith("textos-")){const l=LANGS.find(x=>"textos-"+slug(x)==id);index(l);return}
 if(id=="metode"){metode();return}
 if(id=="sobre"){sobre();return}
 if(id.startsWith("taules-")){const l=LANGS.find(x=>"taules-"+slug(x)==id);if(l&&hasTau(l)){taulesPage(l);return}}
 if(id.startsWith("etims-")){const l=LANGS.find(x=>"etims-"+slug(x)==id);if(hasEt(l)){etimsPage(l);return}}
 if(id.startsWith("pau-")){const l=LANGS.find(x=>"pau-"+slug(x)==id);if(l&&PAU[l]){pauPage(l);return}}
 if(id.startsWith("expressions-")){const l=LANGS.find(x=>"expressions-"+slug(x)==id);if(hasExp(l)){exprPage(l);return}}
 if(id=="cultura"){cultIndex();return}
 if(id=="cultura-mapa"){cultMapa();return}
 if(id.startsWith("cultura-cat-")){const c=CATEGORIES.find(x=>"cultura-cat-"+x.id==id);if(c){cultCat(c);return}}
 if(id.startsWith("cultura-")&&ENTRADES[id.slice(8)]){entrada(ENTRADES[id.slice(8)]);return}
 if(id.startsWith("historia-")){const H=HISTORIES.find(h=>id=="historia-"+h.id||id.startsWith("historia-"+h.id+"-"));if(H){historia(H,id);return}}
 const Ll=LLICONS.find(x=>x.id==id);if(Ll){llico(Ll);return}
 if(!T){home();return}
 if(CURT!==T){load(T);document.getElementById("h1").textContent=T.title;document.getElementById("sub").textContent="";
  document.getElementById("brand").innerHTML=`<a href="#" data-home="1" style="color:inherit">Inici</a><span class="hdt"><button class="howhd" data-tour="1">Com funciona?</button>${hasLex()?LEXBTN("lexhd"):""}${hasTauT()?TAUBTN("lexhd"):""}</span>`;nav.hidden=false;nav.classList.remove("gen","open");
  if(!tourSeen())setTimeout(()=>{if(CURT===T)startTour()},400)}
 render()}
window.addEventListener("hashchange",route);
/* Targetes de la portada: recorda quines són obertes mentre no es recarrega la pàgina */
panel.addEventListener("toggle",e=>{const d=e.target;if(d.matches&&d.matches("details.scard"))d.open?SOPEN.add(d.dataset.sk):SOPEN.delete(d.dataset.sk)},true);
/* ---- Visita guiada: la primera vegada que s'obre un text (es desa al localStorage) i des de «Com funciona?» ----
   Es mostra sobre la graella de la primera frase que té paraules clicables; en acabar, torna al pas on era l'alumne. */
const TOURK="ttc-visita-vista";let TOURMEM=false,TOUR=null;
const tourSeen=()=>{try{return localStorage.getItem(TOURK)=="1"||TOURMEM}catch(e){return TOURMEM}};
const tourMark=()=>{TOURMEM=true;try{localStorage.setItem(TOURK,"1")}catch(e){}};
function startTour(){if(!CURT||TOUR)return;tourMark();closeModal();nav.classList.remove("open");
 const back={step:st.step,seen:new Set(st.seen)};
 for(let i=0;i<UNITS.length;i++){st.step=7+i;render();if(panel.querySelector(".vbt"))break}
 if(!panel.querySelector(".vbt")){st.step=7;render()}
 const acc=()=>panel.querySelector('[data-act="stage"]');
 const S=[[()=>nav,"Els passos","Aquí tens els passos del text. Es fan en ordre, d'un en un: primer ho fas al paper i després mires la solució."],
  [()=>panel.querySelector(".vbt"),"Les paraules subratllades","Les paraules subratllades amb punts es poden clicar. Clica-la: veuràs com és la paraula i per què es tradueix així."],
  [()=>panel.querySelector("table.gr button.info")||panel.querySelector("button.info"),"La icona ⓘ","Aquí tens l'explicació de què has de fer en cada pas."],
  [()=>acc()||panel.querySelector('.btns [data-go]:last-child'),acc()?"Accepta":"Següent",acc()?"Quan hagis fet la fila al paper, prem «Accepta»: veuràs la solució i passaràs a la fila següent.":"Quan hagis acabat un pas, prem aquí per passar al següent."]
 ].filter(x=>x[0]());
 const o=document.createElement("div");o.className="tour";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","tourt");
 o.innerHTML=`<div class="tour-blk"></div><div class="tour-hole"></div><div class="tour-bub"><span class="tour-ar"></span><button class="tour-x" aria-label="Tanca la visita">×</button><p class="tour-n"></p><h3 id="tourt"></h3><p class="tour-p"></p><div class="tour-b"><button class="btn" data-tq="skip">Salta</button><button class="btn pri" data-tq="next"></button></div></div>`;
 document.body.append(o);TOUR={S,k:0,back,o,pos:()=>tourPos()};
 o.addEventListener("click",e=>{const q=e.target.closest("[data-tq],.tour-x");if(!q)return;if(q.dataset.tq=="next"&&TOUR.k<TOUR.S.length-1){TOUR.k++;tourStep()}else endTour(true)});
 o.addEventListener("keydown",e=>{if(e.key=="Escape"){e.preventDefault();endTour(true)}
  if(e.key=="Tab"){const B=[...o.querySelectorAll("button")],i=B.indexOf(document.activeElement);e.preventDefault();B[(i+(e.shiftKey?B.length-1:1))%B.length].focus()}});
 addEventListener("resize",TOUR.pos);addEventListener("scroll",TOUR.pos,{passive:true});tourStep()}
function tourStep(){const T=TOUR,[f,t,h]=T.S[T.k],el=f(),o=T.o;
 o.querySelector(".tour-n").textContent=`${T.k+1} de ${T.S.length}`;o.querySelector("#tourt").textContent=t;o.querySelector(".tour-p").textContent=h;
 o.querySelector('[data-tq="next"]').textContent=T.k<T.S.length-1?"Següent":"Entesos";o.querySelector('[data-tq="skip"]').hidden=T.k==T.S.length-1;
 T.el=el;try{el.scrollIntoView({block:"center",inline:"nearest"})}catch(e){}
 if(el===nav)nav.scrollLeft=0;
 tourPos();o.querySelector('[data-tq="next"]').focus({preventScroll:true})}
function tourPos(){const T=TOUR;if(!T||!T.el)return;const o=T.o,H=o.querySelector(".tour-hole"),B=o.querySelector(".tour-bub"),A=o.querySelector(".tour-ar");
 const q=T.el.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=innerHeight,P=6,M=14,E=10;
 const r={l:Math.max(q.left-P,4),t:Math.max(q.top-P,4),r:Math.min(q.right+P,vw-4),b:Math.min(q.bottom+P,vh-4)};
 Object.assign(H.style,{left:r.l+"px",top:r.t+"px",width:Math.max(r.r-r.l,0)+"px",height:Math.max(r.b-r.t,0)+"px"});
 const bw=Math.min(340,vw-2*E);B.style.width=bw+"px";const bh=B.offsetHeight,cx=(r.l+r.r)/2,cy=(r.t+r.b)/2;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));let x,y,side;
 if(vh-r.b>=bh+M+E){side="b";y=r.b+M;x=cl(cx-bw/2,E,vw-bw-E)}
 else if(r.t>=bh+M+E){side="t";y=r.t-M-bh;x=cl(cx-bw/2,E,vw-bw-E)}
 else if(vw-r.r>=bw+M+E){side="r";x=r.r+M;y=cl(cy-bh/2,E,vh-bh-E)}
 else if(r.l>=bw+M+E){side="l";x=r.l-M-bw;y=cl(cy-bh/2,E,vh-bh-E)}
 else{side="n";x=(vw-bw)/2;y=vh-bh-E}
 B.style.left=x+"px";B.style.top=y+"px";A.className="tour-ar a-"+side;
 if(side=="b"||side=="t")A.style.left=cl(cx-x,18,bw-18)+"px",A.style.top="";else if(side=="r"||side=="l")A.style.top=cl(cy-y,18,bh-18)+"px",A.style.left="";}
function endTour(restore){const T=TOUR;if(!T)return;TOUR=null;removeEventListener("resize",T.pos);removeEventListener("scroll",T.pos);T.o.remove();
 if(restore&&CURT){st.step=T.back.step;st.seen=T.back.seen;render();try{window.scrollTo(0,0)}catch(e){}}}
function render(){
 document.getElementById("layout").classList.add("side");
 let g=false;nav.innerHTML=STEPS.map((s,i)=>{const fr=s[0].startsWith("Frase ");let pre="";if(fr&&!g){g=true;pre=`<span class="grp">6. Graelles</span>`}if(i==1)pre=(hasLex()?LEXBTN("lex"):"")+(hasTauT()?TAUBTN("lex"):"");
  return pre+`<button class="${i==st.step?"cur":""} ${st.seen.has(i)?"seen":""} ${fr?"sub":""}" data-go="${i}">${fr?`<span class="fw">Frase </span>`+s[0].replace("Frase ",""):s[0]}${fr&&(st.stage[i-7]||0)>=UNIT_ITEMS.length?`<small>${esc(UNITS[i-7].type[1])}</small>`:""}</button>`}).join("")+`<button class="howbtn" data-tour="1">Com funciona?</button>`;
 const NX=nextText(CURT);
 const last=st.step==STEPS.length-1;
 panel.innerHTML=STEPS[st.step][1]()+(STEPS[st.step][1]==rInstr?"":`<div class="btns" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:14px;margin-top:22px">${st.step?`<button class="btn" data-go="${st.step-1}">Enrere</button>`:"<span></span>"}${last?(NX?`<p class="next nextt">Un altre text: <a href="#${NX.id}">${esc(NX.title)}</a></p>`:""):`<button class="btn" data-go="${st.step+1}">Següent</button>`}</div>`);
 if(window.innerWidth<900){try{nav.querySelector(".cur").scrollIntoView({block:"nearest",inline:"center"})}catch(e){}}
}
function go(i){st.step=i;st.seen.add(i);render();try{window.scrollTo({top:document.getElementById("layout").offsetTop-8,behavior:"smooth"})}catch(e){}}
document.addEventListener("click",e=>{
 const mb=e.target.closest("[data-menu]");if(mb){const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);return}
 const sm=e.target.closest("nav.gen summary");if(sm){const d=sm.parentElement,k=d.dataset.mk;d.open?MOPEN.delete(k):MOPEN.add(k);return}
 if(e.target.closest("nav.gen .genlist a"))nav.classList.remove("open");
 const ix=e.target.closest("[data-ix]");if(ix){IX.lang=ix.dataset.ix;panel.querySelectorAll("[data-ix]").forEach(b=>b.classList.toggle("on",b==ix));drawIx();return}
 const tb=e.target.closest("[data-tour]");if(tb){startTour();return}
 const hm=e.target.closest("[data-home]");if(hm){e.preventDefault();try{history.replaceState(null,"",location.pathname+location.search)}catch(_){}home();return}
 const g=e.target.closest("[data-go]");if(g){e.preventDefault();go(+g.dataset.go);return}
 const inf=e.target.closest("[data-info]");if(inf){openInfo(inf.dataset.info);return}
 const lx=e.target.closest("[data-lex]");if(lx){openLex();return}
 const tu=e.target.closest("[data-tau]");if(tu){openTaules(CURT.lang);return}
 const ta=e.target.closest("[data-taula]");if(ta){e.preventDefault();const [s,tid]=ta.dataset.taula.split(":"),l=LANGS.find(x=>slug(x)==s);if(!hasTau(l))return;
  if(MCUR&&modal.classList.contains("open")&&ta.closest("#mbox"))MSTACK.push(MCUR);openTaules(l,null,tid);return}
 const tbb=e.target.closest("[data-tb]");if(tbb){tauBloc(tbb);return}
 const pc=e.target.closest("[data-pc]");if(pc){checkPrac(pc.closest(".pi"));return}
 const ti=e.target.closest("[data-ti]");if(ti){const x=ti.closest(".prac,.tbw,.llico").querySelector(`[data-tio="${ti.dataset.ti}"]`);x.hidden=!x.hidden;ti.setAttribute("aria-expanded",!x.hidden);return}
 const bk=e.target.closest("[data-back]");if(bk){const back=MSTACK.pop();if(back)back();return}
 const et=e.target.closest("[data-etim]");if(et){if(MCUR&&modal.classList.contains("open")&&et.closest("#mbox"))MSTACK.push(MCUR);openEtim(et.dataset.etim);return}
 const vb=e.target.closest("[data-w]");if(vb){const [vi,vj]=vb.dataset.w.split(":").map(Number);openWord(vi,vj);return}
 const f=e.target.closest("[data-f]");if(f){if(MCUR&&modal.classList.contains("open")&&f.closest("#mbox"))MSTACK.push(MCUR);openF(f.dataset.f);return}
 const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
 if(a=="orac")st.orac=true;else if(a=="sep")st.sep=true;else if(a=="indep")st.indep=true;else if(a=="list")st.list=true;else if(a=="hint")st.hint=true;else if(a=="units")st.units=true;else if(a=="full")st.full=true;else if(a=="fs")st.fs=(st.fs||0)+1;else if(a=="ptc")st.noptc=!st.noptc;
 else if(a=="preg")(st.preg||(st.preg=new Set())).add(+b.dataset.i);
 else if(a=="stage"){const i=b.dataset.i;st.stage[i]=(st.stage[i]||0)+1;if(st.stage[i]>=UNIT_ITEMS.length){go(st.step);return}}
 else if(a=="grid"){(st.grid||(st.grid=new Set())).add(+b.dataset.i)}
 const y=window.scrollY;render();try{window.scrollTo(0,y)}catch(e){}
});
panel.addEventListener("toggle",e=>{const d=e.target;if(!d.dataset||d.dataset.po===undefined)return;const S=st.po||(st.po=new Set());d.open?S.add(+d.dataset.po):S.delete(+d.dataset.po)},true);
const modal=document.getElementById("modal"),mbox=document.getElementById("mbox");
/* Contingut d'una fitxa (gramàtica o cultura). sub: dins el popup d'una paraula (títol més petit). */
function fitxaHTML(id,sub){const H=sub?"h3":"h2";
 if(id.startsWith("c-")){const e=ENTRADES[id.slice(2)];if(!e)return "";const im=e.imatges[0];
  return `<div class="kind kc">Cultura${e.categoria?" · "+esc(e.categoria):""}</div><${H} class="fxt">${esc(e.titol)}</${H}>${im?`<figure class="cimg"><img src="img/cultura/${esc(im.fitxer)}" alt="${esc((im.peu||e.titol).replace(/<[^>]+>/g,""))}"><figcaption>${im.peu||""}</figcaption></figure>`:""}<p>${esc(e.resum)}</p><p><a class="btn pri" href="#cultura-${e.id}" data-close="1">Llegeix l'entrada completa</a></p>`}
 const f=FITXES[id];if(!f)return "";return `<div class="kind${f.k=="c"?" kc":""}">${f.k=="g"?"Gramàtica":"Cultura"}</div><${H} class="fxt">${esc(f.t)}</${H}>${f.h}`}
/* Finestra emergent. MSTACK guarda d'on venim quan, des d'un popup, s'obre una altra fitxa (botó «← Enrere»). */
let MSTACK=[],MCUR=null;
function showModal(cls,html,full,again){modal.classList.toggle("vfull",!!full);mbox.className="box "+cls;MCUR=again;
 mbox.innerHTML=`${MSTACK.length?`<button class="btn mback" data-back="1">← Enrere</button>`:""}${html}<div class="btns"><button class="btn" data-close="1">Tanca</button></div>`;
 modal.classList.add("open");mbox.scrollTop=0;(mbox.querySelector("[data-back]")||mbox.querySelector("[data-close]")).focus({preventScroll:true})}
function openF(id){const h=fitxaHTML(id,false);if(!h)return;const c=id.startsWith("c-")||(FITXES[id]&&FITXES[id].k=="c");showModal(c?"c":"g",h,false,()=>openF(id))}
/* Lèxic del text: tot el vocab en un popup, ordenat i amb cercador. No canvia de pas: en tancar, l'alumne és on era. */
const hasLex=()=>!!(CURT&&VOCAB&&VOCAB.length);
const LEXBTN=cls=>`<button class="${cls}" data-lex="1" aria-haspopup="dialog">📖 Lèxic</button>`;
function openLex(){if(!hasLex())return;
 const L=VOCAB.map(v=>({v,k:norm(v[0]).replace(/[^\p{L}\s]/gu,"").trim(),s:norm(v[0]+" "+v[1])})).sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);
 showModal("g lex",`<div class="kind">Lèxic · ${esc(CURT.lang)}</div><h2>${esc(CURT.title)}${dicLink(CURT.lang)}</h2>
 <div class="lexs"><input type="search" id="lexq" placeholder="Cerca una paraula (sense accents ni esperits)" aria-label="Cerca al lèxic" autocomplete="off" spellcheck="false"><span class="hint" id="lexn">${L.length} paraules</span></div>
 <dl class="voc lexl">${L.map(x=>`<div data-s="${esc(x.s)}"><dt>${esc(x.v[0])}${etBtns(vocEtims(x.v,CURT.lang))}</dt><dd>${esc(x.v[1])}</dd></div>`).join("")}</dl>
 <p class="hint" id="lex0" hidden>Cap paraula del lèxic no coincideix amb la cerca.</p>`,true,openLex);
 if(matchMedia("(hover:hover)").matches)document.getElementById("lexq").focus()}
panel.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.closest(".prac input")){e.preventDefault();checkPrac(e.target.closest(".pi"))}});
mbox.addEventListener("input",e=>{if(e.target.id!="lexq")return;const q=norm(e.target.value).trim();let n=0;
 mbox.querySelectorAll(".lexl>div").forEach(d=>{const ok=!q||d.dataset.s.includes(q);d.hidden=!ok;if(ok)n++});
 document.getElementById("lexn").textContent=`${n} ${n==1?"paraula":"paraules"}`;document.getElementById("lex0").hidden=n>0});
/* ---- Taules de consulta (taules/*.js) ----
   Una sola funció (taulesHTML) les pinta a la finestra «📋 Taules» dels textos i a la pàgina #taules-<llengua>.
   A dalt, la tria de bloc; a sota, les taules del bloc, cadascuna amb el seu ⓘ (es desplega sota el títol). */
const TBLOCS=[["article","Article"],["noms","Noms"],["adjectius","Adjectius"],["pronoms","Pronoms"],["verb","Verb"]],TBLOC={};
const hasTau=l=>!!(l&&TAULES[l]&&TAULES[l].length),hasTauT=()=>!!(CURT&&hasTau(CURT.lang));
const TAUBTN=cls=>`<button class="${cls}" data-tau="1" aria-haspopup="dialog">📋 Taules</button>`;
const tiBtn=(k,lbl)=>`<button class="info" data-ti="${k}" aria-expanded="false" aria-label="${lbl}" title="${lbl}"><span aria-hidden="true">i</span></button>`;
const TGEN=`<p>Són per consultar mentre tradueixes, no per memoritzar: busca la terminació que tens al text i mira quines opcions té.</p><p>L'arrel surt en <span class="ta">gris</span> i la terminació en negre. En <b>negreta</b>, les terminacions traïdores: les que poden ser més d'un cas, nombre o forma. Quan en trobis una, no triïs a l'atzar: mira la concordança (quin nom o adjectiu l'acompanya), el verb (singular o plural), les preposicions i el sentit. Cada taula té el seu ⓘ amb trucs.</p>`;
function taulesHTML(l,bloc){const T=TAULES[l]||[],B=TBLOCS.filter(([b])=>T.some(t=>t.bloc==b));
 if(!B.some(([b])=>b==bloc))bloc=B[0][0];TBLOC[l]=bloc;
 return `<div class="tbar"><div class="seg" role="group" aria-label="Bloc">${B.map(([b,n])=>`<button data-tb="${b}" class="${b==bloc?"on":""}" aria-pressed="${b==bloc}">${n}</button>`).join("")}</div>${tiBtn("gen","Com es llegeixen les taules")}</div>
 <div class="tinfo" data-tio="gen" hidden>${TGEN}</div>
 ${T.filter(t=>t.bloc==bloc).map(t=>`<section class="taula" data-tid="${t.id}"><h3>${t.titol}${t.info?tiBtn(t.id,"Trucs per reconèixer-les"):""}</h3>${t.info?`<div class="tinfo" data-tio="${t.id}" hidden>${t.info}</div>`:""}<div class="tsc">${t.html}</div></section>`).join("")}`}
/* Canvi de bloc: es repinta només el contenidor; si la barra ja estava enganxada a dalt, es torna al principi de les taules. */
function tauBloc(b){const w=b.closest(".tbw"),inM=!!w.closest("#mbox");w.innerHTML=taulesHTML(w.dataset.l,b.dataset.tb);
 w.querySelector(`[data-tb="${b.dataset.tb}"]`).focus({preventScroll:true});
 const top=w.getBoundingClientRect().top-(inM?mbox.getBoundingClientRect().top:0);
 if(top<0){if(inM)mbox.scrollTop+=top;else try{window.scrollTo(0,window.scrollY+top)}catch(e){}}}
/* Finestra emergent (com el Lèxic): no canvia de pas. tid: obre el bloc de la taula i hi baixa (enllaç des de les fitxes). */
function openTaules(l,bloc,tid){if(!hasTau(l))return;const t=tid&&TAULES[l].find(x=>x.id==tid);if(t)bloc=t.bloc;
 showModal("g lex tau",`<div class="kind">Taules de consulta · ${esc(l)}</div><div class="tbw" data-l="${esc(l)}">${taulesHTML(l,bloc||TBLOC[l])}</div>`,true,()=>openTaules(l,TBLOC[l]));
 if(t){const s=mbox.querySelector(`[data-tid="${tid}"]`),bar=mbox.querySelector(".tbar");
  mbox.scrollTop+=s.getBoundingClientRect().top-mbox.getBoundingClientRect().top-bar.offsetHeight-8}}
function taulesPage(l){genMenu("taules-"+slug(l));setHead(HOMEA,"Taules de consulta",`${LLENG[l]} · Morfologia`);
 panel.innerHTML=`<div class="tbw" data-l="${esc(l)}">${taulesHTML(l,TBLOC[l])}</div>`}
/* ---- Lèxic: ètims (etims/*.js) i expressions (expressions/*.js) ----
   Pàgines #etims-<llengua> i #expressions-<llengua> (fitxes petites amb cercador) i finestra d'un ètim (openEtim),
   que s'obre des del lèxic dels textos i des de les preguntes d'etimologia. */
const hasEt=l=>!!(l&&ETIMS[l]&&ETIMS[l].length),hasExp=l=>!!(l&&EXPRESSIONS[l]&&EXPRESSIONS[l].length);
const ADJ={"Llatí":["llatí","llatins","llatines"],"Grec":["grec","grecs","gregues"]};
/* Pàgines fixes de cada apartat del menú, abans de les lliçons */
const APFIX=(l,ap)=>ap=="pau"?(PAU[l]?[["pau-"+slug(l),"Què entra a la PAU"]]:[]):ap=="morfologia"?(hasTau(l)?[["taules-"+slug(l),"Taules de consulta"]]:[]):
 ap=="lexic"?[...(hasEt(l)?[["etims-"+slug(l),"Ètims"]]:[]),...(hasExp(l)?[["expressions-"+slug(l),"Expressions "+ADJ[l][2]]]:[])]:[];
const plain=h=>String(h).replace(/<[^>]+>/g,"");
/* Normalització per comparar: sense accents, esperits ni majúscules; en llatí, a més, v = u i j = i */
const lnorm=(w,l)=>{w=norm(w);return l=="Llatí"?w.replace(/v/g,"u").replace(/j/g,"i"):w};
const ETID={},ETMAP={};
for(const l in ETIMS){const M=ETMAP[l]=new Map();for(const e of ETIMS[l]){e.llengua=l;ETID[e.id]=e;
 const ws=e.lemes||(e.mots?e.mots.map(m=>m[0].split(/[ ,]/)[0]):[plain(e.etim).split(/[ ,]/)[0]]);
 for(const w of ws){const k=lnorm(w,l);if(!M.has(k))M.set(k,[]);M.get(k).push(e)}}}
const etLabel=e=>e.mots?e.mots[0][0].split(",")[0]:plain(e.etim).split(",")[0];
/* Ètims d'una paraula del vocabulari ["enunciat","significat",[claus]?]: les claus escrites a mà o, si no n'hi ha, el lema.
   Si el lema és de més d'un ètim (lego), es queden els que comparteixen una altra forma de l'enunciat (legi, lectum…). */
function vocEtims(v,l){if(v[2])return v[2].map(k=>ETID[k]).filter(Boolean);const M=ETMAP[l];if(!M)return [];
 let E=M.get(lnorm(v[0].split(/[ ,]/)[0],l))||[];
 if(E.length>1){const W=new Set(v[0].split(/[ ,]+/).map(w=>lnorm(w,l)));
  const F=E.filter(e=>plain(e.etim||"").split(/[ ,()]+/).slice(1).some(w=>w.length>2&&W.has(lnorm(w,l))));if(F.length)E=F}
 return E}
/* Icona discreta: «ètim» si n'hi ha un; el nom de cada ètim si n'hi ha més (o si «nom» és cert, com a les preguntes) */
const etBtns=(E,nom)=>E.map(e=>`<button class="etb" data-etim="${e.id}" aria-haspopup="dialog" title="Ètim: ${esc(etLabel(e))}"${e.mots?' lang="grc"':""}>${nom||E.length>1?esc(etLabel(e)):"ètim"}</button>`).join("");
function etimHTML(e,H){
 if(e.mots)return `<${H} class="eth">${e.mots.map(m=>`<span class="etm"><span lang="grc">${esc(m[0])}</span> <span class="ets">${esc(m[1])}</span></span>`).join("")}</${H}>
  <dl class="etf">${e.formes.map(f=>`<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join("")}${e.noms?`<dt class="etn">Noms propis</dt><dd>${esc(e.noms)}</dd>`:""}</dl>`;
 return `<${H} class="eth">${e.etim}</${H}><dl class="etf">${e.patrimonial?`<dt>Patrimonial</dt><dd>${e.patrimonial}</dd>`:""}<dt>Derivats i compostos</dt><dd>${esc(e.derivats)}</dd></dl>`}
function openEtim(id){const e=ETID[id];if(!e)return;const l=e.llengua,A=ADJ[l];
 showModal("g et",`<div class="kind">Ètim ${A[0]}</div>${etimHTML(e,"h2")}<p class="tmore"><a href="#etims-${slug(l)}" data-close="1">Tots els ètims ${A[1]}</a></p>`,false,()=>openEtim(id))}
/* Cercador de les pàgines de lèxic: compara amb tot el text de la fitxa (i, en grec, amb la clau transcrita: anthropos) */
const lexSearch=(n,w,l)=>`<div class="lexs pgs"><input type="search" id="etq" placeholder="Cerca (${ADJ[l][0]} o català)" aria-label="Cerca" autocomplete="off" spellcheck="false"><span class="hint" id="etn" data-w="${w}">${n} ${w[n==1?0:1]}</span></div>`;
const lexList=(cls,items,html)=>`<div class="etl ${cls}">${items.map(x=>`<section class="etc" data-s="${esc(x.s)}">${html(x)}</section>`).join("")}</div><p class="hint" id="et0" hidden>Cap resultat.</p>`;
function etimsPage(l){genMenu("etims-"+slug(l));const A=ADJ[l];setHead(HOMEA,"Ètims "+A[1],`${LLENG[l]} · Lèxic`);
 const E=ETIMS[l].map(e=>({e,k:lnorm(etLabel(e),l).replace(/[^\p{L}]/gu,""),s:lnorm(plain(etimHTML(e,"b"))+" "+e.id.slice(2),l)})).sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);
 const tr=l=="Grec"&&LLICONS.some(x=>x.id=="grec-transcripcio")?` <a href="#grec-transcripcio">Com passa el grec al català</a>`:"";
 panel.innerHTML=`<p class="lead lxi">${l=="Llatí"?`La llista oficial de les ${pauA(l,"orientacions de la PAU")}.`:`Els ètims grecs més habituals en el vocabulari culte i científic, que ${pauA(l,"entra a la PAU")}.`}${tr}</p>`+
  lexSearch(E.length,["ètim","ètims"],l)+lexList("",E,x=>etimHTML(x.e,"h3"))}
/* ---- Què entra a la PAU (pau/*.js): #pau-llati, #pau-grec ----
   Cada punt porta els enllaços a les pàgines que el treballen (camp «on»: adreces sense #). El nom de l'enllaç surt sol
   (títol de la lliçó, de l'entrada, de l'època…); una adreça que no existeix no surt. Si no en queda cap: «Properament». */
const pauA=(l,t)=>PAU[l]?`<a class="pal" href="#pau-${slug(l)}">${t}</a>`:t;
function pauNom(h){const L=LLICONS.find(x=>x.id==h);if(L)return L.titol;const T=TEXTS.find(x=>x.id==h);if(T)return "Text: "+T.title;
 if(h=="metode")return "El mètode";if(h.startsWith("cultura-")&&ENTRADES[h.slice(8)])return ENTRADES[h.slice(8)].titol;
 for(const l of LANGS){const s=slug(l);if(h=="taules-"+s&&hasTau(l))return "Taules de consulta";if(h=="etims-"+s&&hasEt(l))return "Ètims "+ADJ[l][1];
  if(h=="expressions-"+s&&hasExp(l))return "Expressions "+ADJ[l][2];if(h=="textos-"+s&&TEXTS.some(t=>t.lang==l))return "Textos de "+l.toLowerCase()}
 for(const H of HISTORIES){if(h=="historia-"+H.id)return H.titol;const E=(H.epoques||[]).find(e=>h=="historia-"+H.id+"-"+e.id);if(E)return E.titol}
 return null}
function pauPage(l){genMenu("pau-"+slug(l));const P=PAU[l];setHead(HOMEA,"Què entra a la PAU",`${LLENG[l]} · ${APARTATS[APX("pau")].nom}`);
 const on=a=>{const A=(a||[]).map(h=>[h,pauNom(h)]).filter(x=>x[1]);return A.length?A.map(([h,n])=>`<a href="#${h}">${esc(n)}</a>`).join(""):`<span class="prop">Properament</span>`};
 const ul=(L,c)=>`<ul class="pau${c?" "+c:""}">${L.map(p=>`<li><div class="pt">${p.t}</div>${p.sub?"":`<div class="pon">${on(p.on)}</div>`}${p.sub?ul(p.sub,"sub"):""}</li>`).join("")}</ul>`;
 panel.innerHTML=`<p class="lead pauh">Resum de les orientacions oficials per a l'examen de ${esc(P.materia)} de la PAU, curs ${esc(P.curs)}.</p><p class="pauf">Font: ${P.font.map(([u,t])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p>`+
  P.blocs.map(b=>`<h2 class="pbh">${esc(b.titol)}</h2>`+ul(b.punts)).join("")}
function exprPage(l){genMenu("expressions-"+slug(l));setHead(HOMEA,"Expressions "+ADJ[l][2],`${LLENG[l]} · Lèxic`);
 const X=EXPRESSIONS[l].map(x=>({x,k:lnorm(plain(x.expr),l).replace(/[^\p{L}]/gu,""),s:lnorm([x.expr,x.trad,x.sentit,x.grup].map(plain).join(" "),l)})).sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);
 panel.innerHTML=`<p class="lead lxi">Les locucions i citacions llatines de la llista oficial de les ${pauA(l,"orientacions de la PAU")}, amb la traducció i el sentit que tenen avui.</p>`+
  lexSearch(X.length,["expressió","expressions"],l)+lexList("exl",X,({x})=>`<h3 class="eth">${x.art?`<span class="exa">${esc(x.art)}${x.art.endsWith("'")?"":" "}</span>`:""}<i>${esc(x.expr)}</i></h3><p class="ext">${x.trad}</p><p class="exs">${x.sentit}</p><p class="exg">${esc(x.grup)}</p>`)}
panel.addEventListener("input",e=>{if(e.target.id!="etq")return;const l=CURL(),q=lnorm(e.target.value,l).trim();let n=0;
 panel.querySelectorAll(".etl>section").forEach(d=>{const ok=!q||d.dataset.s.includes(q);d.hidden=!ok;if(ok)n++});
 const c=document.getElementById("etn"),w=c.dataset.w.split(",");c.textContent=`${n} ${w[n==1?0:1]}`;document.getElementById("et0").hidden=n>0});
const CURL=()=>{const h=location.hash;return h.endsWith("-llati")?"Llatí":"Grec"};
/* Icona ⓘ: les explicacions dels passos no es veuen a la pàgina; s'obren en el popup. */
const infoBtn=(k,sm)=>`<button class="info${sm?" sm":""}" data-info="${k}" aria-label="Explicació" title="Explicació"><span aria-hidden="true">i</span></button>`;
const CLICKINFO="Les paraules <span class=\"vbt\">subratllades amb punts</span> es poden clicar: s'obre una finestra amb les peces del verb, la fitxa de gramàtica o l'entrada de cultura.";
function openInfo(k){let h;
 if(k=="instr")h=`<div class="kind">Instruccions</div><h2>Com tradueixo cada paraula</h2><ul class="notes"><li><b>Una sola traducció per paraula.</b> A la graella, cada paraula en té una: la més literal que funciona en català i respecta la funció de la paraula a la frase.</li><li><b>Les altres opcions, a les observacions.</b> Si una paraula es pot traduir d'altres maneres, ho trobaràs sota la graella, amb «També: …».</li><li><b>Sempre la mateixa paraula.</b> Aquesta traducció és igual al lèxic, a la graella i a les traduccions literal i ajustada.</li><li><b>L'ajustada només canvia la gramàtica.</b> Pots fer servir pronoms febles («a ell» → «li»), canviar el relatiu («els quals» → «que»), resoldre els participis («havent caigut» → «després de caure»), ajustar el temps dels verbs i ordenar la frase. Però les paraules han de ser les mateixes.</li><li><b>Partícules.</b> A la graella i a la literal, μέν i δέ sempre es tradueixen. A l'ajustada pots ometre μέν.</li><li><b>Al lèxic</b>, primer hi ha la traducció que fem servir; les altres opcions surten darrere, amb «També: …».</li><li><b>Quan hi ha dubte.</b> Si una paraula es pot entendre de dues maneres, una observació t'explica per què hem triat aquesta.</li></ul><h3>Paraules que es poden clicar</h3><p>${CLICKINFO}</p>`;
 else if(k=="row:w")h=`<div class="kind">Graella</div><h2>Paraules</h2><ul class="notes"><li>${CLICKINFO}</li><li>Omple cada fila al paper i després prem «Accepta»: apareix la solució i la fila següent.</li></ul>`;
 else if(k.startsWith("row:")){const r=+k.slice(4),T=ROWINFO()[r];if(T)h=`<div class="kind">Graella</div><h2>${UNIT_ITEMS[r][0]}</h2><h3>Què has de fer</h3><p>${T[0]}</p><h3>Per què</h3><p>${T[1]}</p>`}
 else if(k=="ptc")h=`<div class="kind">Partícules</div><h2>Amaga les partícules</h2><p>L'oració funciona igual sense la partícula: només servia per connectar-la amb l'anterior.</p><p>Les partícules (${CURT&&CURT.lang=="Llatí"?"-que, autem, enim, itaque…":"μέν, δέ, τε…"}) no fan cap funció dins l'oració. Per això, quan treballes una oració sola, les pots amagar.</p>`;
 if(h)showModal("g",h,false,()=>openInfo(k))}
function closeModal(){modal.classList.remove("open");MSTACK=[];MCUR=null}
modal.addEventListener("click",e=>{if(e.target==modal||e.target.closest("[data-close]")){e.stopPropagation();closeModal()}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&modal.classList.contains("open"))closeModal()});
route();
}
