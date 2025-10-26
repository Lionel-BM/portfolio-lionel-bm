
// Year
document.getElementById('y').textContent = new Date().getFullYear();

// Smooth anchor scrolling
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id=a.getAttribute('href').slice(1);
    if(!id) return;
    const el=document.getElementById(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// Mailto form
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg').value.trim();
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  window.location.href = `mailto:birougou8634@gmail.com?subject=Contact from Portfolio&body=${body}`;
});

// Theme toggle
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
if(saved==='light' || (!saved && prefersLight)){ root.classList.add('light'); }
toggle.addEventListener('click', ()=>{
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
  setModeNote();
});
function setModeNote(){
  const note = document.getElementById('modeNote');
  note.textContent = 'Theme: ' + (root.classList.contains('light') ? 'Light' : 'Dark');
} setModeNote();

// Back to top visibility
const topBtn = document.getElementById('topBtn');
const onScroll = ()=>{ if(window.scrollY > 500) topBtn.classList.remove('hidden'); else topBtn.classList.add('hidden'); };
document.addEventListener('scroll', onScroll, {passive:true});
