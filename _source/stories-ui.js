/* ---------- MODO HISTORIA ---------- */
const SUBS=[["all","Todas las palabras"],["key","Las más importantes"],["none","Sin subtítulos"]];
function storiesView(){
 hush();gTok++;window.scrollTo(0,0);theme("love");S.stories=S.stories||{};
 app.innerHTML=`<section class="band"><div class="wrap">${back()}<h1>Historias de nosotros</h1><p>Vincent te cuenta historias de los dos, en francés. Elige tus subtítulos: todas las palabras, solo las más importantes, o nada para entrenar el oído.</p></div></section>
 <section class="wrap sec"><div class="tools">${STORIES.map(st=>{const r=S.stories[st.id];return `<button class="card tl stc" data-st="${st.id}"><span class="stem">${st.em}</span><h3>${esc(st.ti)}</h3><span class="muted">${esc(st.es)} · nivel ${st.l} · ${st.s.length} frases</span>${r?`<span class="gst">${r.q!=null?`Comprensión ${r.q}/3`:"Escuchada"} ✓</span>`:""}</button>`}).join("")}</div></section>`;
 bindBack();app.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>storyPlay(STORIES.find(x=>x.id===b.dataset.st)));
}
function storyPlay(st){
 hush();const tok=++gTok;window.scrollTo(0,0);theme("love");let i=0,playing=false,sub=S.subMode||"all",slow=false;
 app.innerHTML=`<section class="wrap sec">${back().replace("Volver","Historias")}<span class="tag">Nivel ${st.l}</span><h1 style="margin-top:10px">${st.em} ${esc(st.ti)}</h1><p class="muted">${esc(st.es)}</p>
  <div class="row" style="margin:6px 0 14px"><b style="margin-right:4px">Subtítulos:</b>${SUBS.map(([k,t])=>`<button class="btn2 glv" data-sub="${k}">${t}</button>`).join("")}</div>
  <div class="card stbox"><div class="stbar"><i id="stp"></i></div><div id="stx"></div>
   <div class="row stctl"><button class="btn2" id="stprev" aria-label="Frase anterior">⏮</button><button class="btn" id="stpl">▶ Escuchar la historia</button><button class="btn2" id="stnx" aria-label="Frase siguiente">⏭</button><button class="btn2" id="stsl">Más lento</button><span id="stv"></span></div></div>
  <div id="stq"></div></section>`;
 $("#bk").onclick=()=>{hush();storiesView()};
 const alive=()=>tok===gTok&&document.body.contains($("#stx"));
 const draw=()=>{const [fr,es,kw]=st.s[i];$("#stp").style.width=((i+1)/st.s.length*100)+"%";
  app.querySelectorAll("[data-sub]").forEach(b=>b.classList.toggle("on",b.dataset.sub===sub));
  $("#stx").innerHTML=`<p class="muted" style="margin:0 0 8px">Frase ${i+1} de ${st.s.length}</p>`+(sub==="all"?`<p class="stfr">${esc(fr)}</p><p class="stes">${esc(es)}</p>`
   :sub==="key"?`<div class="stkw">${kw.map(k=>`<span><b>${esc(k[0])}</b><small>${esc(k[1])}</small></span>`).join("")}</div><button class="btn2" id="streveal" style="margin-top:10px;min-height:38px;font-size:14px">Ver la frase completa</button>`
   :`<div class="stwave${playing?" on":""}"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><p class="muted" style="text-align:center;margin:6px 0 0">Escucha con atención…</p><button class="btn2" id="streveal" style="margin-top:10px;min-height:38px;font-size:14px">Ver esta frase</button>`);
  $("#stv").innerHTML=hasV(fr)?`<span class="muted" style="font-size:14px">Voz de Vincent</span>`:"";
  const rv=$("#streveal");if(rv)rv.onclick=()=>{rv.outerHTML=`<p class="stfr" style="margin-top:10px">${esc(fr)}</p><p class="stes">${esc(es)}</p>`}};
 const speak=t=>{hush();return hasV(t)?playV(t):say(t,"fr",slow?.72:(S.slow?.8:.95)).catch(()=>{})};
 const run=async()=>{while(playing&&alive()){draw();await speak(st.s[i][0]);if(!playing||!alive())return;await wait(sub==="none"?900:1300);if(!playing||!alive())return;
   if(i<st.s.length-1)i++;else{playing=false;setBtn();done();return}}};
 const setBtn=()=>{$("#stpl").textContent=playing?"⏸ Pausa":(i===0?"▶ Escuchar la historia":"▶ Continuar");const w=$("#stx .stwave");if(w)w.classList.toggle("on",playing)};
 $("#stpl").onclick=()=>{playing=!playing;setBtn();if(playing)run();else hush()};
 $("#stprev").onclick=()=>{const p=playing;playing=false;hush();i=Math.max(0,i-1);draw();setBtn();if(p){playing=true;setBtn();run()}};
 $("#stnx").onclick=()=>{const p=playing;playing=false;hush();if(i<st.s.length-1){i++;draw()}else done();setBtn();if(p&&i<st.s.length-1){playing=true;setBtn();run()}};
 $("#stsl").onclick=()=>{slow=!slow;$("#stsl").classList.toggle("on",slow)};
 app.querySelectorAll("[data-sub]").forEach(b=>b.onclick=()=>{sub=b.dataset.sub;S.subMode=sub;save();draw()});
 const done=()=>{S.stories=S.stories||{};const r=S.stories[st.id]=S.stories[st.id]||{};r.d=dayStr();try{addMinutes(2)}catch(e){}save();try{chips()}catch(e){}
  if($("#stq").innerHTML)return;let k=0,good=0;
  const ask=()=>{if(k>=st.q.length){r.q=Math.max(r.q||0,good);save();$("#stq").innerHTML=`<div class="card gres" style="margin-top:16px"><h2 style="margin:0 0 6px">${good===3?"¡Lo entendiste todo!":good>=2?"¡Muy bien!":"¡Buen intento!"}</h2><p class="muted">Comprensión: ${good}/3.${good<3?" Prueba a escucharla otra vez con menos subtítulos… o con más.":" La próxima vez, prueba con menos subtítulos."}</p><div class="row"><button class="btn" id="stag">Escuchar otra vez</button><button class="btn2" id="stoth">Otras historias</button></div></div>`;
    $("#stag").onclick=()=>storyPlay(st);$("#stoth").onclick=storiesView;return}
   const [q,o]=st.q[k];$("#stq").innerHTML=`<div class="card" style="margin-top:16px"><span class="tag">¿Entendiste? · ${k+1}/3</span><p class="q" style="margin-top:10px">${esc(q)}</p><div id="sto"></div><div id="stf"></div></div>`;
   gOpts($("#sto"),shuf(o),o[0],ok=>{if(ok)good++;$("#stf").innerHTML=`<div class="row"><button class="btn" id="stn">${k+1<st.q.length?"Siguiente":"Ver resultado"}</button></div>`;$("#stn").onclick=()=>{k++;ask()}})};
  ask();$("#stq").scrollIntoView({behavior:"smooth",block:"start"})};
 draw();setBtn();
}
