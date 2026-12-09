'use strict';
const root = document.documentElement;
const theme = document.querySelector('#theme');
function setTheme(value) {
  root.dataset.theme = value;
  const dark = value === 'dark';
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101a20' : '#f5f6f0';
}
try { const saved = localStorage.getItem('dolon-theme'); if (saved === 'light' || saved === 'dark') setTheme(saved); } catch (_) {}
theme.addEventListener('click', () => { const value = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(value); try { localStorage.setItem('dolon-theme', value); } catch (_) {} });
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); menu.textContent='☰'; }
menu.addEventListener('click', () => { if (nav.classList.contains('open')) closeMenu(); else { nav.classList.add('open'); menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Close navigation'); menu.textContent='×'; } });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
const filters = [...document.querySelectorAll('.filter')];
const projects = [...document.querySelectorAll('.project')];
filters.forEach(button => button.addEventListener('click', () => { filters.forEach(item => { const active=item===button; item.classList.toggle('active',active); item.setAttribute('aria-pressed',String(active)); }); projects.forEach(project => { project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter; }); }));
document.querySelector('#year').textContent = new Date().getFullYear();

/* V7: progressive enhancements; core content remains visible without animation. */
(() => {
  const links = [...document.querySelectorAll('#navigation a[href^="#"]')];
  const sections = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  const progress = document.querySelector('#reading-progress');
  const back = document.querySelector('#back-to-top');
  const header = document.querySelector('.header');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 1240px)');
  let pending = false;
  const update = () => {
    pending = false;
    const y = window.scrollY;
    const total = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = 'scaleX(' + (total ? Math.min(1, Math.max(0, y / total)) : 0) + ')';
    back.hidden = y < 500;
    const offset = header.getBoundingClientRect().height + 45;
    let active = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) active = section.id;
    }
    if (total > 0 && y >= total - 3) active = 'contact';
    for (const link of links) {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule, {passive:true});
  addEventListener('load', schedule, {once:true});
  if (narrow.addEventListener) narrow.addEventListener('change', () => { if (!narrow.matches) closeMenu(); schedule(); });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !header.contains(e.target)) closeMenu(); });
  back.addEventListener('click', () => { window.scrollTo({top:0, behavior:motion.matches?'auto':'smooth'}); });
  update();
  if ('IntersectionObserver' in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        if (!motion.matches) entry.target.classList.add('v7-enter');
        observer.unobserve(entry.target);
      }
    }, {threshold:.08});
    document.querySelectorAll('.career-card,.degree-card,.credential-card,.project,.service-card,.skill-grid article,.research-card,.initiative').forEach(el => observer.observe(el));
  }
  const dialog = document.querySelector('#certificate-dialog');
  if (typeof dialog.showModal !== 'function') return;
  const full = document.querySelector('#certificate-full');
  const title = document.querySelector('#certificate-title');
  const scroll = document.querySelector('#certificate-scroll');
  const original = document.querySelector('#certificate-original');
  const zoomIn = document.querySelector('#certificate-zoom-in');
  const zoomOut = document.querySelector('#certificate-zoom-out');
  const zoomValue = document.querySelector('#certificate-zoom-value');
  let zoom = 100, opener = null;
  const setZoom = value => {
    zoom = Math.min(250, Math.max(100, value));
    full.style.width = zoom + '%';
    zoomValue.textContent = zoom + '%';
    zoomIn.disabled = zoom >= 250;
    zoomOut.disabled = zoom <= 100;
    if (zoom === 100) { scroll.scrollTop = 0; scroll.scrollLeft = 0; }
  };
  document.querySelectorAll('.credential-image').forEach(a => {
    a.setAttribute('aria-haspopup','dialog');
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      opener = a;
      const img = a.querySelector('img');
      title.textContent = a.closest('.credential-card').querySelector('h3').textContent;
      full.src = a.href;
      full.alt = img.alt;
      original.href = a.href;
      dialog.showModal();
      setZoom(100);
      document.querySelector('#certificate-close').focus();
    });
  });
  zoomIn.addEventListener('click', () => setZoom(zoom + 25));
  zoomOut.addEventListener('click', () => setZoom(zoom - 25));
  document.querySelector('#certificate-reset').addEventListener('click', () => setZoom(100));
  document.querySelector('#certificate-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { full.removeAttribute('src'); if (opener) opener.focus(); });
})();

