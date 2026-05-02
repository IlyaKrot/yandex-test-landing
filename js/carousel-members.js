(function () {
  const root = document.querySelector('.team__section');
  if (!root) return;

  const track = root.querySelector('.team__track');
  const cards = Array.from(root.querySelectorAll('.team__card'));
  const prevBtn = root.querySelector('.team__arrow--prev');
  const nextBtn = root.querySelector('.team__arrow--next');
  const counterEl = root.querySelector('.team__counter-current');
  const total = cards.length;

  if (!track || !cards.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mqDesktop = window.matchMedia('(min-width: 1366px)');
  const mqTablet = window.matchMedia('(min-width: 768px)');

  let index = 0;
  let timer = null;

  function visibleCount() {
    if (mqDesktop.matches) return 3;
    if (mqTablet.matches) return 2;
    return 1;
  }

  function clampIndex(i) {
    const vc = visibleCount();
    const maxStart = total - vc;
    if (i > maxStart) return 0;
    if (i < 0) return Math.floor(maxStart / vc) * vc;
    return i;
  }

  function update() {
    const vc = visibleCount();
    const cardW = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0');
    track.style.transform = `translateX(-${(cardW + gap) * index}px)`;
    if (counterEl) counterEl.textContent = String(index + vc);
  }

  function go(delta) {
    const vc = visibleCount();
    const next = index + delta * vc;
    index = clampIndex(next);
    update();
  }

  function startAuto() {
    if (reduced) return;
    stopAuto();
    timer = setInterval(() => go(1), 4000);
  }

  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { go(-1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { go(1); startAuto(); });

  root.addEventListener('mouseenter', stopAuto);
  root.addEventListener('mouseleave', startAuto);
  root.addEventListener('focusin', stopAuto);
  root.addEventListener('focusout', startAuto);

  let touchX = null;
  track.addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
    stopAuto();
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX = null;
    startAuto();
  });

  function onBreakpointChange() {
    index = clampIndex(index);
    update();
  }
  mqDesktop.addEventListener('change', onBreakpointChange);
  mqTablet.addEventListener('change', onBreakpointChange);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(update, 120);
  });

  update();
  startAuto();
})();
