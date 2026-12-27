/* Espace jeux de « ¡Aprende! Espagnol » — mêmes jeux et mêmes règles que l'appli de Jeniffer (duels). */
window.VJ_GAMES_INIT=function(B){with(B){
 try{document.head.insertAdjacentHTML("beforeend",`<style>.gstat{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:10px;font-size:16px}.gstat b{font-size:22px}
.gtools{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px}
.gcard{text-align:left;display:flex;flex-direction:column;align-items:stretch;gap:4px;cursor:pointer;font:inherit;color:inherit}.gcard h3{margin:0}
.gst{margin-top:8px;color:#d99a00;font-weight:800;letter-spacing:1px}
.glv{min-height:38px;padding:6px 14px;font-size:15px}.glv.on{background:#1f1a14;color:#fff;border-color:#1f1a14}
.ghud{display:flex;justify-content:space-between;gap:10px;font-size:18px;margin:6px 0 12px;padding:10px 14px;border-radius:14px;background:var(--card,#f6f1e6);border:2px solid var(--line,#ddd)}
.gword{font-size:30px;font-weight:800;margin:10px 0 14px;word-break:break-word}
.gkeys{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.gk{min-width:40px;min-height:44px;padding:4px 10px;font-size:19px;font-weight:800;background:var(--card,#f6f1e6);border:2px solid var(--line,#ddd);border-radius:10px;color:inherit}
.gk.ok{background:#e3f5ea;border-color:#18794e}.gk.ko{background:#fde6e6;border-color:#c62828;opacity:.6}.gk:disabled{opacity:.45}
.ghang{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.ghang .gword{margin:0}
.grain{position:relative;height:min(52vh,380px);overflow:hidden;border-radius:16px;border:2px dashed var(--line,#ccc);margin-top:6px;transition:background .2s}.grain.hit{background:#fde6e6}
.gdrop{position:absolute;top:0;left:0;padding:8px 14px;min-height:40px;border-radius:999px;background:#c62828;color:#fff;font-weight:800;font-size:17px;white-space:nowrap;border:0;will-change:transform}
.gdrop.ok{background:#18794e}.gdrop.ko{background:#555}
.gres{text-align:center}.gres .row{justify-content:center}.gbig{font-size:40px;color:#d99a00;margin:0;letter-spacing:4px}.gbig2{min-width:140px;font-size:19px}
.gwa{display:inline-flex;align-items:center;min-height:48px;padding:10px 18px;border-radius:14px;font-weight:800;color:inherit;text-decoration:none}</style>`)}catch(e){}

/* ---------- ESPACE JEUX (mêmes jeux que dans l'appli de Jeniffer, en espagnol) ---------- */
const gBack=t=>`<button class="btn2" id="gbk0" style="margin-bottom:14px">← ${t||"Accueil"}</button>`;
const gLow=s=>String(s).toLowerCase().replace(/[¿?¡!.,;:«»"'’\-]/g," ").replace(/\s+/g," ").trim();
const gNorm=s=>gLow(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function gSim(t,h){const a=gNorm(t).split(" "),b=new Set(gNorm(h).split(" "));return a.filter(w=>b.has(w)).length/a.length}
/* ---------- ESPACIO DE JUEGOS ---------- */
const GCAT=[["pal","Mots"],["rap","Rapidité"],["oid","Écoute et oral"],["nos","Nous deux"]];
const GM=[
 {id:"ah",c:"pal",ti:"Le pendu",d:"Devine le mot espagnol lettre par lettre avant que le dessin soit complet.",st:[2,4,6],max:6},
 {id:"lr",c:"pal",ti:"Lettres mélangées",d:"Les lettres sont mélangées : remets-les dans l'ordre.",st:[3,6,8],max:8},
 {id:"in",c:"pal",ti:"L'intrus",d:"Trois mots vont ensemble, un seul non. Trouve-le !",st:[3,6,8],max:8},
 {id:"cr",c:"rap",ti:"Contre-la-montre",d:"60 secondes pour traduire le plus de mots possible.",st:[8,15,22]},
 {id:"vf",c:"rap",ti:"Vrai ou faux ?",d:"45 secondes : la traduction est-elle juste ? Réponds très vite.",st:[10,18,26]},
 {id:"ll",c:"rap",ti:"Pluie de mots",d:"Des mots espagnols tombent : attrape le bon avant qu'il touche le sol.",st:[6,14,24]},
 {id:"oy",c:"oid",ti:"Écoute et choisis",d:"Écoute le mot et choisis comment il s'écrit.",st:[3,6,8],max:8},
 {id:"di",c:"oid",ti:"Dictée",d:"Écoute et écris le mot en espagnol.",st:[3,6,8],max:8},
 {id:"ha",c:"oid",ti:"Dis-le à voix haute",d:"Lis le mot à voix haute : le micro vérifie ta prononciation.",st:[3,6,8],max:8},
 {id:"no",c:"nos",ti:"Quiz « Nosotros »",d:"Questions en espagnol sur Jeniffer, toi, Boston, Loja et la Bretagne.",st:[4,7,10],max:10}];
const GBY=Object.fromEntries(GM.map(g=>[g.id,g]));
const GLV=[["mio","Mon niveau"],["A1","Facile"],["A2","Moyen"],["B","Difficile"],["all","Tout"]];
/* titres espagnols des jeux (pour le message de défi envoyé à Jeniffer) */
const GES={ah:"El ahorcado",lr:"Letras revueltas",in:"El intruso",cr:"Contrarreloj",vf:"¿Verdadero o falso?",ll:"Lluvia de palabras",oy:"Escucha y elige",di:"Dictado",ha:"Dilo en voz alta",no:"Quiz « Nous deux »"};
const GNOS=[
 {q:"¿Dónde nos conocimos?",es:"Où est-ce qu'on s'est rencontrés ?",o:["En Boston","En París","En Quito","En Madrid"],x:"À Boston, le début de tout."},
 {q:"¿Cuándo nos conocimos?",es:"Quand est-ce qu'on s'est rencontrés ?",o:["El 14 de diciembre de 2025","El 14 de febrero de 2025","El 26 de enero de 2026","El 9 de febrero de 2025"],x:"Le 14 décembre 2025."},
 {q:"¿De dónde es Jeniffer?",es:"D'où vient Jeniffer ?",o:["De Loja, en Ecuador","De Quito","De Guayaquil","De Cuenca"],x:"« Soy de Loja », dirait-elle."},
 {q:"¿Cuándo es el cumpleaños de Jeniffer?",es:"Quand est l'anniversaire de Jeniffer ?",o:["El 26 de enero","El 9 de febrero","El 14 de diciembre","El 1 de mayo"],x:"Le 26 janvier : « el veintiséis de enero »."},
 {q:"¿Cuándo es tu cumpleaños?",es:"Quand est ton anniversaire ?",o:["El 9 de febrero","El 26 de enero","El 14 de julio","El 25 de diciembre"],x:"« Mi cumpleaños es el nueve de febrero »."},
 {q:"¿Cómo llamas a Jeniffer?",es:"Comment tu appelles Jeniffer ?",o:["Mon cœur, babe y mi amor","Señora","Amiga","Doctora"],x:"En trois langues !"},
 {q:"¿Cuál es la capital de Ecuador?",es:"Quelle est la capitale de l'Équateur ?",o:["Quito","Loja","Guayaquil","Lima"],x:"Quito."},
 {q:"Loja es conocida como…",es:"Loja est surnommée…",o:["La capital musical del Ecuador","La ciudad del surf","La ciudad de los volcanes","La capital del chocolate"],x:"La capitale musicale de l'Équateur."},
 {q:"Vilcabamba, cerca de Loja, es famosa por…",es:"Vilcabamba, près de Loja, est célèbre pour…",o:["La longevidad de sus habitantes","Sus playas","Su nieve","Sus rascacielos"],x:"Le « valle de la longevidad »."},
 {q:"¿Qué moneda se usa en Ecuador?",es:"Quelle monnaie utilise-t-on en Équateur ?",o:["El dólar estadounidense","El euro","El sucre","El peso"],x:"Le dollar américain depuis 2000."},
 {q:"¿Qué islas famosas pertenecen a Ecuador?",es:"Quelles îles célèbres appartiennent à l'Équateur ?",o:["Las Galápagos","Las Canarias","Las Baleares","Las Malvinas"],x:"Les Galápagos."},
 {q:"¿Qué línea imaginaria da su nombre a Ecuador?",es:"Quelle ligne imaginaire donne son nom à l'Équateur ?",o:["La línea ecuatorial","El trópico de Cáncer","El meridiano de Greenwich","El círculo polar"],x:"La ligne de l'équateur."},
 {q:"En invierno, ¿cuántas horas de diferencia hay entre Guichen y Loja?",es:"En hiver, combien d'heures de décalage entre Guichen et Loja ?",o:["Seis horas","Dos horas","Diez horas","Una hora"],x:"Six heures en hiver, sept en été."},
 {q:"En invierno, cuando es mediodía en Guichen, ¿qué hora es en Loja?",es:"En hiver, quand il est midi à Guichen, quelle heure est-il à Loja ?",o:["Las seis de la mañana","Las seis de la tarde","Mediodía","Medianoche"],x:"Six heures du matin."},
 {q:"¿Qué idioma aprende Jeniffer?",es:"Quelle langue apprend Jeniffer ?",o:["El francés","El alemán","El chino","El italiano"],x:"Le français, pour toi."},
 {q:"¿En cuántos idiomas son nuestros apodos?",es:"Nos surnoms sont en combien de langues ?",o:["Tres","Dos","Uno","Cinco"],x:"Français, anglais, espagnol."},
 {q:"¿Cómo se dice « je t'aime » en español?",es:"Comment dit-on « je t'aime » en espagnol ?",o:["Te amo","Te gusto","Me amas","Te encanto"],x:"« Te amo » (ou « te quiero », un peu plus doux)."},
 {q:"¿Cómo se dice « tu me manques »?",es:"Comment dit-on « tu me manques » ?",o:["Te extraño","Me extrañas","Te falto","Me faltas tú"],x:"« Te extraño » en Amérique latine (« te echo de menos » en Espagne)."},
 {q:"Un plato típico de Loja es…",es:"Un plat typique de Loja, c'est…",o:["El repe lojano","La paella","Los tacos","El gazpacho"],x:"Le repe, une soupe de banane verte au fromage."},
 {q:"¿Qué es el « cuy » en Ecuador?",es:"Qu'est-ce que le « cuy » en Équateur ?",o:["Un cobayo que se come asado","Un baile","Una bebida","Un sombrero"],x:"Un cochon d'Inde rôti, plat traditionnel des Andes."},
 {q:"¿Cómo se dice « mon cœur » en español?",es:"Comment dit-on « mon cœur » en espagnol ?",o:["Mi corazón","Mi cuerpo","Mi carne","Mi cara"],x:"« Mi corazón », ou « corazón » tout court."},
 {q:"¿En qué mes fue nuestro primer aniversario?",es:"Notre premier anniversaire, c'était en quel mois ?",o:["En diciembre","En febrero","En enero","En julio"],x:"En décembre : le 14 décembre 2026."},
 {q:"En Ecuador, « chévere » significa…",es:"En Équateur, « chévere » veut dire…",o:["Genial","Triste","Caro","Lento"],x:"Génial, super."},
 {q:"En Ecuador, « ¿Qué más? » sirve para…",es:"En Équateur, « ¿Qué más? » sert à…",o:["Saludar: ¿qué tal?","Pedir más comida","Despedirse","Pedir perdón"],x:"C'est un « ça va ? » très courant."}];

function gS(){S.games=S.games||{best:{},plays:0,streak:0,last:"",sur:[],lv:"mio"};return S.games}
const gStars=(g,s)=>s==null?0:g.st.filter(x=>s>=x).length;
const gTotal=()=>GM.reduce((t,g)=>t+gStars(g,gS().best[g.id]),0);
const starTxt=n=>"★".repeat(n)+"☆".repeat(3-n);
/* ici « fr » = le mot à apprendre (espagnol) et « es » = l'indice (français) : même moteur que dans l'appli de Jeniffer */
const GVOC=(()=>{const a=[],seen=new Set(),put=(es,fr,L)=>{if(!es||!fr)return;es=String(es).trim();fr=String(fr).trim();if(es.length>40||fr.length>60||/:/.test(fr)||/\. /.test(es)||seen.has(es))return;seen.add(es);a.push({fr:es,es:fr,l:L.id,lv:L.l})};
 LS.forEach(L=>{(L.v||[]).forEach(v=>put(v.es,v.fr,L));(L.ex||[]).forEach(e=>{if(e.t==="o")put(e.s,e.fr,L);else if(e.t==="s")put(e.say,e.fr,L)});(L.voc||[]).forEach(v=>put(v[0],v[1],L))});return a})();
function gPool(min){min=min||12;const lv=gS().lv||"mio";let p;
 if(lv==="mio"){const r=recLesson();p=GVOC.filter(v=>S.done[v.l]||(r&&v.l===r.id))}
 else if(lv==="all")p=GVOC.slice();
 else if(lv==="B")p=GVOC.filter(v=>v.lv==="B1"||v.lv==="B2");
 else p=GVOC.filter(v=>v.lv===lv);
 if(p.length<min){const more=GVOC.filter(v=>!p.includes(v)).sort((a,b)=>lvIdx(a.lv)-lvIdx(b.lv));p=p.concat(more.slice(0,min-p.length))}
 return p}
function sayV(t){hush();return say(t).catch(()=>{})}
const stripA=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").toLowerCase();
let gTok=0;

function gamesView(){
 hush();gTok++;onHeard=null;window.scrollTo(0,0);const G=gS(),tot=gTotal();
 app.innerHTML=`<section class="band"><div class="wrap">${gBack()}<h1>Espace jeux</h1><p>Apprends l'espagnol en jouant. Chaque jeu donne jusqu'à 3 étoiles. Ce sont les mêmes jeux que dans l'appli de Jeniffer (elle joue en français) : vous pouvez vous défier en duel.</p>
  <div class="gstat"><span><b>${tot}</b> / ${GM.length*3} étoiles</span><span><b>${G.streak||0}</b> jour${G.streak>1?"s":""} de jeu d'affilée</span>${G.wins?`<span><b>${G.wins}</b> duel${G.wins>1?"s":""} gagné${G.wins>1?"s":""}</span>`:""}</div></div></section>
 <section class="wrap sec">
  <div class="card gduel"><h3 style="margin:0 0 6px">Duel avec Jeniffer</h3><p class="muted" style="margin:0 0 10px">Colle ici son message de défi WhatsApp (avec le code #DUELO) : tu joues au même jeu, en espagnol, et tu dois battre son score.</p>
   ${G.duel?`<p class="fb ok" style="margin:0 0 10px">Défi en attente : <b>${esc(GBY[G.duel.g].ti)}</b>. Jeniffer a fait <b>${G.duel.s}</b> points. <button class="btn" id="gdgo" style="margin-left:6px">Jouer maintenant</button></p>`:""}
   <div class="row" style="margin:0"><input class="inp" id="gdc" placeholder="Colle le message avec #DUELO-…" style="flex:1 1 240px"><button class="btn2" id="gdok">Relever le défi</button></div><p id="gdm" class="muted" style="margin:8px 0 0"></p></div>
  <div class="row" style="margin:18px 0 4px"><b style="margin-right:6px">Niveau des mots :</b>${GLV.map(([k,t])=>`<button class="btn2 glv ${G.lv===k?"on":""}" data-lv="${k}">${t}</button>`).join("")}</div>
  <p class="muted" style="margin:4px 0 0;font-size:14px">${G.lv==="mio"?"Seulement les mots des leçons que tu as faites : ça monte avec toi.":G.lv==="all"?"Tout le vocabulaire de l'appli.":"Les mots des leçons de ce niveau."}</p>
  ${GCAT.map(([c,t])=>`<h2 style="margin:26px 0 10px">${t}</h2><div class="gtools">${GM.filter(g=>g.c===c).map(g=>{const b=G.best[g.id];return `<button class="card gcard" data-g="${g.id}"><h3>${g.ti}</h3><span class="muted">${g.d}</span><span class="gst">${starTxt(gStars(g,b))}${b!=null?` · record ${b}`:""}</span></button>`}).join("")}</div>`).join("")}
 </section>`;
 $("#gbk0").onclick=home;
 app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>startGame(b.dataset.g));
 app.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{G.lv=b.dataset.lv;save();gamesView()});
 if($("#gdgo"))$("#gdgo").onclick=()=>startGame(G.duel.g);
 $("#gdok").onclick=()=>{const m=String($("#gdc").value).match(/DUELO-([a-z]{2})-(\d+)/i);
  if(!m||!GBY[m[1].toLowerCase()]){$("#gdm").textContent="Je ne trouve pas le code #DUELO dans ce message. Colle le message entier de Jeniffer.";return}
  G.duel={g:m[1].toLowerCase(),s:+m[2]};save();startGame(G.duel.g)};
}
function startGame(id){gTok++;onHeard=null;hush();const f={ah:gHang,lr:gScramble,in:gOdd,cr:gTimed,vf:gTF,ll:gRain,oy:gListen,di:gDict,ha:gSpeak,no:gUs}[id];f(GBY[id])}
function gShell(g,sub){window.scrollTo(0,0);const d=gS().duel&&gS().duel.g===g.id?gS().duel:null;
 app.innerHTML=`<section class="wrap sec">${gBack("Jeux")}<span class="tag">${GCAT.find(c=>c[0]===g.c)[1]}</span><h1 style="margin-top:10px">${g.ti}</h1><p class="muted">${g.d}</p>${d?`<p class="fb ok">Duel : Jeniffer a fait <b>${d.s}</b> points. Bats-la !</p>`:""}<div class="ghud"><span>Points : <b id="gsc">0</b></span><span id="ginfo">${sub||""}</span></div><div id="gz"></div></section>`;
 $("#gbk0").onclick=gamesView;return gTok}
const gSet=(s,info)=>{const a=$("#gsc");if(a)a.textContent=s;if(info!=null&&$("#ginfo"))$("#ginfo").innerHTML=info};
const gAlive=t=>t===gTok&&document.body.contains($("#gz"));

function gEnd(g,score){
 const G=gS(),old=G.best[g.id],rec=old==null||score>old;if(rec)G.best[g.id]=score;
 G.plays=(G.plays||0)+1;const td=dayStr();if(G.last!==td){const y=new Date();y.setDate(y.getDate()-1);G.streak=G.last===dayStr(y)?(G.streak||0)+1:1;G.last=td}
 let duel="";if(G.duel&&G.duel.g===g.id){const v=G.duel.s;if(score>v)G.wins=(G.wins||0)+1;duel=score>v?`<div class="fb ok"><b>Duel gagné !</b> Toi : ${score} · Jeniffer : ${v}. Envoie-lui le résultat… gentiment.</div>`:score===v?`<div class="fb ok"><b>Égalité !</b> ${score} partout. Revanche ?</div>`:`<div class="fb ko"><b>Jeniffer gagne cette fois</b> : ${v} contre tes ${score}. Défie-la à nouveau !</div>`;delete G.duel}
 try{addMinutes(1)}catch(e){}save();try{chips()}catch(e){}
 const n=gStars(g,score),msg=`¡Te reto, mi amor! 🎮 « ${GES[g.id]} »: hice ${score} puntos en español. ¿Me ganas en francés? Pega este mensaje en tu app. #DUELO-${g.id}-${score}`;
 $("#gz").innerHTML=`<div class="card gres"><p class="gbig">${starTxt(n)}</p><h2 style="margin:6px 0">${score} point${score>1?"s":""}</h2><p class="muted" style="margin:0">${rec&&old!=null?"Nouveau record !":old!=null?`Ton record : ${old}`:"Premier record enregistré."} · ${g.st.map((x,i)=>`${i+1}★ à ${x}`).join(", ")}</p>
  ${duel}<div class="row"><button class="btn" id="gag">Rejouer</button><a class="btn2 gwa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Défier Jeniffer sur WhatsApp</a><button class="btn2" id="gbk">Autres jeux</button></div></div>`;
 $("#gag").onclick=()=>startGame(g.id);$("#gbk").onclick=gamesView;$("#gz").scrollIntoView({behavior:"smooth",block:"start"})}

/* opciones de varias respuestas */
function gOpts(host,opts,good,cb){host.innerHTML=`<div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;let done=false;
 host.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(done)return;done=true;const i=+b.dataset.i,ok=opts[i]===good;b.classList.add(ok?"ok":"ko");if(!ok)host.querySelectorAll(".opt").forEach(x=>{if(opts[+x.dataset.i]===good)x.classList.add("ok")});cb(ok)})}
const gDistract=(it,pool,key,n)=>shuf(pool.filter(v=>v[key]!==it[key]&&v.fr!==it.fr)).slice(0,n||3).map(v=>v[key]);

/* El ahorcado */
function gHang(g){const t=gShell(g,"");const words=shuf(gPool(10).filter(v=>v.fr.length<=18)).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=words.length)return gEnd(g,score);const w=words[k],guess=new Set();let miss=0;gSet(score,`Mot ${k+1} sur ${words.length}`);
  const letters=[...new Set(stripA(w.fr).replace(/[^a-z]/g,""))];
  const draw=()=>{const shown=[...w.fr].map(ch=>{const b=stripA(ch);return /[a-z]/.test(b)&&!guess.has(b)?"_":ch}).join(" ");const won=letters.every(l=>guess.has(l)),lost=miss>=6;
   $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Indice en français : <b>${esc(w.es)}</b></p><div class="ghang">${hangSVG(miss)}<p class="gword">${esc(shown)}</p></div><p class="muted" style="margin:0 0 8px">Erreurs : ${miss} / 6 · les lettres accentuées comptent sans accent</p>
    ${won||lost?`<div class="fb ${won?"ok":"ko"}"><b>${won?"¡Bravo!":"Perdu pour celui-là !"}</b> Le mot était « ${esc(w.fr)} » (${esc(w.es)}).</div><div class="row"><button class="play" id="gsay">Écouter</button><button class="btn" id="gnx">${k+1<words.length?"Mot suivant":"Voir le résultat"}</button></div>`
    :`<div class="gkeys">${"abcdefghijklmnopqrstuvwxyz".split("").map(l=>`<button class="gk ${guess.has(l)?(letters.includes(l)?"ok":"ko"):""}" data-k="${l}" ${guess.has(l)?"disabled":""}>${l}</button>`).join("")}</div>`}</div>`;
   
   if(won||lost){if(won&&!draw.c){draw.c=1;score++;gSet(score)}$("#gsay").onclick=()=>sayV(w.fr);$("#gnx").onclick=()=>{k++;next()};if(won)sayV(w.fr);return}
   $("#gz").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{guess.add(b.dataset.k);if(!letters.includes(b.dataset.k))miss++;draw()})};draw()};next()}
