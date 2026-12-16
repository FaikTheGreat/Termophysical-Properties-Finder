(()=>{
const $=id=>document.getElementById(id),map={},ids=Object.keys(D);
const fmt=x=>(Math.abs(x)<1e-2||Math.abs(x)>=1e6)?x.toExponential(4):x.toPrecision(5);
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const label=c=>D[c].n+' ('+D[c].f+')';
const idx=ids.map(c=>({c,n:norm(D[c].n),f:norm(D[c].f),k:norm(c)}));
ids.sort((a,b)=>D[a].n.localeCompare(D[b].n)).forEach(c=>{map[label(c)]=c;const o=document.createElement('option');o.value=label(c);$('dl').appendChild(o)});
function resolve(q){
 const t=q.trim();if(!t)return{none:true};
 if(map[t])return{cas:map[t]};
 const n=norm(t);if(!n)return{sugg:[]};
 const ex=idx.filter(x=>x.n===n||x.f===n||x.k===n);
 if(ex.length===1)return{cas:ex[0].c};
 const pool=ex.length?ex:idx.filter(x=>x.n.startsWith(n)||x.n.includes(n)||x.f.startsWith(n));
 if(pool.length===1)return{cas:pool[0].c};
 pool.sort((a,b)=>(b.n.startsWith(n))-(a.n.startsWith(n))||D[a.c].n.length-D[b.c].n.length);
 return{sugg:pool.slice(0,6).map(x=>x.c)};
}
const Tpf=window.Tpf={resolve,label,state:null};
function note(t,type){const m=$('msg');m.hidden=!t;m.textContent=t||'';m.className='msg '+(type||'')}
function clear(){Tpf.state=null;document.dispatchEvent(new Event('tpf:update'));$('info').innerHTML='';['cair','uap','gas'].forEach(k=>$('tb-'+k).innerHTML='');$('uapwarn').hidden=true}
const cell=(v,u,c,b)=>'<td class="v '+c+'" data-label="'+(c==='si'?'SI':'British')+'">'+fmt(v)+(u?' <small>'+u+'</small>':'')+(b||'')+'</td>';
function run(){
 const r=resolve($('c').value);$('sugg').innerHTML='';
 if(r.none){clear();note(I18N.t('hint'),'');return}
 if(!r.cas){clear();note(I18N.t(r.sugg.length?'sugg':'nf'),'err');
  r.sugg.forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=label(c);b.onclick=()=>{$('c').value=label(c);run()};$('sugg').appendChild(b)});return}
 let T=parseFloat($('t').value);
 if(isNaN(T)){clear();note(I18N.t('tnan'),'err');return}
 const u=$('u').value;if(u==='C')T+=273.15;else if(u==='F')T=(T-32)/1.8+273.15;
 if(!(T>0)){clear();note(I18N.t('tzero'),'err');return}
 note('');
 const cas=r.cas,Pp=parseFloat($('p').value)*({kPa:1e3,atm:101325,bar:1e5}[$('pu').value]),A=Calc.aux(cas,T,Pp);
 const d=D[cas],i=(l,v,c)=>'<div class="i '+(c||'')+'"><span>'+l+'</span><b>'+v+'</b></div>';
 $('info').innerHTML=i(I18N.t('i_comp'),d.n+' · '+d.f,'big')+i('CAS',cas)+i(I18N.t('i_mm'),d.m+' g/mol')
  +i('K',T.toFixed(2))+i('°C',(T-273.15).toFixed(2))+i('°F',((T-273.15)*1.8+32).toFixed(2))+i('°R',(T*1.8).toFixed(2))
  +i(I18N.t('i_ps'),A.ps?(A.ps/1000).toPrecision(5)+' kPa':I18N.t('i_na'))+i('Z (Pitzer)',A.zok?A.z.toFixed(4):I18N.t('i_z1'));
 const out={cair:'',uap:'',gas:''},rows=Calc.calc(cas,T,$('x').checked,Pp);
 rows.forEach(r=>{
  const p=r.p,h='<tr><td class="sym" data-label="'+I18N.t('l_sym')+'">'+p.s+'</td><td data-label="'+I18N.t('l_prop')+'">'+I18N.pn(p)+(p.ph?'<span class="ph">'+I18N.pp(p)+'</span>':'')+'</td>';
  const e='<td class="rg" data-label="'+I18N.t('l_rg')+'">'+I18N.rg(r.rg)+'</td><td class="rg" data-label="'+I18N.t('l_src')+'">'+I18N.src(p.src)+'</td></tr>';
  if(r.s==='na')out[p.grp]+=h+'<td class="na" colspan="2" data-label="'+I18N.t('l_res')+'">'+I18N.t('na')+'</td>'+e;
  else if(r.s==='out')out[p.grp]+=h+'<td class="na" colspan="2" data-label="'+I18N.t('l_res')+'">'+(r.msg?I18N.t('m_'+r.msg):I18N.t('oor'))+'<span class="b o">'+I18N.t('nc')+'</span></td>'+e;
  else out[p.grp]+=h+cell(r.si,p.si,'si',r.s==='x'?'<span class="b x">'+(r.msg?I18N.t('m_'+r.msg):I18N.t('extrap'))+'</span>':'')+cell(r.br,p.br,'br')+e});
 for(const k in out)$('tb-'+k).innerHTML=out[k];
 const rg=rows.find(r=>r.p.id==='rhog'),w=$('uapwarn');
 if(!(Pp>0)){w.hidden=false;w.textContent=I18N.t('w_p0')}
 else if(rg.s==='out'&&rg.msg==='above_psat'){w.hidden=false;w.textContent=I18N.t('w_liq')}
 else w.hidden=true;
 Tpf.state={cas,T,P:Pp,ex:$('x').checked,rows};document.dispatchEvent(new Event('tpf:update'));
}
['c','t','u','p','pu','x'].forEach(k=>$(k).addEventListener('input',run));
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{
 document.body.dataset.ph=b.dataset.ph;document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>I18N.set(b.dataset.lang)));
document.addEventListener('tpf:lang',run);
I18N.apply();$('c').value='Water (H2O)';run();
function show(started){$('welcome').hidden=started;$('app').hidden=!started;
 try{sessionStorage.setItem('tpf-started',started?'1':'')}catch(e){}
 if(started){window.scrollTo(0,0);document.dispatchEvent(new Event('tpf:update'));$('c').focus({preventScroll:true})}else{window.scrollTo(0,0);$('w-start').focus({preventScroll:true})}}
$('w-start').addEventListener('click',()=>show(true));
$('home').addEventListener('click',e=>{e.preventDefault();show(false)});
let st='';try{st=sessionStorage.getItem('tpf-started')||''}catch(e){}
if(st||location.hash==='#app'){$('welcome').hidden=true;$('app').hidden=false}
})();
