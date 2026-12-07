// server.js: a small Node.js server for the portfolio (Week 14)
//
//   npm install                 installs dotenv
//   cp .env.example .env        (Windows: copy .env.example .env)
//   npm start                   then open http://localhost:3000
//
// It does two jobs with only built-in modules (http, fs, path) plus dotenv:
//   1. Serves the website files (index.html, spa.html, css/, images/ ...)
//   2. A small JSON API that the React version (spa.html) uses when it is here:
//        GET  /api/health         server status (shown in the footer)
//        GET  /api/profile        name, email, links
//        GET  /api/projects       every project/event   (?type=project|contributed|attended)
//        GET  /api/projects/:id   one project/event, or 404
//        POST /api/contact        saves a contact-form message to data/messages.json
<<<<<<< HEAD
//        GET  /api/messages       the saved messages (id, name, reason, time only: no emails)
// GitHub Pages cannot run Node.js, so the copy of this server hosted on Render
// (render.yaml) answers the API for the GitHub Pages site too. CORS below allows it.
=======
// GitHub Pages cannot run Node.js, so there the site works exactly as before.
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
require('dotenv').config({ quiet: true }); // load .env first, before reading process.env

const http = require('http');
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const { ROOT, loadSiteData } = require('./lib/site-data');

const PORT = Number(process.env.PORT) || 3000;
const MESSAGES_FILE = path.join(ROOT, 'data', 'messages.json');
const MAX_BODY = 10 * 1024; // 10 KB is plenty for a contact message
<<<<<<< HEAD
// Websites on other origins that may call the API (the GitHub Pages copy of the site)
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://charmine24.github.io')
  .split(',').map((o) => o.trim()).filter(Boolean);
=======
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jsx': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf'
};

// Files and folders the browser must never get
<<<<<<< HEAD
const PRIVATE = /^(\.|node_modules$|data$|lib$|scripts$|server\.js$|render\.yaml$|package(-lock)?\.json$)/;

// ---------------------------------------------------------------- helpers
// CORS: let the allowed origins read API responses (the browser checks this header)
function setCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
}

=======
const PRIVATE = /^(\.|node_modules$|data$|lib$|scripts$|server\.js$|package(-lock)?\.json$)/;

// ---------------------------------------------------------------- helpers
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
// Every response goes through one of these, so the status is set exactly once
function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': MIME['.json'], 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(body, null, 2));
}

function sendNotFoundPage(res) {
  res.writeHead(404, { 'Content-Type': MIME['.html'] });
  res.end(`<!DOCTYPE html><meta charset="utf-8"><title>404 | Charmine Yang</title>
<link rel="stylesheet" href="/css/style.css"><link rel="stylesheet" href="/css/spa.css">
<p class="boot"><strong>root@charmine:~$</strong> cd: no such file or directory<br><br><a href="/">cd ~ (home)</a></p>`);
}

