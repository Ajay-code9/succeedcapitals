const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const errors = [];
const parsed = new Map();
const visited = new Set();
function readPage(file) {
  if (!parsed.has(file)) {
    const source = fs.readFileSync(file, 'utf8');
    parsed.set(file, { source, ids: new Set([...source.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1])) });
  }
  return parsed.get(file);
}
function resolveLocal(value, file) {
  value = value.trim().replace(/&amp;/g, '&');
  if (!value || /^(?:[a-z]+:|\/\/|#)/i.test(value)) return null;
  const clean = decodeURIComponent(value.split(/[?#]/)[0]);
  if (!clean || clean.includes('${')) return null;
  if (clean.startsWith('/')) return path.resolve(root, '.' + clean);
  if (/^(assets|public)\//.test(clean)) return path.resolve(root, clean);
  return path.resolve(path.dirname(file), clean);
}
function inspect(file) {
  if (visited.has(file)) return;
  visited.add(file);
  if (!fs.existsSync(file)) { errors.push('Missing file: ' + path.relative(root, file)); return; }
  if (!/\.(html|css|js)$/.test(file)) return;
  const source = fs.readFileSync(file, 'utf8');
  const refs = [...source.matchAll(/(?:src|href|poster)=["']([^"']+)["']/g)].map(m => m[1]);
  refs.push(...[...source.matchAll(/url\(["']?([^\)"']+)/g)].map(m => m[1]));
  refs.push(...[...source.matchAll(/@import\s+["']([^"']+)/g)].map(m => m[1]));
  for (const match of source.matchAll(/srcset=["']([^"']+)["']/g)) refs.push(...match[1].split(',').map(x => x.trim().split(/\s+/)[0]));
  refs.push(...[...source.matchAll(/["']((?:assets|public)\/[^"']+\.(?:html|css|js|svg|png|jpg|webp))["']/g)].map(m => m[1]));
  for (const ref of refs) {
    const target = resolveLocal(ref, file);
    if (target) inspect(target);
    if (file.endsWith('.html') && ref.includes('#') && !/^(https?:|mailto:|tel:)/.test(ref)) {
      const [name, fragment] = ref.split('#');
      if (fragment) {
        const page = name ? resolveLocal(name, file) : file;
        if (page && fs.existsSync(page) && page.endsWith('.html') && !readPage(page).ids.has(fragment)) errors.push('Missing section: ' + path.relative(root, file) + ' -> ' + ref);
      }
    }
  }
}
for (const name of pages) inspect(path.join(root, name));
for (const name of fs.readdirSync(path.join(root, 'assets/js')).filter(n => n.endsWith('.js'))) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, 'assets/js', name)], { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) errors.push(result.stderr);
}
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exitCode = 1; }
else console.log(`Verified ${pages.length} HTML pages, ${visited.size} local references and all site JavaScript files.`);