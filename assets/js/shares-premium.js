(() => {
 const buttons = [...document.querySelectorAll('[data-sector-filter]')];
 const companies = [...document.querySelectorAll('.eq-company')];
 buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  let visible = 0;
  companies.forEach(company => { company.hidden = button.dataset.sectorFilter !== 'all' && company.dataset.sector !== button.dataset.sectorFilter; if (!company.hidden) visible++; });
  document.querySelector('#eq-filter-status').textContent = `${visible} company examples`;
 }));
})();