(()=>{
const $=id=>document.getElementById(id),on=$('cmp-on');
const fmt=x=>(Math.abs(x)<1e-2||Math.abs(x)>=1e6)?x.toExponential(4):x.toPrecision(5);
const conv=(T,u)=>u==='C'?T+273.15:u==='F'?(T-32)/1.8+273.15:T;
function fail(t){$('tb-cmp').innerHTML='';$('cmp-wrap').hidden=true;const m=$('cmp-msg');m.hidden=!t;m.textContent=t||''}
function render(){
 $('cmp-fields').hidden=!on.checked;
 if(!on.checked)return fail('');
 const s=Tpf.state,r2=Tpf.resolve($('c2').value),T2=conv(parseFloat($('t2').value),$('u2').value);
 if(!s)return fail(I18N.t('cm_a'));
 if(!r2.cas)return fail(I18N.t('cm_b'));
 if(!(T2>0))return fail(I18N.t('cm_t'));
 fail('');
 const A=s.rows,B=Calc.calc(r2.cas,T2,s.ex,s.P),ok=r=>r.s==='ok'||r.s==='x';
 $('cmp-ha').textContent='A: '+D[s.cas].n+', '+s.T.toFixed(2)+' K';$('cmp-hb').textContent='B: '+D[r2.cas].n+', '+T2.toFixed(2)+' K';
 $('tb-cmp').innerHTML=A.map((a,i)=>{const b=B[i],p=a.p;
  const val=r=>ok(r)?fmt(r.si)+(p.si?' <small>'+p.si+'</small>':'')+(r.s==='x'?'<span class="b x">'+I18N.t('extrap')+'</span>':''):'<span class="na">'+(r.s==='na'?I18N.t('na_short'):I18N.t('nc'))+'</span>';
  const dl=ok(a)&&ok(b)?(b.si>=a.si?'+':'')+((b.si-a.si)/a.si*100).toFixed(2)+' %':'-';
  return'<tr><td class="sym" data-label="'+I18N.t('l_sym')+'">'+p.s+'</td><td data-label="'+I18N.t('l_prop')+'">'+I18N.pn(p)+'<span class="ph">'+I18N.tg(p.grp)+(p.ph?' · '+I18N.pp(p):'')+'</span></td><td class="v" data-label="A">'+val(a)+'</td><td class="v" data-label="B">'+val(b)+'</td><td class="v" data-label="'+I18N.t('l_diff')+'">'+dl+'</td></tr>'}).join('');
 $('cmp-wrap').hidden=false}
on.addEventListener('change',()=>{const s=Tpf.state;if(on.checked&&!$('c2').value&&s){$('c2').value=Tpf.label(s.cas);$('t2').value=(s.T+50).toFixed(2);$('u2').value='K'}render()});
['c2','t2','u2'].forEach(k=>$(k).addEventListener('input',render));
document.addEventListener('tpf:update',render);
})();
