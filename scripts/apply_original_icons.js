const fs = require('fs');
const path = require('path');
const SymbolIcons = require('../assets/js/symbol-icons.js');

const rootDir = path.resolve(__dirname, '..');

const targetHtmlFiles = [
  'forex.html',
  'indices.html',
  'metals.html',
  'commodities.html',
  'shares.html',
  'crypto.html'
];

console.log('=== 1. Updating Static HTML Spec Tables ===');

targetHtmlFiles.forEach(fileName => {
  const filePath = path.join(rootDir, fileName);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');

  // Match: <span class="spec-flag-icon">...</span><strong>SYMBOL_OR_NAME</strong>
  const regex = /<span class="spec-flag-icon">[^<]*<\/span>\s*<strong>([^<]+)<\/strong>/g;

  let count = 0;
  content = content.replace(regex, (match, rawSymbol) => {
    count++;
    const iconHtml = SymbolIcons.get(rawSymbol);
    return `${iconHtml}<strong>${rawSymbol}</strong>`;
  });

  // Also enhance workstation topbar if present
  // <div class="spike-chart-sym-badge">\s*<span class="spike-chart-sym-icon"><\/span>\s*<span>(FX|INDICES|METALS|COMMODITIES|SHARES|CRYPTO):\s*([A-Z0-9/]+)
  content = content.replace(/(<div class="spike-chart-sym-badge">\s*<span class="spike-chart-sym-icon">)(<\/span>\s*<span>(?:FX|INDICES|METALS|COMMODITIES|SHARES|CRYPTO):\s*([A-Z0-9/]+)[^<]*<\/span>)/g, (match, prefix, suffix, sym) => {
    const iconHtml = SymbolIcons.get(sym);
    return `${prefix}${iconHtml}${suffix}`;
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${fileName}: replaced ${count} symbol badges.`);
});

console.log('\n=== 2. Injecting symbol-icons.js into all 20 HTML files ===');

const allHtml = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

allHtml.forEach(fileName => {
  const filePath = path.join(rootDir, fileName);
  let content = fs.readFileSync(filePath, 'utf8');

  if (!content.includes('symbol-icons.js')) {
    // Inject right before main.js or before </body>
    if (content.includes('<script src="assets/js/main.js"></script>')) {
      content = content.replace(
        '<script src="assets/js/main.js"></script>',
        '<script src="assets/js/symbol-icons.js"></script>\n  <script src="assets/js/main.js"></script>'
      );
    } else if (content.includes('</body>')) {
      content = content.replace(
        '</body>',
        '  <script src="assets/js/symbol-icons.js"></script>\n</body>'
      );
    }
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Injected symbol-icons.js into ${fileName}`);
  } else {
    console.log(`Already has symbol-icons.js: ${fileName}`);
  }
});

console.log('\n=== 3. Updating calculator.js to show icon with pair badge ===');
const calcJsPath = path.join(rootDir, 'assets', 'js', 'calculator.js');
if (fs.existsSync(calcJsPath)) {
  let calcContent = fs.readFileSync(calcJsPath, 'utf8');

  // Enhance pairBadge display in recalculate()
  if (!calcContent.includes('SymbolIcons.get')) {
    calcContent = calcContent.replace(
      /const lotBadgeEl = document\.getElementById\('calc-lot-badge'\);/,
      `const lotBadgeEl = document.getElementById('calc-lot-badge');
    const pairBadgeEl = document.getElementById('calc-pair-badge');
    if (pairBadgeEl) {
      const icon = typeof SymbolIcons !== 'undefined' ? SymbolIcons.get(currentPair) : '';
      pairBadgeEl.innerHTML = (icon ? '<span style="display:inline-flex; vertical-align:middle; margin-right:6px;">' + icon + '</span>' : '') + (INSTRUMENTS[currentPair] ? INSTRUMENTS[currentPair].name.split(' ')[0] : currentPair);
    }`
    );
    fs.writeFileSync(calcJsPath, calcContent, 'utf8');
    console.log('Updated calculator.js to dynamically render pair icon in badge');
  }
}

console.log('\nAll done! Original icons successfully applied site-wide.');
