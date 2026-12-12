/* Lliçó: L'augment i l'aorist (Grec, Morfologia)
   Format: vegeu README.md. Cada <div class="mes"> és una explicació llarga: s'amaga darrere d'una ⓘ al títol anterior. */
registraLlico({
  id: "grec-aorist",
  llengua: "Grec",
  apartat: "morfologia",
  titol: "L'augment i l'aorist",
  ordre: 1,
  html: `
<p>Els textos de la PAU solen narrar fets del passat, i el temps que més hi surt és l'<b>aorist</b>. Per reconèixer-lo, i per trobar el verb al diccionari, has de saber reconèixer una peça petita que va al davant: l'<b>augment</b>.</p>

<h3>1. L'augment: una ἐ- al davant</h3>
<p>Els temps del passat de l'indicatiu (imperfet, aorist i plusquamperfet) porten una <b>ἐ-</b> al principi: <span lang="grc">λύω</span>, «deslligo» → <span lang="grc"><b>ἔ</b>λυον</span>, «deslligava». És la pista més clara que el verb està en passat.</p>
<p>Si el verb comença per vocal, l'augment no s'hi afegeix: la vocal s'allarga. <span lang="grc">ἄγω</span> → <span lang="grc"><b>ἦ</b>γον</span>; <span lang="grc">ἐθέλω</span> → <span lang="grc"><b>ἤ</b>θελον</span>.</p>
<p><b>Compte amb els compostos.</b> Si el verb porta un preverbi, l'augment va entre el preverbi i l'arrel:</p>
<ul class="notes">
  <li><span lang="grc">κατ-<b>έ</b>-δησε</span>, «va lligar» (<a class="tl" href="#apollodor-eol">Odisseu a l'illa d'Èol</a>): al diccionari, <span lang="grc">καταδέω</span>.</li>
  <li><span lang="grc">ἀπ-<b>έ</b>-θανε</span>, «va morir» (<a class="tl" href="#icar-grec">La fugida del laberint</a>): al diccionari, <span lang="grc">ἀποθνῄσκω</span>.</li>
</ul>
<p>Per buscar el verb al diccionari, doncs, el primer és <b>treure l'augment</b>.</p>
<div class="mes" data-t="On no hi ha augment">
<p>L'augment només és a l'indicatiu. Els participis, els infinitius, el subjuntiu i l'optatiu no en porten, encara que siguin d'aorist: <span lang="grc">κλέψας</span>, «havent robat»; <span lang="grc">ἀκοῦσαι</span>, «escoltar». Per això costen més de reconèixer: cal fixar-se en la marca de temps (<span lang="grc">-σα-</span>, <span lang="grc">-θε-</span>) o en l'arrel.</p>
</div>

<h3>2. Què vol dir l'aorist</h3>
<p>L'aorist presenta l'acció <b>en bloc</b>, com un fet acabat, sense fixar-se en quant va durar. A l'indicatiu, es tradueix com el nostre passat: «va fer». L'imperfet, en canvi, presenta l'acció mentre dura: «feia».</p>
<ul class="notes">
  <li>Aorist: <span lang="grc">ἠρώτησεν</span>, «<b>va preguntar</b>» (<a class="tl" href="#isop-gat">El gat i les gallines</a>).</li>
  <li>Imperfet: <span lang="grc">ἐκόμιζεν</span>, «<b>portava</b>» (<a class="tl" href="#isop-llop">El llop i el lleó</a>).</li>
</ul>
<p>Fora de l'indicatiu, l'aorist <b>no indica passat</b>. L'infinitiu <span lang="grc">ἀκοῦσαι</span> és «escoltar», no «haver escoltat».</p>

<h3>3. Com el reconeixes</h3>
<table class="t">
  <tr><th>Tipus</th><th>Marca</th><th>Exemple</th></tr>
  <tr><td>Aorist en <span lang="grc">-σα</span> (el més freqüent)</td><td>augment + <span lang="grc">-σα-</span> / <span lang="grc">-σε</span></td><td><span lang="grc">ἔ-λυ-σε</span>, «va deslligar»</td></tr>
  <tr><td>Aorist temàtic</td><td>augment + una arrel diferent + les terminacions de l'imperfet</td><td><span lang="grc">ἔλαβον</span> (<span lang="grc">λαμβάνω</span>), «vaig agafar»</td></tr>
  <tr><td>Aorist passiu</td><td>augment + <span lang="grc">-θη-</span></td><td><span lang="grc">ἐ-δό-θη</span>, «va ser donada»</td></tr>
</table>
<div class="mes" data-t="La σ que es transforma">
<p>La <span lang="grc">σ</span> de l'aorist es barreja amb la consonant anterior: <span lang="grc">π, β, φ</span> + σ fan <span lang="grc">ψ</span> (<span lang="grc">κλέπτω → ἔκλεψα</span>, «vaig robar»); <span lang="grc">κ, γ, χ</span> + σ fan <span lang="grc">ξ</span> (<span lang="grc">ἄγω → ἦξα</span>); i <span lang="grc">τ, δ, θ</span> desapareixen (<span lang="grc">ξενίζω → ἐξένισα</span>, «vaig acollir»).</p>
<p>Els aorists temàtics són els més difícils, perquè l'arrel canvia: <span lang="grc">λέγω → εἶπον</span>, <span lang="grc">πίπτω → ἔπεσον</span>, <span lang="grc">λανθάνω → ἔλαθον</span>. No cal endevinar-los: el lèxic de cada text t'hi ajuda, i el diccionari els recull com a entrada pròpia.</p>
</div>
<p>Totes les marques de temps són a les <a href="#taules-grec" data-taula="grec:marques">Taules de consulta</a>.</p>
`
});
