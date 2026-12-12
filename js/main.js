/* =========================================================
   PORTOFOLIO NABIL RAKHA — main.js
   Daftar isi: 1 Konfigurasi & Data · 2 Util · 3 Web Audio · 4 Pengaturan
   5 Modal · 6 Navbar+Maskot · 7 Hero · 8 Foto interaktif · 9 Portfolio
   10 Galeri · 11 Kontak · 12 Guestbook · 13 Init
   ========================================================= */
(() => {
'use strict';

/* ---------- 1. KONFIGURASI & DATA (EDIT DI SINI) ---------- */
const CONFIG = {
  // Nomor WhatsApp format internasional tanpa "+" (contoh: '6281234567890').
  // Dikosongkan = pesan disalin ke clipboard lalu link WhatsApp Rakha dibuka.
  waNumber: '',
  waLink: 'https://wa.me/message/4IEI73LZUBSIA1',
  email: 'nabilrakha17@gmail.com',
  storageKeys: { guestbook: 'rakha_guestbook_v1', settings: 'rakha_settings_v1' },
  maxGuestEntries: 50
};

// Ganti judul, tahun, kategori, software, deskripsi, dan gambar di bawah ini.
// Gambar proyek: assets/posters/poster-1..6.svg (atau .jpg/.png, sesuaikan path).
const DATA = {
  projects: [
    { title: '[Judul Proyek 1] Poster Event Kampus', year: '2025', category: 'Poster', software: ['CorelDRAW', 'Photoshop'], img: 'assets/posters/poster-1.svg', desc: '[Tulis konsep desain: tujuan poster, pilihan warna, tipografi, dan pesan utama.]' },
    { title: '[Judul Proyek 2] Feed Instagram', year: '2025', category: 'Social Media Design', software: ['Canva', 'PixelLab'], img: 'assets/posters/poster-2.svg', desc: '[Tulis konsep desain: gaya visual, konsistensi feed, dan target audiens.]' },
    { title: '[Judul Proyek 3] Poster Seminar', year: '2025', category: 'Poster', software: ['CorelDRAW'], img: 'assets/posters/poster-3.svg', desc: '[Tulis konsep desain: hierarki informasi dan elemen ilustrasi vektor.]' },
    { title: '[Judul Proyek 4] Cover Reels', year: '2026', category: 'Social Media Design', software: ['CapCut', 'Alight Motion'], img: 'assets/posters/poster-4.svg', desc: '[Tulis konsep desain: gerak, transisi, dan efek visual yang dipakai.]' },
    { title: '[Judul Proyek 5] Banner Kepanitiaan', year: '2026', category: 'Poster', software: ['Photoshop', 'Canva'], img: 'assets/posters/poster-5.svg', desc: '[Tulis konsep desain: komposisi foto, tema acara, dan palet warna.]' },
    { title: '[Judul Proyek 6] Desain Merchandise', year: '2026', category: 'Poster / Social Media Design', software: ['CorelDRAW', 'Photoshop'], img: 'assets/posters/poster-6.svg', desc: '[Tulis konsep desain: ide visual, bahan cetak, dan hasil akhir.]' }
  ],
  certificates: [
    { title: '[Nama Sertifikat 1]', year: '2025', category: 'Sertifikat', tags: ['[Penerbit]'], img: 'assets/certificates/cert-1.svg', desc: '[Keterangan singkat: pelatihan/kompetisi apa dan apa yang dipelajari.]' },
    { title: '[Nama Sertifikat 2]', year: '2025', category: 'Sertifikat', tags: ['[Penerbit]'], img: 'assets/certificates/cert-2.svg', desc: '[Keterangan singkat sertifikat.]' },
    { title: '[Nama Sertifikat 3]', year: '2026', category: 'Sertifikat', tags: ['[Penerbit]'], img: 'assets/certificates/cert-3.svg', desc: '[Keterangan singkat sertifikat.]' }
  ],
  awards: [
    { title: '[Nama Penghargaan 1]', year: '2025', category: 'Penghargaan', tags: ['[Penyelenggara]'], img: 'assets/awards/award-1.svg', desc: '[Keterangan singkat: lomba, peringkat, dan karya yang dinilai.]' },
    { title: '[Nama Penghargaan 2]', year: '2026', category: 'Penghargaan', tags: ['[Penyelenggara]'], img: 'assets/awards/award-2.svg', desc: '[Keterangan singkat penghargaan.]' },
    { title: '[Nama Penghargaan 3]', year: '2026', category: 'Penghargaan', tags: ['[Penyelenggara]'], img: 'assets/awards/award-3.svg', desc: '[Keterangan singkat penghargaan.]' }
  ]
};

// Komentar awal guestbook (hanya dipakai saat localStorage masih kosong).
const SEED_COMMENTS = [
  { name: 'Alya', message: 'Desainnya rapi dan warnanya enak dilihat. Semangat terus, Rakha!', days: 3 },
  { name: 'Dimas', message: 'Poster-posternya komunikatif, pesannya langsung tersampaikan.', days: 6 },
  { name: 'Salsa', message: 'Suka banget sama animasi maskot di navbar. Lucu!', days: 9 }
];
const DEFAULT_AVATAR = 'assets/avatar-default.svg';
const SECTION_IDS = ['home', 'about', 'portfolio', 'contact'];

/* ---------- 2. UTIL ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const store = {
  get(k, fb) { try { const v = localStorage.getItem(k); return v === null ? fb : JSON.parse(v); } catch (e) { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const state = { sound: true, reduceMotion: false, filter: 'projects', active: 'home' };

function notify(msg) {
  const n = document.createElement('div');
  n.className = 'glass'; n.setAttribute('role', 'status'); n.textContent = msg;
  Object.assign(n.style, { position: 'fixed', left: '50%', bottom: '28px', transform: 'translate(-50%,20px)', zIndex: 200, padding: '12px 22px', borderRadius: '999px', color: '#F8FAFC', fontSize: '.85rem', opacity: 0, maxWidth: '90vw', textAlign: 'center', transition: 'opacity .3s, transform .4s cubic-bezier(.22,1,.36,1)' });
  document.body.appendChild(n);
  requestAnimationFrame(() => { n.style.opacity = 1; n.style.transform = 'translate(-50%,0)'; });
  setTimeout(() => { n.style.opacity = 0; setTimeout(() => n.remove(), 400); }, 2600);
}
// Set variabel CSS tanpa animasi (dipakai saat posisi awal & resize)
function setNoAnim(el, vars) {
  el.style.transition = 'none';
  Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
  void el.offsetWidth; el.style.transition = '';
}
const scrollBehavior = () => (state.reduceMotion ? 'auto' : 'smooth');

/* ---------- 3. WEB AUDIO (suara sintetis, tanpa file MP3) ---------- */
const Sfx = (() => {
  let ctx = null, master = null, unlocked = false, lastHover = 0;
  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.18; master.connect(ctx.destination);
    return ctx;
  }
  // Browser mewajibkan interaksi pengguna sebelum audio boleh bunyi
  function unlock() {
    if (unlocked) return; unlocked = true;
    const c = init(); if (c && c.state === 'suspended') c.resume();
  }
  function tone({ f = 440, to = null, t = 0.12, type = 'sine', v = 0.5, delay = 0 }) {
    const now = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, now);
    if (to) o.frequency.exponentialRampToValueAtTime(to, now + t);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(v, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t);
    o.connect(g); g.connect(master); o.start(now); o.stop(now + t + 0.03);
  }
  const presets = {
    hover: () => tone({ f: 880, to: 1180, t: 0.06, v: 0.22 }),
    click: () => tone({ f: 520, to: 300, t: 0.1, type: 'triangle', v: 0.6 }),
    tab: () => { tone({ f: 660, t: 0.08, v: 0.5 }); tone({ f: 990, t: 0.12, v: 0.4, delay: 0.06 }); },
    pop: () => { tone({ f: 300, to: 900, t: 0.16, v: 0.6 }); tone({ f: 1200, t: 0.1, v: 0.25, delay: 0.1 }); },
    success: () => [523, 659, 784].forEach((f, i) => tone({ f, t: 0.14, v: 0.45, delay: i * 0.08 }))
  };
  function play(name) {
    if (!state.sound || !unlocked) return;
    const c = init(); if (!c) return;
    if (c.state === 'suspended') c.resume();
    if (name === 'hover') { const n = performance.now(); if (n - lastHover < 60) return; lastHover = n; }
    if (presets[name]) presets[name]();
  }
  return { unlock, play };
})();

