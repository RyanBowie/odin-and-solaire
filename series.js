'use strict';
for (const article of document.querySelectorAll('article')) {
  const film = article.querySelector('video');
  const buttons = [...article.querySelectorAll('.picker button')];
  const cuts = article.querySelectorAll('.cut');
  function show(index) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      cuts[i].hidden = i !== index;
    });
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
  show(0);
  article.querySelector('.picker').style.display = 'flex';
  for (const link of article.querySelectorAll('[data-seconds]')) {
    link.addEventListener('click', event => {
      if(event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      film.currentTime = Number(link.dataset.seconds);
      film.scrollIntoView({block:'center'});
      film.focus({preventScroll:true});
      film.play().catch(() => { film.controls = true; });
    });
  }
  film.addEventListener('play', () => document.querySelectorAll('video').forEach(other => {
    if (other !== film) other.pause();
  }));
}
