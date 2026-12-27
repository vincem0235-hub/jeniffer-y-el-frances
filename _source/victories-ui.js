/* ---------- CAJA DE VICTORIAS: solo lo que ya sabes, nunca los errores ---------- */
const VWORDS=[10,25,50,75,100,150,200,250,300,400,500];
const VSTARS=[1,5,10,15,20,25,30];
const VSTREAK=[3,7,14,30,60,100,200,365];
function vicKnown(){return GVOC.filter(v=>S.done[v.l]).length}
function vicCheck(){
 S.vic=S.vic||{log:[],seen:{}};const V=S.vic,seen=V.seen,td=dayStr();let add=(k,t,es)=>{if(seen[k])return;seen[k]=1;V.log.push({d:td,t,es})};
 const first=!seen._init;if(first){seen._init=1}
 const w=vicKnown();VWORDS.filter(n=>w>=n).forEach(n=>add("w"+n,`Tu connais maintenant ${n} mots !`,`¡Ya conoces ${n} palabras en francés!`));
 LS.filter(L=>S.done[L.id]).forEach(L=>add("l"+L.id,`Thème « ${L.ti} » : ${S.done[L.id]} % compris.`,`Comprendiste el ${S.done[L.id]} % del tema « ${L.ti} ».`));
 LV.forEach(l=>{const ls=LS.filter(x=>x.l===l);if(ls.length&&ls.every(x=>S.done[x.id]))add("lv"+l,`Toutes les leçons ${l} terminées !`,`¡Terminaste todas las lecciones del nivel ${l}!`)});
 Object.entries(S.exams||{}).forEach(([l])=>{const r=exTotal(l);if(r&&r.pass)add("ex"+l,`Examen ${l} réussi : ${r.tot}/100 !`,`¡Aprobaste el examen ${l} con ${r.tot}/100!`)});
 Object.entries(S.pre||{}).forEach(([l,p])=>{if(p&&["co","ce","pe","po"].every(k=>p[k]!=null&&p[k]!==false))add("pre"+l,`Pré-examen ${l} terminé.`,`Terminaste el pre-examen ${l}: ya conoces el formato del examen.`)});
 const st=gTotal();VSTARS.filter(n=>st>=n).forEach(n=>add("s"+n,`${n} étoile${n>1?"s":""} dans les jeux !`,`¡${n} estrella${n>1?"s":""} en los juegos!`));
 const G=gS();if(G.wins)[1,5,10,25].filter(n=>G.wins>=n).forEach(n=>add("dw"+n,`${n} duel${n>1?"s":""} gagné${n>1?"s":""} contre Vincent !`,`¡Le ganaste ${n} duelo${n>1?"s":""} a Vincent!`));
 Object.entries(S.stories||{}).forEach(([id,r])=>{const x=STORIES.find(s=>s.id===id);if(!x)return;add("st"+id,`Histoire « ${x.ti} » écoutée.`,`Escuchaste la historia « ${x.ti} » en francés.`);if(r.q===3)add("sq"+id,`« ${x.ti} » : tout compris !`,`Entendiste todo en « ${x.ti} »: 3/3.`)});
 const sk=Math.max(S.streak||0,S.bestStreak||0);S.bestStreak=sk;VSTREAK.filter(n=>sk>=n).forEach(n=>add("k"+n,`${n} jours d'affilée !`,`¡${n} días seguidos aprendiendo francés!`));
 const lt=LETTERS.filter(x=>doneCount()>=x.n).length;if(lt)[1,3,5,10].filter(n=>lt>=n).forEach(n=>add("le"+n,`${n} lettre${n>1?"s":""} secrète${n>1?"s":""} ouverte${n>1?"s":""}.`,`Abriste ${n} carta${n>1?"s":""} secreta${n>1?"s":""} de Vincent.`));
 if(first)V.log.forEach(e=>e.d=td);
 if(V.log.length>400)V.log=V.log.slice(-400);
}
function vicView(){
 hush();gTok++;window.scrollTo(0,0);theme("love");vicCheck();save();
 const V=S.vic,done=LS.filter(L=>S.done[L.id]),avg=done.length?Math.round(done.reduce((t,L)=>t+S.done[L.id],0)/done.length):0,stories=Object.keys(S.stories||{}).length;
 const tiles=[[vicKnown(),"palabras que ya conoces"],[done.length,"temas terminados"],[avg+" %","de comprensión media"],[gTotal(),"estrellas en los juegos"],[stories,"historias escuchadas"],[Math.max(S.streak||0,S.bestStreak||0),"días seguidos (tu récord)"]];
 const log=V.log.slice().reverse(),byDay=[];log.forEach(e=>{const g=byDay.find(x=>x.d===e.d);g?g.it.push(e):byDay.push({d:e.d,it:[e]})});
 const fmt=d=>{try{const [y,m,dd]=d.split("-").map(Number);return new Date(y,m-1,dd).toLocaleDateString("es",{weekday:"long",day:"numeric",month:"long"})}catch(e){return d}};
 app.innerHTML=`<section class="band"><div class="wrap">${back()}<h1>Mi caja de victorias</h1><p>Aquí solo está lo que ya lograste. Nada de errores. Para los días en que el francés cuesta un poquito más: mira todo lo que ya sabes.</p></div></section>
 <section class="wrap sec"><div class="vtiles">${tiles.map(([n,t])=>`<div class="card vt"><b>${n}</b><span>${t}</span></div>`).join("")}</div>
  ${done.length?`<h2 style="margin:28px 0 10px">Temas que dominas</h2><div class="card">${done.slice().sort((a,b)=>S.done[b.id]-S.done[a.id]).map(L=>`<div class="vbar"><span>${esc(L.ti)}</span><div class="bar"><i style="width:${S.done[L.id]}%"></i></div><b>${S.done[L.id]} %</b></div>`).join("")}</div>`:""}
  <h2 style="margin:28px 0 10px">Mi diario de victorias</h2>
  ${byDay.length?byDay.map(g=>`<div class="vday"><h3>${esc(fmt(g.d))}</h3>${g.it.map(e=>`<div class="ventry"><span class="vstar">★</span><div><b>${esc(e.es)}</b><small>${esc(e.t)}</small></div></div>`).join("")}</div>`).join("")
   :`<div class="card"><p style="margin:0">Tu primera victoria llegará con tu primera lección o tu primer juego. ¡Vincent ya está orgulloso de que hayas empezado!</p></div>`}
 </section>`;
 bindBack();
}
function vicLatest(){vicCheck();const l=S.vic.log;return l.length?l[l.length-1]:null}
