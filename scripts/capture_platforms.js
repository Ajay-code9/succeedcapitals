const { execSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\9eb3e780-0833-444a-bded-826b43c3f430';

const targets = [
  { url: 'http://localhost:3000/platforms.html', name: 'platform_desk', w: 1440, h: 900 },
  { url: 'http://localhost:3000/platforms.html', name: 'platform_tab', w: 768, h: 1024 },
  { url: 'http://localhost:3000/platforms.html', name: 'platform_mob375', w: 375, h: 812 },
  { url: 'http://localhost:3000/platforms.html', name: 'platform_mob320', w: 320, h: 568 },
  { url: 'http://localhost:3000/platforms.html#desktop', name: 'platform_desktop_sec_mob', w: 375, h: 812 },
  { url: 'http://localhost:3000/platforms.html#comparison', name: 'platform_compare_sec_mob', w: 375, h: 812 }
];

for (const t of targets) {
  const outPath = path.join(artifactDir, `${t.name}.png`);
  const cmd = `"${chromePath}" --headless=new --screenshot="${outPath}" --window-size=${t.w},${t.h} --hide-scrollbars "${t.url}"`;
  try {
    execSync(cmd);
    console.log(`Saved ${t.name}`);
  } catch (err) {
    console.error(`Error ${t.name}:`, err.message);
  }
}
console.log('Done');