/* ---------- 4. PENGATURAN (OPTION) ---------- */
function applySettings() {
  document.body.classList.toggle('reduce-motion', state.reduceMotion);
  [['#toggle-sound', state.sound], ['#toggle-motion', state.reduceMotion]].forEach(([sel, on]) => {
    const b = $(sel); if (!b) return;
    b.setAttribute('aria-checked', String(on)); $('b', b).textContent = on ? 'ON' : 'OFF';
  });
}
function loadSettings() {
  const saved = store.get(CONFIG.storageKeys.settings, null);
  const prefersReduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  state.sound = saved ? saved.sound !== false : true;
  state.reduceMotion = saved ? !!saved.reduceMotion : prefersReduced;
  applySettings();
}
function saveSettings() { store.set(CONFIG.storageKeys.settings, { sound: state.sound, reduceMotion: state.reduceMotion }); }
function initSettings() {
  $('#toggle-sound').addEventListener('click', () => {
    state.sound = !state.sound; applySettings(); saveSettings(); Sfx.play('click');
  });
  $('#toggle-motion').addEventListener('click', () => {
    state.reduceMotion = !state.reduceMotion; applySettings(); saveSettings(); updateParallax();
  });
}

/* ---------- 5. MODAL ---------- */
let openStack = [], lastFocus = null;
function openModal(id) {
  const m = document.getElementById(id); if (!m) return;
  lastFocus = document.activeElement;
  m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; openStack.push(m);
  Sfx.play('pop');
  setTimeout(() => { const c = $('.modal-close', m); (c || m).focus({ preventScroll: true }); }, 60);
}
function closeModal(m, restoreFocus = true) {
  if (!m) return;
  m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true');
  openStack = openStack.filter(x => x !== m);
  if (!openStack.length) document.body.style.overflow = '';
  if (restoreFocus && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
function initModals() {
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-close]'); if (c) closeModal(c.closest('.modal'));
  });
  document.addEventListener('keydown', e => {
    const top = openStack[openStack.length - 1]; if (!top) return;
    if (e.key === 'Escape') { closeModal(top); return; }
    if (e.key === 'Tab') { // jebakan fokus sederhana
      const f = $$('button,a[href],input,textarea,[tabindex]:not([tabindex="-1"])', top).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ---------- 6. NAVBAR + MASKOT ---------- */
let navLock = false, lockTimer = null;
const navLinks = () => $$('.nav-link');
function positionNav(animate) {
  const link = navLinks().find(l => l.dataset.target === state.active); if (!link) return;
  const vars = { '--ix': link.offsetLeft + 'px', '--iw': link.offsetWidth + 'px' };
  const mv = { '--mx': (link.offsetLeft + link.offsetWidth / 2) + 'px' };
  if (animate) {
    Object.entries(vars).forEach(([k, v]) => $('#nav-indicator').style.setProperty(k, v));
    Object.entries(mv).forEach(([k, v]) => $('#nav-mascot').style.setProperty(k, v));
  } else { setNoAnim($('#nav-indicator'), vars); setNoAnim($('#nav-mascot'), mv); }
}
function reactMascot(id) {
  const m = $('#nav-mascot'); if (state.reduceMotion) return;
  m.classList.remove('is-hop', 'is-wave', 'is-happy'); void m.offsetWidth;
  m.classList.add('is-hop');
  if (id === 'home' || id === 'contact') m.classList.add('is-wave');
  else m.classList.add('is-happy');
  clearTimeout(reactMascot.t);
  reactMascot.t = setTimeout(() => m.classList.remove('is-hop', 'is-wave', 'is-happy'), 1100);
}
function setActive(id, opts = {}) {
  if (!SECTION_IDS.includes(id)) return;
  const changed = id !== state.active;
  state.active = id;
  navLinks().forEach(l => {
    const on = l.dataset.target === id;
    l.classList.toggle('is-active', on);
    if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
  });
  positionNav(!opts.instant);
  if (changed && !opts.instant) { reactMascot(id); }
}
function lockSpy() { navLock = true; clearTimeout(lockTimer); lockTimer = setTimeout(() => { navLock = false; spy(); }, 1100); }
function goTo(id) {
  const el = document.getElementById(id); if (!el) return;
  lockSpy(); setActive(id);
  el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  try { history.replaceState(null, '', '#' + id); } catch (e) { /* abaikan */ }
}
function spy() {
  if (navLock) return;
  let current = SECTION_IDS[0];
  SECTION_IDS.forEach(id => { if (document.getElementById(id).getBoundingClientRect().top <= innerHeight * 0.4) current = id; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
  setActive(current);
}
let ticking = false;
function onScroll() {
  if (navLock) { clearTimeout(lockTimer); lockTimer = setTimeout(() => { navLock = false; spy(); }, 160); }
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { spy(); updateParallax(); ticking = false; });
}
function initNav() {
  navLinks().forEach(l => l.addEventListener('click', e => { e.preventDefault(); goTo(l.dataset.target); }));
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { positionNav(false); positionTabs(false); });
  setActive(location.hash.slice(1) && SECTION_IDS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home', { instant: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { positionNav(false); positionTabs(false); });
  addEventListener('load', () => { positionNav(false); positionTabs(false); spy(); });
}

/* ---------- 7. HERO (parallax, partikel, tombol game) ---------- */
function updateParallax() {
  const layers = $$('.mountain');
  if (state.reduceMotion) { layers.forEach(l => l.style.setProperty('--py', '0px')); return; }
  if (scrollY > innerHeight * 1.3) return;
  layers.forEach(l => l.style.setProperty('--py', (scrollY * parseFloat(l.dataset.depth || 0)).toFixed(1) + 'px'));
}
function initParticles() {
  const box = $('#particles'); if (!box) return;
  const count = innerWidth < 640 ? 16 : 32, frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span'); p.className = 'particle';
    p.style.left = (Math.random() * 100).toFixed(1) + '%';
    p.style.top = (Math.random() * 75).toFixed(1) + '%';
    p.style.setProperty('--s', (2 + Math.random() * 3).toFixed(1) + 'px');
    p.style.setProperty('--d', (4 + Math.random() * 6).toFixed(1) + 's');
    p.style.setProperty('--delay', (-Math.random() * 8).toFixed(1) + 's');
    frag.appendChild(p);
  }
  box.appendChild(frag);
}
function initHero() {
  $('#btn-start').addEventListener('click', () => goTo('about'));
  $('#btn-option').addEventListener('click', () => openModal('modal-option'));
  $('#btn-exit').addEventListener('click', () => openModal('modal-exit'));
  $('#exit-contact').addEventListener('click', () => { closeModal($('#modal-exit'), false); goTo('contact'); });
  $('#exit-back').addEventListener('click', () => { closeModal($('#modal-exit'), false); goTo('portfolio'); });
  $('#btn-cv').addEventListener('click', () => openModal('modal-cv'));
  $('#btn-projects').addEventListener('click', () => goTo('portfolio'));
  $('#btn-print-cv').addEventListener('click', () => window.print());
  initParticles(); updateParallax();
}

/* ---------- 8. FOTO PROFIL INTERAKTIF (reveal mengikuti kursor / sentuhan) ---------- */
function initProfilePhoto() {
  const box = $('#profile-photo-box'), top = $('#profile-layer-top'); if (!box || !top) return;
  const radius = () => (innerWidth < 640 ? 90 : 120);
  let down = false;
  const move = e => {
    const r = top.getBoundingClientRect();
    top.style.setProperty('--x', (e.clientX - r.left) + 'px');
    top.style.setProperty('--y', (e.clientY - r.top) + 'px');
  };
  const show = e => { move(e); top.style.setProperty('--r', (state.reduceMotion ? radius() : radius()) + 'px'); box.classList.add('is-active'); };
  const hide = () => { top.style.setProperty('--r', '0px'); down = false; };
  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(e); });
  box.addEventListener('pointerdown', e => { down = true; show(e); });
  box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || down) move(e); });
  box.addEventListener('pointerleave', hide);
  box.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') hide(); });
  box.addEventListener('pointercancel', hide);
}

