/* ---------- voz con acento regional cuando el teléfono la tiene (iPhone y Android) ---------- */
function sayAcc(t,code){hush();if(hasV(t))return playV(t);
 try{if(code&&window.speechSynthesis){const vs=speechSynthesis.getVoices(),v=vs.find(x=>(x.lang||"").replace("_","-").toLowerCase().startsWith(code.toLowerCase()));
  if(v)return new Promise(res=>{const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=S.slow?.8:.95;const k=setTimeout(res,2500+t.length*120);u.onend=u.onerror=()=>{clearTimeout(k);res()};speechSynthesis.speak(u)})}}catch(e){}
 return say(t,"fr").catch(()=>{})}
const hasAcc=code=>{try{return !!(window.speechSynthesis&&speechSynthesis.getVoices().some(x=>(x.lang||"").replace("_","-").toLowerCase().startsWith(code.toLowerCase())))}catch(e){return false}};

/* ---------- Radar de registros y acentos ---------- */
function gRadar(g){const t=gShell(g,"");const items=shuf(RADAR).slice(0,6);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`Extracto ${k+1} de ${items.length}`);
  const qs=[{q:"¿Dónde o en qué situación se escucha?",o:shuf([RCTX[it.c],...shuf(RCTX.filter((x,i)=>i!==it.c)).slice(0,3)]),a:RCTX[it.c]},
   {q:"¿Qué registro es?",o:RREG.map(r=>r[1]),a:RREG.find(r=>r[0]===it.r)[1]}];
  if(it.g!=null)qs.push({q:"¿De dónde es esta manera de hablar?",o:shuf([RREGION[it.g],...shuf(RREGION.filter((x,i)=>i!==it.g)).slice(0,3)]),a:RREGION[it.g]});
  let qi=0;const acc=it.v&&hasAcc(it.v);
  const head=`<div class="card"><p class="muted" style="margin:0 0 6px">Escucha sin leer: ¿quién habla, dónde y cómo?</p><div class="radar"><i></i><i></i><i></i></div><div class="row" style="justify-content:center;margin:0 0 6px"><button class="btn" id="rpl">Escuchar el extracto</button><button class="btn2" id="rsl">Más lento</button></div>${it.v&&!acc?`<p class="muted" style="font-size:13px;text-align:center;margin:0">Tu teléfono no tiene voz con este acento: fíjate en las palabras.</p>`:""}<div id="rq"></div></div>`;
  $("#gz").innerHTML=head;const play=sl=>{const r=$(".radar");if(r)r.classList.add("on");const p=sl?say(it.s,"fr",.7).catch(()=>{}):sayAcc(it.s,it.v);Promise.resolve(p).then(()=>{const r=$(".radar");if(r)r.classList.remove("on")})};
  $("#rpl").onclick=()=>play(false);$("#rsl").onclick=()=>play(true);play(false);
  const ask=()=>{const q=qs[qi];$("#rq").innerHTML=`<p class="q" style="margin-top:14px">${esc(q.q)} <span class="muted" style="font-size:15px">(${qi+1}/${qs.length})</span></p><div id="ro"></div><div id="rf"></div>`;
   gOpts($("#ro"),q.o,q.a,ok=>{if(ok){score++;gSet(score)}qi++;
    $("#rf").innerHTML=`<div class="row"><button class="btn" id="rnx">${qi<qs.length?"Siguiente pregunta":"Ver la transcripción"}</button></div>`;$("#rnx").onclick=()=>qi<qs.length?ask():reveal()})};
  const reveal=()=>{$("#rq").innerHTML=`<div class="fb ok" style="margin-top:14px"><p class="stfr" style="font-size:21px;margin:0 0 6px">${esc(it.s)}</p><p class="muted" style="margin:0 0 10px">${esc(it.es)}</p><b>Las pistas:</b><ul class="rclue">${it.k.map(c=>`<li><b>${esc(c[0])}</b>: ${esc(c[1])}</li>`).join("")}</ul><p style="margin:6px 0 0">${esc(RCTX[it.c])} · ${esc(RREG.find(r=>r[0]===it.r)[1])}${it.g!=null?" · "+esc(RREGION[it.g]):""}</p></div><div class="row"><button class="play" id="rag">Escuchar otra vez</button>${vBtn(it.s)}<button class="btn" id="rnx2">${k+1<items.length?"Siguiente extracto":"Ver resultado"}</button></div>`;
   bindV($("#rq"));$("#rag").onclick=()=>play(false);$("#rnx2").onclick=()=>{k++;next()}};
  ask()};next()}

