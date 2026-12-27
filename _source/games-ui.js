/* ---------- ESPACIO DE JUEGOS ---------- */
const GCAT=[["pal","Palabras"],["rap","Rapidez"],["oid","Oído y voz"],["nos","Nosotros"]];
const GM=[
 {id:"ah",c:"pal",ti:"El ahorcado",d:"Adivina la palabra francesa letra por letra antes de que se complete el dibujo.",st:[2,4,6],max:6},
 {id:"lr",c:"pal",ti:"Letras revueltas",d:"Las letras están mezcladas: ordénalas para formar la palabra.",st:[3,6,8],max:8},
 {id:"in",c:"pal",ti:"El intruso",d:"Tres palabras van juntas y una no. ¡Encuéntrala!",st:[3,6,8],max:8},
 {id:"cr",c:"rap",ti:"Contrarreloj",d:"60 segundos para traducir todas las palabras que puedas.",st:[8,15,22]},
 {id:"vf",c:"rap",ti:"¿Verdadero o falso?",d:"45 segundos: ¿la traducción es correcta? Responde rapidísimo.",st:[10,18,26]},
 {id:"ll",c:"rap",ti:"Lluvia de palabras",d:"Caen palabras en francés: atrapa la que corresponde antes de que toque el suelo.",st:[6,14,24]},
 {id:"oy",c:"oid",ti:"Escucha y elige",d:"Escucha la palabra (con la voz de Vincent cuando existe) y elige cómo se escribe.",st:[3,6,8],max:8},
 {id:"di",c:"oid",ti:"Dictado",d:"Escucha y escribe la palabra en francés.",st:[3,6,8],max:8},
 {id:"ha",c:"oid",ti:"Dilo en voz alta",d:"Lee la palabra en voz alta: el micrófono comprueba tu pronunciación.",st:[3,6,8],max:8},
 {id:"no",c:"nos",ti:"Quiz « Nous deux »",d:"Preguntas en francés sobre Vincent, tú, Boston, Bretaña y Loja.",st:[4,7,10],max:10}];
const GBY=Object.fromEntries(GM.map(g=>[g.id,g]));
const GLV=[["mio","Mi nivel"],["A1","Fácil"],["A2","Medio"],["B","Difícil"],["all","Todo"]];
const GSUR=[
 {n:3,fr:"Trois étoiles déjà ! Tu joues aussi bien que tu danses.",es:"¡Ya tres estrellas! Juegas tan bien como bailas."},
 {n:8,fr:"Huit étoiles, mon cœur. Je suis fier de toi.",es:"Ocho estrellas, mi corazón. Estoy orgulloso de ti."},
 {n:13,fr:"Treize étoiles ! Bientôt, c'est toi qui vas me corriger en français.",es:"¡Trece estrellas! Pronto serás tú quien me corrija en francés."},
 {n:18,fr:"Dix-huit étoiles. Tu mérites une crêpe au caramel au beurre salé, je te la prépare.",es:"Dieciocho estrellas. Te mereces una crepa de caramelo con mantequilla salada: yo te la preparo."},
 {n:24,fr:"Vingt-quatre étoiles… Tu es ma championne, babe.",es:"Veinticuatro estrellas… Eres mi campeona, babe."},
 {n:30,fr:"Trente étoiles, mi amor ! Ton prix : un dîner en amoureux, et c'est toi qui commandes en français.",es:"¡Treinta estrellas, mi amor! Tu premio: una cena romántica, y tú pides en francés."}];
