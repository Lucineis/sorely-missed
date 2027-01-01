(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],M=window.MEN,by=id=>M.find(m=>m.id===id),one=m=>m.id==="evening"?m.name:m.name.split(" ")[0],dlg=$("#man"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const has=(l,id)=>(window[l]||[]).includes(id);
// what's stitched on each man's cloth
const STITCH={
rufus:'<path d="M50 12v46M41 12h18M36 58h28v14c0 12-8 20-14 26-6-6-14-14-14-26zM50 62v20"/><path d="M18 104c10-8 54-8 64 0M14 88l6 6M86 88l-6 6M10 100h6M84 100h6"/>',
hadrian:'<circle cx="50" cy="46" r="32"/><circle cx="50" cy="46" r="26"/><path d="M50 46l19 4M50 46l12-17M50 14v6M50 72v6M18 46h6M76 46h6M50 78v10M42 100a8 8 0 1 0 16 0 8 8 0 1 0-16 0M30 6l6 10M70 6l-6 10"/>',
valerian:'<path d="M18 62l-6-34 20 16 18-28 18 28 20-16-6 34zM18 70h64M50 34v14M44 54h12"/><path d="M50 102c-8 0-9-8-5-13 3-4 5-6 5-11 6 5 10 11 10 16s-4 8-10 8zM12 24v-2M50 12v-3M88 24v-2"/>',
dominic:'<path d="M50 10v80M34 98h32M18 24c14 6 50 6 64 0M18 24L6 58h24zM82 24L70 58h24zM6 58c2 10 22 10 24 0M70 58c2 10 22 10 24 0"/><circle cx="50" cy="8" r="4"/>',
anselm:'<path d="M50 8c-22 0-32 14-32 30 0 12 6 18 12 22v12h40V60c6-4 12-10 12-22C82 22 72 8 50 8zM42 72v-8M50 72v-8M58 72v-8M50 50l-5 8h10z"/><circle cx="37" cy="40" r="8"/><circle cx="63" cy="40" r="8"/><path d="M16 84l68 20M84 84L16 104"/>',
hugo:'<path d="M50 40c-14-20-38-22-38-6s24 18 38 6c14-20 38-22 38-6S64 52 50 40z"/><circle cx="50" cy="41" r="7"/><path d="M46 48c-4 18-14 30-24 40l10 2 2 12c10-14 16-32 16-50M54 48c4 18 14 30 24 40l-10 2-2 12c-10-14-16-32-16-50"/>',
emeric:'<path d="M50 14c-18 0-20 18-20 32 0 14-6 20-12 26h64c-6-6-12-12-12-26 0-14-2-32-20-32zM42 72c0 12 16 12 16 0M50 14V6"/><circle cx="50" cy="5" r="4"/><path d="M8 34c-4 8-4 18 0 26M92 34c4 8 4 18 0 26M50 92v14M42 97h16"/>',
sylvain:'<path d="M28 64V14h44v50M12 64h76c0 8-76 8-76 0M28 52h44"/><path d="M50 80l3 8 8 1-6 6 2 9-7-5-7 5 2-9-6-6 8-1zM18 84v8M14 88h8M82 84v8M78 88h8"/>',
tristan:'<path d="M32 6l12 30M68 6L56 36M26 6h48"/><circle cx="50" cy="66" r="28"/><circle cx="50" cy="66" r="21"/><path d="M43 56l8-6v32M43 82h16"/>',
rurik:'<path d="M40 104V74M54 104V76M40 74c-14-2-22-14-16-26 6-10 22-10 30-20 6-8 0-18-8-18-6 0-9 5-8 10L12 26l28 0c-2 8 26 8 30 26 3 14-6 24-20 24zM60 44c10 4 20 14 28 26-10 2-20 4-30 2M28 104h38"/>',
evening:'<path d="M50 14v78c0 14-18 14-18 0M50 8v6M8 56C10 28 30 14 50 14s40 14 42 42c-8-8-20-8-28 0-6-8-22-8-28 0-8-8-20-8-28 0z"/>'};
const st=id=>`<svg viewBox="0 0 100 110" aria-hidden="true">${STITCH[id]}</svg>`;
const bow='<svg class="bow" viewBox="0 0 92 60" aria-hidden="true"><g fill="#171221" stroke="#6d5b84" stroke-width="1.500"><path d="M46 24C34 4 6 0 4 14s26 20 42 10zM46 24C58 4 86 0 88 14S62 34 46 24z"/><path d="M43 26L28 56l9-3 5 6 7-32zM49 26l15 30-9-3-5 6-7-32z"/><rect x="39" y="17" width="14" height="14" rx="4"/></g></svg>';
const frame=(m,tag="button")=>`<${tag} class="frame${has("PICS",m.id)?" has":""}" style="--c:${m.c}"${tag==="button"?` aria-label="Open ${m.name}’s page"`:""}>${has("PICS",m.id)?`<img class="face" src="img/men/${m.id}-face.webp" alt="${m.name}" loading="lazy">`:""}<span class="cloth">${st(m.id)}</span>${bow}</${tag}>`;
const mini=m=>`<span class="mini" style="--c:${m.c}">${has("PICS",m.id)?`<img src="img/men/${m.id}-face.webp" alt="" loading="lazy">`:st(m.id)}</span>`;
const foot=l=>`<svg viewBox="0 0 24 48"${l?' style="transform:scaleX(-1)"':""}><path d="M13 1c6 0 9 6 9 13 0 6-3 10-4 15-1 3-9 3-10 0C7 24 4 20 4 13 4 6 7 1 13 1zM8 33h10c1 4 1 13-5 14s-6-10-5-14z"/></svg>`;
const card=m=>`<div class="card" style="--c:${m.c}"><p class="where">${m.where}</p><h2>${m.name}</h2><p class="as">${m.as}</p><p class="hook">${m.hook}</p><button class="btn">${m.secret?"Ask him in":"Meet "+one(m)}</button></div>`;
// the walk: ten steps, then a man, ten times
const walk=$("#walk");let fps=[];
M.filter(m=>!m.secret).forEach((m,i)=>{
 const p=document.createElement("section");p.className="path";p.innerHTML=`<p>${window.MURMUR[i]}</p>`;
 for(let k=0;k<10;k++){const l=(k+i*10)%2,f=document.createElement("span");f.className="fp";f.setAttribute("aria-hidden","true");f.innerHTML=foot(l);const sway=Math.sin((k+i*10)*.42)*9;f.style.top=5+k*9.3+"%";f.style.marginLeft=(l?-27:6)+sway+"px";f.style.transform=`rotate(${(l?-7:7)-Math.cos((k+i*10)*.42)*9+180}deg)`;p.append(f);fps.push(f)}
 walk.append(p);
 const s=document.createElement("section");s.className="stop"+(i%2?" r":"");s.id="at-"+m.id;s.innerHTML=`<img class="air" src="img/air/${m.id}.webp" srcset="img/air/${m.id}.webp 1200w, img/air/${m.id}-xl.webp 2200w" sizes="(min-width:1000px) 160vw, 100vw" alt="" width="1200" height="800" loading="lazy"><div class="in">${frame(m)}${card(m)}</div>`;
 $(".frame",s).onclick=$(".btn",s).onclick=()=>show(m);walk.append(s)});
$(".last-foot").innerHTML=foot(0);
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){const c=$(".cloth",e.target);setTimeout(()=>c.classList.add("off"),350);io.unobserve(e.target)}}),{threshold:.7});
const peel=r=>$$(".frame.has",r).forEach(f=>io.observe(f));peel(walk);
// counting steps
const heart=$(".heart"),hb=$("b",heart),hi=$("i",heart),last=$(".last-foot"),lead=$(".over .lead");let q=0,n=0,died=0,clock=0;
function count(){q=0;const y=innerHeight*.62;let c=0;for(;c<100&&fps[c].getBoundingClientRect().top<y;c++);
 const over=c===100&&last.getBoundingClientRect().top<y;if(over)c=101;
 fps.forEach((f,i)=>f.classList.toggle("on",i<c));
 heart.classList.toggle("on",scrollY>innerHeight*.35&&$(".end").getBoundingClientRect().top>innerHeight*.55);
 if(c===n)return;const was=n;n=c;document.body.classList.toggle("still",over);
 heart.style.setProperty("--beat",Math.max(.42,1.15-n*.0072).toFixed(2)+"s");
 if(over){try{navigator.vibrate&&navigator.vibrate([60,90,60])}catch(e){}died=Date.now();tock();clock=setInterval(tock,500)}
 else{clearInterval(clock);clock=0;if(was===101)lead.textContent="It’s gone very quiet. You’ve got about a minute.";hb.textContent=n;hi.textContent=n===1?"step":"steps"}}
