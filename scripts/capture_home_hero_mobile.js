const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9237;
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
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-hero-mob',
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

  // 1. iPhone 390x844 initial load
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await send('Page.navigate', { url: 'http://localhost:3000/index.html' });
  await sleep(1200);
  const shot390 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'home_hero_mob390_initial.png'), Buffer.from(shot390.data, 'base64'));
  console.log('Captured home_hero_mob390_initial.png');

  // 2. iPhone 375x812 initial load
  await send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 812,
    deviceScaleFactor: 2,
    mobile: true
  });
  await send('Page.navigate', { url: 'http://localhost:3000/index.html' });
  await sleep(800);
  const shot375 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'home_hero_mob375_initial.png'), Buffer.from(shot375.data, 'base64'));
  console.log('Captured home_hero_mob375_initial.png');

  // 3. iPhone SE 375x667 initial load
  await send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    mobile: true
  });
  await send('Page.navigate', { url: 'http://localhost:3000/index.html' });
  await sleep(800);
  const shotSE = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'home_hero_mobSE_initial.png'), Buffer.from(shotSE.data, 'base64'));
  console.log('Captured home_hero_mobSE_initial.png');

  // 4. Scroll down 400px on homepage to test compact sticky header
  await send('Runtime.evaluate', {
    expression: `window.scrollTo({ top: 400, behavior: 'instant' }); window.dispatchEvent(new Event('scroll'));`
  });
  await sleep(400);
  const shotHomeScrolled = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'header_home_mob_scrolled.png'), Buffer.from(shotHomeScrolled.data, 'base64'));
  console.log('Captured header_home_mob_scrolled.png');

  // 5. Test Subpage (platforms.html) initial and scrolled
  await send('Page.navigate', { url: 'http://localhost:3000/platforms.html' });
  await sleep(800);
  const shotSubTop = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'header_sub_mob_top.png'), Buffer.from(shotSubTop.data, 'base64'));
  console.log('Captured header_sub_mob_top.png');

  await send('Runtime.evaluate', {
    expression: `window.scrollTo({ top: 400, behavior: 'instant' }); window.dispatchEvent(new Event('scroll'));`
  });
  await sleep(400);
  const shotSubScrolled = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactDir, 'header_sub_mob_scrolled.png'), Buffer.from(shotSubScrolled.data, 'base64'));
  console.log('Captured header_sub_mob_scrolled.png');

  chromeProc.kill();
  process.exit(0);
}

run().catch(console.error);