const GNOS=[
 {q:"Où est-ce qu'on s'est rencontrés ?",es:"¿Dónde nos conocimos?",o:["À Boston","À Paris","À Quito","À Rennes"],x:"En Boston, ¡el comienzo de todo!"},
 {q:"Quand est-ce qu'on s'est rencontrés ?",es:"¿Cuándo nos conocimos?",o:["Le 14 décembre 2025","Le 14 février 2025","Le 26 janvier 2026","Le 9 février 2025"],x:"El 14 de diciembre de 2025. Por eso cada 14 es especial."},
 {q:"Où habite Vincent ?",es:"¿Dónde vive Vincent?",o:["À Guichen, en Bretagne","À Paris","À Lyon","À Marseille"],x:"En Guichen, un pueblo de Bretaña."},
 {q:"D'où vient Jeniffer ?",es:"¿De dónde es Jeniffer?",o:["De Loja, en Équateur","De Quito","De Guayaquil","De Cuenca"],x:"De Loja: « je viens de Loja ».",},
 {q:"L'anniversaire de Jeniffer, c'est quand ?",es:"¿Cuándo es el cumpleaños de Jeniffer?",o:["Le 26 janvier","Le 9 février","Le 14 décembre","Le 1er mai"],x:"El 26 de enero: « le vingt-six janvier »."},
 {q:"L'anniversaire de Vincent, c'est quand ?",es:"¿Cuándo es el cumpleaños de Vincent?",o:["Le 9 février","Le 26 janvier","Le 14 juillet","Le 25 décembre"],x:"El 9 de febrero: « le neuf février »."},
 {q:"Comment Vincent appelle Jeniffer ?",es:"¿Cómo llama Vincent a Jeniffer?",o:["Mon cœur, babe et mi amor","Madame","Mon ami","Mademoiselle"],x:"¡En tres idiomas!"},
 {q:"Quelle est la grande ville près de Guichen ?",es:"¿Cuál es la ciudad grande cerca de Guichen?",o:["Rennes","Nantes","Lille","Bordeaux"],x:"Rennes, la capital de Bretaña, está a unos 20 km."},
 {q:"Quelle est la spécialité de la Bretagne ?",es:"¿Cuál es la especialidad de Bretaña?",o:["Les crêpes et les galettes","La paella","Les tacos","Le ceviche"],x:"Crêpes dulces y galettes saladas de trigo sarraceno."},
 {q:"Qu'est-ce qu'on boit avec les crêpes en Bretagne ?",es:"¿Qué se toma con las crêpes en Bretaña?",o:["Du cidre","De la tequila","Du saké","Du thé glacé"],x:"Sidra, servida en una taza: « une bolée de cidre »."},
 {q:"Comment s'appelle le drapeau breton ?",es:"¿Cómo se llama la bandera bretona?",o:["Le Gwenn-ha-Du","Le Tricolore","L'Union Jack","La Senyera"],x:"Gwenn-ha-Du significa « blanco y negro » en bretón."},
 {q:"Quel gâteau breton est plein de beurre ?",es:"¿Qué pastel bretón está lleno de mantequilla?",o:["Le kouign-amann","Le tiramisu","Le brownie","Le tres leches"],x:"Kouign-amann: « pastel de mantequilla » en bretón."},
 {q:"Quel monument célèbre est près de la Bretagne ?",es:"¿Qué monumento famoso está cerca de Bretaña?",o:["Le Mont-Saint-Michel","La tour Eiffel","Le pont du Gard","Le château de Versailles"],x:"El Mont-Saint-Michel, en la frontera entre Bretaña y Normandía."},
 {q:"Loja est surnommée…",es:"Loja es conocida como…",o:["La capitale musicale de l'Équateur","La ville du surf","La ville des volcans","La capitale du chocolat"],x:"¡La capital musical del Ecuador!"},
 {q:"Vilcabamba, près de Loja, est célèbre pour…",es:"Vilcabamba, cerca de Loja, es famosa por…",o:["La longévité de ses habitants","Ses plages","Sa neige","Ses gratte-ciel"],x:"El « valle de la longevidad »."},
 {q:"Quelle est la capitale de l'Équateur ?",es:"¿Cuál es la capital de Ecuador?",o:["Quito","Loja","Guayaquil","Lima"],x:"Quito."},
 {q:"En hiver, quel est le décalage horaire entre Guichen et Loja ?",es:"En invierno, ¿cuál es la diferencia horaria entre Guichen y Loja?",o:["Six heures","Deux heures","Dix heures","Une heure"],x:"Seis horas en invierno (siete en verano)."},
 {q:"En hiver, quand il est midi à Guichen, quelle heure est-il à Loja ?",es:"En invierno, cuando es mediodía en Guichen, ¿qué hora es en Loja?",o:["Six heures du matin","Six heures du soir","Midi","Minuit"],x:"Las seis de la mañana: Loja va seis horas atrás."},
 {q:"Nos surnoms sont en combien de langues ?",es:"¿En cuántos idiomas son nuestros apodos?",o:["Trois","Deux","Une","Cinq"],x:"Francés, inglés y español."},
 {q:"Quelle langue apprend Vincent ?",es:"¿Qué idioma aprende Vincent?",o:["L'espagnol","L'allemand","Le chinois","L'italien"],x:"¡El español, para hablar con tu familia!"},
 {q:"Le 14 février, en France, c'est…",es:"El 14 de febrero, en Francia, es…",o:["La Saint-Valentin","La fête nationale","Noël","La Toussaint"],x:"San Valentín, el día de los enamorados."},
 {q:"Le 6 janvier, en France, on mange…",es:"El 6 de enero, en Francia, se come…",o:["La galette des rois","La bûche de Noël","Des crêpes","Des œufs en chocolat"],x:"La galette des rois, con una figurita escondida."},
 {q:"Le 14 juillet, en France, c'est…",es:"El 14 de julio, en Francia, es…",o:["La fête nationale","La fête des mères","Le jour de l'An","La rentrée"],x:"La fiesta nacional, con fuegos artificiales."},
 {q:"Notre premier anniversaire, c'était en quel mois ?",es:"¿En qué mes fue nuestro primer aniversario?",o:["En décembre","En février","En janvier","En juillet"],x:"En diciembre: el 14 de diciembre de 2026."}];

