(() => {
  const buttons = [...document.querySelectorAll('.fx-filters button')];
  const pairs = [...document.querySelectorAll('.fx-pair')];
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    let shown = 0;
    pairs.forEach(pair => { pair.hidden = button.dataset.filter !== 'all' && pair.dataset.category !== button.dataset.filter; if (!pair.hidden) shown++; });
    document.querySelector('#fx-pair-status').textContent = `${shown} currency pair examples`;
  }));
})();