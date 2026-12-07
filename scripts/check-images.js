// scripts/check-images.js: find broken image links before they reach the website
//
//   npm run check        (or: node scripts/check-images.js)
//
// Collects every image path used by the site:
//   - src/data.js            (React version: photo, logos, thumbnails, galleries)
//   - js/projects-data.js    (one-page version: pop-up galleries)
//   - index.html             (one-page version: <img src="...">)
// then checks each file exists with fs, and prints a table of what is missing.
// Exit code 1 when something is missing, so it can also run in CI.
const fs = require('fs/promises');
const path = require('path');
const vm = require('vm');
const { ROOT, loadSiteData } = require('../lib/site-data');

const IMAGE = /\.(png|jpe?g|gif|svg|webp)$/i;

// Gather image paths, remembering where each one is used
async function collect() {
  const used = new Map(); // path -> Set of places
  const add = (p, where) => {
    if (typeof p !== 'string' || !IMAGE.test(p) || /^https?:/.test(p)) return;
    if (!used.has(p)) used.set(p, new Set());
    used.get(p).add(where);
  };

  // 1. src/data.js
  const { profile, experience, items } = await loadSiteData();
  add(profile.photo, 'src/data.js');
  experience.forEach((e) => add(e.logo, 'src/data.js'));
  items.forEach((i) => [i.thumb, ...(i.images || [])].forEach((p) => add(p, 'src/data.js')));

  // 2. js/projects-data.js (declares const PROJECT_DETAILS)
  const legacy = await fs.readFile(path.join(ROOT, 'js', 'projects-data.js'), 'utf8');
  const box = {};
  vm.runInNewContext(`${legacy}\n;__out = PROJECT_DETAILS;`, box);
  Object.values(box.__out).forEach((d) => (d.images || []).forEach((p) => add(p, 'js/projects-data.js')));

  // 3. index.html <img src="...">
  const html = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
  for (const m of html.matchAll(/<img[^>]+src="([^"]+)"/g)) add(m[1], 'index.html');

  return used;
}

async function exists(rel) {
  try {
    return (await fs.stat(path.join(ROOT, rel))).isFile();
  } catch {
    return false;
  }
}

async function main() {
  const used = await collect();
  const missing = [];
  let bytes = 0;
  for (const [rel, places] of used) {
    if (await exists(rel)) bytes += (await fs.stat(path.join(ROOT, rel))).size;
    else missing.push({ rel, places: [...places].join(', ') });
  }

  // Images in images/ that nothing uses (safe to delete, or forgotten?)
  const onDisk = [];
  for (const dir of ['images', 'images/details']) {
    for (const name of await fs.readdir(path.join(ROOT, dir))) {
      if (IMAGE.test(name)) onDisk.push(`${dir}/${name}`);
    }
  }
  const unused = onDisk.filter((p) => !used.has(p));

  console.log(`\nChecked ${used.size} image paths (${(bytes / 1024 / 1024).toFixed(1)} MB found on disk)\n`);
  if (missing.length) {
    const w = Math.max(...missing.map((m) => m.rel.length), 4);
    console.log(`❌ ${missing.length} missing:`);
    console.log('  ' + 'File'.padEnd(w) + '  Used in');
    console.log('  ' + '-'.repeat(w) + '  ' + '-'.repeat(20));
    missing.forEach((m) => console.log('  ' + m.rel.padEnd(w) + '  ' + m.places));
  } else {
    console.log('✅ Every image the site uses exists.');
  }
  if (unused.length) {
    console.log(`\nℹ️  ${unused.length} image(s) in images/ are not used anywhere:`);
    unused.forEach((p) => console.log('  ' + p));
  }
  console.log('');
  process.exitCode = missing.length ? 1 : 0;
}

main().catch((err) => {
  console.error('check-images failed:', err.message);
  process.exitCode = 1;
});