/* ---------- 9. PORTFOLIO (tab, grid, modal detail, folder) ---------- */
function positionTabs(animate) {
  const btn = $('.tab-btn.is-active'), ind = $('#tab-indicator'); if (!btn || !ind) return;
  const vars = { '--tx': btn.offsetLeft + 'px', '--tw': btn.offsetWidth + 'px' };
  if (animate) Object.entries(vars).forEach(([k, v]) => ind.style.setProperty(k, v)); else setNoAnim(ind, vars);
}
function renderGrid(filter) {
  const grid = $('#portfolio-grid'); grid.textContent = '';
  const isProject = filter === 'projects', frag = document.createDocumentFragment();
  DATA[filter].forEach((item, i) => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'work-card glass'; card.style.setProperty('--i', i);
    card.setAttribute('aria-label', (isProject ? 'Detail ' : 'Lihat sertifikat ') + item.title);
    const th = document.createElement('span'); th.className = 'work-thumb';
    const img = document.createElement('img'); img.src = item.img; img.alt = item.title; img.loading = 'lazy'; th.appendChild(img);
    const info = document.createElement('span'); info.className = 'work-info';
    const h = document.createElement('h4'); h.textContent = item.title;
    const b = document.createElement('span'); b.className = 'work-btn'; b.textContent = isProject ? 'DETAILS' : 'VIEW CERTIFICATE';
    info.append(h, b); card.append(th, info);
    card.addEventListener('click', () => openDetail(item));
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}
function setFilter(filter, instant) {
  if (!DATA[filter]) return;
  const same = filter === state.filter;
  state.filter = filter;
  $$('.tab-btn').forEach(b => {
    const on = b.dataset.filter === filter;
    b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on));
  });
  positionTabs(!instant);
  const grid = $('#portfolio-grid');
  if (instant || same || state.reduceMotion) { renderGrid(filter); return; }
  grid.classList.add('is-leaving');
  setTimeout(() => { renderGrid(filter); grid.classList.remove('is-leaving'); }, 280);
}
function openDetail(item) {
  $('#detail-img').src = item.img; $('#detail-img').alt = item.title;
  $('#detail-title').textContent = item.title;
  $('#detail-year').textContent = item.year;
  $('#detail-category').textContent = item.category;
  $('#detail-desc').textContent = item.desc;
  const wrap = $('#detail-badges'); wrap.textContent = '';
  (item.software || item.tags || []).forEach(t => {
    const s = document.createElement('span'); s.className = 'badge'; s.textContent = t; wrap.appendChild(s);
  });
  openModal('modal-detail');
}
function initPortfolio() {
  $$('.tab-btn').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));
  $$('.folder-card').forEach(f => f.addEventListener('click', () => { setFilter(f.dataset.tab); goTo('portfolio'); }));
  renderGrid(state.filter); positionTabs(false);
}

