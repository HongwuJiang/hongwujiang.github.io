'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const icon = id => '<svg class="icon" aria-hidden="true"><use href="#'+ id +'"/></svg>';
const safe = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const query = $('#query');
const filters = $('#filters');
const more = $('#more');
// Publication search also works if the separate roster file fails to load.
const roster = typeof students !== 'undefined' && Array.isArray(students)
  ? students.filter(s=>typeof s?.name==='string' && s.name.trim())
  : [];

let type = 'selected', topic = '', limit = 8;
let visible = [];
const areas = new Map($$('[data-area]').map(button => [button.dataset.area, button.closest('article').querySelector('h3')]));
const tabNames = {selected:'Selected', all:'All ('+papers.length+')', journal:'Journals', conference:'Conferences', chapter:'Book chapters'};
const paperURL=p=>p.doi?'https://doi.org/'+p.doi:p.link;
$$('[data-paper]').forEach(a=>{
  const paper=papers.find(p=>p.id===a.dataset.paper);
  if(paper){a.href=paperURL(paper);a.target='_blank';a.rel='noopener';a.title=paper.title}
});

function formatDate(value){
  if(!value) return '';
  const [year,month]=value.split('-').map(Number);
  return month?new Intl.DateTimeFormat('en',{month:'short',year:'numeric'}).format(new Date(year,month-1,1)):String(year);
}
function renderStudents(){
  roster.forEach((s,i)=>{
    const target=document.getElementById(s.group);
    if(!target?.matches('#members .member-grid'))return;
    const initials=s.name.split(/\s+/).map(w=>w[0]).join('');
    const authorPapers=papers.filter(p=>p.authors.split(', ').includes(s.name));
    const title=s.website && /^https?:\/\//.test(s.website) ? '<a target="_blank" rel="noopener" href="'+safe(s.website)+'">'+safe(s.name)+'</a>' : safe(s.name);
    const dates=s.end? (s.degree+' · '+formatDate(s.start)+'–'+formatDate(s.end)) : (s.start?'Since '+formatDate(s.start):'');
    const links=[];
    if(s.email)links.push('<a href="mailto:'+safe(s.email)+'" title="'+safe(s.email)+'" aria-label="Email '+safe(s.name)+'">'+icon('mail')+'Email</a>');
    if(authorPapers.length)links.push('<button data-author="'+i+'" aria-label="Papers by '+safe(s.name)+'">'+(authorPapers.length===1?'Paper':'Papers')+'</button>');
    const item=document.createElement('article');
    item.className='student';
    item.innerHTML='<div class="avatar" aria-hidden="true">'+safe(initials)+'</div><div class="profile-item">'+
      '<h4>'+title+'</h4>'+(dates?'<p>'+safe(dates)+'</p>':'')+
      (s.education?'<p>'+safe(s.education)+'</p>':'')+
      (s.focus?'<p class="focus">'+safe(s.focus)+'</p>':'')+
      (links.length?'<div class="student-links">'+links.join('')+'</div>':'')+'</div>';
    target.append(item);
    target.closest('.cohort').hidden=false;
    if(s.photo){
      const photo=new Image();
      photo.alt='';
      photo.onload=()=>item.querySelector('.avatar').replaceChildren(photo);
      photo.src=s.photo;
    }
  });
}
function renderFilters(){
  const tabs=Object.entries(tabNames);
  $('#filter-select').innerHTML=tabs.map(([id,text])=>'<option value="'+id+'">'+text+'</option>').join('');
  filters.innerHTML=tabs.map(([id,text])=>'<button type="button" data-type="'+id+'">'+text+'</button>').join('');
}
const authorNames=new Set(papers.flatMap(p=>p.authors.toLowerCase().split(/[,\s]+/)));
function renderPapers(){
  // All query tokens can match independently, so "Lin 2026" is a useful search.
  const searchValue=query.value.toLowerCase().trim();
  const member=roster.find(s=>s.name.toLowerCase()===searchValue);
  const terms=searchValue.split(/\s+/);
  visible=papers.filter(p=>{
    if(type==='selected' ? !p.selected : type!=='all' && type!==p.type) return false;
    if(topic && !p.topics.includes(topic)) return false;
    if(member) return p.authors.split(', ').includes(member.name);
    const search=[p.title,p.venue,venues[p.venue],p.authors,p.year,p.doi,p.award,...p.topics.map(t=>areas.get(t)?.textContent)].join(' ').toLowerCase();
    const words=search.split(/[^a-z0-9]+/);
    return terms.every(t=>authorNames.has(t) ? words.includes(t) : search.includes(t));
  });
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===type)));
  $('#filter-select').value=type;
  const scope=$('#scope');
  scope.hidden=!topic;
  if(topic) scope.innerHTML='<strong>'+safe(areas.get(topic).textContent)+'</strong><button id="reset-topic">'+'Clear filter'+icon('close')+'</button>';
  $('#result-count').textContent=visible.length+(visible.length===1?' result':' results');
  const list=$('#paper-list');
  list.innerHTML=visible.slice(0,limit).map((p,i)=>{
    const url=paperURL(p);
    const extras=[];
    if(p.award)extras.push('<span class="distinction">'+safe(p.award)+'</span>');
    if(p.pdf)extras.push('<a target="_blank" rel="noopener" href="'+safe(p.pdf)+'">'+(p.pdf.includes('arxiv')?'Preprint':'PDF')+'</a>');
    if(p.code)extras.push('<a target="_blank" rel="noopener" href="'+safe(p.code)+'">Code</a>');
    const authors=safe(p.authors).replace('Hongwu Jiang','<strong>Hongwu Jiang</strong>');
    return '<article class="paper">'+
      '<div class="paper-meta"><strong>'+safe(p.venue)+'</strong><span>'+p.year+'</span></div>'+
      '<div class="paper-info"><h3><a href="'+safe(url)+'" target="_blank" rel="noopener">'+safe(p.title)+'</a></h3><p class="authors">'+authors+'</p>'+(extras.length?'<div class="extras">'+extras.join('')+'</div>':'')+'</div>'+
      '<button data-bib="'+i+'" aria-haspopup="dialog" aria-label="BibTeX · '+safe(p.title)+'">'+icon('copy')+'BibTeX</button></article>';
  }).join('');
  if(!visible.length) list.innerHTML='<div class="empty">'+'No publications match this search.'+'<button id="reset-search" class="outline">'+'Show all publications'+'</button></div>';
  more.hidden=type!=='selected' && visible.length<=limit;
  more.textContent=type==='selected'?'View all '+papers.length+' publications':'Show more ('+(visible.length-limit)+' remaining)';
}
function switchFilter(next, clear = false){
  type=next;
  if(clear || type==='selected'){ topic='';query.value=''; }
  limit=8;renderPapers();
}
function navigatePapers(){
  if(location.hash!=='#publications') location.hash='publications';
  else $('#publications').scrollIntoView();
}
$('#filter-select').onchange=e=>switchFilter(e.target.value,e.target.value==='all');
filters.addEventListener('click',e=>{
  const b=e.target.closest('[data-type]');
  if(b) switchFilter(b.dataset.type,b.dataset.type==='all');
});
query.addEventListener('input',()=>{
  if(type==='selected')type='all';
  limit=8;renderPapers();
});
$('#scope').addEventListener('click',e=>{
  if(e.target.closest('button')){topic='';renderPapers();query.focus({preventScroll:true})}
});
more.addEventListener('click',()=>{
  if(type==='selected'){switchFilter('all',true);navigatePapers()}
  else{
    const previous=limit;
    limit+=8;
    renderPapers();
    $$('.paper h3 a')[previous]?.focus({preventScroll:true});
  }
});
$$('[data-area]').forEach(b=>b.addEventListener('click',()=>{
  topic=b.dataset.area;query.value='';switchFilter('all');navigatePapers();
}));
$('#members').addEventListener('click',e=>{
  const button=e.target.closest('[data-author]');
  if(!button)return;
  topic='';query.value=roster[button.dataset.author].name;switchFilter('all');navigatePapers();
});
const venues={
 'ESSERC':'IEEE European Solid-State Electronics Research Conference (ESSERC)',
 'IEEE TC':'IEEE Transactions on Computers','IEEE TCAS-I':'IEEE Transactions on Circuits and Systems I: Regular Papers',
 'ACM TODAES':'ACM Transactions on Design Automation of Electronic Systems','IEEE JETCAS':'IEEE Journal on Emerging and Selected Topics in Circuits and Systems',
 'IEEE JSSC':'IEEE Journal of Solid-State Circuits','IEEE TCAD':'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems',
 'IEEE TVLSI':'IEEE Transactions on Very Large Scale Integration (VLSI) Systems','IEEE CAS Magazine':'IEEE Circuits and Systems Magazine',
 'Frontiers in AI':'Frontiers in Artificial Intelligence','CICC':'IEEE Custom Integrated Circuits Conference (CICC)',
 'ISCAS':'IEEE International Symposium on Circuits and Systems (ISCAS)','DAC':'Design Automation Conference (DAC)',
 'VLSI':'IEEE Symposium on VLSI Technology and Circuits','ICCAD':'IEEE/ACM International Conference on Computer-Aided Design (ICCAD)',
 'DATE':'Design, Automation and Test in Europe Conference (DATE)','ICTA':'IEEE International Conference on Integrated Circuits, Technologies and Applications (ICTA)',
 'ISSCC':'IEEE International Solid-State Circuits Conference (ISSCC)','AICAS':'IEEE International Conference on Artificial Intelligence Circuits and Systems (AICAS)',
 'MEMSYS':'International Symposium on Memory Systems (MEMSYS)','NVMSA':'IEEE Non-Volatile Memory Systems and Applications Symposium (NVMSA)',
 'MWSCAS':'IEEE International Midwest Symposium on Circuits and Systems (MWSCAS)','ESSCIRC':'IEEE European Solid-State Circuits Conference (ESSCIRC)'
};
function makeBib(p){
  const kind={journal:'article',conference:'inproceedings',chapter:'incollection'}[p.type];
  const authors=p.authors.split(', ');
  const key=(authors[0].split(' ').pop()+p.year+p.title.split(/[: ]/).filter(w=>w.length>3).slice(0,2).join('')).replace(/[^A-Za-z0-9]/g,'');
  const fields={
    author: authors.join(' and '),title:'{'+p.title.replace('²','$^2$')+'}',
    [p.type==='journal'?'journal':'booktitle']:p.booktitle||venues[p.venue]||p.venue,
    year:p.year,
    ...Object.fromEntries(['volume','number','pages','articleno','numpages'].filter(k=>p[k]).map(k=>[k,p[k]])),
    ...(p.type==='chapter'?{publisher:'Springer'}:{}),
    ...(p.doi?{doi:p.doi}:{url:p.link})
  };
  return '@'+kind+'{'+key+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+(k==='url'?v:String(v).replaceAll('&','\\&'))+'}').join(',\n')+'\n}';
}
$('#paper-list').addEventListener('click',e=>{
  if(e.target.closest('#reset-search')){switchFilter('all',true);query.focus();return}
  const b=e.target.closest('[data-bib]');if(!b)return;
  $('#bib').textContent=makeBib(visible[b.dataset.bib]);
  $('#citation').showModal();
});
let toastTimer;
function toast(message){
  const el=$('#toast');
  (document.querySelector('dialog[open]')||document.body).append(el);
  el.textContent=message;el.hidden=false;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.hidden=true,2200);
}
async function copy(text){
  try{await navigator.clipboard.writeText(text)}
  catch{
    const area=document.createElement('textarea');area.value=text;
    area.style.cssText='position:fixed;top:0;left:0;opacity:0';
    (document.querySelector('dialog[open]')||document.body).append(area);area.select();
    let ok=false;try{ok=document.execCommand('copy')}catch{}
    area.remove();
    if(!ok){window.prompt('Select and copy this text',text);return}
  }
  toast('Copied to clipboard');
}
$('#copy-bib').onclick=()=>copy($('#bib').textContent);
$$('[data-copy]').forEach(el=>el.onclick=()=>copy(el.dataset.copy));
$$('dialog').forEach(d=>{
  d.querySelector('.dismiss').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  });
});
const links=$$('nav a');
const sections=links.map(l=>$(l.hash));
function highlightNav(){
  let index=0;
  const threshold=$('.topbar').offsetHeight+Math.min(170,innerHeight*.24);
  sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<threshold)index=i});
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3){
    const teaching=$('#teaching').getBoundingClientRect().top;
    index=location.hash==='#teaching' && teaching>0 ? links.length-2 : links.length-1;
  }
  links.forEach((l,i)=>{
    if(i===index)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');
  });
}
let queued=false;
function updateNav(){
  if(queued)return;queued=true;
  requestAnimationFrame(()=>{highlightNav();queued=false});
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',()=>{updateNav()});
window.addEventListener('hashchange',updateNav);
renderFilters();
renderPapers();
renderStudents();
updateNav();
