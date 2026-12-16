(()=>{
const $=id=>document.getElementById(id),plain=s=>s.replace(/<[^>]+>/g,''),R=Calc.R,byId=Object.fromEntries(R.map(p=>[p.id,p]));
const fmt=v=>(Math.abs(v)<1e-2||Math.abs(v)>=1e4)?v.toExponential(1):String(+v.toPrecision(3));
function span(cas,id){
 const p=byId[id];
 if(p.d){let lo=-Infinity,hi=Infinity;for(const k of p.d){const s=span(cas,k);if(!s)return null;lo=Math.max(lo,s[0]);hi=Math.min(hi,s[1])}return lo<hi?[lo,hi]:null}
 if(id==='rhog')return span(cas,'mug');
 const rs=D[cas][id];return rs&&rs.length?[Math.min(...rs.map(r=>r[0])),Math.max(...rs.map(r=>r[1]))]:null}
function ticks(lo,hi,n){const sp=(hi-lo)||Math.abs(hi)||1,raw=sp/n,mag=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/mag,st=(f<1.5?1:f<3?2:f<7?5:10)*mag,t=[];
 for(let v=Math.ceil(lo/st-1e-9)*st;v<=hi+st*1e-9;v+=st)t.push(+v.toPrecision(12));return t}
function logTicks(lo,hi){const t=[];for(let k=Math.floor(Math.log10(lo))-1;k<=Math.ceil(Math.log10(hi));k++)for(const m of [1,2,5]){const v=m*Math.pow(10,k);if(v>=lo&&v<=hi)t.push(v)}return t}
function sample(s,id){const sp=span(s.cas,id);if(!sp)return null;const N=90,segs=[];let cur=[];
 for(let i=0;i<=N;i++){const T=sp[0]+(sp[1]-sp[0])*i/N,r=Calc.calc(s.cas,T,false,s.P).find(x=>x.p.id===id);
  if(r&&r.s==='ok')cur.push([T,r.si]);else if(cur.length){segs.push(cur);cur=[]}}
 if(cur.length)segs.push(cur);return{segs,sp}}
function draw(){
 const s=Tpf.state,sel=$('cp-prop').value,box=$('chart');
 if(!s||!sel){box.innerHTML='';$('cp-cap').textContent=s?'':I18N.t('ch_need');return}
 const p=byId[sel],d=sample(s,sel);
 if(!d||!d.segs.length){box.innerHTML='';$('cp-cap').textContent=I18N.t('ch_none');return}
 const pts=d.segs.flat(),xs=pts.map(q=>q[0]),vs=pts.map(q=>q[1]);
 const log=$('cp-log').checked&&Math.min(...vs)>0,x0=Math.min(...xs),x1=Math.max(...xs);
 let y0=Math.min(...vs),y1=Math.max(...vs);
 if(y0===y1){y0-=1;y1+=1}
 if(log){y0/=1.15;y1*=1.15}else{const pd=(y1-y0)*.06;y0-=pd;y1+=pd}
 const W=640,H=300,m={l:62,r:18,t:14,b:42},pw=W-m.l-m.r,ph=H-m.t-m.b;
 const X=t=>m.l+(t-x0)/((x1-x0)||1)*pw,Y=v=>log?m.t+ph-(Math.log10(v)-Math.log10(y0))/(Math.log10(y1)-Math.log10(y0))*ph:m.t+ph-(v-y0)/(y1-y0)*ph;
 let g='';
 (log?logTicks(y0,y1):ticks(y0,y1,5)).forEach(v=>{const y=Y(v);g+=`<line class="gridl" x1="${m.l}" x2="${W-m.r}" y1="${y}" y2="${y}"/><text class="tick" x="${m.l-8}" y="${y+4}" text-anchor="end">${fmt(v)}</text>`});
 ticks(x0,x1,6).forEach(t=>{const x=X(t);g+=`<line class="gridl" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t+ph}"/><text class="tick" x="${x}" y="${m.t+ph+18}" text-anchor="middle">${fmt(t)}</text>`});
 g+=`<line class="axis" x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${m.t+ph}"/><line class="axis" x1="${m.l}" x2="${W-m.r}" y1="${m.t+ph}" y2="${m.t+ph}"/><text class="tick" x="${m.l+pw/2}" y="${H-6}" text-anchor="middle">${I18N.t('ch_x')}</text>`;
 d.segs.forEach(sg=>{g+=sg.length>1?`<path class="line" d="${sg.map((q,i)=>(i?'L':'M')+X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join('')}"/>`:`<circle class="dot" cx="${X(sg[0][0])}" cy="${Y(sg[0][1])}" r="3"/>`});
 const cur=s.rows.find(r=>r.p.id===sel);
 if(cur&&(cur.s==='ok'||cur.s==='x')&&s.T>=x0&&s.T<=x1){const x=X(s.T),y=Y(cur.si);
  g+=`<line class="mk" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t+ph}"/><circle class="pt" cx="${x}" cy="${y}" r="5"><title>${s.T.toFixed(2)} K: ${fmt(cur.si)} ${p.si}</title></circle>`}
 $('cp-cap').textContent=plain(p.s)+' · '+I18N.pn(p)+(p.ph?' ('+plain(I18N.pp(p))+')':'')+' ['+(p.si||I18N.t('unitless'))+'] — '+D[s.cas].n+', '+I18N.t('ch_range',x0.toFixed(1),x1.toFixed(1))+(log?', '+I18N.t('ch_log'):'');
 box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${I18N.t('ch_aria',plain(p.s),I18N.pn(p),D[s.cas].n)}"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#5ee7ff"/><stop offset="1" stop-color="#d7ff3a"/></linearGradient></defs>${g}</svg>`}
function refresh(){
 const s=Tpf.state,sel=$('cp-prop'),old=sel.value;sel.innerHTML='';
 if(s)R.forEach(p=>{if(span(s.cas,p.id)){const o=document.createElement('option');o.value=p.id;o.textContent=plain(p.s)+' · '+I18N.pn(p)+' ('+I18N.tg(p.grp)+')';sel.appendChild(o)}});
 if([...sel.options].some(o=>o.value===old))sel.value=old;
 draw()}
$('cp-prop').addEventListener('input',draw);$('cp-log').addEventListener('input',draw);
document.addEventListener('tpf:update',refresh);refresh();
})();
