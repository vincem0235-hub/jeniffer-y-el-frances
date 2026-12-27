/* ---------- COPIAS AUTOMÁTICAS DEL PROGRESO (en el teléfono, sin cuenta) ---------- */
const progN=o=>Object.keys((o&&o.done)||{}).length;
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open("jyf-copias",1);r.onupgradeneeded=()=>r.result.createObjectStore("snaps");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
async function snapAll(){try{const db=await idb();return await new Promise(res=>{const out=[],tx=db.transaction("snaps","readonly"),st=tx.objectStore("snaps"),cur=st.openCursor();cur.onsuccess=()=>{const c=cur.result;if(c){out.push(c.value);c.continue()}else res(out)};cur.onerror=()=>res(out)})}catch(e){return[]}}
let snapT=null;
function snapSoon(){clearTimeout(snapT);snapT=setTimeout(snapNow,2500)}
async function snapNow(){if(!progN(S)&&!S.opened)return;const data=JSON.parse(JSON.stringify(S)),rec={d:dayStr(),t:Date.now(),n:progN(S),st:(S.games&&S.games.best)?Object.keys(S.games.best).length:0,data};
 try{localStorage.setItem(KEY+"_copia",JSON.stringify(rec))}catch(e){}
 try{const db=await idb(),tx=db.transaction("snaps","readwrite"),st=tx.objectStore("snaps");st.put(rec,rec.d);
  const keys=await new Promise(r=>{const q=st.getAllKeys();q.onsuccess=()=>r(q.result||[]);q.onerror=()=>r([])});keys.sort().slice(0,-14).forEach(k=>st.delete(k))}catch(e){}}
async function bestCopy(){const list=await snapAll();try{const l=JSON.parse(localStorage.getItem(KEY+"_copia")||"null");if(l)list.push(l)}catch(e){}
 return list.filter(x=>x&&x.data).sort((a,b)=>b.n-a.n||b.t-a.t)[0]||null}
const fmtC=t=>{try{return new Date(t).toLocaleDateString("es",{weekday:"long",day:"numeric",month:"long"})}catch(e){return ""}};
async function checkRecover(){try{const b=await bestCopy();if(!b||b.n<=progN(S)||S.ignoreCopy===b.t)return;
 const m=document.createElement("div");m.className="modal";m.style.zIndex="45";
 m.innerHTML=`<div class="card" style="max-width:520px"><span class="tag">Copia automática</span><h2 style="margin-top:10px">Encontré tu progreso</h2><p>Parece que la app perdió tu progreso, pero guardé una copia automática del <b>${esc(fmtC(b.t))}</b>: <b>${b.n} ${b.n===1?"lección terminada":"lecciones terminadas"}</b>.</p><div class="row"><button class="btn" id="cr1">Recuperar mi progreso</button><button class="btn2" id="cr0">No, gracias</button></div></div>`;
 document.body.appendChild(m);
 m.querySelector("#cr1").onclick=()=>{S=Object.assign(blank(),b.data,{opened:true});save();m.remove();location.reload()};
 m.querySelector("#cr0").onclick=()=>{S.ignoreCopy=b.t;save();m.remove()}}catch(e){}}
async function copiesHTML(z){const list=(await snapAll()).sort((a,b)=>b.t-a.t);
 z.innerHTML=list.length?`<p class="muted" style="margin:0 0 10px">La app guarda sola una copia de tu progreso cada día (las últimas 2 semanas), aquí en tu teléfono. Si algo sale mal, vuelve a una de ellas.</p>${list.map((x,i)=>`<div class="lrow" style="margin-bottom:8px"><span class="t">${esc(fmtC(x.t))}<small>${x.n} ${x.n===1?"lección":"lecciones"}</small></span><button class="btn2" data-cp="${i}" style="min-height:38px">Volver aquí</button></div>`).join("")}<p class="muted" style="font-size:14px">Ojo: si borras la app del iPhone, estas copias se borran con ella. Para eso sirve « Guardar » (el código por WhatsApp).</p>`
  :`<p class="muted">Todavía no hay copias automáticas. Se crean solas mientras usas la app.</p>`;
 z.querySelectorAll("[data-cp]").forEach(b=>b.onclick=()=>{const x=list[+b.dataset.cp];if(!confirm(`¿Volver a tu progreso del ${fmtC(x.t)} (${x.n} lecciones)?`))return;S=Object.assign(blank(),x.data,{opened:true});save();location.reload()})}
/* aviso semanal: mandar el código a Vincent (copia fuera del teléfono) */
function backupDue(){if(!doneCount()&&!gTotal())return false;const now=Date.now(),last=S.lastBackupT||(S.lastBackup?Date.parse(S.lastBackup):0);if(S.bkSnooze&&now<S.bkSnooze)return false;return !last||now-last>7*864e5}
function backupCard(){return backupDue()?`<section class="wrap sec" style="padding-bottom:0"><div class="card bkcard"><h3 style="margin:0 0 4px">Guarda tu progreso de la semana</h3><p class="muted" style="margin:0 0 10px">${S.lastBackup?"Tu última copia en WhatsApp es del "+esc(S.lastBackup)+".":"Todavía no tienes una copia fuera del teléfono."} Un toque y se lo mandas a Vincent: si algo le pasa a tu teléfono, lo recuperas todo.</p><div class="row" style="margin:0"><button class="btn" id="bkgo">Guardar ahora</button><button class="btn2" id="bklt">Luego</button></div></div></section>`:""}
function bindBackupCard(){const g=$("#bkgo");if(!g)return;g.onclick=()=>progView("save");$("#bklt").onclick=()=>{S.bkSnooze=Date.now()+2*864e5;save();const c=$(".bkcard");if(c)c.closest("section").remove()}}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
