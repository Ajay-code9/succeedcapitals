/**
 * SPIKE BROKERAGE - MARKETS OVERVIEW SCRIPT
 * Live global session clocks, macro correlation terminal, search, and price updates
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. LIVE GLOBAL TRADING SESSION CLOCKS
  function updateSessionClocks() {
    const now = new Date();

    const sessions = [
      { id: 'london', tz: 'Europe/London', openHour: 8, closeHour: 16 },
      { id: 'newyork', tz: 'America/New_York', openHour: 9.5, closeHour: 16 },
      { id: 'tokyo', tz: 'Asia/Tokyo', openHour: 9, closeHour: 15 },
      { id: 'sydney', tz: 'Australia/Sydney', openHour: 10, closeHour: 16 }
    ];

    sessions.forEach(sess => {
      const timeElem = document.getElementById(`clockTime-${sess.id}`);
      const pillElem = document.getElementById(`clockPill-${sess.id}`);
      if (!timeElem) return;

      try {
        const timeStr = now.toLocaleTimeString('en-US', {
          timeZone: sess.tz,
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        timeElem.textContent = timeStr;

        // Calculate hours in target timezone
        const hourParts = timeStr.split(':');
        const currHour = parseInt(hourParts[0], 10) + (parseInt(hourParts[1], 10) / 60);

        // Check if market open
        const dayOfWeek = new Date(now.toLocaleString('en-US', { timeZone: sess.tz })).getDay();
        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);

        if (pillElem) {
          if (!isWeekend && currHour >= sess.openHour && currHour <= sess.closeHour) {
            pillElem.className = 'clock-status-pill open';
            pillElem.textContent = 'Session Open';
          } else {
            pillElem.className = 'clock-status-pill closed';
            pillElem.textContent = 'Closed';
          }
        }
      } catch (e) {
        console.error('Timezone error', e);
      }
    });
  }

  setInterval(updateSessionClocks, 1000);
  updateSessionClocks();

  // 2. MACRO CORRELATION TERMINAL TABS
  const macroTabs = document.querySelectorAll('.macro-tab-btn');
  const macroPanels = document.querySelectorAll('.macro-tab-panel');

  macroTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.macroTarget;

      macroTabs.forEach(t => t.classList.remove('active'));
      macroPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // 3. INSTRUMENTS SPECS TABLE (Overview Section)
  const instruments = [
    { symbol: 'EUR/USD', market: 'Forex', category: 'forex', flag: '🇪🇺', contract: '100,000 EUR', minLot: '0.01 Micro', hours: '24 Hours / 5 Days', leverage: '1:500' },
    { symbol: 'GBP/USD', market: 'Forex', category: 'forex', flag: '🇬🇧', contract: '100,000 GBP', minLot: '0.01 Micro', hours: '24 Hours / 5 Days', leverage: '1:500' },
    { symbol: 'XAU/USD', market: 'Metals', category: 'metals', flag: '🪙', contract: '100 Troy Oz', minLot: '0.01 Lots', hours: '23 Hours / 5 Days', leverage: '1:200' },
    { symbol: 'US30', market: 'Indices', category: 'indices', flag: '🇺🇸', contract: '1 Index Unit', minLot: '0.10 Contracts', hours: '24 Hours / 5 Days', leverage: '1:200' },
    { symbol: 'UKOIL', market: 'Commodities', category: 'commodities', flag: '🛢️', contract: '1,000 Barrels', minLot: '0.01 Lots', hours: '23 Hours / 5 Days', leverage: '1:100' },
    { symbol: 'NVDA', market: 'Shares', category: 'shares', flag: '🟢', contract: '1 Share CFD', minLot: '1.0 Share', hours: 'US Market (NY)', leverage: '1:20' },
    { symbol: 'BTC/USD', market: 'Cryptocurrencies', category: 'crypto', flag: '₿', contract: '1 Bitcoin', minLot: '0.01 Coins', hours: '24/7/365 Non-Stop', leverage: '1:50' }
  ];

  const tableBody = document.getElementById('specsTableBody');
  const searchInput = document.getElementById('specsSearchInput');
  const filterPills = document.querySelectorAll('.spec-pill-btn');

  let activeCategory = 'all';
  let searchQuery = '';

  function renderTable() {
    if (!tableBody) return;

    const filtered = instruments.filter(item => {
      const matchCat = (activeCategory === 'all' || item.category === activeCategory);
      const matchSearch = item.symbol.toLowerCase().includes(searchQuery) || item.market.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 32px; color: #94A3B8;">No instruments matching your search.</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(item => `
      <tr data-symbol="${item.symbol}">
        <td>
          <div class="spec-symbol-col">
            ${typeof SymbolIcons !== 'undefined' ? SymbolIcons.get(item.symbol) : `<span class="spec-flag-icon">${item.flag}</span>`}
            <strong style="color: #FFFFFF;">${item.symbol}</strong>
          </div>
        </td>
        <td>${item.market}</td>
        <td>${item.contract}</td>
        <td>${item.minLot}</td>
        <td>${item.hours}</td>
        <td style="font-weight: 600; color: var(--gold-primary);">${item.leverage}</td>
        <td>
          <button class="btn btn-gold btn-sm" onclick="document.getElementById('accountModal').classList.add('active');">
            Trade &rarr;
          </button>
        </td>
      </tr>
    `).join('');
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.category;
      renderTable();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderTable();
    });
  }

  renderTable();
});

