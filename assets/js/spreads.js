/**
 * SPIKE BROKERAGE - LIVE SPREADS & CONTRACT SPECS SCRIPT
 * Real-time terminal with category filtering, search, micro-ticks, and interactive trading calculator
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. INSTRUMENTS DATA REPOSITORY (INSTITUTIONAL CONTRACT SPECIFICATIONS)
  const instruments = [
    // Forex
    { symbol: 'EUR/USD', name: 'Euro / US Dollar', category: 'forex', flag: '🇪🇺', assetClass: 'Major Forex', contractSize: '100,000 EUR', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },
    { symbol: 'GBP/USD', name: 'British Pound / US Dollar', category: 'forex', flag: '🇬🇧', assetClass: 'Major Forex', contractSize: '100,000 GBP', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },
    { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', category: 'forex', flag: '🇯🇵', assetClass: 'Major Forex', contractSize: '100,000 USD', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },
    { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', category: 'forex', flag: '🇦🇺', assetClass: 'Major Forex', contractSize: '100,000 AUD', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },
    { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', category: 'forex', flag: '🇨🇦', assetClass: 'Major Forex', contractSize: '100,000 USD', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },
    { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', category: 'forex', flag: '🇨🇭', assetClass: 'Major Forex', contractSize: '100,000 USD', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },
    { symbol: 'EUR/GBP', name: 'Euro / British Pound', category: 'forex', flag: '🇪🇺', assetClass: 'Minor Cross', contractSize: '100,000 EUR', minTrade: '0.01 Lots', hours: '24/5 Non-Stop', leverage: '1:400' },

    // Metals
    { symbol: 'XAU/USD', name: 'Spot Gold / USD', category: 'metals', flag: '🪙', assetClass: 'Precious Metal', contractSize: '100 Troy Oz', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:200' },
    { symbol: 'XAG/USD', name: 'Spot Silver / USD', category: 'metals', flag: '🥈', assetClass: 'Precious Metal', contractSize: '5,000 Troy Oz', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:100' },
    { symbol: 'XPT/USD', name: 'Platinum / USD', category: 'metals', flag: '⚪', assetClass: 'Precious Metal', contractSize: '50 Troy Oz', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:50' },
    { symbol: 'XPD/USD', name: 'Palladium / USD', category: 'metals', flag: '🔘', assetClass: 'Precious Metal', contractSize: '50 Troy Oz', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:50' },

    // Indices
    { symbol: 'US30', name: 'Wall Street 30 (Dow)', category: 'indices', flag: '🇺🇸', assetClass: 'US Equity Index', contractSize: '$1 per Index Pt', minTrade: '0.10 Contracts', hours: '24 hrs / 5 days', leverage: '1:200' },
    { symbol: 'NAS100', name: 'US Tech 100 (Nasdaq)', category: 'indices', flag: '🇺🇸', assetClass: 'US Tech Index', contractSize: '$1 per Index Pt', minTrade: '0.10 Contracts', hours: '24 hrs / 5 days', leverage: '1:200' },
    { symbol: 'SPX500', name: 'US 500 (S&P 500)', category: 'indices', flag: '🇺🇸', assetClass: 'US Large Cap', contractSize: '$1 per Index Pt', minTrade: '0.10 Contracts', hours: '24 hrs / 5 days', leverage: '1:200' },
    { symbol: 'GER40', name: 'Germany 40 (DAX)', category: 'indices', flag: '🇩🇪', assetClass: 'EU Equity Index', contractSize: '€1 per Index Pt', minTrade: '0.10 Contracts', hours: 'Mon-Fri (Eurex)', leverage: '1:200' },
    { symbol: 'UK100', name: 'UK 100 (FTSE)', category: 'indices', flag: '🇬🇧', assetClass: 'UK Blue Chip', contractSize: '£1 per Index Pt', minTrade: '0.10 Contracts', hours: 'Mon-Fri (LSE)', leverage: '1:200' },

    // Commodities
    { symbol: 'UKOIL', name: 'Brent Crude Oil', category: 'commodities', flag: '🛢️', assetClass: 'Spot Energy', contractSize: '1,000 Barrels', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:100' },
    { symbol: 'USOIL', name: 'WTI Light Sweet Crude', category: 'commodities', flag: '🛢️', assetClass: 'Spot Energy', contractSize: '1,000 Barrels', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:100' },
    { symbol: 'NGAS', name: 'Natural Gas', category: 'commodities', flag: '🔥', assetClass: 'Spot Energy', contractSize: '10,000 MMBtu', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:50' },
    { symbol: 'COPPER', name: 'High Grade Copper', category: 'commodities', flag: '🧱', assetClass: 'Industrial Metal', contractSize: '25,000 lbs', minTrade: '0.01 Lots', hours: '23 hrs / 5 days', leverage: '1:50' },

    // Shares
    { symbol: 'NVDA', name: 'NVIDIA Corporation', category: 'shares', flag: '🟢', assetClass: 'NASDAQ (Tech)', contractSize: '1 Share CFD', minTrade: '1.0 Share', hours: 'US Market (NY)', leverage: '1:20' },
    { symbol: 'AAPL', name: 'Apple Inc.', category: 'shares', flag: '🍎', assetClass: 'NASDAQ (Tech)', contractSize: '1 Share CFD', minTrade: '1.0 Share', hours: 'US Market (NY)', leverage: '1:20' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', category: 'shares', flag: '💻', assetClass: 'NASDAQ (Tech)', contractSize: '1 Share CFD', minTrade: '1.0 Share', hours: 'US Market (NY)', leverage: '1:20' },
    { symbol: 'TSLA', name: 'Tesla Inc.', category: 'shares', flag: '⚡', assetClass: 'NASDAQ (Auto/Tech)', contractSize: '1 Share CFD', minTrade: '1.0 Share', hours: 'US Market (NY)', leverage: '1:20' },

    // Cryptocurrencies
    { symbol: 'BTC/USD', name: 'Bitcoin / US Dollar', category: 'crypto', flag: '₿', assetClass: 'Bitcoin Layer 1', contractSize: '1 Bitcoin', minTrade: '0.01 Coins', hours: '24/7/365 Non-Stop', leverage: '1:50' },
    { symbol: 'ETH/USD', name: 'Ethereum / US Dollar', category: 'crypto', flag: 'Ξ', assetClass: 'Ethereum Smart Contracts', contractSize: '1 Ether', minTrade: '0.01 Coins', hours: '24/7/365 Non-Stop', leverage: '1:50' },
    { symbol: 'SOL/USD', name: 'Solana / US Dollar', category: 'crypto', flag: '🟣', assetClass: 'Solana High-Speed L1', contractSize: '1 Solana', minTrade: '0.10 Coins', hours: '24/7/365 Non-Stop', leverage: '1:33' },
    { symbol: 'XRP/USD', name: 'Ripple / US Dollar', category: 'crypto', flag: '✕', assetClass: 'XRP Ledger L1', contractSize: '100 XRP', minTrade: '1.0 Lots', hours: '24/7/365 Non-Stop', leverage: '1:20' }
  ];

  // 2. LIVE SPECS TERMINAL
  const tableBody = document.getElementById('spreadsLiveTableBody');
  const searchInput = document.getElementById('spreadsSearchInput');
  const filterPills = document.querySelectorAll('.spread-cat-pill');

  let activeCategory = 'all';
  let searchQuery = '';

  function renderSpreadsTable() {
    if (!tableBody) return;

    const filtered = instruments.filter(item => {
      const matchCat = (activeCategory === 'all' || item.category === activeCategory);
      const matchSearch = item.symbol.toLowerCase().includes(searchQuery) ||
                          item.name.toLowerCase().includes(searchQuery) ||
                          item.category.toLowerCase().includes(searchQuery) ||
                          item.assetClass.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 36px; color: #94A3B8;">No instruments matching "${searchQuery}".</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(item => `
      <tr data-symbol="${item.symbol}">
        <td>
          <div style="display: flex; align-items: center; gap: 12px;">
            ${typeof SymbolIcons !== 'undefined' ? SymbolIcons.get(item.symbol) : `<span style="font-size: 1.2rem;">${item.flag}</span>`}
            <div>
              <strong style="color: #FFFFFF; font-size: 0.92rem; display: block;">${item.symbol}</strong>
              <span style="font-size: 0.74rem; color: #64748B;">${item.name}</span>
            </div>
          </div>
        </td>
        <td style="color: #94A3B8; font-size: 0.88rem;">${item.assetClass}</td>
        <td style="color: #CBD5E1; font-size: 0.88rem;">${item.contractSize}</td>
        <td style="color: #CBD5E1; font-size: 0.88rem;">${item.minTrade}</td>
        <td style="color: #94A3B8; font-size: 0.85rem;">${item.hours}</td>
        <td><span class="spec-spread-mono">${item.leverage}</span></td>
        <td>
          <button class="btn btn-gold btn-sm" onclick="document.getElementById('accountModal').classList.add('active');">
            Trade &rarr;
          </button>
        </td>
      </tr>
    `).join('');
  }

  // Filter pills
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.category;
      renderSpreadsTable();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderSpreadsTable();
    });
  }

  // Initial table render
  renderSpreadsTable();

  // 3. INTERACTIVE TRADING COST & PIP CALCULATOR
  const calcInstrumentSelect = document.getElementById('calcInstrument');
  const calcAccountType = document.getElementById('calcAccountType');
  const calcCurrency = document.getElementById('calcCurrency');
  const calcLotsInput = document.getElementById('calcLots');
  const calcLotsSlider = document.getElementById('calcLotsSlider');
  const calcLeverage = document.getElementById('calcLeverage');

  // Outputs
  const outPipValue = document.getElementById('calcOutPipValue');
  const outSpreadCost = document.getElementById('calcOutSpreadCost');
  const outCommission = document.getElementById('calcOutCommission');
  const outMargin = document.getElementById('calcOutMargin');
  const outNotional = document.getElementById('calcOutNotional');
  const outSavings = document.getElementById('calcOutSavings');

  function calculateTradingCosts() {
    if (!calcInstrumentSelect || !calcLotsInput) return;

    const selectedSymbol = calcInstrumentSelect.value;
    const inst = instruments.find(i => i.symbol === selectedSymbol) || instruments[0];
    const lots = parseFloat(calcLotsInput.value) || 1.0;
    const isRaw = calcAccountType ? calcAccountType.value === 'raw' : true;
    const lev = parseFloat(calcLeverage ? calcLeverage.value : 500) || 500;

    // Calculations
    const pipVal = inst.pipValue * lots;
    const activeSpread = isRaw ? inst.rawSpread : inst.stdSpread;
    const spreadCost = activeSpread * pipVal;
    const commission = isRaw ? (7.0 * lots) : 0.0;
    
    // Notional & Margin
    let notional = 0;
    if (inst.category === 'forex') {
      notional = lots * 100000 * inst.bid;
    } else if (inst.symbol === 'XAU/USD') {
      notional = lots * 100 * inst.bid;
    } else if (inst.symbol === 'US30') {
      notional = lots * 1 * inst.bid;
    } else if (inst.symbol === 'BTC/USD') {
      notional = lots * 1 * inst.bid;
    } else {
      notional = lots * 100 * inst.bid;
    }
    const marginReq = notional / lev;

    // Savings on Raw vs Standard:
    const stdCost = (inst.stdSpread * pipVal);
    const rawCost = (inst.rawSpread * pipVal) + (7.0 * lots);
    const savings = Math.max(0, stdCost - rawCost);

    // Update UI
    if (outPipValue) outPipValue.textContent = `$${pipVal.toFixed(2)}`;
    if (outSpreadCost) outSpreadCost.textContent = `$${spreadCost.toFixed(2)}`;
    if (outCommission) outCommission.textContent = `$${commission.toFixed(2)}`;
    if (outMargin) outMargin.textContent = `$${marginReq.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (outNotional) outNotional.textContent = `$${notional.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (outSavings) outSavings.textContent = isRaw ? `With SPIKE Raw ECN, you save approximately $${savings.toFixed(2)} in trading friction on this single order!` : `Switch to Raw ECN to reduce spread markup down to 0.0 pips!`;
  }

  // Slider & Number Input Sync
  if (calcLotsInput && calcLotsSlider) {
    calcLotsInput.addEventListener('input', (e) => {
      calcLotsSlider.value = e.target.value;
      calculateTradingCosts();
    });
    calcLotsSlider.addEventListener('input', (e) => {
      calcLotsInput.value = e.target.value;
      calculateTradingCosts();
    });
  }

  if (calcInstrumentSelect) calcInstrumentSelect.addEventListener('change', calculateTradingCosts);
  if (calcAccountType) calcAccountType.addEventListener('change', calculateTradingCosts);
  if (calcCurrency) calcCurrency.addEventListener('change', calculateTradingCosts);
  if (calcLeverage) calcLeverage.addEventListener('change', calculateTradingCosts);

  // Initial calculation
  calculateTradingCosts();
});
