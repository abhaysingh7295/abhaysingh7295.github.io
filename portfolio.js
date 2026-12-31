(() => {
  const filters = document.querySelector('.filters');
  if (!filters) return;
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card[data-category]')];
  const status = document.querySelector('#result-count');
  if (!cards.length || !status) return;
  const select = (category) => {
    let count = 0;
    for (const card of cards) {
      const visible = category === 'all' || card.dataset.category.split(/\s+/).includes(category);
      card.hidden = !visible;
      if (visible) count++;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    status.textContent = count + (count === 1 ? ' project' : ' projects');
  };
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  const revealHash = () => {
    const id = location.hash.slice(1);
    const card = cards.find(entry => entry.id === id);
    if (card?.hidden) { select('all'); card.scrollIntoView({block:'start'}); }
  };
  window.addEventListener('hashchange', revealHash);
  filters.hidden = false;
  select('all');
})();
