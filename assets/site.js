/* AleeFin website: motion and the live demos. No libraries. */
(function(){
const {I,D,M,fmt,roll,initRolls,phone,camera}=UI,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,small=matchMedia('(max-width:860px)');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(x,a,b)=>cl((x-a)/(b-a));
const io3=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out3=x=>1-Math.pow(1-x,3),out5=x=>1-Math.pow(1-x,5);
const wait=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,60):ms));
const anim=(el,k,o)=>{const a=el.animate(k,{fill:'forwards',...o,duration:calm?1:o.duration});return a.finished.then(()=>{try{a.commitStyles()}catch(e){}a.cancel()}).catch(()=>{})};

/* ---------- logo ---------- */
const L=window.AF_LOGO,pts=a=>{const o=[];for(let i=0;i+1<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
const CHECK=pts(L.checkXY),HAND=pts(L.handXY),STAR=pts(L.starXY),SC=[.3322,.2696];
const smooth=p=>{const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=v=>v.toFixed(4);let s=m(p[n-1],p[0]),d=`M${f(s[0])} ${f(s[1])}`;for(let i=0;i<n;i++){const e=m(p[i],p[(i+1)%n]);d+=`Q${f(p[i][0])} ${f(p[i][1])} ${f(e[0])} ${f(e[1])}`}return d+'Z'};
const HANDD=smooth(HAND),STARD=smooth(STAR);
const marks=()=>{$$('[data-mark]').forEach(s=>s.innerHTML=`<path d="${HANDD}"/><path d="${STARD}"/>`);$$('[data-word]').forEach(s=>s.innerHTML=`<path fill-rule="evenodd" d="${AF_WORD}"/>`)};
const spring=(t,r,z)=>{if(t<=0)return 0;const w=2*Math.PI/r,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+(z*w/wd)*Math.sin(wd*t))};
/* The app's launch motion: a tick is drawn, it becomes the hand, the star spins in. */
function logoMotion(svg,done){
  const A=[.1432,.485],B=[.3223,.6641],C=[.7725,.1953],len=Math.hypot(B[0]-A[0],B[1]-A[1])+Math.hypot(C[0]-B[0],C[1]-B[1]);
  svg.innerHTML=`<path class="ck" fill="none" stroke="#fff" stroke-width=".1357" stroke-linecap="round" stroke-linejoin="round" d="M${A} L${B} L${C}" stroke-dasharray="${len} ${len}"/><path class="hd"/><path class="sr1" d="${STARD}"/>`;
  const ck=$('.ck',svg),hd=$('.hd',svg),st=$('.sr1',svg);let t0;
  const about=(c,s,r)=>`translate(${c[0]} ${c[1]}) rotate(${r}) scale(${s}) translate(${-c[0]} ${-c[1]})`;
  const f=n=>{t0??=n;const t=(n-t0)/1000,d=io3(seg(t,.05,.42)),m=io3(seg(t,.55,.95)),s=t-.86;
    ck.style.display=m>0||d<=0?'none':'';ck.setAttribute('stroke-dashoffset',len*(1-d));hd.style.display=m>0?'':'none';
    if(m>0)hd.setAttribute('d',smooth(CHECK.map((p,i)=>[lerp(p[0],HAND[i][0],m),lerp(p[1],HAND[i][1],m)])));
    st.style.opacity=cl(s/.1);st.setAttribute('transform',about(SC,Math.max(.001,spring(s,.4,.5)),lerp(45,0,out3(cl(s/.4)))));
    if(t<1.7)requestAnimationFrame(f);else done&&done()};
  if(calm){svg.innerHTML=`<path d="${HANDD}"/><path d="${STARD}"/>`;done&&done()}else requestAnimationFrame(f);
}

/* ---------- themes, from the app's ThemeViews.swift ---------- */
const TH=[['classic','AleeFin Classic',0,'f3f8f5','159947'],['midnight','Midnight',1,'0b120e','159947'],['desertPalm','Desert Palm',1,'122E2C','F5C85B'],['pinkPearl','Pink Pearl',0,'FCF0F3','B8557F'],['blackGold','Black Gold',1,'0A0908','D4B24C'],['lilacSorbet','Lilac Sorbet',0,'D8CFF0','47389C'],['deepSapphire','Deep Sapphire',1,'050B1E','4F8DF7'],['sunsetCorniche','Sunset Corniche',0,'FDF1EC','D96A46'],['royalPlum','Royal Plum',1,'473A70','E8C178'],['mintTea','Mint Tea',0,'CBE6D8','2D6E4D'],['gulfCitrus','Gulf Citrus',1,'2A3E8C','EE6B57'],['oasisClay','Oasis Clay',0,'E7D7B2','AE5A34'],['henna','Henna',1,'7A3D31','F0AE5E'],['captainsLinen','Captain’s Linen',0,'F1ECE2','2A3E8C'],['desertDusk','Desert Dusk',1,'15100C','D08C50'],['oliveGrove','Olive Grove',0,'ECEFE5','3D5234'],['ghafGreen','Ghaf Green',1,'0B130F','52A86F'],['cobaltPaper','Cobalt Paper',0,'EEEAE2','2C4FA0']]
 .map(t=>({id:t[0],name:t[1],dark:!!t[2],bg:'#'+t[3],ac:'#'+t[4],free:t[0]==='classic'||t[0]==='midnight'}));
let theme=TH[0];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(cl(v,0,255)).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>hex(rgb(a).map((v,i)=>lerp(v,rgb(b)[i],t))),lum=h=>{const [r,g,b]=rgb(h).map(v=>v/255);return .299*r+.587*g+.114*b};
function paint(t){
  theme=t;const s=document.documentElement.style,set=(k,v)=>s.setProperty(k,v);
  document.documentElement.classList.toggle('dark',t.dark);document.documentElement.style.colorScheme=t.dark?'dark':'light';
  if(t.id==='classic'){['--ac','--on-ac','--bg','--card','--ink','--sec','--hero1','--hero2','--hero3','--btn','--on-btn','--night','--vio','--neg'].forEach(k=>s.removeProperty(k))}
  else{const on=lum(t.ac)>.58?t.bg:'#ffffff';
    set('--ac',t.ac);set('--on-ac',on);set('--bg',t.bg);set('--ink',t.dark?'#f6f8f6':mix(t.ac,'#0a0f0c',.86));
    set('--card',t.dark?mix(t.bg,'#ffffff',.1):mix(t.bg,'#ffffff',.72));set('--sec',t.dark?mix(t.bg,'#ffffff',.74):mix(t.bg,'#10150f',.66));
    set('--neg',t.dark?'#ff8080':'#d84848');set('--vio',t.id==='lilacSorbet'?'#5f7a00':t.dark?'#b79bff':'#7a46ea');
    if(t.dark){set('--hero1',mix(t.bg,t.ac,.34));set('--hero2',mix(t.bg,t.ac,.12));set('--hero3',mix(t.bg,'#000000',.3));set('--btn',t.ac);set('--on-btn',on);set('--night',mix(t.bg,'#000000',.45))}
    else{set('--hero1',mix(t.ac,'#ffffff',.14));set('--hero2',t.ac);set('--hero3',mix(t.ac,'#000000',.38));set('--btn','#ffffff');set('--on-btn',mix(t.ac,'#000000',.35));set('--night',mix(t.ac,'#000000',.72))}}
  $('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--hero2').trim();
  silks.forEach(k=>k.colors());still.forEach(f=>f());
}
const col=k=>{const v=getComputedStyle(document.documentElement).getPropertyValue(k).trim();return v.length===4?'#'+[...v.slice(1)].map(c=>c+c).join(''):v};

/* ---------- flowing colour (WebGL), with the CSS gradient as fallback ---------- */
const silks=[],still=[];
function silk(cv){
  const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl){cv.remove();return null}
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r,m;uniform float t;uniform vec3 c1,c2,c3;
  float w(vec2 p){float v=0.;for(int i=0;i<4;i++){float f=float(i);p+=vec2(sin(p.y*1.3+t*.22+f*1.7),cos(p.x*1.15-t*.18+f*2.1))*.62;v+=sin(p.x*1.05+p.y*.8+f);}return v*.25;}
  void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);float n=w(p*1.7+vec2(0.,t*.05));float e=.012;float dx=w((p+vec2(e,0.))*1.7+vec2(0.,t*.05))-n;
  vec3 c=mix(c3,c2,smoothstep(-.1,.75,u.y+n*.22));float glow=exp(-2.6*dot(p-m,p-m));c=mix(c,c1,cl(glow*.95+n*.16));c+=(c1*.5+.12)*pow(max(0.,1.-abs(n*2.6+.1)),7.)*.16;c+=dx*1.3*c1;gl_FragColor=vec4(c,1.);}`.replace('cl(glow*.95+n*.16)','clamp(glow*.95+n*.16,0.,1.)')));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){cv.remove();return null}gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(p,n),ur=U('r'),ut=U('t'),um=U('m'),u1=U('c1'),u2=U('c2'),u3=U('c3');const k={vis:false,mx:.35,my:.12,
   colors(){[[u1,'--hero1'],[u2,'--hero2'],[u3,'--hero3']].forEach(x=>gl.uniform3fv(x[0],rgb(col(x[1])).map(v=>v/255)));k.draw(performance.now())},
   size(){const s=.5,w=Math.max(1,cv.clientWidth*s|0),h=Math.max(1,cv.clientHeight*s|0);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}},
   draw(n){k.size();gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,calm?8:n/1000);gl.uniform2f(um,k.mx,k.my);gl.drawArrays(gl.TRIANGLES,0,3)}};
  cv.addEventListener('webglcontextlost',()=>cv.remove());
  new IntersectionObserver(e=>k.vis=e[0].isIntersecting).observe(cv);silks.push(k);return k;
}

/* ---------- hero ---------- */
const PAY=[{a:48.5,shop:'Coffee Corner',cat:'Dining'},{a:186.25,shop:'Fresh Market',cat:'Groceries'},{a:120,shop:'City Fuel',cat:'Transport'}];
const heroRig=$('#heroRig'),sms=$('#sms');
heroRig.innerHTML=phone(UI.home({rows:UI.homeRows.map(r=>UI.actRow(...r)).join('')}),{pops:`<div class="a banner"><img src="assets/icon.png" alt=""><div><div class="h"></div><div class="c sec" style="margin-top:4px"></div></div><div class="sp"></div><span class="ac">${I('checkmark_circle_fill',30)}</span></div>`});
let bal=128400,net=194500,busy=false,heroS=1;const pointer={x:0,y:0,tx:0,ty:0};
let queued=-1;
async function pay(i,auto){
  if(busy){if(!auto)queued=i;return}busy=true;const p=PAY[i],btn=$(`[data-pay="${i}"]`);if(!auto)btn.classList.add('on');
  const stage=$('.hero-stage'),w=stage.clientWidth,h=stage.clientHeight,m=small.matches,k=m?.8:cl(w/760,.72,1.1);
  const bx=m?w*.04:w*.5-213*heroS-150*k,by=m?96:h*.5+60*k,ix=w*.5-195,iy=h*.5-449*heroS+(m?0:20);
  sms.innerHTML=`<div class="who"><span class="ib">${I('chat_bubble_fill',15)}</span>Bank SMS<span>now</span></div><mark>AED ${fmt(p.a)}</mark> spent at <mark>${p.shop}</mark> with your card ending <mark>4821</mark>`;
  const at=(x,y,z,s,r)=>`translate3d(${x}px,${y}px,${z}px) rotateY(${r}deg) rotateZ(-2deg) scale(${s})`;
  await anim(sms,[{opacity:0,transform:at(bx-120,by+150,-260,k*.8,40)},{opacity:1,offset:.4},{opacity:1,transform:at(bx,by,150,k,10)}],{duration:950,easing:'cubic-bezier(.16,1,.3,1)'});
  for(const q of $$('mark',sms)){q.classList.add('on');await wait(330)}
  await wait(420);
  const isl=$('.island',heroRig);
  await anim(sms,[{},{opacity:1,offset:.7},{opacity:0,transform:at(ix,iy,40,.1,-14)}],{duration:620,easing:'cubic-bezier(.6,0,.75,.2)'});
  isl.animate([{transform:'none'},{transform:'scale(1.35,1.18)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.34,1.5,.64,1)'});
  const bn=$('.banner',heroRig);$('.h',bn).innerHTML=`Logged: AED ${fmt(p.a)}<br>at ${p.shop}`;$('.sec',bn).textContent=`${p.cat} · Everyday Account`;
  anim(bn,[{opacity:0,transform:'translateY(-26px) translateZ(6px) scale(.5,.4)'},{opacity:1,transform:'translateY(34px) translateZ(110px) scale(1.12)'}],{duration:900,easing:'cubic-bezier(.2,1.25,.35,1)'});
  await wait(420);
  const acts=$('.acts',heroRig),t=document.createElement('div');t.innerHTML=UI.actRow('arrow_up_right',p.shop,'22-Dec-2026',fmt(p.a),0);const row=t.firstChild;row.classList.add('fresh');acts.prepend(row);
  row.animate([{height:0,opacity:0,transform:'translateX(-40px)'},{height:'63px',opacity:1,transform:'none'}],{duration:calm?1:850,easing:'cubic-bezier(.16,1,.3,1)'});
  while(acts.children.length>5)acts.lastChild.remove();
  bal-=p.a;net-=p.a;roll($('.bal .roll',heroRig),fmt(bal));roll($('.net .roll',heroRig),fmt(net));
  if(!auto)$('#heroSay').textContent=`Logged AED ${fmt(p.a)} at ${p.shop}. Balance is now AED ${fmt(bal)}.`;
  await wait(2100);row.classList.remove('fresh');
  await anim(bn,[{},{opacity:0,transform:'translateY(-40px) translateZ(20px) scale(.8)'}],{duration:480,easing:'ease-in'});
  btn.classList.remove('on');busy=false;if(queued>=0){const q=queued;queued=-1;pay(q)}
}
let touched=false;$$('[data-pay]').forEach(b=>b.onclick=()=>{touched=true;if(small.matches)scrollTo({top:scrollY+$('.try').getBoundingClientRect().top-92,behavior:calm?'auto':'smooth'});pay(+b.dataset.pay)});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){pointer.tx=e.clientX/innerWidth-.5;pointer.ty=e.clientY/innerHeight-.5}},{passive:true});
function heroFrame(n,p){
  const h=$('.hero-stage'),w=h.clientWidth,H=h.clientHeight,m=small.matches;heroS=m?Math.min(.8,w/440,(innerHeight-150)/900):Math.min((innerHeight-60)/900,w/560,1.06);
  const sw=calm?0:Math.sin(n/2600),sv=calm?0:Math.cos(n/3300),enter=out5(seg(n-t0,intro,intro+1500));
  heroRig.style.transform=`translate3d(${m?w*.06:w*.08}px,${(m?26:26)+p*-90+(1-enter)*240}px,${(1-enter)*-500-p*260}px) rotateX(${9+sv*1.6-pointer.y*9+p*16}deg) rotateY(${-21+sw*3+pointer.x*17+(1-enter)*46+p*24}deg) rotateZ(${3+sv*.6}deg) scale(${heroS})`;
  heroRig.style.setProperty('--sx',-70+((n/60)%260));heroRig.style.opacity=enter;
}

/* ---------- pinned story ---------- */
const followRig=$('#followRig');followRig.innerHTML=phone('',{screens:[UI.calendar(),UI.insights(),UI.flow(),UI.savings()],pops:UI.dayCard+UI.mixPop+UI.flowPop+UI.jarPop});
const fS=$$('.scr',followRig),fP=$$('.pop',followRig),fA=$$('.follow-copy article'),fT=$$('.ticks i'),days=$$('.day',followRig).map(d=>[d,$('u',d)]),today=$('.day[data-d="22"]',followRig);
const src=[$('.src',fS[0]),$('.src',fS[1]),$('.src',fS[2]),$('.src',fS[3])],donuts=$$('.donut',followRig),din=$$('.dining',followRig),ribs=$$('.sankey',followRig),jars=$$('.jar,.jarx',followRig),plant=$('.plant',followRig);
const POSE=[{y:-23,x:9,z:3},{y:21,x:8,z:-3},{y:-19,x:7,z:2},{y:20,x:9,z:-2}];let jarAt=0,jarOn=false,storyP=0;
function storyFrame(n,p){
  storyP=p;const m=small.matches,w=$('.follow-stage').clientWidth,h=$('.follow-stage').clientHeight,s=m?Math.min(w/470,.84):Math.min((innerHeight-128)/900,w/640,1);
  const x=cl(p)*4,k=Math.min(3,Math.floor(x)),q=x-k,go=k<3?io3(seg(q,.8,1)):0,f=k+go,a=POSE[k],b=POSE[Math.min(3,k+1)];
  const sw=calm?0:Math.sin(n/2900),e=out3(seg(p,-.12,.02));
  followRig.style.transform=`translate3d(${m?0:w*.02}px,${(m?449*s-h/2+14:36)+(1-e)*160}px,${-Math.sin(go*Math.PI)*260}px) rotateX(${lerp(a.x,b.x,go)+sw}deg) rotateY(${lerp(a.y,b.y,go)*(m?.8:1)+sw*2.4+(1-e)*-30}deg) rotateZ(${lerp(a.z,b.z,go)}deg) scale(${s})`;
  followRig.style.setProperty('--sx',-70+p*620%170);
  fS.forEach((el,i)=>{const d=i-f;el.style.visibility=Math.abs(d)<1?'visible':'hidden';el.style.transform=`translateX(${d>0?d*100:d*28}%)`;el.style.filter=d<0&&d>-1?`brightness(${1+d*.25})`:''});
  fA.forEach((el,i)=>{const inn=i===0?1:out3(seg(x,i-.1,i+.1)),ou=i===3?0:seg(x,i+.76,i+.9),o=inn*(1-ou);el.style.opacity=o;el.style.visibility=o<.01?'hidden':'visible';el.style.transform=`translateY(${(m?0:-50)}%) translateY(${(1-inn)*70-ou*60}px)`});
  fT.forEach((el,i)=>el.style.setProperty('--p',cl(x-i)));
  /* each chapter plays inside the screen, then its card lifts off the glass */
  fP.forEach((el,i)=>{const l=i===3?io3(seg(x,3.12,3.42)):io3(seg(x-i,.4,.62))*(1-io3(seg(x-i,.76,.9)));el.style.setProperty('--l',l);el.style.opacity=l>.001?1:0;el.style.visibility=l>.001?'visible':'hidden';const side=(m?0:[-46,40,-52,34][i])*l;el.style.transform=`translate3d(${side}px,${(m&&i===0?-250:m&&i===1?-60:m&&i===2?-40:i===0?-60:0)*l}px,${1+l*(m?60:150)}px) rotateY(${[7,-7,6,-6][i]*l}deg) scale(${1+l*(m?-.09:.05)})`;src[i].style.opacity=1-l*(i===0?0:.92)});
  if(x<1.1){const r=seg(x,-.35,.34)*23;days.forEach(([d,u],i)=>u.style.setProperty('--k',out3(cl(r-i))));today.style.setProperty('--halo',seg(x,.3,.4))}
  if(x>.7&&x<2.1){const v=io3(seg(x,.92,1.36));donuts.forEach(d=>d.style.setProperty('--p',v));din.forEach(d=>d.style.setProperty('--halo',seg(x,1.38,1.5)))}
  if(x>1.7&&x<3.1){const v=seg(x,1.94,2.4);ribs.forEach(r=>{r.style.setProperty('--p',lerp(.27,1,io3(v)));$$('.node',r).forEach((e2,i)=>e2.style.setProperty('--q',out3(seg(v,.62+i*.05,.86+i*.03))))})}
  const on=x>2.92;if(on&&!jarOn)jarAt=n;jarOn=on;
  if(on||!jars[0]._d){const el=calm?100:on?(n-jarAt)/1000:0,o={rate:.4,target:.2,elapsed:el,time:calm?1:n/1000,accent:col('--ac'),ink:col('--ink'),onAccent:col('--on-ac')};jars.forEach(j=>{UI.drawJar(j,o);j._d=1});UI.drawPlant(plant,{stage:8,grow:calm?1:out3(cl(el/1.6)),time:calm?0:n/1000,accent:o.accent})}
}

/* ---------- shared loan ---------- */
/* Sara records a repayment, Omar confirms it, the answer goes back to Sara. Only then do both cards change.
   Each screen is titled with its owner's name so visitors can tell the phones apart (the app shows the other person's). */
const lA=$('#loanA'),lB=$('#loanB'),lb=$('#loanBtn'),ls=$('#loanSay'),duo=[lA,lB];
lA.innerHTML=phone(UI.loan({n:'Sara',o:'Omar',t:'Borrowed',lent:0}));lB.innerHTML=phone(UI.loan({n:'Omar',o:'Sara',t:'Lent Out',lent:1}));
let step=0,left=2000;
const send=async(toOmar,txt)=>{if(calm)return;const f=$('.fly'),m=small.matches,w=$('.wire'),d=(m?w.offsetHeight:w.offsetWidth)/2+(m?20:50),at=(k,y,sc)=>`translate(-50%,-50%) translate(${m?0:k*d}px,${m?k*d:y}px) scale(${sc})`,k=toOmar?1:-1;
  f.textContent=txt;await f.animate([{opacity:0,transform:at(-k,0,.6)},{opacity:1,transform:at(-k*.7,-14,1),offset:.2},{opacity:1,transform:at(k*.7,14,1),offset:.8},{opacity:0,transform:at(k,0,.6)}],{duration:1150,easing:'cubic-bezier(.5,0,.3,1)'}).finished};
const slot=(r,h)=>{const s=$('.slot',r);if(h){s.innerHTML=`<div><div class="card wait">${h}</div></div>`;void s.offsetWidth;s.classList.add('open')}else s.classList.remove('open')};
const look=async r=>{if(!small.matches)return;scrollTo({top:scrollY+r.parentNode.getBoundingClientRect().top-88,behavior:calm?'auto':'smooth'});await wait(calm?50:650)};
const settle=(r,lent)=>{slot(r);$('.new',r).style.width='10%';$('.pct',r).textContent='70%';roll($('.rem .roll',r),fmt(left));const t=document.createElement('div');t.innerHTML=UI.loanRow(lent,'22-Dec-2026','500.00');const e=t.firstChild;$('.ledger',r).prepend(e);e.animate([{height:0,opacity:0,marginBottom:0},{height:'80px',opacity:1,marginBottom:'12px'}],{duration:calm?1:800,easing:'cubic-bezier(.16,1,.3,1)'});if(!calm)$('.live',r).animate([{transform:'none'},{transform:'scale(1.35)'},{transform:'none'}],{duration:800,delay:300,easing:'cubic-bezier(.3,1.4,.5,1)'})};
async function loanNext(){
  if(lb.disabled)return;lb.disabled=true;
  if(step===0){await look(lA);
    slot(lA,`<div class="row"><div class="b" style="font-weight:500">Repayment</div><div class="sp"></div><div class="amt neg">−${M('500.00')}</div></div><div class="row tag" style="gap:5px;margin-top:8px;letter-spacing:0;font-size:13px">${I('clock',14)}Waiting for Omar</div>`);
    ls.textContent='Sara has paid 500. Omar is asked to confirm.';await wait(900);await Promise.all([send(true,'500 paid'),wait(500).then(()=>look(lB))]);
    slot(lB,`<div class="tag">WAITING FOR YOU</div><div class="row" style="margin-top:8px"><div class="b" style="font-weight:500">Sara repaid</div><div class="sp"></div><div class="amt ac">+${M('500.00')}</div></div><div class="go">Confirm</div>`);
    step=1;lb.textContent='Confirm as Omar';ls.textContent='Omar’s turn. Nothing changes until he confirms.'}
  else if(step===1){await look(lB);$('.go',lB)?.animate([{transform:'none'},{transform:'scale(.93)'},{transform:'none'}],{duration:300});await wait(300);
    left=1500;settle(lB,1);ls.textContent='Omar confirmed. Letting Sara know.';await wait(small.matches?1300:700);await Promise.all([send(false,'Confirmed'),wait(500).then(()=>look(lA))]);
    settle(lA,0);ls.textContent='Omar confirmed. Both phones now show AED 1,500.00 left.';step=2;await wait(900);lb.textContent='Start again'}
  else{left=2000;duo.forEach(r=>{$('.new',r).style.width='0';$('.pct',r).textContent='60%';roll($('.rem .roll',r),fmt(left));$('.ledger',r).firstChild.remove()});step=0;lb.textContent='Pay back 500 as Sara';ls.textContent='Both phones show AED 2,000.00 left.'}
  lb.disabled=false;
}
lb.onclick=loanNext;lB.addEventListener('click',e=>{if(e.target.closest('.go'))loanNext()});
function loanFrame(n,p){
  const m=small.matches,w=lA.parentNode.clientWidth,s=m?Math.min(.8,w/440):Math.min(.8,w/440,(innerHeight-150)/900),e=out3(seg(p,.02,.42)),sw=calm?0:Math.sin(n/3000);
  [lA,lB].forEach((r,i)=>{const d=i?1:-1;r.style.setProperty('--s',s);r.style.transform=`translate3d(${m?0:d*(1-e)*160}px,${m?10:(1-e)*90}px,${m?0:(1-e)*-300}px) rotateX(${m?5:7+sw*.7*d}deg) rotateY(${(m?-d*10:-d*lerp(52,17,e))+sw*1.6}deg) rotateZ(${m?0:d*1.5}deg) scale(${s})`;r.style.transformOrigin='0 0';r.style.setProperty('--sx',-90+p*200)});
}

/* ---------- more features: cards that open ---------- */
const {ic,A:tint}=UI,line=(i,t,s,a,c='ac',late='')=>`<div class="card row ${late}">${ic(i,19,42,'var(--ac)',tint(13))}<div style="min-width:0"><div class="h" style="font-size:16px">${t}</div><div class="c sec" style="margin-top:4px">${s}</div></div><div class="sp"></div><div class="amt ${c}">${a}</div></div>`,
bar=(v,w)=>`<div class="fbar"><i style="--v:${v}%;--w:${w}s"></i></div>`,top2=(a,b)=>`<div class="row"><div class="h" style="font-size:16px">${a}</div><div class="sp"></div><div class="c sec">${b}</div></div>`;
const DEMO={
 say:()=>`<div class="say">Spent 45 on petrol</div>${line('car_fill','Petrol','Transport, today','−'+M('45.00'),'neg','late')}`,
 ask:()=>`<div class="say">How much did I spend on groceries?</div><div class="card late" style="justify-self:start;max-width:88%;border-radius:20px 20px 20px 6px;font-size:16px;line-height:1.4">You spent <b>${M('1,240.00')}</b> on groceries this month. That is 90 less than last month.</div>`,
 budget:()=>`<div class="card">${top2('Groceries',M('260.00')+' left')}${bar(74,.2)}<div style="height:14px"></div>${top2('Dining',M('355.00')+' left')}${bar(41,.35)}</div>${line('checkmark_alt','Electricity Bill','Due 20-Dec, ticked by itself',M('415.30'),'','late')}`,
 health:()=>`<div class="card row" style="gap:18px"><svg class="dial" width="104" height="104" viewBox="0 0 104 104"><g transform="rotate(-90 52 52)"><circle cx="52" cy="52" r="44"/><circle class="v" cx="52" cy="52" r="44" pathLength="100"/></g><text x="52" y="62" text-anchor="middle" font-size="30" font-weight="800" fill="var(--ink)" font-family="Nunito">82</text></svg><div><div class="h">Financial Health</div><div class="s sec" style="line-height:1.4;margin-top:6px">You save part of your income and your bills are paid on time.</div></div></div>`,
 save:()=>`${line('arrow_down_left','Salary arrived','22-Dec-2026','+'+M('12,500.00'))}<div class="card late">${top2('Set aside first','10%')}${bar(10,1.1)}<div class="row" style="margin-top:14px"><div><div class="c sec">To savings</div><div class="amt ac" style="font-size:19px;margin-top:5px">${M('1,250.00')}</div></div><div class="sp"></div><div style="text-align:right"><div class="c sec">Left to spend</div><div class="amt" style="font-size:19px;margin-top:5px">${M('11,250.00')}</div></div></div></div>`,
 salary:()=>`<div class="card">${top2('Service charge','Best month: Dec')}<div class="months">${[42,38,55,47,60,52,35,40,66,71,83,100].map((v,k)=>`<i class="${v===100?'hi':''}" style="--v:${v}%;--k:${k}"></i>`).join('')}</div><div class="row c sec" style="justify-content:space-between;margin-top:8px"><span>Jan</span><span>Dec</span></div></div>`,
 gold:()=>[['Gold, 24K','120 g at a live price','cube_fill'],['Apartment','Property','house_fill'],['Index fund','Stocks and ETFs','graph_square_fill']].map((r,i)=>`<div class="card row late" style="--w:${.1+i*.13}s">${ic(r[2],19,42,'var(--ac)',tint(13))}<div><div class="h" style="font-size:16px">${r[0]}</div><div class="c sec" style="margin-top:4px">${r[1]}</div></div></div>`).join(''),
 recap:()=>`<div class="card late" style="--w:.1s;background:linear-gradient(150deg,var(--hero1),var(--hero3));color:var(--on-hero);padding:20px"><div class="c" style="font-size:13px;opacity:.9">December 2026</div><div style="font:800 24px/1.2 var(--display);margin:10px 0 14px">You kept ${M('5,215.50')} this month.</div><div class="s" style="line-height:1.45">You spent 12% less than in November. Groceries were your biggest category.</div></div>`,
 split:()=>`${line('cart','Dinner','Split between 3','−'+M('240.00'),'neg')}<div class="card late">${['You','Omar','Bilal'].map((n,i)=>`<div class="row" style="gap:10px;padding:6px 0"><div class="ib" style="width:30px;height:30px;font-size:13px;font-weight:700;background:${i?tint(14):'var(--track)'}">${n[0]}</div><div class="s">${n}</div><div class="sp"></div>${i?'<span class="c sec">In Loans</span>':''}<div class="amt ${i?'ac':''}">${M('80.00')}</div></div>`).join('')}</div>`,
 amanat:()=>`${line('lock_shield_fill','Holding for Fatima','Safekeeping',M('3,000.00'),'')}<div class="card row late"><div><div class="c sec">Your net worth</div><div class="amt" style="font-size:20px;margin-top:5px">${M('194,500.00')}</div></div><div class="sp"></div><div class="chip">Not counted</div></div>`,
 badge:()=>`<div class="card">${top2('30 days in a row','Badge earned')}<div class="days" style="margin-top:14px">${Array.from({length:30},(_,k)=>`<i style="--k:${k}"></i>`).join('')}</div></div><div class="card row late" style="--w:1s">${ic('gift_fill',19,42,'var(--ac)',tint(13))}<div class="s" style="line-height:1.35">Pro themes unlocked for 7 days</div></div>`,
 safe:()=>[['cloud_fill','Encrypted backup','Google Drive, today'],['doc_text_fill','Receipt','Kept with Fresh Market'],['square_grid_2x2_fill','Quick entry widget','Home Screen']].map((r,i)=>`<div class="card row late" style="--w:${.1+i*.13}s">${ic(r[0],19,42,'var(--ac)',tint(13))}<div><div class="h" style="font-size:16px">${r[1]}</div><div class="c sec" style="margin-top:4px">${r[2]}</div></div></div>`).join('')};
$$('.feat').forEach(d=>{const s=$('summary',d),v=$('.demo',d);let an=null;v.innerHTML=DEMO[v.dataset.demo]();
  s.onclick=e=>{e.preventDefault();const open=!d.classList.contains('on'),from=d.offsetHeight;an?.cancel();d.open=true;
    const to=open?d.offsetHeight:s.offsetHeight;void v.offsetWidth;d.classList.toggle('on',open);
    if(calm){d.open=open;return}
    an=d.animate([{height:from+'px'},{height:to+'px'}],{duration:open?620:420,easing:'cubic-bezier(.16,1,.3,1)'});an.onfinish=()=>{an=null;d.open=open}}});

/* ---------- kameti ---------- */
const PPL=['Ayesha','Bilal','Hamza','Fatima','Usman','Sara','Zain','Maryam','Imran','Noor'],MON=['Oct-2026','Nov-2026','Dec-2026','Jan-2027','Feb-2027','Mar-2027','Apr-2027','May-2027','Jun-2027','Jul-2027'];
const ring=$('#ring'),kc=$('#kcards');let round=2,rot=0,rotT=0,paid=new Set(),kRun=0,coins=[];
ring.innerHTML=`<div class="orbit"></div><div class="pot"><small>Pot this round</small><div class="roll" id="potN"></div></div>`+PPL.map(n=>`<div class="mem">${n[0]}<span>${n==='Sara'?'You':n}</span></div>`).join('');
const mem=$$('.mem',ring),pot=$('.pot',ring),orb=$('.orbit',ring);
kc.innerHTML=`<div class="card" style="text-align:center;padding:22px 16px 20px"><span class="chip" style="color:var(--vio);background:color-mix(in srgb,var(--vio) 13%,transparent);font-weight:700">${I('person_crop_circle_fill',13)}You manage</span><div class="cap" style="margin:14px 0">POT PER ROUND</div><div style="font-size:42px">${UI.R('10,000.00')}</div><div class="c sec" style="margin-top:14px">10 members × ${M('1,000.00')} monthly</div><div class="row c" style="justify-content:center;gap:4px;color:var(--vio);font-weight:600;margin-top:10px">${I('star_circle_fill',14)}Your turn: round 6, 01-Mar-2027</div></div>
<div class="card" style="padding:18px"><div class="row"><button class="arr" type="button" aria-label="Previous round" id="kPrev">${I('chevron_left',16)}</button><div class="sp" style="text-align:center" role="status"><div class="h" id="kT"></div><div class="c sec" id="kD" style="margin-top:3px"></div></div><button class="arr" type="button" aria-label="Next round" id="kNext">${I('chevron_right',16)}</button></div><div class="ksegs">${PPL.map(()=>'<i></i>').join('')}</div><div class="c sec" id="kS"></div></div><div id="kM" style="margin-top:14px"></div>`;
initRolls(kc);
const kList=()=>{const o=[5,round,(round+1)%10,(round+2)%10].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);return o};
function kDraw(){
  $('#kT').textContent=`Round ${round+1} of 10`;$('#kD').textContent=`01-${MON[round]}`;$$('.ksegs i',kc).forEach((e,i)=>e.classList.toggle('on',i<paid.size));
  $('#kS').innerHTML=`${paid.size} of 10 paid · ${M(fmt(paid.size*1000))} collected`;$('#kPrev').disabled=round===0;$('#kNext').disabled=round===9;
  const M2=$('#kM'),l=kList();if(M2._k!==round){M2._k=round;M2.innerHTML=l.map(i=>`<button type="button" class="card mrow" data-m="${i}"><span class="tick"></span><span><span class="row b" style="gap:8px">${PPL[i]}${i===5?'<span class="badge">You</span>':''}${i===round?'<span class="badge">Receives</span>':''}</span><span class="c sec" style="display:block;margin-top:3px">Everyday Account · 01-${MON[round]}</span></span><span class="sp"></span><span class="c state"></span></button>`).join('')}
  $$('.mrow',kc).forEach(b=>{const on=paid.has(+b.dataset.m);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);$('.tick',b).innerHTML=I(on?'checkmark_circle_fill':'circle',23);$('.state',b).textContent=on?'Paid':'Pending'});
  mem.forEach((e,i)=>{e.classList.toggle('paid',paid.has(i));e.classList.toggle('recv',i===round)});roll($('#potN'),fmt(paid.size*1000));
}
const drop=(from,to,ms)=>{const c=document.createElement('i');c.className='coin';ring.append(c);coins.push({c,from,to,t:performance.now(),ms})};
async function kPlay(r){const id=++kRun;round=r;rotT=-r*36;while(rotT-rot>180)rotT-=360;while(rotT-rot<-180)rotT+=360;paid.clear();kDraw();await wait(750);
  for(let i=0;i<10;i++){if(id!==kRun)return;const j=(r+1+i)%10;if(paid.has(j))continue;drop(j,-1,520);await wait(170);setTimeout(()=>{if(id===kRun){paid.add(j);kDraw()}},calm?0:360)}
  await wait(900);if(id!==kRun)return;for(let i=0;i<6;i++){drop(-1,r,600);await wait(80)}}
$('#kPrev').onclick=()=>kPlay(Math.max(0,round-1));$('#kNext').onclick=()=>kPlay(Math.min(9,round+1));
$('#kM').onclick=e=>{const b=e.target.closest('.mrow');if(!b)return;kRun++;const i=+b.dataset.m;if(paid.has(i))paid.delete(i);else{paid.add(i);drop(i,-1,520)}kDraw()};
kDraw();
let kSeen=false;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!kSeen){kSeen=true;o.disconnect();kPlay(2)}},{threshold:.5}).observe($('.ring-stage'));
function ringFrame(n){
  rot=lerp(rot,rotT,calm?1:.07);const w=$('.ring-stage').clientWidth,rx=Math.min(330,w/2-(small.matches?38:54)),rz=rx*.95,sm=small.matches,ry=sm?118:Math.min(rx*.46,142),ks=sm?.72:1;orb.style.cssText=`left:${-rx}px;top:${-rx}px;width:${rx*2}px;height:${rx*2}px;transform:scaleY(${ry/rx})`;
  const at=i=>{const a=(i*36+rot+90)*Math.PI/180;return[Math.cos(a)*rx,Math.sin(a)*ry,Math.sin(a)*rz*.5]};
  mem.forEach((e,i)=>{const [x,y,z]=at(i);e.style.transform=`translate3d(${x}px,${y}px,${z}px) scale(${(i===round?1.16:1)*ks})`;e.style.zIndex=Math.round(z+500)});
  pot.style.zIndex=500;pot.style.transform=`translateY(${8+(calm?0:Math.sin(n/900)*4)}px) scale(${sm?.8:1})`;
  coins=coins.filter(o=>{const t=cl((n-o.t)/(calm?1:o.ms)),P=i=>i<0?[0,8,0]:at(i),a=P(o.from),b=P(o.to),e=io3(t);o.c.style.zIndex=1200;o.c.style.transform=`translate3d(${lerp(a[0],b[0],e)}px,${lerp(a[1],b[1],e)-Math.sin(t*Math.PI)*90}px,${lerp(a[2],b[2],e)+40}px)`;if(t>=1){o.c.remove();return false}return true});
}

/* ---------- accounts ---------- */
const ACC=[['Everyday','Bank · AED',D+'13,200.00','#199e60','#0b6e3e','building_columns_fill'],['Savings','Bank · Savings · AED',D+'84,500.00','#6366f1','#4646b8','building_columns_fill'],['Travel Card','Card · USD','$5,000.00','#b63e80','#751b4e','creditcard_fill'],['Family','Bank · PKR','PKR 950,000.00','#9e623e','#67391f','building_columns_fill']];
const wal=$('#wallet');wal.innerHTML=ACC.map(a=>`<div class="wcard" style="--c1:${a[3]};--c2:${a[4]}"><div class="ib">${I(a[5],23)}</div><div><div class="h">${a[0]}</div><div class="c">${a[1]}</div></div><div class="sp"></div><div class="money" style="font-weight:600">${a[2]}</div></div>`).join('');
const wc=$$('.wcard',wal);roll($('#accTotal'),'128,400.00');
const RATE={AED:1,USD:1/3.6725,PKR:77};$$('[data-cur]',$('.pick')).forEach(b=>b.onclick=()=>{$$('.pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.cur;roll($('#accTotal'),(c==='USD'?'$':c==='PKR'?'PKR ':'')+fmt(128400*RATE[c],c==='PKR'?0:2),{cur:c==='AED'})});
function walletFrame(n,p){const e=io3(seg(p,.12,.52)),sw=calm?0:Math.sin(n/3100);wc.forEach((c,i)=>{const d=i-1.5;c.style.transform=`translate3d(${d*lerp(3,-13,e)}px,${lerp(d*18,d*138,e)}px,${lerp(i*26,0,e)}px) rotateX(${lerp(50,14,e)+sw}deg) rotateY(${lerp(-4,16,e)+sw*2}deg) rotateZ(${lerp(-14,-4,e)}deg)`})}

/* ---------- zakat ---------- */
const G24=491.25,AG=3.78;let nis='silver';const z=[1,2,3].map(i=>$('#z'+i)),zo=[1,2,3].map(i=>$('#zo'+i));
function zakat(){const [c,g,l]=z.map(e=>+e.value),tot=c+g*G24+l,N=nis==='gold'?87.48*G24:612.36*AG,due=tot>=N?tot*.025:0;
  z.forEach(e=>e.style.setProperty('--f',e.value/e.max));zo[0].innerHTML=M(fmt(c,0));zo[1].textContent=g+' g';zo[2].innerHTML=M(fmt(l,0));roll($('#zDue'),fmt(due));
  $('#zWhy').innerHTML=due?`Above nisab · 2.5% of ${M(fmt(tot))}`:`Below nisab. Nothing is due on ${M(fmt(tot))}`;$('#zBar').style.width=cl(tot/N)*100+'%';$('#zNis').innerHTML=due?'You hold more than the nisab':`${M(fmt(N-tot))} below the nisab`;
  $('#zN1').textContent=nis==='gold'?'87.48 g pure gold':'612.36 g pure silver';$('#zN2').innerHTML=`Price ${M(fmt(nis==='gold'?G24:AG))} / g`;$('#zN3').innerHTML=M(fmt(N));$('#zN4').textContent=nis==='gold'?'Gold gives a higher threshold. Silver is the other common view.':'Silver gives a lower threshold, so more people pay; many scholars recommend it. Gold is the other common view.'}
z.forEach(e=>e.addEventListener('input',zakat));$$('[data-nis]').forEach(b=>b.onclick=()=>{nis=b.dataset.nis;$$('[data-nis]').forEach(x=>x.setAttribute('aria-pressed',x===b));zakat()});zakat();
const cut=$('#moonCut');

/* ---------- turn it over ---------- */
const flipRig=$('#flipRig');flipRig.innerHTML=phone(UI.home({rows:UI.homeRows.map(r=>UI.actRow(...r)).join('')}),{back:camera});const facts=$$('.facts li');
function flipFrame(n,p){const m=small.matches,w=$('.flip-stage').clientWidth,h=$('.flip-stage').clientHeight,s=m?Math.min(h/620,w/480,.8):Math.min((innerHeight-150)/900,w/620,.98),a=io3(seg(p,.1,.42)),b=io3(seg(p,.56,.9)),sw=calm?0:Math.sin(n/2800);
  flipRig.style.transform=`translate3d(0,${m?449*s-h/2+30:34}px,${-Math.sin(a*Math.PI)*200-Math.sin(b*Math.PI)*200}px) rotateX(${8+Math.sin(a*Math.PI)*14}deg) rotateZ(${lerp(4,-5,a)+b*8}deg) rotateY(${-20+a*200+b*160+sw*2}deg) scale(${s})`;
  const hid=a>.5;if(flipRig._h!==hid){flipRig._h=hid;$$('.bal,.net',flipRig).forEach(e=>e.classList.toggle('hidden',hid))}const eye=$('.eye i',flipRig),t=a>.5?'eye_slash':'eye';if(eye.textContent!==t)eye.textContent=t;
  facts.forEach((e,i)=>e.style.setProperty('--o',calm?1:lerp(.3,1,seg(p,.02+i*.13,.14+i*.13))))}

/* ---------- theme shelf ---------- */
const shelf=$('#shelf');shelf.innerHTML=TH.map((t,i)=>{const c=t.dark?mix(t.bg,'#ffffff',.12):mix(t.bg,'#ffffff',.72),ink=t.dark?'#eef2ef':'#1b2620';return `<button type="button" class="tile" aria-pressed="${!i}" data-t="${i}" style="--ta:${t.ac};--tb:${t.bg};--tc:${c};--ti:${ink}"><span class="face"><svg viewBox="0 0 1 1" width="24" height="24" style="fill:${t.ac}"><path d="${HANDD}"/><path d="${STARD}"/></svg><span class="tc"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="17" fill="none" stroke="${t.ac}" stroke-opacity=".25" stroke-width="6"/><circle cx="21" cy="21" r="17" fill="none" stroke="${t.ac}" stroke-width="6" stroke-linecap="round" stroke-dasharray="72 200" transform="rotate(-90 21 21)"/></svg><span style="flex:1;display:grid;gap:8px"><span class="l"></span><span class="l" style="width:66%;background:${t.ac}"></span></span></span><span class="r"><span class="l"></span></span><span class="r" style="--ro:.4"><span class="l"></span></span></span>${t.name}<small>${t.free?'Free':'Pro'}</small></button>`}).join('');
shelf.onclick=e=>{const b=e.target.closest('.tile');if(!b)return;const t=TH[b.dataset.t],r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  const go=()=>{paint(t);$$('.tile').forEach(q=>q.setAttribute('aria-pressed',q===b));$('#themeSay').textContent=`This page is now wearing ${t.name}${t.free?', a free theme.':'. Pro themes have a one-minute try in the app.'}`};
  if(calm||!document.startViewTransition)return go();
  document.startViewTransition(go).ready.then(()=>{const R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));document.documentElement.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:900,easing:'cubic-bezier(.65,0,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(()=>{})};

/* ---------- start ---------- */
marks();$$('.rig').forEach(initRolls);
const S1=silk($('.hero .silk'));silk($('.final .silk'));silks.forEach(k=>k.colors());
still.push(()=>{jars.forEach(j=>j._d=0)});
let t0=performance.now(),intro=0;
const nav=performance.getEntriesByType('navigation')[0];
let seen=false;try{seen=sessionStorage.af;sessionStorage.af=1}catch(e){}
if(!seen&&!calm&&scrollY<10&&!location.hash){intro=1350;const l=document.createElement('div');l.className='launch';l.innerHTML='<svg viewBox="0 0 1 1"></svg>';document.body.append(l);const s=$('svg',l);
  logoMotion(s);setTimeout(()=>{const a=s.getBoundingClientRect(),b=$('.top .mark').getBoundingClientRect();l.style.background='transparent';l.style.pointerEvents='none';$('.top .mark').style.opacity=0;
    const bg=document.createElement('div');bg.className='launch';bg.style.zIndex=99;bg.style.pointerEvents='none';document.body.append(bg);requestAnimationFrame(()=>bg.style.opacity=0);setTimeout(()=>bg.remove(),600);
    s.animate([{transform:'none'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${b.width/a.width})`}],{duration:850,easing:'cubic-bezier(.65,0,.15,1)',fill:'forwards'}).finished.then(()=>{$('.top .mark').style.opacity='';l.remove()})},1500)}
