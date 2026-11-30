/* Registre de textos, fitxes, lliçons, entrades del Diccionari de cultura i guies d'història. Es carrega abans que tota la resta. */
const TEXTS=[],FITXES={},LLICONS=[],ENTRADES={},CATEGORIES=[],HISTORIES=[];
function registraText(t){TEXTS.push(t)}
/* Les fitxes de cultura antigues (clau c-…, k:"c") es converteixen en entrades del Diccionari
   si no n'hi ha cap amb el mateix id. Les de gramàtica (g-…) continuen sent fitxes. */
function registraFitxes(f){for(const k in f){const x=f[k];
 if(k.startsWith("c-")&&x.k=="c"){const id=k.slice(2);if(!ENTRADES[id])ENTRADES[id]={id,titol:x.t,categoria:"",formes:[],resum:(x.h.match(/<p>(.*?)<\/p>/)||[,""])[1].replace(/<[^>]+>/g,""),html:x.h,imatges:[],relacionades:[],antiga:true}}
 else FITXES[k]=x}}
function registraLlico(l){LLICONS.push(l)}
function registraEntrada(e){ENTRADES[e.id]=Object.assign({formes:[],imatges:[],relacionades:[],resum:"",html:""},e)}
function registraCategories(c){CATEGORIES.push(...c)}
function registraHistoria(h){HISTORIES.push(h)}