function gS(){S.games=S.games||{best:{},plays:0,streak:0,last:"",sur:[],lv:"mio"};return S.games}
const gStars=(g,s)=>s==null?0:g.st.filter(x=>s>=x).length;
const gTotal=()=>GM.reduce((t,g)=>t+gStars(g,gS().best[g.id]),0);
const starTxt=n=>"★".repeat(n)+"☆".repeat(3-n);
const GVOC=(()=>{const a=[],seen=new Set();LS.forEach(L=>{[...(L.voc||[]),...(((typeof EXTRA!=="undefined"&&EXTRA[L.id])||{}).voc||[])].forEach(v=>{if(!v||!v[0]||seen.has(v[0]))return;seen.add(v[0]);a.push({fr:v[0],es:v[1],l:L.id,lv:L.l})})});return a})();
function gPool(min){min=min||12;const lv=gS().lv||"mio";let p;
 if(lv==="mio"){const r=recLesson();p=GVOC.filter(v=>S.done[v.l]||(r&&v.l===r.id))}
 else if(lv==="all")p=GVOC.slice();
 else if(lv==="B")p=GVOC.filter(v=>v.lv==="B1"||v.lv==="B2");
 else p=GVOC.filter(v=>v.lv===lv);
 if(p.length<min){const more=GVOC.filter(v=>!p.includes(v)).sort((a,b)=>lvIdx(a.lv)-lvIdx(b.lv));p=p.concat(more.slice(0,min-p.length))}
 return p}
function sayV(t){hush();return hasV(t)?playV(t):say(t,"fr").catch(()=>{})}
const stripA=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").toLowerCase();
let gTok=0;

