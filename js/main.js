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
    const a1 = pl.getBoundingClientRect();
    const hit = $$('.hero h1, .hero .sub').some(el => { const r = document.createRange(); r.selectNodeContents(el); return [...r.getClientRects()].some(b => !(a1.right < b.left - 12 || a1.left > b.right + 12 || a1.bottom < b.top - 8 || a1.top > b.bottom + 8)); });
    pl.style.visibility = hit ? 'hidden' : '';
  };
  if (himg.complete) place(); else himg.addEventListener('load', place);
  addEventListener('resize', place);
  const ddN = $('#ddN');
  if (ddN) { const n = new Date().getFullYear() - 1910; ddN.textContent = n; }
  /* 2030. 4. 7.(4월 첫 주일)까지 남은 주일 수: 한국 시간 자정 기준 날짜 차이, 오늘이 주일이면 오늘 포함 */
  const sun = $('#sun120');
  if (sun) {
    const kstDay = d => { const k = new Date(d.getTime() + 9 * 3600000); return Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()); };
    const today0 = kstDay(new Date()), target0 = Date.UTC(2030, 3, 7);
    const days = Math.round((target0 - today0) / 864e5);
    const dow = new Date(today0).getUTCDay();
    const toSun = (7 - dow) % 7;
    const n = days < toSun ? 0 : Math.floor((days - toSun) / 7) + 1;
    sun.textContent = n;
  }
  /* 광장 자리 찾기: 설명을 읽고 배치도에서 집을 누르는 놀이 (저장·전송 없음) */
  const findQ = $('#findQ');
  if (findQ) {
    const Q = [
      ['newroom', '1739년 영국 브리스톨에 세워진 감리교회 첫 예배당의 이름을 딴 집. 식당이자 속회가 모이는 곳은 어디일까요?', '뉴룸입니다. 2층은 칸막이로 나눠 소그룹이 모입니다.'],
      ['kings', '웨슬리가 광부의 자녀들을 위해 세운 학교 이름을 딴 집. 아동부가 모이는 곳은?', '킹스우드 스쿨입니다.'],
      ['pit', '웨슬리가 무너진 광산 구덩이에서 야외 설교를 하던 곳을 본떠, 계단식 동심원으로 만든 마당은?', '그웬앱 핏 광장입니다. 2020년 110주년 예배도 여기서 드렸습니다.'],
      ['christ', '웨슬리가 공부하고 목사 안수를 받은 옥스퍼드 대학의 이름을 딴, 청소년의 집은?', '크라이스트 처치 홀입니다.'],
      ['main', '1999년 9월 19일에 입당한 붉은 벽돌 예배당. 2000년 ‘충남의 건축 100선’에 든 건물은?', '본관 예배당입니다. 같은 언덕에 네 번째로 지은 예배당입니다.'],
      ['epworth', '웨슬리의 고향 이름이자 감리교 청년회의 이름을 딴, 청년의 집은?', '엡웟 홀입니다. 서로 바라보며 앉도록 꾸몄습니다.']
    ];
    let qi = 0, got = 0, done = false;
    const R = $('#findR'), N = $('#findN'), nx = $('#findNext');
    const groups = $$('.plan-map [data-k]');
    groups.forEach(g => { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.classList.add('pick'); });
    const show = () => {
      if (qi >= Q.length) { findQ.textContent = `여섯 곳 가운데 ${got}곳을 한 번에 찾았습니다.`; R.textContent = '광장을 가운데 두고 둘러앉은 집들의 이름은 모두 존 웨슬리의 생애에서 왔습니다.'; nx.textContent = '처음부터'; nx.hidden = false; N.textContent = ''; return; }
      findQ.textContent = Q[qi][1]; R.textContent = ''; R.className = 'find-r'; nx.hidden = true; done = false; N.textContent = `${qi + 1} / ${Q.length}`;
      groups.forEach(g => g.classList.remove('hit', 'miss'));
    };
    const pick = g => {
      if (done || qi >= Q.length) return;
      const ok = g.dataset.k === Q[qi][0];
      if (ok) { done = true; got += R.dataset.tried ? 0 : 1; R.dataset.tried = ''; groups.filter(x => x.dataset.k === Q[qi][0]).forEach(x => x.classList.add('hit')); R.textContent = '맞습니다. ' + Q[qi][2]; R.className = 'find-r ok'; nx.textContent = qi < Q.length - 1 ? '다음 집' : '결과 보기'; nx.hidden = false; }
      else { R.dataset.tried = '1'; g.classList.add('miss'); R.textContent = '그 집이 아니에요. 다시 찾아보세요.'; R.className = 'find-r'; }
    };
    groups.forEach(g => { g.addEventListener('click', () => pick(g)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } }); });
    nx.addEventListener('click', () => { if (qi >= Q.length) { qi = 0; got = 0; } else qi++; R.dataset.tried = ''; show(); });
    show();
  }
  /* 3분말씀 고르기 */
  $$('.vq-pick').forEach(b => b.addEventListener('click', () => {
    const box = $('.vq-main .yt'); if (!box) return;
    $$('.vq-pick').forEach(x => x.classList.toggle('on', x === b));
    box.classList.remove('on'); box.dataset.yt = b.dataset.yt;
    box.innerHTML = `<img src="${b.dataset.img}" width="1280" height="720" alt="${b.dataset.t} 영상 화면">`;
    $('#vqT').textContent = b.dataset.t; $('#vqM').textContent = b.dataset.m;
  }));
})();
