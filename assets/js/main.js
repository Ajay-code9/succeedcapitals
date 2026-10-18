/**
 * SPIKE BROKERAGE - MAIN SCRIPTS
 * Global interactive handlers, real-time ticker animation, modal dialogs, and navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNav();
  initModals();
  initLiveTicker();
  initSmoothScroll();
});

/* Sticky Header & Dynamic Height Synchronizer */
function initStickyHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  function syncHeaderHeight() {
    const h = header.offsetHeight;
    if (h > 0) {
      document.documentElement.style.setProperty('--header-total-height', h + 'px');
    }
  }

  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(syncHeaderHeight, 150));

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* Mobile Navigation Toggle with Backdrop & Smooth Accordion */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (!toggleBtn || !navMenu) return;

  // Ensure high-end blurred backdrop overlay
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    toggleBtn.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openMenu() {
    // Re-verify exact header height right before opening
    const header = document.querySelector('.header');
    if (header) {
      document.documentElement.style.setProperty('--header-total-height', header.offsetHeight + 'px');
    }
    navMenu.classList.add('open');
    toggleBtn.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  // Handle dropdown accordions on mobile with smooth toggle
  const navItems = navMenu.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    const link = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown-menu');
    if (dropdown && link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 860) {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = item.classList.contains('open');
          // Close other open accordions for clean single-view accordion
          navItems.forEach(otherItem => {
            if (otherItem !== item) otherItem.classList.remove('open');
          });
          item.classList.toggle('open', !isOpen);
        }
      });
    } else if (link) {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 860) {
          closeMenu();
        }
      });
    }
  });

  // Dropdown item links navigate smoothly
  navMenu.querySelectorAll('.dropdown-link').forEach(dLink => {
    dLink.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        dLink.classList.add('tap-active');
        // Allow a quick micro-tick so the user sees their selection before navigation
        setTimeout(() => {
          closeMenu();
        }, 80);
      }
    });
  });

  // Inject mobile CTA at the bottom if not present
  if (!navMenu.querySelector('.nav-menu-mobile-actions')) {
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'nav-menu-mobile-actions';
    actionsDiv.innerHTML = `
      <a href="#" class="btn btn-gold btn-block" data-open-modal="account">Open Live Account</a>
      <div class="mobile-menu-meta">
        <span>Raw Spreads from 0.0 Pips</span>
        <span>&bull;</span>
        <span>24/7 Support</span>
      </div>
    `;
    navMenu.appendChild(actionsDiv);
  }

  // Close when clicking outside menu
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 860 && navMenu.classList.contains('open')) {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        closeMenu();
      }
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Close on window resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* Modal Controllers (Search, Login, Open Account) */
function initModals() {
  // Modal targets
  const loginModal = document.getElementById('loginModal');
  const accountModal = document.getElementById('accountModal');
  const searchModal = document.getElementById('searchModal');

  function closeMobileNavIfOpen() {
    const navMenu = document.querySelector('.nav-menu');
    const toggleBtn = document.querySelector('.mobile-toggle');
    if (navMenu && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      if (toggleBtn) toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Trigger buttons
  document.querySelectorAll('[data-open-modal="login"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNavIfOpen();
      openModal(loginModal);
    });
  });

  document.querySelectorAll('[data-open-modal="account"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNavIfOpen();
      openModal(accountModal);
    });
  });

  document.querySelectorAll('[data-open-modal="search"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(searchModal);
    });
  });

  // Close handlers
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.modal-close-btn')) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.active').forEach(closeModal);
    }
  });
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* Live Market Ticker with Real Dynamic Graphs, Area Gradients & Multi-Page Engine */
function initLiveTicker() {
  const tickerGrid = document.querySelector('.ticker-grid');
  if (!tickerGrid) return;

  const catBtns = document.querySelectorAll('.ticker-cat-btn');

  const chartPresets = {
    bull1: {
      trend: "M 0 32 C 16 34, 26 22, 42 24 C 56 26, 68 14, 82 15 C 90 16, 95 8, 98 7",
      area: "M 0 32 C 16 34, 26 22, 42 24 C 56 26, 68 14, 82 15 C 90 16, 95 8, 98 7 L 98 42 L 0 42 Z",
      lastX: 98, lastY: 7, refY: 26
    },
    bull2: {
      trend: "M 0 28 C 18 29, 30 20, 48 22 C 62 24, 76 16, 86 12 C 92 10, 96 9, 98 8",
      area: "M 0 28 C 18 29, 30 20, 48 22 C 62 24, 76 16, 86 12 C 92 10, 96 9, 98 8 L 98 42 L 0 42 Z",
      lastX: 98, lastY: 8, refY: 24
    },
    bull3: {
      trend: "M 0 24 C 14 22, 24 35, 40 33 C 56 31, 70 18, 82 14 C 90 11, 95 9, 98 8",
      area: "M 0 24 C 14 22, 24 35, 40 33 C 56 31, 70 18, 82 14 C 90 11, 95 9, 98 8 L 98 42 L 0 42 Z",
      lastX: 98, lastY: 8, refY: 22
    },
    bear1: {
      trend: "M 0 12 C 16 10, 26 22, 42 20 C 58 18, 70 30, 82 28 C 90 27, 95 34, 98 35",
      area: "M 0 12 C 16 10, 26 22, 42 20 C 58 18, 70 30, 82 28 C 90 27, 95 34, 98 35 L 98 42 L 0 42 Z",
      lastX: 98, lastY: 35, refY: 18
    },
    bear2: {
      trend: "M 0 10 C 18 11, 30 24, 46 22 C 62 20, 74 32, 85 34 C 92 35, 96 36, 98 37",
      area: "M 0 10 C 18 11, 30 24, 46 22 C 62 20, 74 32, 85 34 C 92 35, 96 36, 98 37 L 98 42 L 0 42 Z",
      lastX: 98, lastY: 37, refY: 16
    }
  };

  function buildChartSvg(isBullish, chartPresetKey, uniqueId) {
    const preset = chartPresets[chartPresetKey] || (isBullish ? chartPresets.bull1 : chartPresets.bear1);
    const color = isBullish ? '#059669' : '#DC2626';
    const gradId = `grad_${uniqueId}_${Math.random().toString(36).substring(2, 7)}`;

    return `
      <div class="ticker-chart-wrap">
        <svg class="ticker-chart-svg" viewBox="0 0 100 42" preserveAspectRatio="none">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="${color}" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <line x1="0" y1="${preset.refY}" x2="100" y2="${preset.refY}" class="chart-ref-line" />
          <path class="chart-area-path" fill="url(#${gradId})" d="${preset.area}" />
          <path class="chart-trend-path" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="${preset.trend}" />
          <circle class="chart-live-pulse" cx="${preset.lastX}" cy="${preset.lastY}" r="4.5" fill="${color}" />
          <circle class="chart-live-dot" cx="${preset.lastX}" cy="${preset.lastY}" r="2.5" fill="${color}" />
        </svg>
      </div>
    `;
  }

  const marketCategories = {
    popular: [
      { id: 'eurusd', symbol: 'EUR/USD', basePrice: 1.0794, decimals: 4, changeVal: 0.0017, changePct: 0.16, isBullish: true, spread: '0.0 pips', link: 'forex.html', preset: 'bull1' },
      { id: 'gbpusd', symbol: 'GBP/USD', basePrice: 1.2540, decimals: 4, changeVal: -0.0025, changePct: -0.20, isBullish: false, spread: '0.2 pips', link: 'forex.html', preset: 'bear1' },
      { id: 'xauusd', symbol: 'XAU/USD', basePrice: 2366.58, decimals: 2, changeVal: 12.15, changePct: 0.52, isBullish: true, spread: '0.12 pts', link: 'metals.html', preset: 'bull2' },
      { id: 'us30', symbol: 'US30', basePrice: 38453.5, decimals: 1, changeVal: 101.4, changePct: 0.26, isBullish: true, spread: '1.0 pt', link: 'indices.html', preset: 'bull3' },
      { id: 'btcusd', symbol: 'BTC/USD', basePrice: 67421.5, decimals: 1, changeVal: 1121.3, changePct: 1.69, isBullish: true, spread: '$12.0', link: 'crypto.html', preset: 'bull1' }
    ],
    forex: [
      { id: 'eurusd', symbol: 'EUR/USD', basePrice: 1.0794, decimals: 4, changeVal: 0.0017, changePct: 0.16, isBullish: true, spread: '0.0 pips', link: 'forex.html', preset: 'bull1' },
      { id: 'gbpusd', symbol: 'GBP/USD', basePrice: 1.2540, decimals: 4, changeVal: -0.0025, changePct: -0.20, isBullish: false, spread: '0.2 pips', link: 'forex.html', preset: 'bear1' },
      { id: 'usdjpy', symbol: 'USD/JPY', basePrice: 154.280, decimals: 3, changeVal: 0.540, changePct: 0.35, isBullish: true, spread: '0.1 pips', link: 'forex.html', preset: 'bull2' },
      { id: 'audusd', symbol: 'AUD/USD', basePrice: 0.6582, decimals: 4, changeVal: -0.0009, changePct: -0.14, isBullish: false, spread: '0.2 pips', link: 'forex.html', preset: 'bear2' },
      { id: 'usdcad', symbol: 'USD/CAD', basePrice: 1.3685, decimals: 4, changeVal: 0.0015, changePct: 0.11, isBullish: true, spread: '0.3 pips', link: 'forex.html', preset: 'bull3' }
    ],
    metals: [
      { id: 'xauusd', symbol: 'XAU/USD', basePrice: 2366.58, decimals: 2, changeVal: 12.15, changePct: 0.52, isBullish: true, spread: '0.12 pts', link: 'metals.html', preset: 'bull2' },
      { id: 'xagusd', symbol: 'XAG/USD', basePrice: 28.452, decimals: 3, changeVal: 0.332, changePct: 1.18, isBullish: true, spread: '0.015', link: 'metals.html', preset: 'bull1' },
      { id: 'xptusd', symbol: 'XPT/USD', basePrice: 982.40, decimals: 2, changeVal: -4.15, changePct: -0.42, isBullish: false, spread: '1.2 pts', link: 'metals.html', preset: 'bear1' },
      { id: 'xpdusd', symbol: 'XPD/USD', basePrice: 1024.10, decimals: 2, changeVal: 8.60, changePct: 0.85, isBullish: true, spread: '2.0 pts', link: 'metals.html', preset: 'bull3' },
      { id: 'copper', symbol: 'COPPER', basePrice: 4.4820, decimals: 4, changeVal: 0.0285, changePct: 0.64, isBullish: true, spread: '0.002', link: 'metals.html', preset: 'bull1' }
    ],
    commodities: [
      { id: 'usoil', symbol: 'USOIL', basePrice: 82.45, decimals: 2, changeVal: -0.65, changePct: -0.78, isBullish: false, spread: '0.03 pts', link: 'commodities.html', preset: 'bear1' },
      { id: 'ukoil', symbol: 'UKOIL', basePrice: 86.92, decimals: 2, changeVal: -0.57, changePct: -0.65, isBullish: false, spread: '0.03 pts', link: 'commodities.html', preset: 'bear2' },
      { id: 'ngas', symbol: 'NGAS', basePrice: 2.145, decimals: 3, changeVal: 0.051, changePct: 2.45, isBullish: true, spread: '0.008', link: 'commodities.html', preset: 'bull1' },
      { id: 'coffee', symbol: 'COFFEE', basePrice: 224.80, decimals: 2, changeVal: 2.95, changePct: 1.34, isBullish: true, spread: '0.15', link: 'commodities.html', preset: 'bull2' },
      { id: 'wheat', symbol: 'WHEAT', basePrice: 584.25, decimals: 2, changeVal: -2.25, changePct: -0.38, isBullish: false, spread: '0.25', link: 'commodities.html', preset: 'bear1' }
    ],
    shares: [
      { id: 'nvda', symbol: 'NVDA', basePrice: 128.40, decimals: 2, changeVal: 3.55, changePct: 2.85, isBullish: true, spread: '$0.02', link: 'shares.html', preset: 'bull1' },
      { id: 'aapl', symbol: 'AAPL', basePrice: 189.65, decimals: 2, changeVal: 1.35, changePct: 0.72, isBullish: true, spread: '$0.01', link: 'shares.html', preset: 'bull2' },
      { id: 'tsla', symbol: 'TSLA', basePrice: 178.20, decimals: 2, changeVal: -2.62, changePct: -1.45, isBullish: false, spread: '$0.03', link: 'shares.html', preset: 'bear1' },
      { id: 'msft', symbol: 'MSFT', basePrice: 448.50, decimals: 2, changeVal: 4.18, changePct: 0.94, isBullish: true, spread: '$0.02', link: 'shares.html', preset: 'bull3' },
      { id: 'amzn', symbol: 'AMZN', basePrice: 184.30, decimals: 2, changeVal: 2.04, changePct: 1.12, isBullish: true, spread: '$0.02', link: 'shares.html', preset: 'bull2' }
    ],
    cryptocurrencies: [
      { id: 'btcusd', symbol: 'BTC/USD', basePrice: 67421.5, decimals: 1, changeVal: 1121.3, changePct: 1.69, isBullish: true, spread: '$12.0', link: 'crypto.html', preset: 'bull1' },
      { id: 'ethusd', symbol: 'ETH/USD', basePrice: 3542.80, decimals: 2, changeVal: 74.20, changePct: 2.14, isBullish: true, spread: '$0.85', link: 'crypto.html', preset: 'bull2' },
      { id: 'solusd', symbol: 'SOL/USD', basePrice: 154.20, decimals: 2, changeVal: 7.15, changePct: 4.85, isBullish: true, spread: '$0.08', link: 'crypto.html', preset: 'bull1' },
      { id: 'bnbusd', symbol: 'BNB/USD', basePrice: 594.10, decimals: 2, changeVal: 2.85, changePct: 0.48, isBullish: true, spread: '$0.20', link: 'crypto.html', preset: 'bull3' },
      { id: 'xrpusd', symbol: 'XRP/USD', basePrice: 0.5284, decimals: 4, changeVal: -0.0045, changePct: -0.85, isBullish: false, spread: '0.0002', link: 'crypto.html', preset: 'bear1' }
    ]
  };

  let activeItems = [];

  function formatNumber(num, decimals) {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function renderCards(categoryKey) {
    const items = marketCategories[categoryKey] || marketCategories.popular;
    activeItems = items;

    tickerGrid.classList.add('is-switching');

    setTimeout(() => {
      tickerGrid.innerHTML = items.map(item => {
        const changeSign = item.changeVal >= 0 ? '+' : '';
        const pctSign = item.changePct >= 0 ? '+' : '';
        const changeClass = item.isBullish ? 'bullish' : 'bearish';
        const chartHtml = buildChartSvg(item.isBullish, item.preset, item.id);

        return `
          <a href="${item.link}" class="ticker-card" data-ticker-id="${item.id}" title="Trade ${item.symbol}">
            <div>
              <div class="ticker-symbol">
                <span>${item.symbol}</span>
                <span class="ticker-spread-tag">${item.spread}</span>
              </div>
              <div class="ticker-price">${formatNumber(item.basePrice, item.decimals)}</div>
              <div class="ticker-change ${changeClass}">
                ${changeSign}${item.changeVal.toFixed(item.decimals > 2 ? 4 : item.decimals)} (${pctSign}${item.changePct.toFixed(2)}%)
              </div>
            </div>
            ${chartHtml}
          </a>
        `;
      }).join('');

      tickerGrid.classList.remove('is-switching');
    }, 120);
  }

  if (catBtns.length) {
    // Multi-category tab support on Homepage
    renderCards('popular');

    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const rawCat = (btn.dataset.category || btn.textContent).trim().toLowerCase();
        let key = 'popular';
        if (rawCat.includes('forex')) key = 'forex';
        else if (rawCat.includes('metal')) key = 'metals';
        else if (rawCat.includes('commodit')) key = 'commodities';
        else if (rawCat.includes('share')) key = 'shares';
        else if (rawCat.includes('crypto')) key = 'cryptocurrencies';

        renderCards(key);
      });
    });
  } else {
    // Direct page mode (e.g. indices.html, forex.html, metals.html, etc.)
    // Read cards already rendered in DOM and initialize them for dynamic micro-ticks
    const existingCards = tickerGrid.querySelectorAll('.ticker-card');
    activeItems = Array.from(existingCards).map((card, idx) => {
      const id = card.dataset.tickerId || `item_${idx}`;
      card.dataset.tickerId = id;

      const priceEl = card.querySelector('.ticker-price');
      const changeEl = card.querySelector('.ticker-change');
      const rawPrice = priceEl ? priceEl.textContent.replace(/[^0-9.]/g, '') : '0';
      const decimals = rawPrice.includes('.') ? rawPrice.split('.')[1].length : 2;
      const basePrice = parseFloat(rawPrice) || 100;

      const isBullish = changeEl ? changeEl.classList.contains('bullish') : true;
      const changeText = changeEl ? changeEl.textContent : '+0.00';
      const changeMatch = changeText.match(/([+-]?[0-9.]+)/);
      const changeVal = changeMatch ? parseFloat(changeMatch[1]) : 0.5;

      return {
        id,
        basePrice,
        decimals,
        changeVal,
        changePct: (changeVal / (basePrice - changeVal || 1)) * 100,
        isBullish
      };
    });
  }

  // Universal Dynamic Real-Time Micro-Fluctuations (Runs on ALL pages!)
  setInterval(() => {
    if (!activeItems.length) return;
    const randomIdx = Math.floor(Math.random() * activeItems.length);
    const item = activeItems[randomIdx];
    const cardEl = tickerGrid.querySelector(`[data-ticker-id="${item.id}"]`);
    if (!cardEl) return;

    // Micro-tick variation based on asset magnitude
    const tickFactor = item.basePrice > 1000 ? 0.00018 : 0.00028;
    const delta = (Math.random() - 0.48) * (item.basePrice * tickFactor);
    item.basePrice += delta;
    item.changeVal += delta;
    item.changePct = ((item.changeVal / (item.basePrice - item.changeVal || 1)) * 100);
    item.isBullish = item.changeVal >= 0;

    const priceEl = cardEl.querySelector('.ticker-price');
    const changeEl = cardEl.querySelector('.ticker-change');
    const isUp = delta >= 0;
    const color = item.isBullish ? '#059669' : '#DC2626';

    if (priceEl && changeEl) {
      priceEl.textContent = (cardEl.dataset.hasCurrency ? '$' : '') + formatNumber(item.basePrice, item.decimals);
      priceEl.style.color = isUp ? '#059669' : '#DC2626';

      cardEl.classList.add(isUp ? 'tick-up' : 'tick-down');

      const changeSign = item.changeVal >= 0 ? '+' : '';
      const pctSign = item.changePct >= 0 ? '+' : '';
      changeEl.textContent = `${changeSign}${item.changeVal.toFixed(item.decimals > 2 ? 4 : item.decimals)} (${pctSign}${item.changePct.toFixed(2)}%)`;
      changeEl.className = `ticker-change ${item.isBullish ? 'bullish' : 'bearish'}`;

      // Dynamic Real Chart Nudge
      const dot = cardEl.querySelector('.chart-live-dot');
      const pulse = cardEl.querySelector('.chart-live-pulse');
      const trendPath = cardEl.querySelector('.chart-trend-path');
      const areaPath = cardEl.querySelector('.chart-area-path');

      if (dot && pulse) {
        const curY = parseFloat(dot.getAttribute('cy')) || 12;
        const nudge = (isUp ? -1.2 : 1.2) * (0.8 + Math.random() * 0.7);
        const newY = Math.max(4, Math.min(38, curY + nudge));

        dot.setAttribute('cy', newY.toFixed(1));
        pulse.setAttribute('cy', newY.toFixed(1));
        dot.setAttribute('fill', color);
        pulse.setAttribute('fill', color);
      }

      if (trendPath) {
        trendPath.setAttribute('stroke', color);
      }

      setTimeout(() => {
        if (priceEl) priceEl.style.color = '#0F172A';
        if (cardEl) {
          cardEl.classList.remove('tick-up');
          cardEl.classList.remove('tick-down');
        }
      }, 650);
    }
  }, 1800);
}

/* Smooth Scrolling */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
