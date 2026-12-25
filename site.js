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
  const seen = new IntersectionObserver((all) => all.filter((e) => e.isIntersecting).forEach((e, i) => { seen.unobserve(e.target); setTimeout(() => e.target.classList.remove('wait'), 120 + i * 130); }), { threshold: 0.35 });
  const picture = (p, props = {}) => { // starts as the CAD drawing, then the line crosses and leaves the finished piece
    const box = el('div', { className: 'pic' }, el('img', { src: root + (p.thumb || p.image), alt: '', loading: 'lazy', width: 600, height: 750, ...props }));
    if (p.drawing) { box.append(el('img', { className: 'cad', src: root + p.drawing, alt: '', loading: 'lazy', width: 600, height: 750 }), el('i')); if (!reduced) { box.classList.add('wait'); seen.observe(box); } }
    return box;
  };
  const wipe = (area, box) => { if (reduced || !$('.cad', box)) return; area.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = box.getBoundingClientRect(); box.classList.add('hand'); box.style.setProperty('--l', clamp((e.clientX - r.left) / r.width) * 100 + '%'); }); area.addEventListener('pointerleave', () => { box.classList.remove('hand'); box.style.removeProperty('--l'); }); };
  const fly = (from) => { // a copy of the picture travels to the enquiry list
    const to = $('.list-link b'); if (reduced || !from || !to.animate) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), c = el('img', { src: from.currentSrc || from.src, alt: '', className: 'flying' });
    c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(c);
    c.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.05)`, opacity: 0.9 }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.finally(() => { c.remove(); to.animate([{ scale: 1 }, { scale: 1.45 }, { scale: 1 }], { duration: 320, easing: 'ease-out' }); });
  };
  const card = (p) => {
    const quick = el('button', { className: 'link', type: 'button', textContent: 'Add to enquiry', 'aria-label': `Add ${p.name} to enquiry` });
    quick.onclick = () => { add(p.id, '18kt', p.colour, 1); fly($('img', box)); quick.textContent = 'Added'; setTimeout(() => { quick.textContent = 'Add to enquiry'; }, 1800); };
    const box = picture(p), open = el('a', { className: 'name', href: itemLink(p), textContent: p.name }), li = el('li', { className: 'item' }, box, open, el('p', {}, D.colours[p.colour] + ', ', code(p)), quick);
    open.addEventListener('click', () => { box.style.viewTransitionName = 'piece'; }); wipe(li, box); return li;
  };

  /* 3D loads after the page, and only where it is used */
  let engine = null;
  const with3d = (host, run) => {
    const fail = (e) => { if (e) console.warn('3D unavailable, showing still images.', e); host.classList.add('no-3d'); };
    engine ??= new Promise((yes, no) => { const s = el('script', { src: root + 'scene.js', onload: () => yes(window.TorraScene), onerror: no }); requestAnimationFrame(() => setTimeout(() => document.body.append(s))); }); // words first
    engine.then((S) => run(S)).catch(fail);
  };
  const nearby = (n, fn) => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '500px' }); io.observe(n); };
  const clamp = (v) => Math.min(1, Math.max(0, v)), ramp = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const onScroll = (fn) => { let q = false; const go = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); fn(); };

  /* Home: one ring, from drawing to parts to finished piece */
  if ($('#stage')) {
    const stage = $('#stage'), range = $('#split'), labels = $$('.parts li'); let ring = null, hand = 1, touched = false, tilt = 0;
    const update = () => {
      if (stage.classList.contains('no-3d')) return;
      const r = stage.getBoundingClientRect(), t = clamp((parseFloat(getComputedStyle(top).height) - r.top) / (r.height - innerHeight)), phone = innerWidth < 900;
      const over = ramp(t, 0.03, 0.17), open = ramp(t, 0.13, 0.32) * (1 - ramp(t, 0.56, 0.72)), end = ramp(t, 0.66, 0.86), apart = ramp(t, 0.1, 0.28) * (1 - end);
      const put = (n, v) => stage.style.setProperty(n, v.toFixed(3)); put('--first', 1 - ramp(t, 0.02, 0.1)); put('--mid', ramp(t, 0.14, 0.22) * (1 - ramp(t, 0.64, 0.7))); put('--tags', ramp(t, 0.26, 0.34) * (1 - ramp(t, 0.54, 0.6))); put('--next', ramp(t, 0.72, 0.8));
      stage.classList.toggle('past', t > 0.09); stage.classList.toggle('ending', t > 0.7);
      ring?.set(phone
        ? { split: hand * (1 - over), x: -0.46 * apart, y: 0.42 - 0.12 * apart, k: 1 - 0.2 * apart + 0.14 * end, open, tilt: tilt * (1 - over) + 0.32 * end, yawTo: t * 3.6 }
        : { split: hand * (1 - over), x: 0.16 * apart + 0.44 * end, y: 0.26 * (1 - over) - 0.3 * open, k: 0.86 - 0.08 * apart + 0.46 * end, open, tilt: tilt * (1 - over) + 0.34 * end, yawTo: t * 3.6 });
    };
    /* The line, its handle and the part labels are placed from what the 3D scene has just drawn, so they never drift apart */
    const place = ({ split, points }) => {
      stage.style.setProperty('--split', split * 100); stage.classList.toggle('swept', split < 0.97);
      if (!points) return;
      const phone = innerWidth < 900, col = phone ? innerWidth * 0.53 : Math.max(...points.map((p) => p[0])) + innerWidth * 0.07; let floor = -1e3;
      labels.forEach((l, i) => { const y = Math.max(points[i][1], floor); floor = y + (phone ? 66 : 74); l.style.transform = `translate(${col}px, ${y}px)`; l.style.setProperty('--dx', points[i][0] - col); l.style.setProperty('--dy', points[i][1] - y); });
    };
    range.oninput = () => { touched = true; hand = range.value / 100; update(); };
    if (matchMedia('(hover: hover)').matches && !reduced) $('.stage-view').addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons || stage.classList.contains('past')) return; touched = true; hand = 0.5 + (e.clientX / innerWidth - 0.5) * 0.6; tilt = (e.clientY / innerHeight - 0.5) * 0.22; range.value = hand * 100; update(); });
    with3d(stage, (S) => {
      ring = S.create({ canvas: $('canvas', stage), piece: 'solitaire', mode: 'split', reduced, frame: { split: 1, reveal: reduced ? 1 : 0, stones: reduced ? 1 : 0, k: 0.86, x: 0, y: innerWidth < 900 ? 0.42 : 0.26 } }); ring.onframe = place;
      if (reduced) { hand = 0.5; update(); return stage.classList.add('live'); }
      update(); stage.classList.add('live');
      let t0 = 0; const film = (n) => { // the ring is drawn from the base up, then the line crosses and the stones drop in
        t0 ||= n; const t = (n - t0) / 2900; ring.set({ reveal: ramp(t, 0, 0.36), stones: t > 0.44 ? 1 : 0 });
        if (!touched) { hand = 1 - 0.64 * ramp(t, 0.26, 0.68) + 0.14 * ramp(t, 0.7, 1); range.value = hand * 100; update(); }
        if (t < 1) requestAnimationFrame(film); }; requestAnimationFrame(film);
    });
    onScroll(update);

    /* Types: the 3D piece beside the list follows your scroll, pointer or keyboard */
    const types = $('#types'), view = $('.type-view'), still = $('#type-image'); let now = -1, show = null, pointed = false;
    const on = (i) => { if (i === now) return; now = i; const p = byType(D.categories[i])[0]; if (!p) return; $$('a', types).forEach((a, n) => a.classList.toggle('on', n === i)); still.src = p.image; const model = p.model && show; view.classList.toggle('live', !!model); if (model) show(p); };
    D.categories.forEach((c, i) => { const a = el('a', { href: typeLink(c), textContent: c }); a.onpointerenter = (e) => { if (e.pointerType === 'mouse') { pointed = true; on(i); } }; a.onfocus = () => on(i); types.append(el('li', {}, a)); });
    types.onpointerleave = () => { pointed = false; };
    const follow = () => { if (pointed) return; const line = innerWidth < 900 ? innerHeight * 0.68 : innerHeight * 0.52, r = types.getBoundingClientRect(); on(Math.floor(clamp((line - r.top) / r.height) * (D.categories.length - 0.001))); };
    onScroll(follow);
    const first = byType(D.categories[0])[0];
    if (first?.model) nearby(view, () => with3d(view, (S) => { const c = el('canvas'); view.append(c); const p = byType(D.categories[now])[0]; let s; try { s = S.create({ canvas: c, piece: p.model, stone: p.stone, metal: p.colour, reduced, frame: { spin: 0.35, stones: reduced ? 1 : 0.15 } }); } catch (e) { c.remove(); throw e; } s.set({ stones: 1 }); show = (x) => s.show(x.model, x.colour, x.stone); view.classList.add('live'); }));

    $('#featured').append(...['S-101', 'S-201', 'S-701', 'S-502'].map(find).filter(Boolean).map(card));

    /* Ten designs slide together into one message */
    const picks = $('#picks'); picks.append(...D.products.slice(0, 10).map((p, i) => el('img', { src: p.thumb || p.image, alt: '', loading: 'lazy', width: 600, height: 750, style: `--i:${i}` })));
    if (!reduced) onScroll(() => { const r = picks.getBoundingClientRect(); picks.style.setProperty('--q', ramp((innerHeight * 0.82 - r.top) / (innerHeight * 0.62), 0, 1).toFixed(3)); });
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
    form.onsubmit = (e) => { e.preventDefault(); const f = new FormData(form), n = Math.min(999, Math.max(1, Math.round(+f.get('qty')) || 1)); qty.value = n; add(p.id, f.get('karat'), f.get('colour'), n); fly($('img', viewer)); done.replaceChildren('Added. ', el('a', { href: root + 'enquiry.html', textContent: 'See your enquiry' })); };
    const fromPhoto = () => { const a = viewer.clientWidth / viewer.clientHeight; return Math.max(1, 0.925 * Math.max(1, 1.25 * a) / Math.min(1, a * 1.18)); }; // start at the size the ring has in the photo, so the swap is not visible
    if (p.model) with3d(viewer, (S) => {
      const c = el('canvas', { tabIndex: 0, role: 'img', 'aria-label': `${p.name} in 3D. Drag, or use the left and right arrow keys, to turn it.` }); viewer.append(c);
      let v; try { v = S.create({ canvas: c, piece: p.model, stone: p.stone, metal: p.colour, reduced, intro: false, frame: { k: fromPhoto(), spin: 0 } }); } catch (e) { c.remove(); throw e; }
      v.draggable(c); let touched = false; c.addEventListener('pointerdown', () => { touched = true; v.set({ spin: 0 }); }); viewer.classList.add('live'); setTimeout(() => v.set({ k: 1, spin: touched ? 0 : 0.25 }), 250);
      const cad = el('button', { type: 'button', textContent: 'Show CAD drawing', 'aria-pressed': 'false' }); cad.onclick = () => { const o = cad.getAttribute('aria-pressed') !== 'true'; cad.setAttribute('aria-pressed', o); viewer.classList.toggle('cad-on', o); v.set({ split: o ? 1 : 0 }); };
      v.onframe = ({ split }) => { viewer.style.setProperty('--split', split * 100); viewer.classList.toggle('crossing', split > 0.01 && split < 0.99); };
      viewer.append(el('i', { className: 'edge-line' }), el('p', { textContent: 'Drag to turn' }), cad);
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

  /* Manufacturing: the ring is drawn, filled with gold, set with stones and polished as you scroll */
  if ($('#make')) {
    const make = $('#make'), steps = $$('.steps li'); let ring = null;
    const update = () => {
      const line = innerWidth < 900 ? innerHeight * 0.78 : innerHeight * 0.62, at = steps.map((l) => { const r = l.getBoundingClientRect(); return clamp((line - r.top - r.height * 0.12) / (r.height * 0.72)); }), [draw, cast, set, finish] = at;
      steps.forEach((l, i) => l.classList.toggle('on', at[i] > 0 && !(at[i + 1] > 0)));
      ring?.set({ reveal: 1, fill: ramp(cast, 0.05, 0.9), stones: 0.98 * ramp(set, 0.05, 0.85) + 0.02 * ramp(finish, 0, 0.2), polish: ramp(finish, 0.05, 0.5), split: 1 - ramp(finish, 0.05, 0.48), tilt: 0.22 * ramp(set, 0, 0.6), k: 1.08 + 0.12 * ramp(finish, 0.1, 0.6), yawTo: (draw + cast + set + finish) * 0.8 });
    };
    with3d(make, (S) => { ring = S.create({ canvas: $('canvas', make), piece: 'halo', stone: 'diamond', mode: 'split', reduced, frame: { split: 1, reveal: 0, stones: 0, polish: 0, k: 1.08 } }); ring.onframe = ({ split }) => make.style.setProperty('--split', split * 100); update(); make.classList.add('live'); });
    onScroll(update);
  }

  /* About: photos arrive as drawings too */
  $$('[data-design]').forEach((n) => { const p = find(n.dataset.design); if (p) { const box = picture(p, { src: root + p.image, alt: n.alt }); n.replaceWith(box); wipe(box, box); } });

  /* Contact */
  if ($('#contact-form')) {
    D.address.forEach((l, i) => $('#address').append(...(i ? [el('br')] : []), l));
    $('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.mapQuery);
    $('#phones').append(...D.phones.map((n) => el('li', {}, el('a', { href: 'tel:' + n.replace(/[^\d+]/g, ''), textContent: n }))), el('li', {}, el('a', { href: 'mailto:' + D.email, textContent: D.email })));
    const form = $('#contact-form'); form.onsubmit = (e) => { e.preventDefault(); if (!valid(form)) return; const f = new FormData(form), shop = f.get('shop').trim(); send(form, `Hello Torra Jewels, I’m ${f.get('name').trim()}${shop ? ' from ' + shop : ''}. ${f.get('note').trim()}`); };
  }
})();
