/* Impact-X — Concept 02 · interactions partagées */
(function () {
  const chips = document.querySelectorAll('.chip[data-filter]');
  if (chips.length) {
    const cards = document.querySelectorAll('#postGrid [data-cat]');
    const featured = document.getElementById('featured');
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('on'));
      chip.classList.add('on');
      const f = chip.dataset.filter;
      cards.forEach(card => {
        card.style.display = (f === 'all' || card.dataset.cat === f) ? '' : 'none';
      });
      if (featured) featured.style.display = (f === 'all') ? '' : 'none';
    }));
  }

  const drawer = document.getElementById('drawer');
  if (drawer) {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') drawer.classList.remove('on');
    });
  }
})();
