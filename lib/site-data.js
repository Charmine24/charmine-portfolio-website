// lib/site-data.js: read the portfolio content from src/data.js in Node.js
//
// src/data.js is a normal browser script (it declares `const profile`,
// `const items`, ...). Instead of copying the content into a second file,
// Node runs it in a sandbox with the built-in vm module and picks out the
// values. So src/data.js stays the ONE place where the content lives.
const fs = require('fs/promises');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'src', 'data.js');

async function loadSiteData() {
  const code = await fs.readFile(DATA_FILE, 'utf8');
  const sandbox = {};
  vm.runInNewContext(`${code}\n;__out = { profile, experience, awards, itemTypes, items };`, sandbox, { filename: DATA_FILE });
  return sandbox.__out;
}

module.exports = { ROOT, loadSiteData };
