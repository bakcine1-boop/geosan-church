/* 거산교회 퀴즈: 페이지에 적힌 사실로 만든 다섯 문제 (작동, 저장·전송 없음) */
(() => {
  const Q = [
    { q: '1910년, 거산교회의 뿌리가 된 기도회는 어디에서 시작되었을까요?', a: ['마을 회관', '이신애의 집', '신평 장터'], c: 1, e: '서울에서 낙향한 이신애가 자기 집에서 기도회를 열었습니다.' },
    { q: '1933년 거산 산39번지에 지은 첫 교회는 어떤 집이었을까요?', a: ['초가 6칸', '기와 10칸', '붉은 벽돌 2층'], c: 0, e: '초가 여섯 칸이었습니다. 지금의 예배당은 네 번째 집입니다.' },
    { q: '1956년부터 1967년까지 거산교회가 마을마다 세운 기도처는 모두 몇 곳일까요?', a: ['세 곳', '다섯 곳', '열 곳'], c: 1, e: '중방(지금의 향린교회), 신흥, 초대, 금천, 신평 다섯 곳입니다.' },
    { q: '교회 건물들이 둘러싼 동심원 모양 광장의 이름은 무엇일까요?', a: ['킹스우드 광장', '엡웟 광장', '그웬앱 핏 광장'], c: 2, e: '웨슬리가 야외 설교를 하던 장소의 이름을 땄습니다.' },
    { q: '거산교회가 매주 화요일 올리는 짧은 말씀 영상의 이름은?', a: ['3분말씀', '1분묵상', '새벽편지'], c: 0, e: '‘3분말씀’입니다. 주일 설교를 한 주 동안 다시 붙들게 돕습니다.' }
  ];
  const box = document.getElementById('qzbox'), idx = document.getElementById('qzi');
  if (!box) return;
  let i = 0, score = 0;
  function render() {
    if (i >= Q.length) {
      idx.textContent = Q.length;
      box.innerHTML = `<p class="qz-q">${score} / ${Q.length} 문제를 맞혔습니다.</p><p class="qz-e">한 집의 기도회에서 시작한 이야기를 아이들과 함께 기억해 주세요.</p><button class="qz-next" type="button">처음부터 다시</button>`;
      box.querySelector('.qz-next').onclick = () => { i = 0; score = 0; render(); };
      return;
    }
    const it = Q[i]; idx.textContent = i + 1;
    box.innerHTML = `<p class="qz-q">${it.q}</p><div class="qz-opts">${it.a.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div><p class="qz-e" hidden></p>`;
    box.querySelectorAll('.qz-opts button').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = k === it.c; if (ok) score++;
      box.querySelectorAll('.qz-opts button').forEach(x => { x.disabled = true; if (+x.dataset.k === it.c) x.classList.add('ok'); });
      if (!ok) b.classList.add('no');
      const e = box.querySelector('.qz-e'); e.hidden = false; e.textContent = (ok ? '맞습니다. ' : '아쉬워요. ') + it.e;
      const n = document.createElement('button'); n.type = 'button'; n.className = 'qz-next'; n.textContent = i < Q.length - 1 ? '다음 문제' : '결과 보기';
      n.onclick = () => { i++; render(); }; box.appendChild(n);
    });
  }
  render();
})();