function tock(){const s=Math.max(0,60-Math.floor((Date.now()-died)/1000));hb.textContent="0:"+String(s===60?59:s).padStart(2,"0");hi.textContent=s?"left":"oh dear";if(!s){clearInterval(clock);lead.textContent="Well, that’s that. You’d better go in. He’s been very patient."}}
addEventListener("scroll",()=>{if(!q)q=requestAnimationFrame(count)},{passive:true});addEventListener("resize",count);count();
// the door
const dw=$(".doorway");let open=false;
function shut(){dw.innerHTML='<button class="door" aria-label="Knock on the door"><span class="leaf"><i></i></span></button><p>There’s a door here. It’s only an ordinary one, with a brass handle. It’s open by about an inch.</p><p>He knows how everybody else’s story ends, so meet the others first if you can.</p><button class="btn back knock">Knock</button>';
 $(".door",dw).onclick=$(".knock",dw).onclick=()=>{$(".door",dw).classList.add("open");setTimeout(()=>unlock(1),calm?0:1500)}}
function unlock(go){if(open)return;open=true;const m=by("evening");dw.innerHTML=`<p class="say" style="font-size:1.7rem;line-height:1.3">“Good evening. You’re early. It’s quite all right, I’ve only come about the room.”</p><div class="in evening" style="padding-top:2.4rem">${frame(m)}${card(m)}</div>`;
 $(".frame",dw).onclick=$(".btn",dw).onclick=()=>show(m);peel(dw);if(go)dw.scrollIntoView({block:"start"})}
