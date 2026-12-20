/* Sunny's birthday scrapbook. All words and photos come from config.js */
(function () {
  'use strict';
  const C = window.BIRTHDAY;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#f7b9c9', '#e0799a', '#c4637f', '#e3d8f6', '#b9a5e0', '#ffd3e2', '#fff3c9'];
  const GLYPHS = ['♡', '♥', '✦', '✧', '✿', '❀', '❤'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- names ---------- */
  $$('[data-name]').forEach(e => (e.textContent = C.name));
  $$('[data-from]').forEach(e => (e.textContent = C.from));

  /* ---------- scrapbook decorations per page ---------- */
  const VB = { bow: '0 0 64 40', flower: '0 0 48 48', heart: '0 0 24 24', spark: '0 0 24 24' };
  const DECO = {
    p0: [['bow', 'top:5%;left:5%;width:66px;--r:-14deg;color:#e0799a', 'sway'], ['flower', 'top:9%;right:6%;width:54px;color:#fff;--r:10deg', 'sway'],
         ['spark', 'top:30%;left:8%;width:20px;color:#c4a8f0', 'twinkle'], ['heart', 'bottom:12%;left:6%;width:28px;color:#f7b9c9', 'sway'],
         ['flower', 'bottom:6%;right:7%;width:62px;color:#e3d8f6;--r:-8deg', 'sway'], ['spark', 'top:20%;right:14%;width:16px;color:#fff', 'twinkle']],
    p1: [['bow', 'top:3%;right:3%;width:58px;--r:12deg;color:#e0799a;z-index:3', 'sway'], ['flower', 'bottom:3%;left:2%;width:46px;color:#fff;z-index:3;--r:-8deg', 'sway'], ['spark', 'top:10%;left:3%;width:18px;color:#c4a8f0', 'twinkle']],
    p2: [['bow', 'top:1%;right:2%;width:54px;--r:10deg;color:#e0799a;z-index:3', 'sway'], ['spark', 'bottom:3%;left:3%;width:20px;color:#c4a8f0', 'twinkle'], ['flower', 'bottom:2%;right:3%;width:44px;color:#fff;z-index:3', 'sway']],
    p3: [['flower', 'top:4%;left:5%;width:52px;color:#fff;--r:-10deg', 'sway'], ['bow', 'top:5%;right:5%;width:60px;color:#e0799a;--r:12deg', 'sway'], ['spark', 'bottom:15%;left:8%;width:22px;color:#c4a8f0', 'twinkle'], ['heart', 'bottom:18%;right:8%;width:26px;color:#f7b9c9', 'sway']],
    p4: [['bow', 'top:4%;left:5%;width:58px;color:#e0799a;--r:-12deg', 'sway'], ['flower', 'top:5%;right:5%;width:50px;color:#e3d8f6;--r:10deg', 'sway'], ['spark', 'bottom:8%;right:9%;width:20px;color:#fff', 'twinkle'], ['heart', 'bottom:10%;left:7%;width:26px;color:#f7b9c9', 'sway']],
    p5: [['bow', 'top:3%;right:5%;width:58px;color:#e0799a;--r:12deg', 'sway'], ['flower', 'bottom:6%;left:5%;width:56px;color:#fff;--r:-10deg', 'sway'], ['spark', 'top:16%;left:7%;width:22px;color:#c4a8f0', 'twinkle'], ['spark', 'bottom:12%;right:8%;width:18px;color:#fff', 'twinkle']]
  };
  Object.entries(DECO).forEach(([id, list]) => {
    const page = document.getElementById(id);
    list.forEach(([t, style, cls]) => {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', VB[t]);
      s.setAttribute('class', 'deco ' + cls);
      s.setAttribute('style', style + ';animation-delay:' + (-Math.random() * 4).toFixed(1) + 's');
      s.innerHTML = '<use href="#i-' + t + '"/>';
      page.appendChild(s);
    });
  });

  /* ---------- floating hearts in the background ---------- */
  const bg = $('#bg');
  function floater(boost) {
    if (reduce || document.hidden || bg.children.length > (boost ? 40 : 18)) return;
    const s = document.createElement('span');
    s.className = 'fh';
    s.textContent = pick(GLYPHS);
    s.style.left = rand(2, 96) + '%';
    s.style.fontSize = rand(11, boost ? 34 : 26) + 'px';
    s.style.color = pick(COLORS);
    s.style.setProperty('--dx', rand(-60, 60) + 'px');
    s.style.setProperty('--rot', rand(-50, 50) + 'deg');
    s.style.animationDuration = rand(9, 16) + 's';
    bg.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }
  let party = false;
  (function loop() { floater(party); setTimeout(loop, party ? 260 : 800); })();
  for (let i = 0; i < 6; i++) setTimeout(floater, i * 150);

  /* ---------- confetti / sparkle burst ---------- */
  const fx = $('#fx');
  function burst(x, y, n = 26, spread = 160) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'fxp';
      p.textContent = pick(GLYPHS);
      p.style.left = x + 'px'; p.style.top = y + 'px';
      p.style.color = pick(COLORS);
      p.style.fontSize = rand(12, 30) + 'px';
      fx.appendChild(p);
      const a = rand(0, Math.PI * 2), d = rand(spread * .35, spread);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d - rand(20, 90);
      const anim = p.animate([
        { transform: 'translate(-50%,-50%) scale(.2) rotate(0)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.1) rotate(${rand(-200, 200)}deg)`, opacity: 1, offset: .6 },
        { transform: `translate(calc(-50% + ${dx * 1.1}px),calc(-50% + ${dy + 90}px)) scale(.8) rotate(${rand(-300, 300)}deg)`, opacity: 0 }
      ], { duration: rand(1300, 2300), easing: 'cubic-bezier(.2,.7,.3,1)' });
      anim.onfinish = () => p.remove();
    }
  }
  const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---------- navigation ---------- */
  const pages = $$('.page');
  const nav = $('#nav'), backBtn = $('#backBtn'), nextBtn = $('#nextBtn'), dotsBox = $('#dots');
  const sheets = C.letter.sheets;
  let cur = 0, sheet = 0, giftOpened = false;

  pages.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.setAttribute('aria-label', 'Go to page ' + (i + 1));
    d.addEventListener('click', () => go(i));
    dotsBox.appendChild(d);
  });

  function go(i) {
    if (i < 0 || i >= pages.length) return;
    cur = i;
    pages.forEach((p, k) => {
      p.classList.toggle('active', k === i);
      p.classList.toggle('before', k < i);
      p.inert = k !== i;
    });
    $$('.dot', dotsBox).forEach((d, k) => d.classList.toggle('on', k === i));
    nav.classList.toggle('hide-nav', i === 0);
    backBtn.style.visibility = i === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = i === pages.length - 1 ? 'Start again ↺' : 'Next ›';
    party = i === 5 && giftOpened;
    if (i === 1) { renderSheet(); }
    if (i === 2) layoutGallery();
    closeModal();
  }
  function next() {
    if (cur === 1 && sheet < sheets.length - 1) return turnSheet(sheet + 1);
    if (cur === pages.length - 1) { resetAll(); return go(0); }
    go(cur + 1);
  }
  function back() {
    if (cur === 1 && sheet > 0) return turnSheet(sheet - 1);
    if (cur === 2) sheet = sheets.length - 1;
    go(cur - 1);
  }
  nextBtn.addEventListener('click', next);
  backBtn.addEventListener('click', back);
  document.addEventListener('keydown', e => {
    if (e.target.isContentEditable) return;
    if (e.key === 'ArrowRight') { if (cur > 0) next(); }
    else if (e.key === 'ArrowLeft') { if (cur > 0) back(); }
    else if (e.key === 'Escape') closeModal();
  });

  /* ---------- page 1: envelope ---------- */
  const env = $('#envBtn');
  function openEnvelope() {
    if (env.classList.contains('open')) return;
    env.classList.add('open');
    const [x, y] = centerOf(env);
    burst(x, y, 22, 150);
    setTimeout(() => { go(1); }, 1150);
  }
  env.addEventListener('click', openEnvelope);
  $('#openBtn').addEventListener('click', openEnvelope);

  /* ---------- page 2: letter ---------- */
  const body = $('#letterBody'), inner = $('#paperInner');
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  function sheetHTML(n) {
    let h = '';
    if (n === 0) h += '<p class="greet">' + esc(C.letter.greeting) + '</p>';
    h += sheets[n].map(p => '<p>' + esc(p) + '</p>').join('');
    if (n === sheets.length - 1) h += (C.letter.signoff ? '<p class="sign">' + esc(C.letter.signoff) + '</p>' : '') + '<p class="sig">' + esc(C.letter.signature) + '</p>';
    return h;
  }
  function fitLetter() {
    let fs = 19;
    body.style.fontSize = fs + 'px';
    while (fs > 9 && inner.scrollHeight > inner.clientHeight + 1) { fs -= .25; body.style.fontSize = fs + 'px'; }
  }
  function renderSheet() {
    body.innerHTML = sheetHTML(sheet);
    $('#sheetCount').textContent = (sheet + 1) + ' / ' + sheets.length;
    $('#sheetPrev').disabled = sheet === 0;
    $('#sheetNext').disabled = sheet === sheets.length - 1;
    fitLetter();
  }
  function turnSheet(n) {
    body.classList.add('fade');
    setTimeout(() => { sheet = n; renderSheet(); body.classList.remove('fade'); }, 300);
  }
  $('#sheetPrev').addEventListener('click', () => sheet > 0 && turnSheet(sheet - 1));
  $('#sheetNext').addEventListener('click', () => sheet < sheets.length - 1 && turnSheet(sheet + 1));

  /* ---------- page 3: Polaroid gallery ----------
     Modes: cloud = owner/editor (can add, photos saved online for everyone),
            view  = guest (sees the photos the owner added),
            local = opened outside Claude (photos kept in this browser only). */
  let PER = 4;
  const board = $('#board'), fileInput = $('#fileInput'), addBtn = $('#addPhotos');
  const cfgList = (C.photos || []).concat(window.BIRTHDAY_PHOTOS || []).map((p, i) => ({ id: 'cfg' + i, src: p.src, caption: p.caption, fixed: true }));
  let remote = [], localList = [], photos = cfgList.slice(), spread = 0, jumpLast = false;
  let mode = 'pending', cloud = { db: null, assets: null };
  const canAdd = () => mode === 'cloud' || mode === 'local';
  const rebuild = () => { uiMode(); photos = cfgList.concat(mode === 'local' ? localList : remote); if (cur === 2) layoutGallery(); };
  const exportBtn = $('#exportBtn');
  const uiMode = () => { addBtn.hidden = !canAdd(); exportBtn.hidden = !(mode === 'local' && localList.length); };
  uiMode();

  /* local fallback store (IndexedDB) */
  const DB = {
    db: null,
    open() {
      return new Promise(res => {
        try {
          const r = indexedDB.open('sunny-scrapbook', 1);
          r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id' });
          r.onsuccess = () => { DB.db = r.result; res(true); };
          r.onerror = () => res(false);
        } catch (e) { res(false); }
      });
    },
    run(m, fn) {
      return new Promise(res => {
        if (!DB.db) return res([]);
        try {
          const tx = DB.db.transaction('photos', m), st = tx.objectStore('photos'), rq = fn(st);
          tx.oncomplete = () => res(rq ? rq.result : []);
          tx.onerror = () => res([]);
        } catch (e) { res([]); }
      });
    },
    all() { return DB.run('readonly', s => s.getAll()); },
    put(o) { return DB.run('readwrite', s => s.put(o)); },
    del(id) { return DB.run('readwrite', s => s.delete(id)); }
  };
  function startLocal() {
    mode = 'local'; uiMode();
    DB.open().then(DB.all).then(list => {
      localList = (list || []).sort((a, b) => a.t - b.t).map(o => ({ id: o.id, src: o.src, caption: o.caption, t: o.t }));
      rebuild();
    });
    rebuild();
  }
  async function startCloud() {
    const cl = window.claude;
    if (!cl || typeof cl.use !== 'function') return startLocal();
    const timer = setTimeout(() => { if (mode === 'pending') startLocal(); }, 8000);
    try {
      const [db, assets] = await Promise.all([cl.use('db'), cl.use('assets')]);
      clearTimeout(timer);
      if (!db) return startLocal();
      cloud = { db, assets };
      mode = assets ? 'cloud' : 'view';
      uiMode();
      db.collection('photos').orderBy('t').onSnapshot(snap => {
        remote = snap.docs.map(d => ({ id: d.id, ...d.data() }))
          .filter(x => typeof x.assetId === 'string' && /^[\w.~:@+-]+$/.test(x.assetId))
          .map(x => ({ id: x.id, src: '/_blob/' + x.assetId, caption: x.caption, t: x.t, assetId: x.assetId }));
        rebuild();
      }, () => {});
      rebuild();
    } catch (e) { clearTimeout(timer); if (mode === 'pending') startLocal(); }
  }
  startCloud();

  const defCap = n => C.defaultCaptions[n % C.defaultCaptions.length];
  const tilts = [-3, 2.5, 2, -2.5, -1.5, 3, -2, 1.5];

  function layoutGallery() {
    const ratio = board.clientHeight / Math.max(1, board.clientWidth);
    let cols = 2, rows = 2;
    if (ratio > 1.4) rows = 3; else if (ratio < .62 && board.clientWidth >= 640) { cols = 4; rows = 1; }
    PER = cols * rows;
    board.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
    board.style.gridTemplateRows = 'repeat(' + rows + ',1fr)';
    const slots = Math.max(PER, Math.ceil((photos.length + (canAdd() ? 1 : 0)) / PER) * PER);
    const spreads = slots / PER;
    if (jumpLast) { spread = Math.floor((photos.length - 1) / PER); jumpLast = false; }
    spread = Math.max(0, Math.min(spread, spreads - 1));
    board.innerHTML = '';
    for (let k = 0; k < PER; k++) {
      const idx = spread * PER + k, ph = photos[idx];
      const slot = document.createElement('div'); slot.className = 'slot';
      const fig = document.createElement('figure'); fig.className = 'polaroid';
      fig.style.setProperty('--tilt', tilts[idx % tilts.length] + 'deg');
      fig.style.setProperty('--tape', (idx % 2 ? -4 : 4) + 'deg');
      fig.style.animationDelay = (k * 90) + 'ms';
      if (ph) {
        const editable = canAdd() && !ph.fixed;
        const img = document.createElement('div'); img.className = 'ph'; img.style.backgroundImage = 'url("' + ph.src + '")';
        img.setAttribute('role', 'img'); img.setAttribute('aria-label', ph.caption || 'photo');
        const cap = document.createElement('figcaption'); cap.className = 'cap';
        cap.textContent = ph.caption || defCap(idx);
        if (editable) {
          cap.contentEditable = 'true'; cap.spellcheck = false; cap.title = 'Tap to edit the caption';
          cap.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); cap.blur(); } e.stopPropagation(); });
          cap.addEventListener('input', () => { if (cap.textContent.length > 40) cap.textContent = cap.textContent.slice(0, 40); });
          cap.addEventListener('blur', async () => {
            const t = cap.textContent.trim() || defCap(idx);
            cap.textContent = t;
            if (t === ph.caption) return;
            ph.caption = t;
            try {
              if (mode === 'cloud') await cloud.db.doc('photos/' + ph.id).update({ caption: t });
              else DB.put({ id: ph.id, src: ph.src, caption: t, t: ph.t });
            } catch (e) {}
          });
        }
        fig.append(img, cap);
        if (editable) {
          const rm = document.createElement('button'); rm.className = 'rm'; rm.textContent = '×'; rm.setAttribute('aria-label', 'Remove this photo');
          rm.addEventListener('click', async () => {
            try {
              if (mode === 'cloud') {
                await cloud.db.doc('photos/' + ph.id).delete();
                try { await cloud.assets.delete(ph.assetId); } catch (e) {}
              } else { DB.del(ph.id); localList = localList.filter(p => p !== ph); rebuild(); }
            } catch (e) {}
          });
          fig.appendChild(rm);
        }
      } else {
        const add = document.createElement(canAdd() ? 'button' : 'div'); add.className = 'ph empty' + (canAdd() ? '' : ' static');
        add.innerHTML = canAdd() ? '<div><b>＋</b><span>tap to add a photo</span></div>' : '<div><b>♡</b><span>a memory goes here</span></div>';
        if (canAdd()) { add.setAttribute('aria-label', 'Add a photo'); add.addEventListener('click', () => fileInput.click()); }
        const cap = document.createElement('figcaption'); cap.className = 'cap ghost'; cap.textContent = defCap(idx);
        fig.append(add, cap);
      }
      slot.appendChild(fig); board.appendChild(slot);
    }
    $('#galCount').textContent = (spread + 1) + ' / ' + spreads;
    $('#galPrev').disabled = spread === 0;
    $('#galNext').disabled = spread >= spreads - 1;
  }
  $('#galPrev').addEventListener('click', () => { spread--; layoutGallery(); });
  $('#galNext').addEventListener('click', () => { spread++; layoutGallery(); });
  addBtn.addEventListener('click', () => fileInput.click());

  /* Local mode only: bundle the added photos so they can be committed to the site and seen by everyone */
  function loadZip() {
    return new Promise((res, rej) => {
      if (window.JSZip) return res(window.JSZip);
      const s = document.createElement('script');
      s.src = 'jszip.min.js';
      s.onload = () => res(window.JSZip); s.onerror = rej; document.head.appendChild(s);
    });
  }
  exportBtn.addEventListener('click', async () => {
    const label = exportBtn.textContent; exportBtn.disabled = true; exportBtn.textContent = 'Packing…';
    try {
      const JSZip = await loadZip(), zip = new JSZip();
      const list = (window.BIRTHDAY_PHOTOS || []).map(p => ({ src: p.src, caption: p.caption }));
      localList.forEach((p, i) => {
        const name = 'photos/memory' + p.t + '_' + (i + 1) + '.jpg';
        zip.file(name, p.src.split(',')[1], { base64: true });
        list.push({ src: name, caption: p.caption });
      });
      zip.file('photos.js', 'window.BIRTHDAY_PHOTOS = ' + JSON.stringify(list, null, 2) + ';\n');
      zip.file('README.txt', 'Copy the photos folder and photos.js into your website project (replace the old photos.js), then commit and push to GitHub. Vercel will redeploy and everyone who opens the link will see the photos.');
      const blob = await zip.generateAsync({ type: 'blob' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'sunny-photos.zip';
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) { alert('Could not pack the photos. Please check your internet connection and try again.'); }
    exportBtn.disabled = false; exportBtn.textContent = label;
  });

  function shrink(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const max = 1100, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(b => (b ? resolve(b) : reject()), 'image/jpeg', .86);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(); };
      img.src = url;
    });
  }
  const toDataURL = blob => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
  fileInput.addEventListener('change', async () => {
    const files = Array.from(fileInput.files || []).filter(f => f.type.startsWith('image/'));
    addBtn.disabled = true; addBtn.textContent = 'Saving…';
    let ok = 0;
    for (const f of files) {
      try {
        const blob = await shrink(f), n = photos.length, t = Date.now();
        if (mode === 'cloud') {
          const r = await cloud.assets.upload(blob);
          const id = 'p' + t.toString(36) + Math.random().toString(36).slice(2, 5);
          await cloud.db.doc('photos/' + id).set({ assetId: r.id, caption: defCap(n), t });
        } else {
          const o = { id: 'up' + t + Math.random().toString(36).slice(2, 6), src: await toDataURL(blob), caption: defCap(n), t };
          localList.push(o); DB.put(o); photos = cfgList.concat(localList);
        }
        ok++;
      } catch (e) {}
    }
    fileInput.value = ''; addBtn.disabled = false; addBtn.textContent = '＋ Add photos';
    if (ok) { jumpLast = true; rebuild(); const [x, y] = centerOf(board); burst(x, y, 16, 120); }
  });

  /* ---------- page 4: cake ---------- */
  const wishLine = $('#wishLine'), blowBtn = $('#blowBtn'), cake = $('#cake'), cakeWrap = $('#cakeWrap');
  let blown = false;
  wishLine.textContent = C.cake.before;
  function setCandles(out) {
    blown = out;
    cake.classList.toggle('blown', out);
    wishLine.textContent = out ? C.cake.after : C.cake.before;
    wishLine.classList.toggle('done', out);
    blowBtn.textContent = out ? 'Light them again' : 'Blow out the candles';
    if (out) {
      cakeWrap.classList.remove('blown-anim'); void cakeWrap.offsetWidth; cakeWrap.classList.add('blown-anim');
      const [x, y] = centerOf(cakeWrap);
      burst(x, y - 20, 34, Math.min(innerWidth, 520) * .5);
      setTimeout(() => burst(innerWidth * .2, y, 14, 110), 250);
      setTimeout(() => burst(innerWidth * .8, y, 14, 110), 450);
    }
  }
  blowBtn.addEventListener('click', () => setCandles(!blown));
  $$('.candle').forEach(c => c.addEventListener('click', () => { if (!blown) setCandles(true); }));

  /* ---------- page 5: secret messages ---------- */
  const secBox = $('#secrets'), modal = $('#modal'), modalText = $('#modalText');
  let readCount = 0, lastTile = null;
  C.secrets.forEach((s, i) => {
    const b = document.createElement('button'); b.className = 'sec';
    b.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-heart"/></svg><span>' + esc(s.label) + '</span>';
    b.addEventListener('click', () => {
      lastTile = b; modalText.textContent = s.text; modal.hidden = false;
      if (!b.classList.contains('read')) { b.classList.add('read'); readCount++; }
      const [x, y] = centerOf(b); burst(x, y, 14, 110);
      $('#secretSub').textContent = readCount >= C.secrets.length ? 'You found every secret message ♡' : readCount + ' of ' + C.secrets.length + ' opened';
      $('#modalClose').focus();
    });
    secBox.appendChild(b);
  });
  function closeModal() { if (!modal.hidden) { modal.hidden = true; if (lastTile) lastTile.focus({ preventScroll: true }); } }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  /* ---------- page 6: gift ---------- */
  function fitFinal() {
    const p = $('#finalText'), card = $('#finalCard');
    let fs = Math.min(30, innerHeight * .045 + 10);
    p.style.fontSize = fs + 'px';
    while (fs > 12 && card.scrollHeight > card.clientHeight + 1) { fs -= .5; p.style.fontSize = fs + 'px'; }
  }
  const gift = $('#gift'), fin = $('#final');
  $('#finalText').innerHTML = C.finalMessage.split(' ').map((w, i) => '<span class="w" style="--i:' + i + '">' + esc(w) + ' </span>').join('');
  gift.addEventListener('click', () => {
    if (giftOpened) return;
    giftOpened = true; party = true;
    gift.classList.add('open'); fin.classList.add('opened');
    $('#finalTitle').textContent = 'Just for you ♡';
    setTimeout(fitFinal, 1200);
    const [x, y] = centerOf(gift);
    burst(x, y, 40, 220);
    [500, 1100, 1800].forEach(t => setTimeout(() => burst(rand(innerWidth * .15, innerWidth * .85), rand(innerHeight * .2, innerHeight * .5), 18, 140), t));
  });

  function resetAll() {
    giftOpened = false; party = false; sheet = 0; blown = false;
    gift.classList.remove('open'); fin.classList.remove('opened');
    $('#finalTitle').textContent = 'One last surprise';
    cake.classList.remove('blown'); wishLine.textContent = C.cake.before; wishLine.classList.remove('done'); blowBtn.textContent = 'Blow out the candles';
    env.classList.remove('open');
    readCount = 0; $$('.sec').forEach(s => s.classList.remove('read')); $('#secretSub').textContent = 'Tap each little envelope to open it.';
  }

  /* ---------- keep everything fitted ---------- */
  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (cur === 1) fitLetter(); if (cur === 2) layoutGallery(); if (giftOpened) fitFinal(); }, 80); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (cur === 1) fitLetter(); });
  go(0);
})();
