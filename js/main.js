/* ==========================================================================
   Charmine Yang — Portfolio
   main.js
   --------------------------------------------------------------------------
   1. Image placeholders   – shows the expected file name if an image is missing
   2. Typing effect        – "I'm passionate about ..." rotating words
   3. Project/event tabs   – switches between the three card grids
   4. Scroll reveal        – fades/slides elements in as they enter the viewport
   5. Timeline progress    – fills the centre line of the timeline on scroll
   6. Detail modal         – pop-up with image gallery + text for each card,
                             content comes from js/projects-data.js
   7. Contact form         – controlled-form pattern: one state object,
                             one change handler, validation, live char count;
                             sends the message to the Node.js server (Week 14)
   8. Server status        – asks the Node.js server for /api/health (Week 14)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initImagePlaceholders();
  initTypingEffect();
  initProjectExplorer();
  initScrollReveal();
  initTimelineProgress();
  initDetailModal();
  initContactForm();
  initServerStatus();
});


/* --------------------------------------------------------------------------
   1. Image placeholders
   Replaces any image that fails to load with a striped box showing its path,
   so it is obvious which file still needs to be added to /images.
   -------------------------------------------------------------------------- */
function toPlaceholder(img) {
  const box = document.createElement('div');
  box.className = `ph ${img.className}`.trim();
  box.innerHTML = `<span>&#128247;</span><code>${img.getAttribute('src')}</code>`;
  img.replaceWith(box);
}

// Swap the image for a placeholder if it is (or becomes) broken
function watchImage(img) {
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
    toPlaceholder(img);
  } else {
    img.addEventListener('error', () => toPlaceholder(img), { once: true });
  }
}

function initImagePlaceholders() {
  // Skip the lightbox image, which starts with no src
  document.querySelectorAll('img:not(#lightboxImg)').forEach(watchImage);
}


/* --------------------------------------------------------------------------
   2. Typing effect
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const target = document.getElementById('typed');
  if (!target) return;

  const words = ['cybersecurity.', 'networking.', 'Python.', 'database security.'];
  const TYPE_SPEED = 90;     // ms per character typed
  const DELETE_SPEED = 45;   // ms per character deleted
  const HOLD_TIME = 1400;    // ms to pause on a full word
  const NEXT_DELAY = 300;    // ms before typing the next word

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = words[wordIndex];
    target.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex++;
      setTimeout(tick, TYPE_SPEED);
    } else if (!deleting) {
      deleting = true;
      setTimeout(tick, HOLD_TIME);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(tick, DELETE_SPEED);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(tick, NEXT_DELAY);
    }
  };

  tick();
}


/* --------------------------------------------------------------------------
   3. Project / event explorer
   This keeps the portfolio framework-free while applying React ideas:
   state, props, functional components, list rendering and conditional UI.
   -------------------------------------------------------------------------- */
function initProjectExplorer() {
  const tabs = document.querySelectorAll('.tab');
  const grids = document.querySelectorAll('.grid');
  const searchInput = document.getElementById('projectSearch');
  const resetButton = document.getElementById('filterReset');
  const tagFilters = document.getElementById('tagFilters');
  const status = document.getElementById('filterStatus');
  if (!tabs.length || !grids.length || !searchInput || !resetButton || !tagFilters || !status) return;

  const initialTab = document.querySelector('.tab.active');
  const state = {
    activeTab: initialTab ? initialTab.dataset.tab : tabs[0].dataset.tab,
    query: '',
    tag: 'all'
  };

  const createTagButton = (tag, selected) => {
    const button = document.createElement('button');
    button.className = 'tag-filter';
    button.type = 'button';
    button.textContent = tag === 'all' ? 'All skills' : tag;
    button.dataset.tag = tag;
    button.setAttribute('aria-pressed', String(selected));
    if (selected) button.classList.add('selected');
    return button;
  };

  const allTags = [...document.querySelectorAll('.tags span')]
    .map((tag) => tag.textContent.trim())
    .filter(Boolean);
  [...new Set(allTags)].sort().forEach((tag) => {
    tagFilters.appendChild(createTagButton(tag, false));
  });
  tagFilters.prepend(createTagButton('all', true));

  const render = () => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.tab === state.activeTab;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });

    grids.forEach((grid) => { grid.hidden = grid.id !== state.activeTab; });
    const activeGrid = document.getElementById(state.activeTab);
    const cards = [...activeGrid.querySelectorAll('.item')];
    const query = state.query.toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const searchableText = card.textContent.toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      const matchesTag = state.tag === 'all' || searchableText.includes(state.tag.toLowerCase());
      const visible = matchesQuery && matchesTag;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });

    let emptyState = activeGrid.querySelector('.empty-state');
    if (visibleCount === 0) {
      if (!emptyState) {
        emptyState = document.createElement('p');
        emptyState.className = 'empty-state';
        activeGrid.appendChild(emptyState);
      }
      emptyState.textContent = 'No matching work found. Try another search or clear the filters.';
    } else if (emptyState) {
      emptyState.remove();
    }

    tagFilters.querySelectorAll('.tag-filter').forEach((button) => {
      const selected = button.dataset.tag === state.tag;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    status.textContent = `showing ${visibleCount} of ${cards.length} ${cards.length === 1 ? 'entry' : 'entries'}`;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeTab = tab.dataset.tab;
      render();
      const grid = document.getElementById(state.activeTab);
      grid.querySelectorAll('.item:not([hidden])').forEach((card, i) => {
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = `pop .5s ease ${i * 0.05}s both`;
      });
    });
  });

  searchInput.addEventListener('input', (event) => {
    state.query = event.target.value.trim();
    render();
  });

  tagFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.tag-filter');
    if (!button) return;
    state.tag = button.dataset.tag;
    render();
  });

  resetButton.addEventListener('click', () => {
    state.query = '';
    state.tag = 'all';
    searchInput.value = '';
    render();
    searchInput.focus();
  });

  render();
}