shut();
// a man's page
function show(m){const link=(window.BOT_LINKS||{})[m.id],ban=has("BANNERS",m.id),pic=has("PICS",m.id);
 dlg.innerHTML=`<div class="x"><b>${m.name}</b><button>Close</button></div>${ban?`<div class="strip ban"><img src="img/banners/${m.id}.webp" alt="" width="1000" height="333"></div>`:m.secret?"":`<div class="strip"><img src="img/air/${m.id}.webp" srcset="img/air/${m.id}.webp 1200w, img/air/${m.id}-xl.webp 2200w" sizes="(min-width:1000px) 160vw, 100vw" alt=""></div>`}<div class="page${m.secret||(ban&&pic)?" nob":""}">${pic?`<img class="big" src="img/men/${m.id}.webp" alt="${m.name}" width="800" height="1200">`:frame(m,"div")}<div class="txt"><h2 id="mname">${m.name}</h2><p class="as">${m.as}</p><p class="say">“${m.say}”</p><p>${m.tale}</p><p class="dead"><b>Who’s dead in this one:</b> ${m.dead}</p>${link?`<p class="play"><a class="btn" href="${link}">Play ${one(m)}</a></p>`:""}<h3>Ten ways in</h3><ol class="ways">${m.ch.map(c=>`<li>${c}</li>`).join("")}</ol><h3>What he isn’t telling you</h3><p>It’s on the stone. Rub it with your finger, like chalk on black paper. It’s a spoiler, so only do it if you want to know.</p><div class="stone"><p aria-hidden="true">${m.keep}</p><canvas></canvas></div><p class="hint"><button class="lk">Just read it to me</button></p></div></div>`;
 $(".x button",dlg).onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,"","#"+m.id);rub($(".stone",dlg))}
dlg.addEventListener("close",()=>{dlg.innerHTML="";history.replaceState(null,"",location.pathname+location.search)});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
// the rubbing: charcoal darkens the paper, and the cut letters stay white
function rub(s){const c=$("canvas",s),x=c.getContext("2d"),w=c.width=300,h=c.height=360,seen=new Set;let on=0,px,py;
 const mark=(a,b)=>{for(let i=0;i<70;i++){const r=Math.random()*25,t=Math.random()*7;x.fillStyle=`rgba(176,160,200,${.10+Math.random()*.22})`;x.fillRect(a+Math.cos(t)*r*1.5,b+Math.sin(t)*r*.8,2+Math.random()*5,1.2+Math.random()*1.6)}const k=(a/30|0)+","+(b/30|0);seen.add(k)};
 const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*w,(e.clientY-r.top)/r.height*h]};
 const line=(a,b)=>{const d=Math.hypot(a-px,b-py),k=Math.max(1,Math.ceil(d/6));for(let i=1;i<=k;i++)mark(px+(a-px)*i/k,py+(b-py)*i/k);px=a;py=b;if(seen.size>46)read(s)};
 c.onpointerdown=e=>{on=1;[px,py]=at(e);mark(px,py);try{c.setPointerCapture(e.pointerId)}catch(_){}};c.onpointermove=e=>{if(on||e.pointerType==="mouse"&&e.buttons)line(...at(e))};c.onpointerup=c.onpointercancel=()=>on=0;
 letters(s,x,w,h);$(".lk",s.nextElementSibling).onclick=()=>read(s)}