function hangSVG(m){const p=['<line x1="10" y1="118" x2="90" y2="118"/>','<line x1="30" y1="118" x2="30" y2="10"/><line x1="30" y1="10" x2="75" y2="10"/><line x1="75" y1="10" x2="75" y2="24"/>','<circle cx="75" cy="34" r="10"/>','<line x1="75" y1="44" x2="75" y2="76"/>','<line x1="75" y1="52" x2="60" y2="66"/><line x1="75" y1="52" x2="90" y2="66"/>','<line x1="75" y1="76" x2="62" y2="98"/><line x1="75" y1="76" x2="88" y2="98"/>'];
 return `<svg viewBox="0 0 100 124" width="110" height="136" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true">${p.slice(0,m).join("")}</svg>`}

/* Letras revueltas */
function gScramble(g){const t=gShell(g,"");const words=shuf(gPool(10).filter(v=>v.fr.replace(/[^\p{L}]/gu,"").length>=3&&v.fr.length<=14)).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=words.length)return gEnd(g,score);const w=words[k],chars=[...w.fr];gSet(score,`Mot ${k+1} sur ${words.length}`);
  const idx=chars.map((c,i)=>i).filter(i=>/\p{L}/u.test(chars[i]));let tiles=shuf(idx);if(tiles.join()===idx.join())tiles=tiles.reverse();let pick=[],hint=false;
  const draw=(res)=>{const built=chars.map((c,i)=>/\p{L}/u.test(c)?null:c);let p=0;const out=chars.map((c,i)=>/\p{L}/u.test(c)?(pick[p]!=null?chars[pick[p++]]:"_"):c);
   $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">En français : <b>${esc(w.es)}</b>${hint?` · commence par « ${esc(chars[idx[0]])} »`:""}</p><p class="gword">${esc(out.join(" "))}</p>
    ${res?`<div class="fb ${res==="ok"?"ok":"ko"}"><b>${res==="ok"?"¡Exacto!":"Pas tout à fait"}</b> « ${esc(w.fr)} »</div><div class="row"><button class="play" id="gsay">Écouter</button><button class="btn" id="gnx">${k+1<words.length?"Suivant":"Voir le résultat"}</button></div>`
    :`<div class="gkeys">${tiles.map((ti,j)=>`<button class="gk gt" data-j="${j}" ${pick.includes(ti)?"disabled":""}>${esc(chars[ti])}</button>`).join("")}</div><div class="row"><button class="btn2" id="gun">Effacer</button><button class="btn2" id="ghi" ${hint?"disabled":""}>Indice</button><button class="btn2" id="gsk">Passer</button></div>`}</div>`;
   
   if(res){$("#gsay").onclick=()=>sayV(w.fr);$("#gnx").onclick=()=>{k++;next()};return}
   $("#gz").querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{pick.push(tiles[+b.dataset.j]);if(pick.length===idx.length){const ok=stripA(pick.map(i=>chars[i]).join(""))===stripA(idx.map(i=>chars[i]).join(""));if(ok){score++;gSet(score);sayV(w.fr)}draw(ok?"ok":"ko")}else draw()});
   $("#gun").onclick=()=>{pick.pop();draw()};$("#ghi").onclick=()=>{hint=true;draw()};$("#gsk").onclick=()=>draw("ko")};draw()};next()}

/* El intruso */
function gOdd(g){const t=gShell(g,"");let k=0,score=0;
 const groups=LS.map(L=>({L,v:GVOC.filter(v=>v.l===L.id)})).filter(x=>x.v.length>=3);const mine=gPool(12).map(v=>v.l);
 let cand=groups.filter(x=>mine.includes(x.L.id));if(cand.length<3)cand=groups.slice(0,6);
 const next=()=>{if(!gAlive(t))return;if(k>=g.max)return gEnd(g,score);gSet(score,`Manche ${k+1} sur ${g.max}`);
  const G1=cand[Math.floor(Math.random()*cand.length)],other=shuf(groups.filter(x=>x.L.id!==G1.L.id))[0];const three=shuf(G1.v).slice(0,3),odd=shuf(other.v)[0];const opts=shuf([...three.map(v=>v.fr),odd.fr]);
  $("#gz").innerHTML=`<div class="card"><p class="q">Lequel ne va pas avec les autres ?</p><div id="go"></div><div id="gfb"></div></div>`;
  gOpts($("#go"),opts,odd.fr,ok=>{if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"Bien vu !":"Presque !"}</b> ${three.map(v=>`« ${esc(v.fr)} » (${esc(v.es)})`).join(", ")} sont de la leçon « ${esc(G1.L.ti)} ». L'intrus : « ${esc(odd.fr)} » (${esc(odd.es)}).</div><div class="row"><button class="btn" id="gnx">${k+1<g.max?"Suivant":"Voir le résultat"}</button></div>`;$("#gnx").onclick=()=>{k++;next()}})};next()}

