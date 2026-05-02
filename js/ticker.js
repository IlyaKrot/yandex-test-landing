(function () {
  const PHRASES = [
    'Дело помощи утопающим — дело рук самих утопающих!',
    'Шахматы двигают вперёд не только культуру, но и экономику!',
    'Лёд тронулся, господа присяжные заседатели!'
  ];

  const REPEAT = 2;

  function renderTicker(mount) {
    const track = document.createElement('div');
    track.className = 'ticker__track';

    for (let i = 0; i < REPEAT; i++) {
      PHRASES.forEach((phrase) => {
        const item = document.createElement('span');
        item.className = 'ticker__item';
        item.textContent = phrase;
        track.appendChild(item);

        const dot = document.createElement('span');
        dot.className = 'ticker__dot';
        track.appendChild(dot);
      });
    }

    mount.innerHTML = '';
    mount.appendChild(track);
  }

  document.querySelectorAll('[data-ticker]').forEach(renderTicker);
})();
