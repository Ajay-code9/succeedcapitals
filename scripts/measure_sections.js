const { spawn } = require('child_process');
const http = require('http');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9250;

function sleep(ms) {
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
    '--window-size=375,812',
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-measure-p',
    'about:blank'
  ]);

  await sleep(1800);

  const targets = await fetchJson(`http://127.0.0.1:${PORT}/json`);
  const ws = new WebSocket(targets[0].webSocketDebuggerUrl);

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

  const loadPromise = new Promise(resolve => {
    const handler = (event) => {
      const d = JSON.parse(event.data);
      if (d.method === 'Page.loadEventFired') {
        ws.removeEventListener('message', handler);
        resolve();
      }
    };
    ws.addEventListener('message', handler);
  });

  await send('Page.navigate', { url: 'http://localhost:3000/platforms.html' });
  await loadPromise;
  await sleep(1000);

  const res = await send('Runtime.evaluate', {
    expression: `(() => {
      const sections = ['desktop', 'web', 'mobile', 'api', 'comparison', 'downloads', 'faq'];
      const details = [];

      for (const sId of sections) {
        const sec = document.getElementById(sId);
        if (!sec) continue;
        const panel = sec.querySelector('.platform-showcase-panel');
        const grid = sec.querySelector('.platform-2col-grid');
        const term = sec.querySelector('.terminal-window, .phone-mockup-wrapper, .api-code-window, .matrix-table-container, .download-hub-grid');
        
        details.push({
          section: sId,
          sectionWidth: sec ? Math.round(sec.getBoundingClientRect().width) : 0,
          panelWidth: panel ? Math.round(panel.getBoundingClientRect().width) : 0,
          gridWidth: grid ? Math.round(grid.getBoundingClientRect().width) : 0,
          childWidth: term ? Math.round(term.getBoundingClientRect().width) : 0,
          childTag: term ? String(term.className?.baseVal || term.className || '').slice(0, 30) : ''
        });
      }

      // Check all elements wider than 375px
      const bigElements = [];
      document.querySelectorAll('*').forEach(el => {
        if (['HTML', 'BODY', 'SCRIPT', 'STYLE', 'HEAD', 'META', 'TITLE', 'LINK'].includes(el.tagName)) return;
        const r = el.getBoundingClientRect();
        if (r.width > 375.5) {
          const cls = typeof el.className === 'string' ? el.className : (el.className?.baseVal || '');
          bigElements.push({
            tag: el.tagName.toLowerCase(),
            class: cls.slice(0, 40),
            id: el.id || '',
            width: Math.round(r.width),
            right: Math.round(r.right)
          });
        }
      });

      return {
        viewportWidth: window.innerWidth,
        sections: details,
        bigElementsCount: bigElements.length,
        topBigElements: bigElements.sort((a,b) => b.width - a.width).slice(0, 20)
      };
    })()`,
    returnByValue: true
  });

  console.log(JSON.stringify(res, null, 2));

  chromeProc.kill();
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
