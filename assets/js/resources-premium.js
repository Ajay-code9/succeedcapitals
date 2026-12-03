(() => {
  const form = document.querySelector('#learning-calculator');
  const balanceInput = document.querySelector('#learning-balance');
  const percentInput = document.querySelector('#learning-percent');
  const slInput = document.querySelector('#learning-sl');
  const pipSelect = document.querySelector('#learning-pip');
  const riskOut = document.querySelector('#learning-result');
  const lotsOut = document.querySelector('#learning-lots');

  const compute = (validate = false) => {
    if (!form) return;
    if (validate && !form.reportValidity()) return;
    const balance = Number(balanceInput?.value || 0);
    const percent = Number(percentInput?.value || 0);
    const stopLoss = Number(slInput?.value || 0);
    const pipValue = Number(pipSelect?.value || 10);

    if (!Number.isFinite(balance) || !Number.isFinite(percent) || balance <= 0 || percent <= 0) {
      if (riskOut) riskOut.value = '$0.00';
      if (lotsOut) lotsOut.value = '0.00 lots';
      return;
    }

    const riskAmount = balance * (percent / 100);
    if (riskOut) {
      riskOut.value = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(riskAmount);
    }

    if (lotsOut) {
      const lots = stopLoss > 0 && pipValue > 0 ? riskAmount / (stopLoss * pipValue) : 0;
      lotsOut.value = `${lots.toFixed(2)} lots`;
    }
  };

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    compute(true);
  });
  [balanceInput, percentInput, slInput, pipSelect].forEach((el) => {
    el?.addEventListener('input', () => compute(false));
    el?.addEventListener('change', () => compute(false));
  });
  compute(false);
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