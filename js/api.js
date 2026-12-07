/* --------------------------------------------------------------------------
   js/api.js: where the Node.js API (server.js) lives (Week 14)

   - When server.js serves the site (npm start, or the copy hosted on Render),
     the API is on the same origin: /api/...
   - GitHub Pages only serves files and cannot run Node.js, so there the
     pages call the hosted server instead. server.js allows this with CORS.

   Used by js/main.js (contact form + status badge) and by the React version
   (src/Layout.jsx and src/pages/Contact.jsx).
   -------------------------------------------------------------------------- */
(function () {
  // The Node.js server deployed from render.yaml (change this if Render gave
  // the service a different address)
  const HOSTED_SERVER = 'https://charmine-portfolio-website.onrender.com';

  const staticHost = location.hostname.endsWith('github.io') || location.protocol === 'file:';
  const base = staticHost ? HOSTED_SERVER : '';

  // fetch() with a time limit. The free Render server sleeps when nobody uses
  // it and needs up to about a minute to wake up, so the limit is generous.
  async function request(path, options = {}, timeoutMs = 75000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(base + '/api/' + path, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  window.PortfolioApi = {
    base,
    url: (path) => base + '/api/' + path,
    request,

    // { status, node, uptimeSeconds, messagesSaved } or null when no server answers
    async health(timeoutMs) {
      try {
        const res = await request('health', {}, timeoutMs);
        const data = res.ok ? await res.json() : null;
        return data && data.status === 'ok' ? data : null;
      } catch {
        return null;
      }
    },

    // POST a contact message. Resolves to the server's reply ({ ok, id, receivedAt, ... }),
    // throws an Error with the server's message for a 400, or resolves to null when no server answers
    async sendContact(message) {
      let res;
      try {
        res = await request('contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(message)
        });
      } catch {
        return null;                               // offline, blocked or timed out
      }
      const body = await res.json().catch(() => ({}));
      if (res.status === 201) return body;
      if (res.status === 400) throw new Error(Object.values(body.errors || {})[0] || body.error || 'The server rejected the message');
      return null;                                 // 404/405: a static host with no API
    },

    formatUptime(seconds) {
      if (seconds < 60) return `${seconds}s`;
      if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
      return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
    }
  };
})();
