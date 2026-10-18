const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9230;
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
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-multi-s5',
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

  const viewports = [
    { name: 's5_1920x1080', w: 1920, h: 1080, mobile: false },
    { name: 's5_1680x1050', w: 1680, h: 1050, mobile: false },
    { name: 's5_1440x900',  w: 1440, h: 900,  mobile: false },
    { name: 's5_1366x768',  w: 1366, h: 768,  mobile: false },
    { name: 's5_1024x768',  w: 1024, h: 768,  mobile: false },
    { name: 's5_768x1024',  w: 768,  h: 1024, mobile: false },
    { name: 's5_375x812',   w: 375,  h: 812,  mobile: true }
  ];

  for (const v of viewports) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: v.w,
      height: v.h,
      deviceScaleFactor: 1,
      mobile: v.mobile
    });
    await send('Page.navigate', { url: 'http://localhost:3000/index.html' });
    await sleep(1500);

    // Scroll to #platforms
    await send('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById("platforms");
        if (el) el.scrollIntoView({ block: "start" });
      })()`
    });
    await sleep(600);

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, `${v.name}.png`), Buffer.from(shot.data, 'base64'));
    console.log(`Captured ${v.name}`);
  }

  chromeProc.kill();
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
