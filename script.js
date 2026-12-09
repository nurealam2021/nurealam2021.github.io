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

/* V7.1: opt-in decorative motion, pause preference, visibility and OS settings. */
(() => {
  const toggle = document.getElementById('ambient-toggle');
  const label = document.getElementById('ambient-state');
  const icon = toggle && toggle.querySelector('.ambient-toggle-icon');
  const layers = [...document.querySelectorAll('.tech-ambient')];
  if (!toggle || !label || !icon || !layers.length) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  try { paused = localStorage.getItem('portfolio-ambient-paused') === 'true'; } catch (_) {}
  const sync = () => {
    const enabled = !paused && !preference.matches;
    document.documentElement.dataset.ambient = enabled && !document.hidden ? 'on' : 'off';
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.disabled = preference.matches;
    label.textContent = preference.matches ? 'Animation off (system)' : enabled ? 'Animation on' : 'Animation off';
    icon.textContent = enabled ? 'Ⅱ' : '▷';
    toggle.title = preference.matches ? 'Reduced motion is enabled in your device settings' : enabled ? 'Pause decorative animation' : 'Resume decorative animation';
  };
  toggle.addEventListener('click', () => {
    if (preference.matches) return;
    paused = !paused;
    try { localStorage.setItem('portfolio-ambient-paused', String(paused)); } catch (_) {}
    sync();
  });
  if (preference.addEventListener) preference.addEventListener('change', sync);
  else if (preference.addListener) preference.addListener(sync);
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const visible = entry.isIntersecting ? 'yes' : 'no';
        entry.target.dataset.inView = visible;
        if (entry.target.classList.contains('tech-ambient--projects')) {
          entry.target.closest('.projects-section').dataset.ambientVisible = visible;
        }
      }
    }, {threshold: 0});
    layers.forEach(layer => observer.observe(layer));
  } else {
    // Static background on browsers without viewport observation.
    paused = true;
    toggle.disabled = true;
    label.textContent = 'Animation unavailable';
    icon.textContent = '▷';
    return;
  }
  toggle.hidden = false;
  sync();
})();
