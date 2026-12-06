/* All interactions run locally; no API keys, external scripts or backend. */
'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

// Mobile menu and keyboard navigation.
const menu = $('#menu'), nav = $('#nav-links');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
window.matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));

// Persist theme where storage is available (including restricted browsers).
const themeButton = $('#theme');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  themeButton.title = themeButton.getAttribute('aria-label');
  themeButton.innerHTML = theme === 'dark'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.5 15.2A9 9 0 0 1 8.8 3.5 9 9 0 1 0 20.5 15.2Z"/></svg>';
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#090f1b' : '#f7f9fe';
}
try { const saved = localStorage.getItem('gp-theme'); if (saved === 'light' || saved === 'dark') applyTheme(saved); } catch (_) { /* Storage is optional. */ }
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('gp-theme', theme); } catch (_) {}
});

// Reveal on scroll; content remains accessible when motion is disabled.
if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.06 });
  document.documentElement.classList.add('js');
  $$('.reveal').forEach(el => observer.observe(el));
}
const links = $$('#nav-links a');
const sections = $$('main section[id]');
let queued = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $('#progress').style.width = `${max > 0 ? Math.min(100, window.scrollY / max * 100) : 0}%`;
  let current = 'home';
  sections.forEach(section => { if (section.getBoundingClientRect().top <= 145) current = section.id; });
  if (max > 0 && window.scrollY >= max - 4) current = sections.at(-1).id;
  links.forEach(link => {
    const active = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
  queued = false;
}
function scheduleScroll() { if (!queued) { queued = true; requestAnimationFrame(updateScroll); } }
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
updateScroll();

// Typing loop. The full intended role remains available to assistive technology.
const roles = ['Cloud Support Engineer Aspirant', 'AWS & Linux Enthusiast', 'Networking & DevOps Learner'];
const typed = $('#typed');
typed.setAttribute('aria-hidden', 'true');
$('.role').setAttribute('aria-label', roles.join(', '));
let roleIndex = 0, letter = roles[0].length, deleting = true, timer;
function type() {
  if (reduced.matches) { typed.textContent = roles[0]; return; }
  const word = roles[roleIndex];
  letter += deleting ? -1 : 1;
  typed.textContent = word.slice(0, letter);
  if (deleting && letter === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; timer = setTimeout(type, 220); }
  else if (!deleting && letter === word.length) { deleting = true; timer = setTimeout(type, 1800); }
  else timer = setTimeout(type, deleting ? 25 : 55);
}
function startTyping() { clearTimeout(timer); roleIndex = 0; letter = roles[0].length; deleting = true; typed.textContent = roles[0]; if (!reduced.matches && !document.hidden) timer = setTimeout(type, 2300); }
startTyping();

// Project filter, and details sourced from the resume. Proposed lab steps are suggestions.
$$('.filter').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter').forEach(b => { const active = b === btn; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
  $$('.project').forEach(project => {
    project.hidden = btn.dataset.filter !== 'all' && project.dataset.status !== btn.dataset.filter;
    if (!project.hidden) project.classList.add('visible');
  });
}));
const projects = {
  ai: {status:'COMPLETED / FINAL-YEAR PROJECT',title:'AI-Based Interview Analyzer',description:'Developed an AI-powered interview analysis system to evaluate candidate responses and communication skills.',listTitle:'Resume-reported functionality',items:['Evaluate candidate responses and communication skills.','Generate interview scores, feedback and improvement suggestions.','Produce performance reports.','Technologies listed: Linux, DevOps, AWS, cloud, OpenAI API and NLP.'],note:'Project information is based on the resume. A public repository, live demo and deployment architecture were not supplied.'},
  vpc: {status:'PLANNED / NOT YET COMPLETED',title:'AWS VPC Connectivity Lab',description:'Proposed practice lab focused on AWS networking and connectivity troubleshooting.',listTitle:'Suggested implementation plan',items:['Create a VPC with public and private subnets.','Configure route tables and security groups for test traffic.','Use EC2 instances to test intended connectivity.','Document the test results and troubleshooting approach; clean up resources.'],note:'This is a proposed lab, not a claim of completed work. Check AWS costs before creating resources.'},
  iam: {status:'PLANNED / NOT YET COMPLETED',title:'Cloud Storage & IAM Access Troubleshooting',description:'Proposed lab for diagnosing access and permissions using S3, IAM and AWS CLI.',listTitle:'Suggested implementation plan',items:['Create a private test bucket and scoped IAM permissions.','Use AWS CLI to test authorized access.','Diagnose a deliberately configured access-denied scenario.','Document the cause, correction and least-privilege approach.'],note:'This is a proposed lab. Never publish credentials or sensitive data in a repository.'},
  monitor: {status:'PLANNED / NOT YET COMPLETED',title:'Cloud Instance Health Monitoring & Recovery',description:'Proposed lab for monitoring EC2 instance health and practicing snapshot recovery.',listTitle:'Suggested implementation plan',items:['Set up a test instance and review CloudWatch metrics.','Configure an alarm for a selected health or resource metric.','Create an EBS snapshot and test recovery in a controlled environment.','Write a support runbook and remove test resources.'],note:'This is a proposed lab, not a completed deployment. AWS services may incur charges.'}
};
const dialog = $('#project-dialog');
let previousFocus;
$$('[data-project]').forEach(btn => btn.addEventListener('click', () => {
  const p = projects[btn.dataset.project]; if (!p) return;
  $('#dialog-status').textContent = p.status;
  $('#dialog-title').textContent = p.title;
  $('#dialog-description').textContent = p.description;
  $('#dialog-list-title').textContent = p.listTitle;
  const list = $('#dialog-list'); list.replaceChildren();
  p.items.forEach(item => { const li = document.createElement('li'); li.textContent = item; list.append(li); });
  $('#dialog-note').textContent = p.note;
  previousFocus = btn; dialog.showModal(); $('.dialog-close').focus();
}));
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => previousFocus?.focus());