/* --------------------------------------------------------------------------
   4. Scroll reveal
   Adds .in to every .reveal element once it is 15% visible.
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');

  // Fallback for very old browsers: just show everything
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((el) => observer.observe(el));
}


/* --------------------------------------------------------------------------
   5. Timeline progress line
   The glowing line grows to follow a point 60% down the viewport.
   -------------------------------------------------------------------------- */
function initTimelineProgress() {
  const timeline = document.getElementById('timeline');
  const fill = document.getElementById('tlFill');
  if (!timeline || !fill) return;

  let ticking = false;

  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const marker = window.innerHeight * 0.6;
    const progress = Math.min(Math.max((marker - rect.top) / rect.height, 0), 1);
    fill.style.height = `${progress * rect.height}px`;
    ticking = false;
  };

  // Throttle with requestAnimationFrame for smooth scrolling
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}


/* --------------------------------------------------------------------------
   6. Detail modal
   Clicking (or pressing Enter/Space on) a card with data-id="<key>" opens a
   native <dialog> filled from PROJECT_DETAILS[<key>] in projects-data.js:
     - title
     - images  → 3-column gallery, as many rows as needed
     - text    → paragraphs below the gallery
   Clicking a gallery image opens it full size (lightbox).
   -------------------------------------------------------------------------- */
function initDetailModal() {
  const modal = document.getElementById('detailModal');
  if (!modal || typeof PROJECT_DETAILS === 'undefined') return;

  const titleEl = document.getElementById('modalTitle');
  const galleryEl = document.getElementById('modalGallery');
  const textEl = document.getElementById('modalText');
  const closeBtn = modal.querySelector('.modal-close');
  const scrollArea = modal.querySelector('.modal-inner');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');

  let lastFocused = null; // return focus to the card after closing

  /* ---- build + open ---- */
  const openModal = (card) => {
    const id = card.dataset.id;
    const data = PROJECT_DETAILS[id] || {};

    // Fall back to the card's own title if the data entry is missing
    titleEl.textContent = data.title || card.querySelector('h6').textContent;

    galleryEl.replaceChildren();
    (data.images || []).forEach((src, i) => {
      const img = document.createElement('img');
      img.className = 'gallery-img';
      img.src = src;
      img.alt = `${titleEl.textContent} — image ${i + 1}`;
      img.loading = 'lazy';
      img.addEventListener('click', () => openLightbox(img));
      galleryEl.appendChild(img);
      watchImage(img);
    });

    textEl.replaceChildren();
    (data.text || []).forEach((para) => {
      const p = document.createElement('p');
      p.textContent = para; // textContent, not innerHTML, so no HTML injection
      textEl.appendChild(p);
    });

    lastFocused = card;
    scrollArea.scrollTop = 0;
    document.body.classList.add('modal-open');
    modal.showModal();
    closeBtn.focus();
  };

  /* ---- close ---- */
  const closeModal = () => modal.close();

  modal.addEventListener('close', () => {
    closeLightbox();
    document.body.classList.remove('modal-open');
    if (lastFocused) lastFocused.focus({ preventScroll: true });
  });

  closeBtn.addEventListener('click', closeModal);

  // Click on the dark backdrop (outside the panel) closes the modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Esc: close the lightbox first if it is open, otherwise the modal
  modal.addEventListener('cancel', (e) => {
    if (!lightbox.hidden) {
      e.preventDefault();
      closeLightbox();
    }
  });

  /* ---- lightbox ---- */
  function openLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
  }
  lightbox.addEventListener('click', closeLightbox);

  /* ---- wire up the cards (mouse + keyboard) ---- */
  document.querySelectorAll('.item[data-id]').forEach((card) => {
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card);
      }
    });
  });
}


