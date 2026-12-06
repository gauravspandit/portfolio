'use strict';
const root=document.documentElement,theme=document.querySelector('.theme'),menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
function applyTheme(value){root.dataset.theme=value;theme.setAttribute('aria-label',`Switch to ${value==='dark'?'light':'dark'} theme`);theme.textContent=value==='dark'?'☀':'◐';}
let saved;try{saved=localStorage.getItem('gp-theme')}catch{}applyTheme(saved==='dark'?'dark':'light');
theme.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('gp-theme',next)}catch{}});
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
const filters=document.querySelectorAll('.filter');filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});document.querySelectorAll('.project').forEach(p=>{p.hidden=btn.dataset.filter!=='all'&&p.dataset.kind!==btn.dataset.filter;});}));document.getElementById('year').textContent=new Date().getFullYear();
