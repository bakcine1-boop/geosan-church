(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = $('#nav'), bar = $('.progress');
  const darkSecs = $$('.hero, .dark, .epi, footer');
  const links = $$('.nav ul a');
  const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let ticking = false;
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    const probe = 70;
    const overDark = darkSecs.some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
    const inHero = $('.hero').getBoundingClientRect().bottom > probe;
    nav.classList.toggle('solid', !overDark);
    nav.classList.toggle('dark', overDark && !inHero);
    let cur = null;
    secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = s; });
    links.forEach(a => a.classList.toggle('on', cur && a.getAttribute('href') === '#' + cur.id));
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  const btn = $('.menu-btn'), sheet = $('#sheet');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    sheet.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', sheet).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const rvs = $$('.rv');
  if (reduce || !('IntersectionObserver' in window)) rvs.forEach(el => el.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rvs.forEach(el => io.observe(el));
  }
  requestAnimationFrame(() => $$('.hero .rv').forEach(el => el.classList.add('in')));
  $$('.yt').forEach(b => {
    const go = () => {
      if (b.classList.contains('on')) return;
      b.classList.add('on');
      const f = document.createElement('iframe');
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.title = b.getAttribute('aria-label') || '영상';
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
      b.innerHTML = ''; b.appendChild(f);
    };
    b.addEventListener('click', go);
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  /* hero rings: center on the real plaza in the photo (image 1280x720, plaza at 747,404) */
  const hero = $('.hero'), himg = $('.hero-bg img'), hr = $('.hero .rings'), pl = $('.pit-label');
  const place = () => {
    const w = hero.clientWidth, h = hero.clientHeight;
    const pos = getComputedStyle(himg).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    const sc = Math.max(w / 1280, h / 720);
    const cx = (w - 1280 * sc) * pos[0] + 747 * sc, cy = (h - 720 * sc) * pos[1] + 404 * sc;
    const size = Math.max(w, h) * 1.15;
    Object.assign(hr.style, { width: size + 'px', left: (cx - size / 2) + 'px', top: (cy - size / 2) + 'px' });
    Object.assign(pl.style, { left: (cx - 40) + 'px', top: (cy + 70 * sc / 1.25) + 'px' });
    hr.classList.add('on'); pl.classList.add('on');
  };
  if (himg.complete) place(); else himg.addEventListener('load', place);
  addEventListener('resize', place);
  const ddN = $('#ddN');
  if (ddN) { const n = new Date().getFullYear() - 1910; ddN.textContent = n; }
  /* 2030. 4. 7.(4월 첫 주일)까지 남은 주일 수, 오늘이 주일이면 오늘 포함 */
  const sun = $('#sun120');
  if (sun) {
    const t = new Date('2030-04-07T00:00:00+09:00').getTime();
    const now = new Date(); const kst = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    const d0 = new Date(kst.getFullYear(), kst.getMonth(), kst.getDate());
    const next = new Date(d0); next.setDate(d0.getDate() + ((7 - d0.getDay()) % 7));
    const nextKst = Date.UTC(next.getFullYear(), next.getMonth(), next.getDate()) - 9 * 3600000;
    const n = Math.floor((t - nextKst) / (7 * 86400000)) + 1;
    sun.textContent = n > 0 ? n : 0;
  }
})();
