/* ---------- AVISO: nuevo diseño e ícono (se muestra una sola vez) ---------- */
const NEWS_ID="da-nuit-1";
function newsView(force){
 if(!force&&(!S.opened||S.news===NEWS_ID))return;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const m=document.createElement("div");m.className="modal";m.style.zIndex="35";
 m.innerHTML=`<div class="card news" style="max-width:560px;max-height:88vh;overflow:auto">
  <span class="tag">Novedad</span><h2 style="margin-top:10px">Tu app tiene un nuevo diseño 🌙</h2>
  <p class="muted" style="margin:0 0 14px">Vincent le dio a tu app un estilo nuevo, « Noche estrellada », y un ícono nuevo: una luna dorada con un corazón. Los colores ya cambiaron solos. ${ios?"Para ver el ícono nuevo en tu iPhone hay que instalar la app otra vez, sin perder nada si sigues estos pasos en orden:":"Para ver el ícono nuevo, sigue estos pasos en orden:"}</p>
  <ol class="nsteps">
   <li><b>Guarda tu progreso.</b> Toca el botón de abajo y envíale el mensaje a Vincent por WhatsApp. <i>Espera a que él te confirme que lo recibió.</i></li>
   <li><b>Borra el ícono viejo.</b> En la pantalla de inicio, mantén el dedo sobre el ícono → <b>Eliminar app</b>.</li>
   <li><b>Instala la app otra vez.</b> Abre el enlace en <b>Safari</b> → botón <b>Compartir</b> (el cuadrado con la flecha) → <b>Agregar a pantalla de inicio</b> → <b>Agregar</b>.</li>
   <li><b>Recupera tu progreso.</b> Abre la app nueva → toca la caja de regalo → <b>« ¿Reinstalaste la app? Recuperar mi progreso »</b> → pega el mensaje → <b>Recuperar</b>.</li>
  </ol>
  <p class="muted" style="font-size:14px;margin:6px 0 0">Enlace: <span style="word-break:break-all">${esc(location.origin+location.pathname)}</span></p>
  <div class="row"><button class="btn" id="nwsv">1. Guardar mi progreso ahora</button><button class="btn2" id="nwcp">Copiar el enlace</button></div>
  <div class="row" style="margin-top:8px"><button class="btn2" id="nwok">Ya lo hice</button><button class="btn2" id="nwlt">Más tarde</button></div>
  <p class="muted" style="font-size:13px;margin:10px 0 0">Puedes volver a ver estos pasos en <b>Ajustes</b>.</p></div>`;
 document.body.appendChild(m);
 const done=()=>{S.news=NEWS_ID;save();m.remove()};
 m.querySelector("#nwsv").onclick=()=>{S.news=NEWS_ID;save();m.remove();progView("save")};
 m.querySelector("#nwok").onclick=done;
 m.querySelector("#nwlt").onclick=()=>{m.remove()};
 m.querySelector("#nwcp").onclick=async e=>{const u=location.origin+location.pathname;try{await navigator.clipboard.writeText(u);e.target.textContent="Enlace copiado ✓"}catch(x){prompt("Copia el enlace:",u)}};
}
