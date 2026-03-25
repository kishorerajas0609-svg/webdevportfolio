const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scroll-top').classList.toggle('show', window.scrollY > 500);
  const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
});

const sections   = document.querySelectorAll('section[id]');
const navBtns    = document.querySelectorAll('.nav-btn[data-sec]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.sec === current));
});

const hamBtn  = document.getElementById('ham-btn');
const mobMenu = document.getElementById('mob-menu');
hamBtn.addEventListener('click', () => mobMenu.classList.toggle('open'));
document.querySelectorAll('.mob-menu a').forEach(a => a.addEventListener('click', () => mobMenu.classList.remove('open')));

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' });
  });
});

const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H, dots = [];

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

for (let i = 0; i < 65; i++) {
  dots.push({
    x:  Math.random() * innerWidth,
    y:  Math.random() * innerHeight,
    r:  Math.random() * 1.3 + 0.3,
    vx: (Math.random() - 0.5) * 0.32,
    vy: (Math.random() - 0.5) * 0.32,
    a:  Math.random() * 0.5 + 0.1
  });
}

function drawDots() {
  ctx.clearRect(0, 0, W, H);
  dots.forEach(d => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
    if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,245,255,${d.a * 0.3})`;
    ctx.fill();
  });
  for (let i = 0; i < dots.length; i++) {
    for (let j = i + 1; j < dots.length; j++) {
      const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(dots[i].x, dots[i].y);
        ctx.lineTo(dots[j].x, dots[j].y);
        ctx.strokeStyle = `rgba(0,245,255,${0.04 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawDots);
}
drawDots();


document.querySelectorAll('.skill-card').forEach(card => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      card.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.w; });
    }
  }, { threshold: 0.3 }).observe(card);
});

document.querySelectorAll('.pf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.f;
    document.querySelectorAll('.proj-card').forEach(c => {
      c.classList.toggle('hide', f !== 'all' && c.dataset.type !== f);
    });
  });
});

function countUp(el, end, sfx = '') {
  let n = 0, step = Math.ceil(end / 40);
  const t = setInterval(() => {
    n = Math.min(n + step, end);
    el.textContent = n + sfx;
    if (n >= end) clearInterval(t);
  }, 38);
}
const statsEl = document.querySelector('.hero-stats');
if (statsEl) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      countUp(document.getElementById('s1'), 3,  '+');
      countUp(document.getElementById('s2'), 22, '+');
      countUp(document.getElementById('s3'), 15, '+');
    }
  }, { threshold: 0.6 }).observe(statsEl);
}

function sendForm() {
  const name = document.getElementById('c-name').value.trim();
  const mail = document.getElementById('c-mail').value.trim();
  const msg  = document.getElementById('c-msg').value.trim();
  const fb   = document.getElementById('form-fb');
  const btn  = document.getElementById('send-btn');

  if (!name || !mail || !msg) { fb.textContent = '⚠ Please fill in Name, Email, and Message.'; fb.className = 'form-feedback err'; return; }
  if (!/\S+@\S+\.\S+/.test(mail)) { fb.textContent = '⚠ Enter a valid email address.'; fb.className = 'form-feedback err'; return; }

  btn.textContent = 'Sending...'; btn.disabled = true;
  setTimeout(() => {
    fb.textContent = "✓ Message sent! I'll reply within 24 hours."; fb.className = 'form-feedback ok';
    btn.textContent = 'Send Message'; btn.disabled = false;
    ['c-name','c-lname','c-mail','c-sub','c-msg'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  }, 1300);
}

document.getElementById('scroll-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