function gamesView(){
 hush();gTok++;onHeard=null;window.scrollTo(0,0);theme("ec");const G=gS(),tot=gTotal(),nx=GSUR.find(x=>tot<x.n);
 app.innerHTML=`<section class="band"><div class="wrap">${back()}<h1>Espacio de juegos</h1><p>Aprende francés jugando. Cada juego da hasta 3 estrellas, y algunas estrellas desbloquean sorpresas de Vincent.</p>
  <div class="gstat"><span><b>${tot}</b> / ${GM.length*3} estrellas</span><span><b>${G.streak||0}</b> día${G.streak===1?"":"s"} seguidos jugando</span><span>${nx?`Próxima sorpresa con <b>${nx.n}</b> estrellas`:"¡Todas las sorpresas abiertas!"}</span></div></div></section>
 <section class="wrap sec">
  <div class="card gduel"><h3 style="margin:0 0 6px">Duelo con Vincent</h3><p class="muted" style="margin:0 0 10px">Vincent juega a los mismos juegos en español. Pega aquí su mensaje de reto de WhatsApp para aceptar el duelo.</p>
   ${G.duel?`<p class="fb ok" style="margin:0 0 10px">Reto pendiente: <b>${esc(GBY[G.duel.g].ti)}</b>. Vincent hizo <b>${G.duel.s}</b> puntos. <button class="btn" id="gdgo" style="margin-left:6px">Jugar ahora</button></p>`:""}
   <div class="row" style="margin:0"><input class="inp" id="gdc" placeholder="Pega el mensaje con #DUELO-…" style="flex:1 1 240px"><button class="btn2" id="gdok">Aceptar el reto</button></div><p id="gdm" class="muted" style="margin:8px 0 0"></p></div>
  <div class="row" style="margin:18px 0 4px"><b style="margin-right:6px">Nivel de las palabras:</b>${GLV.map(([k,t])=>`<button class="btn2 glv ${G.lv===k?"on":""}" data-lv="${k}">${t}</button>`).join("")}</div>
  <p class="muted" style="margin:4px 0 0;font-size:14px">${G.lv==="mio"?"Solo las palabras de las lecciones que ya hiciste: sube contigo.":G.lv==="all"?"Todo el vocabulario de la aplicación.":"Palabras de las lecciones de ese nivel."}</p>
  ${GCAT.map(([c,t])=>`<h2 style="margin:26px 0 10px">${t}</h2><div class="tools">${GM.filter(g=>g.c===c).map(g=>{const b=G.best[g.id];return `<button class="card tl gmcard" data-g="${g.id}"><h3>${g.ti}</h3><span class="muted">${g.d}</span><span class="gst">${starTxt(gStars(g,b))}${b!=null?` · récord ${b}`:""}</span></button>`}).join("")}${c==="pal"?`<button class="card tl gcard" id="gmem"><h3>Juego de memoria</h3><span class="muted">Encuentra las parejas francés–español.</span></button>`:""}</div>`).join("")}
  <h2 style="margin:30px 0 10px">Sorpresas de Vincent</h2><div class="tools">${GSUR.map((x,i)=>tot>=x.n?`<div class="card"><span class="tag" style="background:var(--rose);color:#fff">${x.n} estrellas</span><p class="cq" style="margin:10px 0 2px">${esc(x.fr)}</p><p class="muted" style="margin:0 0 10px">${esc(x.es)}</p><button class="play" data-sv="${i}">Escuchar</button>${vBtn(x.fr)}</div>`:`<div class="card" style="opacity:.6"><h3 style="margin:0">🔒 Sorpresa ${i+1}</h3><p class="muted" style="margin:6px 0 0">Se abre con ${x.n} estrellas.</p></div>`).join("")}</div>
 </section>`;
 bindBack();bindV(app);
 app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>startGame(b.dataset.g));
 $("#gmem").onclick=memory;
 app.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{G.lv=b.dataset.lv;save();gamesView()});
 app.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>sayV(GSUR[+b.dataset.sv].fr));
 if($("#gdgo"))$("#gdgo").onclick=()=>startGame(G.duel.g);
 $("#gdok").onclick=()=>{const m=String($("#gdc").value).match(/DUELO-([a-z]{2})-(\d+)/i);
  if(!m||!GBY[m[1].toLowerCase()]){$("#gdm").textContent="No encuentro el código #DUELO en ese mensaje. Pega el mensaje completo de Vincent.";return}
  G.duel={g:m[1].toLowerCase(),s:+m[2]};save();startGame(G.duel.g)};
}
function startGame(id){gTok++;onHeard=null;hush();const f={ah:gHang,lr:gScramble,in:gOdd,cr:gTimed,vf:gTF,ll:gRain,oy:gListen,di:gDict,ha:gSpeak,no:gUs}[id];f(GBY[id])}
function gShell(g,sub){window.scrollTo(0,0);theme("ec");const d=gS().duel&&gS().duel.g===g.id?gS().duel:null;
 app.innerHTML=`<section class="wrap sec">${back().replace("Volver","Juegos")}<span class="tag">${GCAT.find(c=>c[0]===g.c)[1]}</span><h1 style="margin-top:10px">${g.ti}</h1><p class="muted">${g.d}</p>${d?`<p class="fb ok">Duelo: Vincent hizo <b>${d.s}</b> puntos. ¡Supéralo!</p>`:""}<div class="ghud"><span>Puntos: <b id="gsc">0</b></span><span id="ginfo">${sub||""}</span></div><div id="gz"></div></section>`;
 $("#bk").onclick=gamesView;return gTok}
const gSet=(s,info)=>{const a=$("#gsc");if(a)a.textContent=s;if(info!=null&&$("#ginfo"))$("#ginfo").innerHTML=info};
const gAlive=t=>t===gTok&&document.body.contains($("#gz"));

