const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9245;
const artifactDir = 'C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\9eb3e780-0833-444a-bded-826b43c3f430';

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
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-swap-verify',
    'about:blank'
  ]);

  await sleep(1500);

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

  // Mobile test: 390x844
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await send('Page.navigate', { url: 'http://localhost:3000/index.html' });
  await sleep(1200);

  // Scroll to instruments section on mobile
  await send('Runtime.evaluate', {
    expression: `
      const sec = document.querySelector('.section-instruments-light');
      sec ? sec.scrollIntoView({ behavior: 'instant', block: 'start' }) : null;
    `
  });
  await sleep(500);
  const shotMobInstruments = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'swap_mob_instruments.png'), Buffer.from(shotMobInstruments.data, 'base64'));
  console.log('Saved swap_mob_instruments.png');

  // Scroll to margin calculator on mobile
  await send('Runtime.evaluate', {
    expression: `
      const sec = document.querySelector('#margin-calculator');
      sec ? sec.scrollIntoView({ behavior: 'instant', block: 'start' }) : null;
    `
  });
  await sleep(500);
  const shotMobCalc = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'swap_mob_calc.png'), Buffer.from(shotMobCalc.data, 'base64'));
  console.log('Saved swap_mob_calc.png');

  chromeProc.kill();
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
