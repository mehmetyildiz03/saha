const STORAGE={theme:'saha112-saha:theme',density:'saha112-saha:density',favorites:'saha112-saha:favs',recent:'saha112-saha:recent',population:'saha112-saha:population'};
const safeJSON=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}};
const safeArray=(key)=>{const value=safeJSON(key,[]);return Array.isArray(value)?value:[]};
const state={
  theme:localStorage.getItem(STORAGE.theme)||'',
  density:localStorage.getItem(STORAGE.density)||'standard',
  population:localStorage.getItem(STORAGE.population)||'adult',
  category:'Tümü',query:'',view:'home',nav:'home',current:null,
  favorites:new Set(safeArray(STORAGE.favorites)),recent:safeArray(STORAGE.recent),
  returnScrollY:0,returnNav:'home',returnFocus:null
};
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const el={
  shell:$('.app-shell'),main:$('#mainView'),detail:$('#detailView'),source:$('#sourceSheet'),search:$('#searchInput'),
  featured:$('#featuredGrid'),featuredSection:$('#featuredSection'),protocolSection:$('#protocolSection'),protocols:$('#protocolGrid'),filters:$('#filterRow'),list:$('#caseList'),count:$('#caseCount'),
  populations:$('#populationTabs'),shortcutSection:$('#shortcutSection'),shortcuts:$('#shortcutGrid'),clearRecents:$('#clearRecentsBtn'),
  statCases:$('#statCases'),statCasesText:$('#statCasesText'),statCategories:$('#statCategories'),filterTitle:$('#filterTitle'),
  themeToggle:$('#themeToggle'),fieldToggle:$('#fieldToggle'),themePill:$('#themePill'),modePill:$('#modePill'),
  network:$('#networkStatus'),offline:$('#offlineBanner'),updateBanner:$('#updateBanner'),sourceReviewMeta:$('#sourceReviewMeta'),sourceProductMeta:$('#sourceProductMeta'),productVersionChip:$('#productVersionChip'),authorityLegend:$('#authorityLegend'),themeMeta:$('meta[name="theme-color"]')
};
const strip=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const caseStyle=c=>`--accent:${c.accent};--case-soft:${c.soft}`;
const popMeta=id=>APP_META.populations.find(p=>p.id===id)||APP_META.populations[0];
const casesForPopulation=()=>CASES.filter(c=>c.population===state.population&&c.clinicalStatus==='reviewed');
const categories=()=>['Tümü',...new Set(casesForPopulation().map(c=>c.category))];
const routeLabel=route=>APP_META.routeLabels?.[route]||route;
const formatDateTR=iso=>{const m=String(iso||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?`${m[3]}.${m[2]}.${m[1]}`:String(iso||'—')};
const latestReviewDate=()=>[...(CASES||[]),...(typeof PROTOCOLS!=='undefined'?PROTOCOLS:[])].filter(c=>c.clinicalStatus==='reviewed').map(c=>c.source?.reviewedAt).filter(Boolean).sort().at(-1)||'';
const prefersReducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollBehavior=()=>prefersReducedMotion()?'auto':'smooth';
let detailJumpFrame=0;
function updateActiveDetailJump(){
  if(!state.current||el.detail.classList.contains('hidden'))return;
  const chips=[...el.detail.querySelectorAll('.jump-chip[data-jump]')].filter(chip=>{
    const target=document.getElementById(chip.dataset.jump);
    return target&&target.getClientRects().length>0;
  });
  if(!chips.length)return;
  const headerH=el.detail.querySelector('.detail-top')?.getBoundingClientRect().height||0;
  const line=headerH+18;
  const positioned=chips.map(chip=>({
    chip,
    top:document.getElementById(chip.dataset.jump)?.getBoundingClientRect().top
  })).filter(item=>Number.isFinite(item.top));
  if(!positioned.length)return;
  let active=positioned.reduce((best,item)=>item.top<best.top?item:best).chip;
  let activeTop=-Infinity;
  for(const {chip,top} of positioned){
    if(top<=line&&top>=activeTop){active=chip;activeTop=top}
  }
  chips.forEach(chip=>{
    const on=chip===active;
    chip.classList.toggle('active-section',on);
    if(on)chip.setAttribute('aria-current','location');else chip.removeAttribute('aria-current');
  });
}
function scheduleDetailJumpUpdate(){
  if(detailJumpFrame)return;
  detailJumpFrame=requestAnimationFrame(()=>{detailJumpFrame=0;updateActiveDetailJump()});
}
function detailModeSwitch(){
  const compact=state.density==='compact';
  return `<button type="button" class="jump-chip mode-switch ${compact?'active':''}" data-density-toggle aria-pressed="${compact}"><span aria-hidden="true">⚡</span><span data-density-label>${compact?'Hızlı Saha':'Standart'}</span></button>`;
}
function modeContextBanner(){
  return '<div class="mode-context-banner" aria-live="off"><div class="mode-context-copy standard-context"><strong>Standart görünüm</strong><span>Eğitim ve referans • Tüm klinik bağlam görünür</span></div><div class="mode-context-copy field-context"><strong>⚡ Olay anı görünümü</strong><span>Kritik bilgi öncelikli • Eylem, karar ve dozlar önde</span></div></div>';
}
function authorityClass(key){return key==='DIRECT'?'direct':key==='SKKM'?'skkm':'algorithm'}
function authorityMarkup(key,{legend=false}={}){
  const a=APP_META.authority[key]||APP_META.authority.ALGORITHM;
  const cls=authorityClass(key);
  const badge=`<span class="authority ${cls}" data-authority="${esc(key)}" aria-label="${esc(a.label)}: ${esc(a.description)}" title="${esc(a.description)}"><span class="authority-symbol" aria-hidden="true">${esc(a.symbol||'•')}</span><span>${esc(a.label)}</span></span>`;
  return legend?`<div class="authority-legend-row">${badge}<div><strong>${esc(a.visualLabel||a.label)}</strong><p>${esc(a.description)}</p></div></div>`:badge;
}
function practitionerClass(key){return key==='AABT'?'aabt':'neutral'}
function practitionerMarkup(key,{legend=false}={}){
  const resolved=APP_META.practitionerAuthority?.[key]?key:'UNVERIFIED';
  const a=APP_META.practitionerAuthority?.[resolved]||{label:'Doğrulanmadı',officialLabel:'Uygulayıcı yetkisi doğrulanmadı',description:'Resmî kutu rengi doğrulanmadı.'};
  if(!legend&&resolved!=='AABT')return '';
  const displayLabel=resolved==='AABT'?'Yalnız AABT':a.label;
  const cls=practitionerClass(resolved);
  const badge=`<span class="practitioner ${cls}" data-practitioner="${esc(resolved)}" aria-label="Uygulayıcı: ${esc(a.officialLabel)}. ${esc(a.description)}" title="${esc(a.description)}"><span>${esc(displayLabel)}</span></span>`;
  return legend?`<div class="authority-legend-row practitioner-legend-row">${badge}<div><strong>${esc(a.officialLabel||a.label)}</strong><p>${esc(a.description)}</p></div></div>`:badge;
}
function renderAuthorityLegend(){
  if(!el.authorityLegend)return;
  const approval=['SKKM','ALGORITHM'].map(key=>authorityMarkup(key,{legend:true})).join('');
  const aabt=practitionerMarkup('AABT',{legend:true});
  el.authorityLegend.innerHTML=`<div class="authority-legend-group"><h4>SKKM/ÇM</h4><p class="legend-note">Sarı rozet yalnız Ek-2’de SKKM/ÇM işareti bulunan doğrulanmış basamaklarda gösterilir. İşaret bulunmayan basamaklara ek SKKM/ÇM rozeti eklenmez.</p>${approval}</div><div class="authority-legend-group"><h4>Uygulayıcı kısıtı</h4><p class="legend-note">Kartlarda yalnız resmî turuncu kutu doğrulanmışsa “Yalnız AABT” gösterilir. Turkuaz “Acil Tıp Teknisyeni / Teknikeri” basamaklarında ek rozet gösterilmez. Rozet olmaması, henüz audit edilmemiş bir basamakta ATT yetkisini tek başına doğrulamaz.</p>${aabt}</div>`;
}
function renderAppMeta(){const version='V3.1.0';if(el.productVersionChip)el.productVersionChip.textContent=version;if(el.sourceProductMeta)el.sourceProductMeta.textContent=`Klinik kaynak uygulama: V${APP_META.productVersion}`;if(el.sourceReviewMeta)el.sourceReviewMeta.textContent=`Kaynak seti son gözden geçirme: ${formatDateTR(latestReviewDate())}`;renderAuthorityLegend()}

function detectTheme(){if(['light','dark'].includes(state.theme))return state.theme;return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
function applyTheme(theme){const t=theme||detectTheme();document.documentElement.dataset.theme=t;el.themeToggle?.setAttribute('aria-pressed',String(t==='dark'));el.themeToggle?.setAttribute('aria-label',t==='dark'?'Açık moda geç':'Koyu moda geç');if(el.themePill)el.themePill.textContent=t==='dark'?'Koyu':'Açık';el.themeMeta?.setAttribute('content',t==='dark'?'#111f1c':'#f5f7f3')}
function toggleTheme(){state.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';localStorage.setItem(STORAGE.theme,state.theme);applyTheme(state.theme)}
// Explicit DOM ordering keeps visual and assistive-reading order identical.
function syncWorkspaceOrder(compact){
  const body=el.detail.querySelector('.detail-body');
  if(!body)return;
  const fieldOrder={ 'critical-actions':10,algorithm:20,severity:30,'red-flags':40,medications:50,'reference-points':60,'protocol-flow':20,'protocol-keypoints':60,source:80 };
  const standardOrder={ 'critical-actions':10,algorithm:30,severity:40,'red-flags':50,'reference-points':60,medications:70,'protocol-keypoints':20,'protocol-flow':30,source:80 };
  const protocol=body.classList.contains('protocol-detail-body');
  const rank=node=>node.classList.contains('workspace-overview')?(compact?70:protocol?10:20):node.classList.contains('detail-columns')?(compact?40:50):(compact?fieldOrder:standardOrder)[node.id]??90;
  const children=[...body.children];
  const sorted=children.slice().sort((x,y)=>rank(x)-rank(y));
  for(const node of sorted){node.style.order=String(rank(node));if(body.children[sorted.indexOf(node)]!==node)body.insertBefore(node,body.children[sorted.indexOf(node)]||null)}
  const nav=el.detail.querySelector('.detail-jumps');
  if(nav){
    const chips=[...nav.querySelectorAll('[data-jump]')];
    const navRank=node=>node.dataset.jump==='decision'?(compact?41:51):(compact?fieldOrder:standardOrder)[node.dataset.jump]??90;
    chips.sort((x,y)=>navRank(x)-navRank(y)).forEach(node=>{node.style.order=String(navRank(node));nav.append(node)});
  }
}
function applyDensity(){
  const compact=state.density==='compact';
  document.documentElement.dataset.density=compact?'compact':'standard';
  syncWorkspaceOrder(compact);
  el.fieldToggle?.classList.toggle('active',compact);
  el.fieldToggle?.setAttribute('aria-pressed',String(compact));
  el.fieldToggle?.setAttribute('aria-label','Hızlı Saha');
  el.fieldToggle?.setAttribute('title',compact?'Hızlı Saha':'Standart');
  if(el.modePill){el.modePill.textContent=compact?'Hızlı Saha • Olay anı':'Standart • Eğitim';el.modePill.dataset.state=compact?'field':'standard'}
  $$('[data-density-toggle]').forEach(button=>{
    button.classList.toggle('active',compact);
    button.setAttribute('aria-pressed',String(compact));
    const label=button.querySelector('[data-density-label]');
    if(label)label.textContent=compact?'Hızlı Saha':'Standart';
  });
}
function toggleDensity(){
  const scrollBefore=scrollY;
  state.density=state.density==='compact'?'standard':'compact';
  localStorage.setItem(STORAGE.density,state.density);
  applyDensity();
  if(!state.current)renderCases();
  requestAnimationFrame(()=>{
    scrollTo({top:scrollBefore,behavior:'auto'});
    requestAnimationFrame(()=>{
      scrollTo({top:scrollBefore,behavior:'auto'});
      scheduleDetailJumpUpdate();
    });
  });
}
function updateNetwork(){const online=navigator.onLine;el.network.dataset.state=online?'online':'offline';el.network.querySelector('span:last-child').textContent=online?'Çevrimiçi':'Çevrimdışı';el.offline.classList.toggle('hidden',online)}

function algorithmStepSearch(step){return [step?.precondition,step?.html,step?.followUp?.label,step?.followUp?.html,step?.followUp?.transition,step?.followUp?.notice,APP_META.authority?.[step?.approvalAuthority]?.label,APP_META.practitionerAuthority?.[step?.practitionerAuthority]?.label,APP_META.practitionerAuthority?.[step?.practitionerAuthority]?.officialLabel]}
function algorithmBranchSearch(branches=[]){
  return branches.flatMap(branch=>[branch?.label,branch?.note,branch?.transition,...(branch?.notices||[]),...(branch?.steps||[]).flatMap(algorithmStepSearch),...algorithmBranchSearch(branch?.branches||[])]);
}
function searchText(c){
  const sev=c.severity?Object.values(c.severity).flatMap(s=>[s.label,...s.bullets,s.action]):[];
  const visibleQuick=Array.isArray(c.algorithmSteps)?[]:(c.quick||[]);
  const visibleDecision=c.decisionIntegrated?[]:[c.decision?.q,c.decision?.yes,c.decision?.no];
  const meds=(c.meds||[]).flatMap(m=>[m.name,m.dose,...(m.routes||[]).flatMap(r=>[r,routeLabel(r)]),m.repeat,m.maxDose,m.note,m.authority==='DIRECT'?null:APP_META.authority[m.authority]?.label,APP_META.practitionerAuthority?.[m.practitionerAuthority||'UNVERIFIED']?.label,APP_META.practitionerAuthority?.[m.practitionerAuthority||'UNVERIFIED']?.officialLabel]);
  const algorithmSteps=(c.algorithmSteps||[]).flatMap(algorithmStepSearch);
  const algorithmBranches=algorithmBranchSearch(c.algorithmBranches||[]);
  const algorithmNotices=c.algorithmNotices||[];
  const algorithmAfter=(c.algorithmAfter||[]).flatMap(algorithmStepSearch);
  const referenceGroups=(c.referenceGroups||[]).flatMap(group=>[group.title,...(group.items||[]).flat()]);
  return [c.title,c.subtitle,c.category,c.code,c.summary,...c.criticalActions,...visibleQuick,...algorithmSteps,...algorithmNotices,...algorithmBranches,...algorithmAfter,...c.warningFindings,...referenceGroups,...visibleDecision,...sev,...meds].filter(Boolean).map(strip).join(' ').toLocaleLowerCase('tr-TR');
}
function priorityRank(c){return ({critical:0,high:1,standard:2}[c.uiPriority]??9)}
function visibleCases(){
  const q=state.query.trim().toLocaleLowerCase('tr-TR');
  let list=casesForPopulation().filter(c=>state.category==='Tümü'||c.category===state.category);
  if(state.view==='favorites')list=list.filter(c=>state.favorites.has(c.id));
  if(q)list=list.filter(c=>searchText(c).includes(q));
  if(state.density==='compact')list=[...list].sort((a,b)=>priorityRank(a)-priorityRank(b)||a.title.localeCompare(b.title,'tr'));
  return list;
}
function populationCount(id){return CASES.filter(c=>c.population===id&&c.clinicalStatus==='reviewed').length}
function populationAvailable(id){
  const meta=APP_META.populations.find(p=>p.id===id);
  return meta?.status==='active'&&populationCount(id)>0;
}
function ensurePopulationAvailable(){
  if(populationAvailable(state.population))return;
  const fallback=APP_META.populations.find(p=>p.status==='active'&&populationCount(p.id)>0);
  if(fallback){
    state.population=fallback.id;
    localStorage.setItem(STORAGE.population,fallback.id);
  }
}
function renderPopulations(){
  el.populations.innerHTML=APP_META.populations.map(p=>{
    const n=populationCount(p.id);
    const available=p.status==='active'&&n>0;
    const active=available&&state.population===p.id;
    return `<button type="button" aria-pressed="${active}" aria-disabled="${!available}" ${available?'':'disabled'} class="population-tab ${active?'active':''} ${available?'':'pending'}" data-population="${p.id}"><span>${esc(p.label)}</span><small>${available?n:'Yakında'}</small></button>`;
  }).join('');
}
const CATEGORY_PATHS={"Resüsitasyon": "<path d=\"M2 13H7L9.5 5 13 19 16 10 18 13H22\"/>", "Kardiyak": "<path d=\"M12 20C9 17 2 13 3 8Q5 1 12 7Q19 1 21 8C22 13 15 17 12 20Z\"/>", "Solunum": "<path d=\"M12 2v8l-5 4m5-4 5 4M8 6Q3 9 3 18q0 4 7 0v-3M16 6q5 3 5 12 0 4-7 0v-3\"/>", "Nörolojik": "<path d=\"M12 20V5C9 1 4 5 5 9Q0 13 5 16q0 7 7 4 7 3 7-4 5-3 0-7C20 5 15 1 12 5M5 9l3 2m11-2-3 2M8 15l-3 1m11-1 3 1\"/>", "Travma": "<path d=\"M4 5Q9 5 12 2q3 3 8 3v6q0 6-8 11-8-5-8-11ZM9 11h6m-3-3v6\"/>", "Zehirlenme": "<path d=\"M8 3h8M10 3v7L4 20h16l-6-10V3M8 14h8\"/>", "Çevresel": "<path d=\"M12 7.5a4.5 4.5 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5\"/>", "Alerji": "<path d=\"M5 18Q1 4 21 4q-1 18-16 14ZM3 21 15 10\"/>", "Dolaşım": "<path d=\"M12 2C10 7 5 10 5 15a7 7 0 0 0 14 0C19 10 14 7 12 2ZM9 15q0 2 2 3\"/>", "Metabolik": "<path d=\"M2 12 7 4h10l5 8-5 8H7ZM8 12h8m-4-4v8\"/>", "Genel": "<path d=\"M4 7h16v13H4zM9 7V4h6v3m-6 6h6m-3-3v6\"/>", "Afet": "<path d=\"M3 19 12 3l9 16ZM12 10v3m0 3v.2\"/>"};
const CATEGORY_TONES={"Resüsitasyon":"berry","Kardiyak":"berry","Solunum":"sky","Nörolojik":"lavender","Travma":"peach","Zehirlenme":"lavender","Çevresel":"lime","Alerji":"lime","Dolaşım":"berry","Metabolik":"peach","Genel":"sky","Afet":"peach"};
function categoryIcon(category){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(CATEGORY_PATHS[category]||CATEGORY_PATHS.Genel)+'</svg>'}
function renderCategoryTiles(){const list=casesForPopulation();const target=$('#categoryTiles');if(!target)return;target.innerHTML=categories().slice(1).map(category=>'<button type="button" class="category-tile" data-category-open="'+esc(category)+'" data-tone="'+(CATEGORY_TONES[category]||'sky')+'"><span class="tile-icon">'+categoryIcon(category)+'</span><span class="tile-name">'+esc(category)+'</span><span class="tile-count">'+list.filter(c=>c.category===category).length+' vaka</span><span class="tile-arrow" aria-hidden="true">↗</span></button>').join('')}
function renderFilters(){const cats=categories();if(!cats.includes(state.category))state.category='Tümü';el.filters.innerHTML=cats.map(c=>`<button type="button" aria-pressed="${state.category===c}" class="filter-chip ${state.category===c?'active':''}" data-filter="${esc(c)}">${esc(c)}</button>`).join('')}
function renderStats(){const all=casesForPopulation();el.statCases.textContent=String(all.length);el.statCategories.textContent=String(new Set(all.map(c=>c.category)).size);el.statCasesText.textContent=all.length?'Vaka kartı':`${popMeta(state.population).algorithmRange} • QA bekliyor`}
function emptyLibrary(){const p=popMeta(state.population);return `<div class="empty-state planned"><div class="empty-icon">◎</div><h3>${esc(p.label)} kütüphanesi QA aşamasında</h3><p>${esc(p.algorithmRange)} için altyapı hazır. Kaynak-kod-doz-yetki doğrulaması tamamlanmadan klinik kart yayınlanmıyor.</p></div>`}
function protocolSearchText(p){
  const flow=(p.flow||[]).flatMap(item=>[item.lead,item.question,item.yes,item.no,item.html,item.targetCode,item.buttonLabel,item.noButtonLabel]);
  const keyPoints=(p.keyPoints||[]).flatMap(group=>[group.title,...(group.items||[]).flat()]);
  return [p.title,p.subtitle,p.category,p.code,p.summary,p.helperText,...keyPoints,...flow].filter(Boolean).map(strip).join(' ').toLocaleLowerCase('tr-TR');
}
function renderProtocols(){
  if(!el.protocolSection||!el.protocols||typeof PROTOCOLS==='undefined')return;
  const q=state.query.trim().toLocaleLowerCase('tr-TR');
  const list=PROTOCOLS.filter(p=>p.population===state.population&&p.clinicalStatus==='reviewed'&&(!q||protocolSearchText(p).includes(q))).sort((a,b)=>(a.order||99)-(b.order||99));
  el.protocolSection.classList.toggle('hidden',list.length===0||state.view==='favorites');
  el.protocols.innerHTML=list.map(p=>`<button type="button" class="protocol-card" style="${caseStyle(p)}" data-protocol-open="${p.id}"><div class="protocol-card-icon" aria-hidden="true">${esc(p.order||p.icon)}</div><div class="protocol-card-copy"><span>${p.order?`${p.order}. adım • `:''}${esc(p.code)}</span><strong>${esc(p.title)}</strong><p>${esc(p.subtitle)}</p></div><span class="chev" aria-hidden="true">›</span></button>`).join('');
}
function protocolContactBadge(){return '<span class="protocol-contact-badge" aria-label="SKKM/ÇM ile iletişim">☎ SKKM/ÇM</span>'}
function protocolBranchLink(label,id){
  return id?`<button type="button" class="protocol-branch-link" data-protocol-open="${esc(id)}">${esc(label||'Protokolü aç')} <span aria-hidden="true">›</span></button>`:'';
}
function renderChoiceGroup(key,question,yes,no,{lead='',yesExtra='',noExtra='',protocol=false}={}){
  const cls=protocol?'protocol-branch':'branch';
  return `<div class="flow-choice-group" data-flow-key="${esc(key)}" data-flow-choice data-choice="" data-flow-mode="guided"><div class="flow-question"><span class="flow-console-icon" aria-hidden="true">?</span><div>${lead?'<p>'+esc(lead)+'</p>':''}<strong>${esc(question)}</strong></div></div><div class="flow-choice-controls" role="group" aria-label="Karar seçenekleri"><button type="button" class="flow-choice-button yes" data-choice-select="yes" aria-pressed="false"><span aria-hidden="true">✓</span> Evet <span aria-hidden="true">›</span></button><button type="button" class="flow-choice-button no" data-choice-select="no" aria-pressed="false"><span aria-hidden="true">−</span> Hayır <span aria-hidden="true">›</span></button></div><div class="flow-choice-outcomes ${protocol?'protocol-decision-branches':'decision-branches'}"><div class="${cls} yes" data-choice-result="yes" hidden><b>EVET</b><span>${esc(yes)}</span>${yesExtra}</div><div class="${cls} no" data-choice-result="no" hidden><b>HAYIR</b><span>${esc(no)}</span>${noExtra}</div></div><div class="flow-choice-footer"><span data-choice-status aria-live="polite">Bir yanıt seç</span><button type="button" class="flow-back" data-choice-action="back" disabled>‹ Seçime dön</button><button type="button" class="flow-full" data-choice-action="full" aria-pressed="false">▤ İki kolu göster</button></div></div>`;
}
function renderProtocolFlow(p){
  let n=0;
  return (p.flow||[]).map((item,index)=>{
    if(item.type==='step'){
      n+=1;
      return `<div class="protocol-flow-step"><span class="protocol-step-no">${n}</span><div class="protocol-step-copy">${item.html}${item.skkmContact?protocolContactBadge():''}</div></div>`;
    }
    if(item.type==='decision'){
      const yesLink=protocolBranchLink(item.yesButtonLabel,item.yesTargetProtocolId);
      const noLink=protocolBranchLink(item.noButtonLabel,item.noTargetProtocolId);
      return `<div class="protocol-decision">${renderChoiceGroup('protocol-'+index,item.question,item.yes,item.no,{lead:item.lead||'',yesExtra:yesLink,noExtra:(item.noSkkmContact?protocolContactBadge():'')+noLink,protocol:true})}</div>`;
    }
    if(item.type==='transition'){
      const attrs=item.targetProtocolId?`data-protocol-open="${esc(item.targetProtocolId)}"`:item.targetAction?`data-protocol-action="${esc(item.targetAction)}"`:'';
      const tag=attrs?'button':'div';
      return `<${tag}${attrs?' type="button"':''} class="protocol-transition ${attrs?'interactive':''}" ${attrs}><span aria-hidden="true">→</span><div><strong>${esc(item.html)}</strong><small>${esc(item.targetCode||item.buttonLabel||'')}</small></div>${attrs?'<span class="protocol-transition-chev" aria-hidden="true">›</span>':''}</${tag}>`;
    }
    return '';
  }).join('');
}
function renderProtocolKeyPoints(p){
  if(!p.keyPoints?.length)return '';
  return `<section class="detail-section protocol-keypoints-section" id="protocol-keypoints"><div class="detail-heading"><span class="tiny-icon">◎</span><div><h3>Hızlı hatırlatma</h3><p>İlk değerlendirmede gözden kaçmaması gereken çerçeve.</p></div></div><div class="protocol-keypoint-grid">${p.keyPoints.map(group=>`<article class="protocol-keypoint-card"><h4>${esc(group.title)}</h4><div class="protocol-keypoint-list">${(group.items||[]).map(([key,label])=>`<div class="protocol-keypoint-row${String(key).length>4?' long-key':''}"><b>${esc(key)}</b><span>${esc(label)}</span></div>`).join('')}</div></article>`).join('')}</div></section>`;
}
function pushDetailHistory(type,id,{nested=false}={}){
  const current=window.history.state?.saha112Detail;
  if(current?.type===type&&current?.id===id)return;
  const depth=nested?Math.max(2,(Number(current?.depth)||1)+1):1;
  window.history.pushState({...window.history.state,saha112Flow:{},saha112Detail:{type,id,depth}},'');
}
function openProtocol(id,{history='root',browserHistory=true}={}){
  if(typeof PROTOCOLS==='undefined')return;
  const p=PROTOCOLS.find(x=>x.id===id&&x.population===state.population);if(!p)return;
  if(history==='root'){state.returnScrollY=scrollY;state.returnNav=state.nav;if(browserHistory){state.returnFocus={type:'protocol',id};pushDetailHistory('protocol',id)}}
  else if(history==='push'&&state.current?.startsWith('protocol:')&&browserHistory)pushDetailHistory('protocol',id,{nested:true});
  state.current=`protocol:${id}`;
  const jumps=[];if(p.keyPoints?.length)jumps.push(['protocol-keypoints','Hatırlatma','']);jumps.push(['protocol-flow','Akış','critical'],['source','Kaynak','']);
  el.detail.dataset.design='workspace-v3';el.detail.innerHTML=`<header class="detail-top"><div class="workspace-brand"><span class="workspace-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13H7L9.5 5 13 19 16 10 18 13H22"/></svg></span><span><b>saha112</b><small>KLİNİK REHBER • V3.1.0</small></span><button class="workspace-theme" type="button" data-action="detail-theme" aria-label="Tema değiştir"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 7.5a4.5 4.5 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg></button></div><div class="detail-bar"><button type="button" class="back-btn" data-action="back" aria-label="Geri"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.5 8 12l7.5 7.5"/></svg></button><div class="detail-title"><div class="kicker">TEMEL PROTOKOL • ${p.order?`${p.order}. ADIM • `:''}${esc(p.category.toUpperCase())}</div><h2>${esc(p.title)}</h2></div><span class="detail-spacer" aria-hidden="true"></span></div><div class="source-ribbon"><span>§</span><span>${esc(p.code)} • PDF s.${esc(p.page)}</span></div><nav class="detail-jumps" aria-label="Klinik bölümler">${detailModeSwitch()}${jumps.map(j=>`<button type="button" class="jump-chip ${j[2]}" data-jump="${j[0]}">${j[1]}</button>`).join('')}</nav></header>
  ${modeContextBanner()}
  <div class="detail-body protocol-detail-body" data-tone="lime" style="${caseStyle(p)}">
    <section class="case-summary protocol-summary workspace-overview"><div class="overview-icon">${categoryIcon('Genel')}</div><div><span class="case-category">${p.order?`${p.order}. adım • `:''}Temel Protokol</span><p>${esc(p.summary)}</p><small>${esc(p.helperText||'Bu bölüm vaka kartı değildir; tüm vakalarda başvurulan temel akıştır.')}</small></div></section>
    ${renderProtocolKeyPoints(p)}
    <section class="detail-section emphasis" id="protocol-flow"><div class="detail-heading"><span class="tiny-icon">⌖</span><div><h3>Uygulama akışı</h3><p>Resmî ${esc(p.code)} sırası korunmuştur.</p></div></div><div class="protocol-flow">${renderProtocolFlow(p)}</div></section>
    ${renderSource(p)}
  </div>`;
  el.main.classList.add('hidden');el.detail.classList.remove('hidden');el.shell.classList.add('detail-open');initializeFlowViews({restore:!browserHistory});scrollTo(0,0);applyDensity();requestAnimationFrame(()=>{el.detail.querySelector('.back-btn')?.focus({preventScroll:true});scheduleDetailJumpUpdate()});
}

function readFlowState(){return window.history.state?.saha112Flow||{}}
function persistFlowState(){
  if(!window.history.state?.saha112Detail||!state.current)return;
  const snapshot={};
  for(const group of el.detail.querySelectorAll('[data-flow-key]')){
    snapshot[group.dataset.flowKey]={mode:group.dataset.flowMode,path:group.dataset.selectedPath||'',choice:group.dataset.choice||''};
  }
  window.history.replaceState({...window.history.state,saha112Flow:snapshot},'');
}
function flowNodes(explorer){return [...explorer.querySelectorAll('.algo-branch[data-flow-path]')]}
function updateFlowExplorer(explorer,{path=explorer.dataset.selectedPath||'',mode=explorer.dataset.flowMode||'guided'}={}){
  const nodes=flowNodes(explorer), byPath=new Map(nodes.map(n=>[n.dataset.flowPath,n]));
  if(path&&!byPath.has(path))path='';
  mode=mode==='full'?'full':'guided';
  explorer.dataset.selectedPath=path;explorer.dataset.flowMode=mode;
  for(const node of nodes){
    const key=node.dataset.flowPath;
    const isOnPath=path===key||path.startsWith(key+'.');
    const parent=key.includes('.')?key.slice(0,key.lastIndexOf('.')):'';
    const isChoice=parent===path;
    node.hidden=mode!=='full'&&!isOnPath&&!isChoice;
    node.classList.toggle('flow-selected',mode==='guided'&&isOnPath);
    const content=node.querySelector(':scope > .branch-content');
    const option=node.querySelector(':scope > .flow-option');
    content.hidden=mode==='guided'&&!isOnPath;
    option.hidden=mode==='full'||isOnPath;
    option.setAttribute('aria-expanded',String(!content.hidden));
    const childLabel=content.querySelector(':scope > .flow-child-label');
    if(childLabel)childLabel.hidden=mode==='full'||key!==path;
  }
  const hasChildren=nodes.some(n=>n.dataset.flowPath.startsWith(path+'.'));
  explorer.querySelector('[data-flow-end]').hidden=mode==='full'||!path||hasChildren;
  explorer.querySelector('[data-flow-action="back"]').disabled=mode==='full'||!path;
  explorer.querySelector('[data-flow-action="reset"]').disabled=!path&&mode==='guided';
  const full=explorer.querySelector('[data-flow-action="full"]');
  full.setAttribute('aria-pressed',String(mode==='full'));
  full.textContent=mode==='full'?'↳ Seçimli akış':'▤ Tüm akış';
  const trail=explorer.querySelector('[data-flow-trail]');
  const labels=path.split('.').map((_,i,arr)=>byPath.get(arr.slice(0,i+1).join('.'))?.querySelector(':scope > .flow-option strong')?.textContent).filter(Boolean);
  trail.textContent=mode==='full'?'Tüm dallar açık · Kaynak sırası':labels.length?labels.join('  ›  '):'Henüz kol seçilmedi';
  explorer.querySelector(':scope > .flow-child-label').hidden=mode==='full'||Boolean(path);
}
function updateChoiceGroup(group,{choice=group.dataset.choice||'',mode=group.dataset.flowMode||'guided'}={}){
  choice=['yes','no'].includes(choice)?choice:'';
  mode=mode==='full'?'full':'guided';
  group.dataset.choice=choice;group.dataset.flowMode=mode;
  for(const button of group.querySelectorAll('[data-choice-select]')){
    button.setAttribute('aria-pressed',String(button.dataset.choiceSelect===choice&&mode==='guided'));
  }
  for(const result of group.querySelectorAll('[data-choice-result]'))result.hidden=mode==='guided'&&result.dataset.choiceResult!==choice;
  const full=group.querySelector('[data-choice-action="full"]');
  full.setAttribute('aria-pressed',String(mode==='full'));
  full.textContent=mode==='full'?'↳ Seçimli görünüm':'▤ İki kolu göster';
  group.querySelector('[data-choice-action="back"]').disabled=!choice&&mode==='guided';
  group.querySelector('[data-choice-status]').textContent=mode==='full'?'İki kaynak kolu açık':choice==='yes'?'Evet kolu açık':choice==='no'?'Hayır kolu açık':'Bir yanıt seç';
}
function initializeFlowViews({restore=false}={}){
  const snapshot=restore?readFlowState():{};
  for(const explorer of el.detail.querySelectorAll('[data-flow-explorer]'))updateFlowExplorer(explorer,snapshot[explorer.dataset.flowKey]||{});
  for(const group of el.detail.querySelectorAll('[data-flow-choice]'))updateChoiceGroup(group,snapshot[group.dataset.flowKey]||{});
}
function focusFlowTarget(target){
  if(!target)return;
  target.focus({preventScroll:true});
  const header=el.detail.querySelector('.detail-top')?.getBoundingClientRect().height||0;
  const top=target.getBoundingClientRect().top;
  if(top<header+8||top>innerHeight-90)scrollTo({top:Math.max(0,scrollY+top-header-12),behavior:scrollBehavior()});
}
function handleFlowClick(e){
  const select=e.target.closest('[data-flow-select]');
  if(select){
    const explorer=select.closest('[data-flow-explorer]');if(!explorer)return false;
    updateFlowExplorer(explorer,{path:select.dataset.flowSelect,mode:'guided'});
    persistFlowState();
    const node=flowNodes(explorer).find(n=>n.dataset.flowPath===select.dataset.flowSelect);
    const heading=node?.querySelector(':scope > .branch-content > .algo-branch-head');
    if(heading){heading.tabIndex=-1;focusFlowTarget(heading)}
    return true;
  }
  const action=e.target.closest('[data-flow-action]');
  if(action){
    const explorer=action.closest('[data-flow-explorer]');if(!explorer)return false;
    const old=explorer.dataset.selectedPath||'';
    if(action.dataset.flowAction==='back'){
      const path=old.includes('.')?old.slice(0,old.lastIndexOf('.')):'';
      updateFlowExplorer(explorer,{path,mode:'guided'});
      const option=flowNodes(explorer).find(n=>n.dataset.flowPath===old)?.querySelector(':scope > .flow-option');focusFlowTarget(option);
    }else if(action.dataset.flowAction==='reset'){
      updateFlowExplorer(explorer,{path:'',mode:'guided'});
      focusFlowTarget(explorer.querySelector('.flow-option:not([hidden])'));
    }else if(action.dataset.flowAction==='full'){
      updateFlowExplorer(explorer,{mode:explorer.dataset.flowMode==='full'?'guided':'full'});
      focusFlowTarget(action);
    }
    persistFlowState();return true;
  }
  const choice=e.target.closest('[data-choice-select],[data-choice-action]');
  if(choice){
    const group=choice.closest('[data-flow-choice]');if(!group)return false;
    if(choice.dataset.choiceSelect){
      updateChoiceGroup(group,{choice:choice.dataset.choiceSelect,mode:'guided'});
      const outcome=group.querySelector('[data-choice-result="'+choice.dataset.choiceSelect+'"]');
      outcome.tabIndex=-1;focusFlowTarget(outcome);
    }else if(choice.dataset.choiceAction==='back'){
      updateChoiceGroup(group,{choice:'',mode:'guided'});focusFlowTarget(group.querySelector('[data-choice-select="yes"]'));
    }else if(choice.dataset.choiceAction==='full'){
      updateChoiceGroup(group,{mode:group.dataset.flowMode==='full'?'guided':'full'});focusFlowTarget(choice);
    }
    persistFlowState();return true;
  }
  return false;
}

function backFromDetail(){
  if(window.history.state?.saha112Detail){window.history.back();return}
  closeCase({skipHistory:true});
}
function showCaseLibraryFromProtocol(){
  const depth=Number(window.history.state?.saha112Detail?.depth)||0;
  state.current=null;state.view='home';state.category='Tümü';state.query='';el.search.value='';
  el.detail.classList.add('hidden');el.main.classList.remove('hidden');el.shell.classList.remove('detail-open');setNav('cases');renderAll();
  requestAnimationFrame(()=>el.filterTitle.scrollIntoView({behavior:scrollBehavior(),block:'start'}));
  if(depth>0)window.history.go(-depth);
}
function renderCases(){
  const base=casesForPopulation();const list=visibleCases();el.filterTitle.textContent=state.view==='favorites'?'Favoriler':'Vaka kütüphanesi';el.count.textContent=state.view==='favorites'?`${list.length} favori`:`${list.length} vaka`;
  if(!base.length){el.list.innerHTML=emptyLibrary();return}
  if(!list.length){el.list.innerHTML=`<div class="empty-state"><div class="empty-icon">${state.view==='favorites'?'☆':'⌕'}</div><h3>${state.view==='favorites'?'Favori vaka yok':'Sonuç bulunamadı'}</h3><p>${state.view==='favorites'?'Vaka ekranındaki yıldız ile hızlı erişime ekleyebilirsin.':'Arama veya kategori filtresini değiştir.'}</p></div>`;return}
  el.list.innerHTML=list.map(c=>`<button type="button" data-tone="${CATEGORY_TONES[c.category]||'sky'}" class="case-row ${c.uiPriority==='critical'?'priority-critical':''}" style="${caseStyle(c)}" data-open="${c.id}"><span class="case-accent" aria-hidden="true"></span><div class="case-icon" aria-hidden="true">${categoryIcon(c.category)}</div><div class="row-copy"><div class="row-title"><h4>${esc(c.title)}</h4>${c.uiPriority==='critical'?'<span class="priority-badge">ÖNCELİKLİ</span>':''}</div><p>${esc(c.subtitle)}</p><div class="row-meta"><span class="tag">${esc(c.category)}</span><span class="source-code">${esc(c.code)}</span></div></div><span class="chev" aria-hidden="true">›</span></button>`).join('');
}
function renderFeatured(){
  const f=casesForPopulation().filter(c=>c.uiFeatured).sort((a,b)=>priorityRank(a)-priorityRank(b)).slice(0,4);
  el.featuredSection.classList.toggle('hidden',f.length===0||state.view==='favorites');
  el.featured.innerHTML=f.map((c,i)=>`<button type="button" data-tone="${CATEGORY_TONES[c.category]||'sky'}" class="featured-card ${c.uiPriority==='critical'?'critical':''} ${i===0?'primary':''}" style="${caseStyle(c)}" data-open="${c.id}"><div class="featured-top"><div class="case-icon" aria-hidden="true">${categoryIcon(c.category)}</div>${c.uiPriority==='critical'?'<span class="featured-priority">ÖNCELİKLİ</span>':''}</div><span class="featured-kicker">${esc(c.category)}</span><h4>${esc(c.title)}</h4><p>${esc(c.subtitle)}</p><span class="code">${esc(c.code)}</span></button>`).join('');
}
function addRecent(id){state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,6);localStorage.setItem(STORAGE.recent,JSON.stringify(state.recent))}
function renderShortcuts(){
  const allowed=new Set(casesForPopulation().map(c=>c.id));const items=[];
  [...state.favorites].filter(id=>allowed.has(id)).slice(-3).reverse().forEach(id=>{const c=CASES.find(x=>x.id===id);if(c)items.push({c,kind:'FAVORİ'})});
  state.recent.filter(id=>allowed.has(id)&&!state.favorites.has(id)).slice(0,3).forEach(id=>{const c=CASES.find(x=>x.id===id);if(c)items.push({c,kind:'SON BAKILAN'})});
  el.shortcutSection.classList.toggle('hidden',items.length===0||state.view==='favorites');el.clearRecents.classList.toggle('hidden',state.recent.length===0);
  el.shortcuts.innerHTML=items.map(({c,kind})=>`<button type="button" class="shortcut-card" style="${caseStyle(c)}" data-open="${c.id}"><span class="shortcut-kind">${kind}</span><div class="case-icon" aria-hidden="true">${categoryIcon(c.category)}</div><div class="shortcut-copy"><strong>${esc(c.title)}</strong><span>${esc(c.category)} • ${esc(c.code)}</span></div></button>`).join('');
}
function renderAll(){ensurePopulationAvailable();renderAppMeta();renderPopulations();renderFilters();renderStats();renderProtocols();renderFeatured();renderShortcuts();renderCases();renderCategoryTiles()}

function authorityBadge(m){return m.authority==='DIRECT'?'':authorityMarkup(m.authority)}
function practitionerBadge(m){return practitionerMarkup(m.practitionerAuthority||'UNVERIFIED')}
function renderMeds(c){
  if(!c.meds?.length)return '';
  const hasSourceUnspecified=c.meds.some(m=>m.authority==='ALGORITHM');
  const neutralKey=hasSourceUnspecified?'<span class="inline-authority-key neutral-key">• Gri: kaynakta yetki belirtilmemiş</span>':'';
  const cards=c.meds.map(m=>{
    const badges=[authorityBadge(m),practitionerBadge(m)].filter(Boolean).join('');
    const note=m.note?`<p>${esc(m.note)}</p>`:'';
    return `<article class="med-card"><div class="med-main"><div><strong>${esc(m.name)}</strong></div>${badges?`<div class="med-badges" aria-label="Yetki göstergeleri">${badges}</div>`:''}</div><div class="dose-panel"><span>DOZ / UYGULAMA</span><strong class="dose">${esc(m.dose)}</strong></div><div class="med-meta"><span>Yol: <b>${esc((m.routes||[]).map(routeLabel).join(' / '))}</b></span>${m.repeat?`<span>Tekrar: <b>${esc(m.repeat)}</b></span>`:''}${m.maxDose?`<span>Maks: <b>${esc(m.maxDose)}</b></span>`:''}</div>${note}</article>`;
  }).join('');
  return `<section class="detail-section meds-section" id="medications"><div class="detail-heading"><span class="tiny-icon">Rx</span><div><h3>İlaç / uygulama özeti</h3><p><span class="inline-authority-key skkm-key">◆ Sarı: SKKM/ÇM</span> ${neutralKey}</p></div></div><div class="med-list">${cards}</div><div class="authority-warning">SKKM/ÇM rozeti yalnız resmî işaret doğrulandığında gösterilir. “Yalnız AABT” yalnız resmî turuncu kutu doğrulandığında gösterilir. Gri yetki rozeti, ilaç/doz resmî kaynakta yer aldığı halde ilgili bölümde SKKM/ÇM veya uygulayıcı yetki kodlaması bulunmadığını ve çıkarım yapılmadığını belirtir.</div></section>`;
}
function renderActionStep(step,{branch=false}={}){
  const approval=step.approvalAuthority==='SKKM'?authorityMarkup('SKKM'):'';
  const restriction=practitionerMarkup(step.practitionerAuthority||'UNVERIFIED');
  const badges=[approval,restriction].filter(Boolean).join('');
  const cls=branch?'algo-step':'quick-step';
  const copyClass=branch?'algo-step-copy':'quick-step-copy';
  const precondition=step.precondition?`<div class="algo-precondition">${esc(step.precondition)}</div>`:'';
  const followUp=step.followUp?(()=>{
    const body=step.followUp.html?`<div>${step.followUp.html}</div>`:'';
    const transition=step.followUp.transition?`<div class="algo-transition"><span aria-hidden="true">→</span><strong>${esc(step.followUp.transition)}</strong></div>`:'';
    const notice=step.followUp.notice?`<div class="algo-notice"><span aria-hidden="true">!</span><p>${esc(step.followUp.notice)}</p></div>`:'';
    return `<div class="algo-step-followup"><span>${esc(step.followUp.label||'Devam')}</span>${body}${transition}${notice}</div>`;
  })():'';
  return `<div class="${cls}"><span class="step-marker" aria-hidden="true"></span><div class="step-content">${precondition}<div class="${copyClass}">${step.html}</div>${badges?`<div class="action-step-badges">${badges}</div>`:''}${followUp}</div></div>`;
}
function renderAlgorithmSteps(c){
  const steps=Array.isArray(c.algorithmSteps)?c.algorithmSteps:(c.quick||[]).map(html=>({html}));
  return steps.map(step=>renderActionStep(step)).join('');
}
function renderAlgorithmNotices(c){
  if(!c.algorithmNotices?.length)return '';
  return `<div class="algorithm-notices">${c.algorithmNotices.map(note=>`<div class="algo-notice"><span aria-hidden="true">!</span><p>${esc(note)}</p></div>`).join('')}</div>`;
}
function renderAlgorithmBranch(branch,depth=0,path='0'){
  const safeDepth=Math.min(depth,3);
  const triage=['green','yellow','red','black'].includes(branch.triageCode)?` triage-${branch.triageCode}`:'';
  const notices=(branch.notices||[]).map(note=>`<div class="algo-notice"><span aria-hidden="true">!</span><p>${esc(note)}</p></div>`).join('');
  const steps=(branch.steps||[]).map(step=>renderActionStep(step,{branch:true})).join('');
  const transition=branch.transition?`<div class="algo-transition"><span aria-hidden="true">→</span><strong>${esc(branch.transition)}</strong></div>`:'';
  const children=(branch.branches||[]).map((child,i)=>renderAlgorithmBranch(child,depth+1,path+'.'+i)).join('');
  return `<section class="algo-branch algo-depth-${safeDepth}${triage}" data-flow-path="${esc(path)}"><button type="button" class="flow-option" data-flow-select="${esc(path)}" aria-expanded="false"><span class="flow-option-icon" aria-hidden="true">◇</span><span class="flow-option-copy"><strong>${esc(branch.label)}</strong>${branch.note?`<small>${esc(branch.note)}</small>`:''}<small>${children?'Alt dalları incele':'Bu kolu incele'}</small></span><span class="flow-chevron" aria-hidden="true">›</span></button><div class="branch-content" hidden><div class="algo-branch-head"><span class="branch-glyph" aria-hidden="true">◇</span><strong>${esc(branch.label)}</strong>${branch.note?`<p>${esc(branch.note)}</p>`:''}</div>${steps?`<div class="algo-branch-steps">${steps}</div>`:''}${transition}${notices}${children?`<div class="flow-child-label">Bir sonraki ilgili kolu seç</div><div class="algo-branch-children">${children}</div>`:''}</div></section>`;
}
function algorithmBranchLayoutClass(c){
  return c.algorithmBranchLayout==='profiles'?' profiles':c.algorithmBranchLayout==='split'?' split':'';
}
function renderAlgorithmBranches(c){
  if(!c.algorithmBranches?.length)return '';
  const layout=algorithmBranchLayoutClass(c);
  return `<div class="flow-explorer" data-flow-explorer data-flow-key="tree" data-flow-mode="guided" data-selected-path=""><div class="flow-console"><div class="flow-console-head"><span class="flow-console-icon" aria-hidden="true">↳</span><div><strong>Karar akışını keşfet</strong><p>Uygun klinik kolu kendin seç. Birden fazla durum birlikte bulunabilir.</p></div></div><div class="flow-controls"><button type="button" class="flow-back" data-flow-action="back" disabled>‹ Önceki seçim</button><button type="button" class="flow-reset" data-flow-action="reset" disabled>Başa dön</button><button type="button" class="flow-full" data-flow-action="full" aria-pressed="false">▤ Tüm akış</button></div><div class="flow-trail" data-flow-trail aria-live="polite">Henüz kol seçilmedi</div></div><div class="flow-child-label">İlgili kolu seç</div><div class="algorithm-branches${layout}" aria-label="Algoritma dalları">${c.algorithmBranches.map((branch,i)=>renderAlgorithmBranch(branch,0,String(i))).join('')}</div><div class="flow-end" data-flow-end hidden><span aria-hidden="true">✓</span><div><strong>Bu kolun sonuna ulaştın</strong><p>Yeniden değerlendirme için önceki seçime dön veya tüm akışı aç. Bu ifade tedavinin tamamlandığı anlamına gelmez.</p></div></div></div>`;
}
function renderAlgorithmAfter(c){
  if(!c.algorithmAfter?.length)return '';
  return `<div class="algorithm-after" aria-label="Algoritma sonrası geçiş">${c.algorithmAfter.map(step=>`<div class="algorithm-after-card"><span class="algorithm-after-arrow">→</span><div><strong>${esc(step.label||'Sonraki adım')}</strong><div>${step.html}</div></div></div>`).join('')}</div>`;
}
function renderSeverity(c,level='mild'){if(!c.severity)return '';const s=c.severity[level];return `<div class="severity-card ${level}" id="severityCard" role="tabpanel" aria-labelledby="severity-tab-${level}" tabindex="0"><div class="severity-head"><span class="level-dot"></span><strong>${esc(s.label)}</strong></div><ul>${s.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><div class="action-box"><b>Ne yap?</b><p>${esc(s.action)}</p></div></div>`}
function renderReferenceGroups(c){
  if(!c.referenceGroups?.length)return '';
  return `<section class="detail-section subdued-section" id="reference-points"><div class="detail-heading"><span class="tiny-icon">◎</span><div><h3>Resmî Anahtar Noktalar</h3><p>Ek‑2’deki tablo ve saha prosedürü bilgileri; ana algoritmadan ayrı gösterilir.</p></div></div><div class="protocol-keypoint-grid case-reference-grid">${c.referenceGroups.map(group=>`<article class="protocol-keypoint-card${group.wide?' wide':''}"><h4>${esc(group.title)}</h4><div class="protocol-keypoint-list">${(group.items||[]).map(([key,label])=>`<div class="protocol-keypoint-row${String(key).length>4?' long-key':''}"><b>${esc(key)}</b><span>${esc(label)}</span></div>`).join('')}</div></article>`).join('')}</div></section>`;
}
function renderSource(c){const s=c.source;const codes=s.algorithmCodes?.length?s.algorithmCodes.join(' + '):'Sayfa referansı';return `<section class="detail-section source-section subdued-section" id="source"><div class="detail-heading"><span class="tiny-icon">§</span><div><h3>Kaynak izi</h3><p>Bu kartın hangi resmî sürüme dayandığını gösterir.</p></div></div><div class="source-grid"><div><span>Belge</span><strong>${esc(s.documentId)}</strong></div><div><span>Kod</span><strong>${esc(codes)}</strong></div><div><span>PDF sayfa</span><strong>${esc(s.page)}</strong></div><div><span>İnceleme</span><strong>${esc(s.reviewedAt)}</strong></div></div><div class="source-actions"><a href="${esc($('#officialPage').href)}" target="_blank" rel="noopener">Bakanlık duyurusu ↗</a><a href="${esc(s.officialPdfUrl)}" target="_blank" rel="noopener">Ek‑2 PDF ↗</a></div><p class="source-disclaimer">Çevrimdışıyken vaka içeriği kullanılabilir; resmî dış bağlantılar internet gerektirebilir. Resmî belge her zaman son referanstır. Ek‑2, akış şemalarının bağlayıcı ve kesin talimat niteliğinde olmadığını; somut olayda mesleki bilgi, deneyim, klinik değerlendirme ve yürürlükteki mevzuatın gözetilmesi gerektiğini belirtir.</p></section>`}
function openCase(id,{browserHistory=true}={}){
  const c=CASES.find(x=>x.id===id&&x.population===state.population);if(!c)return;
  if(browserHistory)state.returnFocus={type:'case',id};
  if(browserHistory)pushDetailHistory('case',id);
  state.current=id;state.returnScrollY=scrollY;state.returnNav=state.nav;addRecent(id);renderShortcuts();const fav=state.favorites.has(id);
  const jumps=[['critical-actions','İlk adımlar','critical'],['algorithm','Algoritma',''],...(c.severity?[['severity','Klinik ayrım','']]:[]),['red-flags','Acil uyarılar','critical'],...(!c.decisionIntegrated?[['decision','Karar','']]:[]),...(c.referenceGroups?.length?[['reference-points','Anahtar','']]:[]),...(c.meds?.length?[['medications','İlaçlar','']]:[]),['source','Kaynak','']];
  el.detail.innerHTML=`<header class="detail-top"><div class="workspace-brand"><span class="workspace-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13H7L9.5 5 13 19 16 10 18 13H22"/></svg></span><span><b>saha112</b><small>KLİNİK REHBER • V3.1.0</small></span><button class="workspace-theme" type="button" data-action="detail-theme" aria-label="Tema değiştir"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 7.5a4.5 4.5 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg></button></div><div class="detail-bar"><button type="button" class="back-btn" data-action="back" aria-label="Geri"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.5 8 12l7.5 7.5"/></svg></button><div class="detail-title"><div class="kicker">${esc(popMeta(c.population).label.toUpperCase())} • ${esc(c.category.toUpperCase())}</div><h2>${esc(c.title)}</h2></div><button type="button" class="fav-btn ${fav?'active':''}" data-action="favorite" aria-label="${fav?'Favorilerden çıkar':'Favorilere ekle'}" aria-pressed="${fav}">${fav?'★':'☆'}</button></div><div class="source-ribbon"><span>§</span><span>${esc(c.code)} • PDF s.${esc(c.page)}</span></div><nav class="detail-jumps" aria-label="Klinik bölümler">${detailModeSwitch()}${jumps.map(j=>`<button type="button" class="jump-chip ${j[2]}" data-jump="${j[0]}">${j[1]}</button>`).join('')}</nav></header>
  ${modeContextBanner()}
  <div class="detail-body" data-tone="${CATEGORY_TONES[c.category]||'sky'}" style="${caseStyle(c)}">
    <section class="first30-card" id="critical-actions"><div class="first30-head"><span aria-hidden="true">01</span><div><strong>İlk Kritik Adımlar</strong><p>Önce bunları gör; ardından algoritma ve karar ayrıntısına ilerle.</p></div></div><ol>${c.criticalActions.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>
    <section class="case-summary workspace-overview"><div class="overview-icon">${categoryIcon(c.category)}</div><div><span class="case-category">${esc(c.category)} • VAKA ÖZETİ</span><p>${esc(c.summary)}</p></div></section>
    <section class="detail-section emphasis" id="algorithm"><div class="detail-heading"><span class="tiny-icon">↯</span><div><h3>Algoritma ve karar akışı</h3><p>Ortak adımları oku, ardından uygun dalı incele. Sıralamayı seri klinik yeniden değerlendirmeyle birlikte oku.</p></div></div><div class="quick-steps">${renderAlgorithmSteps(c)}</div>${renderAlgorithmNotices(c)}${renderAlgorithmBranches(c)}${renderAlgorithmAfter(c)}</section>
    ${c.severity?`<section class="detail-section" id="severity"><div class="detail-heading"><span class="tiny-icon">3</span><div><h3>${esc(c.severityView?.title||'Klinik ayrım')}</h3><p>${esc(c.severityView?.note||'Klinik ayrımı resmî kaynakla birlikte değerlendir.')}</p></div></div><div class="severity-tabs" role="tablist" aria-label="${esc(c.severityView?.title||'Klinik ayrım')}"><button id="severity-tab-mild" type="button" role="tab" aria-selected="true" aria-controls="severityCard" tabindex="0" class="severity-tab active" data-level="mild">${esc(c.severity.mild.label)}</button><button id="severity-tab-moderate" type="button" role="tab" aria-selected="false" aria-controls="severityCard" tabindex="-1" class="severity-tab" data-level="moderate">${esc(c.severity.moderate.label)}</button><button id="severity-tab-severe" type="button" role="tab" aria-selected="false" aria-controls="severityCard" tabindex="-1" class="severity-tab" data-level="severe">${esc(c.severity.severe.label)}</button></div>${renderSeverity(c)}</section>`:''}
    <div class="detail-columns ${c.decisionIntegrated?'single':''}"><section class="detail-section critical-section" id="red-flags"><div class="detail-heading"><span class="tiny-icon danger">!</span><div><h3>Acil Uyarı Bulguları</h3><p>Önceliği, müdahaleyi veya nakil kararını değiştirebilecek bulgular.</p></div></div><div class="red-flag-list">${c.warningFindings.map(r=>`<div class="red-flag">${esc(r)}</div>`).join('')}</div></section>${!c.decisionIntegrated?`<section class="detail-section decision-section" id="decision"><div class="detail-heading"><span class="tiny-icon">◇</span><div><h3>Karar noktası</h3><p>Şemadaki ana dallanma.</p></div></div><div class="decision-box">${renderChoiceGroup('case-decision',c.decision.q,c.decision.yes,c.decision.no)}</div></section>`:''}</div>
    ${renderReferenceGroups(c)}${renderMeds(c)}${renderSource(c)}
  </div>`;
  el.main.classList.add('hidden');el.detail.classList.remove('hidden');el.shell.classList.add('detail-open');initializeFlowViews({restore:!browserHistory});scrollTo(0,0);applyDensity();requestAnimationFrame(()=>{el.detail.querySelector('.back-btn')?.focus({preventScroll:true});scheduleDetailJumpUpdate()});
}
function closeCase({skipHistory=false}={}){
  const shouldPop=!skipHistory&&Boolean(window.history.state?.saha112Detail);
  const returnFocus=state.returnFocus;
  state.current=null;el.detail.classList.add('hidden');el.main.classList.remove('hidden');el.shell.classList.remove('detail-open');renderAll();setNav(state.returnNav||'home');
  requestAnimationFrame(()=>{scrollTo(0,state.returnScrollY||0);if(returnFocus){const selector=returnFocus.type==='protocol'?('[data-protocol-open="'+returnFocus.id+'"]'):('[data-open="'+returnFocus.id+'"]');[...document.querySelectorAll(selector)].find(node=>node.getClientRects().length>0)?.focus({preventScroll:true})}});
  if(shouldPop)window.history.back();
}
function setNav(name){state.nav=name;el.shell.dataset.page=name;const heading=$('#pageHeading');if(heading)heading.textContent=({home:'Keşfet',cases:'Kütüphane',favorites:'Kaydedilenler'})[name]||'Keşfet';$$('.nav-item').forEach(b=>{const active=b.dataset.nav===name;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
function showHome(top=true){state.view='home';state.category='Tümü';state.query='';el.search.value='';state.current=null;el.detail.classList.add('hidden');el.main.classList.remove('hidden');el.shell.classList.remove('detail-open');setNav('home');renderAll();if(top)scrollTo(0,0)}
function showCases(category='Tümü',{preserveQuery=false}={}){state.view='home';state.category=category;if(!preserveQuery){state.query='';el.search.value=''}setNav('cases');renderAll();scrollTo(0,0)}
function showFavorites(){state.view='favorites';state.category='Tümü';state.query='';el.search.value='';setNav('favorites');renderAll();scrollTo(0,0)}
function selectPopulation(id){
  if(!populationAvailable(id))return;
  state.population=id;state.category='Tümü';state.query='';state.view='home';el.search.value='';
  localStorage.setItem(STORAGE.population,id);renderAll();scrollTo(0,0);requestAnimationFrame(()=>[...el.populations.querySelectorAll('[data-population]')].find(b=>b.dataset.population===id)?.focus({preventScroll:true}));
}

applyTheme();applyDensity();updateNetwork();renderAll();
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(!localStorage.getItem(STORAGE.theme))applyTheme()});
addEventListener('online',updateNetwork);addEventListener('offline',updateNetwork);addEventListener('scroll',scheduleDetailJumpUpdate,{passive:true});
addEventListener('popstate',e=>{
  if(!el.source.classList.contains('hidden')){closeSourceSheet({fromHistory:true});return}
  if(e.state?.saha112Sheet){openSourceSheet();return}
  const route=e.state?.saha112Detail;
  if(route?.type==='case'){openCase(route.id,{browserHistory:false});return}
  if(route?.type==='protocol'){openProtocol(route.id,{history:'back',browserHistory:false});return}
  if(state.current)closeCase({skipHistory:true});
});

const sourceBtn=$('#sourceBtn');
let sourceReturnFocus=null;
// Keep the historical clinical snapshot intact. Read bundled documents as plain text.
document.querySelectorAll('.source-doc').forEach(section=>{
  const output=section.querySelector('pre');
  section.addEventListener('toggle',async()=>{
    if(!section.open || section.dataset.loaded || section.dataset.loading)return;
    section.dataset.loading='true';
    output.textContent='Yükleniyor…';
    try{
      const response=await fetch('./'+section.dataset.file);
      if(!response.ok || response.headers.get('content-type')?.includes('text/html'))throw Error();
      output.textContent=await response.text();
      section.dataset.loaded='true';
    }catch{
      output.textContent='Belge açılamadı. İnternet bağlantınızı kontrol edip bölümü kapatıp yeniden açın.';
    }finally{delete section.dataset.loading}
  });
});
function sourceFocusable(){return [...el.source.querySelectorAll('button:not([disabled]),a[href],summary,input:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(node=>!node.hidden && node.getClientRects().length)}
function openSourceSheet(){
  if(!el.source.classList.contains('hidden'))return;
  sourceReturnFocus=document.activeElement;
  if(!history.state?.saha112Sheet)history.pushState({...history.state,saha112Sheet:true},'');
  el.source.classList.remove('hidden');
  document.documentElement.classList.add('dialog-open');
  sourceBtn?.setAttribute('aria-expanded','true');
  requestAnimationFrame(()=>sourceFocusable()[0]?.focus());
}
function closeSourceSheet({fromHistory=false}={}){
  if(el.source.classList.contains('hidden'))return;
  if(!fromHistory&&history.state?.saha112Sheet){history.back();return}
  el.source.classList.add('hidden');
  document.documentElement.classList.remove('dialog-open');
  sourceBtn?.setAttribute('aria-expanded','false');
  requestAnimationFrame(()=>sourceReturnFocus?.focus?.());
}

document.addEventListener('click',e=>{
  if(handleFlowClick(e))return;
  const densityToggle=e.target.closest('[data-density-toggle]');if(densityToggle){toggleDensity();return}
  const protocolOpen=e.target.closest('[data-protocol-open]');if(protocolOpen){openProtocol(protocolOpen.dataset.protocolOpen,{history:state.current?.startsWith('protocol:')?'push':'root'});return}
  const protocolAction=e.target.closest('[data-protocol-action]')?.dataset.protocolAction;if(protocolAction==='cases'){showCaseLibraryFromProtocol();return}
  const open=e.target.closest('[data-open]');if(open){openCase(open.dataset.open);return}
  const pop=e.target.closest('[data-population]');if(pop){selectPopulation(pop.dataset.population);return}
  const categoryOpen=e.target.closest('[data-category-open]');if(categoryOpen){showCases(categoryOpen.dataset.categoryOpen);return}
  const filter=e.target.closest('[data-filter]');if(filter){state.category=filter.dataset.filter;renderFilters();renderCases();requestAnimationFrame(()=>[...el.filters.querySelectorAll('[data-filter]')].find(b=>b.dataset.filter===state.category)?.focus({preventScroll:true}));return}
  const jump=e.target.closest('[data-jump]');if(jump){const target=document.getElementById(jump.dataset.jump);if(target&&target.getClientRects().length){const headerH=el.detail.querySelector('.detail-top')?.getBoundingClientRect().height||0;const top=Math.max(0,target.getBoundingClientRect().top+scrollY-headerH-8);scrollTo({top,behavior:scrollBehavior()});jump.classList.add('active-section')}return}
  const level=e.target.closest('[data-level]');if(level&&state.current){$$('.severity-tab').forEach(b=>{const active=b===level;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1});const c=CASES.find(x=>x.id===state.current);$('#severityCard').outerHTML=renderSeverity(c,level.dataset.level);return}
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(action==='show-all'){showCases();return}
  if(action==='clear-recents'){state.recent=[];localStorage.removeItem(STORAGE.recent);renderShortcuts();return}
  if(action==='back'){backFromDetail();return}
  if(action==='detail-theme'){toggleTheme();return}
  if(action==='favorite'&&state.current){const id=state.current;state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);localStorage.setItem(STORAGE.favorites,JSON.stringify([...state.favorites]));const b=e.target.closest('[data-action="favorite"]');const active=state.favorites.has(id);b.classList.toggle('active',active);b.textContent=active?'★':'☆';b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Favorilerden çıkar':'Favorilere ekle');return}
  if(action==='close-sheet'){closeSourceSheet();return}
  if(action==='reload-app'){location.reload();return}
  const nav=e.target.closest('[data-nav]')?.dataset.nav;if(nav==='home'){showHome();return}if(nav==='cases'){showCases();return}if(nav==='favorites'){showFavorites();return}
  if(e.target===el.source)closeSourceSheet();
});
el.search.addEventListener('input',e=>{state.query=e.target.value;if(state.nav==='home'){showCases('Tümü',{preserveQuery:true});el.search.focus({preventScroll:true})}else{renderProtocols();renderCases()}});
sourceBtn?.addEventListener('click',openSourceSheet);
el.themeToggle.addEventListener('click',toggleTheme);el.fieldToggle.addEventListener('click',toggleDensity);
addEventListener('keydown',e=>{
  const severityTab=e.target.closest?.('.severity-tab');
  if(severityTab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    const tabs=$$('.severity-tab');if(tabs.length){e.preventDefault();const current=tabs.indexOf(severityTab);let next=current;if(e.key==='ArrowLeft')next=(current-1+tabs.length)%tabs.length;else if(e.key==='ArrowRight')next=(current+1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;tabs[next]?.focus();tabs[next]?.click()}return;
  }
  const sourceOpen=!el.source.classList.contains('hidden');
  if(sourceOpen&&e.key==='Tab'){
    const focusable=sourceFocusable();if(!focusable.length)return;
    const first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  if(e.key==='Escape'){if(sourceOpen)closeSourceSheet();else if(state.current)backFromDetail()}
});
if('serviceWorker' in navigator)addEventListener('load',()=>{
  const hadController=Boolean(navigator.serviceWorker.controller);let notified=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!notified){notified=true;el.updateBanner?.classList.remove('hidden')}});
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});
});