function gEnd(g,score){
 const G=gS(),before=gTotal(),old=G.best[g.id],rec=old==null||score>old;if(rec)G.best[g.id]=score;
 G.plays=(G.plays||0)+1;const td=dayStr();if(G.last!==td){const y=new Date();y.setDate(y.getDate()-1);G.streak=G.last===dayStr(y)?(G.streak||0)+1:1;G.last=td}
 const after=gTotal(),news=GSUR.filter(x=>before<x.n&&after>=x.n);
 let duel="";if(G.duel&&G.duel.g===g.id){const v=G.duel.s;duel=score>v?`<div class="fb ok"><b>¡Ganaste el duelo!</b> Tú: ${score} · Vincent: ${v}. Mándale el resultado para que se ponga celoso.</div>`:score===v?`<div class="fb ok"><b>¡Empate!</b> ${score} a ${v}. Habrá revancha.</div>`:`<div class="fb ko"><b>Vincent gana esta vez</b>: ${v} contra tus ${score}. ¡Retalo otra vez!</div>`;delete G.duel}
 try{addMinutes(1)}catch(e){}save();try{chips()}catch(e){}
 const n=gStars(g,score),msg=`¡Te reto, mon cœur! 🎮 « ${g.ti} »: hice ${score} puntos en francés. ¿Me ganas en español? Pega este mensaje en tu app. #DUELO-${g.id}-${score}`;
 $("#gz").innerHTML=`<div class="card gres"><p class="gbig">${starTxt(n)}</p><h2 style="margin:6px 0">${score} punto${score===1?"":"s"}</h2><p class="muted" style="margin:0">${rec&&old!=null?"¡Nuevo récord!":old!=null?`Tu récord: ${old}`:"Primer récord registrado."}${g.st?` · ${g.st.map((x,i)=>`${i+1}★ con ${x}`).join(", ")}`:""}</p>
  ${duel}${news.map(x=>`<div class="card" style="border-color:var(--rose);margin-top:14px"><span class="tag" style="background:var(--rose);color:#fff">¡Sorpresa de Vincent desbloqueada!</span><p class="cq" style="margin:10px 0 2px">${esc(x.fr)}</p><p class="muted" style="margin:0 0 10px">${esc(x.es)}</p><button class="play" data-sx="${esc(x.fr)}">Escuchar</button>${vBtn(x.fr)}</div>`).join("")}
  <div class="row"><button class="btn" id="gag">Jugar otra vez</button><a class="btn2" style="text-decoration:none;display:inline-flex;align-items:center" href="${waLink(msg)}" target="_blank" rel="noopener">Retar a Vincent por WhatsApp</a><button class="btn2" id="gbk">Otros juegos</button></div></div>`;
 bindV($("#gz"));$("#gz").querySelectorAll("[data-sx]").forEach(b=>b.onclick=()=>sayV(b.dataset.sx));
 $("#gag").onclick=()=>startGame(g.id);$("#gbk").onclick=gamesView;$("#gz").scrollIntoView({behavior:"smooth",block:"start"})}

/* opciones de varias respuestas */
function gOpts(host,opts,good,cb){host.innerHTML=`<div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;let done=false;
 host.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(done)return;done=true;const i=+b.dataset.i,ok=opts[i]===good;b.classList.add(ok?"ok":"ko");if(!ok)host.querySelectorAll(".opt").forEach(x=>{if(opts[+x.dataset.i]===good)x.classList.add("ok")});cb(ok)})}
const gDistract=(it,pool,key,n)=>shuf(pool.filter(v=>v[key]!==it[key]&&v.fr!==it.fr)).slice(0,n||3).map(v=>v[key]);

/* El ahorcado */
function gHang(g){const t=gShell(g,"");const words=shuf(gPool(10).filter(v=>v.fr.length<=18)).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=words.length)return gEnd(g,score);const w=words[k],guess=new Set();let miss=0;gSet(score,`Palabra ${k+1} de ${words.length}`);
  const letters=[...new Set(stripA(w.fr).replace(/[^a-z]/g,""))];
  const draw=()=>{const shown=[...w.fr].map(ch=>{const b=stripA(ch);return /[a-z]/.test(b)&&!guess.has(b)?"_":ch}).join(" ");const won=letters.every(l=>guess.has(l)),lost=miss>=6;
   $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Pista en español: <b>${esc(w.es)}</b></p><div class="ghang">${hangSVG(miss)}<p class="gword">${esc(shown)}</p></div><p class="muted" style="margin:0 0 8px">Errores: ${miss} / 6 · las letras con tilde valen sin tilde</p>
    ${won||lost?`<div class="fb ${won?"ok":"ko"}"><b>${won?"¡Bravo!":"¡Perdiste esta!"}</b> La palabra era « ${esc(w.fr)} » (${esc(w.es)}).</div><div class="row"><button class="play" id="gsay">Escuchar</button>${vBtn(w.fr)}<button class="btn" id="gnx">${k+1<words.length?"Siguiente palabra":"Ver resultado"}</button></div>`
    :`<div class="gkeys">${"abcdefghijklmnopqrstuvwxyz".split("").map(l=>`<button class="gk ${guess.has(l)?(letters.includes(l)?"ok":"ko"):""}" data-k="${l}" ${guess.has(l)?"disabled":""}>${l}</button>`).join("")}</div>`}</div>`;
   bindV($("#gz"));
   if(won||lost){if(won&&!draw.c){draw.c=1;score++;gSet(score)}$("#gsay").onclick=()=>sayV(w.fr);$("#gnx").onclick=()=>{k++;next()};if(won)sayV(w.fr);return}
   $("#gz").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{guess.add(b.dataset.k);if(!letters.includes(b.dataset.k))miss++;draw()})};draw()};next()}