// Contact: mailto/tel links are direct; clipboard has a manual fallback.
$('#copy-email').addEventListener('click', async () => {
  const email = $('a[href^="mailto:"]').getAttribute('href').slice(7);
  try { await navigator.clipboard.writeText(email); $('#copy-status').textContent = 'Email copied to clipboard.'; }
  catch (_) { $('#copy-status').textContent = `Copy this email manually: ${email}`; }
});
$('#year').textContent = new Date().getFullYear();

// Lightweight canvas network; runs only when visible and motion is enabled.
const canvas = $('#network'), ctx = canvas.getContext('2d');
let width = 0, height = 0, nodes = [], frame = 0, heroVisible = true;
function resizeCanvas() {
  const bounds = canvas.getBoundingClientRect(); width = bounds.width; height = bounds.height;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  nodes = Array.from({length: Math.min(52, Math.max(14, Math.round(width / 27)))}, () => ({x: Math.random()*width,y: Math.random()*height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
}
function draw() {
  frame = 0;
  if (reduced.matches || document.hidden || !heroVisible) return;
  ctx.clearRect(0,0,width,height);
  for (let i=0;i<nodes.length;i++) {
    const n=nodes[i]; n.x+=n.vx; n.y+=n.vy;
    if(n.x<0 || n.x>width){n.vx*=-1;n.x=Math.max(0,Math.min(width,n.x));}
    if(n.y<0 || n.y>height){n.vy*=-1;n.y=Math.max(0,Math.min(height,n.y));}
    ctx.fillStyle='rgba(65,190,190,.6)';ctx.beginPath();ctx.arc(n.x,n.y,1.7,0,Math.PI*2);ctx.fill();
    for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(n.x-b.x,n.y-b.y);if(d<125){ctx.strokeStyle=`rgba(85,152,185,${.27*(1-d/125)})`;ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}
  }
  frame=requestAnimationFrame(draw);
}
function refreshMotion() { if(frame) cancelAnimationFrame(frame); frame=0; if(ctx && !reduced.matches && !document.hidden && heroVisible){resizeCanvas();frame=requestAnimationFrame(draw);} }
if (ctx) {
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {heroVisible=entry.isIntersecting;refreshMotion();}).observe($('#home'));
  window.addEventListener('resize',refreshMotion,{passive:true});
  refreshMotion();
}
reduced.addEventListener('change',()=>{startTyping();refreshMotion();});
document.addEventListener('visibilitychange',()=>{startTyping();refreshMotion();});
