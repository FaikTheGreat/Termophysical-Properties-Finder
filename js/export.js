(()=>{
const $=id=>document.getElementById(id),plain=s=>s.replace(/<[^>]+>/g,''),GL={cair:'cair',uap:'uap',gas:'gas ideal'};
function data(){const s=Tpf.state;if(!s)return null;
 const head=I18N.t('x_head').split('|');
 const rows=s.rows.map(r=>{const p=r.p,ok=r.s==='ok'||r.s==='x';
  const mt=r.msg?I18N.t('m_'+r.msg):'';const st=r.s==='ok'?'ok':r.s==='x'?(mt||I18N.t('extrap')):r.s==='na'?I18N.t('na'):(mt||I18N.t('oor'))+' ('+I18N.t('nc')+')';
  return[I18N.t('gx_'+p.grp),plain(p.s),I18N.pn(p)+(p.ph?' ('+plain(I18N.pp(p))+')':''),ok?r.si.toPrecision(6):'',ok?p.si:'',ok?r.br.toPrecision(6):'',ok?p.br:'',st,I18N.rg(r.rg),I18N.src(p.src)]});
 return{meta:[[I18N.t('x_comp'),Tpf.label(s.cas)],['CAS',s.cas],[I18N.t('x_t'),s.T.toFixed(2)],[I18N.t('x_p'),s.P>0?String(s.P):'']],head,rows}}
const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
function csv(){const d=data();return d&&[...d.meta,[],d.head,...d.rows].map(r=>r.map(q).join(',')).join('\r\n')}
function tsv(){const d=data();return d&&[...d.meta,[],d.head,...d.rows].map(r=>r.map(v=>String(v).replace(/[\t\r\n]+/g,' ')).join('\t')).join('\n')}
Tpf.csv=csv;Tpf.tsv=tsv;
function flash(t){const m=$('toolmsg');m.textContent=t;clearTimeout(flash.t);flash.t=setTimeout(()=>m.textContent='',3500)}
$('b-copy').addEventListener('click',async()=>{const t=tsv();if(!t)return flash(I18N.t('fl_none'));
 try{await navigator.clipboard.writeText(t);$('copybox').hidden=true;flash(I18N.t('fl_copied'))}
 catch(e){const b=$('copybox');b.hidden=false;b.value=t;b.focus();b.select();flash(I18N.t('fl_ctrlc'))}});
if(window.self!==window.top)$('b-csv').hidden=true;
$('b-csv').addEventListener('click',()=>{const t=csv();if(!t)return flash(I18N.t('fl_none'));const s=Tpf.state;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'}));
 a.download=I18N.t('x_file')+D[s.cas].n.replace(/[^A-Za-z0-9]+/g,'_')+'_'+Math.round(s.T)+'K.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);flash(I18N.t('fl_csv'))});
})();