function hangSVG(m){const p=['<line x1="10" y1="118" x2="90" y2="118"/>','<line x1="30" y1="118" x2="30" y2="10"/><line x1="30" y1="10" x2="75" y2="10"/><line x1="75" y1="10" x2="75" y2="24"/>','<circle cx="75" cy="34" r="10"/>','<line x1="75" y1="44" x2="75" y2="76"/>','<line x1="75" y1="52" x2="60" y2="66"/><line x1="75" y1="52" x2="90" y2="66"/>','<line x1="75" y1="76" x2="62" y2="98"/><line x1="75" y1="76" x2="88" y2="98"/>'];
 return `<svg viewBox="0 0 100 124" width="110" height="136" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true">${p.slice(0,m).join("")}</svg>`}

/* Letras revueltas */
function gScramble(g){const t=gShell(g,"");const words=shuf(gPool(10).filter(v=>v.fr.replace(/[^\p{L}]/gu,"").length>=3&&v.fr.length<=14)).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=words.length)return gEnd(g,score);const w=words[k],chars=[...w.fr];gSet(score,`Palabra ${k+1} de ${words.length}`);
  const idx=chars.map((c,i)=>i).filter(i=>/\p{L}/u.test(chars[i]));let tiles=shuf(idx);if(tiles.join()===idx.join())tiles=tiles.reverse();let pick=[],hint=false;
  const draw=(res)=>{const built=chars.map((c,i)=>/\p{L}/u.test(c)?null:c);let p=0;const out=chars.map((c,i)=>/\p{L}/u.test(c)?(pick[p]!=null?chars[pick[p++]]:"_"):c);
   $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">En español: <b>${esc(w.es)}</b>${hint?` · empieza por « ${esc(chars[idx[0]])} »`:""}</p><p class="gword">${esc(out.join(" "))}</p>
    ${res?`<div class="fb ${res==="ok"?"ok":"ko"}"><b>${res==="ok"?"¡Exacto!":"No era así"}</b> « ${esc(w.fr)} »</div><div class="row"><button class="play" id="gsay">Escuchar</button>${vBtn(w.fr)}<button class="btn" id="gnx">${k+1<words.length?"Siguiente":"Ver resultado"}</button></div>`
    :`<div class="gkeys">${tiles.map((ti,j)=>`<button class="gk gt" data-j="${j}" ${pick.includes(ti)?"disabled":""}>${esc(chars[ti])}</button>`).join("")}</div><div class="row"><button class="btn2" id="gun">Borrar</button><button class="btn2" id="ghi" ${hint?"disabled":""}>Pista</button><button class="btn2" id="gsk">Pasar</button></div>`}</div>`;
   bindV($("#gz"));
   if(res){$("#gsay").onclick=()=>sayV(w.fr);$("#gnx").onclick=()=>{k++;next()};return}
   $("#gz").querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{pick.push(tiles[+b.dataset.j]);if(pick.length===idx.length){const ok=stripA(pick.map(i=>chars[i]).join(""))===stripA(idx.map(i=>chars[i]).join(""));if(ok){score++;gSet(score);sayV(w.fr)}draw(ok?"ok":"ko")}else draw()});
   $("#gun").onclick=()=>{pick.pop();draw()};$("#ghi").onclick=()=>{hint=true;draw()};$("#gsk").onclick=()=>draw("ko")};draw()};next()}

/* El intruso */
function gOdd(g){const t=gShell(g,"");let k=0,score=0;
 const groups=LS.map(L=>({L,v:GVOC.filter(v=>v.l===L.id)})).filter(x=>x.v.length>=3);const mine=gPool(12).map(v=>v.l);
 let cand=groups.filter(x=>mine.includes(x.L.id));if(cand.length<3)cand=groups.slice(0,6);
 const next=()=>{if(!gAlive(t))return;if(k>=g.max)return gEnd(g,score);gSet(score,`Ronda ${k+1} de ${g.max}`);
  const G1=cand[Math.floor(Math.random()*cand.length)],other=shuf(groups.filter(x=>x.L.id!==G1.L.id))[0];const three=shuf(G1.v).slice(0,3),odd=shuf(other.v)[0];const opts=shuf([...three.map(v=>v.fr),odd.fr]);
  $("#gz").innerHTML=`<div class="card"><p class="q">¿Cuál no va con las otras?</p><div id="go"></div><div id="gfb"></div></div>`;
  gOpts($("#go"),opts,odd.fr,ok=>{if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Bien visto!":"¡Casi!"}</b> ${three.map(v=>`« ${esc(v.fr)} » (${esc(v.es)})`).join(", ")} son de la lección « ${esc(G1.L.ti)} ». El intruso: « ${esc(odd.fr)} » (${esc(odd.es)}).</div><div class="row"><button class="btn" id="gnx">${k+1<g.max?"Siguiente":"Ver resultado"}</button></div>`;$("#gnx").onclick=()=>{k++;next()}})};next()}