/* Contrarreloj */
function gTimed(g){const t=gShell(g,"60 s");const pool=gPool(12);let score=0,end=Date.now()+60000,last=null;
 const tick=()=>{if(!gAlive(t))return;const s=Math.max(0,Math.ceil((end-Date.now())/1000));gSet(score,`<b>${s}</b> s`);if(s<=0)return gEnd(g,score);setTimeout(tick,250)};
 const next=()=>{if(!gAlive(t)||Date.now()>=end)return;let it;do{it=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&it===last);last=it;
  $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Comment dit-on en espagnol ?</p><p class="gword">${esc(it.es)}</p><div id="go"></div></div>`;
  gOpts($("#go"),shuf([it.fr,...gDistract(it,pool,"fr")]),it.fr,ok=>{if(ok){score++;gSet(score)}else end-=2000;setTimeout(next,ok?250:700)})};
 next();tick()}

/* Verdadero o falso */
function gTF(g){const t=gShell(g,"45 s");const pool=gPool(12);let score=0,end=Date.now()+45000;
 const tick=()=>{if(!gAlive(t))return;const s=Math.max(0,Math.ceil((end-Date.now())/1000));gSet(score,`<b>${s}</b> s`);if(s<=0)return gEnd(g,score);setTimeout(tick,250)};
 const next=()=>{if(!gAlive(t)||Date.now()>=end)return;const it=pool[Math.floor(Math.random()*pool.length)],tr=Math.random()<.5,es=tr?it.es:(shuf(pool.filter(v=>v.es!==it.es))[0]||it).es,truth=es===it.es;
  $("#gz").innerHTML=`<div class="card" style="text-align:center"><p class="gword" style="margin-bottom:2px">${esc(it.fr)}</p><p style="font-size:22px;margin:0 0 16px">= ${esc(es)} ?</p><div class="row" style="justify-content:center"><button class="btn gbig2" data-a="1">Vrai</button><button class="btn2 gbig2" data-a="0">Faux</button></div><div id="gfb" style="min-height:30px"></div></div>`;
  $("#gz").querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const ok=(b.dataset.a==="1")===truth;if(ok){score++;gSet(score)}else end-=1500;$("#gfb").innerHTML=`<p style="margin:10px 0 0;font-weight:800;color:var(--${ok?"ok":"red"})">${ok?"✓":"✗ "+esc(it.fr)+" = "+esc(it.es)}</p>`;$("#gz").querySelectorAll("[data-a]").forEach(x=>x.disabled=true);setTimeout(next,ok?300:900)})};
 next();tick()}

/* Lluvia de palabras */
function gRain(g){const t=gShell(g,"❤️❤️❤️");const pool=gPool(12);let score=0,lives=3,target=null,drops=[],last=performance.now(),spawnT=0;
 $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Attrape le mot espagnol qui veut dire :</p><p class="gword" id="gtg"></p><div class="grain" id="gra"></div></div>`;
 const area=$("#gra");const newTarget=()=>{target=pool[Math.floor(Math.random()*pool.length)];$("#gtg").textContent=target.es};newTarget();
 const hearts=()=>gSet(score,"❤️".repeat(lives)+"🤍".repeat(3-lives));
 const lose=()=>{lives--;hearts();area.classList.add("hit");setTimeout(()=>area.classList.remove("hit"),250);if(lives<=0){drops.forEach(d=>d.el.remove());gEnd(g,score);return true}return false};
 const spawn=()=>{const good=!drops.some(d=>d.it===target)||Math.random()<.25,it=good?target:shuf(pool.filter(v=>v!==target))[0]||target;const el=document.createElement("button");el.className="gdrop";el.textContent=it.fr;area.appendChild(el);
  const W=area.clientWidth,w=el.offsetWidth;const d={el,it,x:Math.random()*Math.max(1,W-w),y:-40};el.style.left=d.x+"px";drops.push(d);
  el.onclick=()=>{if(d.it===target){score++;hearts();sayV(d.it.fr);el.classList.add("ok");drops=drops.filter(z=>z!==d);setTimeout(()=>el.remove(),200);newTarget()}else{el.classList.add("ko");lose()}}};
 const loop=now=>{if(!gAlive(t)||lives<=0)return;const dt=Math.min(.05,(now-last)/1000);last=now;const H=area.clientHeight,sp=38+score*3.2;spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.9,2.2-score*.06)}
  for(const d of drops.slice()){d.y+=sp*dt;d.el.style.transform=`translateY(${d.y}px)`;if(d.y>H-10){d.el.remove();drops=drops.filter(z=>z!==d);if(d.it===target){if(lose())return;newTarget()}}}
  requestAnimationFrame(loop)};hearts();requestAnimationFrame(loop)}

