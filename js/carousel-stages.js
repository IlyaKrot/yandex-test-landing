(function () {
  const carousel = document.querySelector('.stage__carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.stage__track');
  const slides = carousel.querySelectorAll('.stage__slide');
  const prevBtn = carousel.querySelector('.stage__arrow--prev');
  const nextBtn = carousel.querySelector('.stage__arrow--next');
  const dots = carousel.querySelectorAll('.stage__dot');
  const total = slides.length;
  if (!total) return;

  const desktopMQ = window.matchMedia('(min-width: 1366px)');
  let current = 0;

  function update() {
    if (desktopMQ.matches) {
      track.style.transform = '';
    } else {
      track.style.transform = 'translateX(-' + current * 100 + '%)';
    }
    dots.forEach(function (d, i) {
      d.classList.toggle('is-active', i === current);
    });
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;
  }

  function go(i) {
    current = Math.max(0, Math.min(total - 1, i));
    update();
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { go(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { go(current + 1); });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { go(i); });
  });

  let startX = 0;
  let deltaX = 0;
  let dragging = false;

  track.addEventListener('touchstart', function (e) {
    if (desktopMQ.matches) return;
    startX = e.touches[0].clientX;
    deltaX = 0;
    dragging = true;
  }, { passive: true });

  track.addEventListener('touchmove', function (e) {
    if (!dragging) return;
    deltaX = e.touches[0].clientX - startX;
  }, { passive: true });

  track.addEventListener('touchend', function () {
    if (!dragging) return;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) go(current + 1);
      else go(current - 1);
    }
    dragging = false;
    deltaX = 0;
  });

  if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', update);
  else if (desktopMQ.addListener) desktopMQ.addListener(update);

  update();
})();
