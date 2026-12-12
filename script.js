// Sets up one stacked-card viewer (used for both Jaegers and kaiju)
function setupStack(group) {
  const cards = group.querySelectorAll('.jaeger-stack .card');
  const tabs = group.querySelectorAll('.jaeger-tabs .tab');
  const prevBtn = group.querySelector('.arrow-prev');
  const nextBtn = group.querySelector('.arrow-next');

  let active = 0;

  function show(index) {
    if (index >= cards.length) index = 0;
    if (index < 0) index = cards.length - 1;

    active = index;

    cards.forEach((card, i) => {
      // How many places behind the active card this one sits (0 = front)
      const pos = (i - active + cards.length) % cards.length;
      card.style.setProperty('--pos', pos);
      card.classList.toggle('active', pos === 0);
    });

    tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === active);
    });
  }

  nextBtn.addEventListener('click', () => show(active + 1));
  prevBtn.addEventListener('click', () => show(active - 1));

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
  });

  // Clicking a dim card brings it forward instead of opening its page
  cards.forEach((card, i) => {
    card.addEventListener('click', (event) => {
      if (i !== active) {
        event.preventDefault();
        show(i);
      }
    });
  });

  show(0);
}

document.querySelectorAll('.stack-group').forEach(setupStack);