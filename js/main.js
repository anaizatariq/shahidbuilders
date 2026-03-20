/* Shahid Builders — Premium Theme JS */
document.addEventListener('DOMContentLoaded', () => {

  // ── Sticky nav ──
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }

  // ── Active nav link ──
  const cur = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nl[href]').forEach(l => {
    const h = l.getAttribute('href').split('/').pop().split('#')[0];
    if (h === cur || (cur === '' && h === 'index.html')) l.classList.add('active');
  });

  // ── Hamburger ──
  const hmb = document.getElementById('hmb');
  const mob = document.getElementById('mobMenu');
  if (hmb && mob) {
    hmb.addEventListener('click', () => { hmb.classList.toggle('open'); mob.classList.toggle('open'); });
  }

  // ── Back to top ──
  const btt = document.getElementById('backToTop');
  if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ── Projects filter ──
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const f = b.dataset.filter;
      document.querySelectorAll('.project-section').forEach(s => {
        s.style.display = (f === 'all' || s.dataset.type === f) ? '' : 'none';
      });
    });
  });

  // ── Contact form ──
  const frm = document.getElementById('contactForm');
  if (frm) {
    frm.addEventListener('submit', e => {
      e.preventDefault();
      const sb = frm.querySelector('[type=submit]');
      const orig = sb.innerHTML;
      sb.innerHTML = '✓ Message Sent!'; sb.disabled = true; sb.style.opacity = '.7';
      setTimeout(() => { sb.innerHTML = orig; sb.disabled = false; sb.style.opacity = ''; frm.reset(); }, 3500);
    });
  }

  // ── Scroll reveal (all three directions) ──
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal,.rl,.rr').forEach(el => obs.observe(el));
  } else {
    document.querySelectorAll('.reveal,.rl,.rr').forEach(el => el.classList.add('revealed'));
  }

  // ── Counter animation ──
  const counters = document.querySelectorAll('.counter-val,.stat-num');
  if (counters.length && 'IntersectionObserver' in window) {
    const cobs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.target || el.textContent) || 0;
        const suffix = el.dataset.suffix || '';
        const dur = 1800;
        const step = Math.ceil(dur / target);
        let count = 0;
        const timer = setInterval(() => {
          count += Math.ceil(target / (dur / 16));
          if (count >= target) { count = target; clearInterval(timer); }
          el.textContent = count + suffix;
        }, 16);
        cobs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cobs.observe(c));
  }

  // ── Hash → project filter ──
  const hash = window.location.hash;
  if (hash === '#ongoing' || hash === '#completed') {
    setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const f = hash.slice(1);
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === f));
      document.querySelectorAll('.project-section').forEach(s => { s.style.display = s.dataset.type === f ? '' : 'none'; });
    }, 350);
  }

});
