const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

async function test() {
  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9229',
    '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-s5',
    'about:blank'
  ]);
  await new Promise(r => setTimeout(r, 1500));
  const res = await new Promise(resolve => {
    http.get('http://127.0.0.1:9229/json', r => {
      let d = ''; r.on('data', c => d += c); r.on('end', () => resolve(JSON.parse(d)));
    });
  });
  const ws = new WebSocket(res[0].webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 1;
  const send = (method, params = {}) => new Promise(res => {
    const cur = id++;
    const handler = (e) => {
      const d = JSON.parse(e.data);
      if (d.id === cur) { ws.removeEventListener('message', handler); res(d.result); }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id: cur, method, params }));
  });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'http://localhost:3000/index.html' });
  await new Promise(r => setTimeout(r, 2000));

  // Scroll to proven-floating-safety-wrap
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector(".proven-floating-safety-wrap");
      if (el) el.scrollIntoView({ block: "center" });
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));

  const shotTransition = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('C:\\Users\\ASUS\\Desktop\\spike\\scripts\\s4_s5_transition.png', Buffer.from(shotTransition.data, 'base64'));
  console.log('Saved s4_s5_transition.png');

  // Scroll Section 3 into view
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector(".section-instruments-light");
      el.scrollIntoView({ block: "start" });
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));

  const shotS3 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('C:\\Users\\ASUS\\Desktop\\spike\\scripts\\s3_current.png', Buffer.from(shotS3.data, 'base64'));
  console.log('Saved s3_current.png');

  chrome.kill();
  process.exit(0);
}
test().catch(e => { console.error(e); process.exit(1); });