/* Escucha y elige */
function gListen(g){const t=gShell(g,"");const pool=gPool(12);const items=shuf(pool).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`${k+1} sur ${items.length}`);
  $("#gz").innerHTML=`<div class="card"><p class="q">Écoute : quel mot entends-tu ?</p><div class="row" style="margin:0 0 14px"><button class="play" id="gpl">Réécouter</button></div><div id="go"></div><div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(it.fr);sayV(it.fr);
  const sims=shuf(pool.filter(v=>v.fr!==it.fr).sort((a,b)=>Math.abs(a.fr.length-it.fr.length)-Math.abs(b.fr.length-it.fr.length)).slice(0,8)).slice(0,3).map(v=>v.fr);
  gOpts($("#go"),shuf([it.fr,...sims]),it.fr,ok=>{if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Muy bien!":"C'était un autre"}</b> « ${esc(it.fr)} » = ${esc(it.es)}</div><div class="row"><button class="btn" id="gnx">${k+1<items.length?"Suivant":"Voir le résultat"}</button></div>`;$("#gnx").onclick=()=>{k++;next()}})};next()}

/* Dictado */
function gDict(g){const t=gShell(g,"");const items=shuf(gPool(12)).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`${k+1} sur ${items.length}`);
  $("#gz").innerHTML=`<div class="card"><p class="q">Écris ce que tu entends</p><div class="row" style="margin:0 0 14px"><button class="play" id="gpl">Réécouter</button><span class="muted">Indice : ${esc(it.es)}</span></div><input class="inp" id="gin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris en espagnol"><div class="row"><button class="btn" id="gck">Vérifier</button></div><div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(it.fr);sayV(it.fr);const inp=$("#gin");inp.focus();
  const check=()=>{const a=gLow(inp.value),b=gLow(it.fr),ok=a===b,near=!ok&&stripA(a)===stripA(b);if(ok||near){score++;gSet(score)}inp.disabled=true;
   $("#gfb").innerHTML=`<div class="fb ${ok||near?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Perfecto!":near?"Bien ! Attention aux accents":"Presque"}</b> Ça s'écrit « ${esc(it.fr)} ».</div><div class="row"><button class="btn" id="gnx">${k+1<items.length?"Suivant":"Voir le résultat"}</button></div>`;$("#gck").remove();$("#gnx").onclick=()=>{k++;next()};$("#gnx").focus()};
  $("#gck").onclick=check;inp.onkeydown=e=>{if(e.key==="Enter"&&!inp.disabled)check()}};next()}

