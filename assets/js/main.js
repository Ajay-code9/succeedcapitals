/**
 * SUCCEEDCAPITAL BROKERAGE - MAIN SCRIPTS
 * Global interactive handlers, real-time ticker animation, modal dialogs, and navigation
 */

// Keep page navigation at the start of each destination, including browser
// back/forward restores. Same-page anchors still work as normal.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('pageshow', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

// Cross-page links with a fragment were landing halfway down the destination.
// Preserve same-page anchors, but open a newly selected page at its top.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin ||
      destination.pathname === window.location.pathname ||
      !destination.hash) return;

  destination.hash = '';
  link.href = `${destination.pathname}${destination.search}`;
}, true);

document.addEventListener('DOMContentLoaded', () => {
  initMotionVisibility();
  initStickyHeader();
  initMobileNav();
  initDesktopDropdowns();
  initModals();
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
    if ((window.scrollY > 20) === header.classList.contains('scrolled')) return;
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
    const marketsItem = navMenu.querySelector('.nav-item.nav-markets');
    if (marketsItem) {
      marketsItem.classList.add('open');
      marketsItem.querySelector('button.nav-link')?.setAttribute('aria-expanded', 'true');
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
        e.preventDefault();
        e.stopPropagation();
        if (window.innerWidth <= 860) {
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
      <a href="https://portal.succeedcapitalfx.com/register" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-block">Open Live Account</a>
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
function ensureGlobalModals() {
  if (!document.getElementById('searchModal')) {
    const searchMarkup = `
      <div class="modal-backdrop" id="searchModal">
        <div class="modal-card">
          <button class="modal-close-btn" aria-label="Close">&times;</button>
          <span class="section-tag">GLOBAL INSTRUMENTS &amp; PAGES</span>
          <h3 style="font-size: 1.3rem; font-weight: 800; color: #FFFFFF; margin-bottom: 16px;">SEARCH MARKETS</h3>
          <input type="text" class="modal-input" id="globalModalSearchInput" placeholder="Search EUR/USD, XAU/USD, BTC, Stocks, Platforms...">
          <div id="globalModalSearchResults" style="margin-top: 16px; display: flex; flex-direction: column; gap: 8px; max-height: 280px; overflow-y: auto;"></div>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', searchMarkup);
  }
}

function initSearchFilter(searchModal) {
  if (!searchModal) return;
  const input = searchModal.querySelector('input[type="text"], input:not([type])');
  let list = searchModal.querySelector('#globalModalSearchResults');
  if (!list && input) {
    list = input.nextElementSibling;
  }
  if (!input || !list) return;

  const catalog = [
    { label: 'EUR/USD • Forex Majors', meta: 'Forex', href: 'forex.html' },
    { label: 'GBP/USD • Forex Majors', meta: 'Forex', href: 'forex.html' },
    { label: 'XAU/USD • Spot Gold', meta: 'Metals', href: 'metals.html' },
    { label: 'XAG/USD • Spot Silver', meta: 'Metals', href: 'metals.html' },
    { label: 'BTC/USD • Bitcoin CFD', meta: 'Crypto', href: 'crypto.html' },
    { label: 'ETH/USD • Ethereum CFD', meta: 'Crypto', href: 'crypto.html' },
    { label: 'US500 / NAS100 • Indices', meta: 'Indices', href: 'indices.html' },
    { label: 'AAPL / NVDA / TSLA • Stocks', meta: 'Shares', href: 'shares.html' },
    { label: 'WTI / Brent Crude • Energy', meta: 'Commodities', href: 'commodities.html' },
    { label: 'Account Types & Tiers', meta: 'Accounts', href: 'account-types.html' },
    { label: 'MetaTrader 5 & WebTrader', meta: 'Platforms', href: 'platforms.html' },
    { label: 'Spreads & Specifications', meta: 'Pricing', href: 'spreads.html' },
    { label: 'Position Size Calculator & Resources', meta: 'Tools', href: 'resources.html' }
  ];

  const render = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = catalog.filter(item =>
      !q || item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    ).slice(0, 6);

    if (!matches.length) {
      list.textContent = '';
      const empty = document.createElement('div');
      empty.style.cssText = 'padding: 10px 14px; color: #9aa3b2; font-size: 0.9rem;';
      empty.append('No matching instruments or pages. ');
      const browse = document.createElement('a');
      browse.href = 'markets.html';
      browse.style.color = '#d4b06a';
      browse.textContent = 'Browse all markets →';
      empty.append(browse);
      list.append(empty);
      return;
    }

    list.innerHTML = matches.map(item => `
      <a href="${item.href}" class="instrument-card-info" style="display: flex; justify-content: space-between; align-items: center; border-radius: 6px; padding: 10px 14px; background: rgba(255,255,255,0.03);">
        <span>${item.label}</span>
        <span style="color: var(--color-bullish, #22c55e); font-family: var(--font-mono); font-size: 0.8rem;">${item.meta} &rarr;</span>
      </a>
    `).join('');
  };

  if (!list.children.length || list.id === 'globalModalSearchResults') {
    render('');
  }
  input.addEventListener('input', () => render(input.value));
}

function initModals() {
  ensureGlobalModals();

  // Modal targets
  const loginModal = document.getElementById('loginModal');
  const accountModal = document.getElementById('accountModal');
  const searchModal = document.getElementById('searchModal');
  initSearchFilter(searchModal);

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
      const input = searchModal?.querySelector('input');
      if (input) setTimeout(() => input.focus(), 50);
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


/* Accessible desktop click/keyboard controls supplement hover navigation. */
function initDesktopDropdowns() {
  const nav = document.querySelector('.nav-menu');
  if (!nav) return;
  const items = [...nav.querySelectorAll('.nav-item')];
  const closeAll = () => items.forEach(item => {
    item.classList.remove('open');
    item.querySelector('button.nav-link')?.setAttribute('aria-expanded', 'false');
  });
  items.forEach(item => {
    const button = item.querySelector('button.nav-link');
    if (!button) return;
    button.addEventListener('click', () => {
      if (innerWidth <= 860) {
        items.forEach(other => other.querySelector('button.nav-link')?.setAttribute('aria-expanded', String(other.classList.contains('open'))));
        return;
      }
      const opening = !item.classList.contains('open');
      closeAll();
      item.classList.toggle('open', opening);
      button.setAttribute('aria-expanded', String(opening));
    });
  });
  nav.querySelector('.mega-menu-close')?.addEventListener('click', () => {
    closeAll();
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
    nav.querySelector('.nav-markets')?.classList.add('menu-dismissed');
  });
  nav.querySelector('.nav-markets')?.addEventListener('mouseleave', e => e.currentTarget.classList.remove('menu-dismissed'));
  nav.querySelector('.nav-markets > button')?.addEventListener('click', () => nav.querySelector('.nav-markets').classList.remove('menu-dismissed'));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); nav.querySelector('.nav-markets')?.classList.add('menu-dismissed'); if(document.activeElement instanceof HTMLElement) document.activeElement.blur(); } });
}

/* Offscreen decorative animations should not compete with scrolling. */
function initMotionVisibility() {
  const sections = document.querySelectorAll('body > section, main > section');
  if (!sections.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('motion-idle', !entry.isIntersecting));
  }, { rootMargin: '80px' });
  sections.forEach(section => observer.observe(section));
  window.addEventListener('pagehide', event => { if (!event.persisted) observer.disconnect(); });
}