/* V7.3 — background motion respects OS settings until explicitly enabled. */
(() => {
 const toggle=document.getElementById('ambient-toggle');
 const label=document.getElementById('ambient-state');
 const icon=toggle && toggle.querySelector('.ambient-toggle-icon');
 const layer=document.getElementById('enterprise-ambient');
 if(!toggle || !label || !icon || !layer) return;
 const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
 const key='portfolio-ambient-mode-v73';
 let mode='auto';
 try{
  const saved=localStorage.getItem(key);
  if(saved==='on'||saved==='off')mode=saved;
  else if(localStorage.getItem('portfolio-ambient-paused')==='true')mode='off';
 }catch(_){}
 const enabled=()=>mode==='on'||(mode==='auto'&&!preference.matches);
 const sync=()=>{
  const active=enabled();
  document.documentElement.dataset.ambient=active&&!document.hidden?'on':'off';
  toggle.setAttribute('aria-pressed',String(active));
  toggle.disabled=false;
  label.textContent=active?'Pause motion':'Enable motion';
  icon.textContent=active?'Ⅱ':'▷';
  toggle.title=active?'Pause decorative background animation':mode==='auto'&&preference.matches?'System reduced motion is active. Select to explicitly enable background animation.':'Enable decorative background animation';
 };
 toggle.addEventListener('click',()=>{
  mode=enabled()?'off':'on';
  try{localStorage.setItem(key,mode)}catch(_){}
  sync();
 });
 if(preference.addEventListener)preference.addEventListener('change',sync);
 else if(preference.addListener)preference.addListener(sync);
 document.addEventListener('visibilitychange',sync);
 const projects=document.getElementById('projects');
 if(projects && 'IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   for(const entry of entries)entry.target.dataset.ambientVisible=entry.isIntersecting?'yes':'no';
  },{threshold:0}).observe(projects);
 }
 toggle.hidden=false;
 sync();
})();

/* V7.5 — independently timed hero slogans and photo rotation.
   No directory listing, no remote services, no repeated missing-file requests.
   Start with the existing portrait; discover numbered local images on demand. */
