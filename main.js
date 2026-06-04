/* ─── CAROUSEL ─── */
const track  = document.getElementById('carouselTrack');
const dots   = document.querySelectorAll('.car-dot');
const TOTAL_DOTS = dots.length;
let cur = 0;
let autoTimer;

function cardW() {
  const c = track.children[0];
  return c ? c.offsetWidth + 16 : 0;
}

function goTo(idx) {
  cur = ((idx % TOTAL_DOTS) + TOTAL_DOTS) % TOTAL_DOTS;
  track.style.transform = `translateX(-${cur * cardW()}px)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === cur));
}

function startAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => goTo(cur + 1), 4800);
}

document.getElementById('nextBtn').addEventListener('click', () => { goTo(cur + 1); startAuto(); });
document.getElementById('prevBtn').addEventListener('click', () => { goTo(cur - 1); startAuto(); });
dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.i); startAuto(); }));

const outer = document.getElementById('carouselOuter');
outer.addEventListener('mouseenter', () => clearInterval(autoTimer));
outer.addEventListener('mouseleave', startAuto);

// touch
let tx = 0;
track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 48) { goTo(dx < 0 ? cur + 1 : cur - 1); startAuto(); }
});

startAuto();

/* ─── MODAL LEGENDA ─── */
const modalOverlay = document.getElementById('modalLegenda');
const btnLegenda   = document.getElementById('btnLegenda');
const btnClose     = document.getElementById('modalClose');

btnLegenda.addEventListener('click', (e) => {
  e.preventDefault();
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
});

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

btnClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ─── SCROLL REVEAL ─── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ─── NAV HIGHLIGHT ─── */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('.nav-center a').forEach(a => {
    const sec = document.querySelector(a.getAttribute('href'));
    if (sec && y >= sec.offsetTop - 80 && y < sec.offsetTop + sec.offsetHeight - 80) {
      a.style.color = '#fff';
    } else {
      a.style.color = '';
    }
  });
});
