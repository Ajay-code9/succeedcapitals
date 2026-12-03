/**
 * SUCCEEDCAPITAL BROKERAGE - MAIN SCRIPTS
 * Global interactive handlers, real-time ticker animation, modal dialogs, and navigation
 */

// Keep non-hash page navigation at the top, while aligning #section anchors directly below the fixed header.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function alignToHash(hash, smooth = false) {
  if (!hash || hash === '#') return false;
  let target = null;
  try {
    target = document.getElementById(decodeURIComponent(hash.slice(1))) || document.querySelector(hash);
  } catch {
    return false;
  }
  if (!target) return false;

  const qa = target.closest('.sc-qa-section') || target.querySelector('.sc-qa-section');
  if (qa) qa.classList.add('sc-qa-instant', 'sc-qa-centered', 'sc-qa-moving-left', 'sc-qa-left', 'sc-qa-line', 'sc-qa-visible');

  const header = document.querySelector('.header');
  const getHeaderOffset = () => (header ? Math.ceil(header.getBoundingClientRect().bottom) : 0);

  const initialTop = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - getHeaderOffset()));
  window.scrollTo({ top: initialTop, left: 0, behavior: smooth ? 'smooth' : 'instant' });

  if (!smooth) {
    if (header) header.classList.toggle('scrolled', initialTop > 20);
    requestAnimationFrame(() => {
      const settledTop = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - getHeaderOffset()));
      window.scrollTo({ top: settledTop, left: 0, behavior: 'instant' });
    });
  }
  return true;
}

window.addEventListener('pageshow', () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return;
  }
  alignToHash(window.location.hash, false);
});

window.addEventListener('load', () => {
  if (window.location.hash) {
    alignToHash(window.location.hash, false);
  }
});

window.addEventListener('hashchange', () => {
  if (window.location.hash) {
    alignToHash(window.location.hash, false);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initMotionVisibility();
  initStickyHeader();
  initMobileNav();
  initDesktopDropdowns();
  initModals();
  initSmoothScroll();
  initEnquiryForms();
  initLinkPrefetch();
  initHeroSlider();
  if (window.location.hash) alignToHash(window.location.hash, false);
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
    document.documentElement.classList.remove('nav-open');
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
    document.documentElement.classList.add('nav-open');
  }

  // Inject clean drawer header for mobile if not present
  if (!navMenu.querySelector('.nav-drawer-header')) {
    const drawerHeader = document.createElement('div');
    drawerHeader.className = 'nav-drawer-header';
    drawerHeader.innerHTML = `
      <span class="nav-drawer-title">Menu</span>
      <button type="button" class="nav-drawer-close" aria-label="Close menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;
    navMenu.insertBefore(drawerHeader, navMenu.firstChild);
    drawerHeader.querySelector('.nav-drawer-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
    });
  }

  // Highlight active page link in mobile/desktop nav
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navMenu.querySelectorAll('.nav-link, .dropdown-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === currentPath) {
      link.classList.add('is-current');
      const parentItem = link.closest('.nav-item');
      if (parentItem) parentItem.classList.add('active');
    }
  });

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
      <a href="https://portal.succeedcapitalfx.com/login" target="_blank" rel="noopener noreferrer" class="btn btn-drawer-secondary btn-block">Client Login</a>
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
          <h3 style="font-size: 1.3rem; font-weight: 800; color: #0f172a; margin-bottom: 16px;">SEARCH MARKETS</h3>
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
      empty.style.cssText = 'padding: 10px 14px; color: #475569; font-size: 0.9rem;';
      empty.append('No matching instruments or pages. ');
      const browse = document.createElement('a');
      browse.href = 'markets.html';
      browse.style.color = '#0f8d32';
      browse.textContent = 'Browse all markets →';
      empty.append(browse);
      list.append(empty);
      return;
    }

    list.innerHTML = matches.map(item => `
      <a href="${item.href}" class="instrument-card-info" style="display: flex; justify-content: space-between; align-items: center; border-radius: 8px; padding: 10px 14px; background: #f4faf6; border: 1px solid #dbe7de; color: #0f172a;">
        <span>${item.label}</span>
        <span style="color: #0f8d32; font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700;">${item.meta} &rarr;</span>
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
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    const raw = anchor.getAttribute('href');
    if (!raw || raw === '#') return;
    anchor.addEventListener('click', function(e) {
      let dest;
      try { dest = new URL(this.href, window.location.href); } catch { return; }
      if (dest.origin !== window.location.origin || dest.pathname !== window.location.pathname || !dest.hash) return;
      if (alignToHash(dest.hash, true)) {
        e.preventDefault();
        history.pushState(null, '', dest.hash);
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

/* Interactive Support, Partner, and Promotion Enquiry Forms */
function initEnquiryForms() {
  document.querySelectorAll('[data-enquiry-route]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const route = trigger.getAttribute('data-enquiry-route');
      const select = document.querySelector('#partner-enquiry select[name="topic"]');
      if (select && route) {
        const option = [...select.options].find(opt => opt.value === route || opt.textContent.trim() === route);
        if (option) select.value = option.value;
      }
    });
  });

  document.querySelectorAll('form.sc-enquiry-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const card = form.closest('.sc-enquiry-card');
      const title = form.getAttribute('data-enquiry-type') || 'General Enquiry';
      const data = new FormData(form);
      const lines = [];
      for (const [key, val] of data.entries()) {
        const clean = String(val || '').trim();
        if (!clean) continue;
        const label = key.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        lines.push(`${label}: ${clean}`);
      }

      const ref = `SC-${Date.now().toString(36).slice(-6).toUpperCase()}`;
      const summaryText = `Reference: ${ref}\nType: ${title}\n${lines.join('\n')}`;
      const mailtoHref = `mailto:support@succeedcapital.com?subject=${encodeURIComponent(`${title} (${ref})`)}&body=${encodeURIComponent(summaryText)}`;

      if (window.SucceedCapitalToast?.success) {
        window.SucceedCapitalToast.success('Enquiry Prepared', `Reference ${ref} is ready to send to SucceedCapital support.`);
      }

      if (!card) return;
      const existingConfirm = card.querySelector('.sc-enquiry-confirm');
      if (existingConfirm) existingConfirm.remove();

      const confirmBox = document.createElement('div');
      confirmBox.className = 'sc-enquiry-confirm';
      confirmBox.setAttribute('role', 'status');
      confirmBox.innerHTML = `
        <div class="sc-enquiry-confirm-head">
          <span>Enquiry Prepared · ${ref}</span>
          <strong>Ready to dispatch to SucceedCapital.</strong>
        </div>
        <p>Use your email client below to send directly to <strong>support@succeedcapital.com</strong>, or copy the formatted request.</p>
        <pre class="sc-enquiry-summary"></pre>
        <div class="sc-enquiry-confirm-actions">
          <a class="sc-btn-primary" href="#">Send via Email App ↗</a>
          <button type="button" class="sc-btn-secondary" data-action="copy">Copy Details</button>
          <button type="button" class="sc-btn-secondary" data-action="reset">Edit / New Enquiry</button>
        </div>
      `;
      confirmBox.querySelector('.sc-enquiry-summary').textContent = summaryText;
      confirmBox.querySelector('a.sc-btn-primary').setAttribute('href', mailtoHref);
      confirmBox.querySelector('[data-action="copy"]').addEventListener('click', () => {
        navigator.clipboard?.writeText(summaryText).then(() => {
          if (window.SucceedCapitalToast?.success) {
            window.SucceedCapitalToast.success('Copied', 'Enquiry summary copied to clipboard.');
          }
        }).catch(() => {});
      });
      confirmBox.querySelector('[data-action="reset"]').addEventListener('click', () => {
        confirmBox.remove();
        form.hidden = false;
      });

      form.hidden = true;
      card.appendChild(confirmBox);
    });
  });
}

