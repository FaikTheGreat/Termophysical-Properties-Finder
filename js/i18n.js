(()=>{
const EN={
sub:'Find thermophysical properties of compounds in SI and British units',
lbl_c:'Compound name or chemical formula',ph_c:'e.g. Water, H2O, or 7732-18-5',ph_c2:'e.g. Ethanol',
lbl_t:'Temperature',unit:'Unit',chk_x:'Allow extrapolation outside the range (less accurate)',
s_all:'All',s_cair:'Liquid',s_uap:'Vapor',b_copy:'Copy results',b_csv:'Download CSV',
h_cair:'Liquid phase',h_uap:'Vapor phase',h_gas:'Gas phase (ideal gas)',
th_sym:'Symbol',th_prop:'Property',th_rg:'Range (K)',th_src:'Source',lbl_p:'Pressure (for vapor density)',
h_chart:'Chart versus temperature',chk_log:'Log scale on the y-axis',
h_cmp:'Compare two conditions',chk_cmp:'Enable comparison (condition A = main input above)',lbl_c2:'Condition B: compound',lbl_t2:'Temperature B',
th_diff:'Difference of B relative to A',note_cmp:'SI units. Vapor pressure and the extrapolation option follow the main input.',
note_main:'ν = μ/ρ and Pr = C<sub>p</sub>μ/k are calculated from properties of the same phase. Vapor Pr uses the ideal-gas C<sub>p</sub>. Vapor density is not in the tables, so it is calculated from ρ = PM/(ZRT) at the pressure you enter. Z comes from the Pitzer virial correlation (Z = 1 + (B⁰ + ωB¹)P<sub>r</sub>/T<sub>r</sub>) using T<sub>c</sub>, P<sub>c</sub>, and ω from Table 2-141. This correlation only suits vapor far from saturation. If P is above the saturation pressure at that T (Table 2-8), the compound is a liquid and the vapor values are not calculated. Source: Perry’s Chemical Engineers’ Handbook, 8th ed. Extrapolation is limited to 25% of the range width or 25 K beyond the limit, whichever is larger.',
sum_lg:'Meaning of symbols and terms',
lg1:'Density (mass per volume). Liquid from Table 2-32; vapor calculated from ρ = PM/(ZRT).',
lg2:'Specific heat at constant pressure. "Ideal gas" means the value at low pressure.',
lg3:'Dynamic viscosity, the fluid’s resistance to flow.',lg4:'Kinematic viscosity, ν = μ/ρ.',
lg5:'Thermal conductivity, the ability to conduct heat.',lg6:'Prandtl number, Pr = C<sub>p</sub>μ/k. Dimensionless.',
lg7:'Compressibility factor. Z = 1 means an ideal gas.',lgt8:'Sat. P',
lg8:'Pressure at which liquid and vapor are in equilibrium at a given temperature. If the pressure is above it, the compound is a liquid.',
lgt9:'Range',lg9:'Temperature limits within which the table equation applies.',
ft1:'Built by <b>Muhammad Faiq Fathur Rokhmat</b> and <b>Ardanu Fikri Adi</b>',
ft2:'Data source: Perry’s Chemical Engineers’ Handbook, 8th ed., Tables 2-8, 2-32, 2-141, 2-153, 2-156, 2-312 to 2-315 (DIPPR, 2007).',
ab_h:'About and contact',ab_p:'Thermophysical Properties Finder calculates thermophysical properties of pure compounds (density, specific heat, viscosity, thermal conductivity, ν, and Pr) from the equations and coefficients in Perry’s Chemical Engineers’ Handbook. Built by Muhammad Faiq Fathur Rokhmat and Ardanu Fikri Adi. Have a suggestion or found an odd value? Get in touch:',ab_tel:'Phone',ab_ig_a:'Open Instagram @0faik3',ab_tel_a:'Call 082116603276',w_eye:'Welcome',w_lead:'Find the thermophysical properties of pure compounds, namely density, specific heat, viscosity, thermal conductivity, kinematic viscosity, and Prandtl number, straight from the equations in the tables of Perry’s Chemical Engineers’ Handbook.',w_start:'Get started',w_f1h:'Search by name, formula, or CAS',w_f1p:'345 pure compounds from the Perry tables.',w_f2h:'Separated by phase',w_f2p:'Liquid, vapor, and gas, with the source table on every row.',w_f3h:'SI and British units',w_f3p:'Results in two unit systems, ready to copy into a report.',w_home_a:'Back to the welcome page',ar_seg:'Choose phase',ar_copy:'Result text to copy'};
const DICT={id:{
hint:'Ketik nama, rumus kimia, atau nomor CAS senyawa, mis. water, H2O, atau 7732-18-5.',sugg:'Senyawa tidak persis ditemukan. Maksud Anda:',
nf:'Senyawa tidak ditemukan. Coba nama bahasa Inggris, rumus kimia, atau nomor CAS.',tnan:'Masukkan temperatur berupa angka.',tzero:'Temperatur harus lebih besar dari 0 K (−273,15 °C).',
i_comp:'Senyawa',i_mm:'Massa molar',i_ps:'P jenuh pada T',i_na:'tidak tersedia',i_z1:'1 (Tc tidak ada)',
l_sym:'Simbol',l_prop:'Properti',l_rg:'Rentang (K)',l_src:'Sumber',l_res:'Hasil',l_diff:'Selisih',
na:'data tidak tersedia',na_short:'tidak tersedia',oor:'di luar rentang',nc:'tidak dihitung',extrap:'ekstrapolasi',
w_p0:'Isi tekanan lebih dari 0 agar massa jenis dan viskositas kinematik uap dapat dihitung.',
w_liq:'Pada T dan P ini senyawa berupa cair (P di atas tekanan jenuh). Nilai fase uap di bawah hanya hipotetis dan bukan kondisi sebenarnya.',
g_cair:'cair',g_uap:'uap',g_gas:'gas',gx_cair:'cair',gx_uap:'uap',gx_gas:'gas ideal',
n_rho:'Massa jenis',n_cp:'Kalor jenis',n_mu:'Viskositas dinamik',n_nu:'Viskositas kinematik',n_k:'Konduktivitas termal',n_pr:'Bilangan Prandtl',
ph_nu:'ν = μ/ρ',ph_pr:'Pr = C<sub>p</sub>μ/k',ph_prg:'Pr = C<sub>p</sub>μ/k, C<sub>p</sub> gas ideal',ph_gi:'gas ideal',ph_rhog:'ρ = PM/(ZRT), Z dari korelasi Pitzer',
m_above_psat:'P di atas tekanan jenuh, bukan uap',m_z_invalid:'Z tidak valid',m_z_low:'Z rendah, kurang akurat',
rg_derived:'turunan',rg_pitzer:'korelasi Pitzer',rg_z1:'Z = 1 (Tc tidak ada)',unitless:'tanpa satuan',
ch_need:'Isi masukan utama dengan benar untuk menampilkan grafik.',ch_none:'Tidak ada nilai valid pada rentang ini (misalnya tekanan di atas tekanan jenuh untuk massa jenis uap).',
ch_x:'Temperatur (K)',ch_range:'rentang {0} sampai {1} K',ch_log:'skala log',ch_aria:'Grafik {0} {1} terhadap temperatur untuk {2}',
cm_a:'Isi masukan utama (kondisi A) dengan benar lebih dulu.',cm_b:'Kondisi B: senyawa belum dikenali. Ketik nama, rumus, atau nomor CAS.',cm_t:'Kondisi B: temperatur harus berupa angka lebih besar dari 0 K.',
x_head:'Fase|Simbol|Properti|Nilai SI|Satuan SI|Nilai British|Satuan British|Status|Rentang (K)|Sumber',x_comp:'Senyawa',x_t:'Temperatur (K)',x_p:'Tekanan untuk fase uap (Pa)',
fl_none:'Belum ada hasil yang valid.',fl_copied:'Hasil tersalin. Tempel ke Excel atau Word.',fl_ctrlc:'Tekan Ctrl+C untuk menyalin teks di bawah.',fl_csv:'CSV diunduh.',x_file:'properti_'},
en:{
hint:'Type a compound name, chemical formula, or CAS number, e.g. water, H2O, or 7732-18-5.',sugg:'No exact match. Did you mean:',
nf:'Compound not found. Try the English name, chemical formula, or CAS number.',tnan:'Enter the temperature as a number.',tzero:'Temperature must be greater than 0 K (−273.15 °C).',
i_comp:'Compound',i_mm:'Molar mass',i_ps:'Sat. P at T',i_na:'not available',i_z1:'1 (no Tc)',
l_sym:'Symbol',l_prop:'Property',l_rg:'Range (K)',l_src:'Source',l_res:'Result',l_diff:'Difference',
na:'data not available',na_short:'not available',oor:'out of range',nc:'not calculated',extrap:'extrapolated',
w_p0:'Enter a pressure greater than 0 so vapor density and kinematic viscosity can be calculated.',
w_liq:'At this T and P the compound is a liquid (P is above the saturation pressure). The vapor values below are hypothetical, not the actual state.',
g_cair:'liquid',g_uap:'vapor',g_gas:'gas',gx_cair:'liquid',gx_uap:'vapor',gx_gas:'ideal gas',
n_rho:'Density',n_cp:'Specific heat',n_mu:'Dynamic viscosity',n_nu:'Kinematic viscosity',n_k:'Thermal conductivity',n_pr:'Prandtl number',
ph_nu:'ν = μ/ρ',ph_pr:'Pr = C<sub>p</sub>μ/k',ph_prg:'Pr = C<sub>p</sub>μ/k, ideal-gas C<sub>p</sub>',ph_gi:'ideal gas',ph_rhog:'ρ = PM/(ZRT), Z from the Pitzer correlation',
m_above_psat:'P above saturation pressure, not a vapor',m_z_invalid:'Z not valid',m_z_low:'Low Z, less accurate',
rg_derived:'derived',rg_pitzer:'Pitzer correlation',rg_z1:'Z = 1 (no Tc)',unitless:'dimensionless',
ch_need:'Enter the main input correctly to show the chart.',ch_none:'No valid values in this range (for example, pressure above saturation pressure for vapor density).',
ch_x:'Temperature (K)',ch_range:'range {0} to {1} K',ch_log:'log scale',ch_aria:'Chart of {0} {1} versus temperature for {2}',
cm_a:'Enter the main input (condition A) correctly first.',cm_b:'Condition B: compound not recognized. Type a name, formula, or CAS number.',cm_t:'Condition B: temperature must be a number greater than 0 K.',
x_head:'Phase|Symbol|Property|SI value|SI unit|British value|British unit|Status|Range (K)|Source',x_comp:'Compound',x_t:'Temperature (K)',x_p:'Pressure for vapor phase (Pa)',
fl_none:'No valid results yet.',fl_copied:'Results copied. Paste into Excel or Word.',fl_ctrlc:'Press Ctrl+C to copy the text below.',fl_csv:'CSV downloaded.',x_file:'properties_'}};
let lang;try{lang=localStorage.getItem('tpf-lang')}catch(e){}
if(lang!=='id'&&lang!=='en')lang=(navigator.language||'id').toLowerCase().startsWith('id')?'id':'en';
const t=(k,...a)=>{let s=DICT[lang][k];if(s===undefined)s=DICT.id[k];if(s===undefined)s=k;a.forEach((v,i)=>{s=s.replace('{'+i+'}',v)});return s};
function apply(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(e=>{if(e.dataset.id===undefined)e.dataset.id=e.innerHTML;const v=EN[e.dataset.t];e.innerHTML=lang==='en'&&v!==undefined?v:e.dataset.id});
 document.querySelectorAll('[data-tp]').forEach(e=>{if(e.dataset.idp===undefined)e.dataset.idp=e.placeholder;const v=EN[e.dataset.tp];e.placeholder=lang==='en'&&v?v:e.dataset.idp});
 document.querySelectorAll('[data-ta]').forEach(e=>{if(e.dataset.ida===undefined)e.dataset.ida=e.getAttribute('aria-label');const v=EN[e.dataset.ta];e.setAttribute('aria-label',lang==='en'&&v?v:e.dataset.ida)});
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
}
function set(l){lang=l;try{localStorage.setItem('tpf-lang',l)}catch(e){}apply();document.dispatchEvent(new Event('tpf:lang'))}
window.I18N={t,apply,set,get lang(){return lang},pn:p=>t(p.n),pp:p=>p.ph?t(p.ph):'',tg:g=>t('g_'+g),
 src:s=>lang==='en'?s.replace(/Tabel/g,'Table').replace(/ dan /g,' and '):s,
 rg:c=>(c==='derived'||c==='pitzer'||c==='z1')?t('rg_'+c):c};
})();
