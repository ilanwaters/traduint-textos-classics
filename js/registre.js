/* Registre de textos i fitxes. Es carrega abans que tota la resta. */
const TEXTS=[],FITXES={};
function registraText(t){TEXTS.push(t)}
function registraFitxes(f){Object.assign(FITXES,f)}
