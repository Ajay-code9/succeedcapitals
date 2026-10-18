const { spawn } = require('child_process');
const http = require('http');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9230;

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
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-debug-plat3',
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

  const widths = [375];

  for (const w of widths) {
    console.log(`\n================ Testing Width: ${w}px ================`);
    await send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true
    });

    await send('Page.navigate', { url: 'http://localhost:3000/platforms.html' });
    await sleep(1200);

    const evalRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const docWidth = document.documentElement.clientWidth;
          const overflowing = [];
          const all = document.querySelectorAll('main *');
          for (const el of all) {
            if (['SCRIPT', 'STYLE', 'HEAD', 'META', 'TITLE', 'LINK', 'NOSCRIPT'].includes(el.tagName)) continue;
            const rect = el.getBoundingClientRect();
            if (rect.right > docWidth + 1.5 || rect.width > docWidth + 1.5) {
              let tag = el.tagName.toLowerCase();
              let id = el.id ? '#' + el.id : '';
              let cls = el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '';
              let pCls = '';
              if (el.parentElement) {
                const c = el.parentElement.className;
                pCls = typeof c === 'string' ? c : (c && c.baseVal ? c.baseVal : '');
              }
              overflowing.push({
                el: tag + id + cls,
                w: Math.round(rect.width),
                right: Math.round(rect.right),
                excess: Math.round(rect.right - docWidth),
                parent: el.parentElement ? (el.parentElement.tagName.toLowerCase() + (el.parentElement.id ? '#' + el.parentElement.id : '') + (pCls ? '.' + pCls.trim().split(/\\s+/)[0] : '')) : null
              });
            }
          }
          overflowing.sort((a, b) => b.excess - a.excess);
          return JSON.stringify({
            docWidth,
            count: overflowing.length,
            items: overflowing.slice(0, 40)
          });
        })()
      `,
      returnByValue: true
    });

    if (!evalRes.result || evalRes.exceptionDetails) {
      console.error('Eval error:', evalRes.exceptionDetails || evalRes);
      return;
    }
    const parsed = JSON.parse(evalRes.result.value);
    console.log(`Doc width: ${parsed.docWidth}px, total overflowing elements: ${parsed.count}`);
    parsed.items.forEach((it, i) => {
      console.log(`  #${i+1}: ${it.el} [parent: ${it.parent}] (w: ${it.w}px, right: ${it.right}px, excess: +${it.excess}px)`);
    });
  }

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
