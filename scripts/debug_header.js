const http = require('http');
const { spawn } = require('child_process');

const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=9333',
  '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\chrome-debug-9333',
  'about:blank'
]);

setTimeout(async () => {
  const getJson = (url) => new Promise((res, rej) => http.get(url, r => {
    let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d)));
  }).on('error', rej));

  const tabs = await getJson('http://127.0.0.1:9333/json');
  const ws = new WebSocket(tabs[0].webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (m, p={}) => new Promise(r => {
    const cur = id++;
    const h = (e) => {
      const d = JSON.parse(e.data);
      if (d.id === cur) { ws.removeEventListener('message', h); r(d.result); }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: 'http://localhost:3000/platforms.html' });
  await new Promise(r => setTimeout(r, 1200));

  const evalRes = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('.header');
      const container = document.querySelector('.header-container');
      const logo = document.querySelector('.brand-logo');
      const actions = document.querySelector('.header-actions');
      const toggle = document.querySelector('.mobile-toggle');
      const login = document.querySelector('.btn-login');
      const search = document.querySelector('.btn-icon-search');
      return {
        windowWidth: window.innerWidth,
        headerWidth: header.offsetWidth,
        containerWidth: container.offsetWidth,
        logoRect: logo.getBoundingClientRect(),
        actionsRect: actions.getBoundingClientRect(),
        searchRect: search ? search.getBoundingClientRect() : null,
        loginRect: login ? login.getBoundingClientRect() : null,
        toggleRect: toggle ? toggle.getBoundingClientRect() : null,
        actionsChildren: Array.from(actions.children).map(c => ({
          tag: c.tagName,
          class: c.className,
          display: window.getComputedStyle(c).display,
          rect: c.getBoundingClientRect()
        }))
      };
    })()`,
    returnByValue: true
  });

  console.log(JSON.stringify(evalRes.result.value, null, 2));
  chromeProc.kill();
  process.exit(0);
}, 1500);
