'use strict';
(() => {
  const viewer=$('#image-viewer');
  const stage=viewer.querySelector('.image-stage');
  const nav=viewer.querySelector('.viewer-nav');
  let active=[], index=0;

  // The same viewer serves both galleries. The enlarged view always shows the entire image.
  function display(i){
    index=(i+active.length)%active.length;
    const entry=active[index];
    $('#image-title').textContent=entry.name;
    stage.replaceChildren(entry.art.cloneNode(true));
    const info=viewer.querySelector('.image-info');
    info.replaceChildren();
    if(entry.detail){
      const label=document.createElement('span');
      label.textContent=entry.detail;
      info.append(label);
    }
    if(entry.link)info.append(entry.link.cloneNode(true));
    nav.hidden=active.length<2;
    viewer.querySelector('.count').textContent=(index+1)+' / '+active.length;
    viewer.querySelector('.image-footer').hidden=!info.children.length && nav.hidden;
  }
  nav.querySelector('.previous').onclick=()=>display(index-1);
  nav.querySelector('.next').onclick=()=>display(index+1);
  viewer.addEventListener('keydown',e=>{
    if(active.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      display(index+(e.key==='ArrowRight'?1:-1));
    }
  });
  let touch;
  stage.addEventListener('touchstart',e=>{
    touch=e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!touch || active.length<2 || e.touches.length)return;
    const dx=e.changedTouches[0].pageX-touch.pageX, dy=e.changedTouches[0].pageY-touch.pageY;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6)display(index+(dx<0?1:-1));
    touch=null;
  },{passive:true});
  viewer.addEventListener('close',()=>{stage.replaceChildren();active=[]});

  function opener(entry,collection){
    const button=document.createElement('button');
    button.type='button';
    button.className='image-open';
    button.setAttribute('aria-label','Enlarge '+entry.name+(entry.preview?' illustration':' photo'));
    button.setAttribute('aria-haspopup','dialog');
    button.append(entry.art);
    button.insertAdjacentHTML('beforeend',icon('enlarge'));
    button.onclick=()=>{
      active=collection.filter(item=>item.art.isConnected);
      display(active.indexOf(entry));
      viewer.showModal();
    };
    return button;
  }
  function photo(src,alt){
    const img=new Image();
    img.alt=alt;
    img.decoding='async';
    img.src=src;
    return img;
  }
  function chipEntry(chip){
    const paper=chip.paper && papers.find(p=>p.id===chip.paper);
    let link=null;
    if(paper){
      link=document.createElement('a');
      link.href=paperURL(paper);
      link.target='_blank';
      link.rel='noopener';
      link.title=paper.title;
      link.setAttribute('aria-label',chip.name+' paper at '+paper.venue+' '+paper.year);
      link.textContent=paper.venue+' '+paper.year;
    }
    const specs=[chip.process,chip.area].filter(Boolean).join(' · ');
    let art;
    if(chip.photo){
      art=photo(chip.photo,chip.alt||chip.name+' die micrograph');
    }else{
      art=document.createElement('span');
      art.className='die-art die-'+chip.illustration;
      art.setAttribute('role','img');
      art.setAttribute('aria-label','Decorative chip illustration for '+chip.name);
    }
    const detail=[specs,!chip.photo?'Concept illustration':''].filter(Boolean).join(' · ');
    return {...chip,preview:!chip.photo,art,link,specs,detail};
  }
  function renderChips(data){
    const grid=$('#chips .chip-grid');
    const items=data.filter(c=>c.photo||c.illustration).map(chipEntry);
    const allArt=items.every(entry=>entry.preview);
    $('#chips .art-note').hidden=!allArt;
    grid.replaceChildren();
    items.forEach(entry=>{
      const fig=document.createElement('figure');
      const button=opener(entry,items);
      if(entry.preview && !allArt)button.insertAdjacentHTML('beforeend','<span class="art-tag">Illustration</span>');
      if(!entry.preview)entry.art.onerror=()=>{
        renderChips(data.map(c=>c.photo===entry.photo?{...c,photo:''}:c));
      };
      const caption=document.createElement('figcaption');
      const heading=document.createElement('div');
      heading.className='chip-heading';
      const name=document.createElement('h3');
      name.textContent=entry.name;
      heading.append(name);
      if(entry.link)heading.append(entry.link);
      const summary=document.createElement('p');
      summary.textContent=[entry.specs,entry.description].filter(Boolean).join(' · ');
      caption.append(heading,summary);
      fig.append(button,caption);
      grid.append(fig);
    });
    $('#chips').hidden=!items.length;
    updateNav();
  }

  function renderPhotos(data){
    const grid=$('#group-photos .photo-grid');
    const items=data.filter(p=>p.photo).map(p=>({
      name:p.caption||'Group photo', detail:p.date||'',
      art:photo(p.photo,p.alt||p.caption||'Research group'), src:p.photo
    }));
    $('#group-photos .art-note').hidden=items.length>0;
    if(!items.length)items.push({
      preview:true,name:'HKUST(GZ) campus',detail:'Watercolor illustration with fictional group members',
      art:photo('assets/group/campus-illustration.webp','Illustration of a fictional research group in front of the curved campus building at HKUST(GZ)')
    });
    grid.replaceChildren();
    grid.classList.toggle('one',items.length===1);
    grid.classList.toggle('two',items.length===2);
    items.forEach(entry=>{
      const fig=document.createElement('figure');
      fig.append(opener(entry,items));
      if(!entry.preview){
        entry.art.onerror=()=>renderPhotos(data.filter(p=>p.photo!==entry.src));
        const caption=document.createElement('figcaption');
        caption.textContent=[entry.name,entry.detail].filter(Boolean).join(' · ');
        fig.append(caption);
      }else{
        fig.className='campus-art';
        entry.art.width=1962;
        entry.art.height=801;
      }
      grid.append(fig);
    });
    updateNav();
  }
  renderChips(chips);
  renderPhotos(groupPhotos);
})();