/* Contrarreloj */
function gTimed(g){const t=gShell(g,"60 s");const pool=gPool(12);let score=0,end=Date.now()+60000,last=null;
 const tick=()=>{if(!gAlive(t))return;const s=Math.max(0,Math.ceil((end-Date.now())/1000));gSet(score,`<b>${s}</b> s`);if(s<=0)return gEnd(g,score);setTimeout(tick,250)};
 const next=()=>{if(!gAlive(t)||Date.now()>=end)return;let it;do{it=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&it===last);last=it;
  $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">¿Cómo se dice en francés?</p><p class="gword">${esc(it.es)}</p><div id="go"></div></div>`;
  gOpts($("#go"),shuf([it.fr,...gDistract(it,pool,"fr")]),it.fr,ok=>{if(ok){score++;gSet(score)}else end-=2000;setTimeout(next,ok?250:700)})};
 next();tick()}

/* Verdadero o falso */
function gTF(g){const t=gShell(g,"45 s");const pool=gPool(12);let score=0,end=Date.now()+45000;
 const tick=()=>{if(!gAlive(t))return;const s=Math.max(0,Math.ceil((end-Date.now())/1000));gSet(score,`<b>${s}</b> s`);if(s<=0)return gEnd(g,score);setTimeout(tick,250)};
 const next=()=>{if(!gAlive(t)||Date.now()>=end)return;const it=pool[Math.floor(Math.random()*pool.length)],tr=Math.random()<.5,es=tr?it.es:(shuf(pool.filter(v=>v.es!==it.es))[0]||it).es,truth=es===it.es;
  $("#gz").innerHTML=`<div class="card" style="text-align:center"><p class="gword" style="margin-bottom:2px">${esc(it.fr)}</p><p style="font-size:22px;margin:0 0 16px">= ${esc(es)} ?</p><div class="row" style="justify-content:center"><button class="btn gbig2" data-a="1">Verdadero</button><button class="btn2 gbig2" data-a="0">Falso</button></div><div id="gfb" style="min-height:30px"></div></div>`;
  $("#gz").querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const ok=(b.dataset.a==="1")===truth;if(ok){score++;gSet(score)}else end-=1500;$("#gfb").innerHTML=`<p style="margin:10px 0 0;font-weight:800;color:var(--${ok?"ok":"red"})">${ok?"✓":"✗ "+esc(it.fr)+" = "+esc(it.es)}</p>`;$("#gz").querySelectorAll("[data-a]").forEach(x=>x.disabled=true);setTimeout(next,ok?300:900)})};
 next();tick()}