/* Prefetch same-origin HTML pages on pointer hover/focus/touch for instant transitions */
function initLinkPrefetch() {
  if (navigator.connection?.saveData) return;
  const prefetched = new Set([window.location.pathname]);

  const prefetchUrl = (anchor) => {
    if (!anchor || anchor.target === '_blank') return;
    let url;
    try { url = new URL(anchor.href, window.location.href); } catch { return; }
    if (url.origin !== window.location.origin) return;
    if (!url.pathname.endsWith('.html') && url.pathname !== '/') return;
    if (prefetched.has(url.pathname)) return;
    prefetched.add(url.pathname);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = url.pathname;
    document.head.appendChild(link);
  };

  document.addEventListener('pointerenter', e => {
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (a) prefetchUrl(a);
  }, true);

  document.addEventListener('touchstart', e => {
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (a) prefetchUrl(a);
  }, { passive: true });
}

/* Homepage Hero Center Content Carousel (seamless right-to-left infinite loop) */
function initHeroSlider() {
  const wrap = document.querySelector('#hero .hero-carousel-wrap');
  if (!wrap) return;
  const track = wrap.querySelector('.hero-slides-track');
  const slides = [...wrap.querySelectorAll('.hero-slide')];
  if (!track || slides.length < 2) return;

  const clone = slides[0].cloneNode(true);
  clone.classList.remove('is-active');
  clone.setAttribute('aria-hidden', 'true');
  track.appendChild(clone);

  let index = 0;
  let timer = null;
  let resetting = false;
  const count = slides.length;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const setActiveState = (activeIdx) => {
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === activeIdx);
      s.setAttribute('aria-hidden', String(i !== activeIdx));
    });
  };

  const snapToZero = () => {
    if (!resetting) return;
    resetting = false;
    track.style.transition = 'none';
    track.style.transform = 'translate3d(0%, 0, 0)';
    void track.offsetWidth;
    track.style.transition = '';
  };

  track.addEventListener('transitionend', (e) => {
    if (e.target === track && resetting) snapToZero();
  });

  const goForward = () => {
    if (resetting) snapToZero();
    const nextPos = index + 1;
    if (nextPos === count) {
      index = 0;
      resetting = true;
      setActiveState(0);
      track.style.transform = `translate3d(-${count * 100}%, 0, 0)`;
      setTimeout(snapToZero, 520);
      return;
    }
    index = nextPos;
    setActiveState(index);
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
  };

  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const start = () => {
    if (reduceMotion || timer) return;
    timer = setInterval(goForward, 2000);
  };

  let touchStartX = null;
  wrap.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; stop(); }, { passive: true });
  wrap.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (dx < -40) goForward();
    start();
  }, { passive: true });

  wrap.addEventListener('focusin', stop);
  wrap.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.addEventListener('pagehide', stop, { once: true });

  start();
}