(() => {
 const hero=document.getElementById('home');
 const stage=document.getElementById('hero-photo-stage');
 const headlines=hero ? Array.from(hero.querySelectorAll('.hero-slogan')) : [];
 const layers=stage ? Array.from(stage.querySelectorAll('.hero-photo-layer')) : [];
 if(!hero || headlines.length<2 || layers.length!==2)return;
 const candidates=Array.from({length:8},(_,i)=>'assets/pic'+(i+1)+'.jpg');
 const failed=new Set();
 let sloganIndex=0,photoIndex=-1,activeLayer=0;
 let visible=true,sloganTimer=null,photoTimer=null,prepared=null,ready=false,busy=false;
 const running=()=>visible&&!document.hidden&&document.documentElement.dataset.ambient==='on';
 const clearTimers=()=>{
  if(sloganTimer!==null)clearTimeout(sloganTimer);
  if(photoTimer!==null)clearTimeout(photoTimer);
  sloganTimer=photoTimer=null;
 };
 // Reserve the complete text geometry with invisible characters, rather than
 // changing the heading's width/height on every keystroke. Keep words intact.
 const heading=hero.querySelector('.hero-headlines');
 const typeDelay=65,deleteDelay=35,holdDelay=2300,gapDelay=280;
 let phase='hold',typed=0;
 const fullLabels=headlines.map(node=>{const accent=node.querySelector('em');return node.firstChild.textContent.trim()+' '+(accent?accent.textContent.trim():'')});
 const glyphs=headlines.map(node=>{
  const result=[];
  // Preserve the original line break and accent markup.
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  const texts=[];
  while(walker.nextNode())texts.push(walker.currentNode);
  for(const text of texts){
   const fragment=document.createDocumentFragment();
   for(const token of text.nodeValue.split(/(\s+)/)){
    if(!token)continue;
    if(/^\s+$/.test(token)){fragment.appendChild(document.createTextNode(token));continue}
    const word=document.createElement('span');
    word.className='hero-type-word';
    for(const char of Array.from(token)){
     const glyph=document.createElement('span');
     glyph.className='hero-type-char';
     glyph.textContent=char;
     word.appendChild(glyph);result.push(glyph);
    }
    fragment.appendChild(word);
   }
   text.replaceWith(fragment);
  }
  node.setAttribute('aria-hidden','true');
  return result;
 });
 // The accessible heading exposes complete slogans, never individual keystrokes.
 heading.classList.add('is-typewriter');
 function paint(count){
  const list=glyphs[sloganIndex];
  typed=Math.max(0,Math.min(count,list.length));
  list.forEach((glyph,i)=>{
   glyph.classList.toggle('is-revealed',i<typed);
   glyph.classList.toggle('is-caret',typed>0&&i===typed-1);
   glyph.classList.toggle('is-caret-start',typed===0&&i===0);
  });
 }
 function showSlogan(index,count){
  headlines.forEach((node,i)=>node.classList.toggle('is-active',i===index));
  sloganIndex=index;
  heading.setAttribute('aria-label',fullLabels[index].replace(/\s+/g,' '));
  paint(count);
 }
 showSlogan(0,glyphs[0].length);
 function loadPhoto(index){
  return new Promise(resolve=>{
   const img=new Image();
   let settled=false;
   const finish=value=>{
    if(settled)return;
    settled=true;
    clearTimeout(timeout);
    img.onload=img.onerror=null;
    resolve(value);
   };
   const timeout=setTimeout(()=>finish(null),8000);
   img.onload=()=>finish(img.naturalWidth>0?{index,src:img.src}:null);
   img.onerror=()=>finish(null);
   img.decoding='async';
   img.src=candidates[index];
  });
 }
 async function nextPhoto(after){
  for(let step=1;step<=candidates.length;step++){
   const index=(after+step)%candidates.length;
   if(index===after||failed.has(index))continue;
   const photo=await loadPhoto(index);
   if(photo)return photo;
   failed.add(index);
  }
  return null;
 }
 async function displayPhoto(photo,initial=false){
  const target=layers[1-activeLayer];
  target.src=photo.src;
  if(typeof target.decode==='function'){
   try{await target.decode()}catch(_){return false}
  }
  if(!initial&&!running())return false;
  if(!target.naturalWidth)return false;
  const outgoing=layers[activeLayer];
  target.alt='Portfolio photograph '+(photo.index+1);
  target.removeAttribute('aria-hidden');
  target.classList.add('is-active');
  outgoing.classList.remove('is-active');
  outgoing.setAttribute('aria-hidden','true');
  outgoing.alt='';
  activeLayer=1-activeLayer;
  photoIndex=photo.index;
  return true;
 }
 function prepare(){if(!prepared)prepared=nextPhoto(photoIndex);return prepared}
 function scheduleSlogan(){
  if(!running()||sloganTimer!==null)return;
  const delay=phase==='hold'?holdDelay:phase==='gap'?gapDelay:phase==='delete'?deleteDelay:typeDelay;
  sloganTimer=setTimeout(()=>{
   sloganTimer=null;
   if(!running())return;
   if(phase==='hold'){phase='delete';paint(typed-1)}
   else if(phase==='delete'){paint(typed-1);if(typed===0)phase='gap'}
   else if(phase==='gap'){showSlogan((sloganIndex+1)%headlines.length,0);phase='type'}
   else{paint(typed+1);if(typed===glyphs[sloganIndex].length)phase='hold'}
   scheduleSlogan();
  },delay);
 }
 function schedulePhoto(){
  if(!running()||!ready||busy||photoTimer!==null)return;
  photoTimer=setTimeout(async()=>{
   photoTimer=null;
   if(!running())return;
   busy=true;
   try{
    const photo=await prepare();
    if(!photo)return;
    if(!running())return;
    const shown=await displayPhoto(photo);
    if(shown){prepared=null;prepare()}
    else if(running()){failed.add(photo.index);prepared=null;prepare()}
   }finally{
    busy=false;
    if(prepared){
     const candidate=await prepared;
     if(candidate)schedulePhoto();
    }
   }
  },6000);
 }
 function sync(){
  clearTimers();
  heading.classList.toggle('is-typing-running',running());
  if(running()){scheduleSlogan();schedulePhoto()}
  else{paint(glyphs[sloganIndex].length);phase='hold'}
 }
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-ambient']});
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   visible=entries.some(e=>e.isIntersecting);
   sync();
  },{threshold:0}).observe(hero);
 }
 sync();
 (async()=>{
  // Initial photograph selection is a one-time static update, even if motion is off.
  let photo=await nextPhoto(-1);
  while(photo){
   if(await displayPhoto(photo,true))break;
   failed.add(photo.index);
   photo=await nextPhoto(-1);
  }
  ready=true;
  if(photoIndex>=0){prepare();schedulePhoto()}
 })();
})();