/* ---------- Dictado de corazón ---------- */
function gHeart(g){const t=gShell(g,"");const items=shuf(DCOR).slice(0,6);let k=0,score=0;
 const next=()=>{if(!gAlive(t))return;if(k>=items.length)return gEnd(g,score);const it=items[k];gSet(score,`Frase ${k+1} de ${items.length}`);
  let html=esc(it.t);const used=[];it.gaps.forEach((w,i)=>{const re=new RegExp("(^|[^\\p{L}])("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","u");html=html.replace(re,(m,a)=>`${a}<input class="gap" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" size="${Math.max(4,w.length)}" aria-label="Palabra ${i+1}">`)});
  $("#gz").innerHTML=`<div class="card"><span class="tag">${esc(it.src)} · ${esc(it.e)}</span><p class="muted" style="margin:10px 0 6px">Escucha y escribe las ${it.gaps.length} palabras que faltan.</p><div class="row" style="margin:0 0 12px"><button class="btn" id="hpl">Escuchar</button><button class="btn2" id="hsl">Más lento</button>${hasV(it.t)?`<span class="muted" style="font-size:14px">Voz de Vincent</span>`:""}</div><p class="gapline">${html}</p><div class="row"><button class="btn" id="hck">Comprobar</button><button class="btn2" id="hhi">Ver la traducción</button></div><div id="hfb"></div></div>`;
  const play=sl=>sl&&!hasV(it.t)?say(it.t,"fr",.7).catch(()=>{}):sayV(it.t);$("#hpl").onclick=()=>play(false);$("#hsl").onclick=()=>play(true);play(false);
  $("#hhi").onclick=()=>{$("#hhi").outerHTML=`<span class="muted">${esc(it.es)}</span>`};
  const ins=[...app.querySelectorAll(".gap")];if(ins[0])ins[0].focus();ins.forEach((x,i)=>x.onkeydown=e=>{if(e.key==="Enter"){if(ins[i+1])ins[i+1].focus();else check()}});
  const check=()=>{let got=0;ins.forEach(x=>{const w=it.gaps[+x.dataset.i],a=low(x.value),b=low(w),ok=a===b,near=!ok&&stripA(a)===stripA(b);if(ok||near)got++;x.classList.add(ok?"ok":near?"near":"ko");x.disabled=true;if(!ok)x.value=w});
   score+=got;gSet(score);$("#hck").remove();
   $("#hfb").innerHTML=`<div class="fb ${got===ins.length?"ok":"ko"}" style="margin-top:12px"><b>${got===ins.length?"¡Perfecto, lo sentiste todo!":got?"¡Casi!":"¡Escúchala otra vez!"}</b> ${got}/${ins.length} palabras. <span class="muted">${esc(it.es)}</span></div><div class="row"><button class="play" id="hag">Escuchar otra vez</button><button class="btn" id="hnx">${k+1<items.length?"Siguiente frase":"Ver resultado"}</button></div>`;
   $("#hag").onclick=()=>play(false);$("#hnx").onclick=()=>{k++;next()}};
  $("#hck").onclick=check};next()}

/* ---------- Antes de llamar a Vincent: 3 frases según la hora ---------- */
function slotNow(d){const h=(d||new Date()).getHours();return h>=5&&h<11?"manana":h>=11&&h<15?"mediodia":h>=15&&h<19?"tarde":"noche"}
function packNow(){const sl=slotNow(),P=PACKS[sl],n=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);return {sl,P,pk:P.p[n%P.p.length],key:dayStr()+"-"+sl}}
function guichenNow(){try{const t=new Date().toLocaleTimeString("es",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Paris"}),h=+new Date().toLocaleString("en-GB",{hour:"2-digit",hour12:false,timeZone:"Europe/Paris"});
 return {t,msg:h<6?"Vincent está durmiendo: mejor un mensaje para cuando despierte.":h<9?"Vincent se está despertando.":h<18?"Vincent está en su día.":h<22?"Vincent está terminando su día.":"Ya es de noche en Guichen."}}catch(e){return null}}
function packCard(){const {P,pk,key}=packNow(),g=guichenNow(),done=S.packs&&S.packs[key];
 return `<section class="wrap sec" style="padding-bottom:0"><div class="card pkcard"><span class="tag">Antes de llamar a Vincent</span><h3 style="margin:10px 0 4px">3 frases para ${esc(P.ti)}</h3>${g?`<p class="muted" style="margin:0 0 10px;font-size:14px">En Guichen son las ${esc(g.t)}. ${esc(g.msg)}</p>`:""}
  ${pk.f.map(([fr,es],i)=>`<div class="pkl"><button class="play pkp" data-pk="${i}" aria-label="Escuchar">▶</button><div><b>${esc(fr)}</b><small>${esc(es)}</small></div></div>`).join("")}
  <div class="row"><button class="${done?"btn2":"btn"}" id="pkgo">${done?"Practicar otra vez ✓":"Practicar (1 minuto)"}</button></div></div></section>`}
function bindPackCard(){const c=$(".pkcard");if(!c)return;const {pk}=packNow();c.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>sayV(pk.f[+b.dataset.pk][0]));$("#pkgo").onclick=packPractice}
function packPractice(){hush();gTok++;window.scrollTo(0,0);const {P,pk,key}=packNow();let i=0,good=0;const tok=gTok;
 app.innerHTML=`<section class="wrap sec">${back()}<span class="tag">Antes de llamar a Vincent</span><h1 style="margin-top:10px">3 frases para ${esc(P.ti)}</h1><p class="muted">Escucha, repite en voz alta y comprueba que lo entiendes. Luego úsalas hoy con Vincent.</p><div id="pkz"></div></section>`;bindBack();
 const step=()=>{if(tok!==gTok)return;if(i>=pk.f.length)return fin();const [fr,es]=pk.f[i],others=shuf(Object.values(PACKS).flatMap(x=>x.p.flatMap(p=>p.f)).filter(x=>x[0]!==fr)).slice(0,3).map(x=>x[1]);
  $("#pkz").innerHTML=`<div class="card"><p class="muted" style="margin:0">Frase ${i+1} de 3</p><p class="stfr" style="margin:8px 0 12px">${esc(fr)}</p><div class="row" style="margin:0 0 6px"><button class="btn" id="pkl">Escuchar</button><button class="btn2" id="pks">Más lento</button>${vBtn(fr)}</div><p class="muted" style="margin:6px 0 0">Repítela en voz alta dos veces. ¿Qué significa?</p><div id="pko" style="margin-top:10px"></div><div id="pkf"></div></div>`;
  bindV($("#pkz"));$("#pkl").onclick=()=>sayV(fr);$("#pks").onclick=()=>say(fr,"fr",.7).catch(()=>{});sayV(fr);
  gOpts($("#pko"),shuf([es,...others]),es,ok=>{if(ok)good++;$("#pkf").innerHTML=`<div class="row"><button class="btn" id="pkn">${i<2?"Siguiente frase":"Terminar"}</button></div>`;$("#pkn").onclick=()=>{i++;step()}})};
 const fin=()=>{S.packs=S.packs||{};S.packs[key]=true;const ks=Object.keys(S.packs).sort();if(ks.length>120)ks.slice(0,ks.length-120).forEach(k=>delete S.packs[k]);try{addMinutes(1)}catch(e){}save();try{chips()}catch(e){}
  $("#pkz").innerHTML=`<div class="card"><h2 style="margin:0 0 6px">${good===3?"¡Lista para llamar a Vincent!":"¡Bien! Repásalas una vez más."}</h2><p class="muted">${good}/3 · Para entender mejor la vida en Francia:</p><div class="note">${esc(pk.n)}</div>${pk.f.map(([fr,es])=>`<p style="margin:8px 0"><b>${esc(fr)}</b><br><span class="muted">${esc(es)}</span></p>`).join("")}<div class="row"><button class="btn" id="pkh">Volver al inicio</button></div></div>`;$("#pkh").onclick=home};
 step()}