/* Dilo en voz alta */
function gSpeak(g){const t=gShell(g,"");const items=shuf(gPool(12)).slice(0,g.max);let k=0,score=0;const mic=(!!dict&&!S.noMic);
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`${k+1} sur ${items.length}`);let txt="",on=false,done=false;
  const fin=(ok,note)=>{if(done)return;done=true;onHeard=null;if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Muy bien!":"Tu réessaieras la prochaine fois"}</b> ${note||""}</div><div class="row"><button class="btn" id="gnx">${k+1<items.length?"Suivant":"Voir le résultat"}</button></div>`;$("#gnx").onclick=()=>{k++;next()}};
  $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Dis en espagnol :</p><p class="gword">${esc(it.fr)}</p><p class="muted" style="margin:-6px 0 12px">${esc(it.es)}</p><div class="row" style="margin:0 0 10px"><button class="play" id="gpl">Écouter le modèle</button></div>
   ${mic?`<button class="rec" id="grc">Parler</button><p class="heard" id="ghd"></p><div class="row"><button class="btn2" id="gok">Vérifier</button></div>`:`<p class="muted">Pas de micro : écoute, répète à voix haute et dis si tu as réussi.</p><div class="row"><button class="btn" id="gy">J'ai réussi</button><button class="btn2" id="gn">Pas encore</button></div>`}<div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(it.fr);
  if(!mic){$("#gy").onclick=()=>fin(true,"");$("#gn").onclick=()=>fin(false,"");return}
  const rb=$("#grc"),hd=$("#ghd");
  const judge=()=>{if(!txt){hd.textContent="Je ne t'ai pas entendu. Touche « Parler » et dis le mot.";return}const s=gSim(it.fr,txt);fin(s>=.6,`J'ai entendu « ${esc(txt)} ».`)};
  onHeard={part:p=>{hd.textContent=(txt+" "+p).trim()},fin:f=>{txt=(txt+" "+f).trim();hd.textContent=txt},state:s=>{on=s==="listening";rb.classList.toggle("on",on);rb.textContent=on?"Je t'écoute… (touche pour arrêter)":"Parler";if(!on&&txt&&!done)judge()}};
  rb.onclick=()=>{if(on){dict.stop().catch(()=>{});return}hush();txt="";hd.textContent="";dict.start().catch(e=>{if(String(e&&e.code||e).includes("not_granted")){S.noMic=true;save();hd.textContent="Micro refusé : utilise le mode sans micro."}})};
  $("#gok").onclick=async()=>{if(on){try{await dict.stop()}catch(e){}}judge()}};next()}

/* Quiz Nous deux */
function gUs(g){const t=gShell(g,"");const qs=shuf(GNOS).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=qs.length)return gEnd(g,score);const q=qs[k];gSet(score,`Question ${k+1} sur ${qs.length}`);
  $("#gz").innerHTML=`<div class="card"><p class="q" style="margin-bottom:2px">${esc(q.q)}</p><p class="muted" style="margin:0 0 10px">${esc(q.es)} <button class="play" id="gpl" style="margin-left:6px">Écouter</button></p><div id="go"></div><div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(q.q);
  gOpts($("#go"),shuf(q.o),q.o[0],ok=>{if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Exacto!":"Non !"}</b> ${esc(q.o[0])}. ${esc(q.x)}</div><div class="row"><button class="play" id="gpa">Écouter la réponse</button><button class="btn" id="gnx">${k+1<qs.length?"Suivant":"Voir le résultat"}</button></div>`;$("#gpa").onclick=()=>sayV(q.o[0]);$("#gnx").onclick=()=>{k++;next()}})};next()}


 return gamesView;
}};
