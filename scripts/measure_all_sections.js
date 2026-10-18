const { spawn } = require('child_process');
const http = require('http');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9233;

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
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-debug-plat6',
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
        const sections = ['#desktop', '#web', '#mobile', '#api', '#comparison', '#downloads', '#faq'];
        return JSON.stringify(sections.map(id => {
          const sec = document.querySelector(id);
          if (!sec) return { id, exists: false };
          const panel = sec.querySelector('.platform-showcase-panel');
          const grid = sec.querySelector('.platform-2col-grid');
          return {
            id,
            secScrollW: sec.scrollWidth,
            secClientW: sec.clientWidth,
            panelScrollW: panel ? panel.scrollWidth : null,
            panelClientW: panel ? panel.clientWidth : null,
            gridScrollW: grid ? grid.scrollWidth : null,
            gridClientW: grid ? grid.clientWidth : null,
          };
        }));
      })()
    `,
    returnByValue: true
  });

  const parsed = JSON.parse(evalRes.result.value);
  console.log('--- Platform Sections ScrollWidth vs ClientWidth (375px mobile) ---');
  parsed.forEach(p => {
    console.log(`${p.id}:`);
    console.log(`   section: scrollW=${p.secScrollW}px, clientW=${p.secClientW}px (Diff: +${p.secScrollW - p.secClientW}px)`);
    if (p.panelScrollW !== null) {
      console.log(`   panel: scrollW=${p.panelScrollW}px, clientW=${p.panelClientW}px (Diff: +${p.panelScrollW - p.panelClientW}px)`);
    }
    if (p.gridScrollW !== null) {
      console.log(`   grid: scrollW=${p.gridScrollW}px, clientW=${p.gridClientW}px (Diff: +${p.gridScrollW - p.gridClientW}px)`);
    }
  });

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
