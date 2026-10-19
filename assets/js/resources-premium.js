(() => {
  const form = document.querySelector('#learning-calculator');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const balance = Number(document.querySelector('#learning-balance').value);
    const percent = Number(document.querySelector('#learning-percent').value);
    const amount = balance * percent / 100;
    document.querySelector('#learning-result').value = Number.isFinite(amount) ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount) : 'Enter a smaller amount';
  });
  const search = document.querySelector('#resource-search');
  const items = [...document.querySelectorAll('#resource-glossary details')];
  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    items.forEach(item => { item.hidden = !item.textContent.toLocaleLowerCase().includes(query); if (!item.hidden) visible++; });
    document.querySelector('#resource-count').textContent = visible ? `${visible} ${visible === 1 ? 'term' : 'terms'} available` : 'No matching terms. Try another word.';
  };
  search?.addEventListener('input', update);
  if (search) update();
})();