/* AleeFin's own screens, redrawn for the web from the app's SwiftUI views.
   Sample people and amounts only. */
(function(){
const I=(n,s,c)=>`<i class="f7" aria-hidden="true" style="font-size:${s}px${c?';color:'+c:''}">${n}</i>`;
const DP='M80.356 -37.353 L80.990 -36.756 L80.990 -38.569 C80.990 -42.562 78.191 -45.812 74.752 -45.812 L69.254 -45.812 C65.407 -61.840 52.302 -70.459 32.806 -70.459 C20.391 -70.459 18.796 -70.459 7.039 -70.459 C7.039 -70.459 10.569 -67.493 10.569 -58.152 L10.569 -45.803 L4.068 -45.803 C2.804 -45.803 1.618 -46.292 0.636 -47.215 L0.002 -47.811 L0.002 -45.998 C0.002 -42.003 2.802 -38.755 6.240 -38.755 L10.571 -38.755 C10.571 -38.755 10.571 -31.711 10.571 -31.711 L4.070 -31.711 C2.807 -31.711 1.621 -32.197 0.639 -33.123 L0.005 -33.719 L0.005 -31.909 C0.005 -27.916 2.804 -24.670 6.243 -24.670 L10.574 -24.670 C10.574 -24.670 10.574 -11.778 10.574 -11.778 C10.574 -2.701 7.044 -0.021 7.044 -0.021 L32.810 -0.021 C52.919 -0.021 65.607 -8.702 69.303 -24.677 L76.927 -24.677 C78.191 -24.677 79.377 -24.191 80.358 -23.268 L80.993 -22.671 L80.993 -24.482 C80.993 -28.475 78.193 -31.723 74.755 -31.723 L70.316 -31.723 C70.391 -32.869 70.431 -34.041 70.431 -35.246 C70.431 -36.451 70.389 -37.620 70.311 -38.767 L76.927 -38.767 C78.188 -38.767 79.377 -38.280 80.358 -37.355 Z M21.128 -66.934 L31.899 -66.934 C46.390 -66.934 54.784 -60.515 57.288 -45.810 L21.128 -45.805 L21.128 -66.934 Z M31.991 -3.539 L21.126 -3.539 L21.126 -24.672 L57.264 -24.677 C54.923 -11.370 47.384 -3.920 31.991 -3.539 Z M58.091 -35.239 C58.091 -34.034 58.065 -32.860 58.011 -31.718 L21.128 -31.714 L21.128 -38.757 L58.014 -38.762 C58.065 -37.625 58.091 -36.453 58.091 -35.239 Z';
const D=`<svg class="dh" viewBox="0 -70.5 81 70.5" aria-hidden="true"><path fill-rule="evenodd" d="${DP}"/></svg>`;
const M=a=>`<span class="money">${D}${a}</span>`;
const fmt=(n,d=2)=>Number(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const A=p=>`color-mix(in srgb,var(--ac) ${p}%,transparent)`;
const N=p=>`color-mix(in srgb,var(--neg) ${p}%,transparent)`;
const V=p=>`color-mix(in srgb,var(--vio) ${p}%,transparent)`;

/* Rolling digits, like the app's own balance */
const STRIP='<span class="strip">'+[...'0123456789'].map(d=>`<b>${d}</b>`).join('')+'</span>';
function roll(el,text,{cur=true,instant=false}={}){
  const prev=el._t;if(prev===text&&el._cur===cur)return;
  const same=prev!==undefined&&prev.length===text.length&&el._cur===cur;
  el._t=text;el._cur=cur;el.classList.add('roll');el.setAttribute('aria-label',(cur?'AED ':'')+text);el.setAttribute('role','text');
  if(!same){
    const old=el._digits||[];
    el.innerHTML=(cur?`<span class="cur">${D}</span>`:'')+[...text].map(c=>/\d/.test(c)?`<span class="dg" aria-hidden="true">${STRIP}</span>`:`<span class="pt" aria-hidden="true">${c===' '?'&nbsp;':c}</span>`).join('');
    el._digits=[...el.querySelectorAll('.strip')];
    const want=text.replace(/\D/g,'');
    el._digits.forEach((s,i)=>{const o=old[old.length-el._digits.length+i];s.style.transition='none';s.style.setProperty('--n',instant||prev===undefined?want[i]:(o?o._n:0));s._n=o?o._n:0});
    if(prev!==undefined&&!instant)void el.offsetWidth;
    el._digits.forEach(s=>s.style.transition='');
  }
  const want=text.replace(/\D/g,'');
  el._digits.forEach((s,i)=>{s._n=+want[i];s.style.transitionDelay=(el._digits.length-i)*18+'ms';s.style.setProperty('--n',want[i])});
}
const R=(t,cls='',cur=true)=>`<span class="roll ${cls}" data-roll="${t}" data-cur="${cur?1:0}"></span>`;
const initRolls=root=>root.querySelectorAll('[data-roll]').forEach(e=>{if(e._t===undefined)roll(e,e.dataset.roll,{cur:e.dataset.cur==='1',instant:true})});

const status=(t='9:41')=>`<div class="a st-t">${t}</div><div class="a island"></div>
<svg class="a st-i" width="80" height="14" viewBox="0 0 80 14" fill="currentColor"><rect y="8.5" width="3.2" height="4.5" rx="1"/><rect x="5" y="6" width="3.2" height="7" rx="1"/><rect x="10" y="3.3" width="3.2" height="9.7" rx="1"/><rect x="15" y=".6" width="3.2" height="12.4" rx="1"/><g transform="translate(24.5,.6)" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M1.2 4.2a10.5 10.5 0 0 1 14.6 0"/><path d="M4 7.3a6.6 6.6 0 0 1 9 0"/></g><path d="M30.2 10.4a4 4 0 0 1 5.6 0L33 13.2z"/><rect x="48.6" y=".9" width="24.5" height="12" rx="4" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="50.2" y="2.5" width="21.3" height="8.8" rx="2.6"/><path d="M74.6 5v4a2.2 2.2 0 0 0 0-4z" opacity=".45"/></svg>`;
const nav=(title,right='')=>`<div class="glass a" style="left:16px;top:62px;width:44px;height:44px">${I('chevron_left',21)}</div><div class="a h" style="left:0;right:0;top:73px;text-align:center">${title}</div>${right}`;
const dots=`<div class="glass a ac" style="right:16px;top:62px;width:44px;height:44px">${I('ellipsis_circle',24)}</div>`;
const ic=(n,sz,box,c='var(--ac)',bg=A(12))=>`<div class="ib" style="width:${box}px;height:${box}px;background:${bg};color:${c}">${I(n,sz)}</div>`;
const TREND=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3.5V18a2.5 2.5 0 0 0 2.5 2.5H21"/><path d="M7 15l4-4.5 3.2 2.8L20 6.5"/><path d="M15.8 6.2H20.3V10.7"/></svg>`;
const heroTop=(icn,t,sub,badge)=>`<div class="row" style="gap:12px"><div class="ib ac" style="width:36px;height:36px;border-radius:12px;background:${A(14)}">${icn==='trend'?TREND(19):I(icn,19)}</div><div><div class="h">${t}</div><div class="c sec" style="margin-top:2px;font-size:11.5px">${sub}</div></div><div class="sp"></div><div class="chip" style="padding:4px 9px">${badge}</div></div>`;
const monthRow=t=>`<div class="row"><div class="arr">${I('chevron_left',15)}</div><div class="sp h" style="text-align:center">${t}</div><div class="arr" style="opacity:.35">${I('chevron_right',15)}</div></div>`;

/* ---- 3D phone. Cards in `pops` sit on their own depth above the glass. ---- */
function phone(html,{pops='',back='',screens=null}={}){
  const edges=Array.from({length:11},(_,i)=>`<i class="edge" style="transform:translateZ(${-1.6*(i+1)}px)"></i>`).join('');
  const scr=screens?screens.map(s=>`<div class="scr">${s}</div>`).join(''):`<div class="scr">${html}</div>`;
  return `<div class="ph3"><i class="ph-back">${back}</i>${edges}<div class="ph-front"><div class="win">${scr}<i class="sheen"></i></div></div>${pops}</div>`;
}
const camera=`<span class="cam"><b></b><b></b><b></b></span><svg class="backmark" viewBox="0 0 1 1" data-mark></svg>`;

/* ---- Home ---- */
const actRow=(i,t,d,a,pos)=>`<div class="act"><div class="row" style="gap:12px;height:63px">${ic(i,17,34,pos?'var(--ac)':'var(--neg)',pos?A(10):N(10))}<div><div style="font-size:15.5px;font-weight:500">${t}</div><div class="c sec" style="margin-top:6px;font-weight:400">${d}</div></div><div class="sp"></div><div class="amt ${pos?'ac':'neg'}">${pos?'+':'−'}${M(a)}</div></div></div>`;
const quick=(i,t,c)=>`<div style="width:69px;text-align:center"><div class="ib" style="width:53px;height:53px;margin:0 auto;background:var(--fill);border:1px solid color-mix(in srgb,${c} 28%,transparent);color:${c}">${i}</div><div class="c sec" style="margin-top:9px">${t}</div></div>`;
const home=({bal='128,400.00',net='194,500.00',rows=''}={})=>`${status()}
 <div class="ib a" style="left:20px;top:76px;width:53px;height:53px;background:var(--fill);color:var(--sec);overflow:hidden">${I('person_fill',44)}</div>
 <div class="a ac" style="left:86px;top:78px;font-size:15px;font-weight:500">Good morning</div><div class="a" style="left:86px;top:100px;font-size:20px;font-weight:600;letter-spacing:-.025em">Sara Khan</div>
 ${[[273,'search',24],[333,'gear_alt',25]].map(b=>`<div class="ib a ac" style="left:${b[0]}px;top:77px;width:49px;height:49px;background:var(--fill);border:1px solid ${A(22)}">${I(b[1],b[2])}</div>`).join('')}
 <div class="herocard a" style="left:16px;right:16px;top:145px;height:356px"></div>
 <div class="a cap" style="left:32px;top:180px;letter-spacing:.13em">AVAILABLE WEALTH</div><div class="a chip" style="right:32px;top:177px;height:23px;padding:0 13px;gap:5px">${I('calendar',14)}22-Dec-2026</div>
 <div class="a bal" style="left:32px;top:220px;font-size:41px">${R(bal,'big')}</div><div class="ib a sec eye" style="left:345px;top:221px;width:36px;height:36px;background:var(--fill)">${I('eye',19)}</div>
 <div class="a sec" style="left:32px;top:273px;font-size:13px">Available across your accounts</div>
 <div class="a cap" style="left:32px;top:323px;font-weight:500;letter-spacing:.11em">NET WORTH</div><div class="a net" style="left:32px;top:344px;font-size:15px">${R(net,'')}</div>
 <div class="a" style="left:201px;top:322px;width:.5px;height:42px;background:var(--hair)"></div><div class="ib a ac" style="left:216px;top:323px;width:38px;height:38px;border:4px solid var(--track)">${I('square_pencil',14)}</div><div class="a cap" style="left:260px;top:329px;font-size:9.5px">DAYS RECORDED</div><div class="a" style="left:260px;top:343px;font-size:12px;font-weight:600">88 days</div>
 <div class="a row" style="left:28px;top:392px;width:346px;justify-content:space-between">${quick(I('arrow_right_arrow_left',25),'Transfer','var(--ac)')}${quick(I('arrow_right_arrow_left_circle',24),'Loan','#ff9034')}<div style="width:69px;text-align:center;margin-top:-1px"><div class="ib ac" style="width:63px;height:63px;margin:0 auto;background:color-mix(in srgb,var(--ac) 24%,var(--card));box-shadow:inset 0 0 6px rgba(255,255,255,.5),0 0 0 .5px var(--hair)">${I('plus',27)}</div><div class="c" style="margin-top:9px;font-weight:600">Add</div></div>${quick(I('doc_text_viewfinder',25),'Scan','var(--ac)')}${quick(I('smallcircle_circle',25),'Goal','#35b8cc')}</div>
 <div class="a seg" style="left:16px;right:16px;top:510px"><div class="on">Overview</div><div>Insights</div></div>
 <div class="card a" style="left:16px;right:16px;top:561px;height:340px;padding:16px;overflow:hidden"><div class="row" style="margin-bottom:5px"><div class="h">Recent Activity</div><div class="sp"></div><div class="sec" style="font-size:13px">Latest</div></div><div class="acts">${rows}</div></div>`;
const homeRows=[['arrow_down_left','Salary','21-Dec-2026','12,500.00',1],['arrow_up_right','Electricity Bill','20-Dec-2026','415.30',0],['arrow_up_right','Online Books','19-Dec-2026','95.00',0],['arrow_up_right','Pharmacy','18-Dec-2026','62.00',0]];

/* ---- Financial Calendar ---- */
const heat={1:3,3:1,4:1,5:2,6:1,8:1,9:1,10:2,11:1,13:1,14:1,15:4,16:1,18:2,19:1,20:1,21:1},inc=[13,21];
const HC=[0,20,34,52,82];
function calendar(){let cells='';
 for(let d=1;d<=31;d++){const i=d+1,x=16+(i%7)*48.3,y=Math.floor(i/7)*50.3,h=heat[d]||0,t=d===22;
  cells+=`<div class="a day" data-d="${d}" style="left:${x}px;top:${y}px;width:48px;text-align:center"><div class="ib num ${t?'today':''}" style="width:36px;height:36px;margin:0 auto;font-size:13.5px;font-weight:${t||h===4?700:500}${t||h===4?';color:#fff':''}"><u style="background:${t?'var(--ac)':h?`color-mix(in srgb,var(--neg) ${HC[h]}%,var(--card))`:'transparent'}"></u><em>${d}</em></div><div class="row" style="justify-content:center;gap:2px;margin-top:3px;height:3px">${inc.includes(d)?'<i class="dash" style="background:var(--ac)"></i>':''}${h||t?'<i class="dash" style="background:var(--neg)"></i>':''}</div></div>`}
 return `${status()}${nav('Financial Calendar',dots)}<div class="a seg" style="left:16px;right:16px;top:126px"><div class="on">Month</div><div>Year</div></div>
 <div class="herocard a" style="left:16px;right:16px;top:172px;height:188px;padding:16px">${heroTop('trend','December','So far this month',I('arrowtriangle_up_fill',11)+'Saved')}<div style="margin:17px 0 15px;font-size:34px">${R('5,215.50')}</div><div class="hr"></div>
 <div class="row" style="margin-top:14px">${[['arrow_down_left','Income','13,150.00','var(--ac)'],['arrow_up_right','Expense','7,934.50','var(--neg)']].map(r=>`<div class="row" style="flex:1;gap:12px"><div class="ib" style="width:28px;height:28px;border-radius:10px;color:${r[3]};background:color-mix(in srgb,${r[3]} 14%,transparent)">${I(r[0],14)}</div><div><div class="c sec">${r[1]}</div><div style="font-weight:600;margin-top:2px">${M(r[2])}</div></div></div>`).join('')}</div></div>
 <div class="card a src" style="left:16px;right:16px;top:376px;height:396px"><div class="row a" style="left:16px;right:16px;top:16px"><div class="arr">${I('chevron_left',15)}</div><div class="sp"></div><div class="h" style="font-size:16px">December 2026</div><div class="chip" style="margin-left:9px">${I('doc_text_search',14)}Recap</div><div class="sp"></div><div class="arr">${I('chevron_right',15)}</div></div>
 ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>`<div class="a c sec" style="left:${16+i*48.3}px;width:48px;text-align:center;top:60px">${d}</div>`).join('')}<div class="a" style="left:0;top:87px">${cells}</div>
 <div class="hr a" style="left:16px;right:16px;top:344px"></div><div class="a row c sec" style="left:16px;top:361px;gap:8px">Less ${HC.slice(1).map(c=>`<i style="width:12px;height:12px;border-radius:4px;background:color-mix(in srgb,var(--neg) ${c}%,var(--card))"></i>`).join('')} More</div><div class="a chip" style="right:16px;top:355px">${I('square_grid_3x2_fill',13)}Heat</div></div>`}
const dayLine=(t,c,a)=>`<div class="row" style="gap:12px;margin-top:12px">${ic('arrow_up_right',15,32,'var(--neg)',N(12))}<div><div style="font-size:14px;font-weight:500">${t}</div><div class="c sec" style="margin-top:3px">${c}</div></div><div class="sp"></div><div class="amt neg" style="font-size:14px">−${M(a)}</div></div>`;
const dayCard=`<div class="card pop" data-pop="0" style="left:12px;width:402px;top:640px;padding:16px"><div class="row" style="gap:12px"><div class="ib ac" style="width:48px;height:48px;border-radius:17px;border:1.5px solid var(--ac);flex-direction:column"><div style="font:600 20px/20px var(--round)">22</div><div class="c" style="font-weight:600">DEC</div></div><div><div class="h">Tuesday</div><div class="c sec" style="margin-top:4px">December 22</div></div><div class="sp"></div><div class="chip">Today</div></div>${dayLine('Coffee Corner','Dining','48.50')}${dayLine('Fresh Market','Groceries','186.25')}</div>`;

/* ---- Insights ---- */
const DC=['var(--ac)','#ff9500','#87878c','var(--neg)','color-mix(in srgb,var(--ac) 55%,var(--card))'];
const CAT=[['Groceries',.30],['Bills',.25],['Family',.20],['Transport',.15],['Dining',.10]];
const donut=(p,r=80,ir=54.4)=>{let a=0;const o=[];p.forEach((v,i)=>{const g=.028,a0=a*2*Math.PI+g,a1=(a+v)*2*Math.PI-g;a+=v;const rr=9,R1=r-rr,R0=ir+rr,g1=rr/R1,g0=rr/R0,P=(q,t)=>`${(80+q*Math.sin(t)).toFixed(2)} ${(80-q*Math.cos(t)).toFixed(2)}`,L=(a1-a0-2*g0)>Math.PI?1:0;
 o.push(`<path d="M${P(R1,a0+g1)}A${R1} ${R1} 0 ${L} 1 ${P(R1,a1-g1)}L${P(R0,a1-g0)}A${R0} ${R0} 0 ${L} 0 ${P(R0,a0+g0)}Z" style="fill:${DC[i]};stroke:${DC[i]}" stroke-width="${2*rr}" stroke-linejoin="round"/>`)});return `<svg class="donut" width="160" height="160" viewBox="0 0 160 160">${o.join('')}</svg>`};
const mono=pts=>{const n=pts.length,m=[],d=[];for(let i=0;i<n-1;i++)d.push((pts[i+1][1]-pts[i][1])/(pts[i+1][0]-pts[i][0]));for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:(2*d[i-1]*d[i])/(d[i-1]+d[i]));let s=`M${pts[0]}`;for(let i=0;i<n-1;i++){const h=(pts[i+1][0]-pts[i][0])/3;s+=`C${pts[i][0]+h} ${pts[i][1]+h*m[i]} ${pts[i+1][0]-h} ${pts[i+1][1]-h*m[i+1]} ${pts[i+1]}`}return s};
const mixCard=(cls,style)=>`<div class="card ${cls}" style="${style};padding:16px"><div class="cap" style="font-size:8.5px;font-weight:700">SPENDING MIX</div><div class="h" style="margin:9px 0 13px">Spending in Dec-2026</div><div class="row" style="gap:16px"><div style="position:relative;height:160px">${donut(CAT.map(c=>c[1]))}<div class="a" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><div class="cap" style="font-size:8px">SPENT</div><div style="font-size:14px;font-weight:600">7,934</div><div class="sec" style="font-size:8.5px;font-weight:500">AED</div></div></div><div style="flex:1">${CAT.map((c,i)=>`<div class="row ${i===4?'dining':''}" style="gap:8px;height:26px"><i style="width:8px;height:8px;border-radius:4px;background:${DC[i]}"></i><span style="font-size:13px;font-weight:500">${c[0]}</span><div class="sp"></div><span class="sec" style="font-size:10px;font-weight:500">${Math.round(c[1]*100)}%</span></div>`).join('')}</div></div></div>`;
const insights=()=>{const fig=(t,v)=>`<div style="flex:1"><div class="c sec">${t}</div><div class="h ac" style="margin-top:4px">${M(v)}</div></div>`;
 return `${status()}<div class="a seg" style="left:16px;right:16px;top:66px"><div>Overview</div><div class="on">Insights</div></div>
 <div class="herocard a" style="left:16px;right:16px;top:114px;padding:16px">${monthRow('December 2026')}<div style="height:16px"></div>${heroTop('arrow_up_right','Spent','Compared with the month before',I('arrow_down_right',11)+'12% less')}<div style="margin:16px 0 15px;font-size:34px">${R('7,934.50')}</div><div class="hr"></div><div class="row" style="margin-top:14px">${fig('Income','13,150.00')}${fig('Saved','5,215.50')}</div></div>
 <div class="card a row" style="left:16px;right:16px;top:368px;padding:16px;gap:12px"><div style="position:relative;width:34px;height:34px"><svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="none" style="stroke:var(--track)" stroke-width="4"/><circle class="score" cx="17" cy="17" r="15" fill="none" style="stroke:var(--ac)" stroke-width="4" stroke-linecap="round" stroke-dasharray="79.2 200" transform="rotate(-90 17 17)"/></svg><div class="a ac" style="inset:0;text-align:center;line-height:34px;font-size:13px;font-weight:700">84</div></div><div><div class="cap" style="font-size:8.5px">FINANCIAL HEALTH</div><div style="font-weight:600;margin-top:4px;font-size:14.5px">Strong position</div></div><div class="sp"></div><div class="c ac" style="font-weight:600">See what helps</div></div>
 ${mixCard('a src','left:16px;right:16px;top:450px')}
 <div class="card a" style="left:16px;right:16px;top:708px;height:300px;padding:16px"><div class="cap" style="font-weight:700">TREND</div><div class="row" style="margin-top:7px"><div class="h">Income vs expense</div></div><svg style="margin-top:6px" width="338" height="180">${[8,58,108].map(y=>`<path d="M0 ${y}H338" style="stroke:var(--hair)"/>`).join('')}<path d="${mono([[0,40],[68,34],[135,38],[203,24],[270,28],[338,12]])}" fill="none" style="stroke:var(--ac)" stroke-width="2.5"/><path d="${mono([[0,96],[68,84],[135,100],[203,78],[270,70],[338,82]])}" fill="none" style="stroke:var(--neg)" stroke-width="2.5"/></svg></div>`};
const mixPop=mixCard('pop','left:28px;width:370px;top:462px').replace('class="card pop"','class="card pop" data-pop="1"');

/* ---- Account flow ---- */
function sankey(){const it=[['tray_arrow_down','Saved here',.40,'#34a853'],['cart','',.18,'#e5484d'],['house','',.16,'#f0912b'],['person_2','',.12,'#a855d6'],['ellipsis','',.09,'#5b5bd6'],['bag','',.05,'#e8467c']];
 const X0=-14,aw=104,gap=144,H=208;let y=0;const pos=it.map(i=>{const h=Math.max(46,i[2]*H),o={y,h};y+=h+13;return o});const tot=y-13;let off=tot/2-H/2,rib='',nodes='';const px=X0+aw+gap;
 it.forEach((i,k)=>{const w=i[2]*H,py=pos[k].y+pos[k].h/2-w/2,sx=X0+aw,b=gap*.42;rib+=`<path d="M${sx} ${off}C${sx+b} ${off} ${px-b} ${py} ${px} ${py}V${py+w}C${px-b} ${py+w} ${sx+b} ${off+w} ${sx} ${off+w}Z" fill="${i[3]}" opacity=".4"/><rect x="${px}" y="${py}" width="8" height="${w}" fill="${i[3]}" opacity=".85"/>`;off+=w;
  const ny=pos[k].y+pos[k].h/2-23;nodes+=`<div class="a node" style="left:${px+8}px;top:${ny}px;background:color-mix(in srgb,${i[3]} 10%,var(--card))"><i class="a" style="left:0;top:0;bottom:0;width:4px;background:${i[3]}"></i>${i[1]?`<div class="c" style="white-space:nowrap;font-size:11.5px">${i[1]}</div>`:''}<div class="row" style="gap:7px"><span class="sec">${I(i[0],k?19:15)}</span><span class="c">${Math.round(i[2]*100)}%</span></div></div>`});
 return `<div class="sankey" style="height:${tot+4}px"><svg class="a rib" style="left:0;top:0" width="338" height="${tot}">${rib}</svg><div class="a acct" style="left:${X0}px;top:${tot/2-120}px;width:${aw}px"><span class="sec">${I('building_columns',29)}</span><div style="font-weight:600;line-height:18px">Everyday<br>Account</div><div class="c">${M('12,500.00')}</div><div class="c sec">Total flow</div></div>${nodes}</div>`}
const st=(t,v,c)=>`<div style="flex:1"><div class="c sec">${t}</div><div style="font-weight:600;font-size:14.5px;margin-top:4px;color:${c}">${M(v)}</div></div>`;
const flow=()=>`${status()}${nav('Everyday Account',dots)}<div class="card a" style="left:16px;right:16px;top:122px;padding:16px;height:760px">${monthRow('December 2026')}
 <div class="row ac" style="gap:6px;margin-top:16px;font-weight:600;font-size:14.5px">${I('slider_horizontal_3',18)}Income &amp; Expenses</div><div class="h" style="margin-top:7px">What you earned and what you spent</div>
 <div class="row" style="gap:12px;margin-top:16px">${st('Income','12,500.00','var(--ac)')}${st('Expenses','7,500.00','var(--neg)')}${st('Saved here','5,000.00','var(--ac)')}</div>
 <div class="row c sec" style="gap:7px;margin:14px 0">${I('hand_draw',19)}Swipe sideways · Tap a category for its details</div><div class="src">${sankey()}</div></div>`;
const flowPop=`<div class="card pop" data-pop="2" style="left:28px;width:370px;top:304px;padding:16px;overflow:hidden">${sankey()}</div>`;

/* ---- Savings Jar ---- */
const jarBody=c=>`<div class="cap" style="font-weight:600">THIS MONTH’S JAR</div><div style="height:8px"></div>${monthRow('December 2026')}<div class="row" style="gap:20px;margin:18px 0"><canvas class="${c}" width="288" height="346" style="width:120px;height:144px"></canvas><div><div class="ac" style="font:700 44px/1 var(--round)"><span class="jarpct">40</span>%</div><div class="sec" style="margin-top:4px">of income kept</div><div class="c ac" style="font-weight:600;margin-top:12px">20% target reached</div></div></div><div class="hr"></div><div class="row" style="margin-top:14px;align-items:flex-start;gap:4px">${[['Income','13,150.00'],['−'],['Expenses','7,934.50'],['='],['Savings','5,215.50',1]].map(t=>t.length===1?`<div class="sec" style="font-weight:600;padding-top:18px">${t[0]}</div>`:`<div style="flex:1"><div class="c sec">${t[0]}</div><div style="font-weight:600;font-size:13px;margin-top:4px;color:${t[2]?'var(--ac)':'inherit'}">${M(t[1])}</div></div>`).join('')}</div>`;
const savings=()=>`${status()}${nav('Your Savings',dots)}<div class="card a src" style="left:16px;right:16px;top:128px;padding:20px">${jarBody('jarx')}</div>
 <div class="card a" style="left:16px;right:16px;top:496px;padding:16px;height:330px;text-align:center"><div class="cap" style="font-weight:600;text-align:left">MONEY PLANT</div><canvas class="plant" width="440" height="440" style="width:220px;height:220px;margin-top:2px"></canvas><div class="c sec">Grows with everything you have saved so far</div></div>`;
const jarPop=`<div class="card pop" data-pop="3" style="left:28px;width:370px;top:140px;padding:20px">${jarBody('jar')}</div>`;

/* ---- Shared loan ---- */
const loan=o=>`${status()}<div class="glass a" style="left:16px;top:62px;width:44px;height:44px">${I('chevron_left',21)}</div><div class="glass a ac" style="right:16px;top:62px;width:180px;height:44px;justify-content:space-around;padding:0 8px">${I('person_2_fill',27)}${I('square_arrow_up',25)}${I('ellipsis_circle',25)}</div>
<div class="a" style="left:16px;top:120px;font-size:34px;font-weight:700;letter-spacing:-.025em">${o.n}</div>
<div class="card a" style="left:16px;right:16px;top:180px;padding:16px"><div class="row" style="gap:12px"><div class="ib" style="width:48px;height:48px;background:var(--track);font-weight:700;font-size:16px">${o.n[0]}</div><div><div class="h">${o.n}</div><div class="s sec" style="margin-top:5px">${o.t} · ⇄ ${o.o}</div></div></div>
<div class="hr" style="margin:16px 0"></div><div class="row"><div class="cap" style="font-weight:700">PAID BACK SO FAR</div><div class="sp"></div><div class="c ac pct" style="font-weight:600">60%</div></div>
<div class="segs"><i style="width:20%"></i><i style="width:15%"></i><i style="width:20%"></i><i style="width:5%"></i><i class="new" style="width:0"></i></div>
<div class="row" style="margin-top:16px;align-items:flex-end"><div><div class="c sec" style="margin-bottom:9px">Remaining</div><div style="font-size:30px" class="rem">${R('2,000.00')}</div></div><div class="sp"></div><div style="text-align:right"><div class="c sec" style="margin-bottom:5px">Principal</div><div class="b" style="font-weight:600;font-size:16px">${M('5,000.00')}</div></div></div></div>
<div class="a" style="left:16px;right:16px;top:436px"><div class="slot"></div>
<div class="card" style="background:color-mix(in srgb,var(--ac) 13%,var(--card));padding:16px;display:flex;gap:12px;align-items:center"><div class="ib ac" style="width:40px;height:40px;background:${A(14)}">${I('person_2_fill',20)}</div><div><div class="h" style="font-size:16px">Shared with ${o.o}</div><div class="c sec" style="line-height:15px;margin-top:4px">Every payment shows up for both of you and needs both of you to agree.</div><div class="row c ac live" style="gap:4px;margin-top:4px;font-weight:600;width:max-content;transform-origin:0 50%">${I('dot_radiowaves_left_right',15)}Live</div></div></div>
<div class="sec" style="font-size:14px;font-weight:500;margin:18px 0 10px">ACTIVITY</div><div class="ledger">${loanRow(o.lent,'20-Dec-2026','250.00')}${loanRow(o.lent,'01-Dec-2026','1,000.00')}</div></div>`;
function loanRow(lent,d,a){return `<div class="card lrow"><div class="row" style="gap:12px;height:80px;padding:0 16px">${ic(lent?'arrow_down_left':'arrow_up_right',19,44,lent?'var(--ac)':'var(--neg)',lent?A(10):N(10))}<div><div class="b" style="font-weight:500">Repayment</div><div class="c sec" style="margin:3px 0">${d}</div><div class="row c sec" style="gap:4px">${I('checkmark_seal_fill',13)}Agreed</div></div><div class="sp"></div><div class="amt ${lent?'ac':'neg'}">${lent?'+':'−'}${M(a)}</div></div></div>`}

/* ---- Canvas ports of AFSavingsJarPainter and AFMoneyPlantPainter ---- */
const ease3=x=>1-Math.pow(1-x,3),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
function drawJar(cv,{rate,target,elapsed,time,accent,ink,onAccent}){
 const c=cv.getContext('2d',{willReadFrequently:true}),s=Math.min(cv.width/100,cv.height/120);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(s,0,0,s,(cv.width-100*s)/2,(cv.height-120*s)/2);
 const bottom=108,fh=74,al=(col,a)=>{c.globalAlpha=a;return col};
 c.fillStyle=ink;c.globalAlpha=.06;rr(c,16,30,68,82,18);c.fill();rr(c,29,20,42,12,4);c.fill();c.globalAlpha=1;
 const level=rate*ease3(cl((elapsed-.3)/1.6));
 c.save();rr(c,19,33,62,76,15);c.clip();
 if(level>.001){const top=bottom-level*fh,am=1.8;c.beginPath();c.moveTo(16,115);for(let x=16;x<=84;x+=2)c.lineTo(x,top+Math.sin(x*.17+time*2.2)*am);c.lineTo(84,115);c.closePath();
  const g=c.createLinearGradient(50,top,50,bottom);g.addColorStop(0,accent+"80");g.addColorStop(1,accent);c.fillStyle=g;c.fill();
  for(let k=0;k<5;k++){const cy=(time*.35+k*.23)%1,y=bottom-cy*(bottom-top),x=26+(k*29)%48+Math.sin(time*2+k)*1.5,r=1.1+(k%3)*.5;c.strokeStyle='#fff';c.globalAlpha=.55*(1-cy);c.lineWidth=.8;c.beginPath();c.arc(x,y,r,0,7);c.stroke()}c.globalAlpha=1}
 const coins=Math.min(10,Math.floor(rate*10)+(rate>0?1:0));
 for(let i=0;i<coins;i++){const rx=i%2?59:41,ry=bottom-3-Math.floor(i/2)*4.6,t=cl((elapsed-.2-i*.18)/.45);if(t<=0)continue;const y=10+(ry-10)*t*t,w=t<1?Math.sin(t*Math.PI*3)*4:0;c.beginPath();c.ellipse(rx+w*.2,y,9,2.6,0,0,7);c.fillStyle='#FAD46B';c.fill();c.strokeStyle='#D69E2E';c.lineWidth=.9;c.stroke()}
 c.restore();
 const ty=bottom-Math.min(target,1)*fh;c.strokeStyle=ink;c.globalAlpha=.35;c.lineWidth=1;c.setLineDash([3,3]);c.beginPath();c.moveTo(21,ty);c.lineTo(79,ty);c.stroke();c.setLineDash([]);
 c.fillStyle='#fff';c.globalAlpha=.3;rr(c,23,40,4,30,2);c.fill();c.globalAlpha=.28;c.lineWidth=2;rr(c,16,30,68,82,18);c.stroke();rr(c,29,20,42,12,4);c.stroke();c.globalAlpha=1;
 c.fillStyle=accent;rr(c,25,10,50,11,4);c.fill();c.fillStyle='rgba(255,255,255,.18)';rr(c,25,10,50,4,2);c.fill();
 c.save();c.translate(72,24);c.rotate(Math.sin(time*1.3)*.06);c.strokeStyle=ink;c.globalAlpha=.4;c.lineWidth=.8;c.beginPath();c.moveTo(0,0);c.lineTo(6,12);c.stroke();c.globalAlpha=1;c.fillStyle=accent;rr(c,-4,12,26,14,3);c.fill();c.fillStyle=onAccent;c.font='800 9px Inter,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(Math.round(rate*100)+'%',9,19.6);c.restore();
}
function drawPlant(cv,{stage,grow,time,accent}){
 const c=cv.getContext('2d',{willReadFrequently:true}),s=cv.width/100;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(s,0,0,s,0,0);
 const L='#5CB85C',LD='#338542',TR='#785438',bx=50,by=72;const el=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7);c.fill()};
 el(30,94,40,4,'rgba(0,0,0,.1)');
 c.beginPath();c.moveTo(31,76);c.lineTo(69,76);c.lineTo(64,95);c.quadraticCurveTo(50,97,36,95);c.closePath();c.fillStyle=accent;c.fill();const g=c.createLinearGradient(31,76,69,96);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.18)');c.fillStyle=g;c.fill();
 rr(c,28,69,44,9,3);c.fillStyle=accent;c.fill();c.fillStyle='rgba(255,255,255,.12)';c.fill();el(32,69.5,36,4.5,'#5C402B');
 c.fillStyle='#fff';c.beginPath();c.moveTo(50,80.5);c.quadraticCurveTo(50.6,84.9,55,85.5);c.quadraticCurveTo(50.6,86.1,50,90.5);c.quadraticCurveTo(49.4,86.1,45,85.5);c.quadraticCurveTo(49.4,84.9,50,80.5);c.fill();
 c.save();c.translate(bx,by);c.rotate(Math.sin(time*1.1)*2.5*Math.PI/180);c.translate(-bx,-by);
 const leaf=(x,y,a,l,deep)=>{if(l<.3)return;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=deep?LD:L;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-l*.42,l,0);c.quadraticCurveTo(l*.5,l*.42,0,0);c.fill();c.strokeStyle='rgba(51,133,66,.5)';c.lineWidth=.5;c.beginPath();c.moveTo(0,0);c.lineTo(l*.8,0);c.stroke();c.restore()};
 if(stage<6){const S=Math.max(1,stage),h=[0,9,15,22,30,36][S]*grow,n=[0,1,1,2,3,4][S],len=[0,5,7.5,8.5,10,11.5][S],b=-3;c.strokeStyle=LD;c.lineCap='round';c.lineWidth=S>=4?2.4:1.8;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+b,by-h*.5,bx,by-h);c.stroke();
  for(let i=0;i<n;i++){const f=n===1?.92:.4+.55*i/(n-1),x=bx+b*2*f*(1-f),y=by-h*f,fl=Math.sin(time*1.8+i)*.06,l=len*grow*(1-.12*f);leaf(x,y,-Math.PI*.83+fl,l,i%2===0);leaf(x,y,-Math.PI*.17-fl,l,i%2===1)}
  if(S>=3)leaf(bx,by-h,-Math.PI/2+Math.sin(time*1.5)*.05,len*.75*grow,false)}
 else{const i=stage-6,h=[26,28,30,30][i]*grow,r=[15,19,21,22][i]*grow;c.fillStyle=TR;c.beginPath();c.moveTo(bx-3,by);c.lineTo(bx-1.3,by-h);c.lineTo(bx+1.3,by-h);c.lineTo(bx+3,by);c.fill();c.strokeStyle=TR;c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(bx,by-h*.6);c.lineTo(bx-r*.55,by-h-r*.05);c.moveTo(bx,by-h*.7);c.lineTo(bx+r*.55,by-h-r*.05);c.stroke();
  const cy=by-h-r*.5,br=1+Math.sin(time*1.3)*.015;[[0,-.05,1,1],[-.72,.32,.72,1],[.72,.32,.72,1],[-.12,-.15,.8,0],[-.62,.22,.52,0],[.58,.18,.52,0]].forEach(q=>{c.fillStyle=q[3]?LD:L;c.beginPath();c.arc(bx+r*q[0],cy+r*q[1],r*q[2]*br,0,7);c.fill()});
  if(stage>=8)[[-.5,-.2],[.3,-.5],[.6,.35],[-.2,.45],[.1,0],[-.9,.45],[.95,.5]].forEach((q,k)=>{const x=bx+r*q[0],y=cy+r*q[1];if(stage===9&&k%2===0){c.fillStyle='#E64D3D';c.beginPath();c.arc(x,y,2.6*grow,0,7);c.fill()}else{c.fillStyle='#FABDD1';c.beginPath();c.arc(x,y,1.9*grow,0,7);c.fill();c.fillStyle='#FAD46B';c.beginPath();c.arc(x,y,.7*grow,0,7);c.fill()}})}
 c.restore();
}

window.UI={I,D,M,A,N,V,R,fmt,roll,initRolls,phone,camera,home,homeRows,actRow,calendar,dayCard,insights,mixPop,flow,flowPop,savings,jarPop,loan,loanRow,ic,drawJar,drawPlant,TREND};
})();