/* Lluvia de palabras */
function gRain(g){const t=gShell(g,"❤️❤️❤️");const pool=gPool(12);let score=0,lives=3,target=null,drops=[],last=performance.now(),spawnT=0;
 $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Atrapa la palabra francesa que significa:</p><p class="gword" id="gtg"></p><div class="grain" id="gra"></div></div>`;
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
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`${k+1} de ${items.length}`);
  $("#gz").innerHTML=`<div class="card"><p class="q">Escucha: ¿qué palabra oyes?</p><div class="row" style="margin:0 0 14px"><button class="play" id="gpl">Escuchar otra vez</button>${hasV(it.fr)?`<span class="muted">Voz de Vincent</span>`:""}</div><div id="go"></div><div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(it.fr);sayV(it.fr);
  const sims=shuf(pool.filter(v=>v.fr!==it.fr).sort((a,b)=>Math.abs(a.fr.length-it.fr.length)-Math.abs(b.fr.length-it.fr.length)).slice(0,8)).slice(0,3).map(v=>v.fr);
  gOpts($("#go"),shuf([it.fr,...sims]),it.fr,ok=>{if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Muy bien!":"Era otra"}</b> « ${esc(it.fr)} » = ${esc(it.es)}</div><div class="row"><button class="btn" id="gnx">${k+1<items.length?"Siguiente":"Ver resultado"}</button></div>`;$("#gnx").onclick=()=>{k++;next()}})};next()}

/* Dictado */
function gDict(g){const t=gShell(g,"");const items=shuf(gPool(12)).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`${k+1} de ${items.length}`);
  $("#gz").innerHTML=`<div class="card"><p class="q">Escribe lo que oyes</p><div class="row" style="margin:0 0 14px"><button class="play" id="gpl">Escuchar otra vez</button><span class="muted">Pista: ${esc(it.es)}</span></div><input class="inp" id="gin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe en francés"><div class="row"><button class="btn" id="gck">Comprobar</button></div><div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(it.fr);sayV(it.fr);const inp=$("#gin");inp.focus();
  const check=()=>{const a=low(inp.value),b=low(it.fr),ok=a===b,near=!ok&&stripA(a)===stripA(b);if(ok||near){score++;gSet(score)}inp.disabled=true;
   $("#gfb").innerHTML=`<div class="fb ${ok||near?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Perfecto!":near?"¡Bien! Ojo con los acentos":"Casi"}</b> Se escribe « ${esc(it.fr)} ».</div><div class="row"><button class="btn" id="gnx">${k+1<items.length?"Siguiente":"Ver resultado"}</button></div>`;$("#gck").remove();$("#gnx").onclick=()=>{k++;next()};$("#gnx").focus()};
  $("#gck").onclick=check;inp.onkeydown=e=>{if(e.key==="Enter"&&!inp.disabled)check()}};next()}

/* Dilo en voz alta */
function gSpeak(g){const t=gShell(g,"");const items=shuf(gPool(12)).slice(0,g.max);let k=0,score=0;const mic=micReady();
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`${k+1} de ${items.length}`);let txt="",on=false,done=false;
  const fin=(ok,note)=>{if(done)return;done=true;onHeard=null;if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Très bien !":"Inténtalo otra vez la próxima"}</b> ${note||""}</div><div class="row"><button class="btn" id="gnx">${k+1<items.length?"Siguiente":"Ver resultado"}</button></div>`;$("#gnx").onclick=()=>{k++;next()}};
  $("#gz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Di en francés:</p><p class="gword">${esc(it.fr)}</p><p class="muted" style="margin:-6px 0 12px">${esc(it.es)}</p><div class="row" style="margin:0 0 10px"><button class="play" id="gpl">Escuchar el modelo</button></div>
   ${mic?`<button class="rec" id="grc">Hablar</button><p class="heard" id="ghd"></p><div class="row"><button class="btn2" id="gok">Comprobar</button></div>`:`<p class="muted">Sin micrófono: escucha, repite en voz alta y dinos si te salió.</p><div class="row"><button class="btn" id="gy">Me salió bien</button><button class="btn2" id="gn">Todavía no</button></div>`}<div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(it.fr);
  if(!mic){$("#gy").onclick=()=>fin(true,"");$("#gn").onclick=()=>fin(false,"");return}
  const rb=$("#grc"),hd=$("#ghd");
  const judge=()=>{if(!txt){hd.textContent="No te escuché. Toca « Hablar » y di la palabra.";return}const s=sim(it.fr,txt);fin(s>=.6,`Oí « ${esc(txt)} ».`)};
  onHeard={part:p=>{hd.textContent=(txt+" "+p).trim()},fin:f=>{txt=(txt+" "+f).trim();hd.textContent=txt},state:s=>{on=s==="listening";rb.classList.toggle("on",on);rb.textContent=on?"Te escucho… (toca para parar)":"Hablar";if(!on&&txt&&!done)judge()}};
  rb.onclick=()=>{if(on){dict.stop().catch(()=>{});return}hush();txt="";hd.textContent="";dict.start().catch(e=>{if(String(e&&e.code||e).includes("not_granted")){S.noMic=true;save();hd.textContent="Micrófono rechazado: usa el modo sin micrófono."}})};
  $("#gok").onclick=async()=>{if(on){try{await dict.stop()}catch(e){}}judge()}};next()}

/* Quiz Nous deux */
function gUs(g){const t=gShell(g,"");const qs=shuf(GNOS).slice(0,g.max);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=qs.length)return gEnd(g,score);const q=qs[k];gSet(score,`Pregunta ${k+1} de ${qs.length}`);
  $("#gz").innerHTML=`<div class="card"><p class="q" style="margin-bottom:2px">${esc(q.q)}</p><p class="muted" style="margin:0 0 10px">${esc(q.es)} <button class="play" id="gpl" style="margin-left:6px">Escuchar</button></p><div id="go"></div><div id="gfb"></div></div>`;
  $("#gpl").onclick=()=>sayV(q.q);
  gOpts($("#go"),shuf(q.o),q.o[0],ok=>{if(ok){score++;gSet(score)}$("#gfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" style="margin-top:12px"><b>${ok?"¡Exacto!":"¡No!"}</b> ${esc(q.o[0])}. ${esc(q.x)}</div><div class="row"><button class="play" id="gpa">Escuchar la respuesta</button>${vBtn(q.o[0])}<button class="btn" id="gnx">${k+1<qs.length?"Siguiente":"Ver resultado"}</button></div>`;bindV($("#gfb"));$("#gpa").onclick=()=>sayV(q.o[0]);$("#gnx").onclick=()=>{k++;next()}})};next()}
