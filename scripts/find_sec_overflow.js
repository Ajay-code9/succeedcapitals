const { spawn } = require('child_process');
const http = require('http');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9234;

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
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-debug-plat7',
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

  for (const secId of ['#desktop', '#web', '#api']) {
    const evalRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const sec = document.querySelector('${secId}');
          const over = [];
          sec.querySelectorAll('*').forEach(el => {
            if (['SCRIPT', 'STYLE'].includes(el.tagName)) return;
            if (el.scrollWidth > 341 || el.offsetWidth > 341) {
              let tag = el.tagName.toLowerCase();
              let id = el.id ? '#' + el.id : '';
              let cls = el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '';
              over.push({
                el: tag + id + cls,
                scrollW: el.scrollWidth,
                offsetW: el.offsetWidth,
                clientW: el.clientWidth
              });
            }
          });
          return JSON.stringify(over);
        })()
      `,
      returnByValue: true
    });

    const parsed = JSON.parse(evalRes.result.value);
    console.log(`\n=== Over 341px in ${secId} (Total: ${parsed.length}) ===`);
    // Filter to unique or top distinct elements
    const seen = new Set();
    parsed.forEach(item => {
      if (!seen.has(item.el)) {
        seen.add(item.el);
        console.log(`  ${item.el} -> offsetW=${item.offsetW}px, scrollW=${item.scrollW}px`);
      }
    });
  }

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
