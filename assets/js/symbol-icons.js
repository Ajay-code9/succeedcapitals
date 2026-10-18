/**
 * SPIKE BROKERAGE - OFFICIAL SYMBOL & ASSET ICONS ENGINE
 * High-definition vector SVGs for all Forex Pairs, Indices, Metals, Commodities, Shares, and Crypto.
 * Replaces OS emoji fallbacks with official, retina-sharp institutional badges.
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SymbolIcons = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 1. COUNTRY & JURISDICTION SVG FLAGS (Circular 24x24 viewBox)
  const FLAGS = {
    // European Union (Navy with 12 gold stars)
    EU: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#003399"/><g fill="#FFCC00" transform="translate(16,16)"><circle cx="0" cy="-10.5" r="1.1"/><circle cx="5.25" cy="-9.09" r="1.1"/><circle cx="9.09" cy="-5.25" r="1.1"/><circle cx="10.5" cy="0" r="1.1"/><circle cx="9.09" cy="5.25" r="1.1"/><circle cx="5.25" cy="9.09" r="1.1"/><circle cx="0" cy="10.5" r="1.1"/><circle cx="-5.25" cy="9.09" r="1.1"/><circle cx="-9.09" cy="5.25" r="1.1"/><circle cx="-10.5" cy="0" r="1.1"/><circle cx="-9.09" cy="-5.25" r="1.1"/><circle cx="-5.25" cy="-9.09" r="1.1"/></g></svg>`,

    // United States (Red/white stripes, navy canton with white stars)
    US: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="us-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#us-circ)"><rect width="32" height="32" fill="#B22234"/><rect y="2.46" width="32" height="2.46" fill="#FFFFFF"/><rect y="7.38" width="32" height="2.46" fill="#FFFFFF"/><rect y="12.3" width="32" height="2.46" fill="#FFFFFF"/><rect y="17.22" width="32" height="2.46" fill="#FFFFFF"/><rect y="22.14" width="32" height="2.46" fill="#FFFFFF"/><rect y="27.06" width="32" height="2.46" fill="#FFFFFF"/><rect width="14" height="17.22" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="3" cy="3" r="0.9"/><circle cx="7" cy="3" r="0.9"/><circle cx="11" cy="3" r="0.9"/><circle cx="5" cy="6" r="0.9"/><circle cx="9" cy="6" r="0.9"/><circle cx="3" cy="9" r="0.9"/><circle cx="7" cy="9" r="0.9"/><circle cx="11" cy="9" r="0.9"/><circle cx="5" cy="12" r="0.9"/><circle cx="9" cy="12" r="0.9"/><circle cx="3" cy="15" r="0.9"/><circle cx="7" cy="15" r="0.9"/><circle cx="11" cy="15" r="0.9"/></g></g></svg>`,

    // United Kingdom (Union Jack)
    GB: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="uk-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#uk-circ)"><rect width="32" height="32" fill="#012169"/><path d="M0,0 L32,32 M32,0 L0,32" stroke="#FFFFFF" stroke-width="4.5"/><path d="M0,0 L32,32" stroke="#C8102E" stroke-width="1.8"/><path d="M32,0 L0,32" stroke="#C8102E" stroke-width="1.8"/><path d="M16,0 V32 M0,16 H32" stroke="#FFFFFF" stroke-width="7.5"/><path d="M16,0 V32 M0,16 H32" stroke="#C8102E" stroke-width="4.5"/></g></svg>`,

    // Japan (White field with crimson red sun)
    JP: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#FFFFFF"/><circle cx="16" cy="16" r="9" fill="#BC002D"/></svg>`,

    // Australia (Blue with Union Jack canton and Southern Cross)
    AU: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="au-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#au-circ)"><rect width="32" height="32" fill="#00008B"/><g transform="scale(0.5)"><rect width="32" height="32" fill="#012169"/><path d="M0,0 L32,32 M32,0 L0,32" stroke="#FFFFFF" stroke-width="4.5"/><path d="M0,0 L32,32" stroke="#C8102E" stroke-width="1.8"/><path d="M32,0 L0,32" stroke="#C8102E" stroke-width="1.8"/><path d="M16,0 V32 M0,16 H32" stroke="#FFFFFF" stroke-width="7.5"/><path d="M16,0 V32 M0,16 H32" stroke="#C8102E" stroke-width="4.5"/></g><g fill="#FFFFFF"><circle cx="8" cy="24" r="2.2"/><circle cx="24" cy="7" r="1.1"/><circle cx="21" cy="13" r="1.1"/><circle cx="27" cy="15" r="1.1"/><circle cx="24" cy="22" r="1.1"/><circle cx="25.5" cy="18" r="0.7"/></g></g></svg>`,

    // Canada (Red side bars, white center, red maple leaf)
    CA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="ca-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#ca-circ)"><rect width="8" height="32" fill="#FF0000"/><rect x="8" width="16" height="32" fill="#FFFFFF"/><rect x="24" width="8" height="32" fill="#FF0000"/><path d="M16,6 L17.5,10.5 L21,9.5 L19.5,13 L23,15 L21.5,17.5 L22,21 L18.5,20 L16.8,24 L15.2,24 L13.5,20 L10,21 L10.5,17.5 L9,15 L12.5,13 L11,9.5 L14.5,10.5 Z" fill="#FF0000"/><rect x="15.5" y="22" width="1" height="5" fill="#FF0000"/></g></svg>`,

    // Switzerland (Red field, bold white equilateral cross)
    CH: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#D52B1E"/><path d="M13,8 H19 V13 H24 V19 H19 V24 H13 V19 H8 V13 H13 Z" fill="#FFFFFF"/></svg>`,

    // New Zealand (Navy blue with Union Jack & red stars with white borders)
    NZ: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="nz-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#nz-circ)"><rect width="32" height="32" fill="#00247D"/><g transform="scale(0.5)"><rect width="32" height="32" fill="#012169"/><path d="M0,0 L32,32 M32,0 L0,32" stroke="#FFFFFF" stroke-width="4.5"/><path d="M0,0 L32,32" stroke="#C8102E" stroke-width="1.8"/><path d="M32,0 L0,32" stroke="#C8102E" stroke-width="1.8"/><path d="M16,0 V32 M0,16 H32" stroke="#FFFFFF" stroke-width="7.5"/><path d="M16,0 V32 M0,16 H32" stroke="#C8102E" stroke-width="4.5"/></g><g stroke="#FFFFFF" stroke-width="0.8" fill="#CC142B"><circle cx="24" cy="7" r="1.3"/><circle cx="21" cy="14" r="1.3"/><circle cx="27" cy="16" r="1.3"/><circle cx="24" cy="23" r="1.5"/></g></g></svg>`,

    // South Africa (Y-pall with green, gold, red, blue, black, white)
    ZA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="za-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#za-circ)"><rect width="32" height="16" fill="#E03C31"/><rect y="16" width="32" height="16" fill="#001489"/><path d="M0,0 L16,16 L0,32 Z" fill="#000000"/><path d="M0,0 L16,16 L0,32" stroke="#FFB81C" stroke-width="3" fill="none"/><path d="M0,4 L12,16 L0,28" stroke="#FFFFFF" stroke-width="4" fill="none"/><path d="M0,16 H32" stroke="#FFFFFF" stroke-width="10"/><path d="M0,0 L16,16 L32,16 M16,16 L0,32" stroke="#007749" stroke-width="6" fill="none"/></g></svg>`,

    // Germany (Black, Red, Gold tricolor)
    DE: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="de-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#de-circ)"><rect width="32" height="10.67" fill="#000000"/><rect y="10.67" width="32" height="10.67" fill="#DD0000"/><rect y="21.33" width="32" height="10.67" fill="#FFCE00"/></g></svg>`,

    // France (Blue, White, Red tricolor)
    FR: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="fr-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#fr-circ)"><rect width="10.67" height="32" fill="#002654"/><rect x="10.67" width="10.67" height="32" fill="#FFFFFF"/><rect x="21.33" width="10.67" height="32" fill="#CE1126"/></g></svg>`,

    // Hong Kong (Red field with white Bauhinia flower)
    HK: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#DE2910"/><g fill="#FFFFFF" transform="translate(16,16) scale(0.65)"><circle cx="0" cy="0" r="2.5"/><circle cx="0" cy="-6" r="3.2"/><circle cx="5.7" cy="-1.8" r="3.2"/><circle cx="3.5" cy="4.8" r="3.2"/><circle cx="-3.5" cy="4.8" r="3.2"/><circle cx="-5.7" cy="-1.8" r="3.2"/></g></svg>`
  };

  // 2. METALS (Gold, Silver, Platinum, Palladium)
  const METALS = {
    XAU: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE066"/><stop offset="50%" stop-color="#D4AF37"/><stop offset="100%" stop-color="#8C6D1F"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#131B26"/><path d="M7,12 L11,7 H21 L25,12 L22,25 H10 Z" fill="url(#gold-grad)" stroke="#FFE066" stroke-width="0.8"/><path d="M11,7 L13,12 H19 L21,7" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="0.6"/><text x="16" y="19" fill="#2A1B00" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">AU</text><text x="16" y="23" fill="#2A1B00" font-family="'JetBrains Mono', monospace" font-size="3.5" font-weight="700" text-anchor="middle">999.9</text></svg>`,

    XAG: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="silver-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="50%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#64748B"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#131B26"/><path d="M7,12 L11,7 H21 L25,12 L22,25 H10 Z" fill="url(#silver-grad)" stroke="#FFFFFF" stroke-width="0.8"/><text x="16" y="19" fill="#0F172A" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">AG</text><text x="16" y="23" fill="#0F172A" font-family="'JetBrains Mono', monospace" font-size="3.5" font-weight="700" text-anchor="middle">999</text></svg>`,

    XPT: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="plat-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E0F2FE"/><stop offset="50%" stop-color="#93C5FD"/><stop offset="100%" stop-color="#3B82F6"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#131B26"/><path d="M7,12 L11,7 H21 L25,12 L22,25 H10 Z" fill="url(#plat-grad)" stroke="#BAE6FD" stroke-width="0.8"/><text x="16" y="19" fill="#0F172A" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">PT</text><text x="16" y="23" fill="#0F172A" font-family="'JetBrains Mono', monospace" font-size="3.5" font-weight="700" text-anchor="middle">PLAT</text></svg>`,

    XPD: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="pald-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E2E8F0"/><stop offset="50%" stop-color="#94A3B8"/><stop offset="100%" stop-color="#334155"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#131B26"/><path d="M7,12 L11,7 H21 L25,12 L22,25 H10 Z" fill="url(#pald-grad)" stroke="#E2E8F0" stroke-width="0.8"/><text x="16" y="19" fill="#0F172A" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">PD</text><text x="16" y="23" fill="#0F172A" font-family="'JetBrains Mono', monospace" font-size="3.5" font-weight="700" text-anchor="middle">PALD</text></svg>`
  };

  // 3. COMMODITIES (Crude Oil, Gas, Copper, Coffee, Sugar, Cocoa, Wheat)
  const COMMODITIES = {
    // USOIL (WTI Light Crude)
    USOIL: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#0B131E"/><rect x="9" y="8" width="14" height="16" rx="2" fill="#1E293B" stroke="#F59E0B" stroke-width="1.2"/><line x1="9" y1="13" x2="23" y2="13" stroke="#F59E0B" stroke-width="1"/><line x1="9" y1="19" x2="23" y2="19" stroke="#F59E0B" stroke-width="1"/><path d="M16,10 C14.5,13 13,14.5 13,16 C13,17.6 14.3,19 16,19 C17.7,19 19,17.6 19,16 C19,14.5 17.5,13 16,10 Z" fill="#F59E0B"/></svg>`,

    // UKOIL (Brent Crude)
    UKOIL: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#081826"/><rect x="9" y="8" width="14" height="16" rx="2" fill="#0F283E" stroke="#00C087" stroke-width="1.2"/><line x1="9" y1="13" x2="23" y2="13" stroke="#00C087" stroke-width="1"/><line x1="9" y1="19" x2="23" y2="19" stroke="#00C087" stroke-width="1"/><path d="M16,10 C14.5,13 13,14.5 13,16 C13,17.6 14.3,19 16,19 C17.7,19 19,17.6 19,16 C19,14.5 17.5,13 16,10 Z" fill="#00C087"/></svg>`,

    // NGAS (Natural Gas Electric Blue Flame)
    NGAS: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="gas-flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#0284C7"/><stop offset="60%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#E0F2FE"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#0A1E33"/><path d="M16,5 C16,9 11,13 11,18 C11,22.4 14.6,26 19,26 C23.4,26 27,22.4 27,18 C27,13.5 22,8.5 20,7 C20.5,10 19,12 17.5,13 C17.5,9.5 16,7 16,5 Z" fill="url(#gas-flame)"/><path d="M18,17 C18,15 16,13 16,13 C16,16 14,17 14,19 C14,21.2 15.8,23 18,23 C20.2,23 22,21.2 22,19 C22,17.8 20.5,16.5 19.5,16 C19.5,18 19,19 18,17 Z" fill="#FFFFFF" opacity="0.85"/></svg>`,

    // COPPER (Metallic Ingot)
    COPPER: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="cop-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDBA74"/><stop offset="50%" stop-color="#EA580C"/><stop offset="100%" stop-color="#9A3412"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#1C100B"/><path d="M7,12 L11,7 H21 L25,12 L22,25 H10 Z" fill="url(#cop-grad)" stroke="#FED7AA" stroke-width="0.8"/><text x="16" y="19" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">CU</text><text x="16" y="23" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="3.5" font-weight="700" text-anchor="middle">COPPER</text></svg>`,

    // COFFEE (Arabica Roasted Coffee Bean)
    COFFEE: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="cof-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#A16207"/><stop offset="70%" stop-color="#713F12"/><stop offset="100%" stop-color="#422006"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#1C140E"/><ellipse cx="16" cy="16" rx="9" ry="12" transform="rotate(30 16 16)" fill="url(#cof-grad)" stroke="#CA8A04" stroke-width="0.8"/><path d="M10,8 C14,14 18,18 22,24" stroke="#FEF08A" stroke-width="1.4" stroke-linecap="round" fill="none"/></svg>`,

    // SUGAR (Cane Sugar Crystals)
    SUGAR: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#0C1E2C"/><rect x="8" y="11" width="10" height="10" rx="1.5" fill="#E0F2FE" stroke="#38BDF8" stroke-width="0.9" transform="rotate(-15 13 16)"/><rect x="14" y="11" width="10" height="10" rx="1.5" fill="#BAE6FD" stroke="#0284C7" stroke-width="0.9" transform="rotate(15 19 16)"/></svg>`,

    // COCOA (Cacao Pod / Bean)
    COCOA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="cacao-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#B45309"/><stop offset="60%" stop-color="#78350F"/><stop offset="100%" stop-color="#3C1A07"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#1A0D07"/><path d="M8,16 C8,10 16,6 24,16 C16,26 8,22 8,16 Z" fill="url(#cacao-grad)" stroke="#D97706" stroke-width="0.9"/><line x1="8" y1="16" x2="24" y2="16" stroke="#FEF3C7" stroke-width="1" stroke-dasharray="2,2"/></svg>`,

    // WHEAT (Harvest Gold Sheaf)
    WHEAT: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#1C180B"/><path d="M16,6 V26" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="13" cy="9" rx="3.5" ry="1.8" transform="rotate(-30 13 9)" fill="#FBBF24"/><ellipse cx="19" cy="9" rx="3.5" ry="1.8" transform="rotate(30 19 9)" fill="#FBBF24"/><ellipse cx="12.5" cy="14" rx="4" ry="2" transform="rotate(-30 12.5 14)" fill="#F59E0B"/><ellipse cx="19.5" cy="14" rx="4" ry="2" transform="rotate(30 19.5 14)" fill="#F59E0B"/><ellipse cx="12" cy="19" rx="4.5" ry="2.2" transform="rotate(-30 12 19)" fill="#D97706"/><ellipse cx="20" cy="19" rx="4.5" ry="2.2" transform="rotate(30 20 19)" fill="#D97706"/></svg>`
  };

  // 4. OFFICIAL STOCK / SHARE LOGOS
  const SHARES = {
    NVDA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#000000"/><path d="M16,8 C11.6,8 8,11.6 8,16 C8,20.4 11.6,24 16,24 C19.2,24 22,22.1 23.3,19.3 C23,19.3 22.8,19.4 22.5,19.4 C18.9,19.4 16,16.5 16,12.9 C16,11.3 16.6,9.8 17.5,8.7 C17,8.2 16.5,8 16,8 Z" fill="#76B900"/><path d="M16,10 C12.7,10 10,12.7 10,16 C10,19.3 12.7,22 16,22 C18.4,22 20.5,20.5 21.4,18.4 C18.7,18 16.7,15.7 16.7,12.9 C16.7,12.1 16.9,11.4 17.3,10.7 C16.9,10.2 16.5,10 16,10 Z" fill="#000000"/><circle cx="20" cy="14.5" r="2.5" fill="#76B900"/></svg>`,

    AAPL: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#1E293B"/><path d="M19.8,15.6 C19.8,12.8 22.1,11.4 22.2,11.3 C20.9,9.4 18.9,9.1 18.2,9 C16.5,8.8 14.8,10 13.9,10 C13,10 11.6,9 10.2,9 C8.4,9 6.7,10.1 5.8,11.7 C3.9,15 5.3,19.9 7.2,22.5 C8.1,23.8 9.1,25.2 10.6,25.1 C12,25 12.6,24.2 14.2,24.2 C15.8,24.2 16.3,25.1 17.8,25.1 C19.3,25.1 20.2,23.8 21.1,22.5 C22.1,21 22.6,19.6 22.6,19.5 C22.5,19.4 19.8,18.4 19.8,15.6 Z" fill="#FFFFFF"/><path d="M17.4,7.4 C18.1,6.5 18.6,5.3 18.5,4 C17.4,4.1 16.1,4.7 15.4,5.6 C14.8,6.3 14.2,7.6 14.4,8.8 C15.6,8.9 16.8,8.2 17.4,7.4 Z" fill="#FFFFFF"/></svg>`,

    MSFT: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#0F172A"/><rect x="8" y="8" width="7" height="7" fill="#F25022"/><rect x="17" y="8" width="7" height="7" fill="#7FBA00"/><rect x="8" y="17" width="7" height="7" fill="#00A4EF"/><rect x="17" y="17" width="7" height="7" fill="#FFB900"/></svg>`,

    AMZN: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#131921"/><text x="16" y="17" fill="#FFFFFF" font-family="'Arial Black', sans-serif" font-size="11" font-weight="900" text-anchor="middle">a</text><path d="M10,21 C14,24 18,24 22,21" stroke="#FF9900" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M22,19.5 L23,21.5 L20.5,21.8 Z" fill="#FF9900"/></svg>`,

    GOOGL: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#FFFFFF"/><path d="M24.8,16.2 C24.8,15.6 24.7,15 24.6,14.5 H16 V17.8 H20.9 C20.7,18.9 20,19.9 19,20.6 V22.9 H22 C23.8,21.2 24.8,18.9 24.8,16.2 Z" fill="#4285F4"/><path d="M16,25.2 C18.5,25.2 20.6,24.4 22,22.9 L19,20.6 C18.2,21.1 17.2,21.5 16,21.5 C13.6,21.5 11.5,19.9 10.8,17.7 H7.7 V20.1 C9.2,23.1 12.3,25.2 16,25.2 Z" fill="#34A853"/><path d="M10.8,17.7 C10.6,17.1 10.5,16.5 10.5,15.9 C10.5,15.3 10.6,14.7 10.8,14.1 V11.7 H7.7 C7.1,12.9 6.8,14.4 6.8,15.9 C6.8,17.4 7.1,18.9 7.7,20.1 L10.8,17.7 Z" fill="#FBBC05"/><path d="M16,10.3 C17.4,10.3 18.6,10.8 19.6,11.7 L22.1,9.2 C20.6,7.8 18.5,6.8 16,6.8 C12.3,6.8 9.2,8.9 7.7,11.9 L10.8,14.3 C11.5,12.1 13.6,10.3 16,10.3 Z" fill="#EA4335"/></svg>`,

    TSLA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#000000"/><path d="M16,10.5 L19,10.5 C21.5,10.5 24,11 25,12 C24.5,12.6 23.5,13.2 21.5,13.5 L17.5,14 L17.5,24 L14.5,24 L14.5,14 L10.5,13.5 C8.5,13.2 7.5,12.6 7,12 C8,11 10.5,10.5 13,10.5 Z" fill="#E82127"/><path d="M9,8.5 C13,7.8 19,7.8 23,8.5 C21.5,9.5 18.5,9.8 16,9.8 C13.5,9.8 10.5,9.5 9,8.5 Z" fill="#E82127"/></svg>`,

    META: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#000000"/><path d="M8,17.5 C8,14.5 10,12 12.5,12 C14.5,12 15.5,13.5 16,14.8 C16.5,13.5 17.5,12 19.5,12 C22,12 24,14.5 24,17.5 C24,20.5 22,23 19.5,23 C17.5,23 16.5,21.5 16,20.2 C15.5,21.5 14.5,23 12.5,23 C10,23 8,20.5 8,17.5 Z" stroke="#0668E1" stroke-width="2.6" fill="none"/></svg>`,

    AMD: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#000000"/><path d="M8,10 H20 L24,14 L14,24 H8 Z" fill="#00A389"/><path d="M15,10 L24,19 V10 Z" fill="#ED1C24"/></svg>`,

    NFLX: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#000000"/><path d="M10,7 H13.5 V25 H10 Z" fill="#B81D24"/><path d="M18.5,7 H22 V25 H18.5 Z" fill="#B81D24"/><path d="M10,7 H13.5 L22,25 H18.5 Z" fill="#E50914"/></svg>`,

    BABA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#FF6A00"/><text x="16" y="21" fill="#FFFFFF" font-family="'Arial Black', sans-serif" font-size="16" font-weight="900" text-anchor="middle">a</text></svg>`
  };

  // 5. OFFICIAL CRYPTOCURRENCY LOGOS
  const CRYPTO = {
    // Bitcoin (₿ in Orange)
    BTC: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#F7931A"/><path d="M21.5,13.5 C21.8,11.5 20.5,10.4 18.5,9.8 L19.2,7 L17.5,7 L16.8,9.7 C16.3,9.6 15.9,9.5 15.4,9.3 L16.1,6.5 L14.4,6.5 L13.7,9.3 C13.3,9.2 13,9.1 12.6,9 L10.2,9 L10.8,11.5 C10.8,11.5 12,11.8 12,11.8 C12.6,12 12.8,12.4 12.7,12.8 L11.2,18.8 C11.1,19.1 10.8,19.3 10.3,19.2 C10.3,19.2 9.1,18.9 9.1,18.9 L8.2,21.5 L10.5,21.5 C10.9,21.6 11.4,21.7 11.8,21.8 L11.1,24.5 L12.8,24.5 L13.5,21.8 C13.9,21.9 14.4,22 14.8,22.1 L14.1,24.8 L15.8,24.8 L16.5,22 C19.5,22.6 21.8,22 22.5,19.2 C23.1,17 22.3,15.7 20.8,15 C21.9,14.6 22.6,13.7 21.5,13.5 Z M18.5,18.4 C18,20.4 14.8,19.3 13.8,19 L14.6,15.8 C15.6,16.1 19,16.4 18.5,18.4 Z M19,13.3 C18.6,15.1 15.9,14.2 15,14 L15.7,11.2 C16.6,11.4 19.4,11.6 19,13.3 Z" fill="#FFFFFF"/></svg>`,

    // Ethereum (Diamond in Classic Blue/Violet)
    ETH: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#627EEA"/><g fill="#FFFFFF"><path d="M16,5 L9,16.5 L16,20.5 L23,16.5 Z" opacity="0.9"/><path d="M16,5 L16,20.5 L23,16.5 Z" fill="#C0CBF6"/><path d="M16,21.5 L9,17.5 L16,27 L23,17.5 Z" opacity="0.9"/><path d="M16,21.5 L16,27 L23,17.5 Z" fill="#C0CBF6"/></g></svg>`,

    // Solana (3 Parallel Gradient Wave Bars)
    SOL: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><linearGradient id="sol-grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#00FFA3"/><stop offset="100%" stop-color="#DC1FFF"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#000000"/><path d="M8.5,10.5 L20.5,10.5 C21,10.5 21.5,10 22,9.5 L23.5,8 C23.8,7.7 23.5,7 23,7 L11.5,7 C11,7 10.5,7.5 10,8 L8.5,9.5 C8.2,9.8 8.5,10.5 8.5,10.5 Z" fill="url(#sol-grad)"/><path d="M8.5,17.5 L20.5,17.5 C21,17.5 21.5,17 22,16.5 L23.5,15 C23.8,14.7 23.5,14 23,14 L11.5,14 C11,14 10.5,14.5 10,15 L8.5,16.5 C8.2,16.8 8.5,17.5 8.5,17.5 Z" fill="url(#sol-grad)" transform="rotate(180 16 16)"/><path d="M8.5,25 L20.5,25 C21,25 21.5,24.5 22,24 L23.5,22.5 C23.8,22.2 23.5,21.5 23,21.5 L11.5,21.5 C11,21.5 10.5,22 10,22.5 L8.5,24 C8.2,24.3 8.5,25 8.5,25 Z" fill="url(#sol-grad)"/></svg>`,

    // Ripple (XRP)
    XRP: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#23292F"/><path d="M23.5,9 L21,9 L16,14 L11,9 L8.5,9 L15,15.5 L8.5,22 L11,22 L16,17 L21,22 L23.5,22 L17,15.5 Z" fill="#FFFFFF"/></svg>`,

    // Binance Coin (BNB Diamond Lattice)
    BNB: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#F3BA2F"/><g fill="#FFFFFF"><path d="M16,6.5 L19.5,10 L16,13.5 L12.5,10 Z"/><path d="M21.5,12 L25,15.5 L21.5,19 L18,15.5 Z"/><path d="M10.5,12 L14,15.5 L10.5,19 L7,15.5 Z"/><path d="M16,17.5 L19.5,21 L16,24.5 L12.5,21 Z"/><polygon points="16,14.2 17.8,16 16,17.8 14.2,16"/></g></svg>`,

    // Dogecoin (Golden circle with bold Ð)
    DOGE: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#C2A633"/><text x="16" y="22" fill="#FFFFFF" font-family="'Arial Black', sans-serif" font-size="16" font-weight="900" text-anchor="middle">Ð</text></svg>`,

    // Cardano (ADA Radial Concentric)
    ADA: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#0033AD"/><circle cx="16" cy="16" r="4" fill="#FFFFFF"/><circle cx="16" cy="8" r="1.3" fill="#FFFFFF"/><circle cx="16" cy="24" r="1.3" fill="#FFFFFF"/><circle cx="8" cy="16" r="1.3" fill="#FFFFFF"/><circle cx="24" cy="16" r="1.3" fill="#FFFFFF"/><circle cx="10.3" cy="10.3" r="1.3" fill="#FFFFFF"/><circle cx="21.7" cy="10.3" r="1.3" fill="#FFFFFF"/><circle cx="10.3" cy="21.7" r="1.3" fill="#FFFFFF"/><circle cx="21.7" cy="21.7" r="1.3" fill="#FFFFFF"/></svg>`,

    // Avalanche (AVAX Red Mountain Peak)
    AVAX: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#E84142"/><path d="M16,8 L24,22 H19.5 L16,15.5 L12.5,22 H8 Z" fill="#FFFFFF"/><path d="M20,19 L22.5,23.5 H17.5 Z" fill="#FFFFFF"/></svg>`,

    // Polkadot (DOT Pink Circle)
    DOT: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#E6007A"/><circle cx="16" cy="14" r="5.5" fill="#FFFFFF"/><rect x="10.5" y="14" width="3.5" height="10" fill="#FFFFFF"/><circle cx="16" cy="24" r="2" fill="#FFFFFF"/></svg>`,

    // Chainlink (LINK Blue Hexagon)
    LINK: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#375BD2"/><path d="M16,7 L23,11 V19 L16,23 L9,19 V11 Z" fill="none" stroke="#FFFFFF" stroke-width="2.5"/><rect x="14.5" y="12" width="3" height="6" fill="#FFFFFF"/></svg>`
  };

  // 6. INDICES (Wall St, Nasdaq, S&P 500, DAX, FTSE, CAC, Nikkei, ASX, Hang Seng)
  const INDICES = {
    US30: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#0A192F"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="#E5B869" stroke-width="1.2"/><text x="16" y="15" fill="#E5B869" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">USA</text><text x="16" y="22" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="900" text-anchor="middle">30</text></svg>`,

    NAS100: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#002D62"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="#00C087" stroke-width="1.2"/><text x="16" y="15" fill="#00C087" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">NAS</text><text x="16" y="22" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="900" text-anchor="middle">100</text></svg>`,

    SPX500: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#1C1917"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="#EF4444" stroke-width="1.2"/><text x="16" y="15" fill="#EF4444" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">S&amp;P</text><text x="16" y="22" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="900" text-anchor="middle">500</text></svg>`,

    US500: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#1C1917"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="#EF4444" stroke-width="1.2"/><text x="16" y="15" fill="#EF4444" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">S&amp;P</text><text x="16" y="22" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="900" text-anchor="middle">500</text></svg>`,

    GER40: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="dax-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#dax-circ)"><rect width="32" height="10.67" fill="#000000"/><rect y="10.67" width="32" height="10.67" fill="#DD0000"/><rect y="21.33" width="32" height="10.67" fill="#FFCE00"/><circle cx="16" cy="16" r="9" fill="rgba(15,23,42,0.85)"/><text x="16" y="19" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" text-anchor="middle">DAX</text></g></svg>`,

    UK100: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="uk100-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#uk100-circ)"><rect width="32" height="32" fill="#012169"/><path d="M0,0 L32,32 M32,0 L0,32" stroke="#FFFFFF" stroke-width="4"/><path d="M0,0 L32,32" stroke="#C8102E" stroke-width="1.6"/><path d="M32,0 L0,32" stroke="#C8102E" stroke-width="1.6"/><path d="M16,0 V32 M0,16 H32" stroke="#FFFFFF" stroke-width="7"/><path d="M16,0 V32 M0,16 H32" stroke="#C8102E" stroke-width="4"/><circle cx="16" cy="16" r="9" fill="rgba(1,33,105,0.88)"/><text x="16" y="19" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="6" font-weight="900" text-anchor="middle">FTSE</text></g></svg>`,

    FRA40: `<svg viewBox="0 0 32 32" width="100%" height="100%"><defs><clipPath id="fra-circ"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#fra-circ)"><rect width="10.67" height="32" fill="#002654"/><rect x="10.67" width="10.67" height="32" fill="#FFFFFF"/><rect x="21.33" width="10.67" height="32" fill="#CE1126"/><circle cx="16" cy="16" r="9" fill="rgba(0,38,84,0.88)"/><text x="16" y="19" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="6" font-weight="900" text-anchor="middle">CAC</text></g></svg>`,

    EU50: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#003399"/><g fill="#FFCC00" transform="translate(16,16) scale(0.85)"><circle cx="0" cy="-10.5" r="1.1"/><circle cx="5.25" cy="-9.09" r="1.1"/><circle cx="9.09" cy="-5.25" r="1.1"/><circle cx="10.5" cy="0" r="1.1"/><circle cx="9.09" cy="5.25" r="1.1"/><circle cx="5.25" cy="9.09" r="1.1"/><circle cx="0" cy="10.5" r="1.1"/><circle cx="-5.25" cy="9.09" r="1.1"/><circle cx="-9.09" cy="5.25" r="1.1"/><circle cx="-10.5" cy="0" r="1.1"/><circle cx="-9.09" cy="-5.25" r="1.1"/><circle cx="-5.25" cy="-9.09" r="1.1"/></g><text x="16" y="19" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="900" text-anchor="middle">SX5E</text></svg>`,

    JPN225: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#FFFFFF"/><circle cx="16" cy="16" r="9" fill="#BC002D"/><text x="16" y="19" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="900" text-anchor="middle">225</text></svg>`,

    AUS200: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#00008B"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="#F59E0B" stroke-width="1.2"/><text x="16" y="15" fill="#F59E0B" font-family="'JetBrains Mono', monospace" font-size="6" font-weight="900" text-anchor="middle">ASX</text><text x="16" y="22" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="900" text-anchor="middle">200</text></svg>`,

    HK50: `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="16" fill="#DE2910"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="#FFFFFF" stroke-width="1.2"/><text x="16" y="15" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="6" font-weight="900" text-anchor="middle">HSI</text><text x="16" y="22" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="900" text-anchor="middle">50</text></svg>`
  };

  /**
   * Helper to map a 3-letter currency code to a Country Flag SVG
   */
  function getCurrencyFlag(currCode) {
    currCode = (currCode || '').toUpperCase().trim();
    switch (currCode) {
      case 'EUR': return FLAGS.EU;
      case 'USD': return FLAGS.US;
      case 'GBP': return FLAGS.GB;
      case 'JPY': return FLAGS.JP;
      case 'AUD': return FLAGS.AU;
      case 'CAD': return FLAGS.CA;
      case 'CHF': return FLAGS.CH;
      case 'NZD': return FLAGS.NZ;
      case 'ZAR': return FLAGS.ZA;
      case 'SGD': return FLAGS.US;
      default: return null;
    }
  }

  /**
   * Main function to get the complete Icon HTML for ANY symbol on the website.
   * Supports:
   * - Forex pairs: e.g. "EUR/USD", "EURUSD" -> Overlapping dual circular flags
   * - Metals: "XAU/USD", "XAG/USD", "XPT/USD", "XPD/USD", "Gold"
   * - Indices: "US30", "NAS100", "SPX500", "GER40", "UK100", etc.
   * - Commodities: "USOIL", "UKOIL", "NGAS", "COPPER", "COFFEE", "SUGAR", "COCOA", "WHEAT"
   * - Shares: "NVDA", "AAPL", "MSFT", "AMZN", "GOOGL", "TSLA", "META", "AMD", "NFLX", "BABA"
   * - Crypto: "BTC/USD", "ETH/USD", "SOL/USD", "XRP/USD", "BNB/USD", etc.
   *
   * @param {string} symbol - The symbol string
   * @param {object} options - Optional styling parameters
   * @returns {string} HTML string of the icon
   */
  function getIcon(symbol, options = {}) {
    if (!symbol) return '';
    symbol = String(symbol).trim();

    // Clean symbol (remove brackets, etc.)
    const cleanSym = symbol.replace(/\s*\(.*\)/, '').trim().toUpperCase();

    // 1. Check direct Metals
    if (cleanSym.startsWith('XAU')) return wrapSingle(METALS.XAU, 'metal-gold', 'Gold Bullion');
    if (cleanSym.startsWith('XAG')) return wrapSingle(METALS.XAG, 'metal-silver', 'Silver Bullion');
    if (cleanSym.startsWith('XPT')) return wrapSingle(METALS.XPT, 'metal-platinum', 'Platinum');
    if (cleanSym.startsWith('XPD')) return wrapSingle(METALS.XPD, 'metal-palladium', 'Palladium');

    // 2. Check Commodities
    if (COMMODITIES[cleanSym]) return wrapSingle(COMMODITIES[cleanSym], 'comm-' + cleanSym.toLowerCase(), cleanSym);

    // 3. Check Indices
    if (INDICES[cleanSym]) return wrapSingle(INDICES[cleanSym], 'idx-' + cleanSym.toLowerCase(), cleanSym);

    // 4. Check Shares
    if (SHARES[cleanSym]) return wrapSingle(SHARES[cleanSym], 'share-' + cleanSym.toLowerCase(), cleanSym);

    // 5. Check Cryptocurrencies
    const cryptoKey = cleanSym.split('/')[0];
    if (CRYPTO[cryptoKey]) return wrapSingle(CRYPTO[cryptoKey], 'crypto-' + cryptoKey.toLowerCase(), cryptoKey);

    // 6. Check Forex Pairs (e.g. "EUR/USD" or "EURUSD")
    let base = '', quote = '';
    if (cleanSym.includes('/')) {
      const parts = cleanSym.split('/');
      base = parts[0];
      quote = parts[1];
    } else if (cleanSym.length === 6) {
      base = cleanSym.substring(0, 3);
      quote = cleanSym.substring(3, 6);
    }

    if (base && quote) {
      const baseFlag = getCurrencyFlag(base);
      const quoteFlag = getCurrencyFlag(quote);

      if (baseFlag && quoteFlag) {
        return wrapDual(baseFlag, quoteFlag, base, quote);
      } else if (baseFlag) {
        return wrapSingle(baseFlag, 'flag-' + base.toLowerCase(), base);
      }
    }

    // Fallback: Check single currency
    if (FLAGS[cleanSym]) {
      return wrapSingle(FLAGS[cleanSym], 'flag-' + cleanSym.toLowerCase(), cleanSym);
    }

    // Default neutral circle badge
    return `<span class="spike-sym-icon spike-sym-generic"><span class="spike-sym-letter">${cleanSym.substring(0, 2)}</span></span>`;
  }

  function wrapSingle(svgContent, extraClass, title) {
    return `<span class="spike-sym-icon spike-sym-single ${extraClass || ''}" title="${title || ''}">${svgContent}</span>`;
  }

  function wrapDual(baseSvg, quoteSvg, base, quote) {
    return `<span class="spike-sym-icon spike-sym-dual" title="${base}/${quote}">` +
      `<span class="spike-dual-base">${baseSvg}</span>` +
      `<span class="spike-dual-quote">${quoteSvg}</span>` +
    `</span>`;
  }

  function autoEnhance() {
    // 1. Enhance all spec tables
    document.querySelectorAll('.spec-symbol-col').forEach(col => {
      const strong = col.querySelector('strong');
      if (!strong) return;
      const symText = strong.textContent.trim();
      if (col.querySelector('.spike-sym-icon')) return;

      const flagSpan = col.querySelector('.spec-flag-icon');
      const iconHtml = getIcon(symText);
      if (iconHtml) {
        if (flagSpan) {
          flagSpan.outerHTML = iconHtml;
        } else {
          col.insertAdjacentHTML('afterbegin', iconHtml);
        }
      }
    });

    // 2. Enhance chart workstation topbar badges
    document.querySelectorAll('.spike-chart-sym-badge').forEach(badge => {
      const textSpan = badge.querySelector('span:last-child');
      const iconSpan = badge.querySelector('.spike-chart-sym-icon');
      if (textSpan && iconSpan && !iconSpan.querySelector('svg')) {
        const text = textSpan.textContent;
        const match = text.match(/(?:FX|INDICES|METALS|COMMODITIES|SHARES|CRYPTO):\s*([A-Z0-9/]+)/i);
        if (match && match[1]) {
          const sym = match[1];
          const iconHtml = getIcon(sym);
          if (iconHtml) {
            iconSpan.innerHTML = iconHtml;
            iconSpan.style.display = 'inline-flex';
            iconSpan.style.marginRight = '6px';
            iconSpan.style.verticalAlign = 'middle';
          }
        }
      }
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', autoEnhance);
    } else {
      setTimeout(autoEnhance, 0);
    }
  }

  return {
    get: getIcon,
    autoEnhance,
    FLAGS,
    METALS,
    COMMODITIES,
    SHARES,
    CRYPTO,
    INDICES
  };
}));
