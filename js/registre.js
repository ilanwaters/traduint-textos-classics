/* Registre de textos, fitxes i lliçons. Es carrega abans que tota la resta. */
const TEXTS=[],FITXES={},LLICONS=[];
function registraText(t){TEXTS.push(t)}
function registraFitxes(f){Object.assign(FITXES,f)}
function registraLlico(l){LLICONS.push(l)}