function letters(s){const p=$("p",s);p.style.zIndex=2;p.style.pointerEvents="none";p.style.background="none";p.style.color="#282135"}
function read(s){if(s.classList.contains("read"))return;s.classList.add("read");$("p",s).removeAttribute("aria-hidden");$("p",s).style.background="";$("canvas",s).style.opacity=0;$(".hint",s.parentNode).textContent="Don’t tell him that I told you."}
// moods
const mo=$(".moods"),pk=$(".picks"),press=(g,b)=>$$("button",g).forEach(x=>x.setAttribute("aria-pressed",x===b));
window.MOODS.forEach(([t,ids],i)=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{press(mo,b);pk.innerHTML="";ids.forEach(id=>{const m=by(id),c=document.createElement("button");c.innerHTML=`${mini(m)}<span><b>${m.name}</b>${m.hook}</span>`;c.onclick=()=>show(m);pk.append(c)})};mo.append(b);if(!i)b.click()});press(mo,mo.firstChild);
// the map
const pins=$(".pins"),pl=$(".place");
window.PLACES.forEach((p,i)=>{const b=document.createElement("button");b.style.left=p.x+"%";b.style.top=p.y+"%";b.setAttribute("aria-label",p.name);b.innerHTML="<i></i>";b.onclick=e=>{press(pins,b);pl.innerHTML=`${has("PLACE_PICS",p.id)?`<img src="img/places/${p.id}.jpg" alt="${p.name}">`:""}<h4>${p.name}</h4><p>${p.t}</p>${p.who.length?`<div class="who">${p.who.map(id=>`<button class="lk" data-m="${id}">${by(id).name}</button>`).join("")}</div>`:""}`;$$(".lk",pl).forEach(x=>x.onclick=()=>show(by(x.dataset.m)));if(e&&e.isTrusted){const r=pl.getBoundingClientRect();if(r.top>innerHeight-150)pl.scrollIntoView({block:"nearest"})}};pins.append(b);if(!i)b.click()});press(pins,pins.firstChild);
// gossip
const bar=$(".bar"),tk=$(".talk");
M.filter(m=>!m.secret).forEach((m,i)=>{const b=document.createElement("button");b.textContent=one(m);b.onclick=()=>{press(bar,b);tk.innerHTML=m.talk.map(([w,l])=>`<p><b>${one(by(w))}</b> ${l}</p>`).join("")};bar.append(b);if(!i)b.click()});press(bar,bar.firstChild);
// candles going past on the water
if(!calm){const c=$("#boats"),x=c.getContext("2d"),hero=$(".hero");let W,H,P=[],t0=0;
 const fit=()=>{const d=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);P=Array.from({length:Math.round(Math.min(26,9+W/80))},(_,i)=>{const z=Math.random();return{x:Math.random()*W,z,p:Math.random()*7}}).sort((a,b)=>a.z-b.z)};fit();addEventListener("resize",()=>{if(hero.clientWidth!==W)fit()});
 const go=t=>{requestAnimationFrame(go);const dt=Math.min(.05,(t-t0)/1000);t0=t;if(document.hidden||dlg.open||scrollY>H)return;x.clearRect(0,0,W,H);
  for(const p of P){const y=H*(.66+p.z*.30)+Math.sin(t/1300+p.p)*2,s=.45+p.z*1.15,f=.82+.18*Math.sin(t/90+p.p*9)*Math.sin(t/230+p.p);p.x+=(3+p.z*9)*dt;if(p.x>W+40)p.x=-40;
   x.globalCompositeOperation="lighter";let g=x.createRadialGradient(p.x,y-7*s,0,p.x,y-7*s,34*s);g.addColorStop(0,`rgba(255,196,110,${.55*f})`);g.addColorStop(1,"rgba(255,150,60,0)");x.fillStyle=g;x.fillRect(p.x-34*s,y-41*s,68*s,68*s);
   for(let i=1;i<7;i++){x.fillStyle=`rgba(255,196,120,${.30*f*(1-i/7)})`;x.fillRect(p.x-3.4*s+Math.sin(t/260+i*1.7+p.p)*2.6*s,y+(3+i*4.2)*s,6.8*s,1.5*s)}
   x.globalCompositeOperation="source-over";x.fillStyle="#17111f";x.beginPath();x.moveTo(p.x-8*s,y-1*s);x.quadraticCurveTo(p.x,y+6*s,p.x+8*s,y-1*s);x.lineTo(p.x+11*s,y-4*s);x.quadraticCurveTo(p.x,y+1*s,p.x-11*s,y-4*s);x.fill();
   x.fillStyle="#fff0cf";x.fillRect(p.x-1.6*s,y-7*s,3.2*s,6*s);x.fillStyle="#fff7dd";x.beginPath();x.ellipse(p.x,y-10*s,1.7*s,3.6*s*f,0,0,7);x.fill()}};requestAnimationFrame(go)}
function hash(){const m=by(location.hash.slice(1));if(m){if(m.secret)unlock();show(m)}}
addEventListener("hashchange",hash);hash();
})();