/* --------------------------------------------------------------------------
   7. Contact form
   Uses the same ideas as a React controlled form:
   - `form` is the single source of truth for every field
   - ONE handleChange() updates the right field using e.target.name
   - checkboxes use e.target.checked, everything else e.target.value
   - errors are stored in an object keyed by field name
   - render() redraws errors, char count and the button from that state
   Week 14: a valid submit is POSTed as JSON to the Node.js server
   (server.js, POST /api/contact), which checks it again and saves it to
   data/messages.json. The reply (message number and time) is shown.
   If no server answers, it falls back to opening the visitor's email app
   with the message pre-filled (mailto:), as before.
   -------------------------------------------------------------------------- */
function initContactForm() {
  const formEl = document.getElementById('contactForm');
  if (!formEl) return;

  const TO_EMAIL = 'yangkaijing2408@gmail.com';
  const MAX_MESSAGE = 500;
  const EMAIL_RE = /^\S+@\S+\.\S+$/;
  const REQUIRED = ['name', 'email', 'reason', 'message', 'consent'];

  const INITIAL = { name: '', email: '', reason: '', source: '', message: '', consent: false };
  let form = { ...INITIAL };   // single source of truth
  let touched = {};            // only show a field's error after the user has used it

  const el = {
    submit: document.getElementById('cfSubmit'),
    hint: document.getElementById('cfHint'),
    count: document.getElementById('cfCount'),
    message: document.getElementById('cfMessage'),
    success: document.getElementById('cfSuccess'),
    successName: document.getElementById('cfSuccessName'),
    successText: document.getElementById('cfSuccessText'),
    sendError: document.getElementById('cfSendError'),
    again: document.getElementById('cfAgain'),
    errors: {
      name: document.getElementById('cfNameErr'),
      email: document.getElementById('cfEmailErr'),
      reason: document.getElementById('cfReasonErr'),
      message: document.getElementById('cfMessageErr'),
      consent: document.getElementById('cfConsentErr'),
    },
  };

  // Returns { fieldName: 'error message' } — empty object means valid
  function validate(f) {
    const e = {};
    if (!f.name.trim()) e.name = 'Name is required';
    else if (f.name.trim().length < 2) e.name = 'Name must be at least 2 characters';

    if (!f.email.trim()) e.email = 'Email is required';
    else if (!EMAIL_RE.test(f.email.trim())) e.email = 'Enter a valid email address';

    if (!f.reason) e.reason = 'Please choose a reason';

    if (!f.message.trim()) e.message = 'Message is required';
    else if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters';

    if (!f.consent) e.consent = 'Please tick this box so I can reply';
    return e;
  }

  // Bonus pattern: submit disabled while any required field is empty
  function requiredEmpty(f) {
    return REQUIRED.some((key) => (typeof f[key] === 'string' ? !f[key].trim() : !f[key]));
  }

  // One handler for ALL inputs, routed by e.target.name
  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    if (!name) return;
    let newValue = type === 'checkbox' ? checked : value;
    if (name === 'message') {
      newValue = value.slice(0, MAX_MESSAGE);   // hard cap, like .slice() in the textarea exercise
      if (newValue !== value) e.target.value = newValue;
    }
    form = { ...form, [name]: newValue };       // computed property name
    touched = { ...touched, [name]: true };
    render();
  }

  // Redraw everything that depends on state
  function render(showAll = false) {
    const errors = validate(form);

    Object.entries(el.errors).forEach(([field, node]) => {
      const msg = (showAll || touched[field]) ? (errors[field] || '') : '';
      node.textContent = msg;
      formEl.querySelectorAll(`[name="${field}"]`).forEach((input) => {
        input.classList.toggle('invalid', Boolean(msg));
        input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      });
    });

    const remaining = MAX_MESSAGE - form.message.length;
    el.count.textContent = `${form.message.length} / ${MAX_MESSAGE}`;
    el.count.classList.toggle('near-limit', remaining < 50);

    const disabled = requiredEmpty(form);
    el.submit.disabled = disabled;
    el.hint.hidden = !disabled;
  }

  async function handleSubmit(e) {
    e.preventDefault();                          // stop the page reloading
    const errors = validate(form);
    if (Object.keys(errors).length > 0) {
      render(true);                              // show every error at once
      const firstBad = formEl.querySelector('.invalid');
      if (firstBad) firstBad.focus();
      return;
    }

    // 1. Try the Node.js server first
    const label = el.submit.textContent;
    el.submit.disabled = true;
    el.submit.textContent = './sending…';
    el.sendError.textContent = '';
    // The free hosted server sleeps when idle; say so if it takes a while
    const slow = setTimeout(() => { el.submit.textContent = './waking the Node.js server… (up to a minute)'; }, 3500);
    let reply = null;
    try {
      reply = window.PortfolioApi ? await window.PortfolioApi.sendContact(form) : null;
    } catch (err) {
      el.sendError.textContent = `The server said: ${err.message}`;   // 400 from server-side validation
      return;
    } finally {
      clearTimeout(slow);
      el.submit.textContent = label;
      render();
    }

    el.successName.textContent = form.name.trim();
    if (reply) {
      const at = new Date(reply.receivedAt).toLocaleString();
      el.successText.innerHTML = '';
      el.successText.append(
        `The Node.js server (${reply.node}) saved your message as #${reply.id} at ${at} in ${reply.savedTo}. I'll reply to ${form.email.trim()} soon. `,
        Object.assign(document.createElement('a'), { href: window.PortfolioApi.url('messages'), target: '_blank', rel: 'noopener', textContent: 'See it in /api/messages' })
      );
      showSuccess();
      return;
    }

    // 2. No server answered: open the visitor's email app instead
    el.successText.textContent = "The Node.js server could not be reached, so your email app should have opened with your message ready to send. I'll get back to you soon.";
    const subject = `[Portfolio] ${form.reason} — ${form.name.trim()}`;
    const body = [
      form.message.trim(),
      '',
      '---',
      `From: ${form.name.trim()} <${form.email.trim()}>`,
      `Reason: ${form.reason}`,
      form.source ? `Found you via: ${form.source}` : '',
    ].filter(Boolean).join('\n');
    window.location.href =
      `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showSuccess();
  }

  // Thank-you message, then reset the form
  function showSuccess() {
    formEl.hidden = true;
    el.success.hidden = false;
    formEl.reset();
    form = { ...INITIAL };
    touched = {};
    render();
    refreshServerStatus();                     // the saved-message count went up
  }

  formEl.addEventListener('input', handleChange);
  formEl.addEventListener('change', handleChange);   // radios, checkbox and select
  formEl.addEventListener('submit', handleSubmit);
  el.again.addEventListener('click', () => {
    el.success.hidden = true;
    formEl.hidden = false;
    formEl.querySelector('[name="name"]').focus();
  });

  render();
}


/* --------------------------------------------------------------------------
   8. Server status (Week 14)
   Asks the Node.js server for GET /api/health and shows the answer above the
   contact form: Node version, uptime and how many messages it has saved.
   -------------------------------------------------------------------------- */
let refreshServerStatus = () => {};

function initServerStatus() {
  const badge = document.getElementById('apiStatus');
  if (!badge || !window.PortfolioApi) return;
  const text = badge.querySelector('.api-text');

  refreshServerStatus = async (timeoutMs = 75000) => {
    const data = await window.PortfolioApi.health(timeoutMs);
    badge.classList.toggle('online', Boolean(data));
    badge.classList.remove('checking');
    if (data) {
      text.textContent = `Node.js server online · ${data.node} · up ${window.PortfolioApi.formatUptime(data.uptimeSeconds)} · ${data.messagesSaved} message${data.messagesSaved === 1 ? '' : 's'} saved`;
    } else {
      text.textContent = 'Node.js server offline: the form will open your email app instead';
    }
  };
  text.textContent = 'checking the Node.js server… (it may take a minute to wake up)';
  refreshServerStatus();
}