/* ---------- 10. GALERI MIRING (tap di mobile = luruskan kartu) ---------- */
function initGallery() {
  const cards = $$('.polaroid');
  cards.forEach(c => {
    c.tabIndex = 0; c.setAttribute('role', 'button');
    const toggle = () => { const on = !c.classList.contains('is-open'); cards.forEach(x => x.classList.remove('is-open')); c.classList.toggle('is-open', on); };
    c.addEventListener('click', toggle);
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.polaroid')) cards.forEach(x => x.classList.remove('is-open')); });
}

/* ---------- 11. KONTAK (Direct Message → WhatsApp / Email) ---------- */
function initContact() {
  const form = $('#contact-form'); if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || 'wa';
    const name = $('#contact-name').value.trim(), contact = $('#contact-contact').value.trim(), msg = $('#contact-message').value.trim();
    if (!name || !contact || !msg) return;
    const text = `Halo Rakha, saya ${name} (${contact}).\n\n${msg}`;
    if (via === 'email') {
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Pesan dari portofolio: ' + name)}&body=${encodeURIComponent(text)}`;
    } else if (CONFIG.waNumber) {
      window.open(`https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else {
      try { await navigator.clipboard.writeText(text); notify('Pesan disalin. Tempel di chat WhatsApp Rakha.'); }
      catch (err) { notify('Buka WhatsApp lalu tulis pesanmu.'); }
      window.open(CONFIG.waLink, '_blank', 'noopener');
    }
    Sfx.play('success'); form.reset();
  });
}

/* ---------- 12. GUESTBOOK (localStorage) ----------
   OPSIONAL — integrasi Firebase/Supabase:
   ganti loadComments() dan saveComments() agar membaca/menulis ke database,
   misalnya supabase.from('guestbook').select() dan .insert(entry).
   Sisanya (render & form) tidak perlu diubah. */
let guestAvatar = DEFAULT_AVATAR, comments = [];
function loadComments() {
  let list = store.get(CONFIG.storageKeys.guestbook, null);
  if (!Array.isArray(list)) {
    list = SEED_COMMENTS.map((c, i) => ({ id: 'seed' + i, name: c.name, message: c.message, avatar: DEFAULT_AVATAR, time: new Date(Date.now() - c.days * 864e5).toISOString() }));
    store.set(CONFIG.storageKeys.guestbook, list);
  }
  return list;
}
function saveComments() { return store.set(CONFIG.storageKeys.guestbook, comments); }
function renderComments() {
  const ul = $('#guestbook-list'); ul.textContent = '';
  const fmt = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
  if (!comments.length) { const li = document.createElement('li'); li.textContent = 'Belum ada komentar. Jadilah yang pertama.'; ul.appendChild(li); return; }
  comments.forEach(c => {
    const li = document.createElement('li'); li.className = 'guest-item';
    const img = document.createElement('img'); img.className = 'guest-avatar'; img.src = c.avatar || DEFAULT_AVATAR; img.alt = ''; img.width = 44; img.height = 44;
    const body = document.createElement('div'); body.className = 'guest-body';
    const meta = document.createElement('div'); meta.className = 'guest-meta';
    const nm = document.createElement('strong'); nm.textContent = c.name;
    const tm = document.createElement('time'); tm.dateTime = c.time; tm.textContent = fmt.format(new Date(c.time));
    const p = document.createElement('p'); p.textContent = c.message;
    meta.append(nm, tm); body.append(meta, p); li.append(img, body); ul.appendChild(li);
  });
}
// Perkecil foto ke 96×96 agar hemat kuota localStorage
function resizeAvatar(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('Gagal membaca file'));
    fr.onload = () => {
      const im = new Image();
      im.onerror = () => reject(new Error('Gambar tidak valid'));
      im.onload = () => {
        const s = 96, cv = document.createElement('canvas'); cv.width = cv.height = s;
        const side = Math.min(im.width, im.height), sx = (im.width - side) / 2, sy = (im.height - side) / 2;
        cv.getContext('2d').drawImage(im, sx, sy, side, side, 0, 0, s, s);
        resolve(cv.toDataURL('image/jpeg', 0.82));
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function initGuestbook() {
  const form = $('#guestbook-form'); if (!form) return;
  comments = loadComments(); renderComments();
  $('#guest-avatar').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    if (!f.type.startsWith('image/')) { notify('Pilih file gambar.'); e.target.value = ''; return; }
    if (f.size > 5 * 1024 * 1024) { notify('Ukuran foto maksimal 5 MB.'); e.target.value = ''; return; }
    try { guestAvatar = await resizeAvatar(f); $('#guest-avatar-preview').src = guestAvatar; }
    catch (err) { notify(err.message); }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#guest-name').value.trim(), message = $('#guest-message').value.trim();
    if (!name || !message) return;
    comments.unshift({ id: 'c' + Date.now(), name, message, avatar: guestAvatar, time: new Date().toISOString() });
    comments = comments.slice(0, CONFIG.maxGuestEntries);
    if (!saveComments()) notify('Penyimpanan penuh, komentar hanya tampil sementara.');
    else notify('Komentar terkirim. Terima kasih!');
    renderComments(); Sfx.play('success');
    form.reset(); guestAvatar = DEFAULT_AVATAR; $('#guest-avatar-preview').src = DEFAULT_AVATAR;
  });
}

/* ---------- 13. SUARA GLOBAL & INIT ---------- */
function initSound() {
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, Sfx.unlock, { once: true, passive: true }));
  const HOVER = '.btn-capsule,.btn-glass,.nav-link,.tab-btn,.folder-card,.work-card,.social-link,.skill,.polaroid';
  let lastEl = null;
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest(HOVER);
    if (el && el !== lastEl) Sfx.play('hover');
    lastEl = el;
  });
  document.addEventListener('click', e => {
    if (e.target.closest('.nav-link,.tab-btn,.folder-card')) Sfx.play('tab');
    else if (e.target.closest('.polaroid,.btn-capsule,.btn-glass,.social-link,.work-card,.switch,.modal-close')) {
      if (!e.target.closest('#btn-option,#btn-exit,#btn-cv,.work-card')) Sfx.play('click');
    }
  });
}
function init() {
  loadSettings();
  initSettings(); initModals(); initNav(); initHero();
  initProfilePhoto(); initPortfolio(); initGallery(); initContact(); initGuestbook(); initSound();
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
