const { spawn } = require('child_process');
const http = require('http');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9231;

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function run() {
  const chromeProc = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-debug-plat4',
    'about:blank'
  ]);

  await sleep(1500);

  const targets = await fetchJson(`http://127.0.0.1:${PORT}/json`);
  const pageTarget = targets.find(t => t.type === 'page') || targets[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  let msgId = 1;
  const pending = new Map();
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(data.error);
      else resolve(data.result);
    }
  };

  await new Promise(r => ws.onopen = r);

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await send('Page.enable');
  await send('Runtime.enable');

  await send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 812,
    deviceScaleFactor: 2,
    mobile: true
  });

  await send('Page.navigate', { url: 'http://localhost:3000/platforms.html' });
  await sleep(1200);

  const evalRes = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const selectors = [
          'body',
          '#desktop',
          '#desktop .container-wide',
          '#desktop .platform-showcase-panel',
          '#desktop .platform-2col-grid',
          '#desktop .platform-feature-badge-list',
          '#desktop .platform-feature-badge',
          '#desktop .platform-specs-strip',
          '#desktop .terminal-window',
          '#desktop .terminal-header',
          '#desktop .dom-ladder-wrapper',
          '#desktop .dom-ladder-table',
          '#desktop .dom-inputs-row',
          '#desktop .dom-order-actions',
          '#desktop .btn-lg'
        ];
        return JSON.stringify(selectors.map(sel => {
          const el = document.querySelector(sel);
          if (!el) return { sel, exists: false };
          const rect = el.getBoundingClientRect();
          const computed = window.getComputedStyle(el);
          return {
            sel,
            exists: true,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
            computedWidth: computed.width,
            padding: computed.padding,
            margin: computed.margin,
            boxSizing: computed.boxSizing,
            overflow: computed.overflow
          };
        }));
      })()
    `,
    returnByValue: true
  });

  const parsed = JSON.parse(evalRes.result.value);
  console.log('--- Measured Elements on 375px mobile ---');
  parsed.forEach(p => {
    if (!p.exists) {
      console.log(`${p.sel}: NOT FOUND`);
    } else {
      console.log(`${p.sel}:`);
      console.log(`   rect: [left=${p.left}, right=${p.right}, width=${p.width}px, height=${p.height}px]`);
      console.log(`   scrollWidth: ${p.scrollWidth}px, clientWidth: ${p.clientWidth}px`);
      console.log(`   padding: ${p.padding}, margin: ${p.margin}, overflow: ${p.overflow}`);
    }
  });

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
