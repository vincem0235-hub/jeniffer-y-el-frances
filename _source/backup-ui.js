/* ---------- GUARDAR / RECUPERAR MI PROGRESO (sin cuenta: un código que ella guarda) ---------- */
const b64e=u=>{let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function progCode(){const raw=new TextEncoder().encode(JSON.stringify(S));
 try{if(window.CompressionStream){const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());return "JYF1."+b64e(z)}}catch(e){}
 return "JYF0."+b64e(raw)}
async function progRead(code){const m=String(code).replace(/\s+/g,"").match(/JYF([01])\.([A-Za-z0-9+/=]+)/);if(!m)throw new Error("code");
 let bytes=b64d(m[2]);if(m[1]==="1"){if(!window.DecompressionStream)throw new Error("old");bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}
 const d=JSON.parse(new TextDecoder().decode(bytes));if(!d||typeof d!=="object"||!("done" in d))throw new Error("data");return d}
function progView(startTab){
 hush();const m=document.createElement("div");m.className="modal";
 m.innerHTML=`<div class="card" style="max-width:560px"><h2>Mi progreso</h2>
  <p class="muted" style="margin:0 0 12px">Tu progreso vive en este teléfono. Guarda tu código antes de borrar la app, cambiar de teléfono o reinstalarla: con él lo recuperas todo.</p>
  <div class="seg"><button data-pt="save">Guardar</button><button data-pt="load">Recuperar</button></div><div id="ptz"></div>
  <div class="row"><button class="btn2" id="ptc">Cerrar</button></div></div>`;
 document.body.appendChild(m);m.onclick=e=>{if(e.target===m)m.remove()};m.querySelector("#ptc").onclick=()=>m.remove();
 const z=m.querySelector("#ptz");
 const tab=async t=>{m.querySelectorAll("[data-pt]").forEach(b=>b.classList.toggle("on",b.dataset.pt===t));
  if(t==="save"){z.innerHTML=`<p class="muted">Preparando tu código…</p>`;const code=await progCode(),n=doneCount();
   S.lastBackup=dayStr();save();
   z.innerHTML=`<p style="margin:0 0 8px"><b>Tu código</b> (${n} lección${n===1?"":"es"}, ${gTotal()} estrellas, ${vicKnown()} palabras):</p>
    <textarea class="inp" id="ptx" readonly rows="4" style="font-size:12px;font-family:ui-monospace,monospace;word-break:break-all">${esc(code)}</textarea>
    <div class="row"><button class="btn" id="ptsh">Enviar a WhatsApp o Notas</button><button class="btn2" id="ptcp">Copiar</button></div>
    <p class="muted" style="font-size:14px;margin:10px 0 0">Consejo: mándatelo por WhatsApp (o a Vincent). Cuando reinstales la app, toca « Recuperar » y pega el código.</p><p id="ptm" class="muted"></p>`;
   const msg=`Mi progreso en « Jeniffer y el francés » (${dayStr()}). Para recuperarlo: Ajustes → Mi progreso → Recuperar.\n${code}`;
   z.querySelector("#ptsh").onclick=async()=>{try{if(navigator.share){await navigator.share({title:"Mi progreso",text:msg});return}}catch(e){if(e&&e.name==="AbortError")return}location.href="https://wa.me/?text="+encodeURIComponent(msg)};
   z.querySelector("#ptcp").onclick=async()=>{const ta=z.querySelector("#ptx");try{await navigator.clipboard.writeText(code)}catch(e){ta.select();document.execCommand("copy")}z.querySelector("#ptm").textContent="Copiado ✓"}}
  else{z.innerHTML=`<p style="margin:0 0 8px">Pega aquí tu código (puedes pegar el mensaje entero):</p><textarea class="inp" id="pti" rows="4" placeholder="JYF1.…" style="font-size:13px"></textarea><div class="row"><button class="btn" id="ptl">Recuperar mi progreso</button></div><p id="ptm" class="muted"></p>`;
   z.querySelector("#ptl").onclick=async()=>{const out=z.querySelector("#ptm");let d;try{d=await progRead(z.querySelector("#pti").value)}catch(e){out.textContent=e.message==="old"?"Este teléfono es demasiado antiguo para leer este código: actualiza iOS e inténtalo otra vez.":"No reconozco este código. Copia el mensaje completo, empieza por « JYF ».";return}
    const n=Object.keys(d.done||{}).length;if(!confirm(`Encontré tu progreso: ${n} lección${n===1?"":"es"} terminada${n===1?"":"s"}. ¿Reemplazar el progreso de este teléfono por este?`))return;
    S=Object.assign(blank(),d,{opened:true});save();out.textContent="¡Progreso recuperado! Recargando…";setTimeout(()=>location.reload(),700)}}};
 m.querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>tab(b.dataset.pt));tab(startTab||"save");
}
