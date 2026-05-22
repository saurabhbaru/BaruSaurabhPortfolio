/* ══════════════════════════════════════════
   SAURABH BARU PORTFOLIO — script.js
   All interactions, animations & UI logic
══════════════════════════════════════════ */

/* ── CUSTOM CURSOR ── */
const cd = document.getElementById('cur-dot');
const cr = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cd.style.left = mx + 'px';
  cd.style.top  = my + 'px';
});

/* Smoothly lag the ring behind the dot */
(function loop() {
  rx += (mx - rx) * .11;
  ry += (my - ry) * .11;
  cr.style.left = rx + 'px';
  cr.style.top  = ry + 'px';
  requestAnimationFrame(loop);
})();

/* Enlarge cursor on interactive elements */
document.querySelectorAll(
  'a, button, .pcard, .spill, .tcrd, .bbl, .chip, .cert, .sk-tab, .soc, .fc, .btn-brand, .btn-outline, .form-input, .form-textarea, .pstep, .photo-main, .photo-sm'
).forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('curs'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('curs'));
});

/* ── SCROLL PROGRESS BAR + NAV ── */
window.addEventListener('scroll', () => {
  const pct = scrollY / (document.body.scrollHeight - innerHeight) * 100;
  document.getElementById('sbar').style.width = pct + '%';
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 50);
});

/* ── ROLE ROTATOR ── */
const rb = document.getElementById('rb');
let ri = 0;
/* FIX 10: delay start so page loads calmly before animation begins */
setTimeout(() => {
  setInterval(() => {
    ri = (ri + 1) % 4;
    rb.style.transform = `translateY(-${ri * 44}px)`;
  }, 2700);
}, 1800);

/* ── SCROLL REVEAL ── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const d = parseInt(e.target.dataset.d || 0);
      setTimeout(() => e.target.classList.add('on'), d);
    }
  });
}, { threshold: .1 });

document.querySelectorAll('.rv, .rvl, .rvr, .pcard, .tl-item, .edu-item, .pstep').forEach((el, i) => {
  el.dataset.d = (i % 5) * 70;
  io.observe(el);
});

/* ── SKILLS TABS ── */
function sw(tab) {
  document.querySelectorAll('.sk-tab').forEach(t => t.classList.remove('on'));
  document.querySelectorAll('.sk-panel').forEach(p => p.classList.remove('on'));
  tab.classList.add('on');
  document.getElementById('sk-' + tab.dataset.p).classList.add('on');
}

/* ── CONTACT FORM SUBMIT ── */
function submitForm(btn) {
  const orig = btn.textContent;
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #22C55E, #16A34A)';
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      btn.style.background = '';
    }, 3000);
  }, 1400);
}

/* ── MOBILE MENU ── */
function openMob()  { document.getElementById('mob').classList.add('open'); }
function closeMob() { document.getElementById('mob').classList.remove('open'); }
