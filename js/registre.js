/* Registre de textos, fitxes, lliçons, entrades del Diccionari de cultura, guies d'història, taules de consulta, ètims i expressions. Es carrega abans que tota la resta. */
const TEXTS=[],FITXES={},LLICONS=[],ENTRADES={},CATEGORIES=[],HISTORIES=[],TAULES={},ETIMS={},EXPRESSIONS={},PAU={};
function registraText(t){TEXTS.push(t)}
/* Traducció d'un text a un altre idioma (textos/es/<id>.js): només els camps que canvien. Vegeu README («Versió en castellà»). */
const TRAD={};function registraTraduccio(l,id,x){if(typeof IDIOMA!="undefined"&&l==IDIOMA)TRAD[id]=x}
/* Les fitxes de cultura antigues (clau c-…, k:"c") es converteixen en entrades del Diccionari
   si no n'hi ha cap amb el mateix id. Les de gramàtica (g-…) continuen sent fitxes. */
function registraFitxes(f){for(const k in f){const x=f[k];
 if(k.startsWith("c-")&&x.k=="c"){const id=k.slice(2);if(!ENTRADES[id])ENTRADES[id]={id,titol:x.t,categoria:"",formes:[],resum:(x.h.match(/<p>(.*?)<\/p>/)||[,""])[1].replace(/<[^>]+>/g,""),html:x.h,imatges:[],relacionades:[],antiga:true}}
 else FITXES[k]=x}}
function registraLlico(l){LLICONS.push(l)}
function registraEntrada(e){ENTRADES[e.id]=Object.assign({formes:[],imatges:[],relacionades:[],resum:"",html:""},e)}
function registraCategories(c){CATEGORIES.push(...c)}
function registraHistoria(h){HISTORIES.push(h)}
/* Taules de consulta (taules/*.js): una llista per llengua, en l'ordre en què s'han de mostrar. */
function registraTaules(llengua,t){(TAULES[llengua]=TAULES[llengua]||[]).push(...t)}
/* Lèxic (etims/*.js i expressions/*.js): una llista per llengua. */
function registraEtims(llengua,e){(ETIMS[llengua]=ETIMS[llengua]||[]).push(...e)}
function registraExpressions(llengua,e){(EXPRESSIONS[llengua]=EXPRESSIONS[llengua]||[]).push(...e)}
/* Què entra a la PAU (pau/*.js): el resum de les orientacions oficials, un per llengua. */
function registraPau(llengua,p){PAU[llengua]=p}