const auto=new IntersectionObserver(e=>{if(e[0].isIntersecting){auto.disconnect();setTimeout(()=>{if(!touched)pay(0,true)},performance.now()-t0<intro+1900?intro+1900-(performance.now()-t0):250)}},{threshold:.42});auto.observe($('.hero-stage'));
let bigDone=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!bigDone){bigDone=true;logoMotion($('#bigmark'))}},{threshold:.6}).observe($('#bigmark'));

/* one loop; each scene runs only while it is near the screen */
const scenes=[['.hero',heroFrame,'out'],['.follow',storyFrame,'pin'],['.loans',loanFrame,'in'],['.ring-stage',ringFrame,'in'],['.wallet',walletFrame,'in'],['.flip',flipFrame,'pin'],['.zakat',(n,p)=>{cut.setAttribute('cx',100-lerp(6,66,seg(p,.1,.75)));cut.setAttribute('cy',100-lerp(2,20,seg(p,.1,.75)))},'in']].map(([s,f,m])=>({el:$(s),f,m,p:null}));
const top=$('.top');
function frame(n){
  const H=innerHeight;pointer.x=lerp(pointer.x,pointer.tx,.06);pointer.y=lerp(pointer.y,pointer.ty,.06);
  if(S1){S1.mx=.36+pointer.x*.3;S1.my=.1-pointer.y*.2}
  silks.forEach(k=>{if(k.vis&&!calm)k.draw(n)});
  for(const s of scenes){const r=s.el.getBoundingClientRect();if(r.bottom<-80||r.top>H+80){s.p=null;continue}
    const t=s.m==='pin'?-r.top/(r.height-H):s.m==='out'?cl(-r.top/r.height):cl((H-r.top)/(H+r.height));s.p=s.p===null||calm?t:lerp(s.p,t,.14);s.f(n,s.p)}
  top.classList.toggle('solid',$('.setup').getBoundingClientRect().top<50||(small.matches&&scrollY>50));
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__af={pay,paint,TH};
})();
