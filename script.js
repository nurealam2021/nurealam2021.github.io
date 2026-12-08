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
// Automatically use the owner-supplied photo when it is added to assets.
const profilePhoto = new Image();
profilePhoto.onload = () => { const portrait = document.querySelector('#portrait'); portrait.src = profilePhoto.src; portrait.alt = 'Portfolio profile image'; };
profilePhoto.src = 'assets/profile-photo.jpg';
