const Calc=(()=>{
const U={rho:0.062427961,cp:1/4186.8,mu:2419.0883,k:0.57777893,nu:10.76391};
function ev(t,c,T){
 if(t==='v')return Math.exp(c[0]+c[1]/T+c[2]*Math.log(T)+c[3]*Math.pow(T,c[4]));
 if(t==='c'){const x=1-T/c[4];return c[0]*c[0]/x+c[1]-2*c[0]*c[2]*x-c[0]*c[3]*x*x-c[2]*c[2]*x*x*x/3-c[2]*c[3]*Math.pow(x,4)/2-c[3]*c[3]*Math.pow(x,5)/5}
 if(t==='d')return c[0]/Math.pow(c[1],1+Math.pow(1-T/c[2],c[3]));
 if(t==='p')return c.reduce((s,x,i)=>s+x*Math.pow(T,i),0);
 if(t==='h'){const a=c[2]/T,b=c[4]/T;return c[0]+c[1]*Math.pow(a/Math.sinh(a),2)+c[3]*Math.pow(b/Math.cosh(b),2)}
 if(t==='m')return Math.exp(c[0]+c[1]/T+c[2]*Math.log(T)+c[3]*Math.pow(T,c[4]));
 if(t==='g')return c[0]*Math.pow(T,c[1])/(1+c[2]/T+c[3]/(T*T));
 if(t==='w'){const x=1-T/647.096;return 17.863+58.606*Math.pow(x,.35)-95.396*Math.pow(x,2/3)+213.89*x-141.26*Math.pow(x,4/3)}}
const dist=(r,T)=>T<r[0]?r[0]-T:T-r[1];
function pick(rs,T,ex){
 if(!rs.length)return null;
 let r=rs.find(r=>T>=r[0]-1e-6&&T<=r[1]+1e-6);
 if(r)return{r,x:false};
 if(!ex)return{out:true};
 r=rs.reduce((a,b)=>dist(a,T)<=dist(b,T)?a:b);
 return dist(r,T)<=Math.max(.25*(r[1]-r[0]),25)?{r,x:true}:{out:true}}
const R=[
{id:'rho',grp:'cair',s:'ρ',n:'n_rho',ph:'',src:'Tabel 2-32',si:'kg/m³',br:'lbm/ft³',u:U.rho,f:(v,m)=>v*m},
{id:'cpl',grp:'cair',s:'C<sub>p</sub>',n:'n_cp',ph:'',src:'Tabel 2-153',si:'J/(kg·K)',br:'BTU/(lbm·°F)',u:U.cp,f:(v,m)=>v/m},
{id:'mul',grp:'cair',s:'μ',n:'n_mu',ph:'',src:'Tabel 2-313',si:'Pa·s',br:'lbm/(ft·h)',u:U.mu,f:v=>v},
{id:'nul',grp:'cair',s:'ν',n:'n_nu',ph:'ph_nu',src:'Tabel 2-313 dan 2-32',si:'m²/s',br:'ft²/s',u:U.nu,d:['mul','rho'],g:(a,b)=>a/b},
{id:'kl',grp:'cair',s:'k',n:'n_k',ph:'',src:'Tabel 2-315',si:'W/(m·K)',br:'BTU/(h·ft·°F)',u:U.k,f:v=>v},
{id:'prl',grp:'cair',s:'Pr',n:'n_pr',ph:'ph_pr',src:'Tabel 2-153, 2-313, 2-315',si:'',br:'',u:1,d:['cpl','mul','kl'],g:(c,m,k)=>c*m/k},
{id:'rhog',grp:'uap',s:'ρ',n:'n_rho',ph:'ph_rhog',src:'Tabel 2-141 (Tc, Pc, ω)',si:'kg/m³',br:'lbm/ft³',u:U.rho,h:1},
{id:'mug',grp:'uap',s:'μ',n:'n_mu',ph:'',src:'Tabel 2-312',si:'Pa·s',br:'lbm/(ft·h)',u:U.mu,f:v=>v},
{id:'nug',grp:'uap',s:'ν',n:'n_nu',ph:'ph_nu',src:'Tabel 2-312 dan ρ uap',si:'m²/s',br:'ft²/s',u:U.nu,d:['mug','rhog'],g:(a,b)=>a/b},
{id:'kg',grp:'uap',s:'k',n:'n_k',ph:'',src:'Tabel 2-314',si:'W/(m·K)',br:'BTU/(h·ft·°F)',u:U.k,f:v=>v},
{id:'prg',grp:'uap',s:'Pr',n:'n_pr',ph:'ph_prg',src:'Tabel 2-156, 2-312, 2-314',si:'',br:'',u:1,d:['cpg','mug','kg'],g:(c,m,k)=>c*m/k},
{id:'cpg',grp:'gas',s:'C<sub>p</sub>',n:'n_cp',ph:'ph_gi',src:'Tabel 2-156',si:'J/(kg·K)',br:'BTU/(lbm·°F)',u:U.cp,f:(v,m)=>v/m}];
function aux(cas,T,P){const d=D[cas];let ps=null,z=1,zok=false;
 const q=(d.ps||[]).find(r=>T>=r[0]-1e-6&&T<=r[1]+1e-6);if(q)ps=ev('v',q[3],T);
 let psub=null;if(!q&&d.ps&&d.ps.length&&T<d.ps[0][0])psub=ev('v',d.ps[0][3],d.ps[0][0]);
 if(d.tc&&P>0){const tr=T/d.tc,pr=P/(d.pc*1e6),b0=0.083-0.422/Math.pow(tr,1.6),b1=0.139-0.172/Math.pow(tr,4.2);z=1+(b0+d.w*b1)*pr/tr;zok=true}
 return{ps,psub,z,zok}}
function calc(cas,T,ex,P){
 const d=D[cas],res={},rgs={};
 const run=p=>{
  let o,rg='derived';
  if(p.d){const a=p.d.map(i=>res[i]);
   const bad=a.find(x=>x.s==='na')||a.find(x=>x.s==='out');
   o=bad?{s:bad.s,m:bad.m}:{s:a.some(x=>x.s==='x')?'x':'ok',v:p.g(...a.map(x=>x.v)),m:(a.find(x=>x.m)||{}).m}}
  else if(p.h){const x=aux(cas,T,P);rg=x.zok?'pitzer':'z1';
   if(!(P>0))o={s:'na'};
   else if((x.ps&&d.tc&&T<d.tc&&P>x.ps)||(x.psub&&P>x.psub))o={s:'out',m:'above_psat'};
   else if(x.z<=0.1)o={s:'out',m:'z_invalid'};
   else o={s:x.z<0.9?'x':'ok',v:P*d.m/(x.z*8314.462*T),m:x.z<0.9?'z_low':undefined}}
  else{const rs=d[p.id]||[],q=pick(rs,T,ex);
   rg=rs.length?rs.map(r=>r[0]+' – '+r[1]).join('; '):'-';
   if(!q)o={s:'na'};else if(q.out)o={s:'out'};
   else{let v=NaN;try{v=p.f(ev(q.r[2],q.r[3],T),d.m)}catch(e){}
    o=isFinite(v)&&v>0?{s:q.x?'x':'ok',v}:{s:'out'}}}
  res[p.id]=o;rgs[p.id]=rg};
 R.filter(p=>!p.d).forEach(run);R.filter(p=>p.d).forEach(run);
 return R.map(p=>{const o=res[p.id];return{p,s:o.s,si:o.v,br:o.v===undefined?undefined:o.v*p.u,rg:rgs[p.id],msg:o.m}})}
return{calc,aux,R}})();
