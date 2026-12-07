// src/pages/Contact.jsx: "/contact"  React-controlled form (W13 Mon)
// - `form` state is the single source of truth for every field
// - ONE handleChange updates the right field using e.target.name
// - a valid submit logs the data to the console
// - Week 14: it is also POSTed to the Node.js server (server.js), which saves it
<<<<<<< HEAD
//   to data/messages.json. js/api.js points GitHub Pages at the hosted server;
//   if no server answers, the form falls back to the "open it in your email app" link.
=======
//   to data/messages.json. On GitHub Pages there is no server, so the form
//   falls back to the "open it in your email app" link, as before.
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
const INITIAL_FORM = { name: '', email: '', reason: '', source: '', message: '', consent: false };
const MAX_MESSAGE = 500;
const REASONS = ['Internship / job opportunity', 'Project collaboration', 'Event or speaking invite', 'Just saying hi'];
const REASON_LABELS = ['Internship / job', 'Collaboration', 'Event invite', 'Just saying hi'];
const SOURCES = ['LinkedIn', 'Nanyang Polytechnic', 'A CTF or cybersecurity event', 'GitHub', 'Other'];

function validateContact(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Name is required';
  else if (f.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
  if (!f.email.trim()) e.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Enter a valid email address';
  if (!f.reason) e.reason = 'Please choose a reason';
  if (!f.message.trim()) e.message = 'Message is required';
  else if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
  if (!f.consent) e.consent = 'Please tick this box so I can reply';
  return e;
}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [sentTo, setSentTo] = useState(null);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState('');

  const errors = validateContact(form);
  const errorFor = (field) => ((showAll || touched[field]) ? errors[field] : '');
  const requiredEmpty = !form.name.trim() || !form.email.trim() || !form.reason || !form.message.trim() || !form.consent;

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : name === 'message' ? value.slice(0, MAX_MESSAGE) : value;
    setForm((prev) => ({ ...prev, [name]: newValue }));   // computed property name
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

<<<<<<< HEAD
  // Week 14: send the message to the Node.js API (see js/api.js). Resolves to
  // the server's reply { id, receivedAt, ... }, or null when no server answers.
  const sendToServer = (data) => window.PortfolioApi.sendContact(data);
=======
  // Week 14: send the message to the Node.js API. Resolves to the saved id,
  // or null when there is no server (static hosting such as GitHub Pages).
  async function sendToServer(data) {
    let res;
    try {
      res = await fetch('api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    } catch {
      return null;                                         // offline / no server
    }
    if (res.status === 201) return (await res.json()).id;
    if (res.status === 400) {
      const body = await res.json().catch(() => ({}));
      throw new Error(Object.values(body.errors || {})[0] || body.error || 'The server rejected the message');
    }
    return null;                                           // 404/405 = static host, no API
  }
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4

  async function handleSubmit(e) {
    e.preventDefault();                                    // no page reload
    if (Object.keys(errors).length > 0) { setShowAll(true); return; }
    console.log('Contact form submitted:', form);          // homework requirement
    setSending(true);
    setServerError('');
    try {
<<<<<<< HEAD
      const reply = await sendToServer(form);
      setSentTo({ ...form, reply });
=======
      const savedId = await sendToServer(form);
      setSentTo({ ...form, savedId });
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
      setForm(INITIAL_FORM);
      setTouched({});
      setShowAll(false);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSending(false);
    }
  }

  const mailto = sentTo
    ? `mailto:${profile.email}?subject=${encodeURIComponent(`[Portfolio] ${sentTo.reason} — ${sentTo.name.trim()}`)}&body=${encodeURIComponent(sentTo.message.trim())}`
    : '';

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="prompt">root@charmine : ~#</div>
        <h1 className="sec">ls Contacts/</h1>
        <h5>Find me on:</h5>
        <div className="contact-list">
          <a className="contact-row" href={profile.linkedin} target="_blank" rel="noopener">
            <div className="icon">in</div>
            <div><small>LinkedIn</small>{profile.linkedin}</div>
          </a>
          <a className="contact-row" href={`mailto:${profile.email}`}>
            <div className="icon">@</div>
            <div><small>Mail</small>{profile.email}</div>
          </a>
        </div>

        <h5 className="contact-or">…or send me a message:</h5>
        <div className="contact-form-wrap">
          {sentTo ? (
            <div className="cf-success" role="status">
              <p className="cf-success-prompt">root@charmine : ~# echo $STATUS</p>
              <h3>Thank you, {sentTo.name.trim()}! ✅</h3>
<<<<<<< HEAD
              {sentTo.reply
                ? <p>The Node.js server ({sentTo.reply.node}) saved your message as #{sentTo.reply.id} at {new Date(sentTo.reply.receivedAt).toLocaleString()}. I'll reply to {sentTo.email.trim()} soon. <a href={window.PortfolioApi.url('messages')} target="_blank" rel="noopener">See it in /api/messages</a></p>
=======
              {sentTo.savedId
                ? <p>The Node.js server saved your message (#{sentTo.savedId}). I'll reply to {sentTo.email.trim()} soon.</p>
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
                : <p>Your message was logged to the browser console. To send it to my inbox, <a href={mailto}>open it in your email app</a>.</p>}
              <button className="btn" type="button" onClick={() => setSentTo(null)}>./send_another</button>
            </div>
          ) : (
            <form className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="cf-titlebar" aria-hidden="true"><span>~/contact/send_message.sh</span></div>

              <div className="cf-field">
                <label htmlFor="cfName">name <span className="req">*</span></label>
                <input id="cfName" name="name" type="text" autoComplete="name" placeholder="Your name"
                  value={form.name} onChange={handleChange} className={errorFor('name') ? 'invalid' : ''} aria-invalid={Boolean(errorFor('name'))} />
                <p className="cf-error" aria-live="polite">{errorFor('name')}</p>
              </div>

              <div className="cf-field">
                <label htmlFor="cfEmail">email <span className="req">*</span></label>
                <input id="cfEmail" name="email" type="email" autoComplete="email" placeholder="you@example.com"
                  value={form.email} onChange={handleChange} className={errorFor('email') ? 'invalid' : ''} aria-invalid={Boolean(errorFor('email'))} />
                <p className="cf-error" aria-live="polite">{errorFor('email')}</p>
              </div>

              <fieldset className="cf-field cf-radios">
                <legend>reason <span className="req">*</span></legend>
                {REASONS.map((reason, i) => (
                  <label key={reason}>
                    <input type="radio" name="reason" value={reason} checked={form.reason === reason} onChange={handleChange} /> {REASON_LABELS[i]}
                  </label>
                ))}
                <p className="cf-error" aria-live="polite">{errorFor('reason')}</p>
              </fieldset>

              <div className="cf-field">
                <label htmlFor="cfSource">how did you find me?</label>
                <select id="cfSource" name="source" value={form.source} onChange={handleChange}>
                  <option value="">— Select (optional) —</option>
                  {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="cf-field">
                <label htmlFor="cfMessage">message <span className="req">*</span></label>
                <textarea id="cfMessage" name="message" rows="5" placeholder="What would you like to talk about?"
                  value={form.message} onChange={handleChange} className={errorFor('message') ? 'invalid' : ''} aria-invalid={Boolean(errorFor('message'))}></textarea>
                <div className="cf-meta">
                  <p className="cf-error" aria-live="polite">{errorFor('message')}</p>
                  <span className={MAX_MESSAGE - form.message.length < 50 ? 'cf-count near-limit' : 'cf-count'}>{form.message.length} / {MAX_MESSAGE}</span>
                </div>
              </div>

              <label className="cf-check">
                <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} />
                I agree that Charmine may reply to me at this email address. <span className="req">*</span>
              </label>
              <p className="cf-error" aria-live="polite">{errorFor('consent')}</p>

<<<<<<< HEAD
              <button className="btn cf-submit" type="submit" disabled={requiredEmpty || sending}>{sending ? './sending… (the server may take a minute to wake up)' : './send_message'}</button>
=======
              <button className="btn cf-submit" type="submit" disabled={requiredEmpty || sending}>{sending ? './sending…' : './send_message'}</button>
>>>>>>> 774a40979a1699d9dd6563d4c63f2faa926de8d4
              {requiredEmpty && <p className="cf-hint">Fill in all required (*) fields to enable sending.</p>}
              {serverError && <p className="cf-error" role="alert">{serverError}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