// Read the request body as JSON, with a size limit
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    let tooBig = false;
    req.on('data', (chunk) => {
      if (tooBig) return; // keep draining, but stop collecting
      body += chunk;
      if (body.length > MAX_BODY) {
        tooBig = true;
        reject(Object.assign(new Error('Message is too large'), { status: 413 }));
      }
    });
    req.on('end', () => {
      if (tooBig) return;
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(Object.assign(new Error('Body must be valid JSON'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

// Same rules as validateContact() in src/pages/Contact.jsx: never trust the browser alone
function validateContact(f) {
  const errors = {};
  const text = (v) => (typeof v === 'string' ? v.trim() : '');
  if (text(f.name).length < 2) errors.name = 'Name must be at least 2 characters';
  if (!/^\S+@\S+\.\S+$/.test(text(f.email))) errors.email = 'Enter a valid email address';
  if (!text(f.reason)) errors.reason = 'Please choose a reason';
  if (text(f.message).length < 10) errors.message = 'Message must be at least 10 characters';
  if (text(f.message).length > 500) errors.message = 'Message must be 500 characters or fewer';
  if (f.consent !== true) errors.consent = 'Consent is required';
  return errors;
}

<<<<<<< HEAD
// Read data/messages.json (an array); no file yet means no messages
async function readMessages() {
  try {
    return JSON.parse(await fsp.readFile(MESSAGES_FILE, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];   // no file yet is fine; anything else is a real error
    throw err;
  }
}

// Append one message to data/messages.json, creating the folder and file if needed
async function saveMessage(entry) {
  await fsp.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
  const messages = await readMessages();
=======
// Append one message to data/messages.json (an array), creating the file if needed
async function saveMessage(entry) {
  await fsp.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
  let messages = [];
  try {
    messages = JSON.parse(await fsp.readFile(MESSAGES_FILE, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err; // no file yet is fine; anything else is a real error
  }
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
  const saved = { id: messages.length + 1, receivedAt: new Date().toISOString(), ...entry };
  messages.push(saved);
  await fsp.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2) + '\n', 'utf8');
  return saved;
}

// ---------------------------------------------------------------- API routes
async function handleApi(req, res, pathname, query) {
  if (req.method === 'GET' && pathname === '/api/health') {
<<<<<<< HEAD
    const messages = await readMessages();
    return sendJson(res, 200, { status: 'ok', node: process.version, uptimeSeconds: Math.round(process.uptime()), messagesSaved: messages.length });
  }

  if (req.method === 'GET' && pathname === '/api/messages') {
    // Public proof that messages arrive, without anyone's email address or message text
    const messages = await readMessages();
    return sendJson(res, 200, {
      count: messages.length,
      messages: messages.map(({ id, name, reason, receivedAt, message }) => ({ id, name, reason, receivedAt, messageLength: message.length }))
    });
=======
    return sendJson(res, 200, { status: 'ok', node: process.version, uptimeSeconds: Math.round(process.uptime()) });
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
  }

  if (req.method === 'GET' && pathname === '/api/profile') {
    const { profile } = await loadSiteData();
    return sendJson(res, 200, { name: profile.name, email: profile.email, linkedin: profile.linkedin, resume: profile.resume, intro: profile.intro });
  }

  if (req.method === 'GET' && pathname === '/api/projects') {
    const { items, itemTypes } = await loadSiteData();
    const type = query.get('type');
    if (type && !itemTypes.some((t) => t.key === type)) {
      return sendJson(res, 400, { error: `Unknown type "${type}". Use one of: ${itemTypes.map((t) => t.key).join(', ')}` });
    }
    const list = items.filter((i) => !type || i.type === type).map(({ id, type: t, title, tags, thumb }) => ({ id, type: t, title, tags, thumb }));
    return sendJson(res, 200, { count: list.length, items: list });
  }

  const match = /^\/api\/projects\/([\w-]+)$/.exec(pathname);
  if (req.method === 'GET' && match) {
    const { items } = await loadSiteData();
    const item = items.find((i) => i.id === match[1]);
    return item ? sendJson(res, 200, item) : sendJson(res, 404, { error: `No project with id "${match[1]}"` });
  }

  if (pathname === '/api/contact') {
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST' });
    const body = await readJsonBody(req);
    const errors = validateContact(body);
    if (Object.keys(errors).length) return sendJson(res, 400, { error: 'Validation failed', errors });
    const saved = await saveMessage({
      name: body.name.trim(),
      email: body.email.trim(),
      reason: body.reason.trim(),
      source: typeof body.source === 'string' ? body.source.trim() : '',
      message: body.message.trim()
    });
    console.log(`New message #${saved.id} from ${saved.name}`);
<<<<<<< HEAD
    return sendJson(res, 201, { ok: true, id: saved.id, receivedAt: saved.receivedAt, savedTo: 'data/messages.json', node: process.version });
=======
    return sendJson(res, 201, { ok: true, id: saved.id });
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
  }

  return sendJson(res, 404, { error: 'Unknown API route' });
}

// ---------------------------------------------------------------- static files
async function serveFile(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }
  let rel;
  try {
    rel = decodeURIComponent(pathname).replace(/^\/+/, '');
  } catch {
    return sendNotFoundPage(res); // malformed %-encoding
  }
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';

  // path.resolve + startsWith blocks tricks like /../../secret.txt
  const file = path.resolve(ROOT, rel);
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.test(path.relative(ROOT, file).split(path.sep)[0])) {
    return sendNotFoundPage(res);
  }

  let stat;
  try {
    stat = await fsp.stat(file);
  } catch {
    return sendNotFoundPage(res);
  }
  if (!stat.isFile()) return sendNotFoundPage(res);

  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': stat.size,
    'X-Content-Type-Options': 'nosniff'
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res); // stream it: big images are never loaded fully into memory
}

// ---------------------------------------------------------------- server
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  console.log(new Date().toLocaleTimeString(), req.method, url.pathname);
  try {
<<<<<<< HEAD
    if (url.pathname.startsWith('/api/')) {
      setCors(req, res);
      if (req.method === 'OPTIONS') {
        // CORS preflight: the browser asks before it POSTs JSON from another origin
        res.writeHead(204, { 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' });
        return res.end();
      }
      await handleApi(req, res, url.pathname, url.searchParams);
    } else {
      await serveFile(req, res, url.pathname);
    }
=======
    if (url.pathname.startsWith('/api/')) await handleApi(req, res, url.pathname, url.searchParams);
    else await serveFile(req, res, url.pathname);
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
  } catch (err) {
    // One bad request must never crash the whole server
    console.error('Error:', err.message);
    if (!res.headersSent) sendJson(res, err.status || 500, { error: err.status ? err.message : 'Internal Server Error' });
    else res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
  console.log(`  React version: http://localhost:${PORT}/spa.html`);
  console.log(`  API:           http://localhost:${PORT}/api/projects`);
});
