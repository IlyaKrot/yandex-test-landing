const mq = window.matchMedia('(min-width: 768px)');

function handleLayout(e) {
    const headline = document.querySelector('.debut__headline');
    const description = document.querySelector('.debut__description');

    if (e.matches) {
        headline.innerHTML += ' посетите лекцию на тему: <span>«Плодотворная дебютная идея»</span>';
        description.style.display = 'none';
    } else {
        headline.textContent = 'Чтобы поддержать Международный васюкинский турнир';
        description.style.display = '';
    }
}

mq.addEventListener('change', handleLayout);
handleLayout(mq);