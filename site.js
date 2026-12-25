(() => {
  const D = window.TORRA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement.dataset.root || '', page = root ? '' : location.pathname.split('/').pop() || 'index.html', params = new URLSearchParams(location.search);
  const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in n && !k.includes('-') ? (n[k] = v) : n.setAttribute(k, v); n.append(...kids.filter((k) => k != null)); return n; };
  const wa = (text) => `https://wa.me/${D.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  const find = (id) => D.products.find((p) => p.id === id), byType = (c) => D.products.filter((p) => p.category === c);
  const typeLink = (c) => root + 'collections.html?type=' + encodeURIComponent(c), slug = (p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), itemLink = (p) => root + 'designs/' + slug(p) + '.html';

  /* Enquiry list, kept in this browser */
  const KEY = 'torra-enquiry';
  let list = []; try { list = JSON.parse(localStorage.getItem(KEY) || '[]').filter((i) => find(i.id)); } catch { list = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* private mode: the list lasts for this page */ } badge(); };
  const add = (id, karat, colour, qty) => { const same = list.find((i) => i.id === id && i.karat === karat && i.colour === colour); if (same) same.qty = Math.min(999, same.qty + qty); else list.push({ id, karat, colour, qty }); save(); };
  const badge = () => { const n = list.length, a = $('.list-link'); $('b', a).textContent = n; a.setAttribute('aria-label', `Enquiry list, ${n} ${n === 1 ? 'design' : 'designs'}`); };

  /* Header and footer */
  const nav = [['Designs', 'collections.html'], ['How we make it', 'manufacturing.html'], ['About', 'about.html'], ['Contact', 'contact.html']];
  const links = () => nav.map(([t, h]) => el('a', { href: root + h, textContent: t, ...(h === page ? { 'aria-current': 'page' } : {}) }));
  const menu = el('button', { className: 'menu-button', type: 'button', textContent: 'Menu', 'aria-expanded': 'false', 'aria-controls': 'menu' });
  const top = el('header', { className: 'top' }, el('a', { className: 'mark', href: root + 'index.html', textContent: 'Torra Jewels' }), el('nav', { id: 'menu', 'aria-label': 'Main' }, ...links()), el('a', { className: 'list-link', href: root + 'enquiry.html' }, 'Enquiry', el('b')), menu);
  const setMenu = (o) => { top.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
  menu.onclick = () => setMenu(!top.classList.contains('open'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('open')) { setMenu(false); menu.focus(); } });
  const note = D.isConcept ? el('p', { className: 'concept' }, `Design concept${D.madeBy ? ' by ' + D.madeBy : ''}${D.madeByContact ? ', ' + D.madeByContact : ''}. Not `, el('a', { href: 'https://torrajewels.com/', rel: 'noopener', textContent: 'Torra’s official site' }), '.', el('span', { className: 'wide-only', textContent: ' Designs shown are samples.' })) : null;
  $('#site-top').replaceWith(...[note, top].filter(Boolean));
  $('#site-foot').append(el('div', { className: 'wrap' }, el('div', {}, el('p', { className: 'mark', textContent: 'Torra Jewels' }), el('p', { textContent: 'Diamond jewellery manufacturer, Surat' })), el('nav', { 'aria-label': 'Footer' }, ...links())));
  const fitNote = () => document.documentElement.style.setProperty('--note', (note ? note.offsetHeight : 0) + 'px'); fitNote(); addEventListener('resize', fitNote);
  const code = (p) => el('span', { className: 'code', textContent: 'design ' + p.id });
  badge();

  /* Design cards */
  const card = (p) => {
    const quick = el('button', { className: 'link', type: 'button', textContent: 'Add to enquiry', 'aria-label': `Add ${p.name} to enquiry` });
    quick.onclick = () => { add(p.id, '18kt', p.colour, 1); quick.textContent = 'Added'; setTimeout(() => { quick.textContent = 'Add to enquiry'; }, 1800); };
    return el('li', { className: 'item' }, el('div', { className: 'pic' }, el('img', { src: root + (p.thumb || p.image), alt: '', loading: 'lazy', width: 1000, height: 1250 })), el('a', { className: 'name', href: itemLink(p), textContent: p.name }), el('p', {}, D.colours[p.colour] + ', ', code(p)), quick);
  };

  /* 3D loads after the page, and only where it is used */
  const with3d = (host, run) => {
    const fail = (e) => { if (e) console.warn('3D unavailable, showing still images.', e); host.classList.add('no-3d'); };
    const s = el('script', { src: root + 'scene.js' }); s.onerror = () => fail(); s.onload = () => { try { run(window.TorraScene); } catch (e) { fail(e); } };
    const start = () => setTimeout(() => document.body.append(s), 60); document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true }); // words and pictures first
  };
  const clamp = (v) => Math.min(1, Math.max(0, v)), ramp = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const onScroll = (fn) => { let q = false; const go = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); fn(); };

  /* Home */
  if ($('#stage')) {
    const stage = $('#stage'), range = $('#split'); let ring = null, hand = 0.5, touched = false;
    const update = () => {
      if (stage.classList.contains('no-3d')) return;
      const r = stage.getBoundingClientRect(), t = clamp((parseFloat(getComputedStyle(top).height) - r.top) / (r.height - innerHeight)), go = ramp(t, 0.08, 0.5), phone = innerWidth < 900, split = hand * (1 - go);
      stage.style.setProperty('--first', (1 - ramp(t, 0.05, 0.22)).toFixed(3)); stage.style.setProperty('--next', ramp(t, 0.45, 0.62).toFixed(3)); stage.style.setProperty('--split', split * 100); stage.classList.toggle('past', t > 0.3);
      ring?.set({ splitTo: split, x: phone ? 0 : 0.42 * go, y: phone ? 0.42 : 0.26 * (1 - go), k: phone ? 1 : 0.86 + 0.34 * go, yawTo: go * 2.6 });
    };
    range.oninput = () => { touched = true; hand = range.value / 100; update(); };
    if (matchMedia('(hover: hover)').matches && !reduced) $('.stage-view').addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons || stage.classList.contains('past')) return; touched = true; hand = 0.5 + (e.clientX / innerWidth - 0.5) * 0.5; range.value = hand * 100; update(); });
    with3d(stage, (S) => {
      ring = S.create({ canvas: $('canvas', stage), piece: 'solitaire', mode: 'split', reduced }); update(); stage.classList.add('live');
      if (!reduced) { let t0 = 0; const sweep = (n) => { t0 ||= n; const t = (n - t0) / 2400; if (touched || t >= 1) return; hand = 0.5 + Math.sin(t * Math.PI * 2) * 0.24 * (1 - t); update(); requestAnimationFrame(sweep); }; requestAnimationFrame(sweep); }
    });
    onScroll(update);
    const view = $('#type-image');
    D.categories.forEach((c, i) => { const p = byType(c)[0], a = el('a', { href: typeLink(c) }, c, el('img', { src: p.thumb || p.image, alt: '', loading: 'lazy', width: 72, height: 72 })); const on = () => { $$('#types .on').forEach((n) => n.classList.remove('on')); a.classList.add('on'); view.src = p.image; }; a.onpointerenter = on; a.onfocus = on; $('#types').append(el('li', {}, a)); if (!i) on(); });
    $('#featured').append(...['S-101', 'S-201', 'S-701', 'S-502'].map(find).filter(Boolean).map(card));
  }

  /* All designs */
  if ($('#list')) {
    const type = D.categories.includes(params.get('type')) ? params.get('type') : '', show = type ? byType(type) : D.products;
    if (type) { $('#list-title').textContent = type; document.title = document.title.replace('All designs', type); }
    $('#filters').append(...['', ...D.categories].map((c) => el('a', { href: c ? typeLink(c) : 'collections.html', textContent: c || 'All', ...(c === type ? { 'aria-current': 'true' } : {}) })));
    const on = $('#filters [aria-current]'); $('#filters').scrollLeft = on.offsetLeft - 20;
    $('#count').textContent = `${show.length} sample ${show.length === 1 ? 'design' : 'designs'}`;
    $('#list').append(...show.map(card));
  }

  /* One design */
  if ($('#product')) {
    const p = find($('#product').dataset.id); $('#product').replaceChildren();
    const tones = { yellow: '#e0a030', rose: '#d9927c', white: '#dcdee2' };
    const pick = (name, legend, opts, val) => el('fieldset', {}, el('legend', { textContent: legend }), el('div', { className: 'choices' }, ...opts.map(([v, t]) => el('label', {}, el('input', { type: 'radio', name, value: v, checked: v === val }), el('span', {}, name === 'colour' ? el('i', { style: `--c:${tones[v]}` }) : null, t)))));
    const qty = el('input', { type: 'number', id: 'qty', name: 'qty', min: 1, max: 999, value: 1, inputMode: 'numeric' }), step = (d, l) => el('button', { type: 'button', textContent: d > 0 ? '+' : '−', 'aria-label': l, onclick: () => { qty.value = Math.min(999, Math.max(1, (+qty.value || 1) + d)); } });
    const done = el('p', { className: 'done', role: 'status' });
    const viewer = el('div', { className: 'viewer' }, el('img', { src: root + p.image, alt: `${p.name} in ${D.colours[p.colour].toLowerCase()}`, width: 1000, height: 1250 }));
    const form = el('form', {}, pick('karat', 'Karat', D.karats.map((k) => [k, k]), '18kt'), pick('colour', 'Gold colour', Object.entries(D.colours), p.colour), el('div', {}, el('label', { htmlFor: 'qty', textContent: 'Quantity' }), el('div', { className: 'qty' }, step(-1, 'One fewer'), qty, step(1, 'One more'))), el('div', {}, el('button', { className: 'button', type: 'submit', textContent: 'Add to enquiry' })), done);
    $('#product').append(el('div', { className: 'product' }, viewer, el('div', {}, el('p', { className: 'meta' }, el('a', { href: typeLink(p.category), textContent: p.category }), ', ', code(p)), el('h1', { textContent: p.name }), el('p', { textContent: p.text }), el('p', { textContent: 'Price on request, because gold rates change daily.' }), form)));
    form.onsubmit = (e) => { e.preventDefault(); const f = new FormData(form), n = Math.min(999, Math.max(1, Math.round(+f.get('qty')) || 1)); qty.value = n; add(p.id, f.get('karat'), f.get('colour'), n); done.replaceChildren('Added. ', el('a', { href: root + 'enquiry.html', textContent: 'See your enquiry' })); };
    if (p.model) with3d(viewer, (S) => {
      const c = el('canvas', { tabIndex: 0, role: 'img', 'aria-label': `${p.name} in 3D. Drag, or use the left and right arrow keys, to turn it.` }); viewer.append(c);
      let v; try { v = S.create({ canvas: c, piece: p.model, stone: p.stone, metal: p.colour, reduced, frame: { spin: 0.25 } }); } catch (e) { c.remove(); throw e; }
      v.draggable(c); c.addEventListener('pointerdown', () => v.set({ spin: 0 })); viewer.classList.add('live'); viewer.append(el('p', { textContent: 'Drag to turn' }));
      const paint = () => v.setMetal(new FormData(form).get('colour')); form.addEventListener('change', (e) => { if (e.target.name === 'colour') paint(); }); if (new FormData(form).get('colour') !== p.colour) paint();
    });
    const near = byType(p.category).filter((x) => x !== p), rest = D.products.filter((x) => x !== p && !near.includes(x)), at = D.products.indexOf(p);
    $('#related').append(...[...near, ...rest.slice(at % 7), ...rest].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4).map(card));
  }

  /* Form checks shared by the enquiry and contact pages */
  const valid = (form) => {
    let first = null;
    for (const f of $$('[required]', form)) { const bad = !f.value.trim(), id = f.id + '-error'; $('#' + id)?.remove(); f.setAttribute('aria-invalid', bad); if (bad) { f.after(el('p', { className: 'error', id, textContent: f.dataset.error })); f.setAttribute('aria-describedby', id); first ??= f; } }
    first?.focus(); return !first;
  };
  const send = (form, text) => { window.open(wa(text), '_blank', 'noopener'); $('.status', form).textContent = 'Your message is ready in WhatsApp. Press send there to finish.'; };

  /* Enquiry */
  if ($('#enquiry')) {
    const box = $('#enquiry');
    const draw = () => {
      if (!list.length) return box.replaceChildren(el('div', { className: 'empty' }, el('p', { textContent: 'Your list is empty. Add the designs you like, then come back to send them together.' }), el('a', { className: 'button', href: 'collections.html', textContent: 'Browse designs' })));
      const rows = el('ul', {}, ...list.map((i, n) => { const p = find(i.id); const q = el('input', { type: 'number', min: 1, max: 999, value: i.qty, 'aria-label': `Quantity of ${p.name}` }); const set = (v) => { i.qty = Math.min(999, Math.max(1, Math.round(v) || 1)); q.value = i.qty; save(); }; q.onchange = () => set(+q.value);
        return el('li', { className: 'line' }, el('img', { src: p.thumb || p.image, alt: '', width: 110, height: 138 }), el('div', {}, el('a', { className: 'name', href: itemLink(p), textContent: p.name }), el('p', { textContent: `${i.karat} ${D.colours[i.colour].toLowerCase()}, design ${p.id}` })), el('div', { className: 'line-act' }, el('div', { className: 'qty' }, el('button', { type: 'button', textContent: '−', 'aria-label': 'One fewer', onclick: () => set(i.qty - 1) }), q, el('button', { type: 'button', textContent: '+', 'aria-label': 'One more', onclick: () => set(i.qty + 1) })), el('button', { className: 'link', type: 'button', textContent: 'Remove', 'aria-label': `Remove ${p.name}`, onclick: () => { list.splice(n, 1); save(); draw(); ($('.line .link', box) || $('.button', box)).focus(); } }))); }));
      const form = el('form', { noValidate: true }, el('div', {}, el('label', { htmlFor: 'e-name', textContent: 'Your name' }), el('input', { id: 'e-name', name: 'name', autocomplete: 'name', required: true, 'data-error': 'Enter your name.' })), el('div', {}, el('label', { htmlFor: 'e-shop' }, 'Shop and city ', el('small', { textContent: '(optional)' })), el('input', { id: 'e-shop', name: 'shop' })), el('div', {}, el('label', { htmlFor: 'e-note' }, 'Anything to add? ', el('small', { textContent: '(optional)' })), el('textarea', { id: 'e-note', name: 'note', rows: 3 })), el('button', { className: 'button', type: 'submit', textContent: 'Send on WhatsApp' }), el('p', { className: 'status', role: 'status' }));
      form.onsubmit = (e) => { e.preventDefault(); if (!valid(form)) return; const f = new FormData(form), shop = f.get('shop').trim(), note = f.get('note').trim(); send(form, `Hello Torra Jewels, I’m ${f.get('name').trim()}${shop ? ', ' + shop : ''}. Please send prices for:\n\n${list.map((i, n) => { const p = find(i.id); return `${n + 1}. ${p.name} (${p.id}), ${i.karat} ${D.colours[i.colour].toLowerCase()}, qty ${i.qty}`; }).join('\n')}${note ? '\n\n' + note : ''}`); };
      box.replaceChildren(el('div', { className: 'enquiry' }, rows, form));
    };
    draw();
  }

  /* Manufacturing: the line crosses the ring as each step passes */
  if ($('#make')) {
    const make = $('#make'), steps = $$('.steps li'); let ring = null;
    const update = () => { const mid = innerWidth < 900 ? innerHeight * 0.72 : innerHeight * 0.55, a = steps[0].getBoundingClientRect(), z = steps.at(-1).getBoundingClientRect(), t = clamp((mid - a.top - a.height * 0.4) / (z.top - a.top)); ring?.set({ splitTo: 1 - ramp(t, 0, 0.85), yawTo: t * 2.2 }); };
    with3d(make, (S) => { ring = S.create({ canvas: $('canvas', make), piece: 'halo', stone: 'diamond', mode: 'split', reduced, frame: { split: 1, splitTo: 1, k: 1.12 } }); update(); });
    onScroll(update);
  }

  /* Contact */
  if ($('#contact-form')) {
    D.address.forEach((l, i) => $('#address').append(...(i ? [el('br')] : []), l));
    $('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.mapQuery);
    $('#phones').append(...D.phones.map((n) => el('li', {}, el('a', { href: 'tel:' + n.replace(/[^\d+]/g, ''), textContent: n }))), el('li', {}, el('a', { href: 'mailto:' + D.email, textContent: D.email })));
    const form = $('#contact-form'); form.onsubmit = (e) => { e.preventDefault(); if (!valid(form)) return; const f = new FormData(form), shop = f.get('shop').trim(); send(form, `Hello Torra Jewels, I’m ${f.get('name').trim()}${shop ? ' from ' + shop : ''}. ${f.get('note').trim()}`); };
  }
})();
