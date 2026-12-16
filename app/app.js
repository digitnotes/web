/* DigitNotes 2.0 – aplikacija (brez zunanjih knjižnic) */
'use strict';
const API = (window.DN_API || '').replace(/\/$/, '');
const SITE = '../';
const VER = '3.1.0';

// ============================================================ ikone
const P = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  star: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.9 17 22l-5-3-5 3 1.5-8.1"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>', l: '<path d="m15 18-6-6 6-6"/>', r: '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M20 6 9 17l-5-5"/>', edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', up: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  pdf: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15h6M9 18h4"/>',
  cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  img: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>', swap: '<path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', alert: '<path d="m10.3 3.9-8.5 14.7A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.4L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>', chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-3"/>',
  u_cup: '<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2M10 2v2M14 2v2"/>', u_flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.4.5 1.4 2 2.4 2.5 2.9z"/>',
  micx: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 11.5 5.4M19 10v1a7 7 0 0 1-.5 2.6M12 18v4M3 3l18 18"/>', vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>', u_swap: '<path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/>', u_note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>', u_okc: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>', u_ban: '<circle cx="12" cy="12" r="10"/><path d="m5 5 14 14"/>',
  u_chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', u_cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>', u_quiz: '<path d="M9 11l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="3"/>', u_sum: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  u_pin: '<path d="M12 17v5M9 3h6l-1 6 4 4H6l4-4z"/>', u_hw: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>', u_mailo: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>', u_palm: '<path d="M12 22V11M12 11c-2-4-6-5-9-4 3 0 6 2 7 5M12 11c2-4 6-5 9-4-3 0-6 2-7 5M12 11c0-4-2-7-5-8 2 2 3 5 3 8M12 11c0-4 2-7 5-8-2 2-3 5-3 8"/>',
  s_ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>', s_calc: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M8.5 6h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18.5h.01M12 18.5h.01M15.5 18.5h.01"/>', s_sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
  s_book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>', s_pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', s_lang: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
  s_flask: '<path d="M9 2h6M10 2v6.5L4.3 18.6A2.3 2.3 0 0 0 6.3 22h11.4a2.3 2.3 0 0 0 2-3.4L14 8.5V2"/><path d="M7 15h10"/>', s_atom: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  s_dna: '<path d="M7 2c0 6 10 8 10 14v6M17 2c0 6-10 8-10 14v6M8.5 6h7M8.5 18h7M10 10h4M10 14h4"/>', s_leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10 0 10-4 16-9 17z"/><path d="M4 21c4-6 8-9 12-11"/>', s_globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  s_map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>', s_hist: '<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-7 10 7z"/>', s_brush: '<path d="M18.4 2.6a2 2 0 0 1 3 3L12 15l-3-3z"/><path d="M9 12c-3 0-4 2-4 4s-1 3-3 4c3 1 8 1 9-3 .4-1.4 0-3-2-5z"/>',
  s_music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', s_sport: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>', s_laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>', s_code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
  s_gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>', s_heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>', s_mask: '<path d="M2 4h20v6a10 10 0 0 1-20 0z"/><path d="M8 9h.01M16 9h.01M8 14s1.5 2 4 2 4-2 4-2"/>',
  s_coins: '<circle cx="9" cy="9" r="6"/><path d="M15.4 4.6A6 6 0 1 1 9.6 15.4M9 6.5v5M7 9h4"/>', s_chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>', s_planet: '<circle cx="12" cy="12" r="5"/><path d="M5.6 15.5C3 17.6 2.3 19.4 3.2 20s3.4-.3 6.8-2.6M18.4 8.5C21 6.4 21.7 4.6 20.8 4s-3.4.3-6.8 2.6"/>',
  s_cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>', s_brain: '<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5A3 3 0 0 0 4 8a3 3 0 0 0 .5 5A3 3 0 0 0 7 18a3 3 0 0 0 5 1V4.5A2.5 2.5 0 0 0 9.5 2zM14.5 2A2.5 2.5 0 0 1 17 4.5v.5a3 3 0 0 1 3 3 3 3 0 0 1-.5 5A3 3 0 0 1 17 18a3 3 0 0 1-5 1"/>',
  s_star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  chev: '<path d="m6 9 6 6 6-6"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>', menu: '<path d="M4 7h16M4 12h10M4 17h16"/>', newc: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6M12 2v3"/>', mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>', globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>', vol: '<path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>', copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', rot: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', crop: '<path d="M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2"/>', play: '<path d="m6 4 14 8-14 8z"/>', pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>', stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>', db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.7-4 3-9 3s-9-1.3-9-3M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>', more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>'
};
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;

// ============================================================ pomočniki
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const pd = s => new Date(s + 'T00:00:00');
const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); };
const today = () => iso(new Date());
const wdOf = s => (pd(s).getDay() + 6) % 7;
const fmtD = s => pd(s).toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtS = s => pd(s).toLocaleDateString('sl-SI', { day: 'numeric', month: 'numeric' });
const fmtT = t => new Date(t).toLocaleString('sl-SI', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const DAYS = ['Ponedeljek', 'Torek', 'Sreda', 'Četrtek', 'Petek'];
const nodia = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd');
const isApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const DT = { 1: ['07:10', '07:55'], 2: ['08:00', '08:45'], 3: ['08:50', '09:35'], 4: ['09:40', '10:25'], 5: ['10:30', '11:15'], 6: ['11:20', '12:05'], 7: ['12:10', '12:55'], 8: ['13:00', '13:45'], 9: ['13:50', '14:35'] };
const toMin = x => +x.slice(0, 2) * 60 + +x.slice(3, 5);
const pl = (n, a, b, c, d) => `${n} ${n % 100 === 1 ? a : n % 100 === 2 ? b : (n % 100 === 3 || n % 100 === 4) ? c : d}`;
const nphoto = n => pl(n, 'fotografija', 'fotografiji', 'fotografije', 'fotografij');
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };

function toast(m, err) { const t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = m; $('toasts').appendChild(t); setTimeout(() => t.remove(), 3800); }
let MODAL_CLOSE = null;
function modal(html, opt = {}) { const m = $('modal'); m.innerHTML = `<div class="sheet ${opt.wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`; m.classList.remove('hide'); MODAL_CLOSE = opt.onClose || null; const f = m.querySelector('[autofocus]'); if (f) setTimeout(() => f.focus(), 50); }
function closeModal() { $('modal').classList.add('hide'); $('modal').innerHTML = ''; const f = MODAL_CLOSE; MODAL_CLOSE = null; if (f) f(); }
const sheetHead = (title, sub = '', icon = '') => `<div class="sheet-h">${icon}<div><h3>${title}</h3>${sub ? `<p class="mut sm">${sub}</p>` : ''}</div><button class="btn btn-s btn-i x" data-a="closeModal" aria-label="Zapri">${ic('x')}</button></div>`;
let _cf = null;
function confirmBox(msg, fn, label = 'Potrdi', danger = true) { _cf = fn; modal(`<div class="row" style="align-items:flex-start;margin-bottom:18px"><span style="color:#f59e0b">${ic('alert', 'ic-l')}</span><p>${msg}</p></div><div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn ${danger ? 'btn-d' : 'btn-p'}" data-a="cfOk">${label}</button></div>`); }

// ============================================================ API
const TOKEN_KEY = 'dn2_t';
let TOK = localStorage.getItem(TOKEN_KEY) || '';
async function api(path, body, raw) {
  if (!API) throw new Error('Strežnik ni nastavljen (config.js).');
  let r;
  try { r = await fetch(API + path, { method: body !== undefined ? 'POST' : 'GET', headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(TOK ? { Authorization: 'Bearer ' + TOK } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined }); }
  catch { throw new Error('Ni povezave s strežnikom. Preveri internet.'); }
  if (raw && r.ok) return r;
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && TOK && !path.startsWith('/auth/')) { hardLogout(); throw new Error(j.error || 'Prijava je potekla.'); }
  if (r.status === 428 || r.status === 423) { await refreshMe(); throw new Error('__gate'); }
  if (r.status === 503 && j.maint) { Object.assign(CFG, j.maint); if (!path.startsWith('/auth/')) { renderMaint(); throw new Error('__gate'); } throw new Error('Med vzdrževanjem se lahko prijavi samo administrator.'); }
  if (!r.ok) throw new Error(j.error || 'Napaka (' + r.status + ')');
  return j;
}
// fotografije: varno nalaganje z žetonom → blob URL
const PHC = new Map(), PHQ = new Map();
function photoUrl(id, share) {
  const k = id + (share || '');
  if (PHC.has(k)) return Promise.resolve(PHC.get(k));
  if (PHQ.has(k)) return PHQ.get(k);
  const p = api('/photo?id=' + encodeURIComponent(id) + (share ? '&s=' + encodeURIComponent(share) : ''), undefined, true).then(r => r.blob()).then(b => { const u = URL.createObjectURL(b); PHC.set(k, u); PHQ.delete(k); return u; }).catch(e => { PHQ.delete(k); throw e; });
  PHQ.set(k, p); return p;
}
function hydrate(root = document) {
  root.querySelectorAll('img[data-pid]:not([src])').forEach(im => photoUrl(im.dataset.pid, im.dataset.s).then(u => { im.src = u; }).catch(() => { im.alt = '⚠'; }));
}
async function photoBytes(id, share) { const u = await photoUrl(id, share); return new Uint8Array(await (await fetch(u)).arrayBuffer()); }

// zmanjšanje fotografije (odstrani tudi metapodatke EXIF, npr. lokacijo)
function resize(file, max = 1600) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(url);
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      let q = .74, d = c.toDataURL('image/jpeg', q);
      while (d.length > 1_900_000 && q > .35) { q -= .1; d = c.toDataURL('image/jpeg', q); }
      res(d);
    };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Slike ni mogoče prebrati.')); };
    im.src = url;
  });
}

// ============================================================ stanje
let U = null, CFG = {}, D = {}, A = { users: [], sent: [], stats: null };
let S = { view: 'home', date: today(), week: false, nb: null, tab: 'nb', ai: { nid: null, mode: 'chat', chat: null, msgs: [], busy: false, voice: localStorage.getItem('dn2_santa_voice') !== '0' }, adm: 'users' };
let SHARE = new URLSearchParams(location.search).get('share');
const STANDALONE = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

async function boot() {
  try { CFG = await fetch(API + '/config').then(r => r.json()); } catch { CFG = {}; }
  if (!API) return renderFatal('Strežnik ni nastavljen. V datoteki app/config.js vpiši naslov strežnika.');
  const invT = new URLSearchParams(location.search).get('invite');
  if (invT) return renderInvite(invT);
  if (!TOK) return renderLogin();
  try { const r = await api('/me'); U = r.user; await afterLogin(); }
  catch (e) { if (e.message !== '__gate') renderLogin(); }
}
function renderFatal(m) { $('app').innerHTML = `<div class="auth"><div class="authbox"><div class="authlogo"><img src="${LOGO()}" alt=""><b>DigitNotes</b></div><div class="notice o">${ic('alert')}<div>${esc(m)}</div></div></div></div>`; }
async function refreshMe() { try { const r = await fetch(API + '/me', { headers: { Authorization: 'Bearer ' + TOK } }); if (r.ok) { U = (await r.json()).user; gate(); } } catch { } }
function gate() { // vrne true, če je uporabnik ustavljen pred aplikacijo
  if (!U) { renderLogin(); return true; }
  if (U.status === 'frozen') { renderFrozen(); return true; }
  if (U.role !== 'admin' && (!U.termsOk || U.status === 'onboard')) { renderOnboard(); return true; }
  if (U.role !== 'admin' && U.status === 'parent') { renderParentWait(); return true; }
  return false;
}
async function afterLogin() {
  if (gate()) return;
  if (U.role === 'admin') { S.view = 'admin'; await loadAdmin(); }
  else { await loadData(); const qv = new URLSearchParams(location.search).get('v'); S.view = !hasNB() ? 'ai' : SHARE ? 'shared' : ['sched', 'nbs', 'ai', 'grades'].includes(qv) && (qv !== 'sched' || hasTT()) ? qv : 'home'; pushSync(); startPolling(); }
  render();
  if (U.mustChange) pwForce();
  if (SHARE && U.role !== 'admin') openShared();
}
async function loadData() { const r = await api('/data'); U = r.user; D = r; D.lsMap = {}; (D.ls || []).forEach(l => D.lsMap[l.k] = l); }
function hardLogout() { if (localStorage.getItem(ADM_KEY)) { demoRestore(); return; } TOK = ''; localStorage.removeItem(TOKEN_KEY); U = null; D = {}; PHC.forEach(u => URL.revokeObjectURL(u)); PHC.clear(); stopPolling(); renderLogin(); }
async function logout() { if (U?.role === 'demo') return demoExit(); const sid = localStorage.getItem('dn2_push'); try { if (sid) await api('/push/unsub', { id: sid }); await api('/auth/logout', {}); } catch { } localStorage.removeItem('dn2_push'); try { const reg = await navigator.serviceWorker?.getRegistration(); const s = await reg?.pushManager?.getSubscription(); await s?.unsubscribe(); } catch { } hardLogout(); }

// ============================================================ PRIJAVA, POZABLJENO GESLO, REGISTRACIJA
let AUTH = { mode: 'login', email: '' };
function authShell(inner) {
  return `<div class="auth"><div class="authbox"><div class="authlogo"><img src="${LOGO()}" alt="DigitNotes"><div><div class="h1" style="font-size:24px">DigitNotes</div><div class="mut sm">Vsi šolski zapiski na enem mestu</div></div></div>${CFG.maintenance ? `<div class="notice o" style="margin-bottom:14px">${ic('alert')}<div><b>Aplikacija je v vzdrževanju.</b><br><span class="sm">Prijava je trenutno mogoča samo administratorju.${CFG.maintNote ? '<br>' + esc(CFG.maintNote) : ''}${CFG.maintUntil ? '<br>Predviden konec: ' + untilTxt(CFG.maintUntil) : ''}</span></div></div>` : ''}${inner}</div>
  <div class="authfoot"><a href="${SITE}index.html">Domov</a> · <a href="${SITE}zasebnost.html">Zasebnost</a> · <a href="${SITE}pogoji.html">Pogoji uporabe</a></div></div>`;
}
function renderLogin(err) {
  const m = AUTH.mode; let h = '';
  if (m === 'login') h = `<form data-f="login">${err ? `<div class="err">${esc(err)}</div>` : ''}${SHARE ? '<div class="notice b sm" style="margin-bottom:14px">' + ic('share') + '<div>Za ogled deljenega zvezka se prijavi.</div></div>' : ''}
    <div class="field"><label class="lbl" for="lu">Uporabniško ime ali e-pošta</label><input id="lu" class="inp" autocomplete="username" autocapitalize="none" required autofocus></div>
    <div class="field"><label class="lbl" for="lp">Geslo</label><input id="lp" type="password" class="inp" autocomplete="current-password" required></div>
    <button class="btn btn-p btn-w" type="submit">Prijavi se</button>
    <div class="row" style="justify-content:space-between;margin-top:14px"><button type="button" class="linkbtn" data-a="authMode" data-m="forgot">Pozabljeno geslo?</button>${CFG.regOpen ? '<button type="button" class="linkbtn" data-a="authMode" data-m="reg">Ustvari račun</button>' : ''}</div></form>`;
  if (m === 'forgot') h = `<form data-f="forgot"><h2 class="h2" style="margin-top:0">Pozabljeno geslo</h2><p class="mut sm" style="margin-bottom:14px">Vpiši e-poštni naslov svojega računa. Poslali ti bomo enkratno kodo, ki velja 10 minut.</p>${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><label class="lbl" for="fe">E-pošta</label><input id="fe" type="email" class="inp" autocomplete="email" required autofocus value="${esc(AUTH.email)}"></div>
    <button class="btn btn-p btn-w" type="submit">Pošlji kodo</button><button type="button" class="btn btn-s btn-w" style="margin-top:8px" data-a="authMode" data-m="login">Nazaj na prijavo</button></form>`;
  if (m === 'code') h = `<form data-f="reset"><h2 class="h2" style="margin-top:0">Vpiši kodo</h2><p class="mut sm" style="margin-bottom:14px">Če račun s tem naslovom obstaja, smo na <b>${esc(AUTH.email)}</b> poslali 6-mestno kodo. Preveri tudi mapo z neželeno pošto.</p>${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><label class="lbl" for="rc">Koda</label><input id="rc" class="inp code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required autofocus></div>
    <div class="field"><label class="lbl" for="rp">Novo geslo</label><input id="rp" type="password" class="inp" minlength="8" autocomplete="new-password" required><p class="hint">Vsaj 8 znakov. Geslo velja takoj.</p></div>
    <button class="btn btn-p btn-w" type="submit">Nastavi geslo</button><button type="button" class="btn btn-s btn-w" style="margin-top:8px" data-a="authMode" data-m="forgot">Pošlji novo kodo</button></form>`;
  if (m === 'reg') h = `<form data-f="reg"><h2 class="h2" style="margin-top:0">Nov račun</h2>${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><label class="lbl" for="gn">Ime in priimek</label><input id="gn" class="inp" autocomplete="name" required autofocus></div>
    <div class="field"><label class="lbl" for="gu">Uporabniško ime</label><input id="gu" class="inp" autocapitalize="none" pattern="[A-Za-z0-9._-]{3,30}" required></div>
    <div class="field"><label class="lbl" for="ge">E-pošta</label><input id="ge" type="email" class="inp" autocomplete="email" required></div>
    <div class="field"><label class="lbl" for="gp">Geslo</label><input id="gp" type="password" class="inp" minlength="8" autocomplete="new-password" required><p class="hint">Vsaj 8 znakov.</p></div>
    <p class="hint" style="margin-bottom:12px">Po potrditvi e-pošte boš vpisal še mesec in leto rojstva. Če si mlajši od 15 let, bomo prosili za privolitev starša.</p>
    <button class="btn btn-p btn-w" type="submit">Pošlji potrditveno kodo</button><button type="button" class="btn btn-s btn-w" style="margin-top:8px" data-a="authMode" data-m="login">Že imam račun</button></form>`;
  if (m === 'regcode') h = `<form data-f="regcode"><h2 class="h2" style="margin-top:0">Potrdi e-pošto</h2><p class="mut sm" style="margin-bottom:14px">Na <b>${esc(AUTH.email)}</b> smo poslali 6-mestno kodo.</p>${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><input id="gc" class="inp code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required autofocus></div><button class="btn btn-p btn-w" type="submit">Potrdi</button></form>`;
  $('app').innerHTML = authShell(h);
}
const FORMS = {
  async invite() {
    const e = $('inv_err'), p1 = $('iv_p').value;
    if (p1 !== $('iv_r').value) { e.innerHTML = '<div class="err">Gesli se ne ujemata.</div>'; return; }
    try { const r = await api('/invite/accept', { t: INV.tok, username: $('iv_u').value.trim(), password: p1 }); clearInterval(INV.iv); history.replaceState(null, '', location.pathname); TOK = r.token; localStorage.setItem(TOKEN_KEY, TOK); U = r.user; await afterLogin(); }
    catch (er) { if (er.message !== '__gate') e.innerHTML = `<div class="err">${esc(er.message)}</div>`; }
  },
  async login() {
    const b = document.querySelector('[data-f=login] button[type=submit]'); b.disabled = true;
    try { const r = await api('/auth/login', { login: $('lu').value.trim(), password: $('lp').value }); TOK = r.token; localStorage.setItem(TOKEN_KEY, TOK); U = r.user; await afterLogin(); }
    catch (e) { if (e.message !== '__gate') renderLogin(e.message); }
  },
  async forgot() { AUTH.email = $('fe').value.trim(); try { await api('/auth/reset/request', { email: AUTH.email }); AUTH.mode = 'code'; renderLogin(); } catch (e) { renderLogin(e.message); } },
  async reset() { try { await api('/auth/reset/confirm', { email: AUTH.email, code: $('rc').value, password: $('rp').value }); AUTH.mode = 'login'; renderLogin(); toast('Geslo je nastavljeno. Prijavi se.'); } catch (e) { renderLogin(e.message); } },
  async reg() { AUTH.email = $('ge').value.trim(); try { await api('/auth/register/request', { name: $('gn').value, username: $('gu').value.trim(), email: AUTH.email, password: $('gp').value }); AUTH.mode = 'regcode'; renderLogin(); } catch (e) { renderLogin(e.message); } },
  async regcode() { try { const r = await api('/auth/register/confirm', { email: AUTH.email, code: $('gc').value }); TOK = r.token; localStorage.setItem(TOKEN_KEY, TOK); U = r.user; await afterLogin(); } catch (e) { if (e.message !== '__gate') renderLogin(e.message); } },
  async onboard() {
    const y = $('ob_y').value, m = $('ob_m').value, acc = $('ob_a').checked;
    try { const r = await api('/me/onboard', { accept: acc, birthYm: y && m ? `${y}-${m}` : '', parentEmail: $('ob_p')?.value.trim() }); U = r.user; await afterLogin(); }
    catch (e) { if (e.message !== '__gate') { const er = $('ob_err'); er.textContent = e.message; er.classList.remove('hide'); } }
  },
  async pwforce() {
    const a = $('fp_n').value, b = $('fp_r').value;
    if (a.length < 8) return toast('Geslo mora imeti vsaj 8 znakov.', true); if (a !== b) return toast('Gesli se ne ujemata.', true);
    try { await api('/me/password', { password: a }); U.mustChange = false; closeModal(); toast('Geslo je nastavljeno.'); } catch (e) { toast(e.message, true); }
  }
};

// ---- privolitev ob prvi prijavi (GDPR, ZVOP-2 čl. 8)
function ageFrom(y, m) { const n = new Date(); let a = n.getFullYear() - y; if (n.getMonth() + 1 <= m) a--; return a; }
function renderOnboard() {
  const yNow = new Date().getFullYear(), ys = []; for (let y = yNow - 6; y >= yNow - 70; y--) ys.push(y);
  const months = ['januar', 'februar', 'marec', 'april', 'maj', 'junij', 'julij', 'avgust', 'september', 'oktober', 'november', 'december'];
  const upd = U.termsOk === false && U.status === 'active';
  $('app').innerHTML = authShell(`<form data-f="onboard">
    <h2 class="h2" style="margin-top:0">${upd ? 'Posodobljeni pogoji' : `Dobrodošel, ${esc((U.name || '').split(' ')[0])}!`}</h2>
    <p class="mut sm" style="margin-bottom:14px">${upd ? 'Pogoji uporabe ali politika zasebnosti so se spremenili. Preberi jih in jih potrdi za nadaljnjo uporabo.' : 'Preden začneš, potrebujemo nekaj tvojih potrditev. Tvoje podatke obdelujemo samo za delovanje aplikacije.'}</p>
    <div class="field"><label class="lbl">Mesec in leto rojstva</label><div class="row"><select id="ob_m" class="inp" data-c="obAge"><option value="">Mesec</option>${months.map((x, i) => `<option value="${String(i + 1).padStart(2, '0')}" ${U.birthYm && +U.birthYm.slice(5) === i + 1 ? 'selected' : ''}>${x}</option>`).join('')}</select><select id="ob_y" class="inp" data-c="obAge"><option value="">Leto</option>${ys.map(y => `<option ${U.birthYm && +U.birthYm.slice(0, 4) === y ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
    <p class="hint">Potrebujemo samo za preverjanje, ali je potrebna privolitev staršev (zakonska starost je 15 let).</p></div>
    <div id="ob_parent" class="hide"><div class="notice b sm" style="margin-bottom:10px">${ic('info')}<div>Ker si mlajši od 15 let, mora uporabo odobriti eden od staršev ali skrbnik. Poslali mu bomo e-pošto s pojasnilom. Do potrditve aplikacije še ne moreš uporabljati.</div></div>
      <div class="field"><label class="lbl" for="ob_p">E-pošta starša ali skrbnika</label><input id="ob_p" type="email" class="inp" autocomplete="off"></div></div>
    <label class="chk" style="margin:6px 0 16px"><input type="checkbox" id="ob_a"><span>Prebral sem in se strinjam s <a href="${SITE}pogoji.html" target="_blank" rel="noopener">pogoji uporabe</a> ter <a href="${SITE}zasebnost.html" target="_blank" rel="noopener">politiko zasebnosti</a>.</span></label>
    <div id="ob_err" class="err hide"></div>
    <button class="btn btn-p btn-w" type="submit">Nadaljuj</button>
    <button type="button" class="btn btn-s btn-w" style="margin-top:8px" data-a="logout">Odjava</button></form>`);
  CHANGE.obAge();
}
function renderParentWait() {
  $('app').innerHTML = authShell(`<div style="text-align:center">${tile('u_mailo', 214, 85, 'xl')}<h2 class="h2" style="justify-content:center">Čakamo na privolitev starša</h2>
    <p class="mut sm">Na <b>${esc(U.parentEmail || '')}</b> smo poslali prošnjo za privolitev. Ko jo starš potrdi, lahko začneš uporabljati DigitNotes.</p>
    <p class="mut xs" style="margin:10px 0 18px">Če privolitev ne bo dana v 14 dneh, se račun samodejno izbriše.</p>
    <button class="btn btn-p btn-w" data-a="parentCheck">Preveri znova</button>
    <button class="btn btn-s btn-w" style="margin-top:8px" data-a="parentResend">Pošlji prošnjo še enkrat</button>
    <button class="btn btn-s btn-w" style="margin-top:8px" data-a="logout">Odjava</button></div>`);
}
function pwForce() {
  modal(`<form data-f="pwforce">${sheetHead('Nastavi svoje geslo', 'Prijavil si se z začasnim geslom. Izberi novo geslo, ki ga poznaš samo ti.', `<span style="color:var(--g600)">${ic('lock', 'ic-l')}</span>`).replace('data-a="closeModal"', 'data-a="logout"')}
    <div class="field"><label class="lbl" for="fp_n">Novo geslo (vsaj 8 znakov)</label><input id="fp_n" type="password" class="inp" autocomplete="new-password" autofocus></div>
    <div class="field"><label class="lbl" for="fp_r">Ponovi geslo</label><input id="fp_r" type="password" class="inp" autocomplete="new-password"></div>
    <button class="btn btn-p btn-w" type="submit">Shrani geslo</button></form>`);
}


// ---- predmetne ikone (sodobne ikone v barvnih ploščicah; stari emojiji se samodejno preslikajo)
const SUBJ = ['ruler', 'calc', 'sigma', 'book', 'pen', 'lang', 'flask', 'atom', 'dna', 'leaf', 'globe', 'map', 'hist', 'brush', 'music', 'sport', 'laptop', 'code', 'gear', 'heart', 'mask', 'coins', 'chart', 'planet', 'cam', 'brain', 'star'];
const SUBJ_C = { ruler: 2, calc: 3, sigma: 3, book: 6, pen: 8, lang: 4, flask: 1, atom: 3, dna: 5, leaf: 0, globe: 1, map: 7, hist: 8, brush: 5, music: 4, sport: 7, laptop: 9, code: 9, gear: 9, heart: 6, mask: 5, coins: 8, chart: 2, planet: 3, cam: 9, brain: 4, star: 8 };
const HUES = [[152, 62], [174, 70], [214, 85], [238, 72], [268, 70], [330, 75], [355, 78], [22, 88], [40, 90], [215, 20]];
const EMO2IC = { '📐': 'ruler', '📏': 'ruler', '🧮': 'calc', '🔢': 'calc', '➗': 'sigma', '📖': 'book', '📚': 'book', '📓': 'book', '📒': 'book', '📕': 'book', '📗': 'book', '📘': 'book', '📙': 'book', '✏️': 'pen', '📝': 'pen', '🇬🇧': 'lang', '🇩🇪': 'lang', '🇫🇷': 'lang', '🇮🇹': 'lang', '🇪🇸': 'lang', '🇸🇮': 'lang', '🗣️': 'lang', '🧪': 'flask', '⚗️': 'flask', '🔬': 'atom', '🧬': 'dna', '🌱': 'leaf', '🌿': 'leaf', '🐾': 'leaf', '🌍': 'globe', '🌎': 'globe', '🌏': 'globe', '🌋': 'globe', '🗺️': 'map', '🧭': 'map', '🏛️': 'hist', '📜': 'hist', '⚔️': 'hist', '🏺': 'hist', '🎨': 'brush', '🖌️': 'brush', '🎵': 'music', '🎹': 'music', '🎸': 'music', '🎻': 'music', '⚽': 'sport', '🏃': 'sport', '🏀': 'sport', '🏐': 'sport', '🤸': 'sport', '💻': 'laptop', '🖥️': 'laptop', '🤖': 'code', '⚙️': 'gear', '🔧': 'gear', '🔨': 'gear', '🔌': 'gear', '❤️': 'heart', '🩺': 'heart', '🎭': 'mask', '🎬': 'mask', '💰': 'coins', '📊': 'chart', '🔭': 'planet', '🪐': 'planet', '📷': 'cam', '🧠': 'brain', '⭐': 'star' };
const hashC = t => { let h = 0; for (const c of String(t || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 9; };
function subjOf(n) {
  const e = String(n?.emoji || ''), m = /^i:([a-z]+):(\d)$/.exec(e);
  if (m && SUBJ.includes(m[1])) return { i: m[1], c: +m[2] };
  const k = EMO2IC[e] || EMO2IC[e.replace(/️/g, '')];
  if (k) return { i: k, c: SUBJ_C[k] };
  if (!e) return { i: 'book', c: hashC(n?.id || n?.name) };
  return { e, c: hashC(n?.id || n?.name) };
}
function sIc(n, size = '') { const o = subjOf(n), [h, sa] = HUES[o.c] || HUES[0]; return `<span class="si ${size}" style="--h:${h};--s:${sa}%" aria-hidden="true">${o.i ? ic('s_' + o.i) : esc(o.e)}</span>`; }
const optN = n => { const o = subjOf(n); return (o.e ? esc(o.e) + ' ' : '') + esc(n.name); };
const tile = (icon, h, sa = 75, size = '') => `<span class="si ${size}" style="--h:${h};--s:${sa}%" aria-hidden="true">${ic(icon)}</span>`;
// ---- vrste ocen in barve: pisna = rdeča, ustna = črna, drugo = modra
const GT = [['Ustna', 'Ustna ocena', 'u'], ['Pisna', 'Pisna ocena', 'p'], ['Drugo', 'Drugo', 'd']];
const gcat = t => { t = String(t || '').toLowerCase(); return /pisn|test|kontroln|izpit/.test(t) ? 'p' : /ustn|spra/.test(t) ? 'u' : t ? 'd' : 'u'; };
const gLabel = t => ({ p: 'Pisna ocena', u: 'Ustna ocena', d: 'Drugo' })[gcat(t)];
const gChip = (g, big) => `<span class="gc ${gcat(g.gtype)}${big ? ' big' : ''}" title="${gLabel(g.gtype)}">${esc(g.grade)}</span>`;

// ============================================================ OKVIR
const NAV = [['home', 'Domov', 'home'], ['sched', 'Urnik', 'cal'], ['nbs', 'Zvezki', 'book'], ['ai', 'Uči se', 'spark'], ['grades', 'Ocene', 'star']];
const NAV_A = [['admin', 'Uporabniki', 'users'], ['ains', 'Inštruktorji', 'cap'], ['astat', 'Statistika', 'chart'], ['amsg', 'Sporočila', 'send'], ['asys', 'Sistem', 'db']];
function shell(inner) {
  const items = U.role === 'admin' ? NAV_A : NAV.filter(([v]) => (v !== 'sched' || hasTT()) && (v === 'ai' || hasNB())), act = { nb: 'nbs', shared: 'nbs', set: 'set', focus: 'ai', grade: 'grades' }[S.view] || S.view;
  const un = (D.inbox || []).filter(m => !m.read).length;
  const demo = U.role === 'demo' ? `<div class="demobar"><span class="dot"></span><span class="grow"><b>DEMO račun</b> · tako aplikacijo vidijo uporabniki${CFG.maintenance ? ' · <b>vzdrževanje je vklopljeno</b>' : ''}</span><button data-a="demoExit">${ic('l', 'ic-s')} Nazaj na admin</button></div>` : '';
  return `<div class="app">${demo}<header class="top" id="top">${garland()}<div class="topin">
    <a class="brand" href="#" data-a="go" data-v="${U.role === 'admin' ? 'admin' : hasNB() ? 'home' : 'ai'}"><img src="${LOGO()}" alt="">DigitNotes${U.role === 'demo' ? '<span class="dpill">DEMO</span>' : ''}</a><span style="flex:1"></span>
    ${U.role !== 'admin' && hasNB() ? `<button class="topbtn" data-a="go" data-v="search" aria-label="Iskanje">${ic('search')}</button>` : ''}
    ${U.role !== 'admin' ? `<button class="topbtn" data-a="openInbox" aria-label="Obvestila">${ic('bell')}${un ? `<span class="badge">${un}</span>` : ''}</button>` : ''}
    <button class="topbtn" data-a="go" data-v="set" aria-label="Nastavitve">${ic('gear')}</button></div></header>
    <main class="wrap" id="main"><div class="${S.view !== LASTVIEW ? 'view' : ''}">${inner}</div></main>
    ${items.length < 2 ? '' : `<nav class="nav">`}${items.length < 2 ? '' : items.map(([v, l, i]) => `<button class="${act === v ? 'on' : ''}" data-a="go" data-v="${v}">${ic(i)}<span>${l}</span></button>`).join('') + '</nav>'}</div>`;
}
let LASTVIEW = null;
function render() {
  if (!U || gate()) return;
  if (U.role === 'user') { if (!hasNB() && !['ai', 'set'].includes(S.view)) S.view = 'ai'; if (!hasTT() && S.view === 'sched') S.view = 'home'; }
  const V = U.role === 'admin' ? { admin: vAdmin, ains: vAdminIns, astat: vAdminStat, amsg: vAdminMsg, asys: vAdminSys, set: vSet } : { home: vHome, sched: vSched, nbs: vNbs, nb: vNb, shared: vShared, ai: vAi, grades: vGrades, grade: vGrade, set: vSet, search: vSearch, focus: vFocus };
  const f = V[S.view] || V[U.role === 'admin' ? 'admin' : 'home'];
  const ae = document.activeElement, keep = ae && ae.id && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA') ? { id: ae.id, v: ae.value, s: ae.selectionStart } : null;
  $('app').innerHTML = shell(f()); LASTVIEW = S.view; hydrate(); tick(); focusTick();
  if (keep) { const el = $(keep.id); if (el) { el.value = keep.v; el.focus(); try { el.setSelectionRange(keep.s, keep.s); } catch { } } }
  const t = $('top'); if (t) t.classList.toggle('sc', scrollY > 4);
  festHello(); setTimeout(festGift, 500);
  if (S.view === 'ai') { const c = $('chatEnd'); if (c) c.scrollIntoView({ block: 'end' }); typewriter(); aiGrow(); aimgHydrate(); }
}
function go(v) { S.view = v; render(); scrollTo(0, 0); }
addEventListener('scroll', () => { const t = $('top'); if (t) t.classList.toggle('sc', scrollY > 4); }, { passive: true });
function tick() { const c = $('clock'); if (c) c.textContent = new Date().toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' }); }
setInterval(tick, 15000);

// ============================================================ URNIK – logika
const HN = () => Math.min(14, Math.max(9, U?.hours || 9));   // število ur na dan (privzeto 9, lahko več)
const dtOf = h => { if (DT[h]) return DT[h]; const m = toMin(DT[9][1]) + (h - 10) * 50 + 5, f = x => String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); return [f(m), f(m + 45)]; };
function tm(h) { const t = (D.times || []).find(x => x.h === h); return t ? [t.s, t.e] : dtOf(h); }
const trng = h => tm(h)[0].replace(/^0/, '') + '–' + tm(h)[1].replace(/^0/, '');
function slot(date, h) { const wd = wdOf(date); if (wd > 4) return null; return (D.tt || []).find(x => x.d === wd && x.h === h) || null; }
const nbOf = id => (D.nb || []).find(n => n.id === id);
const nbAny = id => nbOf(id) || (D.co || []).find(n => n.id === id);   // tudi zvezki v solastništvu (samo ogled)
const allPh = () => (D.ph || []).concat(D.coPh || []);
const isOff = d => (D.off || []).includes(d);
function status(date, h) {
  const s = slot(date, h); if (!s) return 'empty'; if (s.malica) return 'malica';
  const l = D.lsMap[date + '_' + h];
  if (l) return l.kind === 'cancel' ? 'cx' : l.kind === 'grade' ? 'gr' : 'ok';
  const t = today(), past = date < t || (date === t && nowMin() >= toMin(tm(h)[1]));
  if (past && date >= addD(t, -7) && date >= (U.since || '')) return 'red';
  return 'open';
}
function daySlots(date) { const r = []; if (U?.ttOff || wdOf(date) > 4 || isOff(date)) return r; for (let h = 1; h <= HN(); h++) { const s = slot(date, h); if (s && !s.malica) r.push(h); } return r; }
function dayDone(date) { const hs = daySlots(date); return { total: hs.length, done: hs.filter(h => D.lsMap[date + '_' + h]).length }; }
function streak() {
  let d = today(), n = 0; const td = dayDone(d);
  if (!(td.total && td.done === td.total)) d = addD(d, -1);
  for (let i = 0; i < 400; i++) {
    if (U.since && d < U.since) break;
    const x = dayDone(d);
    if (x.total) { if (x.done === x.total) n++; else break; }
    d = addD(d, -1);
  }
  return n;
}
function nextLesson() {
  const t = today(), m = nowMin();
  for (let i = 0; i < 8; i++) { const d = addD(t, i); for (let h = 1; h <= HN(); h++) { const s = slot(d, h); if (!s || s.malica || isOff(d)) continue; if (i === 0 && toMin(tm(h)[0]) <= m) continue; const n = nbOf(s.nid); return { d, h, n, i }; } }
  return null;
}
function lessonRow(date, h, compact) {
  const s = slot(date, h), st = status(date, h);
  if (!s) return compact ? '' : `<div class="free"><b style="width:22px;text-align:center">${h}.</b>prosto<span style="margin-left:auto">${trng(h)}</span></div>`;
  if (s.malica) return `<div class="malica"><b style="width:22px;text-align:center">${h}.</b>${ic('u_cup', 'ic-s')} Malica<span style="margin-left:auto;font-weight:500;font-size:12px">${trng(h)}</span></div>`;
  const l = D.lsMap[date + '_' + h], sub = l?.kind === 'sub' ? nbOf(l.nid) : null, n = sub || nbOf(s.nid), pc = (D.ph || []).filter(p => p.lk === date + '_' + h).length;
  const nowCls = date === today() && nowMin() >= toMin(tm(h)[0]) && nowMin() < toMin(tm(h)[1]) ? ' now' : '';
  const pln = (D.grades || []).find(g => g.st === 'plan' && g.date === date && g.h === h);
  const icons = (sub ? `<span class="pill b" style="font-size:10.5px;padding:1px 7px" title="namesto ${esc(nbOf(s.nid)?.name || '')}">nadomeščanje</span>` : '') + ((l?.kind === 'notes' || (sub && (pc || l.text))) ? `<span title="Zapiski" class="row" style="gap:3px">${ic('u_note', 'ic-s')}${pc ? `<small class="xs">${pc}</small>` : ''}</span>` : '') + (l?.kind === 'nonotes' ? `<span title="Brez zapiskov" style="color:var(--g600)">${ic('u_okc', 'ic-s')}</span>` : '') + (l?.grade ? gChip(l) : '') + (l?.kind === 'cancel' ? '<span class="xs">odpadla</span>' : '') + (st === 'red' ? `<span style="color:var(--red600)">${ic('alert', 'ic-s')}</span>` : '') + (st === 'ok' && !l?.grade && l?.kind !== 'nonotes' && l?.kind !== 'notes' ? ic('check', 'ic-s') : '');
  return `<button class="lesson ${st}${nowCls}" data-a="openLesson" data-d="${date}" data-h="${h}"><span class="n">${h}.</span>${sIc(n)}<span class="grow"><span class="t">${esc(n?.name || '(izbrisan zvezek)')}${pln ? ` <span class="pill ${gcat(pln.gtype) === 'p' ? 'r' : 'o'}" style="font-size:10.5px;padding:1px 7px;vertical-align:1px">${gWord(pln.gtype).toLowerCase()}</span>` : ''}</span><span class="s">${trng(h)}${s.teacher ? ' · ' + esc(s.teacher) : ''}${st === 'red' ? ' · <b style="color:var(--red600)">vpiši uro</b>' : ''}</span></span><span class="st">${icons}</span></button>`;
}
function dayList(date, compact) {
  if (wdOf(date) > 4) return `<div class="card empty">${tile('u_palm', 174, 70, 'lg')}<div style="margin-top:10px">Vikend – ni pouka.</div></div>`;
  if (isOff(date)) return `<div class="card empty">Urnik je za ta dan izklopljen.</div>`;
  if (!(D.tt || []).length) return `<div class="card empty">Urnik še ni nastavljen.<br><button class="btn btn-p btn-sm" style="margin-top:12px" data-a="setTab" data-t="tt">Nastavi urnik</button></div>`;
  let o = ''; for (let h = 1; h <= HN(); h++) o += lessonRow(date, h, compact);
  return o || `<div class="card empty">Ta dan nimaš pouka.</div>`;
}

// ============================================================ DOMOV
function vHome() {
  const t = today(), dd = dayDone(t), pct = dd.total ? dd.done / dd.total : 0, st = streak(), nx = nextLesson();
  const items = (D.items || []).filter(i => !i.done && i.due >= t).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 6);
  const hr = new Date().getHours(), greet = hr < 10 ? 'Dobro jutro' : hr < 18 ? 'Dober dan' : 'Dober večer';
  const red = []; for (let i = 0; i <= 7; i++) { const d = addD(t, -i); for (const h of daySlots(d)) if (status(d, h) === 'red') red.push([d, h]); }
  if (!hasTT()) {
    const z = homeNoTT();
    return `${installCard()}${notifCard()}
  <div class="hello"><div><div class="mut sm">${greet}</div><div class="h1">Živjo, <span style="color:var(--g700)">${esc((U.name || '').split(' ')[0])}</span>!</div></div><div style="text-align:right"><div class="mut xs" style="text-transform:capitalize">${fmtD(t)}</div><div class="clock" id="clock"></div></div></div>
  ${festCard()}
  <div class="stats">
    <div class="chip fire" style="--x:1"><span class="row" style="gap:6px">${ic('cam')}${z.phW}</span><small>${z.phW === 1 ? 'fotografija' : z.phW === 2 ? 'fotografiji' : z.phW < 5 && z.phW ? 'fotografije' : 'fotografij'} ta teden</small></div>
    <div class="chip next">${z.nx ? `<span class="row" style="gap:8px">${ic('clock')}${z.nd === 0 ? 'danes' : z.nd === 1 ? 'jutri' : fmtS(z.nx.due)}</span><small>${esc(z.nx.title)}</small>` : `${ic('check')}<small>ni prihajajočih rokov</small>`}</div>
  </div>
  <div class="quick"><button data-a="go" data-v="search">${tile('search', 214, 85)}Iskanje</button><button data-a="go" data-v="focus">${tile('timer', 22, 88)}${FT.phase ? fmtClock(focusLeft()) : 'Fokus'}</button><button data-a="go" data-v="ai">${tile('spark', 268, 70)}Vprašaj AI</button><button data-a="itemForm">${tile('u_pin', 152, 62)}Nov rok</button></div>
  ${(() => { const l = plans().filter(g => g.st === 'plan' && (planReached(g) || g.date <= addD(today(), 7))); return l.length ? `<h2 class="h2">${ic('cal')} Ocenjevanja</h2><div class="card list">${l.slice(0, 5).map(g => planRow(g, true)).join('')}</div>` : ''; })()}
  <h2 class="h2">${ic('book')} Zadnji zvezki <button class="btn btn-s btn-sm r" data-a="go" data-v="nbs">Vsi</button></h2>
  ${z.nbs.length ? `<div class="card list">${z.nbs.map(n => { const c = (D.ph || []).filter(p => p.nid === n.id).length; return `<button class="it" style="width:100%;text-align:left" data-a="openNb" data-id="${n.id}">${sIc(n, 'sm')}<div class="grow"><b>${esc(n.name)}</b><div class="mut xs">${nphoto(c)}</div></div>${ic('r', 'ic-s')}</button>`; }).join('')}</div>` : `<div class="card empty sm">Še nimaš zvezkov. <button class="btn btn-p btn-sm" style="margin-top:10px" data-a="setTab" data-t="nb">Dodaj zvezek</button></div>`}
  <h2 class="h2">${ic('clock')} Roki <button class="btn btn-s btn-sm r" data-a="itemForm">${ic('plus', 'ic-s')} Dodaj</button></h2>
  ${z.items.length ? `<div class="card list">${z.items.slice(0, 6).map(itemRow).join('')}</div>` : `<div class="card empty sm">Ni prihajajočih testov ali nalog. Dodaj jih in dan prej dobiš opomnik.</div>`}`;
  }
  return `${installCard()}${notifCard()}
  <div class="hello"><div><div class="mut sm">${greet}</div><div class="h1">Živjo, <span style="color:var(--g700)">${esc((U.name || '').split(' ')[0])}</span>!</div></div><div style="text-align:right"><div class="mut xs" style="text-transform:capitalize">${fmtD(t)}</div><div class="clock" id="clock"></div></div></div>
  ${festCard()}
  <div class="stats">
    ${festOn() ? '' : `    <div class="card ringc"><div class="ring"><svg width="70" height="70"><circle cx="35" cy="35" r="29" class="tr" stroke-width="8" fill="none"/><circle cx="35" cy="35" r="29" stroke="#10b981" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="182.2" stroke-dashoffset="${182.2 * (1 - pct)}"/></svg><b>${dd.total ? dd.done + '/' + dd.total : '–'}</b></div>
      <div><b>${!dd.total ? 'Danes ni pouka' : dd.done === dd.total ? 'Dan je popoln!' : `Danes ${dd.done} od ${dd.total} ur`}</b><div class="mut sm">${dd.total && dd.done < dd.total ? `Še ${pl(dd.total - dd.done, 'ura', 'uri', 'ure', 'ur')} do popolnega dne` : 'Odlično delo.'}</div></div></div>`}
    <div class="chip fire"><span class="row" style="gap:6px">${ic('u_flame')}${st}</span><small>${st % 100 === 1 ? 'dan' : st % 100 === 2 ? 'dneva' : 'dni'} zapored</small></div>
    <div class="chip next">${nx ? `<span class="row" style="gap:8px">${sIc(nx.n, 'xs')}${nx.i === 0 ? tm(nx.h)[0].replace(/^0/, '') : nx.i === 1 ? 'jutri' : fmtS(nx.d)}</span><small>naslednja: ${esc(nx.n?.name || '')}</small>` : `${ic('cal')}<small>ni prihajajočih ur</small>`}</div>
  </div>
  <div class="quick"><button data-a="go" data-v="search">${tile('search', 214, 85)}Iskanje</button><button data-a="go" data-v="focus">${tile('timer', 22, 88)}${FT.phase ? fmtClock(focusLeft()) : 'Fokus'}</button><button data-a="go" data-v="ai">${tile('spark', 268, 70)}Vprašaj AI</button><button data-a="itemForm">${tile('u_pin', 152, 62)}Nov rok</button></div>
  ${(() => { const l = plans().filter(g => (g.st === 'plan' && (planReached(g) || g.date <= addD(today(), 7))) ); return l.length ? `<h2 class="h2">${ic('cal')} Ocenjevanja</h2><div class="card list">${l.slice(0, 5).map(g => planRow(g, true)).join('')}</div>` : ''; })()}
  ${red.length ? `<div class="notice r" style="margin-top:14px">${ic('alert')}<div class="grow"><b>${pl(red.length, 'ura čaka', 'uri čakata', 'ure čakajo', 'ur čaka')} na vpis</b><div class="sm">${red.length === 1 ? "Vpiši jo" : "Vpiši jih"}, da ohraniš niz.</div></div><button class="btn btn-sm btn-d" data-a="openLesson" data-d="${red[0][0]}" data-h="${red[0][1]}">Vpiši</button></div>` : ''}
  <h2 class="h2">${ic('cal')} Današnji urnik</h2>${dayList(t)}
  <h2 class="h2">${ic('clock')} Roki <button class="btn btn-s btn-sm r" data-a="itemForm">${ic('plus', 'ic-s')} Dodaj</button></h2>
  ${items.length ? `<div class="card list">${items.map(itemRow).join('')}</div>` : `<div class="card empty sm">Ni prihajajočih testov ali nalog. Dodaj jih in dan prej dobiš opomnik.</div>`}`;
}
function itemRow(i) {
  const n = nbOf(i.nid), days = Math.round((pd(i.due) - pd(today())) / 864e5);
  const when = days === 0 ? 'danes' : days === 1 ? 'jutri' : days < 7 ? DAYS[wdOf(i.due)]?.toLowerCase() || fmtS(i.due) : fmtS(i.due);
  return `<div class="it"><label class="chk" style="align-items:center"><input type="checkbox" data-c="itemDone" data-id="${i.id}" ${i.done ? 'checked' : ''}></label>${i.kind === 'test' ? tile('u_quiz', 355, 78, 'xs') : i.kind === 'hw' ? tile('u_hw', 214, 85, 'xs') : tile('u_pin', 152, 62, 'xs')}<div class="grow"><b style="${i.done ? 'text-decoration:line-through;color:var(--mut)' : ''}">${esc(i.title)}</b><div class="mut xs">${esc(n?.name || '')}${n ? ' · ' : ''}${{ test: 'Test', hw: 'Domača naloga', other: 'Drugo' }[i.kind]}</div></div><span class="pill ${days <= 1 ? 'o' : ''}">${when}</span><button class="btn btn-s btn-i" data-a="itemForm" data-id="${i.id}" aria-label="Uredi">${ic('edit', 'ic-s')}</button></div>`;
}
function installCard() {
  if (isApp() || localStorage.getItem('dn2_noinst')) return '';
  if (isIOS()) return `<div class="notice b" style="margin-bottom:14px">${ic('info')}<div class="grow sm"><b>Namesti DigitNotes na iPhone</b><br>V Safariju tapni <b>Deli</b> ⎋ in nato <b>»Dodaj na domači zaslon«</b>. Samo tako delujejo obvestila.</div><button class="btn btn-s btn-i" data-a="noInst" aria-label="Skrij">${ic('x', 'ic-s')}</button></div>`;
  if (DEFERRED) return `<div class="notice b" style="margin-bottom:14px">${ic('info')}<div class="grow sm"><b>Namesti DigitNotes</b><br>Kot prava aplikacija na domačem zaslonu.</div><button class="btn btn-p btn-sm" data-a="install">Namesti</button></div>`;
  return '';
}
let DEFERRED = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); DEFERRED = e; if (S.view === 'home' && U) render(); });

// ============================================================ VPIS URE
let LM = null;
function openLesson(date, h) {
  const s = slot(date, h); if (!s || s.malica) return;
  const n = nbOf(s.nid); if (!n) return toast('Zvezek za to uro ne obstaja več.', true);
  const k = date + '_' + h, l = D.lsMap[k];
  const sn = l?.kind === 'sub' ? nbOf(l.nid) : null;
  LM = { date, h, k, nid: sn ? l.nid : s.nid, n: sn || n, on: n, origNid: s.nid, s, rec: l ? { ...l } : null, kind: l?.kind || null, grade: l?.grade || '', gtype: l?.gtype ? GT.find(x => x[2] === gcat(l.gtype))[0] : 'Ustna', addGrade: !!(l?.grade) };
  if (date > today()) return lmChoose(true);
  l ? lmSummary() : lmChoose();
}
const lmHead = () => LM.kind === 'sub' && LM.nid !== LM.origNid ? sheetHead('Nadomeščanje: ' + esc(LM.n.name), `namesto ${esc(LM.on.name)} · ${LM.h}. ura · ${fmtD(LM.date)}`, sIc(LM.n, 'sm')) : sheetHead(esc(LM.on.name), `${LM.h}. ura · ${trng(LM.h)} · ${fmtD(LM.date)}${LM.s.teacher ? ' · ' + esc(LM.s.teacher) : ''}`, sIc(LM.on, 'sm'));
function lmChoose(future) {
  modal(`${lmHead()}${future ? '<div class="notice b sm" style="margin-bottom:12px">' + ic('info') + '<div>Ta ura je šele pred tabo. Vpis je mogoč že zdaj (npr. odpadla ura).</div></div>' : ''}
  <p class="b" style="margin-bottom:10px">Kako je bila ura?</p>
  <button class="opt" data-a="lmKind" data-k="notes">${tile('cam', 214, 85, 'md')}<span><b>Ura z zapiski</b><small>Fotografiraj zapiske ali vpiši snov</small></span></button>
  <button class="opt" data-a="lmKind" data-k="nonotes">${tile('u_okc', 152, 62, 'md')}<span><b>Ura brez zapiskov</b><small>Pri uri ni bilo snovi za zapisati</small></span></button>
  <button class="opt" data-a="lmKind" data-k="grade">${tile('s_star', 40, 90, 'md')}<span><b>Ocena</b><small>Test, spraševanje, pisno ocenjevanje …</small></span></button>
  <button class="opt" data-a="lmKind" data-k="sub">${tile('u_swap', 30, 85, 'md')}<span><b>Nadomeščanje</b><small>Imeli ste drug predmet – zapiski se shranijo v njegov zvezek</small></span></button>
  <button class="opt" data-a="lmKind" data-k="cancel">${tile('u_ban', 215, 20, 'md')}<span><b>Odpadla ura</b><small>Ura ni bila izvedena – ne šteje v statistiko</small></span></button>`);
}
function lmSummary() {
  const l = LM.rec, ph = (D.ph || []).filter(p => p.lk === LM.k);
  const kindL = { notes: 'Ura z zapiski', nonotes: 'Ura brez zapiskov', grade: 'Ocena', cancel: 'Odpadla ura', sub: 'Nadomeščanje' }[l.kind];
  modal(`${lmHead()}<div class="card pad" style="margin-bottom:12px"><div class="row"><b class="grow">${kindL}</b>${l.grade ? `<span class="row" style="gap:8px"><span class="mut sm">${gLabel(l.gtype)}</span>${gChip(l, true)}</span>` : ''}</div>
    ${l.text ? `<p style="margin-top:10px;white-space:pre-wrap">${esc(l.text)}</p>` : ''}${l.note ? `<p class="mut sm" style="margin-top:8px;white-space:pre-wrap">${esc(l.note)}</p>` : ''}
    ${ph.length ? `<div class="phgrid" style="margin-top:12px">${ph.map(p => `<div class="ph" data-a="viewPhoto" data-id="${p.id}" data-nid="${LM.nid}"><img data-pid="${p.id}" alt="Zapiski"></div>`).join('')}</div>` : ''}</div>
    <div class="row" style="justify-content:space-between"><button class="btn btn-d" data-a="lmDelete">${ic('trash', 'ic-s')} Izbriši vnos</button><button class="btn btn-p" data-a="lmEdit">${ic('edit', 'ic-s')} Uredi</button></div>`);
  hydrate($('modal'));
}
function lmSubPick() {
  const l = (D.nb || []).filter(n => n.id !== LM.origNid);
  if (!l.length) return toast('Najprej ustvari zvezek za predmet nadomeščanja (Nastavitve → Zvezki).', true);
  modal(`${sheetHead('Nadomeščanje', `${LM.h}. ura · ${fmtD(LM.date)} · namesto ${esc(LM.on.name)}`, sIc(LM.on, 'sm'))}<p class="b" style="margin-bottom:10px">Kateri predmet ste imeli?</p>
  <div class="card list" style="max-height:52vh;overflow-y:auto">${l.map(n => `<button class="it" style="width:100%;text-align:left" data-a="lmSubNb" data-id="${n.id}">${sIc(n, 'sm')}<div class="grow"><b>${esc(n.name)}</b><div class="mut xs">${esc(n.teachers.join(', '))}</div></div>${LM.nid === n.id ? ic('check', 'ic-s') : ic('r', 'ic-s')}</button>`).join('')}</div>
  <div class="row" style="margin-top:12px"><button class="btn btn-s" data-a="lmBack">Nazaj</button></div>`);
}
async function lmKind(k) {
  if (k === 'sub') { LM.kind = 'sub'; return lmSubPick(); }
  if (LM.kind === 'sub' || LM.nid !== LM.origNid) { LM.nid = LM.origNid; LM.n = LM.on; }
  LM.kind = k;
  if (k === 'nonotes' || k === 'cancel') return lmSave();
  if (k === 'grade') return lmGradeForm();
  lmNotesForm();
}
function gradePicker() {
  return `<div class="field"><label class="lbl">Vrsta ocene</label><div class="gtpick">${GT.map(([v, l, c]) => `<button type="button" class="${c} ${LM.gtype === v ? 'on' : ''}" data-a="pickGt" data-v="${v}"><i></i>${v}</button>`).join('')}</div><input type="hidden" id="lm_gt" value="${LM.gtype}"></div>
  <div class="field"><label class="lbl">Ocena</label><div class="gradepick">${[1, 2, 3, 4, 5].map(g => `<button type="button" class="${String(LM.grade) === String(g) ? 'on' : ''}" data-a="pickGrade" data-g="${g}">${g}</button>`).join('')}</div><input id="lm_g" class="inp" style="margin-top:8px" placeholder="ali vpiši (npr. 4+, 85 %, odlično)" maxlength="6" value="${esc(LM.grade)}" data-c="gradeTyped"></div>`;
}
function lmGradeForm() {
  modal(`${lmHead()}<h4 class="b" style="margin-bottom:12px">Ocena</h4>${gradePicker()}
  <div class="field"><label class="lbl" for="lm_note">Opomba (neobvezno)</label><textarea id="lm_note" class="inp" rows="2" maxlength="1000" placeholder="npr. snov: kvadratna funkcija">${esc(LM.rec?.note || '')}</textarea></div>
  <div class="row" style="justify-content:space-between"><button class="btn btn-s" data-a="lmBack">Nazaj</button><button class="btn btn-p" data-a="lmSave">${ic('check', 'ic-s')} Shrani</button></div>`);
}
function lmNotesForm() {
  const ph = (D.ph || []).filter(p => p.lk === LM.k);
  modal(`${lmHead()}<h4 class="b">Zapiski${LM.kind === 'sub' ? ' <span class="mut sm" style="font-weight:500">(neobvezno)</span>' : ''}</h4>
  <div class="camrow"><label>${ic('cam', 'ic-l')}Fotografiraj<input type="file" accept="image/*" capture="environment" class="hide" data-c="lmFiles"></label><label>${ic('img', 'ic-l')}Iz galerije<input type="file" accept="image/*" multiple class="hide" data-c="lmFiles"></label></div>
  <div class="phgrid" id="lm_ph">${ph.map(p => `<div class="ph"><img data-pid="${p.id}" alt="Zapiski"><button class="del" data-a="lmDelPhoto" data-id="${p.id}" aria-label="Odstrani">${ic('x', 'ic-s')}</button></div>`).join('')}</div>
  <div class="field" style="margin-top:12px"><label class="lbl" for="lm_text">Snov (neobvezno, če imaš fotografije)</label><textarea id="lm_text" class="inp" rows="3" maxlength="5000" placeholder="Povzetek snovi …">${esc(LM.rec?.text || '')}</textarea></div>
  <label class="row" style="justify-content:space-between;padding:12px 0;border-top:1px solid var(--line2)"><span class="b">Dodaj oceno</span><span class="sw"><input type="checkbox" id="lm_ag" ${LM.addGrade ? 'checked' : ''} data-c="lmAddGrade"><span></span></span></label>
  <div id="lm_gbox" class="${LM.addGrade ? '' : 'hide'}">${gradePicker()}</div>
  <div class="row" style="justify-content:space-between;margin-top:6px"><button class="btn btn-s" data-a="lmBack">Nazaj</button><button class="btn btn-p" data-a="lmSave">${ic('check', 'ic-s')} Shrani uro</button></div>`);
  hydrate($('modal'));
}
async function uploadFiles(files, nid, lk, date, onDone) {
  let ok = 0;
  for (const f of files) {
    try {
      const data = files.length === 1 ? await editPhoto(f) : await resize(f);
      if (!data) continue;
      const r = await api('/photo/upload', { nid, data, lk: lk || null, date: date || today() });
      (D.ph = D.ph || []).push({ id: r.id, nid, lk: lk || null, date: date || today(), t: Date.now(), size: data.length * .75, hasOcr: 0 }); ok++;
      onDone && onDone();
    } catch (e) { toast(e.message, true); }
  }
  if (ok) toast(ok === 1 ? 'Fotografija naložena.' : `Naloženo: ${nphoto(ok)}.`);
}
async function lmSave() {
  const k = LM.kind, body = { k: LM.k, nid: LM.nid, kind: k };
  if (k === 'sub') body.subOf = LM.origNid;
  if (k === 'notes' || k === 'sub') {
    body.text = $('lm_text').value.trim();
    const ph = (D.ph || []).filter(p => p.lk === LM.k).length;
    if (k === 'notes' && !body.text && !ph) return toast('Dodaj fotografijo ali vpiši snov.', true);
    if ($('lm_ag').checked) { body.grade = ($('lm_g').value || '').trim(); body.gtype = $('lm_gt').value; if (!body.grade) return toast('Izberi oceno ali izklopi »Dodaj oceno«.', true); }
  }
  if (k === 'grade') { body.grade = ($('lm_g').value || '').trim(); body.gtype = $('lm_gt').value; body.note = $('lm_note').value.trim(); if (!body.grade) return toast('Izberi oceno.', true); }
  if (LM.rec?.note && k !== 'grade') body.note = LM.rec.note;
  try {
    await api('/lesson/save', body);
    const rec = { k: LM.k, nid: LM.nid, kind: k, text: body.text || '', grade: body.grade || '', gtype: body.gtype || '', note: body.note || '', upd: Date.now(), sub_of: k === 'sub' ? LM.origNid : null };
    D.lsMap[LM.k] = rec; D.ls = (D.ls || []).filter(x => x.k !== LM.k).concat(rec);
    closeModal(); render();
    const dd = dayDone(today());
    toast(k === 'cancel' ? 'Ura označena kot odpadla.' : k === 'sub' ? `Nadomeščanje shranjeno v zvezek ${LM.n.name} ✓` : dd.total && dd.done === dd.total && LM.date === today() ? `Dan je popoln! Niz: ${streak()} dni` : 'Ura shranjena ✓');
  } catch (e) { if (e.message !== '__gate') toast(e.message, true); }
}

// ============================================================ URNIK (pogled)
function vSched() {
  const d = S.date; let body;
  if (S.week) { const mon = addD(d, -wdOf(d)); body = `<div class="week">${[0, 1, 2, 3, 4].map(i => { const x = addD(mon, i); return `<div><div class="b sm" style="margin-bottom:6px;color:${x === today() ? 'var(--g700)' : 'inherit'}">${DAYS[i]} <span class="mut" style="font-weight:500">${fmtS(x)}</span></div>${dayList(x, true)}</div>`; }).join('')}</div>`; }
  else body = `<h2 class="h2" style="text-transform:capitalize;margin-top:4px">${fmtD(d)}</h2>${dayList(d)}`;
  return `<div class="h1" style="margin:6px 0 12px">Urnik</div>
  <div class="card datebar"><button class="btn btn-s btn-i" data-a="shiftDate" data-n="-1" aria-label="Nazaj">${ic('l')}</button><input type="date" class="inp" style="width:auto;padding:8px 10px" value="${d}" data-c="setDate"><button class="btn btn-s btn-i" data-a="shiftDate" data-n="1" aria-label="Naprej">${ic('r')}</button><button class="btn btn-s btn-sm" data-a="goToday">Danes</button><span style="flex:1"></span><div class="seg" style="width:150px"><button class="${!S.week ? 'on' : ''}" data-a="setWeek" data-w="0">Dan</button><button class="${S.week ? 'on' : ''}" data-a="setWeek" data-w="1">Teden</button></div></div>${body}`;
}

// ============================================================ ZVEZKI
function vNbs() {
  const ids = D.nb || [];
  return `<div class="row" style="margin:6px 0 14px"><div class="h1 grow">Zvezki</div><button class="btn btn-s btn-i" data-a="pasteLink" title="Odpri deljeni zvezek iz povezave" aria-label="Prilepi povezavo do deljenega zvezka">${ic('share')}</button><button class="btn btn-p btn-sm" data-a="nbForm">${ic('plus', 'ic-s')} Nov zvezek</button></div>
  ${ids.length ? `<div class="nbs">${ids.map(n => { const c = (D.ph || []).filter(p => p.nid === n.id).length; return `<button class="nbc" data-a="openNb" data-id="${n.id}">${sIc(n, 'lg')}<b>${esc(n.name)}</b><span class="mut xs">${nphoto(c)}${n.share ? ' · deljen' : ''}</span></button>`; }).join('')}</div>`
    : `<div class="card empty">Še nimaš zvezkov.<br><button class="btn btn-p btn-sm" style="margin-top:12px" data-a="nbForm">Ustvari prvi zvezek</button></div>`}
  ${(D.co || []).length ? `<h2 class="h2">${ic('users')} Deljeni z mano</h2><div class="nbs">${D.co.map(n => { const c = (D.coPh || []).filter(p => p.nid === n.id).length; return `<button class="nbc co" data-a="openNb" data-id="${n.id}">${sIc(n, 'lg')}<b>${esc(n.name)}</b><span class="mut xs">${nphoto(c)} · od ${esc(n.author)}</span><span class="cotag">${ic('users', 'ic-s')}</span></button>`; }).join('')}</div>` : ''}`;
}
function sortedPhotos(nid, list) { return (list || allPh().filter(p => p.nid === nid)).slice().sort((a, b) => (a.date || '').localeCompare(b.date || '') || a.t - b.t); }
function photoGrid(ph, own, share) {
  if (!ph.length) return '<div class="card empty">Zvezek je prazen. Dodaj fotografije zapiskov.</div>';
  let last = '', o = '';
  ph.forEach((p, i) => { if (p.date !== last) { last = p.date; o += `<div class="daysep">${p.date ? fmtD(p.date) : ''}</div>`; } o += `<div><div class="ph" data-a="viewer" data-i="${i}" ${own ? `data-ctx="${p.id}"` : ''}><img data-pid="${p.id}" ${share ? `data-s="${share}"` : ''} alt="Stran ${i + 1}" loading="lazy"></div><div class="cap">Stran ${i + 1}${p.lk ? ' · ' + p.lk.split('_')[1] + '. ura' : ''}</div></div>`; });
  return `<div class="photos">${o}</div>`;
}
function vCoNb(n) {
  const ph = sortedPhotos(n.id), ls = (D.coLs || []).filter(l => l.nid === n.id).sort((a, b) => b.k.localeCompare(a.k));
  return `<button class="btn btn-s btn-sm" style="margin:4px 0 12px" data-a="go" data-v="nbs">${ic('l', 'ic-s')} Zvezki</button>
  <div class="row" style="margin-bottom:14px;align-items:flex-start">${sIc(n, 'xl')}<div class="grow"><div class="h1">${esc(n.name)}</div><div class="mut sm">Solastništvo · lastnik: ${esc(n.author)} · ${nphoto(ph.length)}</div></div></div>
  <div class="row-w" style="margin-bottom:14px">${U.ai.on ? `<button class="btn btn-p btn-sm" data-a="aiFor" data-id="${n.id}">${ic('spark', 'ic-s')} Uči se z AI</button>` : ''}<button class="btn btn-s btn-sm" data-a="makePdf">${ic('pdf', 'ic-s')} PDF</button><button class="btn btn-s btn-sm" data-a="coLeave" data-id="${n.id}">${ic('x', 'ic-s')} Odstrani iz mojih zvezkov</button></div>
  <div class="notice b sm" style="margin-bottom:14px">${ic('users')}<div>Ta zvezek je s tabo delil ${esc(n.author)}. Lahko ga pregleduješ in se iz njega učiš z AI, urejati ga ne moreš. Lastnik lahko solastništvo kadarkoli prekine.</div></div>
  ${ls.length ? `<h2 class="h2">Snov pri urah</h2><div class="card list" style="margin-bottom:14px">${ls.slice(0, 30).map(l => `<div class="it"><div class="grow"><b class="sm">${fmtD(l.k.split('_')[0])}, ${l.k.split('_')[1]}. ura</b><div class="mut sm" style="white-space:pre-wrap">${esc(l.text)}</div></div></div>`).join('')}</div>` : ''}
  ${photoGrid(ph, false)}`;
}
function vNb() {
  const co = (D.co || []).find(x => x.id === S.nb); if (co) return vCoNb(co);
  const n = nbOf(S.nb); if (!n) { S.view = 'nbs'; return vNbs(); }
  const ph = sortedPhotos(n.id), grades = gradeList(n.id);
  const items = (D.items || []).filter(i => i.nid === n.id && !i.done);
  return `<button class="btn btn-s btn-sm" style="margin:4px 0 12px" data-a="go" data-v="nbs">${ic('l', 'ic-s')} Zvezki</button>
  <div class="row" style="margin-bottom:14px;align-items:flex-start">${sIc(n, 'xl')}<div class="grow"><div class="h1">${esc(n.name)}</div><div class="mut sm">${nphoto(ph.length)} · ${esc(n.teachers.join(', '))}</div></div><button class="btn btn-s btn-i" data-a="nbForm" data-id="${n.id}" aria-label="Uredi zvezek">${ic('edit')}</button></div>
  <div class="row-w" style="margin-bottom:16px"><label class="btn btn-p btn-sm">${ic('cam', 'ic-s')} Dodaj<input type="file" accept="image/*" multiple class="hide" data-c="nbFiles"></label>
    <button class="btn btn-s btn-sm" data-a="makePdf">${ic('pdf', 'ic-s')} PDF</button>
    <button class="btn btn-s btn-sm" data-a="shareNb">${ic('share', 'ic-s')} ${n.share ? 'Deljeno' + (n.co ? ' · ' + n.co : '') : 'Deli'}</button>
    ${U.ai.on ? `<button class="btn btn-s btn-sm" data-a="aiFor" data-id="${n.id}">${ic('spark', 'ic-s')} Uči se z AI</button>` : ''}</div>
  ${grades.length ? `<div class="card pad" style="margin-bottom:14px"><div class="row" style="margin-bottom:8px"><b class="grow">Ocene</b><button class="pill g" data-a="openGrades" data-id="${n.id}">povprečje ${avgOf(gVals(grades)) || '–'} ›</button></div><div class="row-w">${grades.map(g => `<span class="row" style="gap:6px">${gChipX(g)}<span class="mut xs">${fmtS(g.date)}</span></span>`).join('')}</div></div>` : ''}
  ${items.length ? `<div class="card list" style="margin-bottom:14px">${items.map(itemRow).join('')}</div>` : ''}
  ${photoGrid(ph, true)}
  ${ph.length ? '<p class="hint" style="margin-top:12px">Namig: dolg pritisk (ali desni klik) na fotografijo jo zamenja, prenese ali izbriše.</p>' : ''}`;
}
// deljeni zvezek
async function coLoad() {
  const el = $('colist'); if (!el) return;
  try { const r = await api('/nb/coowners?id=' + encodeURIComponent(S.nb)); const n = nbOf(S.nb); if (n) n.co = r.list.length;
    el.innerHTML = r.list.length ? `<div class="mut xs b" style="margin-bottom:6px">Solastniki (${r.list.length})</div>${r.list.map(x => `<div class="row" style="padding:7px 0;border-top:1px solid var(--line2)"><div class="grow"><b class="sm">${esc(x.name)}</b> <span class="mut xs">@${esc(x.username)} · od ${fmtS(new Date(x.t).toISOString().slice(0, 10))}</span></div><button class="btn btn-d btn-sm" data-a="coRemove" data-uid="${esc(x.uid)}">Prekini</button></div>`).join('')}`
      : '<span class="mut sm">Zvezka si še nihče ni dodal.</span>';
  } catch (e) { el.textContent = e.message; }
}
let SH = null;
async function openShared() { try { const r = await api('/shared?t=' + encodeURIComponent(SHARE)); if (r.own) { const n = (D.nb || []).find(x => x.shareToken === SHARE); if (n) { S.nb = n.id; S.view = 'nb'; render(); return; } } SH = { ...r, token: SHARE }; S.view = 'shared'; render(); } catch (e) { if (e.message !== '__gate') { toast(e.message, true); S.view = 'home'; history.replaceState(null, '', location.pathname); render(); } } }
function vShared() {
  if (!SH) return '<div class="card empty">Nalagam …</div>';
  return `<button class="btn btn-s btn-sm" style="margin:4px 0 12px" data-a="closeShared">${ic('l', 'ic-s')} Domov</button>
  <div class="row" style="margin-bottom:14px">${sIc(SH.nb, 'xl')}<div class="grow"><div class="h1">${esc(SH.nb.name)}</div><div class="mut sm">Deljeni zvezek · avtor: ${esc(SH.author)} · ${nphoto(SH.photos.length)}</div></div></div>
  <div class="row-w" style="margin-bottom:14px">${SH.coown && !SH.own ? (SH.added ? `<button class="btn btn-s btn-sm" data-a="openNb" data-id="${SH.nb.id}">${ic('check', 'ic-s')} V tvojih zvezkih – odpri</button>` : `<button class="btn btn-p btn-sm" data-a="coAdd">${ic('plus', 'ic-s')} Dodaj med moje zvezke</button>`) : ''}<button class="btn btn-s btn-sm" data-a="makePdf">${ic('pdf', 'ic-s')} PDF</button></div>
  ${!STANDALONE ? `<div class="notice b sm" style="margin-bottom:14px">${ic('dl')}<div class="grow"><b>Imaš nameščeno aplikacijo DigitNotes?</b> Na Androidu se povezave odpirajo v aplikaciji samodejno. Na iPhonu kopiraj povezavo in jo v aplikaciji prilepi v <b>Zvezki → Prilepi povezavo</b>.</div><button class="btn btn-s btn-sm" data-a="copyHere">Kopiraj</button></div>` : ''}
  ${SH.coown && !SH.own && !SH.added ? `<p class="hint" style="margin:-6px 0 14px">Lastnik dovoljuje solastništvo: zvezek bo v tvojem seznamu, lahko se iz njega učiš z AI. Lastnik bo videl tvoje ime.</p>` : ''}
  <div class="notice b sm" style="margin-bottom:14px">${ic('info')}<div>Zapiske je delil sošolec. Uporabljaj jih samo za učenje in jih ne posreduj naprej brez njegovega dovoljenja.</div></div>
  ${photoGrid(SH.photos, false, SH.token)}`;
}
function curPhotos() { const n = nbAny(S.nb); return S.view === 'shared' ? { list: SH.photos, share: SH.token, name: SH.nb.name, author: SH.author } : { list: sortedPhotos(S.nb), share: null, name: n?.name, author: n?.ro ? n.author : U.name }; }
// pregledovalnik
let VI = 0, VP = [];
function openViewer(i) { VP = curPhotos(); VI = i; drawViewer(); }
function drawViewer() {
  const v = $('viewer'), p = VP.list[VI]; v.classList.remove('hide');
  v.innerHTML = `<button class="vb" style="top:calc(14px + env(safe-area-inset-top,0px));right:14px" data-a="closeViewer" aria-label="Zapri">${ic('x')}</button>
  <button class="vb" style="top:calc(14px + env(safe-area-inset-top,0px));left:14px" data-a="dlPhoto" data-id="${p.id}" aria-label="Prenesi">${ic('dl')}</button>
  ${VP.list.length > 1 ? `<button class="vb" style="left:10px;top:50%" data-a="vStep" data-n="-1" aria-label="Prejšnja">${ic('l')}</button><button class="vb" style="right:10px;top:50%" data-a="vStep" data-n="1" aria-label="Naslednja">${ic('r')}</button>` : ''}
  <img id="vimg" alt="Zapiski" draggable="false"><div class="cap">${p.date ? fmtS(p.date) + ' · ' : ''}${VI + 1}/${VP.list.length} · ${'ontouchstart' in window ? 'razširi s prsti' : 'dvoklik za povečavo'}</div>`;
  ZM = { s: 1, x: 0, y: 0 };
  photoUrl(p.id, VP.share).then(u => { const im = $('vimg'); if (im) im.src = u; });
}
// povečava: dva prsta, dvojni dotik, kolesce miške; premik pri povečavi; poteg za naslednjo stran
let ZM = { s: 1, x: 0, y: 0 }; const PTR = new Map(); let pinch0 = null, pan0 = null, lastTap = 0, swipe0 = null;
function zApply(anim) { const im = $('vimg'); if (!im) return; im.classList.toggle('drag', !anim); im.style.transform = `translate(${ZM.x}px,${ZM.y}px) scale(${ZM.s})`; }
function zClamp() { ZM.s = Math.min(5, Math.max(1, ZM.s)); if (ZM.s === 1) { ZM.x = 0; ZM.y = 0; } const lim = (ZM.s - 1) * Math.max(innerWidth, innerHeight) / 2; ZM.x = Math.max(-lim, Math.min(lim, ZM.x)); ZM.y = Math.max(-lim, Math.min(lim, ZM.y)); }
const VW = $('viewer');
VW.addEventListener('pointerdown', e => {
  if (e.target.closest('.vb')) return;
  PTR.set(e.pointerId, { x: e.clientX, y: e.clientY }); VW.setPointerCapture?.(e.pointerId);
  if (PTR.size === 2) { const [a, b] = [...PTR.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), s: ZM.s }; pan0 = null; swipe0 = null; }
  else if (PTR.size === 1) {
    const now = Date.now();
    if (now - lastTap < 300) { ZM.s = ZM.s > 1 ? 1 : 2.5; zClamp(); zApply(true); lastTap = 0; return; }
    lastTap = now; pan0 = { x: e.clientX, y: e.clientY, ox: ZM.x, oy: ZM.y }; swipe0 = ZM.s === 1 ? { x: e.clientX, t: now } : null;
  }
});
VW.addEventListener('pointermove', e => {
  if (!PTR.has(e.pointerId)) return; PTR.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (PTR.size === 2 && pinch0) { const [a, b] = [...PTR.values()]; ZM.s = pinch0.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch0.d; zClamp(); zApply(false); }
  else if (PTR.size === 1 && pan0 && ZM.s > 1) { ZM.x = pan0.ox + e.clientX - pan0.x; ZM.y = pan0.oy + e.clientY - pan0.y; zClamp(); zApply(false); }
});
const pEnd = e => {
  PTR.delete(e.pointerId);
  if (PTR.size < 2) pinch0 = null;
  if (swipe0 && PTR.size === 0) { const d = e.clientX - swipe0.x; if (Math.abs(d) > 60 && Date.now() - swipe0.t < 600 && VP.list.length > 1) { VI = (VI + (d < 0 ? 1 : -1) + VP.list.length) % VP.list.length; drawViewer(); } swipe0 = null; }
  if (PTR.size === 0) { pan0 = null; zApply(true); }
};
VW.addEventListener('pointerup', pEnd); VW.addEventListener('pointercancel', pEnd);
VW.addEventListener('wheel', e => { if (VW.classList.contains('hide')) return; e.preventDefault(); ZM.s *= e.deltaY < 0 ? 1.15 : 1 / 1.15; zClamp(); zApply(true); }, { passive: false });
function closeViewer() { $('viewer').classList.add('hide'); $('viewer').innerHTML = ''; }
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('viewer').classList.contains('hide')) closeViewer(); else if (!$('modal').classList.contains('hide')) closeModal(); } if (!$('viewer').classList.contains('hide') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { VI = (VI + (e.key === 'ArrowRight' ? 1 : -1) + VP.list.length) % VP.list.length; drawViewer(); } });
async function dlPhoto(id) {
  const c = VP.list ? VP : curPhotos(), i = c.list.findIndex(p => p.id === id), p = c.list[i];
  const a = document.createElement('a'); a.href = await photoUrl(id, c.share); a.download = `${String(i + 1).padStart(2, '0')}_${nodia(c.name).replace(/\W+/g, '_')}_${p?.date || ''}.jpg`; a.click();
}
// kontekstni meni (dolg pritisk)
let lpT = null;
function showCtx(x, y, id) {
  const m = $('ctx');
  m.innerHTML = `<button data-a="editExisting" data-id="${id}">${ic('crop', 'ic-s')} Obreži / zasukaj</button><button data-a="replacePhoto" data-id="${id}">${ic('swap', 'ic-s')} Zamenjaj fotografijo</button><button data-a="dlPhotoCtx" data-id="${id}">${ic('dl', 'ic-s')} Prenesi</button><button class="d" data-a="delPhoto" data-id="${id}">${ic('trash', 'ic-s')} Izbriši</button>`;
  m.style.left = Math.min(x, innerWidth - 215) + 'px'; m.style.top = Math.min(y, innerHeight - 210) + 'px'; m.classList.remove('hide');
}
document.addEventListener('contextmenu', e => { const el = e.target.closest('[data-ctx]'); if (el) { e.preventDefault(); showCtx(e.clientX, e.clientY, el.dataset.ctx); } });
document.addEventListener('touchstart', e => { const el = e.target.closest('[data-ctx]'); if (!el) return; const t = e.touches[0]; lpT = setTimeout(() => { lpT = 'fired'; showCtx(t.clientX, t.clientY, el.dataset.ctx); }, 550); }, { passive: true });
['touchend', 'touchmove'].forEach(ev => document.addEventListener(ev, () => { if (lpT && lpT !== 'fired') clearTimeout(lpT); setTimeout(() => lpT = null, 50); }, { passive: true }));

// ---- PDF (lasten generator – brez zunanjih knjižnic)
function jpegSize(b) { let i = 2; while (i < b.length) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1], len = (b[i + 2] << 8) | b[i + 3]; if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: (b[i + 5] << 8) | b[i + 6], w: (b[i + 7] << 8) | b[i + 8] }; i += 2 + len; } return { w: 1000, h: 1400 }; }
function buildPdf(title, author, images) {
  const W = 595.28, H = 841.89, te = new TextEncoder(), parts = [], offs = []; let len = 0;
  const add = x => { const b = typeof x === 'string' ? te.encode(x) : x; parts.push(b); len += b.length; };
  const pdfs = s => '(' + nodia(s).replace(/[\\()]/g, '\\$&').replace(/[^\x20-\x7e]/g, '') + ')';
  const objs = []; // [content generator]
  const N = 4 + images.length * 3; // 1 katalog, 2 strani, 3 pisava, 4 naslovna vsebina, 5 naslovna stran ... nato po 3 na sliko
  add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  const obj = (n, body, stream) => { offs[n] = len; add(`${n} 0 obj\n${body}\n`); if (stream) { add('stream\n'); add(stream); add('\nendstream'); } add('\nendobj\n'); };
  const pageIds = [5]; images.forEach((_, i) => pageIds.push(6 + i * 3 + 2));
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Kids [${pageIds.map(i => i + ' 0 R').join(' ')}] /Count ${pageIds.length} >>`);
  obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const cover = te.encode(`0.02 0.59 0.41 rg 0 ${H - 330} ${W} 330 re f 1 1 1 rg BT /F1 14 Tf 1 0 0 1 60 ${H - 160} Tm (ZVEZEK) Tj /F1 34 Tf 1 0 0 1 60 ${H - 210} Tm ${pdfs(title)} Tj ET 0.2 0.25 0.33 rg BT /F1 16 Tf 1 0 0 1 60 ${H - 400} Tm ${pdfs('Avtor: ' + author)} Tj /F1 11 Tf 0.45 0.5 0.55 rg 1 0 0 1 60 ${H - 425} Tm ${pdfs('DigitNotes - ' + new Date().toLocaleDateString('sl-SI'))} Tj ET`);
  obj(4, `<< /Length ${cover.length} >>`, cover);
  obj(5, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R >> >> /Contents 4 0 R >>`);
  images.forEach((b, i) => {
    const base = 6 + i * 3, { w, h } = jpegSize(b), k = Math.min((W - 40) / w, (H - 60) / h), dw = w * k, dh = h * k, x = (W - dw) / 2, y = H - 20 - dh;
    obj(base, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>`, b);
    const c = te.encode(`q ${dw.toFixed(2)} 0 0 ${dh.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im0 Do Q BT /F1 9 Tf 0.5 0.5 0.5 rg 1 0 0 1 ${W / 2 - 6} 18 Tm (${i + 1}) Tj ET`);
    obj(base + 1, `<< /Length ${c.length} >>`, c);
    obj(base + 2, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${base} 0 R >> /Font << /F1 3 0 R >> >> /Contents ${base + 1} 0 R >>`);
  });
  const total = 6 + images.length * 3, xref = len;
  add(`xref\n0 ${total}\n0000000000 65535 f \n` + Array.from({ length: total - 1 }, (_, i) => String(offs[i + 1]).padStart(10, '0') + ' 00000 n \n').join(''));
  add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}
async function makePdf() {
  const c = curPhotos(); if (!c.list.length) return toast('Zvezek je prazen.', true);
  toast('Pripravljam PDF …');
  try {
    const imgs = []; for (const p of c.list) imgs.push(await photoBytes(p.id, c.share));
    const a = document.createElement('a'); a.href = URL.createObjectURL(buildPdf(c.name, c.author || '', imgs)); a.download = nodia(c.name).replace(/\W+/g, '_') + '.pdf'; a.click();
  } catch (e) { toast('PDF ni uspel: ' + e.message, true); }
}

// ============================================================ UČI SE (AI)
function aiGate() {
  if (!U.ai.on) return `<div class="card empty">${tile('spark', 268, 70, 'lg')}<br><b>Tvoj paket nima AI kreditov.</b><p class="sm" style="margin-top:6px">Kredite lahko dodeli administrator.</p></div>`;
  if (!U.ai.consent) return `<div class="card pad"><div class="aihead" style="margin-bottom:12px"><span class="ailogo">${ic('spark')}</span><div><b>Vklopi AI pomočnika</b> <span class="beta">BETA</span></div></div>
    <p class="sm">AI pomočnik iz tvojih zapiskov pripravi povzetke, kartice in teste ter odgovarja na vprašanja o snovi. Lahko se z njim pogovarjaš tudi brez zapiskov.</p>
    <div class="notice b sm" style="margin:12px 0">${ic('shield')}<div><b>Kaj se zgodi s tvojimi podatki:</b><br>• Izbrani zapiski in vprašanja se pošljejo v obdelavo storitvi <b>Cloudflare Workers AI</b> (model Mistral Small).<br>• Podatki se <b>ne uporabljajo za učenje</b> AI modelov.<br>• Spletno iskanje (Wikipedija) se uporabi <b>samo, ko ga sam vklopiš</b> – takrat se iskalna poizvedba pošlje Wikipediji.<br>• Pogovori se shranijo v tvoj račun; izbrišeš jih lahko kadarkoli.<br>• AI se lahko zmoti – vedno preveri odgovore.</div></div>
    <label class="chk" style="margin-bottom:14px"><input type="checkbox" id="ai_ok"><span>Razumem in želim uporabljati AI pomočnika. Privolitev lahko kadarkoli prekličem v nastavitvah.</span></label>
    <button class="btn btn-p btn-w" data-a="aiConsent">Vklopi AI pomočnika</button></div>`;
  return '';
}
function vAi() {
  const g = aiGate(), A = S.ai;
  if (g) return `<div class="h1" style="margin:6px 2px 12px">Uči se <span class="beta">BETA</span></div>` + g;
  if (!A.nid) A.nid = (D.nb || [])[0]?.id || 'general';
  if (A.nid !== 'general' && !nbAny(A.nid)) A.nid = (D.nb || [])[0]?.id || 'general';
  const gen = A.nid === 'general' || A.mode === 'santa' || A.mode === 'ultra';
  if (gen && A.mode === 'summary') A.mode = 'chat';
  const n = gen ? { id: 'general', name: 'Splošni pogovor' } : nbAny(A.nid), ph = gen ? [] : allPh().filter(p => p.nid === n.id), noOcr = ph.filter(p => !p.hasOcr).length;
  const lim = U.ai.limit || 0, used = D.aiUsed || 0, empty = !A.msgs.length;
  const modes = (gen ? [['chat', 'Pogovor', 'u_chat'], ['cards', 'Kartice', 'u_cards'], ['test', 'Test', 'u_quiz']] : [['chat', 'Pogovor', 'u_chat'], ['summary', 'Povzetek', 'u_sum'], ['cards', 'Kartice', 'u_cards'], ['test', 'Test', 'u_quiz']]).concat(U.ai.music ? [['music', 'Glasba', 's_music']] : []);
  if (santaOn()) modes.unshift(['santa', 'Božiček', 'u_chat']);
  if (ultraOnC()) modes.unshift(['ultra', 'Ultra AI', 'spark']);
  if (A.mode === 'ultra' && !ultraOnC()) A.mode = 'chat';
  const ultra = A.mode === 'ultra';
  if (A.mode === 'santa' && !santaOn()) A.mode = 'chat';
  const santa = A.mode === 'santa';
  if (A.mode === 'music' && !U.ai.music) A.mode = 'chat';
  const free = A.mode === 'chat' || A.mode === 'music' || santa || ultra || gen, title = A.chat ? ((D.chats || []).find(c => c.id === A.chat)?.title || 'Pogovor') : 'Nov pogovor';
  const first = esc((U.name || '').split(' ')[0]);
  const hour = new Date().getHours(), greet = hour < 11 ? 'Dobro jutro' : hour < 18 ? 'Živjo' : 'Dober večer';
  const sugg = ultra ? [['ultra', 'Nariši živalsko celico in njene dele'], ['ultra', 'Razloži fotosintezo kot video'], ['ultra', 'Kako izračunam ploščino kroga?'], ['ultra', 'Uprizori bitko pri Waterlooju kot sliko']] : santa ? [['santa', 'Zakaj pozimi sneži?'], ['santa', 'Pomagaj mi z ulomki'], ['santa', 'Kako deluje fotosinteza?'], ['santa', 'Daj mi uganko za ponavljanje poštevanke']] : A.mode === 'music' ? [['music', 'Napiši lestvico G-dur'], ['music', 'Razloži četrtinko in osminko'], ['music', 'Kaj je kvinta? Pokaži primer.'], ['music', 'Napiši kratko melodijo v 3/4 taktu']] : gen ? [['chat', 'Razloži mi fotosintezo po korakih'], ['chat', 'Kako rešim kvadratno enačbo?'], ['cards', 'Glavna mesta Evrope'], ['test', 'Druga svetovna vojna']]
    : [['summary', 'Povzemi zvezek'], ['cards', 'Naredi kartice za ponavljanje'], ['test', 'Preizkusi moje znanje'], ['chat', 'Kaj je najpomembnejše za test?']];
  const ph_ = ultra ? (A.tool === 'image' ? 'Opiši sliko, ki jo želiš …' : A.tool === 'video' ? 'Kaj naj razložim v videu?' : 'Vprašaj, prosi za sliko ali video …') : santa ? 'Vprašaj Božička …' : A.mode === 'music' ? 'Vprašaj o glasbi ali pošlji fotografijo not …' : A.mode === 'chat' ? (gen ? 'Vprašaj karkoli …' : `Vprašaj o snovi iz zvezka ${n.name} …`) : gen ? 'Vpiši temo …' : 'Tema (neobvezno) …';
  const composer = `<form class="composer" data-f="aiAsk">
      ${(A.mode === 'music' || A.mode === 'chat' || santa) && A.img ? `<div class="imgchip"><img src="${A.img}" alt="Fotografija"><span class="grow xs">${A.mode === 'music' ? 'Fotografija notnega zapisa' : 'Fotografija za AI'}</span><button type="button" data-a="musicImgDel" aria-label="Odstrani">${ic('x', 'ic-s')}</button></div>` : ''}
      <textarea id="ai_q" rows="1" placeholder="${esc(ph_)}" maxlength="2000" ${A.busy ? 'disabled' : ''}></textarea>
      <div class="crow">
        ${ultra ? `<span class="utools">${[['auto', 'Samodejno', 'spark'], ['image', 'Slika', 'img'], ['video', 'Video', 'play']].map(([k, l, i]) => `<button type="button" class="tog ${(A.tool || 'auto') === k ? 'on' : ''}" data-a="ultraTool" data-t="${k}" title="${l}" aria-label="${l}">${ic(i, 'ic-s')}<span>${l}</span></button>`).join('')}</span><button type="button" class="livebtn" data-a="liveStart" title="Pogovor v živo">${ic('mic', 'ic-s')}<span>V živo</span></button>` : ''}${santa ? `<button type="button" class="tog ${S.ai.voice !== false ? 'on' : ''}" data-a="santaVoice" title="Božiček odgovarja na glas">${ic('vol', 'ic-s')}<span>${S.ai.voice !== false ? 'Glas' : 'Tiho'}</span></button>` : ''}<label class="srcpill${santa || ultra ? ' hide' : ''}" title="Vir">${n.ro || !gen ? sIc(n, 'xs') : ic('u_chat', 'ic-s')}<select data-c="aiNb" aria-label="Vir"><option value="general" ${gen ? 'selected' : ''}>Splošni pogovor (brez zapiskov)</option><optgroup label="Moji zvezki">${(D.nb || []).map(x => `<option value="${x.id}" ${x.id === n.id ? 'selected' : ''}>${optN(x)}</option>`).join('')}</optgroup>${(D.co || []).length ? `<optgroup label="Deljeni z mano">${D.co.map(x => `<option value="${x.id}" ${x.id === n.id ? 'selected' : ''}>${optN(x)} (${esc(x.author)})</option>`).join('')}</optgroup>` : ''}</select>${ic('chev', 'ic-s')}</label>
        ${(A.mode === 'music' || A.mode === 'chat' || santa) && !ultra ? `<label class="tog" title="Fotografiraj nalogo ali snov" aria-label="Fotografija">${ic('cam', 'ic-s')}<input type="file" accept="image/*" data-c="musicImg" hidden></label>` : ''}
        ${A.mode === 'chat' ? `<button type="button" class="tog ${A.web ? 'on' : ''}" data-a="webToggle" title="Išči na spletu (Wikipedija)">${ic('globe', 'ic-s')}<span>Splet</span></button>` : ''}
        <span class="grow"></span>
        ${free ? `<button class="send" type="submit" ${A.busy ? 'disabled' : ''} aria-label="Pošlji">${ic('up')}</button>` : `<button class="btn btn-k btn-sm" type="button" data-a="aiRun" ${A.busy ? 'disabled' : ''}>${ic('spark', 'ic-s')} Pripravi ${{ summary: 'povzetek', cards: 'kartice', test: 'test' }[A.mode]}</button>`}
      </div></form>`;
  const seg = `<div class="aimodes">${modes.map(([m, l, i]) => `<button class="${A.mode === m ? 'on' : ''}${m === 'santa' ? ' santab' : ''}${m === 'ultra' ? ' ultrab' : ''}" data-a="aiMode" data-m="${m}">${m === 'santa' ? santaSvg('santai') : ic(i, 'ic-s')}${l}${m === 'music' ? ' <span class="beta">DEMO</span>' : ''}</button>`).join('')}</div>`;
  const ocrN = !gen && noOcr ? `<div class="ocrbar">${ic('info', 'ic-s')}<span class="grow">${noOcr} ${noOcr === 1 ? 'fotografija še ni prebrana' : noOcr === 2 ? 'fotografiji še nista prebrani' : noOcr < 5 ? 'fotografije še niso prebrane' : 'fotografij še ni prebranih'}</span><button data-a="aiOcr">Preberi</button></div>` : '';
  return `<div class="aiv ${empty ? 'empty' : ''}">
  <div class="aitop"><button class="ib" data-a="aiHist" aria-label="Zgodovina pogovorov">${ic('menu')}</button><div class="grow t">${esc(title)}</div><button class="ib" data-a="go" data-v="focus" aria-label="Fokus">${FT.phase ? `<span class="xs b">${fmtClock(focusLeft())}</span>` : ic('timer')}</button><button class="ib" data-a="aiNew" aria-label="Nov pogovor">${ic('newc')}</button></div>
  ${empty ? `${ultra ? `<div class="hero ultrah"><div class="uorb"></div><h1>${greet}, ${first}.<br><span>Piši, govori ali prosi za sliko in video.</span></h1><button class="btn btn-p ulivebig" data-a="liveStart">${ic('mic', 'ic-s')} Začni pogovor v živo</button></div>` : santa ? `<div class="hero santah">${santaSvg('santabig')}<h1>Ho, ho, ho, ${first}!<br><span>Vprašaj me karkoli – odgovorim ti na glas.</span></h1></div>` : `<div class="hero"><div class="mark">${ic('spark')}</div><h1>${greet}, ${first}.<br><span>${A.mode === 'music' ? 'Kaj se danes učiva o glasbi?' : 'Kaj se danes učiva?'}</span></h1></div>`}
    ${seg}${ocrN}${composer}
    <div class="sugg">${sugg.map(([m, q]) => `<button data-a="aiSuggest" data-m="${m}" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`
  : `<div class="thread">${A.msgs.map(aiMsg).join('')}${A.busy ? `<div class="amsg"><div class="amark spin${santa ? ' sm' : ''}${ultra ? ' ux' : ''}">${santa ? santaSvg() : ic('spark')}</div><div class="thinking">${santa ? 'Božiček razmišlja …' : A.busyKind === 'video' ? 'Pripravljam video: prizori, pripoved in slike … (do pol minute)' : A.busyKind === 'image' ? 'Rišem sliko …' : 'Razmišljam …'}</div></div>` : ''}<div id="chatEnd"></div></div>
    <div class="dock">${seg}${ocrN}${composer}</div>`}
  <p class="aifoot">${santa ? 'Božiček je AI pomočnik (umetna inteligenca), ne prava oseba. Glas ustvari tvoja naprava – nič se ne snema. Na voljo do 31. decembra. ' : ''}AI se lahko zmoti – preveri pomembne podatke. ${gen ? '' : 'Odgovori temeljijo na tvojih zapiskih. '}AI krediti: ${used}/${U.ai.limit == null ? '∞' : U.ai.limit} ta mesec.${U.role === 'user' && PL().id !== 'ultra' ? ' Do 10 fotografij na pogovor in 30 na dan.' : ''}</p>
  </div>`;
}
const AIL = '';
function parseJSON(t) { try { return JSON.parse(t.slice(t.indexOf('['), t.lastIndexOf(']') + 1)); } catch { return null; } }
// markdown: naslovi, krepko, ležeče, koda, seznami (oštevilčeni in alineje), citati
function mdLite(t) {
  const inl = x => x.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,!?:;]|$)/g, '$1<i>$2</i>').replace(/\[(\d+)\]/g, '<sup class="cit">$1</sup>');
  const L = esc(t).split('\n'); let o = '', list = null, code = null;
  const close = () => { if (list) { o += `</${list}>`; list = null; } };
  for (const raw of L) {
    if (/^```/.test(raw.trim())) { if (code === null) { close(); code = ''; } else { o += `<pre><code>${code}</code></pre>`; code = null; } continue; }
    if (code !== null) { code += raw + '\n'; continue; }
    const l = raw.trimEnd(); let m;
    if ((m = /^(#{1,4})\s+(.*)/.exec(l))) { close(); o += `<h${Math.min(4, m[1].length + 2)}>${inl(m[2])}</h${Math.min(4, m[1].length + 2)}>`; }
    else if ((m = /^\s*[-*•]\s+(.*)/.exec(l))) { if (list !== 'ul') { close(); o += '<ul>'; list = 'ul'; } o += `<li>${inl(m[1])}</li>`; }
    else if ((m = /^\s*(\d+)[.)]\s+(.*)/.exec(l))) { if (list !== 'ol') { close(); o += '<ol>'; list = 'ol'; } o += `<li>${inl(m[2])}</li>`; }
    else if ((m = /^&gt;\s?(.*)/.exec(l))) { close(); o += `<blockquote>${inl(m[1])}</blockquote>`; }
    else if (!l.trim()) close();
    else { close(); o += `<p>${inl(l)}</p>`; }
  }
  if (code !== null) o += `<pre><code>${code}</code></pre>`;
  close(); return o;
}

// ============================================================ MATEMATIKA, GRAFI, NOTE (2.2) – brez zunanjih knjižnic
// ---- LaTeX (pogosti ukazi) → HTML
const TEXSYM = { cdot: '·', times: '×', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡', sim: '∼', infty: '∞', to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⇔', implies: '⇒', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', cup: '∪', cap: '∩', emptyset: '∅', varnothing: '∅', forall: '∀', exists: '∃', angle: '∠', circ: '°', degree: '°', perp: '⊥', parallel: '∥', sum: '∑', prod: '∏', int: '∫', oint: '∮', partial: '∂', nabla: '∇', cdots: '⋯', ldots: '…', dots: '…', prime: '′', triangle: '△', square: '□', mathbb: '', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ',
  alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', Theta: 'Θ', iota: 'ι', kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', Pi: 'Π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', Phi: 'Φ', chi: 'χ', psi: 'ψ', Psi: 'Ψ', omega: 'ω', Omega: 'Ω' };
const TEXFN = ['sin', 'cos', 'tan', 'cot', 'arcsin', 'arccos', 'arctan', 'log', 'ln', 'lg', 'exp', 'lim', 'max', 'min', 'sgn', 'det'];
function texHtml(s) {
  let i = 0;
  const sp = () => { while (s[i] === ' ') i++; };
  const brace = k => { let d = 0; for (let j = k; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (!d) return j; } } return s.length - 1; };
  const grp = () => { let o = ''; while (i < s.length && s[i] !== '}') o += atom(); return o; };
  const arg = () => { sp(); if (s[i] === '{') { i++; const r = grp(); i++; return r; } return atom(); };
  function cmd(n) {
    if (n === 'frac' || n === 'dfrac' || n === 'tfrac') { const a = arg(), b = arg(); return `<span class="mfrac"><span>${a}</span><span>${b}</span></span>`; }
    if (n === 'sqrt') { let ix = ''; sp(); if (s[i] === '[') { const j = s.indexOf(']', i); ix = texHtml(s.slice(i + 1, j)); i = j + 1; } const a = arg(); return `<span class="msqrt">${ix ? `<sup class="mroot">${ix}</sup>` : ''}<span class="mrad">√</span><span class="mbody">${a}</span></span>`; }
    if (['text', 'mathrm', 'textrm', 'operatorname', 'mbox', 'textbf'].includes(n)) { sp(); if (s[i] === '{') { const j = brace(i), t = s.slice(i + 1, j); i = j + 1; return `<span class="mtext">${esc(t)}</span>`; } return ''; }
    if (n === 'mathbf' || n === 'boldsymbol') return `<b>${arg()}</b>`;
    if (n === 'mathbb') { const a = arg().replace(/<[^>]+>/g, ''); return TEXSYM[a] || a; }
    if (n === 'vec') return `<span class="mvec">${arg()}</span>`;
    if (n === 'overline' || n === 'bar') return `<span class="mbar">${arg()}</span>`;
    if (n === 'hat') return `<span class="mhat">${arg()}</span>`;
    if (['left', 'right', 'big', 'Big', 'bigl', 'bigr', 'Bigl', 'Bigr'].includes(n)) { sp(); const c = s[i]; if (c === '.') { i++; return ''; } if (c === '\\') { i++; let j = i; while (j < s.length && /[a-zA-Z]/.test(s[j])) j++; if (j === i) j++; const nm = s.slice(i, j); i = j; return nm === '{' ? '{' : nm === '}' ? '}' : nm === '|' ? '‖' : (TEXSYM[nm] || ''); } i++; return esc(c); }
    if (n === 'begin' || n === 'end') { arg(); return n === 'begin' ? '<span class="menv">' : '</span>'; }
    if (TEXFN.includes(n)) return `<span class="mfn">${n}</span>`;
    if (n in TEXSYM) return TEXSYM[n];
    if ([',', ';', ':', 'quad', 'qquad', ' ', '>'].includes(n)) return n === 'qquad' ? '\u2003\u2003' : n === 'quad' ? '\u2003' : '\u2009';
    if (n === '!') return '';
    if ('{}%$#&_'.includes(n)) return esc(n);
    if (n === '\\') return '<br>';
    return esc(n);
  }
  function atom() {
    const c = s[i];
    if (c === '{') { i++; const r = grp(); i++; return r; }
    if (c === '\\') { let j = i + 1; if (/[a-zA-Z]/.test(s[j])) { while (j < s.length && /[a-zA-Z]/.test(s[j])) j++; } else j++; const n = s.slice(i + 1, j); i = j; return cmd(n); }
    if (c === '^' || c === '_') { i++; const a = arg(); return c === '^' ? `<sup>${a}</sup>` : `<sub>${a}</sub>`; }
    i++;
    if (/[a-zA-Z]/.test(c)) return `<i>${c}</i>`;
    if (c === ' ' || c === '&') return c === '&' ? '\u2003' : '';
    if ('+=<>'.includes(c)) return `<span class="mo">${esc(c)}</span>`;
    if (c === '-') return '<span class="mo">−</span>';
    if (c === '*') return '<span class="mo">·</span>';
    if (c === "'") return '′';
    return esc(c);
  }
  let o = ''; let guard = 0; while (i < s.length && guard++ < 5000) { if (s[i] === '}') { i++; continue; } o += atom(); }
  return o;
}
// ---- varen izračun funkcij za grafe (brez eval)
function fparse(src) {
  const s = String(src).toLowerCase().replace(/\s+/g, '').replace(/\*\*/g, '^').replace(/·/g, '*').replace(/−/g, '-').replace(/^y=|^f\(x\)=/, '');
  const T = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.,]/.test(c)) { let j = i; while (j < s.length && /[0-9.,]/.test(s[j])) j++; T.push({ n: parseFloat(s.slice(i, j).replace(',', '.')) }); i = j; continue; }
    if (/[a-z]/.test(c)) { const m = /^(asin|acos|atan|sqrt|sin|cos|tan|abs|exp|ln|log|pi|x|e)/.exec(s.slice(i)); if (!m) throw new Error('fn'); T.push({ w: m[1] }); i += m[1].length; continue; }
    if ('+-*/^()'.includes(c)) { T.push({ o: c }); i++; continue; }
    throw new Error('chr');
  }
  let k = 0; const pk = () => T[k], nx = () => T[k++];
  const F = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10 };
  const startsPrimary = t => t && (t.n != null || t.w || t.o === '(');
  function expr() { let a = term(); while (pk() && (pk().o === '+' || pk().o === '-')) { const op = nx().o, b = term(), A = a; a = op === '+' ? x => A(x) + b(x) : x => A(x) - b(x); } return a; }
  function term() { let a = unary(); for (;;) { const t = pk(); if (t && (t.o === '*' || t.o === '/')) { nx(); const b = unary(), A = a; a = t.o === '*' ? x => A(x) * b(x) : x => A(x) / b(x); } else if (startsPrimary(t)) { const b = unary(), A = a; a = x => A(x) * b(x); } else return a; } }
  function unary() { if (pk() && pk().o === '-') { nx(); const a = unary(); return x => -a(x); } if (pk() && pk().o === '+') { nx(); return unary(); } return power(); }
  function power() { const a = primary(); if (pk() && pk().o === '^') { nx(); const b = unary(); return x => Math.pow(a(x), b(x)); } return a; }
  function primary() {
    const t = nx(); if (!t) throw new Error('end');
    if (t.n != null) return () => t.n;
    if (t.o === '(') { const a = expr(); if (!pk() || pk().o !== ')') throw new Error(')'); nx(); return a; }
    if (t.w === 'x') return x => x; if (t.w === 'pi') return () => Math.PI; if (t.w === 'e') return () => Math.E;
    if (F[t.w]) { const f = F[t.w], a = power(); return x => f(a(x)); }
    throw new Error('tok');
  }
  const f = expr(); if (k < T.length) throw new Error('rest'); return f;
}
function plotSVG(spec) {
  const W = 600, H = 380, P = 34, cols = ['#10b981', '#3b82f6', '#f43f5e', '#f59e0b', '#8b5cf6'];
  const fs = (Array.isArray(spec.f) ? spec.f : [spec.f]).filter(Boolean).slice(0, 5).map(src => { try { return { src: String(src), fn: fparse(src) }; } catch { return { src: String(src), bad: 1 }; } });
  let [x0, x1] = Array.isArray(spec.x) && spec.x.length === 2 && spec.x[1] > spec.x[0] ? spec.x.map(Number) : [-10, 10];
  const N = 400, data = fs.map(f => f.bad ? [] : Array.from({ length: N + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / N; let y; try { y = f.fn(x); } catch { y = NaN; } return [x, isFinite(y) ? y : NaN]; }));
  let y0, y1;
  if (Array.isArray(spec.y) && spec.y.length === 2 && spec.y[1] > spec.y[0]) [y0, y1] = spec.y.map(Number);
  else { const ys = data.flat().map(p => p[1]).filter(isFinite).sort((a, b) => a - b); (spec.tocke || []).forEach(p => ys.push(+p[1])); if (!ys.length) { y0 = -10; y1 = 10; } else { const q = a => ys[Math.min(ys.length - 1, Math.max(0, Math.round(a * (ys.length - 1))))]; y0 = Math.min(q(.03), 0); y1 = Math.max(q(.97), 0); const pad = (y1 - y0 || 2) * .12; y0 -= pad; y1 += pad; } }
  const sx = x => P + (x - x0) / (x1 - x0) * (W - 2 * P), sy = y => H - P - (y - y0) / (y1 - y0) * (H - 2 * P);
  const step = r => { const p = Math.pow(10, Math.floor(Math.log10(r / 8))), m = r / 8 / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  const fmt = v => (Math.abs(v) < 1e-9 ? 0 : +v.toFixed(4)).toString().replace('.', ',');
  let g = '', lab = '';
  const xs = step(x1 - x0), ys = step(y1 - y0);
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) { g += `<line x1="${sx(v)}" y1="${P}" x2="${sx(v)}" y2="${H - P}" class="pg"/>`; if (Math.abs(v) > 1e-9) lab += `<text x="${sx(v)}" y="${Math.min(H - P, Math.max(P, sy(0))) + 15}" text-anchor="middle" class="pl">${fmt(v)}</text>`; }
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) { g += `<line x1="${P}" y1="${sy(v)}" x2="${W - P}" y2="${sy(v)}" class="pg"/>`; if (Math.abs(v) > 1e-9) lab += `<text x="${Math.min(W - P, Math.max(P, sx(0))) - 6}" y="${sy(v) + 4}" text-anchor="end" class="pl">${fmt(v)}</text>`; }
  let ax = '';
  if (y0 <= 0 && y1 >= 0) ax += `<line x1="${P}" y1="${sy(0)}" x2="${W - P + 8}" y2="${sy(0)}" class="pa" marker-end="url(#ar)"/><text x="${W - P + 4}" y="${sy(0) - 8}" class="pl pi">x</text>`;
  if (x0 <= 0 && x1 >= 0) ax += `<line x1="${sx(0)}" y1="${H - P}" x2="${sx(0)}" y2="${P - 8}" class="pa" marker-end="url(#ar)"/><text x="${sx(0) + 8}" y="${P - 2}" class="pl pi">y</text>`;
  let curves = '';
  data.forEach((d, fi) => { let path = '', pen = false, prev = null; d.forEach(([x, y]) => { if (!isFinite(y) || y < y0 - (y1 - y0) * 3 || y > y1 + (y1 - y0) * 3 || (prev != null && Math.abs(y - prev) > (y1 - y0) * 1.5)) { pen = false; prev = isFinite(y) ? y : null; return; } path += (pen ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), y))).toFixed(1); pen = true; prev = y; }); curves += `<path d="${path}" fill="none" stroke="${cols[fi]}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`; });
  const pts = (spec.tocke || []).slice(0, 12).map(p => `<circle cx="${sx(+p[0])}" cy="${sy(+p[1])}" r="4.5" fill="var(--card)" stroke="#f43f5e" stroke-width="2.4"/><text x="${sx(+p[0]) + 7}" y="${sy(+p[1]) - 8}" class="pl pt">(${fmt(+p[0])}, ${fmt(+p[1])})</text>`).join('');
  const leg = fs.length ? `<rect x="${P + 2}" y="${P + 2}" width="${Math.min(W - 2 * P - 4, 30 + Math.max(...fs.map(f => f.src.length)) * 7.4)}" height="${fs.length * 20 + 10}" rx="8" fill="var(--card)" opacity=".9"/>` : '';
  const leg2 = fs.map((f, i) => `<g transform="translate(${P + 8},${P + 8 + i * 20})"><rect width="14" height="4" y="5" rx="2" fill="${cols[i]}"/><text x="20" y="11" class="pl pf">${f.bad ? 'ni mogoče narisati: ' : 'y = '}${esc(f.src)}</text></g>`).join('');
  return `<figure class="plot"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graf funkcije ${esc(fs.map(f => f.src).join(', '))}"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="pam"/></marker><clipPath id="pc"><rect x="${P}" y="${P}" width="${W - 2 * P}" height="${H - 2 * P}"/></clipPath></defs>${g}${ax}${lab}<g clip-path="url(#pc)">${curves}</g>${pts}${leg}${leg2}</svg></figure>`;
}
// ---- notni zapis ABC → SVG (violinski ključ) + predvajanje
const ABCS = [];
const KEYS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7, Am: 0, Em: 1, Bm: 2, 'F#m': 3, 'C#m': 4, 'G#m': 5, 'D#m': 6, Dm: -1, Gm: -2, Cm: -3, Fm: -4, Bbm: -5, Ebm: -6 };
function abcParse(src) {
  const head = {}, body = [];
  String(src).split('\n').forEach(l => { const t = l.trim(), m = /^([A-Za-z]):\s*(.*)$/.exec(t); if (m && 'XTMLKQCRW'.includes(m[1]) && !body.length || (m && 'TKLMQ'.includes(m[1]) && t.length < 40 && !/[|]/.test(t))) head[m[1]] = m[2].trim(); else if (t && !t.startsWith('%')) body.push(t); });
  const fr = v => { const m = /^(\d+)\/(\d+)$/.exec(v || ''); return m ? +m[1] / +m[2] : null; };
  const L = fr(head.L) || .125, M = (head.M || '4/4').replace('C|', '2/2').replace(/^C$/, '4/4'), keyN = ((head.K || 'C').match(/^[A-G][#b]?m?/) || ['C'])[0];
  const ks = KEYS[keyN] ?? KEYS[keyN.replace(/m$/, '')] ?? 0;
  const sharpO = [3, 0, 4, 1, 5, 2, 6], flatO = [6, 2, 5, 1, 4, 0, 3], keyAcc = {};
  (ks > 0 ? sharpO.slice(0, ks) : flatO.slice(0, -ks)).forEach(ix => keyAcc[ix] = ks > 0 ? 1 : -1);
  const q = /(\d+)\/(\d+)\s*=\s*(\d+)/.exec(head.Q || '') || /^(\d+)$/.exec(head.Q || ''); const bpm = q ? +(q[3] || q[1]) : 96;
  const ev = []; const txt = body.join(' ');
  let i = 0, barAcc = {}, guard = 0;
  const len = (num, sl, den) => { let v = num ? +num : 1; if (sl) v /= den ? +den : Math.pow(2, sl.length); return v * L; };
  while (i < txt.length && guard++ < 4000) {
    const r = txt.slice(i);
    let m;
    if ((m = /^"[^"]*"/.exec(r))) { i += m[0].length; continue; }
    if ((m = /^(\|\]|\|\||\[\||:\||\|:|::|\|)/.exec(r))) { ev.push({ bar: m[1] === '|]' || m[1] === '||' ? 2 : 1 }); barAcc = {}; i += m[0].length; continue; }
    if ((m = /^\[([^\]]+)\](\d*)(\/*)(\d*)/.exec(r))) { const ns = []; let j, re = /(\^{1,2}|_{1,2}|=)?([A-Ga-g])([',]*)/g; while ((j = re.exec(m[1]))) ns.push(j); if (ns.length) { const d = len(m[2], m[3], m[4]); ev.push({ chord: ns.map(n => noteOf(n[1], n[2], n[3])), dur: d }); } i += m[0].length; continue; }
    if ((m = /^(\^{1,2}|_{1,2}|=)?([A-Ga-g])([',]*)(\d*)(\/*)(\d*)/.exec(r))) { ev.push({ chord: [noteOf(m[1], m[2], m[3])], dur: len(m[4], m[5], m[6]) }); i += m[0].length; continue; }
    if ((m = /^[zx](\d*)(\/*)(\d*)/.exec(r))) { ev.push({ rest: true, dur: len(m[1], m[2], m[3]) }); i += m[0].length; continue; }
    i++;
  }
  function noteOf(acc, letter, oct) {
    const ix = 'CDEFGAB'.indexOf(letter.toUpperCase()); let o = letter === letter.toUpperCase() ? 4 : 5; for (const c of oct || '') o += c === "'" ? 1 : -1;
    const step = o * 7 + ix; let a = null;
    if (acc) { a = acc === '=' ? 0 : acc[0] === '^' ? acc.length : -acc.length; barAcc[step] = a; }
    const eff = barAcc[step] ?? keyAcc[ix] ?? 0;
    return { step, acc: a, midi: 12 * (o + 1) + [0, 2, 4, 5, 7, 9, 11][ix] + eff };
  }
  return { title: head.T || '', meter: M, ks, bpm, ev };
}
function abcSVG(A) {
  const W = 440, sp = 10, rowH = 110, top0 = A.title ? 50 : 30;
  const yOf = (row, step) => top0 + row * rowH + 40 - (step - 30) * sp / 2;   // spodnja črta = E4 (step 30)
  let out = '', x, row = 0;
  const clef = (row) => { const y0 = top0 + row * rowH, c = 22; return `<path d="M${c + 2} ${y0 + 58}C${c - 6} ${y0 + 60} ${c - 8} ${y0 + 50} ${c - 2} ${y0 + 48}M${c + 1} ${y0 + 56}L${c + 3} ${y0 - 14}C${c + 12} ${y0 - 4} ${c + 10} ${y0 + 8} ${c - 4} ${y0 + 20}C${c - 14} ${y0 + 28} ${c - 10} ${y0 + 42} ${c + 2} ${y0 + 42}C${c + 12} ${y0 + 42} ${c + 12} ${y0 + 28} ${c + 2} ${y0 + 28}C${c - 4} ${y0 + 28} ${c - 5} ${y0 + 35} ${c} ${y0 + 36}" class="nk" fill="none" stroke-width="2.3" stroke-linecap="round"/>`; };
  const sharpS = [38, 35, 39, 36, 33, 37, 34], flatS = [34, 37, 33, 36, 32, 35, 31];
  const keysig = row => { let o = '', n = Math.abs(A.ks); for (let k = 0; k < n; k++) o += `<text x="${44 + k * 9}" y="${yOf(row, A.ks > 0 ? sharpS[k] : flatS[k]) + 5}" class="na">${A.ks > 0 ? '♯' : '♭'}</text>`; return o; };
  const ends = []; const lines = (r, x2) => { let o = ''; for (let l = 0; l < 5; l++) o += `<line x1="8" x2="${x2}" y1="${top0 + r * rowH + l * sp}" y2="${top0 + r * rowH + l * sp}" class="ns"/>`; return o; };
  const startRow = (r, withTime) => { let o = ''; o += clef(r) + keysig(r); let xx = 50 + Math.abs(A.ks) * 9; if (withTime) { const [a, b] = A.meter.split('/'); o += `<text x="${xx + 4}" y="${yOf(r, 36) + 6}" class="nt">${esc(a || '')}</text><text x="${xx + 4}" y="${yOf(r, 32) + 6}" class="nt">${esc(b || '')}</text>`; xx += 24; } return [o, xx + 8]; };
  [out, x] = startRow(0, true);
  const kind = d => d >= .99 ? 'w' : d >= .74 ? 'hd' : d >= .49 ? 'h' : d >= .37 ? 'qd' : d >= .24 ? 'q' : d >= .18 ? 'ed' : d >= .12 ? 'e' : 's';
  for (const e of A.ev) {
    if (e.bar) { if (x > 70) { out += `<line x1="${x}" x2="${x}" y1="${top0 + row * rowH}" y2="${top0 + row * rowH + 40}" class="nb" stroke-width="${e.bar === 2 ? 3 : 1.2}"/>`; x += 12; } if (x > W - 70) { row++; let o; [o, x] = startRow(row, false); out += o; } continue; }
    const k = kind(e.dur), w = Math.max(24, 64 * Math.pow(e.dur, .62));
    if (x + w > W - 14) { row++; let o; [o, x] = startRow(row, false); out += o; }
    const cx = x + 10;
    if (e.rest) {
      const ym = yOf(row, 34);
      out += k === 'w' ? `<rect x="${cx - 6}" y="${yOf(row, 36)}" width="12" height="5" class="nf"/>` : k[0] === 'h' ? `<rect x="${cx - 6}" y="${ym - 5}" width="12" height="5" class="nf"/>` : k[0] === 'q' ? `<path d="M${cx - 3} ${ym - 15}l6 7-5 6 6 8c-5-3-9 0-6 4" class="nk" fill="none" stroke-width="2.2"/>` : `<circle cx="${cx - 2}" cy="${ym - 4}" r="2.6" class="nf"/><path d="M${cx - 2} ${ym - 2}c3 1 5 0 7-3l-5 14" class="nk" fill="none" stroke-width="1.6"/>`;
    } else {
      const steps = e.chord.map(n => n.step), up = steps.reduce((a, b) => a + b, 0) / steps.length < 34;
      e.chord.forEach(n => {
        const y = yOf(row, n.step), hollow = k === 'w' || k[0] === 'h';
        for (let st = 28; st >= n.step; st -= 2) if (st % 2 === 0) out += `<line x1="${cx - 9}" x2="${cx + 9}" y1="${yOf(row, st)}" y2="${yOf(row, st)}" class="ns"/>`;
        for (let st = 40; st <= n.step; st += 2) out += `<line x1="${cx - 9}" x2="${cx + 9}" y1="${yOf(row, st)}" y2="${yOf(row, st)}" class="ns"/>`;
        out += `<ellipse cx="${cx}" cy="${y}" rx="5.8" ry="4.3" transform="rotate(-20 ${cx} ${y})" class="${hollow ? 'nh' : 'nf'}" ${hollow ? 'stroke-width="1.7"' : ''}/>`;
        if (n.acc != null) out += `<text x="${cx - 17}" y="${y + 5}" class="na">${n.acc > 0 ? '♯' : n.acc < 0 ? '♭' : '♮'}</text>`;
        if (k.endsWith('d')) out += `<circle cx="${cx + 9}" cy="${y - (n.step % 2 === 0 ? 3 : 0)}" r="1.8" class="nf"/>`;
      });
      if (k !== 'w') {
        const yTop = yOf(row, Math.max(...steps)), yBot = yOf(row, Math.min(...steps)), sx = up ? cx + 5.2 : cx - 5.2, y1 = up ? yBot : yTop, y2 = up ? yTop - 32 : yBot + 32;
        out += `<line x1="${sx}" x2="${sx}" y1="${y1}" y2="${y2}" class="nk" stroke-width="1.5"/>`;
        const flags = k[0] === 'e' ? 1 : k === 's' ? 2 : 0;
        for (let f = 0; f < flags; f++) { const fy = y2 + (up ? f * 8 : -f * 8); out += up ? `<path d="M${sx} ${fy}c2 6 9 8 8 17c0-6-4-9-8-10" class="nf"/>` : `<path d="M${sx} ${fy}c2-6 9-8 8-17c0 6-4 9-8 10" class="nf"/>`; }
      }
    }
    x += w;
  }
  for (let r = 0; r <= row; r++) out = lines(r, r < row ? W - 8 : Math.min(W - 8, Math.max(x, 120))) + out;
  const H = top0 + (row + 1) * rowH - 20;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Notni zapis${A.title ? ': ' + esc(A.title) : ''}">${A.title ? `<text x="${W / 2}" y="24" text-anchor="middle" class="ntt">${esc(A.title)}</text>` : ''}${out}</svg>`;
}
function abcBlock(src) {
  let A; try { A = abcParse(src); } catch { A = null; }
  if (!A || !A.ev.some(e => e.chord)) return `<pre><code>${esc(src)}</code></pre>`;
  ABCS.push(A); if (ABCS.length > 60) ABCS.splice(0, ABCS.length - 60);
  return `<figure class="score">${abcSVG(A)}<figcaption><button data-a="abcPlay" data-i="${ABCS.length - 1}">${ic('play', 'ic-s')} Predvajaj</button><span>${esc(A.meter)} · ${A.bpm} udarcev/min</span><button data-a="abcCopy" data-i="${ABCS.length - 1}" data-src="${esc(src)}">${ic('copy', 'ic-s')} ABC</button></figcaption></figure>`;
}
let PLAY = null;
function abcPlay(i, btn) {
  if (PLAY) { try { PLAY.ctx.close(); } catch { } clearTimeout(PLAY.tm); const was = PLAY.i; PLAY = null; document.querySelectorAll('[data-a=abcPlay]').forEach(b => b.innerHTML = `${ic('play', 'ic-s')} Predvajaj`); if (was === i) return; }
  const A = ABCS[i]; if (!A) return;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return toast('Predvajanje ni podprto.', true);
  const ctx = new AC(), out = ctx.createGain(); out.gain.value = .22; out.connect(ctx.destination);
  const beat = 60 / A.bpm; let t = ctx.currentTime + .08;
  for (const e of A.ev) {
    if (e.bar) continue; const d = e.dur * 4 * beat;
    if (!e.rest) e.chord.forEach(n => { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (n.midi - 69) / 12); f.type = 'lowpass'; f.frequency.value = 2400; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1 / e.chord.length, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + Math.max(.12, d * .95)); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + d + .05); });
    t += d;
  }
  PLAY = { ctx, i, tm: setTimeout(() => { if (PLAY?.ctx === ctx) abcPlay(i); }, (t - ctx.currentTime) * 1000 + 200) };
  if (btn) btn.innerHTML = `${ic('stop', 'ic-s')} Ustavi`;
}
// ---- obogaten izpis: bloki ```graf / ```abc, $$…$$ in $…$
function richText(t) {
  const store = []; const tok = h => { store.push(h); return `\u0000${store.length - 1}\u0000`; };
  let s = String(t);
  s = s.replace(/```\s*(graf|graph|abc)\s*\n([\s\S]*?)```/gi, (m, k, body) => { if (k.toLowerCase() === 'abc') return '\n' + tok(abcBlock(body.trim())) + '\n'; let spec; try { spec = JSON.parse(body.trim()); } catch { return '\n' + tok(`<pre><code>${esc(body)}</code></pre>`) + '\n'; } return '\n' + tok(plotSVG(spec)) + '\n'; });
  s = s.replace(/(^|\n)(X:\s*\d+\s*\n(?:[A-Za-z]:.*\n)*K:.*\n[\s\S]*?)(?=\n\n|$)/g, (m, a, body) => a + tok(abcBlock(body.trim())));
  s = s.replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (m, a, b) => '\n' + tok(`<div class="math md2">${texHtml((a || b).trim())}</div>`) + '\n');
  s = s.replace(/\$([^$\n]{1,200}?)\$|\\\((.+?)\\\)/g, (m, a, b) => tok(`<span class="math">${texHtml(a || b)}</span>`));
  let h = mdLite(s);
  h = h.replace(/<p>\s*\u0000(\d+)\u0000\s*<\/p>/g, (m, n) => store[+n]).replace(/\u0000(\d+)\u0000/g, (m, n) => store[+n]);
  return h;
}

const srcHtml = w => w && w.length ? `<div class="srcs">${w.map((x, i) => `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span>${i + 1}</span>${esc(x.title)} · Wikipedija</a>`).join('')}<small>Besedila Wikipedije so na voljo pod licenco CC BY-SA.</small></div>` : '';
const aiActs = idx => `<div class="aacts"><button data-a="copyMsg" data-i="${idx}" aria-label="Kopiraj">${ic('copy', 'ic-s')}</button><span>Ustvarila umetna inteligenca</span></div>`;
function aiMsg(m, idx) {
  if (m.role === 'user') return `<div class="umsg">${esc(m.content)}</div>`;
  let o; try { o = JSON.parse(m.content); } catch { o = { mode: 'chat', text: m.content }; }
  const tw = S.ai.tw === idx ? ' data-tw="1"' : '';
  if (o.mode === 'image' && o.img) return imageMsg(o, idx);
  if (o.mode === 'video' && o.scenes?.length) return videoMsg(o, idx);
  if (o.mode === 'santa') return `<div class="amsg santam" data-i="${idx}"><div class="amark sm">${santaSvg()}</div><div class="abody md"${tw}>${richText(o.text)}</div><div class="row" style="gap:6px;margin:6px 0 0 44px">${voiceOk() ? `<button class="btn btn-s btn-sm" data-a="santaSay" data-i="${idx}">${ic('vol', 'ic-s')} Poslušaj</button>` : ''}</div></div>`;
  if (o.mode === 'cards') { const a = parseJSON(o.text); if (a?.length) return `<div class="amsg"><div class="amark">${ic('spark')}</div><div class="abody">${cardsHtml(a, idx)}</div>${aiActs(idx)}</div>`; }
  if (o.mode === 'test') { const a = parseJSON(o.text); if (a?.length) return `<div class="amsg"><div class="amark">${ic('spark')}</div><div class="abody">${testHtml(a, idx)}</div>${aiActs(idx)}</div>`; }
  return `<div class="amsg"><div class="amark">${ic('spark')}</div><div class="abody md"${tw}>${richText(o.text)}</div>${srcHtml(o.web)}${aiActs(idx)}</div>`;
}
// postopen izpis zadnjega odgovora (kot pri pisanju)
function typewriter() {
  const el = document.querySelector('[data-tw]'); if (!el) return; el.removeAttribute('data-tw'); S.ai.tw = null;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('svg,figure,.math') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), nodes = []; let n; while ((n = w.nextNode())) { nodes.push([n, n.textContent]); n.textContent = ''; }
  let i = 0, j = 0; const step = Math.max(2, Math.round(nodes.reduce((a, x) => a + x[1].length, 0) / 220));
  const t = setInterval(() => {
    let k = step; while (k > 0 && i < nodes.length) { const [nd, full] = nodes[i], take = Math.min(k, full.length - j); nd.textContent = full.slice(0, j + take); j += take; k -= take; if (j >= full.length) { i++; j = 0; } }
    if (i >= nodes.length || !document.body.contains(el)) { clearInterval(t); nodes.forEach(([nd, f]) => nd.textContent = f); }
  }, 16);
}
const FCS = {};
function cardsHtml(a, idx) { const st = FCS[idx] || (FCS[idx] = { i: 0, ok: 0 }), c = a[st.i % a.length]; return `<div class="deck"><div class="fc" data-a="flip"><div class="f"><small>Kartica ${st.i % a.length + 1}/${a.length}</small><div class="q">${esc(c.q)}</div><span class="xs" style="position:absolute;bottom:14px;right:16px;opacity:.6">tapni za odgovor ↻</span></div><div class="bk"><small style="color:var(--g700)">Odgovor</small><div class="q" style="font-size:16px">${esc(c.a)}</div></div></div></div><div class="row"><button class="btn btn-s grow" data-a="fcNext" data-i="${idx}" data-k="0">Še ne znam</button><button class="btn btn-p grow" data-a="fcNext" data-i="${idx}" data-k="1">Znam ✓</button></div>${st.i ? `<p class="mut xs" style="margin-top:6px">Znaš ${st.ok} od ${st.i}</p>` : ''}`; }
const QZ = {};
function testHtml(a, idx) { const st = QZ[idx] || (QZ[idx] = {}); const n = Object.keys(st).length, ok = Object.entries(st).filter(([q, v]) => a[q] && v === a[q].c).length; return a.map((q, qi) => `<div class="qz"><b>${qi + 1}. ${esc(q.q)}</b>${(q.o || []).map((o, oi) => `<button data-a="qzPick" data-i="${idx}" data-q="${qi}" data-o="${oi}" class="${st[qi] != null ? (oi === q.c ? 'ok' : st[qi] === oi ? 'no' : '') : ''}" ${st[qi] != null ? 'disabled' : ''}>${'ABCD'[oi]}) ${esc(o)}</button>`).join('')}${st[qi] != null && q.e ? `<div class="ex">${esc(q.e)}</div>` : ''}</div>`).join('') + (n === a.length ? `<div class="notice g"><b>Rezultat: ${ok}/${a.length} (${Math.round(ok / a.length * 100)} %)</b></div>` : ''); }
async function aiAsk(mode, message, opt = {}) {
  const A = S.ai; if (A.busy) return null;
  const web = mode === 'chat' && !!A.web, image = mode === 'music' || mode === 'chat' || mode === 'santa' ? A.img || null : null;
  if (mode === 'santa') { santaStop(); if (A.voice !== false) santaUnlock(); }
  if (mode === 'ultra') {
    const route = ultraRoute(message || '', A.tool);
    if (route !== 'chat') {
      if (!message) return toast('Opiši, kaj naj ustvarim.', true);
      A.msgs.push({ role: 'user', content: message }); A.busy = true; A.busyKind = route; A.tool = 'auto'; render();
      try { const r = await api(route === 'video' ? '/ai/video' : '/ai/image', { message, chatId: A.chat }); A.chat = r.chatId; A.msgs.push({ role: 'assistant', content: r.reply }); }
      catch (e) { A.msgs.pop(); toast(e.message, true); }
      A.busy = false; A.busyKind = null; render(); return;
    }
  }
  A.busy = true; A.msgs.push({ role: 'user', content: (image ? '📷 ' : '') + (message && (mode === 'chat' || mode === 'music' || mode === 'santa') ? message : mode === 'music' ? '[fotografija notnega zapisa]' : mode === 'chat' || mode === 'santa' ? '[fotografija]' : ({ summary: 'Pripravi povzetek', cards: 'Pripravi kartice', test: 'Pripravi test' }[mode] + (message ? ': ' + message : ''))) + (web ? ' 🌐' : '') }); if (!opt.quiet) render();
  let reply = null;
  try {
    const r = await api('/ai/ask', { nid: mode === 'santa' || mode === 'ultra' ? 'general' : A.nid, mode, message, chatId: A.chat, web, image: image || undefined }); A.img = null;
    A.chat = r.chatId; A.msgs.push({ role: 'ai', content: JSON.stringify({ mode: r.mode, text: r.reply, web: r.web }) }); A.tw = A.msgs.length - 1; D.aiUsed = (D.aiUsed || 0) + 1 + (web ? 0 : 0);
    reply = r.reply;
    if (mode !== 'music' && !r.general && !r.sources.photos && !r.sources.texts) toast('V zvezku ni prebranih zapiskov – odgovor je splošen.', true);
    if (web && !r.web.length) toast('Na Wikipediji ni bilo zadetkov – odgovor je brez spletnih virov.');
    const ch = await api('/ai/chats'); D.chats = ch.chats;
  } catch (e) { A.msgs.pop(); if (e.message !== '__gate') toast(e.message, true); }
  A.busy = false; if (!opt.quiet) render();
  if (reply && mode === 'santa' && A.voice !== false) setTimeout(() => santaSay(A.msgs.length - 1), 150);
  return reply;
}

async function aiOcr() {
  const n = nbAny(S.ai.nid), list = allPh().filter(p => p.nid === n.id && !p.hasOcr);
  modal(`${sheetHead('Branje zapiskov', 'AI bere fotografije in shrani prepis. Vsaka fotografija se prebere samo enkrat.', `<span class="ailogo">${ic('spark')}</span>`)}<div class="prog"><i id="ocr_p" style="width:0"></i></div><p class="sm" id="ocr_t">0 / ${list.length}</p>`);
  let i = 0;
  for (const p of list) {
    if ($('modal').classList.contains('hide')) break;
    try { await api('/ai/ocr', { id: p.id }); p.hasOcr = 1; D.aiUsed = (D.aiUsed || 0) + 1; } catch (e) { toast(e.message, true); break; }
    i++; const b = $('ocr_p'), t = $('ocr_t'); if (b) b.style.width = (i / list.length * 100) + '%'; if (t) t.textContent = `${i} / ${list.length}`;
  }
  closeModal(); render(); if (i) toast(`Prebrano: ${nphoto(i)}.`);
}



// ============================================================ ZAMRZNJEN RAČUN (2.2)
function renderFrozen() {
  stopPolling?.();
  const until = U.restoreUntil, left = Math.max(0, until - Date.now()), hh = Math.floor(left / 3600000), dd = new Date(until);
  const dl = `${dd.toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long' })} ob ${dd.toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' })}`;
  $('app').innerHTML = `<div class="auth"><div class="authbox">
    <div class="maintic" style="background:linear-gradient(150deg,#60a5fa,#2563eb);animation:none">${ic('lock')}</div>
    <div class="h1" style="font-size:25px;margin-top:16px;text-align:center">Račun je zamrznjen</div>
    <p class="mut sm" style="margin-top:8px;text-align:center">Aplikacije nekaj šolskih dni nisi uporabljal, zato je račun zamrznjen. <b>Tvoji podatki so shranjeni.</b></p>
    ${U.restoreAt ? `<div class="notice g sm" style="margin-top:16px">${ic('check')}<div><b>Prošnja je oddana</b> (${fmtT(U.restoreAt)}).<br>Administrator jo bo pregledal. Ko bo račun obnovljen, boš dobil e-pošto.</div></div>
      <button class="btn btn-s btn-w" style="margin-top:14px" data-a="frozenCheck">${ic('rot', 'ic-s')} Preveri stanje</button>`
    : `<div class="notice o sm" style="margin-top:16px">${ic('timer')}<div>Prošnjo za obnovitev oddaj do <b>${dl}</b> (še ${hh} ur). Če je ne oddaš v <b>6 urah</b> in na mesto čakajo drugi, se uvrstiš v čakalno vrsto. Brez prošnje se račun izbriše.</div></div>
      <div class="field" style="margin-top:14px"><label class="lbl" for="rs_r">Zakaj aplikacije nisi uporabljal?</label><textarea id="rs_r" class="inp" maxlength="1000" placeholder="npr. Bil sem bolan / imel sem počitnice in nisem izklopil urnika …"></textarea></div>
      <button class="btn btn-p btn-w" data-a="restoreReq">Pošlji prošnjo za obnovitev</button>`}
    <div class="row" style="justify-content:center;gap:8px;margin-top:16px"><button class="btn btn-s btn-sm" data-a="exportData">${ic('dl', 'ic-s')} Prenesi moje podatke</button><button class="btn btn-s btn-sm" data-a="logout">Odjava</button></div></div>
    <div class="authfoot"><a href="${SITE}pogoji.html">Pogoji uporabe</a> · <a href="${SITE}zasebnost.html">Zasebnost</a></div></div>`;
}

// ============================================================ VZDRŽEVANJE IN DEMO (2.1.1)
const ADM_KEY = 'dn2_adm';
function untilTxt(v) {
  const d = new Date(v); if (isNaN(d)) return '';
  const t = d.toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' }), ds = v.slice(0, 10);
  return ds === today() ? 'danes ob ' + t : ds === addD(today(), 1) ? 'jutri ob ' + t : d.toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long' }) + ' ob ' + t;
}
let MPOLL = null;
function renderMaint() {
  stopPolling(); closeModal?.();
  $('app').innerHTML = `<div class="auth"><div class="authbox" style="text-align:center"><div class="authlogo"><img src="${LOGO()}" alt="DigitNotes"></div>
    <div class="maintic">${ic('tool')}</div>
    <div class="h1" style="font-size:26px;margin-top:16px">Aplikacija je v vzdrževanju</div>
    <p class="mut" style="margin-top:8px">Trenutno izboljšujemo DigitNotes. Tvoji podatki so varni – ko bo vzdrževanje končano, se aplikacija sama znova odpre.</p>
    ${CFG.maintNote ? `<div class="notice b sm" style="margin-top:16px;text-align:left">${ic('info')}<div>${esc(CFG.maintNote)}</div></div>` : ''}
    ${CFG.maintUntil ? `<div class="pill o" style="margin-top:16px;padding:7px 14px;font-size:13px">${ic('timer', 'ic-s')} Predviden konec: ${untilTxt(CFG.maintUntil)}</div>` : ''}
    <button class="btn btn-s btn-w" style="margin-top:22px" data-a="maintCheck">${ic('rot', 'ic-s')} Preveri znova</button>
    <p class="hint" style="text-align:center;margin-top:10px">Samodejno preverjam vsako minuto.</p></div>
    <div class="authfoot"><a href="${SITE}index.html">Domov</a> · <a href="${SITE}zasebnost.html">Zasebnost</a></div></div>`;
  clearInterval(MPOLL); MPOLL = setInterval(maintCheck, 60000);
}
async function maintCheck(manual) {
  try { CFG = await fetch(API + '/config').then(r => r.json()); } catch { if (manual) toast('Ni povezave s strežnikom.', true); return; }
  if (!CFG.maintenance) { clearInterval(MPOLL); MPOLL = null; boot(); if (manual) toast('Aplikacija spet deluje.'); }
  else if (manual) { renderMaint(); toast('Vzdrževanje še poteka.'); }
}
async function demoOpen() {
  try {
    const r = await api('/admin/demo', {});
    localStorage.setItem(ADM_KEY, TOK); TOK = r.token; localStorage.setItem(TOKEN_KEY, TOK);
    U = null; D = {}; S.view = 'home'; S.ai = { nid: null, mode: 'chat', chat: null, msgs: [], busy: false };
    const m = await api('/me'); U = m.user; await afterLogin(); toast('DEMO račun – tako aplikacijo vidijo uporabniki.');
  } catch (e) { if (e.message !== '__gate') toast(e.message, true); }
}
async function demoExit() { try { await api('/auth/logout', {}); } catch { } demoRestore(); }
async function demoRestore() {
  const a = localStorage.getItem(ADM_KEY); localStorage.removeItem(ADM_KEY);
  stopPolling(); PHC.forEach(u => URL.revokeObjectURL(u)); PHC.clear(); D = {}; U = null;
  TOK = a || ''; if (TOK) localStorage.setItem(TOKEN_KEY, TOK); else localStorage.removeItem(TOKEN_KEY);
  S.view = 'asys'; boot().then(() => { if (U?.role === 'admin') { S.view = 'asys'; render(); } });
}
function localDT(d) { const z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; }
async function maintSet(on) {
  try { A.maint = await api('/admin/maint/set', { on, note: $('mt_note')?.value || '', until: $('mt_until')?.value || '' }); CFG.maintenance = !!A.maint.on; render(); toast(on ? 'Vzdrževanje je vklopljeno.' : 'Aplikacija je spet omogočena za vse.'); } catch (e) { toast(e.message, true); }
}

function aiGrow() { const t = $('ai_q'); if (!t) return; t.style.height = 'auto'; t.style.height = Math.min(180, t.scrollHeight) + 'px'; }
document.addEventListener('input', e => { if (e.target.id === 'ai_q') aiGrow(); });
document.addEventListener('keydown', e => { if (e.target.id === 'ai_q' && e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(hover: hover)').matches) { e.preventDefault(); const f = e.target.form; if (f.querySelector('[type=submit]')) f.requestSubmit(); else ACT.aiRun(); } });
async function hoursApply(n) { try { U = (await api('/me/settings', { hours: n })).user; await loadData(); render(); toast(n > 9 ? `Dan ima zdaj ${n} ur.` : 'Shranjeno.'); } catch (e) { toast(e.message, true); } }
// ============================================================ ISKANJE
let SQ = { q: '', res: null, busy: false, tm: null };
function hl(t, q) { const e = esc(t); if (!q) return e; const i = e.toLowerCase().indexOf(esc(q).toLowerCase()); return i < 0 ? e : e.slice(0, i) + '<mark>' + e.slice(i, i + esc(q).length) + '</mark>' + e.slice(i + esc(q).length); }
function vSearch() {
  const q = SQ.q.trim(), ql = q.toLowerCase(), r = SQ.res && SQ.res.q === q ? SQ.res : null;
  const nbs = q.length >= 2 ? (D.nb || []).filter(n => n.name.toLowerCase().includes(ql) || n.teachers.some(t => t.toLowerCase().includes(ql))) : [];
  let body = '';
  if (q.length < 2) body = `<div class="card empty sm">Išči po zvezkih, snovi pri urah, opombah, rokih in <b>prebranih fotografijah</b> zapiskov.<br><span class="xs">Fotografije postanejo iskalne, ko jih v »Uči se« prebere AI.</span></div>`;
  else {
    const sec = (title, list) => list ? `<h2 class="h2">${title}</h2><div class="card list">${list}</div>` : '';
    body += sec('Zvezki', nbs.map(n => `<button class="it" style="width:100%;text-align:left" data-a="openNb" data-id="${n.id}">${sIc(n, 'sm')}<div class="grow"><b>${hl(n.name, q)}</b><div class="mut xs">${hl(n.teachers.join(', '), q)}</div></div></button>`).join(''));
    if (r) {
      body += sec('Ure in zapiski', r.ls.map(x => { const n = nbOf(x.nid), [d, h] = x.k.split('_'); return `<button class="it" style="width:100%;text-align:left" data-a="openLesson" data-d="${d}" data-h="${h}">${sIc(n, 'sm')}<div class="grow"><b class="sm">${esc(n?.name || '')} · ${fmtS(d)}, ${h}. ura</b><div class="mut xs">${hl(x.snip, q)}</div></div></button>`; }).join(''));
      body += sec('Fotografije zapiskov', r.ph.map(x => { const n = nbOf(x.nid); return `<button class="it" style="width:100%;text-align:left" data-a="openFound" data-id="${x.id}" data-nid="${x.nid}"><div class="ph" style="width:46px;flex-shrink:0;border-radius:10px"><img data-pid="${x.id}" alt=""></div><div class="grow"><b class="sm">${esc(n?.name || '')}${x.date ? ' · ' + fmtS(x.date) : ''}</b><div class="mut xs">${hl(x.snip, q)}</div></div></button>`; }).join(''));
      body += sec('Roki', r.items.map(itemRow).join(''));
      if (!nbs.length && !r.ls.length && !r.ph.length && !r.items.length) body += `<div class="card empty">Ni zadetkov za »${esc(q)}«.</div>`;
    } else body += `<div class="card empty sm">${SQ.busy ? 'Iščem …' : ''}</div>`;
  }
  return `<div class="h1" style="margin:6px 2px 4px">Iskanje</div><div class="sbox">${ic('search')}<input id="sq" class="inp" type="search" placeholder="npr. Pitagorov izrek, test, Novak …" value="${esc(SQ.q)}" data-c="sq" autocomplete="off" enterkeyhint="search" autofocus></div>${body}`;
}
function searchRun() {
  clearTimeout(SQ.tm); const q = SQ.q.trim();
  if (q.length < 2) { SQ.res = null; render(); return; }
  SQ.busy = true; render();
  SQ.tm = setTimeout(async () => { try { const r = await api('/search?q=' + encodeURIComponent(q)); if (SQ.q.trim() === q) { SQ.res = r; } } catch (e) { if (e.message !== '__gate') toast(e.message, true); } SQ.busy = false; if (S.view === 'search') render(); }, 350);
}

// ============================================================ FOKUS ČASOVNIK
const FKEY = 'dn2_focus';
let FT = (() => { try { return JSON.parse(localStorage.getItem(FKEY)) || {}; } catch { return {}; } })();
FT.work = FT.work || 25; FT.brk = FT.brk || 5;
const fSave = () => { try { localStorage.setItem(FKEY, JSON.stringify(FT)); } catch { } };
const focusLeft = () => !FT.phase ? FT.work * 60 : FT.paused != null ? FT.paused : Math.max(0, Math.round((FT.end - Date.now()) / 1000));
const fmtClock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
function focusStart() { FT.phase = 'work'; FT.end = Date.now() + FT.work * 60000; FT.paused = null; fSave(); render(); }
function focusPause() { if (FT.paused != null) { FT.end = Date.now() + FT.paused * 1000; FT.paused = null; } else FT.paused = focusLeft(); fSave(); render(); }
function focusReset() { FT.phase = null; FT.paused = null; FT.end = null; fSave(); render(); document.title = 'DigitNotes'; }
async function focusDone() {
  const was = FT.phase;
  if (was === 'work') {
    try { await api('/focus/save', { nid: FT.nid || null, min: FT.work }); (D.focus = D.focus || []).unshift({ nid: FT.nid || null, min: FT.work, t: Date.now() }); } catch (e) { if (e.message !== '__gate') toast(e.message, true); }
    FT.phase = 'brk'; FT.end = Date.now() + FT.brk * 60000; notifyLocal('Odlično!', `${FT.work} minut učenja je za tabo. Zdaj ${FT.brk} minut odmora.`);
  } else { FT.phase = null; FT.end = null; notifyLocal('Odmor je končan', 'Pripravljen na naslednji krog?'); }
  FT.paused = null; fSave(); try { navigator.vibrate?.([200, 100, 200]); } catch { }
  if (S.view === 'focus' || S.view === 'home' || S.view === 'ai') render();
}
async function notifyLocal(title, body) { toast(title + ' ' + body); try { if (Notification.permission === 'granted') { const r = await navigator.serviceWorker?.getRegistration(); r ? r.showNotification(title, { body, icon: '../icon-192.png', tag: 'focus' }) : new Notification(title, { body }); } } catch { } }
function focusTick() {
  if (!FT.phase) return;
  const left = focusLeft();
  if (FT.paused == null && left <= 0) { focusDone(); return; }
  if (S.view === 'focus') { const t = $('f_t'), c = $('f_c'); const tot = (FT.phase === 'work' ? FT.work : FT.brk) * 60; if (t) t.textContent = fmtClock(left); if (c) c.style.strokeDashoffset = 722.6 * (left / tot); }
  document.title = (FT.phase === 'work' ? '⏱️ ' : '☕ ') + fmtClock(left) + ' · DigitNotes';
}
setInterval(focusTick, 1000);
function vFocus() {
  const left = focusLeft(), tot = (FT.phase === 'brk' ? FT.brk : FT.work) * 60, run = FT.phase && FT.paused == null;
  const f = D.focus || [], dayStart = pd(today()).getTime(), wk = pd(addD(today(), -wdOf(today()))).getTime();
  const sumT = f.filter(x => x.t >= dayStart).reduce((a, x) => a + x.min, 0), sumW = f.filter(x => x.t >= wk).reduce((a, x) => a + x.min, 0);
  const days = [...Array(7)].map((_, i) => { const d = addD(today(), i - 6), a = pd(d).getTime(), b = a + 864e5; return { d, m: f.filter(x => x.t >= a && x.t < b).reduce((s, x) => s + x.min, 0) }; });
  const mx = Math.max(30, ...days.map(x => x.m));
  const per = {}; f.filter(x => x.t >= Date.now() - 30 * 864e5).forEach(x => per[x.nid || ''] = (per[x.nid || ''] || 0) + x.min);
  const perL = Object.entries(per).sort((a, b) => b[1] - a[1]);
  const hm = m => m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? (m % 60) + ' min' : ''}` : `${m} min`;
  return `<div class="row" style="margin:6px 2px 4px"><div class="h1 grow">Fokus</div><button class="btn btn-s btn-sm" data-a="go" data-v="ai">${ic('spark', 'ic-s')} Uči se</button></div>
  <p class="mut sm" style="margin:0 2px 8px">Uči se v kratkih, zbranih krogih (metoda Pomodoro). Telefon odloži in se posveti snovi.</p>
  <div class="card pad focus">
    <div class="fring ${FT.phase === 'brk' ? 'brk' : ''}"><svg width="250" height="250"><circle class="tr" cx="125" cy="125" r="115" stroke-width="14" fill="none"/><circle id="f_c" class="fg" cx="125" cy="125" r="115" stroke="url(#fg)" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="722.6" stroke-dashoffset="${722.6 * (left / tot)}"/><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#0d9488"/></linearGradient></defs></svg>
      <div class="tm"><b id="f_t">${fmtClock(left)}</b><span>${!FT.phase ? 'pripravljen' : FT.phase === 'work' ? (FT.paused != null ? 'premor' : 'učenje') : 'odmor'}</span></div></div>
    <div class="row" style="margin-top:18px;gap:10px">${!FT.phase ? `<button class="btn btn-p" data-a="fStart" style="min-width:160px">${ic('play', 'ic-s')} Začni</button>` : `<button class="btn btn-s" data-a="fReset">${ic('stop', 'ic-s')} Ustavi</button><button class="btn btn-p" data-a="fPause" style="min-width:140px">${ic(run ? 'pause' : 'play', 'ic-s')} ${run ? 'Premor' : 'Nadaljuj'}</button>`}</div>
    ${!FT.phase ? `<div style="width:100%;margin-top:18px"><label class="lbl">Predmet</label><select class="inp" data-c="fNb"><option value="">Splošno</option>${(D.nb || []).map(n => `<option value="${n.id}" ${FT.nid === n.id ? 'selected' : ''}>${optN(n)}</option>`).join('')}</select>
    <label class="lbl" style="margin-top:12px">Dolžina</label><div class="seg">${[[25, 5], [45, 10], [15, 3]].map(([w, b]) => `<button class="${FT.work === w ? 'on' : ''}" data-a="fLen" data-w="${w}" data-b="${b}">${w} + ${b} min</button>`).join('')}</div></div>` : `<p class="mut sm" style="margin-top:12px">${FT.nid ? esc(nbOf(FT.nid)?.name || '') : 'Splošno'} · ${FT.work} + ${FT.brk} min</p>`}
  </div>
  <div class="stats" style="grid-template-columns:1fr 1fr;margin-top:12px"><div class="chip next">${hm(sumT)}<small>danes</small></div><div class="chip fire">${hm(sumW)}<small>ta teden</small></div></div>
  <h2 class="h2">${ic('chart')} Zadnjih 7 dni</h2><div class="card pad"><div class="fbar">${days.map(x => `<div><i style="height:${Math.round(x.m / mx * 100)}%" title="${x.m} min"></i><small>${['N', 'P', 'T', 'S', 'Č', 'P', 'S'][pd(x.d).getDay()]}</small></div>`).join('')}</div></div>
  ${perL.length ? `<h2 class="h2">Po predmetih (30 dni)</h2><div class="card">${perL.map(([nid, m]) => { const n = nbOf(nid); return `<div class="avg">${n ? sIc(n, 'sm') : tile('timer', 22, 88, 'sm')}<b class="sm" style="width:34%">${esc(n?.name || 'Splošno')}</b><div class="bar"><i style="width:${m / perL[0][1] * 100}%"></i></div><b class="sm" style="width:70px;text-align:right">${hm(m)}</b></div>`; }).join('')}</div>` : ''}
  ${FT.phase ? '<p class="hint" style="text-align:center;margin-top:12px">Časovnik teče tudi, če zapustiš ta zaslon. Ob koncu dobiš obvestilo, če je aplikacija odprta.</p>' : ''}`;
}

// ============================================================ UREJEVALNIK FOTOGRAFIJ (obreži, zasukaj)
function loadImg(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('Slike ni mogoče prebrati.')); im.src = src; }); }
function editPhoto(file) {
  return new Promise(async resolve => {
    let srcUrl; try { srcUrl = URL.createObjectURL(file); } catch { return resolve(await resize(file)); }
    let img; try { img = await loadImg(srcUrl); } catch (e) { URL.revokeObjectURL(srcUrl); toast(e.message, true); return resolve(null); }
    let rot = 0; const ed = $('editor');
    ed.innerHTML = `<div class="top2"><button class="btn btn-sm" style="background:rgba(255,255,255,.12);color:#fff" data-e="cancel">Prekliči</button><span>Uredi fotografijo</span><button class="btn btn-sm btn-p" data-e="ok">Uporabi</button></div>
      <div class="stage" id="ed_st"><canvas id="ed_c"></canvas><div class="crop" id="ed_cr"><div class="g2"></div><span class="hd tl" data-h="tl"></span><span class="hd tr" data-h="tr"></span><span class="hd bl" data-h="bl"></span><span class="hd br" data-h="br"></span></div></div>
      <div class="bar2"><button class="btn btn-s btn-sm" data-e="rot">${ic('rot', 'ic-s')} Zasukaj</button><button class="btn btn-s btn-sm" data-e="full">Celotna slika</button><button class="btn btn-s btn-sm" data-e="skip">Brez urejanja</button></div>`;
    ed.classList.remove('hide');
    const st = $('ed_st'), cv = $('ed_c'), cr = $('ed_cr');
    let disp = { w: 0, h: 0, k: 1, ox: 0, oy: 0 }, box = { x: 0, y: 0, w: 0, h: 0 };
    const srcW = () => rot % 180 ? img.height : img.width, srcH = () => rot % 180 ? img.width : img.height;
    function draw() {
      const W = st.clientWidth - 24, H = st.clientHeight - 24, k = Math.min(W / srcW(), H / srcH(), 1.5);
      cv.width = Math.round(srcW() * k); cv.height = Math.round(srcH() * k);
      const x = cv.getContext('2d'); x.save(); x.translate(cv.width / 2, cv.height / 2); x.rotate(rot * Math.PI / 180); const dw = img.width * k, dh = img.height * k; x.drawImage(img, -dw / 2, -dh / 2, dw, dh); x.restore();
      disp = { w: cv.width, h: cv.height, k, ox: cv.offsetLeft, oy: cv.offsetTop };
      box = { x: disp.w * .04, y: disp.h * .04, w: disp.w * .92, h: disp.h * .92 }; place();
    }
    function place() { cr.style.left = disp.ox + box.x + 'px'; cr.style.top = disp.oy + box.y + 'px'; cr.style.width = box.w + 'px'; cr.style.height = box.h + 'px'; }
    let drag = null;
    cr.onpointerdown = e => { e.preventDefault(); cr.setPointerCapture(e.pointerId); drag = { h: e.target.dataset.h || 'move', x: e.clientX, y: e.clientY, b: { ...box } }; };
    cr.onpointermove = e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y, b = { ...drag.b }, min = 40;
      if (drag.h === 'move') { b.x = Math.max(0, Math.min(disp.w - b.w, b.x + dx)); b.y = Math.max(0, Math.min(disp.h - b.h, b.y + dy)); }
      else {
        if (drag.h.includes('l')) { const nx = Math.max(0, Math.min(b.x + b.w - min, b.x + dx)); b.w += b.x - nx; b.x = nx; }
        if (drag.h.includes('r')) b.w = Math.max(min, Math.min(disp.w - b.x, b.w + dx));
        if (drag.h.includes('t')) { const ny = Math.max(0, Math.min(b.y + b.h - min, b.y + dy)); b.h += b.y - ny; b.y = ny; }
        if (drag.h.includes('b')) b.h = Math.max(min, Math.min(disp.h - b.y, b.h + dy));
      }
      box = b; place();
    };
    cr.onpointerup = cr.onpointercancel = () => drag = null;
    const onRs = () => draw(); addEventListener('resize', onRs);
    const finish = v => { removeEventListener('resize', onRs); ed.classList.add('hide'); ed.innerHTML = ''; URL.revokeObjectURL(srcUrl); resolve(v); };
    ed.onclick = async e => {
      const a = e.target.closest('[data-e]')?.dataset.e; if (!a) return;
      if (a === 'cancel') return finish(null);
      if (a === 'rot') { rot = (rot + 90) % 360; draw(); return; }
      if (a === 'full') { box = { x: 0, y: 0, w: disp.w, h: disp.h }; place(); return; }
      if (a === 'skip') return finish(await resize(file));
      if (a === 'ok') {
        const full = document.createElement('canvas'); full.width = srcW(); full.height = srcH();
        const fx = full.getContext('2d'); fx.fillStyle = '#fff'; fx.fillRect(0, 0, full.width, full.height); fx.translate(full.width / 2, full.height / 2); fx.rotate(rot * Math.PI / 180); fx.drawImage(img, -img.width / 2, -img.height / 2);
        const sx = box.x / disp.k, sy = box.y / disp.k, sw = box.w / disp.k, sh = box.h / disp.k, M = 1600, kk = Math.min(1, M / Math.max(sw, sh));
        const out = document.createElement('canvas'); out.width = Math.round(sw * kk); out.height = Math.round(sh * kk);
        const ox = out.getContext('2d'); ox.fillStyle = '#fff'; ox.fillRect(0, 0, out.width, out.height); ox.drawImage(full, sx, sy, sw, sh, 0, 0, out.width, out.height);
        let q = .76, d = out.toDataURL('image/jpeg', q); while (d.length > 1_900_000 && q > .35) { q -= .1; d = out.toDataURL('image/jpeg', q); }
        return finish(d);
      }
    };
    requestAnimationFrame(draw);
  });
}

// ============================================================ PAKETI (2.4)
const PL = () => U?.plan || { id: 'ultra', name: 'Ultra', credits: null, nb: null, tt: true, nbs: true };
const hasTT = () => U?.role !== 'user' || !!PL().tt;
const hasNB = () => U?.role !== 'user' || !!PL().nbs;
const PLAN_DESC = {
  mini_ucitelj: 'Samo AI pomočnik · 30 kreditov/mesec', mini_sola: 'Cela aplikacija · 30 kreditov · do 10 zvezkov', mini_zvezki: 'Zvezki in ocene brez urnika · 30 kreditov · do 10 zvezkov',
  maxi_ucitelj: 'Samo AI pomočnik · 60 kreditov/mesec', maxi_sola: 'Cela aplikacija · 60 kreditov · do 15 zvezkov', maxi_zvezki: 'Zvezki in ocene brez urnika · 60 kreditov · do 15 zvezkov', ultra: 'Vse funkcije brez omejitev'
};
const PLAN_ORDER = ['mini_ucitelj', 'mini_sola', 'mini_zvezki', 'maxi_ucitelj', 'maxi_sola', 'maxi_zvezki', 'ultra'];
const PLAN_COL = { mini_ucitelj: 'var(--sky50);color:#2563eb', maxi_ucitelj: 'var(--sky50);color:#2563eb', mini_sola: 'var(--g50);color:var(--g700)', maxi_sola: 'var(--g50);color:var(--g700)', mini_zvezki: '#fef3c7;color:#b45309', maxi_zvezki: '#fef3c7;color:#b45309', ultra: 'linear-gradient(90deg,#7c3aed,#db2777);color:#fff' };
const planPill = (id, name) => `<span class="pill" style="background:${PLAN_COL[id] || 'var(--fill)'}">${esc(name || id)}</span>`;
function planCard() {
  if (U.role !== 'user') return '';
  const p = PL(), used = D.aiUsed || 0, nbN = (D.nb || []).length, y = (ok, t) => `<div class="${ok ? 'y' : 'n'}">${ic(ok ? 'check' : 'x', 'ic-s')}<span>${t}</span></div>`;
  return `<div class="card pad plancard" style="margin-bottom:14px"><div class="row"><div class="grow"><div class="mut xs">Tvoj paket</div><div class="h2" style="margin:2px 0 0">${esc(p.name)}</div></div>${planPill(p.id, p.name)}</div>
    <div class="pcmeter"><div class="row xs"><b class="grow">AI krediti ta mesec</b><span>${used} / ${p.credits == null ? '∞' : p.credits}</span></div><div class="bar"><i style="width:${p.credits ? Math.min(100, used / p.credits * 100) : p.credits === 0 ? 100 : 4}%"></i></div></div>
    ${p.nbs ? `<div class="pcmeter"><div class="row xs"><b class="grow">Zvezki</b><span>${nbN} / ${p.nb == null ? '∞' : p.nb}</span></div><div class="bar"><i style="width:${p.nb ? Math.min(100, nbN / p.nb * 100) : 4}%"></i></div></div>` : ''}
    <div class="diag" style="margin-top:10px">${y(true, 'AI pomočnik s fotografijami')}${y(p.nbs, 'Zvezki in ocene')}${y(p.tt, 'Urnik in opomniki ob koncu ur')}</div>
    ${p.purgeAt ? `<div class="notice o sm" style="margin-top:12px">${ic('alert')}<div>Zvezki iz prejšnjega paketa so shranjeni do <b>${fmtT(p.purgeAt)}</b>. Če se paket ne spremeni nazaj, se nato izbrišejo. <button class="linkbtn" data-a="exportData">Prenesi podatke</button></div></div>` : ''}
    <p class="hint">Paket in kredite ureja administrator.</p></div>`;
}
function offCard(withToggle) {
  const off = (D.off || []).slice().sort();
  return `${withToggle ? `<div class="card pad" style="margin-bottom:14px"><label class="row" style="justify-content:space-between;gap:12px"><div><b>Premor (počitnice)</b><div class="mut xs">Ko je vklopljen, se dnevi ne štejejo v neaktivnost. Brez premora se štejejo delovni dnevi, razen prostih dni spodaj.</div></div><span class="sw"><input type="checkbox" data-c="setOpt" data-k="ttOff" ${U.ttOff ? 'checked' : ''}><span></span></span></label></div>` : ''}
  <b>Prosti dnevi</b><p class="mut sm" style="margin-bottom:8px">Počitnice, ekskurzije … ${withToggle ? 'Ti dnevi se ne štejejo v neaktivnost.' : 'Takrat aplikacija ne zahteva vpisa ur.'}</p>
  <div class="card pad" style="margin-bottom:14px"><div class="row-w" style="align-items:flex-end"><div><label class="lbl" for="of1">Od</label><input id="of1" type="date" class="inp"></div><div><label class="lbl" for="of2">Do</label><input id="of2" type="date" class="inp"></div><button class="btn btn-p" data-a="offAdd">Dodaj</button></div>
  <div class="row-w" style="margin-top:12px">${off.map(d => `<span class="tag">${fmtS(d)}<button data-a="offDel" data-d="${d}" aria-label="Odstrani">${ic('x', 'ic-s')}</button></span>`).join('') || '<span class="mut sm">Ni prostih dni.</span>'}</div></div>`;
}
// domov za pakete brez urnika (Zvezki)
function homeNoTT() {
  const t = today(), wk = addD(t, -6), phW = (D.ph || []).filter(p => p.date >= wk).length;
  const items = (D.items || []).filter(i => !i.done && i.due >= t).sort((a, b) => a.due.localeCompare(b.due));
  const nx = items[0], nd = nx ? Math.round((pd(nx.due) - pd(t)) / 864e5) : 0;
  const last = {}; (D.ph || []).forEach(p => { last[p.nid] = Math.max(last[p.nid] || 0, p.t || 0); });
  const nbs = (D.nb || []).slice().sort((a, b) => (last[b.id] || 0) - (last[a.id] || 0)).slice(0, 5);
  return { phW, nx, nd, nbs, items };
}
// ============================================================ POVABILO (2.4)
let INV = null;
async function renderInvite(tok) {
  $('app').innerHTML = authShell('<div class="mut sm" style="text-align:center;padding:20px">Nalagam povabilo …</div>');
  try { const r = await api('/invite/info?t=' + encodeURIComponent(tok)); INV = { tok, ...r }; }
  catch (e) { $('app').innerHTML = authShell(`<div class="notice o">${ic('alert')}<div>${esc(e.message)}</div></div><button class="btn btn-s btn-w" style="margin-top:14px" data-a="invDone">Na prijavo</button>`); return; }
  $('app').innerHTML = authShell(`<form data-f="invite"><h2 class="h2" style="margin-top:0">Pozdravljen/-a, ${esc(INV.name.split(' ')[0])}!</h2>
    <p class="mut sm" style="margin-bottom:12px">Povabljen si v zaprto skupino DigitNotes (paket <b>${esc(INV.plan)}</b>). Izberi si uporabniško ime in geslo.</p>
    <div class="invcd"><span class="mut xs">Povabilo velja še</span><b id="inv_cd">–</b></div><div id="inv_err"></div>
    <div class="field"><label class="lbl">E-pošta</label><input class="inp" value="${esc(INV.email)}" disabled></div>
    <div class="field"><label class="lbl" for="iv_u">Uporabniško ime</label><input id="iv_u" class="inp" autocapitalize="none" autocomplete="username" pattern="[A-Za-z0-9._-]{3,30}" required autofocus><p class="hint">3–30 znakov: črke, številke, pika, podčrtaj ali vezaj.</p></div>
    <div class="field"><label class="lbl" for="iv_p">Geslo</label><input id="iv_p" type="password" class="inp" minlength="8" autocomplete="new-password" required></div>
    <div class="field"><label class="lbl" for="iv_r">Ponovi geslo</label><input id="iv_r" type="password" class="inp" minlength="8" autocomplete="new-password" required></div>
    <button class="btn btn-p btn-w" type="submit">Aktiviraj račun</button></form>`);
  const tickInv = () => { const el = $('inv_cd'); if (!el) return clearInterval(INV.iv); const l = Math.max(0, INV.exp - Date.now()), h = Math.floor(l / 3600000), m = Math.floor(l % 3600000 / 60000), s = Math.floor(l % 60000 / 1000); el.textContent = `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; };
  tickInv(); INV.iv = setInterval(tickInv, 1000);
}
// ============================================================ SKRBNIK: STATISTIKA (2.4)
function bars(series, key, color, fmt = v => v) {
  const W = 330, H = 120, n = series.length, max = Math.max(1, ...series.map(x => x[key] || 0)), bw = W / n;
  return `<svg viewBox="0 0 ${W} ${H + 18}" class="achart" role="img">${series.map((x, i) => { const v = x[key] || 0, h = Math.max(v ? 2 : 0, v / max * H); return `<rect x="${(i * bw + bw * .15).toFixed(1)}" y="${(H - h).toFixed(1)}" width="${(bw * .7).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${color}"><title>${x.day.slice(8)}.${x.day.slice(5, 7)}.: ${fmt(v)}</title></rect>`; }).join('')}
    <line x1="0" y1="${H + .5}" x2="${W}" y2="${H + .5}" stroke="var(--line)"/><text x="0" y="${H + 14}" class="axl">${series[0]?.day.slice(8)}.${series[0]?.day.slice(5, 7)}.</text><text x="${W}" y="${H + 14}" text-anchor="end" class="axl">danes</text><text x="${W}" y="10" text-anchor="end" class="axl">${fmt(max)}</text></svg>`;
}
function vAdminStat() {
  const S2 = A.usage; if (!S2) return `<div class="h1" style="margin:6px 0 14px">Statistika</div><div class="card empty">Nalagam …</div>`;
  const days = []; for (let i = S2.days - 1; i >= 0; i--) days.push(addD(S2.today, -i));
  const byDay = Object.fromEntries(S2.daily.map(x => [x.day, x])), ser = days.map(d => ({ day: d, ...(byDay[d] || {}) }));
  const us = A.users.filter(u => u.role === 'user'), per = Object.fromEntries(S2.per.map(x => [x.uid, x]));
  const act = S2.daily.filter(x => x.day > addD(S2.today, -7)), avgAu = act.length ? (act.reduce((a, x) => a + x.au, 0) / 7) : 0;
  const totMin = S2.per.reduce((a, x) => a + (x.mins || 0), 0), actDays = S2.per.reduce((a, x) => a + x.days, 0);
  const todayAu = byDay[S2.today]?.au || 0, t = S2.tot || {};
  const hm = m => m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
  const tile2 = (lbl, val, sub, c) => `<div class="card pad stile"${c ? ` style="--c:${c}"` : ''}><div class="mut xs">${lbl}</div><div class="sv">${val}</div>${sub ? `<div class="mut xs">${sub}</div>` : ''}</div>`;
  const plans = PLAN_ORDER.map(id => [id, (S2.plans.find(p => p.plan === id) || {}).n || 0]).filter(x => x[1]), pmax = Math.max(1, ...plans.map(x => x[1]));
  const rows = us.filter(u => u.status !== 'queued').map(u => ({ u, p: per[u.id] || { days: 0, mins: 0, ai: 0, ph: 0, ls: 0, opens: 0 } })).sort((a, b) => (b.p.mins || 0) - (a.p.mins || 0));
  return `<div class="row" style="margin:6px 0 4px"><div class="h1 grow">Statistika</div><div class="seg">${[7, 30, 90].map(n => `<button class="${S2.days === n ? 'on' : ''}" data-a="usageDays" data-n="${n}">${n} dni</button>`).join('')}</div></div>
  <p class="mut xs" style="margin-bottom:12px">Podatki o uporabi brez vsebine (zapiskov, fotografij, ocen in pogovorov administrator ne vidi). Hranijo se ${180} dni.</p>
  <div class="stiles">${tile2('Mesta', `${S2.seats.used}/${S2.seats.limit}`, S2.seats.queue ? `${S2.seats.queue} v čakalni vrsti` : 'čakalna vrsta je prazna')}${tile2('Aktivni danes', todayAu, `povprečno ${avgAu.toFixed(1).replace('.', ',')} na dan (7 dni)`)}
    ${tile2('Čas na uporabnika', actDays ? hm(Math.round(totMin / actDays)) : '–', 'na dan, ko uporablja aplikacijo')}${tile2('AI krediti', S2.aiMonth, 'porabljeno ta mesec')}
    ${tile2('Zvezki', t.nbs ?? '–', `${t.phs ?? 0} fotografij · ${mb(t.bytes || 0)}`)}${tile2('Vpisane ure', t.lessons ?? '–', `${t.subs || 0} nadomeščanj · ${t.grades || 0} ocen`)}${tile2('AI pogovori', t.chats ?? '–', `${t.msgs || 0} vprašanj`)}${tile2('Roki', t.items ?? '–', 'testi in naloge')}</div>
  <h2 class="h2">${ic('users')} Aktivni uporabniki na dan</h2><div class="card pad">${bars(ser, 'au', '#10b981')}</div>
  <h2 class="h2">${ic('clock')} Skupni čas v aplikaciji</h2><div class="card pad">${bars(ser, 'mins', '#3b82f6', hm)}</div>
  <h2 class="h2">${ic('spark')} Porabljeni AI krediti</h2><div class="card pad">${bars(ser, 'ai', '#8b5cf6')}${S2.aiByMonth.length ? `<div class="row-w" style="margin-top:10px">${S2.aiByMonth.map(x => `<span class="pill">${x.ym.slice(5)}/${x.ym.slice(2, 4)}: <b>${x.n}</b></span>`).join('')}</div>` : ''}</div>
  <h2 class="h2">${ic('cam')} Fotografije in vpisane ure</h2><div class="card pad">${bars(ser, 'ph', '#f59e0b')}<div class="mut xs" style="margin:8px 0 4px">Vpisane ure</div>${bars(ser, 'ls', '#14b8a6')}</div>
  <h2 class="h2">${ic('star')} Paketi</h2><div class="card pad">${plans.map(([id, n]) => `<div class="row" style="margin-bottom:8px"><span style="width:110px" class="sm b">${esc(A.plans?.[id]?.name || id)}</span><div class="bar grow"><i style="width:${n / pmax * 100}%"></i></div><b class="sm" style="width:30px;text-align:right">${n}</b></div>`).join('') || '<span class="mut sm">Ni uporabnikov.</span>'}</div>
  <h2 class="h2">${ic('user')} Uporaba po uporabnikih (${S2.days} dni)</h2>
  <div class="card ustab"><table><thead><tr><th>Uporabnik</th><th>Dni</th><th>Čas</th><th>AI</th><th>Foto</th><th>Ure</th><th>Zadnjič</th></tr></thead><tbody>${rows.map(({ u, p }) => `<tr><td><b>${esc(u.name)}</b><div>${planPill(u.plan, A.plans?.[u.plan]?.name)}</div></td><td>${p.days}</td><td>${hm(p.mins || 0)}</td><td>${u.ai_used || 0}${u.cr_limit == null ? '' : '/' + u.cr_limit}</td><td>${p.ph || 0}</td><td>${p.ls || 0}</td><td class="xs">${since(u.last_active)}</td></tr>`).join('') || '<tr><td colspan="7" class="mut">Ni podatkov.</td></tr>'}</tbody></table></div>
  ${S2.signups.length ? `<h2 class="h2">${ic('plus')} Novi uporabniki po mesecih</h2><div class="card pad row-w">${S2.signups.map(x => `<span class="pill">${x.m.slice(5)}/${x.m.slice(2, 4)}: <b>${x.n}</b></span>`).join('')}</div>` : ''}`;
}
// ============================================================ SKRBNIK: UPORABNIKI (2.4)
function userRow(u) {
  const H = 3600000;
  const st = u.status === 'invited' ? `<span class="pill o">povabljen · še ${Math.max(0, Math.ceil((u.invite_exp - Date.now()) / H))} h</span>` : statusPill(u);
  const acts = [];
  if (u.status === 'queued') acts.push(`<button class="btn btn-p btn-sm" data-a="uState" data-do="invite" data-id="${u.id}">Povabi zdaj</button>`, `<button class="btn btn-s btn-sm" data-a="uState" data-do="top" data-id="${u.id}" title="Na začetek vrste">${ic('up', 'ic-s')}</button>`);
  if (u.status === 'invited') acts.push(`<button class="btn btn-s btn-sm" data-a="uState" data-do="invite" data-id="${u.id}">Pošlji znova</button>`);
  if (['active', 'onboard', 'parent'].includes(u.status)) acts.push(`<button class="btn btn-s btn-i" data-a="uMenu" data-id="${u.id}" title="Več">${ic('menu', 'ic-s')}</button>`);
  return `<div class="it" style="flex-wrap:wrap"><div class="grow" style="min-width:200px"><b>${esc(u.name)}</b> ${u.username ? `<span class="mut sm">@${esc(u.username)}</span>` : ''}<div class="mut xs">${esc(u.email)}</div>
    <div class="row-w" style="gap:5px;margin-top:5px">${planPill(u.plan, A.plans?.[u.plan]?.name)}${st}${u.ai_voice ? '<span class="pill r">🎅 Božiček</span>' : ''}${u.ai_ultra ? '<span class="pill" style="background:linear-gradient(90deg,#7c3aed,#db2777);color:#fff">Ultra AI</span>' : ''}${u.minor ? '<span class="pill">&lt;15</span>' : ''}${u.status !== 'queued' && u.status !== 'invited' ? `<span class="pill">${ic('spark', 'ic-s')} ${u.ai_used || 0}/${u.cr_limit == null ? '∞' : u.cr_limit}</span>${u.nb_limit !== 0 ? `<span class="pill">${u.nbs}${u.nb_limit == null ? '' : '/' + u.nb_limit} zv. · ${mb(u.bytes)}</span>` : ''}<span class="pill">aktiven ${since(u.last_active)}</span>` : ''}${u.nb_purge_at ? `<span class="pill r">zvezki do ${fmtS(new Date(u.nb_purge_at).toISOString().slice(0, 10))}</span>` : ''}</div></div>
    <div class="row" style="gap:6px">${acts.join('')}${u.status !== 'queued' && u.status !== 'invited' ? `<button class="btn btn-s btn-i" data-a="msgForm" data-id="${u.id}" title="Sporočilo">${ic('send', 'ic-s')}</button>` : ''}<button class="btn btn-s btn-i" data-a="userForm" data-id="${u.id}" title="Uredi">${ic('edit', 'ic-s')}</button><button class="btn btn-d btn-i" data-a="delUser" data-id="${u.id}" title="Izbriši">${ic('trash', 'ic-s')}</button></div></div>`;
}
function uMenu(id) {
  const u = A.users.find(x => x.id === id); if (!u) return;
  modal(`${sheetHead(esc(u.name), '@' + esc(u.username || ''))}
    <button class="opt" data-a="uState" data-do="freeze" data-id="${id}">${tile('lock', 215, 70, 'md')}<span><b>Zamrzni račun</b><small>Kot po neaktivnosti: uporabnik odda prošnjo za obnovitev, po 6 urah gre v čakalno vrsto, če kdo čaka.</small></span></button>
    <button class="opt" data-a="uState" data-do="queue" data-id="${id}">${tile('users', 30, 80, 'md')}<span><b>Premakni v čakalno vrsto</b><small>Sprosti mesto za naslednjega. Zvezki se hranijo 30 dni.</small></span></button>
    <button class="opt" data-a="userLogout" data-id="${id}">${tile('out', 0, 0, 'md')}<span><b>Odjavi z vseh naprav</b><small>Uporabnik se mora znova prijaviti.</small></span></button>`);
}

// ============================================================ ZVOČNO UČENJE: BOŽIČEK (2.4.1, do konca decembra)
// Glas ustvari naprava (Web Speech API) – nič se ne snema, mikrofon se ne uporablja.
const santaSvg = (cls = 'santa') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="17" fill="#fcd9bd"/><path d="M12 30c2-14 12-22 24-22 8 0 14 5 17 10l5 10-6 1-3-6c-3 2-8 3-14 3H12z" fill="#dc2626"/><circle cx="57" cy="30" r="5" fill="#fff"/><rect x="10" y="26" width="38" height="8" rx="4" fill="#fff"/><circle cx="25" cy="38" r="2.2" fill="#1f2937"/><circle cx="39" cy="38" r="2.2" fill="#1f2937"/><circle cx="21" cy="43" r="3" fill="#fda4af" opacity=".8"/><circle cx="43" cy="43" r="3" fill="#fda4af" opacity=".8"/><path d="M14 42c0 12 8 20 18 20s18-8 18-20c-3 3-6 4-9 4-2-3-5-4-9-4s-7 1-9 4c-3 0-6-1-9-4z" fill="#fff"/><ellipse cx="32" cy="45" rx="4" ry="3" fill="#f87171"/><path class="smouth" d="M28 51q4 3 8 0" stroke="#e11d48" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`;
const SANTA = { speaking: null, warned: false };
const santaOn = () => !!U?.ai?.voice;
const voiceOk = () => 'speechSynthesis' in window;
function santaVoice() {
  if (!voiceOk()) return null;
  const v = speechSynthesis.getVoices().filter(x => /^sl/i.test(x.lang));
  return v.find(x => x.localService) || v[0] || null;
}
const speechText = t => String(t || '').replace(/```[\s\S]*?```/g, ' ').replace(/\$\$?([^$]+)\$\$?/g, '$1').replace(/[*_#`>|~\[\]]/g, '').replace(/\\[a-z]+/gi, ' ').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').replace(/\s+/g, ' ').trim();
function santaUnlock() { try { if (voiceOk()) { const u = new SpeechSynthesisUtterance(''); u.volume = 0; speechSynthesis.speak(u); } } catch { } }
function santaStop() { try { speechSynthesis.cancel(); } catch { } SANTA.speaking = null; document.querySelectorAll('.amsg.talk').forEach(e => e.classList.remove('talk')); document.querySelectorAll('[data-a=santaSay]').forEach(b => b.innerHTML = `${ic('vol', 'ic-s')} Poslušaj`); }
function santaSay(idx) {
  if (!voiceOk()) return toast('Ta brskalnik ne podpira govora. Odgovor je napisan.', true);
  if (SANTA.speaking === idx) return santaStop();
  santaStop();
  const m = S.ai.msgs[idx]; if (!m) return; let o; try { o = JSON.parse(m.content); } catch { o = { text: m.content }; }
  const v = santaVoice();
  if (!v) { if (!SANTA.warned) { SANTA.warned = true; toast('Na tej napravi ni slovenskega glasu – Božiček ti odgovarja samo pisno. Slovenski glas dodaš v nastavitvah telefona (Pretvorba besedila v govor).', true); } return; }
  const u = new SpeechSynthesisUtterance(speechText(o.text)); try { u.voice = v; } catch { } u.lang = v.lang; u.pitch = .55; u.rate = .9;
  const el = document.querySelector(`.amsg[data-i="${idx}"]`), b = el?.querySelector('[data-a=santaSay]');
  u.onstart = () => { SANTA.speaking = idx; el?.classList.add('talk'); if (b) b.innerHTML = `${ic('x', 'ic-s')} Ustavi`; };
  u.onend = u.onerror = () => { if (SANTA.speaking === idx) santaStop(); };
  speechSynthesis.speak(u);
}
if (voiceOk()) speechSynthesis.onvoiceschanged = () => { };

// ============================================================ ULTRA AI (2.5): slike, video razlage, pogovor v živo
const ultraOnC = () => !!U?.ai?.ultra;
const RX_VID = /\b(video\w*|posnet\w*|animacij\w*)\b/i, RX_IMG = /\b(nariš\w*|naslika\w*|uprizori\w*|ilustrir\w*|slik[aoei]\w*|skico)\b/i;
const ultraRoute = (txt, tool) => tool === 'image' || tool === 'video' ? tool : RX_VID.test(txt) ? 'video' : RX_IMG.test(txt) ? 'image' : 'chat';
const AIC = new Map();
function aimgLoad(id) {
  if (AIC.has(id)) return AIC.get(id);
  const p = api('/ai/img?id=' + encodeURIComponent(id), undefined, true).then(r => r.blob()).then(b => URL.createObjectURL(b)).catch(() => '');
  AIC.set(id, p); return p;
}
function aimgHydrate(root = document) { root.querySelectorAll('img[data-aimg]:not([src])').forEach(el => aimgLoad(el.dataset.aimg).then(u => { if (u) el.src = u; })); }
async function aimgDownload(id, name) { const u = await aimgLoad(id); if (!u) return; const a = document.createElement('a'); a.href = u; a.download = name || 'DigitNotes_slika.jpg'; document.body.appendChild(a); a.click(); a.remove(); }
const ultraMark = () => `<div class="amark ux">${ic('spark')}</div>`;
function imageMsg(o, idx) { return `<div class="amsg">${ultraMark()}<div class="abody"><figure class="aiimg"><img data-aimg="${esc(o.img)}" alt="${esc(o.text)}"><figcaption>${esc(o.text)}</figcaption></figure><div class="row" style="gap:6px;margin-top:6px"><button class="btn btn-s btn-sm" data-a="aimgDl" data-id="${esc(o.img)}">${ic('dl', 'ic-s')} Prenesi</button><button class="btn btn-s btn-sm" data-a="aimgZoom" data-id="${esc(o.img)}">${ic('eye', 'ic-s')} Povečaj</button></div></div></div>`; }
function videoMsg(o, idx) { return `<div class="amsg">${ultraMark()}<div class="abody"><button class="vcard" data-a="vidPlay" data-i="${idx}"><img data-aimg="${esc(o.scenes[0].img)}" alt=""><span class="vplay">${ic('play')}</span><span class="vmeta"><b>${esc(o.title)}</b><small>Video razlaga · ${o.scenes.length} prizorov · ${Math.round(o.scenes.reduce((a, s) => a + vDur(s), 0) / 1000)} s</small></span></button></div></div>`; }
const vDur = s => Math.max(3800, speechText(s.say).length * 68 + 900);
// ---- predvajalnik video razlage (slike + pripoved naprave + napisi)
const VPL = { el: null, o: null, i: 0, paused: false, t: null };
function ttsVoice() { if (!voiceOk()) return null; const v = speechSynthesis.getVoices().filter(x => /^sl/i.test(x.lang)); return v.find(x => x.localService) || v[0] || null; }
function sayText(text, { onend, onword, pitch = 1, rate = 1.02 } = {}) {
  const v = ttsVoice(); if (!v) { setTimeout(() => onend?.(), Math.max(1500, text.length * 60)); return false; }
  const u = new SpeechSynthesisUtterance(text); try { u.voice = v; } catch { } u.lang = v.lang; u.pitch = pitch; u.rate = rate;
  u.onboundary = e => onword?.(e.charIndex); u.onend = u.onerror = () => onend?.(); speechSynthesis.speak(u); return true;
}
function vidOpen(idx) {
  const m = S.ai.msgs[idx]; let o; try { o = JSON.parse(m.content); } catch { return; }
  vidClose(); VPL.o = o; VPL.i = 0; VPL.paused = false;
  const el = document.createElement('div'); el.className = 'vplayer'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', o.title);
  el.innerHTML = `<div class="vbars">${o.scenes.map((_, i) => `<i data-k="${i}"><b></b></i>`).join('')}</div>
    <div class="vtop"><b>${esc(o.title)}</b><button data-a="vidDl" title="Prenesi video">${ic('dl')}</button><button data-a="vidClose" title="Zapri">${ic('x')}</button></div>
    <div class="vstage">${o.scenes.map((s, i) => `<img data-aimg="${esc(s.img)}" class="vimg k${i % 4}" data-k="${i}" alt="">`).join('')}</div>
    <div class="vcap"><div class="vct"></div><div class="vsay"></div></div>
    <div class="vnav"><button data-a="vidStep" data-n="-1" aria-label="Nazaj"></button><button data-a="vidPause" aria-label="Premor"></button><button data-a="vidStep" data-n="1" aria-label="Naprej"></button></div>
    <div class="vpause hide">${ic('play')}</div>`;
  document.body.appendChild(el); VPL.el = el; aimgHydrate(el); vidScene(0);
}
function vidScene(i) {
  const o = VPL.o, el = VPL.el; if (!el) return; clearTimeout(VPL.t); try { speechSynthesis.cancel(); } catch { }
  if (i >= o.scenes.length) { VPL.i = o.scenes.length - 1; el.querySelector('.vpause').classList.remove('hide'); VPL.paused = true; return; }
  VPL.i = Math.max(0, i); const s = o.scenes[VPL.i], d = vDur(s);
  el.querySelectorAll('.vimg').forEach(x => x.classList.toggle('on', +x.dataset.k === VPL.i));
  el.querySelectorAll('.vbars i').forEach(x => { const k = +x.dataset.k, b = x.firstChild; b.style.transition = 'none'; b.style.width = k < VPL.i ? '100%' : '0'; if (k === VPL.i) { void b.offsetWidth; b.style.transition = `width ${d}ms linear`; b.style.width = '100%'; } });
  el.querySelector('.vct').textContent = s.cap || ''; const words = speechText(s.say).split(' ');
  el.querySelector('.vsay').innerHTML = words.map((w, k) => `<span data-w="${k}">${esc(w)}</span>`).join(' ');
  const starts = []; let c = 0; words.forEach(w => { starts.push(c); c += w.length + 1; });
  let done = false; const next = () => { if (done || VPL.paused) return; done = true; VPL.t = setTimeout(() => vidScene(VPL.i + 1), 450); };
  const spoke = sayText(speechText(s.say), { onend: next, onword: ci => { let k = 0; while (k + 1 < starts.length && starts[k + 1] <= ci) k++; el.querySelectorAll('.vsay span').forEach(x => x.classList.toggle('on', +x.dataset.w <= k)); } });
  if (!spoke) VPL.t = setTimeout(next, d); else VPL.t = setTimeout(next, d + 6000);
}
function vidPause() { if (!VPL.el) return; VPL.paused = !VPL.paused; VPL.el.querySelector('.vpause').classList.toggle('hide', !VPL.paused); VPL.el.classList.toggle('paused', VPL.paused); if (VPL.paused) { clearTimeout(VPL.t); try { speechSynthesis.cancel(); } catch { } } else vidScene(VPL.i >= VPL.o.scenes.length - 1 && VPL.el.querySelector('.vbars i:last-child b').style.width === '100%' ? 0 : VPL.i); }
function vidClose() { clearTimeout(VPL.t); try { speechSynthesis.cancel(); } catch { } VPL.el?.remove(); VPL.el = null; }
// izvoz v video datoteko (slike, napisi in prehodi; brez zvoka, ker glas ustvari naprava)
async function vidExport() {
  const o = VPL.o; if (!o || !window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return toast('Ta brskalnik ne omogoča izvoza videa.', true);
  const mt = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); if (!mt) return toast('Ta brskalnik ne omogoča izvoza videa.', true);
  toast('Pripravljam video … to traja toliko, kot je video dolg.');
  const imgs = await Promise.all(o.scenes.map(s => aimgLoad(s.img).then(u => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = u; }))));
  const W = 720, H = 1280, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  const rec = new MediaRecorder(cv.captureStream(30), { mimeType: mt, videoBitsPerSecond: 4e6 }), ch = []; rec.ondataavailable = e => e.data.size && ch.push(e.data);
  const wrap = (t, maxW, f) => { x.font = f; const ws = t.split(' '), l = []; let cur = ''; ws.forEach(w => { const tt = cur ? cur + ' ' + w : w; if (x.measureText(tt).width > maxW && cur) { l.push(cur); cur = w; } else cur = tt; }); if (cur) l.push(cur); return l; };
  const durs = o.scenes.map(vDur), total = durs.reduce((a, b) => a + b, 0) + 1200; let t0;
  rec.start(200);
  await new Promise(res => {
    const frame = ts => {
      if (!t0) t0 = ts; const t = ts - t0; let acc = 0, i = 0; while (i < durs.length - 1 && t > acc + durs[i]) { acc += durs[i]; i++; }
      const p = Math.min(1, (t - acc) / durs[i]), im = imgs[i], s = o.scenes[i];
      x.fillStyle = '#06110e'; x.fillRect(0, 0, W, H);
      if (im) { x.save(); x.globalAlpha = .35; x.filter = 'blur(28px)'; x.drawImage(im, -200, -100, H + 200, H + 200); x.restore(); const bx = 40, by = 210, bs = W - 80, z = 1 + .08 * p, sz = bs * z, ox = bx - (sz - bs) / 2 + (i % 2 ? -1 : 1) * 12 * p, oy = by - (sz - bs) / 2; x.save(); x.beginPath(); x.roundRect ? x.roundRect(bx, by, bs, bs, 36) : x.rect(bx, by, bs, bs); x.clip(); x.drawImage(im, ox, oy, sz, sz); x.restore(); }
      if (t - acc < 400 && i > 0) { x.fillStyle = `rgba(6,17,14,${1 - (t - acc) / 400})`; x.fillRect(0, 0, W, H); }
      x.fillStyle = '#34d399'; x.font = '700 30px system-ui,sans-serif'; x.fillText('DigitNotes', 40, 90);
      x.fillStyle = '#fff'; wrap(o.title, W - 80, '800 44px system-ui,sans-serif').slice(0, 2).forEach((l, k) => x.fillText(l, 40, 150 + k * 50));
      x.fillStyle = '#a7f3d0'; wrap(s.cap || '', W - 80, '800 46px system-ui,sans-serif').slice(0, 2).forEach((l, k) => x.fillText(l, 40, W + 230 + k * 56));
      x.fillStyle = 'rgba(255,255,255,.92)'; wrap(speechText(s.say), W - 80, '500 34px system-ui,sans-serif').slice(0, 7).forEach((l, k) => x.fillText(l, 40, W + 360 + k * 46));
      o.scenes.forEach((_, k) => { const bw = (W - 80 - (o.scenes.length - 1) * 8) / o.scenes.length, bx = 40 + k * (bw + 8); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(bx, 30, bw, 6); x.fillStyle = '#fff'; x.fillRect(bx, 30, bw * (k < i ? 1 : k === i ? p : 0), 6); });
      if (t < total) requestAnimationFrame(frame); else res();
    };
    requestAnimationFrame(frame);
  });
  rec.stop(); await new Promise(r => rec.onstop = r);
  const ext = mt.startsWith('video/mp4') ? 'mp4' : 'webm', a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(ch, { type: mt.split(';')[0] })); a.download = `DigitNotes_${(o.title || 'video').replace(/[^\wčšžČŠŽ -]/g, '').slice(0, 40)}.${ext}`; document.body.appendChild(a); a.click(); a.remove();
  toast('Video je prenesen (brez zvoka – pripoved predvaja naprava v aplikaciji).');
}
// ---- pogovor v živo (govor → besedilo na strežniku (Whisper), odgovor prebere naprava)
const LV = { on: false, st: 'idle', items: [] };
const JUNK = /^(hvala( za ogled| lepa)?|podnapis\w*.*|prevod\w*.*|\.+|…)[.!]?$/i;
function liveRender() {
  if (!LV.el) return;
  const st = { listen: 'Poslušam …', hear: 'Poslušam …', think: 'Razmišljam …', speak: 'Govorim … (tapni, da me prekineš)', mute: 'Mikrofon je izklopljen', idle: '' }[LV.st] || '';
  LV.el.className = 'live s-' + LV.st;
  LV.el.querySelector('.lst').textContent = st;
  LV.el.querySelector('[data-a=liveMute]').innerHTML = LV.muted ? `${ic('micx')}<span>Vklopi</span>` : `${ic('mic')}<span>Utišaj</span>`;
  const tr = LV.el.querySelector('.ltr');
  tr.innerHTML = LV.items.map((m, k) => m.role === 'user' ? `<div class="lu">${esc(m.text)}</div>` : m.kind === 'image' ? `<div class="la"><img data-aimg="${esc(m.img)}" class="limg" alt=""><div>${esc(m.text)}</div></div>` : m.kind === 'video' ? `<div class="la"><button class="btn btn-p btn-sm" data-a="liveVid" data-k="${k}">${ic('play', 'ic-s')} Predvajaj video: ${esc(m.title)}</button></div>` : `<div class="la">${m.words ? m.words.map((w, j) => `<span class="${j <= (m.hi ?? -1) ? 'on' : ''}">${esc(w)}</span>`).join(' ') : esc(m.text)}</div>`).join('') || '<div class="lhint">Kar poveš ti in kar odgovorim jaz, se izpiše tukaj.<br>Lahko me prosiš tudi za sliko ali video.</div>';
  aimgHydrate(tr); tr.scrollTop = tr.scrollHeight;
}
async function liveStart() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast('Ta brskalnik ne omogoča snemanja zvoka.', true);
  try { LV.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch { return toast('Dovoli dostop do mikrofona v nastavitvah brskalnika.', true); }
  santaStop(); santaUnlock();
  Object.assign(LV, { on: true, st: 'listen', items: [], muted: false, chatId: null, floor: .01, speech: false, above: 0, lastLoud: 0 });
  LV.ctx = new (window.AudioContext || window.webkitAudioContext)(); await LV.ctx.resume?.();
  const src = LV.ctx.createMediaStreamSource(LV.stream); LV.an = LV.ctx.createAnalyser(); LV.an.fftSize = 1024; src.connect(LV.an); LV.buf = new Float32Array(LV.an.fftSize);
  const el = document.createElement('div'); el.className = 'live'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Pogovor v živo');
  el.innerHTML = `<div class="ltop"><b>${ic('spark', 'ic-s')} Pogovor v živo</b><span class="mut xs">Ultra AI</span></div><div class="ltr" aria-live="polite"></div>
    <button class="orbw" data-a="liveTap" aria-label="Prekini ali nadaljuj"><span class="orb"></span><span class="orb2"></span></button><div class="lst"></div>
    <div class="lctl"><button class="btn btn-s" data-a="liveMute"></button><button class="btn btn-d" data-a="liveEnd">${ic('x')}<span>Končaj</span></button></div>
    <p class="lpriv">Govor se pretvori v besedilo na strežniku in se ne shrani. Odgovor prebere tvoja naprava.</p>`;
  document.body.appendChild(el); LV.el = el; liveRender(); liveRec(); liveLoop();
}
function liveRec() {
  if (!LV.on) return; const mt = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t));
  try { LV.rec = new MediaRecorder(LV.stream, mt ? { mimeType: mt } : {}); } catch { LV.rec = new MediaRecorder(LV.stream); }
  LV.mt = LV.rec.mimeType || mt || 'audio/webm'; LV.ch = []; LV.rec.ondataavailable = e => e.data.size && LV.ch.push(e.data); LV.rec.start(250); LV.recT = Date.now();
}
function liveLoop() {
  if (!LV.on) return; requestAnimationFrame(liveLoop);
  LV.an.getFloatTimeDomainData(LV.buf); let s = 0; for (const v of LV.buf) s += v * v; const rms = Math.sqrt(s / LV.buf.length), now = Date.now();
  LV.el?.style.setProperty('--lv', Math.min(1, rms * 12).toFixed(3));
  if (LV.st !== 'listen' && LV.st !== 'hear') return;
  if (LV.muted) return;
  if (!LV.speech) LV.floor = LV.floor * .995 + Math.min(rms, .05) * .005;
  const thr = Math.max(.012, LV.floor * 2.8);
  if (rms > thr) { LV.lastLoud = now; if (!LV.speech) { if (!LV.above) LV.above = now; if (now - LV.above > 140) { LV.speech = true; LV.spStart = now; LV.st = 'hear'; liveRender(); } } }
  else { LV.above = 0; }
  if (LV.speech && now - LV.lastLoud > 950) { LV.speech = false; if (now - LV.spStart > 450) return liveSegment(); LV.st = 'listen'; liveRender(); }
  if (!LV.speech && now - LV.recT > 9000) { try { LV.rec.onstop = null; LV.rec.stop(); } catch { } liveRec(); }
}
function liveSegment() {
  LV.st = 'think'; liveRender();
  LV.rec.onstop = async () => {
    const blob = new Blob(LV.ch, { type: LV.mt.split(';')[0] });
    try {
      const b64 = await new Promise((r, j) => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.onerror = j; fr.readAsDataURL(blob); });
      const { text } = await api('/ai/stt', { audio: b64 });
      if (!LV.on) return;
      if (!text || text.length < 2 || JUNK.test(text.trim())) { LV.st = 'listen'; liveRender(); return liveRec(); }
      LV.items.push({ role: 'user', text }); liveRender();
      await liveAnswer(text);
    } catch (e) { if (!LV.on) return; LV.items.push({ role: 'ai', text: '⚠ ' + e.message }); LV.st = 'listen'; liveRender(); liveRec(); }
  };
  try { LV.rec.stop(); } catch { LV.st = 'listen'; liveRec(); }
}
async function liveAnswer(text) {
  const route = ultraRoute(text);
  let say = '', item;
  if (route === 'image' || route === 'video') {
    LV.items.push({ role: 'ai', text: route === 'video' ? 'Pripravljam video razlago … to traja do pol minute.' : 'Rišem sliko …' }); liveRender();
    sayText(route === 'video' ? 'Pripravljam video razlago.' : 'Rišem sliko.');
    const r = await api(route === 'video' ? '/ai/video' : '/ai/image', { message: text, chatId: LV.chatId, live: true }); LV.chatId = r.chatId;
    const o = JSON.parse(r.reply); LV.items.pop();
    item = route === 'video' ? { role: 'ai', kind: 'video', title: o.title, o } : { role: 'ai', kind: 'image', img: o.img, text: 'Tukaj je slika.' };
    say = route === 'video' ? `Video je pripravljen: ${o.title}. Tapni gumb, da ga predvajam.` : 'Tukaj je slika. Si želiš, da ti jo razložim?';
  } else {
    const r = await api('/ai/ask', { mode: 'live', message: text, chatId: LV.chatId }); LV.chatId = r.chatId;
    say = speechText(r.reply); item = { role: 'ai', text: say };
  }
  if (!LV.on) return;
  if (item.kind !== 'image' && item.kind !== 'video') { item.words = say.split(' '); item.hi = -1; }
  LV.items.push(item); LV.st = 'speak'; liveRender();
  const starts = []; let c = 0; (item.words || []).forEach(w => { starts.push(c); c += w.length + 1; });
  const fin = () => { if (!LV.on || LV.st !== 'speak') return; if (item.words) item.hi = item.words.length; LV.st = LV.muted ? 'mute' : 'listen'; liveRender(); liveRec(); };
  const ok = sayText(say, { onend: fin, onword: ci => { if (!item.words) return; let k = 0; while (k + 1 < starts.length && starts[k + 1] <= ci) k++; item.hi = k; const sp = LV.el?.querySelectorAll('.ltr .la:last-child span'); sp?.forEach((x, j) => x.classList.toggle('on', j <= k)); } });
  if (!ok && !LV.warned) { LV.warned = true; toast('Na tej napravi ni slovenskega glasu – odgovori so samo napisani.', true); }
}
function liveTap() {
  if (LV.st === 'speak') { try { speechSynthesis.cancel(); } catch { } LV.st = 'listen'; liveRender(); liveRec(); }
}
function liveEnd() {
  LV.on = false; try { speechSynthesis.cancel(); } catch { } try { LV.rec && (LV.rec.onstop = null, LV.rec.stop()); } catch { }
  LV.stream?.getTracks().forEach(t => t.stop()); LV.ctx?.close?.(); LV.el?.remove(); LV.el = null;
  if (LV.chatId) ACT.aiOpen({ id: LV.chatId }); else render();
}

// ============================================================ PRAZNIKI (29. 11. – 6. 1.)
const festSeason = (d = new Date()) => { const m = d.getMonth() + 1, day = d.getDate(); return m === 12 || (m === 11 && day >= 29) || (m === 1 && day <= 6); };
const FEST = festSeason();
const lsg = (k, def) => { try { const v = localStorage.getItem(k); return v === null ? def : v; } catch { return def; } };
const lss = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
const festOn = () => FEST && lsg('dn2_fest', '1') !== '0';
const snowOn = () => festOn() && lsg('dn2_snow', '1') !== '0' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOGO = () => festOn() ? '../Logo-xmas.png' : '../Logo.png';
const festYear = () => { const d = new Date(); return d.getMonth() >= 10 ? d.getFullYear() : d.getFullYear() - 1; };
function festIcons(on) {
  const s = (sel, a, b) => { const l = document.querySelector(sel); if (l) l.setAttribute('href', on ? b : a); };
  s('link[rel=icon]', '../favicon.png', '../favicon-xmas.png'); s('link[rel=apple-touch-icon]', '../apple-touch-icon.png', '../apple-touch-icon-xmas.png');
  s('link[rel=manifest]', 'manifest.webmanifest', 'manifest-xmas.webmanifest');
}
// ---- sneg
const SNOW = { cv: null, f: [], raf: 0, w: 0, h: 0, dpr: 1, t: 0 };
function snowFlake(top) {
  const r = Math.random(), big = r > .93;
  return { x: Math.random() * SNOW.w, y: top ? -10 - Math.random() * SNOW.h * .3 : Math.random() * SNOW.h, s: big ? 4 + Math.random() * 3 : .8 + Math.random() * 2.4, v: .25 + Math.random() * .7, a: Math.random() * 6.28, sw: .3 + Math.random() * .8, star: big, rot: Math.random() * 6.28 };
}
function snowSize() { const c = SNOW.cv; if (!c) return; SNOW.dpr = Math.min(2, devicePixelRatio || 1); SNOW.w = innerWidth; SNOW.h = innerHeight; c.width = SNOW.w * SNOW.dpr; c.height = SNOW.h * SNOW.dpr; }
function snowDraw() {
  const c = SNOW.cv; if (!c) return; const x = c.getContext('2d'), dark = document.documentElement.getAttribute('data-theme') === 'dark' || (document.documentElement.getAttribute('data-theme') !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  x.setTransform(SNOW.dpr, 0, 0, SNOW.dpr, 0, 0); x.clearRect(0, 0, SNOW.w, SNOW.h);
  const col = dark ? 'rgba(255,255,255,' : 'rgba(120,170,215,'; SNOW.t += 1;
  for (let i = SNOW.f.length - 1; i >= 0; i--) {
    const f = SNOW.f[i]; f.y += f.v * (f.boost || 1); f.a += .012; f.x += Math.sin(f.a) * f.sw * .5; if (f.boost > 1) f.boost *= .992;
    if (f.y > SNOW.h + 10) { if (f.extra) { SNOW.f.splice(i, 1); continue; } Object.assign(f, snowFlake(true)); }
    if (f.x < -10) f.x = SNOW.w + 10; else if (f.x > SNOW.w + 10) f.x = -10;
    if (f.star) {
      x.save(); x.translate(f.x, f.y); x.rotate(f.rot + f.a * .3); x.strokeStyle = col + (dark ? .85 : .7) + ')'; x.lineWidth = 1.1; x.lineCap = 'round'; x.beginPath();
      for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3, cx = Math.cos(an), sy = Math.sin(an); x.moveTo(0, 0); x.lineTo(cx * f.s, sy * f.s); x.moveTo(cx * f.s * .55, sy * f.s * .55); x.lineTo(Math.cos(an + .6) * f.s * .85, Math.sin(an + .6) * f.s * .85); }
      x.stroke(); x.restore();
    } else { x.fillStyle = col + (dark ? .55 + f.s * .12 : .45 + f.s * .12) + ')'; x.beginPath(); x.arc(f.x, f.y, f.s, 0, 6.28); x.fill(); }
  }
  SNOW.raf = requestAnimationFrame(snowDraw);
}
function snowStart() {
  if (SNOW.cv) return; const c = document.createElement('canvas'); c.id = 'snow'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c); SNOW.cv = c; snowSize();
  const n = Math.round(Math.min(70, Math.max(28, SNOW.w * SNOW.h / 14000))); SNOW.f = Array.from({ length: n }, () => snowFlake(false)); SNOW.raf = requestAnimationFrame(snowDraw);
}
function snowStop() { cancelAnimationFrame(SNOW.raf); SNOW.raf = 0; SNOW.cv?.remove(); SNOW.cv = null; SNOW.f = []; }
function festBurst() { if (!SNOW.cv) return; for (let i = 0; i < 70; i++) { const f = snowFlake(true); f.extra = true; f.boost = 2.2; f.y = -Math.random() * 120; SNOW.f.push(f); } }
addEventListener('resize', () => snowSize());
document.addEventListener('visibilitychange', () => { if (!SNOW.cv) return; if (document.hidden) { cancelAnimationFrame(SNOW.raf); SNOW.raf = 0; } else if (!SNOW.raf) SNOW.raf = requestAnimationFrame(snowDraw); });
function festSync() {
  const on = festOn(); document.documentElement.toggleAttribute('data-fest', on); festIcons(on);
  if (snowOn()) snowStart(); else snowStop();
}
// ---- okraski
const garland = () => festOn() ? '<div class="garland" aria-hidden="true"></div>' : '';
const treeSvg = (cls = 'ftree') => `<svg class="${cls}" viewBox="0 0 120 150" aria-hidden="true"><path d="M60 8 L60 8" /><polygon points="60,10 100,62 82,62 110,98 88,98 116,134 4,134 32,98 10,98 38,62 20,62" fill="#16a34a"/><polygon points="60,10 100,62 82,62 110,98 88,98 116,134 60,134" fill="#15803d"/><rect x="52" y="134" width="16" height="14" rx="3" fill="#92400e"/><path d="M30 70 Q60 84 92 66 M24 106 Q60 122 100 102" stroke="#fde68a" stroke-width="2" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>${[[40, 74, '#ef4444'], [62, 80, '#facc15'], [84, 70, '#60a5fa'], [32, 108, '#facc15'], [54, 116, '#ef4444'], [76, 114, '#a78bfa'], [96, 104, '#ef4444'], [60, 48, '#60a5fa'], [48, 92, '#f472b6'], [74, 92, '#facc15']].map(([x, y, c], i) => `<circle class="twk" style="animation-delay:${(i * .37 % 1.6).toFixed(2)}s" cx="${x}" cy="${y}" r="4.2" fill="${c}"/>`).join('')}<path class="fstar" d="M60 0l3.5 7.6 8.3.9-6.2 5.6 1.8 8.2L60 18.1l-7.4 4.2 1.8-8.2-6.2-5.6 8.3-.9z" fill="#fbbf24"/></svg>`;
const fireworks = () => { const d = new Date(); return (d.getMonth() === 11 && d.getDate() >= 31) || d.getMonth() === 0; };
function sceneSvg() {
  const st = [[20, 18], [48, 40], [76, 12], [110, 30], [140, 14], [172, 44], [200, 22], [232, 10], [256, 48], [330, 70], [346, 24], [190, 64], [60, 66], [124, 58], [222, 76], [12, 52]];
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><polygon points="0,-34 13,-12 7,-12 17,4 -17,4 -7,-12 -13,-12" fill="#0f5132"/><polygon points="0,-34 6,-23 2,-21 0,-24 -3,-21 -6,-23" fill="#fff"/><polygon points="-9,-12 -3,-14 3,-12 9,-12 6,-9 -6,-9" fill="#fff" opacity=".9"/><rect x="-2" y="4" width="4" height="5" fill="#3f2a1d"/></g>`;
  const house = (x, y, w, h, c) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="${h}" fill="${c}"/><polygon points="${-4},1 ${w / 2},${-h * .7} ${w + 4},1" fill="#7f1d1d"/><path d="M${-5} 2 L${w / 2} ${-h * .7 - 2} L${w + 5} 2 L${w + 2} 3 Q${w / 2} ${-h * .5} ${-2} 3Z" fill="#fff"/><rect x="${w * .62}" y="${-h * .55}" width="5" height="9" fill="#57534e"/><rect x="${w * .62 - 1}" y="${-h * .55 - 2}" width="7" height="3" rx="1" fill="#fff"/><rect class="win" x="${w * .18}" y="${h * .25}" width="${w * .24}" height="${h * .3}" rx="1" fill="#fcd34d"/><rect class="win w2" x="${w * .58}" y="${h * .25}" width="${w * .24}" height="${h * .3}" rx="1" fill="#fcd34d"/><rect x="${w * .4}" y="${h * .62}" width="${w * .2}" height="${h * .38}" fill="#422006"/></g>`;
  const deer = x => `<g transform="translate(${x} 0)"><path d="M0 0 q6 -3 12 0 l2 -4 l2 1 l-2 4 q2 2 0 4 l-2 0 l1 6 h-1.6 l-1.4 -5 h-6 l-1.4 5 h-1.6 l1 -6 q-2 -2 0 -5z M13 -4 l-1 -4 M15 -4 l2 -4 M13 -7 l-2 -1 M16 -7 l2 -1" fill="#c08552" stroke="#e7c9a0" stroke-width=".8" stroke-linecap="round"/></g>`;
  const fw = fireworks() ? [[70, 34, '#f472b6', 0], [250, 28, '#facc15', .9], [160, 22, '#60a5fa', 1.7], [320, 46, '#34d399', 2.4]].map(([x, y, c, dl]) => `<g class="fw" style="animation-delay:${dl}s;transform-origin:${x}px ${y}px">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${x + Math.cos(a) * 4}" y1="${y + Math.sin(a) * 4}" x2="${x + Math.cos(a) * 15}" y2="${y + Math.sin(a) * 15}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/></g>`).join('') : '';
  return `<svg class="scene" viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1730"/><stop offset=".55" stop-color="#1d3b63"/><stop offset="1" stop-color="#3f6b8f"/></linearGradient><radialGradient id="fmoon"><stop offset="0" stop-color="#fef9c3" stop-opacity=".55"/><stop offset="1" stop-color="#fef9c3" stop-opacity="0"/></radialGradient></defs>
  <rect width="360" height="180" fill="url(#fsky)"/>
  ${st.map(([x, y], i) => `<circle class="twk" style="animation-delay:${(i * .41 % 1.6).toFixed(2)}s" cx="${x}" cy="${y}" r="${i % 3 ? 1 : 1.6}" fill="#fff"/>`).join('')}
  <circle cx="302" cy="40" r="34" fill="url(#fmoon)"/><circle cx="302" cy="40" r="14" fill="#fef3c7"/><circle cx="297" cy="36" r="3" fill="#fde68a" opacity=".7"/><circle cx="307" cy="45" r="2" fill="#fde68a" opacity=".7"/>
  ${fw}
  <g class="sleigh"><g transform="translate(0 0)">${deer(54)}${deer(36)}${deer(18)}<circle cx="68.5" cy="1.5" r="1.8" fill="#ef4444"/><path d="M18 2 L-2 6 M36 2 L-2 6 M54 2 L-2 6" stroke="#fbbf24" stroke-width=".6"/><path d="M-26 0 h20 q6 0 6 6 v2 h-24 q-6 0 -6 -6z" fill="#dc2626"/><path d="M-30 10 h28 q4 0 6 -3" stroke="#fbbf24" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="-18" cy="-4" r="4" fill="#dc2626"/><circle cx="-18" cy="-8" r="2.2" fill="#fff"/><rect x="-24" y="-3" width="7" height="5" rx="1" fill="#16a34a"/></g></g>
  <path d="M0 132 Q50 108 110 122 T230 116 T360 120 V180 H0Z" fill="#b9cde0"/>
  <path d="M0 146 Q70 126 150 140 T300 134 T360 138 V180 H0Z" fill="#dbe7f2"/>
  ${tree(36, 132, 1)}${tree(58, 138, .8)}${tree(318, 128, 1.05)}${tree(340, 136, .75)}${tree(250, 140, .7)}
  ${house(150, 128, 34, 20, '#fef2f2')}${house(196, 134, 26, 16, '#fff7ed')}${house(96, 136, 28, 17, '#f0fdf4')}
  <path d="M0 160 Q90 146 180 156 T360 152 V180 H0Z" fill="#fff"/>
  </svg>`;
}
function festCard() {
  if (!festOn()) return '';
  const t = today(), dd = dayDone(t), nx = nextLesson();
  let big, sub, bar = '';
  if (!hasTT()) {
    const z = hasNB() ? homeNoTT() : null;
    big = z ? `${z.phW} ${z.phW === 1 ? 'fotografija' : z.phW === 2 ? 'fotografiji' : z.phW < 5 && z.phW ? 'fotografije' : 'fotografij'} ta teden` : 'Zimski čas za učenje';
    sub = z ? (z.nx ? `Naslednji rok: ${esc(z.nx.title)} · ${z.nd === 0 ? 'danes' : z.nd === 1 ? 'jutri' : fmtS(z.nx.due)}` : 'Ni prihajajočih rokov.') : 'Vprašaj AI karkoli.';
  } else if (dd.total) {
    const left = dd.total - dd.done;
    big = left ? `Danes ${dd.done} od ${dd.total} ur` : 'Dan je popoln!';
    sub = left ? `Še ${pl(left, 'ura', 'uri', 'ure', 'ur')} do popolnega dne` : 'Vse današnje ure so vpisane.';
    bar = `<div class="fprog"><i style="width:${Math.round(dd.done / dd.total * 100)}%"></i></div>`;
  } else {
    big = 'Danes ni pouka';
    sub = nx ? `Naslednja ura: ${nx.i === 1 ? 'jutri' : fmtS(nx.d)} · ${esc(nx.n?.name || '')}` : 'Uživaj v prostem dnevu.';
  }
  return `<button class="fest" data-a="festBurst" aria-label="${esc(big)}. Tapni, da sneži.">${sceneSvg()}<div class="ftxt"><div class="fbig">${big}</div><div class="fsub">${sub}</div>${bar}</div></button>`;
}
// ---- darilo ob popolnem dnevu
function festGift() {
  if (!festOn() || !U || U.role === 'admin' || S.view !== 'home' || !$('modal').classList.contains('hide')) return;
  const t = today(), dd = dayDone(t); if (!dd.total || dd.done < dd.total || lsg('dn2_gift', '') === t) return;
  lss('dn2_gift', t);
  const cols = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6', '#fff'];
  const o = document.createElement('div'); o.className = 'giftov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Dan je popoln');
  o.innerHTML = `<div class="gconf">${Array.from({ length: 46 }, (_, i) => `<i style="left:${(i * 37 % 100)}%;background:${cols[i % cols.length]};animation-delay:${(.35 + (i % 9) * .07).toFixed(2)}s;--dx:${((i * 53 % 120) - 60)}px;--r:${i * 47 % 360}deg"></i>`).join('')}</div>
    <div class="gbox"><svg viewBox="0 0 120 120" class="gsvg"><g class="grays">${Array.from({ length: 12 }, (_, i) => `<rect x="58" y="-4" width="4" height="26" rx="2" fill="#fde68a" transform="rotate(${i * 30} 60 60)"/>`).join('')}</g>
      <rect x="22" y="56" width="76" height="54" rx="6" fill="#dc2626"/><rect x="54" y="56" width="12" height="54" fill="#fbbf24"/>
      <g class="glid"><rect x="16" y="42" width="88" height="18" rx="5" fill="#ef4444"/><rect x="54" y="42" width="12" height="18" fill="#fcd34d"/><path d="M60 42 C46 22 30 34 44 42 M60 42 C74 22 90 34 76 42" stroke="#fbbf24" stroke-width="6" fill="none" stroke-linecap="round"/></g></svg>
      <h3>Dan je popoln!</h3><p>Vse današnje ure so vpisane. Bravo!</p><button class="btn btn-p" data-a="giftClose">Hvala!</button></div>`;
  document.body.appendChild(o); festBurst(); setTimeout(() => o.classList.add('out'), 5200); setTimeout(() => o.remove(), 5700);
}
function festHello() {
  if (!festOn() || !U || lsg('dn2_festhi_' + festYear(), '') === '1') return;
  setTimeout(() => {
    if (!$('modal').classList.contains('hide') || !U || gate()) return;
    lss('dn2_festhi_' + festYear(), '1'); festBurst();
    modal(`<div class="fhello">${treeSvg('fhtree')}<h3>Praznični čas je tu!</h3><p class="mut">DigitNotes je za praznike okrašen: sneg, lučke, zimska pokrajina s Božičkovimi sanmi, praznična ikona – in presenečenje, ko vpišeš vse ure dneva.</p>
      <button class="btn btn-p" style="width:100%;margin-top:6px" data-a="closeModal">Super, hvala!</button>
      <button class="btn btn-s" style="width:100%;margin-top:8px" data-a="festOff">Izklopi praznični prikaz</button>
      <p class="hint" style="margin-top:12px">Kadar koli ga vklopiš ali izklopiš v Nastavitve → Račun → Videz.</p></div>`);
  }, 700);
}
function festSettings() {
  if (!FEST) return '';
  return `<label class="row" style="justify-content:space-between;gap:12px;padding:14px 0 4px;margin-top:12px;border-top:1px solid var(--line2)"><div><b>Praznični prikaz</b><div class="mut xs">Sneg, lučke, zimska pokrajina in praznična ikona. Vklopljen je od 29. novembra do 6. januarja.</div></div><span class="sw"><input type="checkbox" data-c="festSet" ${festOn() ? 'checked' : ''}><span></span></span></label>
  ${festOn() ? `<label class="row" style="justify-content:space-between;gap:12px;padding:10px 0 0"><div><b>Sneženje</b><div class="mut xs">Izklopi, če te sneg moti ali želiš varčevati z baterijo.</div></div><span class="sw"><input type="checkbox" data-c="snowSet" ${lsg('dn2_snow', '1') !== '0' ? 'checked' : ''}><span></span></span></label>` : ''}`;
}

// ============================================================ TEMA
function setTheme(t) {
  try { localStorage.setItem('dn2_theme', t); } catch { }
  if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#08100e' : '#f2f5f4');
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { let t = 'auto'; try { t = localStorage.getItem('dn2_theme') || 'auto'; } catch { } if (t === 'auto') setTheme('auto'); });

// ============================================================ OCENE
function gradeNum(g) { const m = /^\s*([1-5])\s*([+-])?/.exec(String(g)); return m ? +m[1] + (m[2] === '+' ? .25 : m[2] === '-' ? -.25 : 0) : null; }
function avgOf(list) { const n = list.map(gradeNum).filter(x => x != null); return n.length ? (n.reduce((a, b) => a + b, 0) / n.length).toFixed(2).replace('.', ',') : ''; }
function gradeLegend() { return `<div class="glegend">${GT.map(([v, l, c]) => `<span><i class="gd ${c}"></i>${l}</span>`).join('')}</div>`; }
// vse ocene: pri urah (ls) in vpisane na zavihku Ocene (grades); popravki so vezani na izvirno oceno
function gradeList(nid) {
  const out = [];
  (D.ls || []).forEach(l => { if (l.grade && (!nid || l.nid === nid)) out.push({ id: 'ls:' + l.k, nid: l.nid, grade: l.grade, gtype: l.gtype, date: l.k.split('_')[0], note: l.note || '', k: l.k, src: 'ls' }); });
  (D.grades || []).forEach(g => { if (!g.fix && g.st !== 'plan' && (!nid || g.nid === nid) && (g.st !== 'exp' || gExp())) out.push({ id: 'g:' + g.id, gid: g.id, nid: g.nid, grade: g.grade, gtype: g.gtype, date: g.date, note: g.note || '', src: 'g', exp: g.st === 'exp', h: g.h }); });
  const fx = {}; (D.grades || []).forEach(g => { if (g.fix) fx[g.fix] = g; });
  out.forEach(o => { const f = fx[o.id]; if (f) o.fix = { id: f.id, grade: f.grade, gtype: f.gtype, date: f.date, note: f.note || '' }; });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
const gVals = list => list.flatMap(o => o.fix ? [o.grade, o.fix.grade] : [o.grade]);   // v povprečje štejeta izvirna in popravljena ocena
const gOfType = (list, c) => list.filter(o => gcat(o.gtype) === c);
function gChipX(o, big) { if (o.exp) return `<span class="gc x${big ? ' big' : ''}" title="Pričakovana ocena">${esc(o.grade)}</span>`; return o.fix ? `<span class="gfix" title="Popravljena ocena">${gChip(o)}${gChip({ grade: o.fix.grade, gtype: o.fix.gtype }, big)}</span>` : gChip(o, big); }
const gExp = () => { try { return localStorage.getItem('dn2_gexp') === '1'; } catch { return false; } };
function gradeLegend() { return `<div class="seg gview" role="tablist" aria-label="Prikaz ocen"><button class="${gExp() ? '' : 'on'}" data-a="gView" data-v="0">Ocene</button><button class="${gExp() ? 'on' : ''}" data-a="gView" data-v="1">S pričakovanji</button></div><div class="glegend">${GT.map(([v, l, c]) => `<span><i class="gd ${c}"></i>${l}</span>`).join('')}<span><span class="gfix"><span class="gc u">2</span><span class="gc u">4</span></span>popravljena</span>${gExp() ? '<span><span class="gc x">4</span>pričakovana</span>' : ''}</div>`; }
// ---- napovedana ocenjevanja (st='plan'): pisno → pričakovanje → prava ocena; ustno/drugo → ocena tisto uro
const plans = nid => (D.grades || []).filter(g => (g.st === 'plan' || g.st === 'exp') && (!nid || g.nid === nid)).sort((a, b) => (a.date + (a.h || 0)).localeCompare(b.date + (b.h || 0)));
const planReached = g => g.date < today() || (g.date === today() && (!g.h || nowMin() >= toMin(tm(g.h)[0])));
const gWord = t => ({ p: 'Pisno', u: 'Ustno', d: 'Ocenjevanje' })[gcat(t)];
function planRow(g, showNb) {
  const n = nbOf(g.nid), due = planReached(g);
  const state = g.st === 'exp' ? `<span class="pill">pričakuješ <b>${esc(g.grade)}</b></span>` : due ? `<span class="pill ${gcat(g.gtype) === 'p' ? 'o' : 'r'}">${gcat(g.gtype) === 'p' ? 'vpiši pričakovanje' : 'vpiši oceno'}</span>` : `<span class="pill g">${g.date === today() ? 'danes' : g.date === addD(today(), 1) ? 'jutri' : 'čez ' + Math.round((pd(g.date) - pd(today())) / 864e5) + ' dni'}</span>`;
  return `<button class="it" style="width:100%;text-align:left" data-a="planOpen" data-id="${g.id}">${showNb ? sIc(n, 'sm') : `<span class="gd ${gcat(g.gtype)}" style="width:12px;height:12px"></span>`}<div class="grow"><b class="sm">${showNb ? esc(n?.name || '') + ' · ' : ''}${gWord(g.gtype)}${g.note ? ': ' + esc(g.note) : ''}</b><div class="mut xs">${fmtD(g.date)}${g.h ? ', ' + g.h + '. ura' : ''}</div></div>${state}</button>`;
}
function plansCard(nid) {
  const l = plans(nid).filter(g => g.st === 'exp' || g.date >= addD(today(), -60));
  return `<h2 class="h2">${ic('cal')} Napovedana ocenjevanja<button class="btn btn-s btn-sm r" data-a="planForm" ${nid ? `data-nid="${nid}"` : ''}>${ic('plus', 'ic-s')} Napovej</button></h2>
  ${l.length ? `<div class="card list" style="margin-bottom:6px">${l.map(g => planRow(g, !nid)).join('')}</div>` : `<div class="card empty sm">Ni napovedanih ocenjevanj. Napovej jih, da te aplikacija opomni dan prej in po uri.</div>`}`;
}
function vGrades() {
  const gs = gradeList(), all = avgOf(gVals(gs));
  const nbs = (D.nb || []).slice().sort((a, b) => a.name.localeCompare(b.name));
  return `<div class="h1" style="margin:6px 2px 14px">Ocene</div>
  ${gs.length ? `<div class="card pad gsum"><div><div class="mut sm">Skupno povprečje${gExp() ? ' (s pričakovanji)' : ''}</div><div class="gbig">${all || '–'}</div><div class="mut xs">${pl(gVals(gs).length, 'ocena', 'oceni', 'ocene', 'ocen')} · številčne ocene 1–5</div></div>
    <div class="gsplit">${GT.map(([v, l, c]) => { const x = gOfType(gs, c); return `<div><i class="gd ${c}"></i><b>${avgOf(gVals(x)) || '–'}</b><small>${l.replace(' ocena', '')} · ${gVals(x).length}</small></div>`; }).join('')}</div></div>` : ''}
  ${plansCard()}
  <h2 class="h2">Po predmetih</h2>
  ${nbs.length ? `<div class="gsubj">${nbs.map(n => { const l = gs.filter(o => o.nid === n.id), a = avgOf(gVals(l)); return `<div class="card gsub"><button class="gsubm" data-a="openGrades" data-id="${n.id}">${sIc(n)}<div class="grow" style="min-width:0"><b>${esc(n.name)}</b><div class="gchips">${l.length ? l.map(o => gChipX(o)).join('') : '<span class="mut xs">Še ni ocen</span>'}</div></div><div class="gavg">${a || '–'}<small>povp.</small></div></button><button class="gplus" data-a="gradeForm" data-nid="${n.id}" aria-label="Dodaj oceno – ${esc(n.name)}">${ic('plus')}</button></div>`; }).join('')}</div>`
    : `<div class="card empty">Najprej ustvari zvezke za svoje predmete (Nastavitve → Zvezki).</div>`}
  ${gradeLegend()}`;
}
function vGrade() {
  const n = nbOf(S.gnid); if (!n) { S.view = 'grades'; return vGrades(); }
  const gs = gradeList(n.id).reverse(), a = avgOf(gVals(gs));
  return `<button class="btn btn-s btn-sm" style="margin:4px 0 12px" data-a="go" data-v="grades">${ic('l', 'ic-s')} Ocene</button>
  <div class="row" style="margin-bottom:16px;gap:14px">${sIc(n, 'xl')}<div class="grow"><div class="h1">${esc(n.name)}</div><div class="mut sm">${pl(gVals(gs).length, 'ocena', 'oceni', 'ocene', 'ocen')}${n.teachers?.length ? ' · ' + esc(n.teachers.join(', ')) : ''}</div></div><button class="btn btn-p btn-sm" data-a="gradeForm" data-nid="${n.id}">${ic('plus', 'ic-s')} Ocena</button></div>
  ${plansCard(n.id)}
  ${gs.length ? `<div class="card pad gsum"><div><div class="mut sm">Povprečje${gExp() ? ' (s pričakovanji)' : ''}</div><div class="gbig">${a || '–'}</div></div>
    <div class="gsplit">${GT.map(([v, l, c]) => { const x = gOfType(gs, c); return `<div><i class="gd ${c}"></i><b>${avgOf(gVals(x)) || '–'}</b><small>${l.replace(' ocena', '')} · ${gVals(x).length}</small></div>`; }).join('')}</div></div>
  ${GT.map(([v, l, c]) => { const x = gOfType(gs, c); return x.length ? `<h2 class="h2"><i class="gd ${c}"></i>${{ u: 'Ustne ocene', p: 'Pisne ocene', d: 'Druge ocene' }[c]}</h2><div class="card list">${x.map(o => `<button class="it" style="width:100%;text-align:left" data-a="${o.exp ? 'planOpen' : 'gradeOpen'}" data-id="${o.exp ? o.gid : o.id}">${gChipX(o, true)}<div class="grow"><b class="sm">${fmtD(o.date)}${o.fix ? ' → popravljeno ' + fmtS(o.fix.date) : ''}</b><div class="mut xs">${o.exp ? 'pričakovana ocena' : o.src === 'ls' ? o.k.split('_')[1] + '. ura' : 'vpisano v Ocenah'}${o.note ? ' · ' + esc(o.note.split('\n')[0].slice(0, 80)) : ''}</div></div>${ic('r', 'ic-s')}</button>`).join('')}</div>` : ''; }).join('')}`
  : `<div class="card empty">Za ta predmet še ni ocen.<br><button class="btn btn-p btn-sm" style="margin-top:12px" data-a="gradeForm" data-nid="${n.id}">${ic('plus', 'ic-s')} Dodaj oceno</button></div>`}
  ${gradeLegend()}`;
}
// napoved ocenjevanja
let PF = null;
function planForm(o) {
  PF = { id: o.id || null, nid: o.nid || (D.nb || [])[0]?.id, gtype: o.gtype ? GT.find(x => x[2] === gcat(o.gtype))[0] : 'Pisna', date: o.date || addD(today(), 1), h: o.h || '', note: o.note || '' };
  if (!(D.nb || []).length) return toast('Najprej ustvari zvezke (Nastavitve → Zvezki).', true);
  modal(`${sheetHead(PF.id ? 'Uredi napoved' : 'Napovej ocenjevanje', 'Dan prej in po uri te opomnim.', tile('u_quiz', 355, 78, 'sm'))}
  <div class="field"><label class="lbl" for="pf_n">Predmet</label><select id="pf_n" class="inp" data-c="pfNb">${(D.nb || []).map(n => `<option value="${n.id}" ${n.id === PF.nid ? 'selected' : ''}>${optN(n)}</option>`).join('')}</select></div>
  <div class="field"><label class="lbl">Vrsta</label><div class="gtpick">${GT.map(([v, l, c]) => `<button type="button" class="${c} ${PF.gtype === v ? 'on' : ''}" data-a="pfType" data-v="${v}"><i></i>${v}</button>`).join('')}</div><p class="hint">Pri pisnem lahko po uri vpišeš pričakovano oceno. Pri ustnem in drugem vpišeš dobljeno oceno.</p></div>
  <div class="row"><div class="field grow"><label class="lbl" for="pf_d">Datum</label><input id="pf_d" type="date" class="inp" value="${PF.date}" data-c="pfDate"></div>${hasTT() ? `<div class="field grow"><label class="lbl" for="pf_h">Ura</label><select id="pf_h" class="inp">${pfHours()}</select></div>` : '<input type="hidden" id="pf_h" value="">'}</div>
  <div class="field"><label class="lbl" for="pf_t">Snov (neobvezno)</label><input id="pf_t" class="inp" maxlength="300" placeholder="npr. periodni sistem, ulomki …" value="${esc(PF.note)}"></div>
  <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="pfSave">${PF.id ? 'Shrani' : 'Napovej'}</button></div>`);
}
function pfHours() {
  const d = $('pf_d')?.value || PF.date, nid = $('pf_n')?.value || PF.nid, wd = wdOf(d); let o = '<option value="">— brez ure —</option>', auto = '';
  for (let h = 1; h <= HN(); h++) { const sl = wd <= 4 ? (D.tt || []).find(x => x.d === wd && x.h === h) : null, nm = sl ? (sl.malica ? 'malica' : nbOf(sl.nid)?.name || '') : ''; if (!auto && sl && sl.nid === nid) auto = String(h); o += `<option value="${h}" data-x="${sl?.nid || ''}">${h}. ura${nm ? ' – ' + esc(nm) : ''}</option>`; }
  const sel = String(PF.h || auto); return o.replace(`value="${sel}"`, `value="${sel}" selected`);
}
function planOpen(id) {
  const g = (D.grades || []).find(x => x.id === id); if (!g) return;
  const n = nbOf(g.nid), due = planReached(g), pis = gcat(g.gtype) === 'p';
  modal(`${sheetHead(`${gWord(g.gtype)}${g.note ? ': ' + esc(g.note) : ''}`, `${esc(n?.name || '')} · ${fmtD(g.date)}${g.h ? ', ' + g.h + '. ura' : ''}`, sIc(n, 'sm'))}
  ${g.st === 'exp' ? `<div class="card pad" style="margin-bottom:14px"><div class="row" style="gap:14px"><span class="gc x big">${esc(g.grade)}</span><div class="grow sm"><b>Pričakovana ocena</b><div class="mut xs">Siva ocena se šteje v povprečje le v prikazu »S pričakovanji«. Ko dobiš test nazaj, vpiši pravo oceno.</div></div></div></div>`
    : !due ? `<div class="notice b sm" style="margin-bottom:14px">${ic('info')}<div>Ocenjevanje je napovedano. Dan prej ob 17:00 te opomnim${g.h ? ', po uri pa te vprašam po oceni' : ''}.</div></div>`
    : `<div class="notice ${pis ? 'o' : 'r'} sm" style="margin-bottom:14px">${ic('alert')}<div>${pis ? 'Kako je šlo? Vpiši, koliko pričakuješ – ali pa pravo oceno, če jo že imaš.' : 'Vpiši oceno, ki si jo dobil.'}</div></div>`}
  ${due || g.st === 'exp' ? `<div class="field"><label class="lbl">${pis && g.st !== 'exp' ? 'Ocena ali pričakovanje' : g.st === 'exp' ? 'Prava ocena' : 'Dobljena ocena'}</label><div class="gradepick">${[1, 2, 3, 4, 5].map(x => `<button type="button" data-a="ppPick" data-g="${x}">${x}</button>`).join('')}</div></div>` : ''}
  <div class="row-w" style="justify-content:flex-end">
    ${due && pis && g.st !== 'exp' ? `<button class="btn btn-s" data-a="ppSave" data-id="${g.id}" data-st="exp">Shrani kot pričakovanje</button>` : ''}
    ${g.st === 'exp' ? `<button class="btn btn-s" data-a="ppSave" data-id="${g.id}" data-st="exp">Spremeni pričakovanje</button>` : ''}
    ${due || g.st === 'exp' ? `<button class="btn btn-p" data-a="ppSave" data-id="${g.id}" data-st="">Shrani oceno</button>` : `<button class="btn btn-s" data-a="planEdit" data-id="${g.id}">${ic('edit', 'ic-s')} Uredi</button>`}
    <button class="btn btn-d btn-i" data-a="gfDel" data-id="${g.id}" aria-label="Izbriši">${ic('trash', 'ic-s')}</button>
  </div>`);
  PP = { g: null };
}
let PP = { g: null };
// obrazec: nova ocena, urejanje ali popravek
let GF = null;
function gradeForm(o) {
  GF = { nid: o.nid, id: o.id || null, fix: o.fix || null, grade: o.grade || '', gtype: o.gtype ? GT.find(x => x[2] === gcat(o.gtype))[0] : 'Ustna', date: o.date || today(), note: o.note || '', old: o.old || null };
  const n = nbOf(GF.nid);
  modal(`${sheetHead(GF.fix ? 'Popravi oceno' : GF.id ? 'Uredi oceno' : 'Nova ocena', esc(n?.name || ''), sIc(n, 'sm'))}
  ${GF.fix ? `<div class="notice b sm" style="margin-bottom:14px">${ic('info')}<div>Popravljaš oceno <b>${esc(GF.old)}</b>. Stara ocena ostane (manjša), v povprečje se štejeta obe. Vsako oceno lahko popraviš samo enkrat.</div></div>` : ''}
  <div class="field"><label class="lbl">Ocena</label><div class="gradepick">${[1, 2, 3, 4, 5].map(g => `<button type="button" class="${String(GF.grade) === String(g) ? 'on' : ''}" data-a="gfPick" data-g="${g}">${g}</button>`).join('')}</div></div>
  <div class="field"><label class="lbl">Vrsta ocene</label><div class="gtpick">${GT.map(([v, l, c]) => `<button type="button" class="${c} ${GF.gtype === v ? 'on' : ''}" data-a="gfType" data-v="${v}"><i></i>${v}</button>`).join('')}</div></div>
  <div class="row"><div class="field grow"><label class="lbl" for="gf_d">Datum</label><input id="gf_d" type="date" class="inp" value="${GF.date}" max="${today()}"></div></div>
  <div class="field"><label class="lbl" for="gf_n">Opomba (neobvezno)</label><input id="gf_n" class="inp" maxlength="300" placeholder="npr. kontrolna naloga, spraševanje …" value="${esc(GF.note)}"></div>
  <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="gfSave">${GF.fix ? 'Shrani popravek' : 'Shrani'}</button></div>`);
}
function gradeOpen(id) {
  const o = gradeList().find(x => x.id === id); if (!o) return;
  const n = nbOf(o.nid);
  modal(`${sheetHead('Ocena', esc(n?.name || ''), sIc(n, 'sm'))}
  <div class="card pad" style="margin-bottom:14px"><div class="row" style="gap:16px">${gChipX(o, true)}<div class="grow"><b>${gLabel(o.gtype)}</b><div class="mut sm">${fmtD(o.date)}${o.src === 'ls' ? ', ' + o.k.split('_')[1] + '. ura' : ''}</div>${o.note ? `<div class="sm" style="margin-top:4px">${esc(o.note)}</div>` : ''}</div></div>
  ${o.fix ? `<div class="row" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line2)"><div class="grow sm"><b>Popravljena ocena: ${esc(o.fix.grade)}</b><div class="mut xs">${fmtD(o.fix.date)}${o.fix.note ? ' · ' + esc(o.fix.note) : ''}</div></div><button class="btn btn-s btn-sm" data-a="gfDel" data-id="${o.fix.id}" data-fix="1">${ic('trash', 'ic-s')} Odstrani popravek</button></div>` : ''}</div>
  <div class="row-w" style="justify-content:flex-end">
    ${!o.fix ? `<button class="btn btn-p" data-a="gfFix" data-id="${o.id}">${ic('edit', 'ic-s')} Popravi oceno</button>` : ''}
    ${o.src === 'ls' ? `<button class="btn btn-s" data-a="openLesson" data-d="${o.k.split('_')[0]}" data-h="${o.k.split('_')[1]}">Odpri uro</button>` : `<button class="btn btn-s" data-a="gfEdit" data-id="${o.id}">Uredi</button><button class="btn btn-d" data-a="gfDel" data-id="${o.gid}">${ic('trash', 'ic-s')} Izbriši</button>`}
  </div>`);
}

// ============================================================ OBVESTILA
let IBOPEN = false, IBSEL = null;
function openInbox() { IBOPEN = true; IBSEL = null; renderInbox(); }
function renderInbox() {
  const list = D.inbox || [];
  if (IBSEL) { const m = list.find(x => x.id === IBSEL); if (m) return modal(`${sheetHead(esc(m.title), fmtT(m.t))}<p style="white-space:pre-wrap;margin-bottom:18px">${esc(m.text)}</p><div class="row" style="justify-content:space-between"><button class="btn btn-s" data-a="ibBack">${ic('l', 'ic-s')} Nazaj</button><button class="btn btn-d" data-a="ibDel" data-id="${m.id}">${ic('trash', 'ic-s')} Izbriši</button></div>`, { onClose: () => IBOPEN = false }); }
  modal(`${sheetHead('Obvestila')}${list.length ? `<div class="card list">${list.map(m => `<button class="it" style="width:100%;text-align:left;${m.read ? '' : 'background:var(--g50)'}" data-a="ibRead" data-id="${m.id}"><span style="width:9px;height:9px;border-radius:50%;flex-shrink:0;background:${m.read ? 'transparent' : 'var(--g500)'}"></span><div class="grow" style="min-width:0"><b class="sm" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.title)}</b><div class="mut xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.text)}</div><div class="mut xs">${fmtT(m.t)}</div></div></button>`).join('')}</div>${list.some(m => !m.read) ? `<button class="btn btn-s btn-sm" style="margin-top:12px" data-a="ibAll">${ic('check', 'ic-s')} Označi vse kot prebrano</button>` : ''}` : '<div class="empty">Nimaš obvestil.</div>'}`, { onClose: () => IBOPEN = false });
}
let POLL = null;
function startPolling() { stopPolling(); POLL = setInterval(pollInbox, 60000); }
// čas uporabe za statistiko (samo, ko je aplikacija odprta in vidna; brez vsebine)
setInterval(() => { if (TOK && U?.role === 'user' && document.visibilityState === 'visible' && API) fetch(API + '/ping', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOK }, body: '{}' }).catch(() => { }); }, 60000);
function stopPolling() { if (POLL) clearInterval(POLL); POLL = null; }
async function pollInbox() {
  if (document.hidden || !U || U.role === 'admin') return;
  try { const r = await api('/inbox'), before = (D.inbox || []).filter(m => !m.read).length; D.inbox = r.inbox; const un = r.inbox.filter(m => !m.read).length; if (un > before) toast('Novo obvestilo: ' + r.inbox.find(m => !m.read).title); if (un !== before && $('modal').classList.contains('hide')) render(); else if (IBOPEN) renderInbox(); setBadge(un); } catch { }
}
function setBadge(n) { try { if (navigator.setAppBadge) n ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } catch { } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && U && U.role !== 'admin') { pollInbox(); if (S.view === 'home' || S.view === 'sched') render(); } });
navigator.serviceWorker?.addEventListener('message', e => { if (e.data === 'push') pollInbox(); });

// ============================================================ PUSH
const b64u2buf = x => { const p = '='.repeat((4 - x.length % 4) % 4), b = atob((x + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && (!isIOS() || isApp());
let PUSHERR = '';
async function pushSync(ask) {
  if (!pushSupported() || !CFG.vapid || U?.role === 'demo') return;
  if (Notification.permission !== 'granted') { if (!ask) return; const r = await Notification.requestPermission(); if (r !== 'granted') { toast('Obvestila niso dovoljena. Vklopiš jih v nastavitvah naprave.', true); render(); return; } }
  try {
    const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
    if (sub) { const cur = new Uint8Array(sub.options.applicationServerKey || []), want = b64u2buf(CFG.vapid); if (cur.length !== want.length || cur.some((v, i) => v !== want[i])) { await sub.unsubscribe(); sub = null; } }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u2buf(CFG.vapid) });
    const r = await api('/push/sub', { sub: sub.toJSON() }); localStorage.setItem('dn2_push', r.id); PUSHERR = '';
    if (ask) { toast('Obvestila so vklopljena.'); render(); }
  } catch (e) { PUSHERR = (e.name || '') + ' ' + (e.message || ''); if (ask) toast('Vklop obvestil ni uspel: ' + e.message, true); }
}
function notifCard() {
  if (!pushSupported() || !CFG.vapid || U?.role === 'demo' || Notification.permission !== 'default' || localStorage.getItem('dn2_nonotif')) return '';
  return `<div class="notice g" style="margin-bottom:14px">${ic('bell')}<div class="grow sm"><b>Vklopi obvestila</b><br>Opomnik ob koncu ure, roki in sporočila – tudi ko je aplikacija zaprta.</div><div class="row" style="flex-direction:column;gap:6px"><button class="btn btn-p btn-sm" data-a="pushOn">Vklopi</button><button class="linkbtn xs" data-a="noNotif">Ne zdaj</button></div></div>`;
}

// ============================================================ NASTAVITVE
function vSet() {
  const tabs = U.role === 'admin' ? [['ac', 'Račun', 'user']] : [['nb', 'Zvezki', 'book'], ['tt', 'Urnik', 'cal'], ['ac', 'Račun', 'user'], ['pr', 'Zasebnost', 'shield']].filter(([k]) => (k !== 'nb' || hasNB()) && (k !== 'tt' || hasTT()));
  if (!tabs.find(t => t[0] === S.tab)) S.tab = tabs[0][0];
  const demoN = U.role === 'demo' ? `<div class="notice b sm" style="margin:6px 0 12px">${ic('eye')}<div><b>DEMO račun.</b> Brisanja računa, izvoza, gesla in e-pošte tu ni mogoče spreminjati. Za izhod tapni »Odjava« ali »Nazaj na admin«.</div></div>` : '';
  return `<div class="h1" style="margin:6px 0 12px">Nastavitve</div>${demoN}<div class="row" style="gap:8px;overflow-x:auto;margin-bottom:16px">${tabs.map(([k, l, i]) => `<button class="btn btn-sm ${S.tab === k ? 'btn-k' : 'btn-s'}" data-a="setTab" data-t="${k}">${ic(i, 'ic-s')} ${l}</button>`).join('')}</div>` + ({ nb: setNb, tt: setTt, ac: setAc, pr: setPr }[S.tab])();
}
function setNb() {
  const l = D.nb || [];
  return `<div class="row" style="margin-bottom:10px"><b class="grow">Moji zvezki ${PL().nb != null && U.role === 'user' ? `<span class="mut sm">(${l.length}/${PL().nb})</span>` : ''}</b><button class="btn btn-p btn-sm" data-a="nbForm">${ic('plus', 'ic-s')} Dodaj</button></div>
  ${l.length ? `<div class="card list">${l.map(n => `<div class="it">${sIc(n, 'sm')}<div class="grow"><b>${esc(n.name)}</b><div class="mut xs">${esc(n.teachers.join(', '))}</div></div><button class="btn btn-s btn-i" data-a="nbForm" data-id="${n.id}" aria-label="Uredi">${ic('edit', 'ic-s')}</button><button class="btn btn-d btn-i" data-a="delNb" data-id="${n.id}" aria-label="Izbriši">${ic('trash', 'ic-s')}</button></div>`).join('')}</div>` : '<div class="card empty">Ni zvezkov.</div>'}`;
}
let NF = { i: 'book', c: 6 };
function nfPicker() { return `<div id="nfp"><div class="row" style="gap:14px;margin-bottom:10px">${sIc({ emoji: `i:${NF.i}:${NF.c}` }, 'lg')}<div class="cpick">${HUES.map(([h, sa], i) => `<button type="button" class="${NF.c === i ? 'on' : ''}" style="--h:${h};--s:${sa}%" data-a="nfC" data-c="${i}" aria-label="Barva ${i + 1}"></button>`).join('')}</div></div><div class="ipick">${SUBJ.map(k => `<button type="button" class="${NF.i === k ? 'on' : ''}" data-a="nfIc" data-i="${k}" aria-label="${k}">${ic('s_' + k)}</button>`).join('')}</div></div>`; }
function nbForm(id) {
  const n = id ? nbOf(id) : {};
  modal(`${sheetHead(id ? 'Uredi zvezek' : 'Nov zvezek')}
  <div class="field"><label class="lbl" for="nf_n">Predmet / ime zvezka</label><input id="nf_n" class="inp" maxlength="60" value="${esc(n.name || '')}" placeholder="npr. Matematika" autofocus></div>
  <div class="field"><label class="lbl">Ikona in barva</label>${(() => { const o = subjOf(n.name ? n : { emoji: '', id: 'x', name: 'x' }); NF = { i: o.i || 'book', c: n.name ? o.c : SUBJ_C.book, cm: !!n.name }; return nfPicker(); })()}<input type="hidden" id="nf_e"></div>
  <div class="field"><label class="lbl" for="nf_t">Učitelji (ločeni z vejico)</label><input id="nf_t" class="inp" maxlength="300" value="${esc((n.teachers || []).join(', '))}" placeholder="npr. Novak, Kovač"><p class="hint">Vpiši samo priimek ali kratico – dovolj je za izbiro v urniku.</p></div>
  <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="nbSave" data-id="${id || ''}">Shrani</button></div>`);
}
function setTt() {
  const opts = cur => `<option value="">— prosto —</option><option value="M" ${cur === 'M' ? 'selected' : ''}>Malica</option>` + (D.nb || []).flatMap(n => n.teachers.map(t => { const v = n.id + '|' + t; return `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${optN(n)} – ${esc(t)}</option>`; })).join('');
  let rows = ''; for (let h = 1; h <= HN(); h++) { rows += `<tr><td class="h">${h}.</td>`; for (let d = 0; d < 5; d++) { const s = (D.tt || []).find(x => x.d === d && x.h === h), cur = !s ? '' : s.malica ? 'M' : s.nid + '|' + s.teacher; rows += `<td><select class="inp" data-c="ttSet" data-d="${d}" data-h="${h}" aria-label="${DAYS[d]} ${h}. ura">${opts(cur)}</select></td>`; } rows += '</tr>'; }
  let times = ''; for (let h = 1; h <= HN(); h++) { const t = tm(h); times += `<div class="row" style="margin-bottom:6px"><b style="width:26px;color:var(--mut2)">${h}.</b><input type="time" class="inp" style="width:auto" value="${t[0]}" data-c="timeSet" data-h="${h}" data-k="s"><span class="mut">–</span><input type="time" class="inp" style="width:auto" value="${t[1]}" data-c="timeSet" data-h="${h}" data-k="e"></div>`; }
  const off = (D.off || []).slice().sort();
  return `${!(D.nb || []).length ? '<div class="notice o sm" style="margin-bottom:12px">' + ic('info') + '<div>Najprej ustvari zvezke – v urniku izbiraš med njimi.</div></div>' : ''}
  <div class="card pad" style="margin-bottom:18px"><label class="row" style="justify-content:space-between;gap:12px"><div><b>Urnik je vklopljen</b><div class="mut xs">Izklopi ga med počitnicami ali če ne hodiš v šolo. Ko je izklopljen, ni opomnikov ob koncu ur in dnevi se ne štejejo v neaktivnost.</div></div><span class="sw"><input type="checkbox" data-c="setOpt" data-k="ttOff" data-inv="1" ${U.ttOff ? '' : 'checked'}><span></span></span></label></div>
  <b>Tedenski urnik</b><p class="mut sm" style="margin-bottom:8px">Za vsako uro izberi predmet in učitelja. Privzeto ima dan 9 ur – po potrebi dodaj še dodatne.</p>
  <div class="card ttwrap" style="padding:6px;margin-bottom:22px"><table class="tt"><thead><tr><th></th>${DAYS.map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table><div class="row" style="justify-content:center;gap:8px;padding:8px">${HN() < 14 ? `<button class="btn btn-s btn-sm" data-a="hoursSet" data-n="${HN() + 1}">${ic('plus', 'ic-s')} Dodaj ${HN() + 1}. uro</button>` : ''}${HN() > 9 ? `<button class="btn btn-s btn-sm" data-a="hoursSet" data-n="${HN() - 1}">${ic('x', 'ic-s')} Odstrani ${HN()}. uro</button>` : ''}</div></div>
  <b>Čas ur</b><p class="mut sm" style="margin-bottom:8px">Ko se ura konča in ni vpisana, se obarva rdeče. Prilagodi čase svoji šoli.</p>
  <div class="card pad" style="margin-bottom:22px">${times}<button class="btn btn-s btn-sm" style="margin-top:6px" data-a="timesReset">Privzeti časi</button></div>
  <b>Prosti dnevi</b><p class="mut sm" style="margin-bottom:8px">Počitnice, ekskurzije … Takrat aplikacija ne zahteva vpisa ur.</p>
  <div class="card pad"><div class="row-w" style="align-items:flex-end"><div><label class="lbl" for="of1">Od</label><input id="of1" type="date" class="inp"></div><div><label class="lbl" for="of2">Do</label><input id="of2" type="date" class="inp"></div><button class="btn btn-p" data-a="offAdd">Dodaj</button></div>
  <div class="row-w" style="margin-top:12px">${off.map(d => `<span class="tag">${fmtS(d)}<button data-a="offDel" data-d="${d}" aria-label="Odstrani">${ic('x', 'ic-s')}</button></span>`).join('') || '<span class="mut sm">Ni prostih dni.</span>'}</div></div>`;
}
function setAc() {
  const perm = 'Notification' in window ? Notification.permission : 'ni podprto', row = (ok, t) => `<div class="${ok ? 'y' : 'n'}">${ic(ok ? 'check' : 'x', 'ic-s')}<span>${t}</span></div>`;
  let th = 'auto'; try { th = localStorage.getItem('dn2_theme') || 'auto'; } catch { }
  return `${planCard()}${U.role === 'user' && !hasTT() ? offCard(true) : ''}<div class="card pad" style="margin-bottom:14px"><b>Videz</b><div class="themes" style="margin-top:10px">${[['auto', 'Samodejno', 'linear-gradient(135deg,#f2f5f4 50%,#121c19 50%)'], ['light', 'Svetlo', '#f2f5f4'], ['dark', 'Temno', '#121c19']].map(([k, l, bg]) => `<button class="${th === k ? 'on' : ''}" data-a="theme" data-t="${k}"><span class="sw2" style="background:${bg}"></span>${l}</button>`).join('')}</div><p class="hint">»Samodejno« sledi nastavitvi telefona.</p>${festSettings()}</div>
  <div class="card pad" style="margin-bottom:14px"><b>Profil</b>
    <div class="field" style="margin-top:10px"><label class="lbl" for="ac_n">Ime</label><input id="ac_n" class="inp" maxlength="80" value="${esc(U.name)}"></div>
    <div class="field"><label class="lbl" for="ac_u">Uporabniško ime</label><input id="ac_u" class="inp" maxlength="30" value="${esc(U.username)}" autocapitalize="none"></div>
    <button class="btn btn-p btn-sm" data-a="saveProfile">Shrani</button></div>
  <div class="card pad" style="margin-bottom:14px"><b>E-pošta</b><p class="mut sm">${esc(U.email)}</p>
    <div class="field" style="margin-top:10px"><label class="lbl" for="ac_e">Nov e-poštni naslov</label><input id="ac_e" type="email" class="inp" autocomplete="email"></div>
    <div class="field"><label class="lbl" for="ac_ep">Trenutno geslo</label><input id="ac_ep" type="password" class="inp" autocomplete="current-password"></div><button class="btn btn-s btn-sm" data-a="saveEmail">Spremeni e-pošto</button></div>
  <div class="card pad" style="margin-bottom:14px"><b>Geslo</b>
    <div class="field" style="margin-top:10px"><label class="lbl" for="ac_o">Trenutno geslo</label><input id="ac_o" type="password" class="inp" autocomplete="current-password"></div>
    <div class="field"><label class="lbl" for="ac_p">Novo geslo (vsaj 8 znakov)</label><input id="ac_p" type="password" class="inp" autocomplete="new-password"></div><button class="btn btn-s btn-sm" data-a="savePw">Spremeni geslo</button>
    <p class="hint">Ob spremembi gesla se odjaviš z vseh drugih naprav.</p></div>
  ${U.role !== 'admin' ? `<div class="card pad" style="margin-bottom:14px"><b>Obvestila</b>
    <label class="row" style="justify-content:space-between;padding:12px 0"><span class="sm">Opomnik ob koncu vsake ure<br><span class="mut xs">Opomnike za roke in sporočila administratorja prejemaš vedno.</span></span><span class="sw"><input type="checkbox" data-c="setOpt" data-k="remind" ${U.remind ? 'checked' : ''}><span></span></span></label>
    <label class="row" style="justify-content:space-between;padding:12px 0;border-top:1px solid var(--line2)"><span class="sm">Obvestila o storitvi po e-pošti<br><span class="mut xs">Kode za geslo prejmeš vedno.</span></span><span class="sw"><input type="checkbox" data-c="setOpt" data-k="emailOpt" ${U.emailOpt ? 'checked' : ''}><span></span></span></label>
    ${U.ai.on ? `<label class="row" style="justify-content:space-between;padding:12px 0;border-top:1px solid var(--line2)"><span class="sm">AI pomočnik (privolitev)</span><span class="sw"><input type="checkbox" data-c="setOpt" data-k="aiConsent" ${U.ai.consent ? 'checked' : ''}><span></span></span></label>` : ''}
    <div class="diag" style="margin:10px 0;padding:10px;border-radius:12px;background:var(--fill);border:1px solid var(--line)"><div class="b xs" style="color:var(--ink2)">Stanje obvestil na tej napravi</div>
      ${row(isApp() || !isIOS(), isApp() ? 'Aplikacija je nameščena' : isIOS() ? 'Na iPhonu jo moraš dodati na domači zaslon' : 'Brskalnik')}${row(perm === 'granted', 'Dovoljenje: ' + perm)}${row(!!navigator.serviceWorker?.controller, 'Service worker aktiven')}${row(!!localStorage.getItem('dn2_push'), 'Naprava prijavljena za push')}${PUSHERR ? `<div class="n xs">${esc(PUSHERR)}</div>` : ''}</div>
    <div class="row-w">${perm !== 'granted' ? `<button class="btn btn-p btn-sm" data-a="pushOn">${ic('bell', 'ic-s')} Vklopi obvestila</button>` : ''}<button class="btn btn-s btn-sm" data-a="pushTest">Pošlji testno obvestilo</button></div></div>` : ''}
  <button class="btn btn-s btn-w" data-a="logout">${ic('out', 'ic-s')} Odjava</button>
  <p class="mut xs" style="text-align:center;margin-top:12px">DigitNotes ${VER}</p>`;
}
function setPr() {
  return `<div class="card pad" style="margin-bottom:14px"><b>Moji podatki</b><p class="mut sm" style="margin:6px 0 12px">Prenesi kopijo vseh svojih podatkov (profil, urnik, ure, ocene, roki, pogovori z AI, privolitve) in vseh fotografij v datoteki ZIP.</p>
    <button class="btn btn-p btn-sm" data-a="exportData">${ic('dl', 'ic-s')} Prenesi moje podatke</button><div id="exp_p"></div></div>
  <div class="card pad" style="margin-bottom:14px"><b>Privolitve</b><div class="list" style="margin-top:6px">
    <div class="it" style="padding-left:0"><span class="grow sm">Pogoji uporabe in politika zasebnosti</span><span class="pill g">sprejeto</span></div>
    ${U.parentEmail ? `<div class="it" style="padding-left:0"><span class="grow sm">Privolitev starša (${esc(U.parentEmail)})</span><span class="pill g">dana</span></div>` : ''}
    <div class="it" style="padding-left:0"><span class="grow sm">AI pomočnik</span><span class="pill ${U.ai.consent ? 'g' : ''}">${U.ai.consent ? 'vklopljen' : 'izklopljen'}</span></div>
    <div class="it" style="padding-left:0"><span class="grow sm">Push obvestila</span><span class="pill ${'Notification' in window && Notification.permission === 'granted' ? 'g' : ''}">${'Notification' in window && Notification.permission === 'granted' ? 'dovoljena' : 'niso dovoljena'}</span></div></div>
    <p class="hint">Privolitve spreminjaš v zavihku Račun. Dovoljenje za obvestila prekličeš v nastavitvah naprave.</p></div>
  <div class="card pad" style="margin-bottom:14px"><b>Statistika fokusa</b><p class="mut sm" style="margin:6px 0 12px">Čas učenja s fokus časovnikom (zadnjih 60 dni je vidnih v aplikaciji).</p><button class="btn btn-s btn-sm" data-a="focusDel">${ic('trash', 'ic-s')} Izbriši statistiko fokusa</button></div>
  <div class="card pad" style="margin-bottom:14px"><b>Dokumenti</b><div class="row-w" style="margin-top:10px"><a class="btn btn-s btn-sm" href="${SITE}zasebnost.html" target="_blank" rel="noopener">Politika zasebnosti</a><a class="btn btn-s btn-sm" href="${SITE}pogoji.html" target="_blank" rel="noopener">Pogoji uporabe</a></div>
    <p class="hint">Vprašanja o zasebnosti: <a href="mailto:${esc(window.DN_CONTACT || '')}">${esc(window.DN_CONTACT || '')}</a>. Pritožbo lahko vložiš tudi pri Informacijskem pooblaščencu RS (ip-rs.si).</p></div>
  <div class="card pad" style="border-color:var(--red200)"><b style="color:var(--red600)">Izbriši račun</b><p class="mut sm" style="margin:6px 0 12px">Račun in vsi podatki (zvezki, fotografije, ocene, pogovori) bodo <b>takoj in trajno izbrisani</b>. Tega ni mogoče razveljaviti.</p>
    <div class="field"><label class="lbl" for="del_p">Za potrditev vpiši geslo</label><input id="del_p" type="password" class="inp" autocomplete="current-password"></div><button class="btn btn-d btn-sm" data-a="deleteMe">${ic('trash', 'ic-s')} Trajno izbriši račun</button></div>`;
}
// ---- izvoz podatkov v ZIP (lasten zapis ZIP brez zunanjih knjižnic)
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(files) {
  const te = new TextEncoder(), parts = [], cen = []; let off = 0;
  const nd = new Date(), dtime = (nd.getHours() << 11) | (nd.getMinutes() << 5) | (nd.getSeconds() >> 1), ddate = ((nd.getFullYear() - 1980) << 9) | ((nd.getMonth() + 1) << 5) | nd.getDate();
  for (const f of files) {
    const name = te.encode(f.name), data = typeof f.data === 'string' ? te.encode(f.data) : f.data, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(10, dtime, true); h.setUint16(12, ddate, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(12, dtime, true); c.setUint16(14, ddate, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    cen.push(new Uint8Array(c.buffer), name); off += 30 + name.length + data.length;
  }
  const cs = cen.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
async function exportData() {
  const box = $('exp_p'); box.innerHTML = '<div class="prog"><i id="exp_i" style="width:5%"></i></div><p class="sm" id="exp_t">Pripravljam …</p>';
  try {
    const d = await api('/me/export'), files = [{ name: 'podatki.json', data: JSON.stringify(d, null, 2) }], nbn = {}; (d.nb || []).forEach(n => nbn[n.id] = nodia(n.name).replace(/\W+/g, '_'));
    files.push({ name: 'PREBERI.txt', data: 'Izvoz podatkov DigitNotes (' + d.exportedAt + ')\r\n\r\npodatki.json – vsi tvoji podatki v strojno berljivi obliki (JSON)\r\nfotografije/ – vse fotografije zapiskov po zvezkih\r\n' });
    let i = 0; for (const p of d.ph) { i++; try { files.push({ name: `fotografije/${nbn[p.nid] || 'zvezek'}/${p.date || ''}_${p.id}.jpg`, data: await photoBytes(p.id) }); } catch { } const b = $('exp_i'), t = $('exp_t'); if (b) b.style.width = (5 + i / d.ph.length * 90) + '%'; if (t) t.textContent = `Fotografije ${i}/${d.ph.length}`; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(zip(files)); a.download = `DigitNotes_${U.username}_${today()}.zip`; a.click();
    box.innerHTML = '<p class="sm" style="color:var(--g700);margin-top:8px">✓ Datoteka je prenesena.</p>';
  } catch (e) { box.innerHTML = `<div class="err" style="margin-top:8px">${esc(e.message)}</div>`; }
}

// ============================================================ ROKI
function itemForm(id) {
  const it = id ? (D.items || []).find(x => x.id === id) : { kind: 'test', due: addD(today(), 1) };
  modal(`${sheetHead(id ? 'Uredi rok' : 'Nov rok', 'Dan prej ob 17:00 dobiš opomnik.')}
  <div class="field"><div class="seg">${[['test', 'Test'], ['hw', 'Naloga'], ['other', 'Drugo']].map(([k, l]) => `<button type="button" class="${it.kind === k ? 'on' : ''}" data-a="itKind" data-k="${k}">${l}</button>`).join('')}</div><input type="hidden" id="it_k" value="${it.kind}"></div>
  <div class="field"><label class="lbl" for="it_t">Opis</label><input id="it_t" class="inp" maxlength="200" value="${esc(it.title || '')}" placeholder="npr. Test iz kvadratne funkcije" autofocus></div>
  <div class="row"><div class="field grow"><label class="lbl" for="it_n">Predmet</label><select id="it_n" class="inp"><option value="">—</option>${(D.nb || []).map(n => `<option value="${n.id}" ${it.nid === n.id ? 'selected' : ''}>${optN(n)}</option>`).join('')}</select></div><div class="field"><label class="lbl" for="it_d">Datum</label><input id="it_d" type="date" class="inp" value="${it.due}"></div></div>
  <div class="row" style="justify-content:space-between">${id ? `<button class="btn btn-d" data-a="itDel" data-id="${id}">${ic('trash', 'ic-s')}</button>` : '<span></span>'}<button class="btn btn-p" data-a="itSave" data-id="${id || ''}">Shrani</button></div>`);
}

// ============================================================ ADMINISTRATOR
async function loadAdmin() { const [u, s, st, m, us, ins] = await Promise.all([api('/admin/users'), api('/admin/sent'), api('/admin/stats'), api('/admin/maint'), api('/admin/usage?days=' + (A.usage?.days || 30)).catch(() => null), api('/admin/ins').catch(() => ({ ins: [], url: '' }))]); A.insL = ins.ins || []; A.insUrl = ins.url || ''; A.users = u.users; A.seats = u.seats; A.plans = u.plans; A.sent = s.sent; A.stats = st; A.maint = m; A.usage = us; }
const mb = b => (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
const since = t => { if (!t) return 'nikoli'; const d = Math.floor((Date.now() - t) / 864e5); return d < 1 ? 'danes' : d === 1 ? 'včeraj' : `pred ${d} dnevi`; };
function vAdmin() {
  const us = A.users.filter(u => u.role === 'user'), se = A.seats || { used: 0, limit: 6, queue: 0 };
  const q = us.filter(u => u.status === 'queued').sort((a, b) => a.queued_at - b.queued_at), inv = us.filter(u => u.status === 'invited');
  const act = us.filter(u => ['active', 'onboard', 'parent'].includes(u.status));
  return `${A.maint?.on ? `<button class="notice o" style="width:100%;text-align:left;margin:6px 0 10px" data-a="go" data-v="asys">${ic('alert')}<div class="grow"><b>Vzdrževanje je vklopljeno.</b> Uporabniki se ne morejo prijaviti. Tapni za upravljanje.</div></button>` : ''}<div class="row" style="margin:6px 0 10px"><div class="h1 grow">Uporabniki</div><button class="btn btn-p btn-sm" data-a="userForm">${ic('plus', 'ic-s')} Dodaj</button></div>
  <div class="card pad seatcard"><div class="row"><div class="grow"><div class="mut xs">Zasedena mesta v skupini</div><div class="sv">${se.used} <span class="mut" style="font-size:18px">/ ${se.limit}</span></div></div><button class="btn btn-s btn-sm" data-a="seatsEdit">${ic('edit', 'ic-s')} Število mest</button></div>
    <div class="seats">${Array.from({ length: Math.max(se.limit, se.used) }, (_, i) => `<i class="${i < se.used ? (i >= se.limit ? 'over' : 'on') : ''}"></i>`).join('')}</div>
    <div class="mut xs">${se.queue ? `${se.queue} ${se.queue === 1 ? 'čaka' : se.queue === 2 ? 'čakata' : 'čaka'} v vrsti · ko se mesto sprosti, prvi v vrsti samodejno dobi povabilo (12 ur za aktivacijo)` : 'Čakalna vrsta je prazna.'}</div></div>
  ${restoreCards(us)}
  ${q.length ? `<h2 class="h2">${ic('users')} Čakalna vrsta (${q.length})</h2><div class="card list qlist">${q.map((u, i) => `<div class="qrow"><span class="qn">${i + 1}.</span>${userRow(u)}</div>`).join('')}</div>` : ''}
  ${inv.length ? `<h2 class="h2">${ic('send')} Povabljeni (${inv.length})</h2><div class="card list">${inv.map(userRow).join('')}</div>` : ''}
  <h2 class="h2">${ic('user')} Člani skupine (${act.length})</h2>
  ${act.length ? `<div class="card list">${act.map(userRow).join('')}</div>` : '<div class="card empty">Še ni članov. Dodaj uporabnika – po e-pošti dobi povabilo.</div>'}
  <div class="notice b sm" style="margin:14px 0">${ic('shield')}<div>Administrator <b>ne vidi</b> zapiskov, fotografij, ocen in pogovorov uporabnikov – samo podatke o računu in statistiko uporabe.</div></div>`;
}
function statusPill(u) { return u.status === 'queued' ? `<span class="pill">v čakalni vrsti${u.has_pw ? ' · nekdanji član' : ''}</span>` : u.status === 'invited' ? '<span class="pill o">povabljen</span>' : u.status === 'frozen' ? `<span class="pill" style="background:var(--sky50);color:#2563eb">zamrznjen${u.restore_at ? ' · prošnja' : ''}</span>` : u.status === 'deleted' ? '<span class="pill r">izbrisan</span>' : u.status === 'active' && u.inact_warn ? '<span class="pill o">opozorjen (neaktiven)</span>' : u.status === 'active' ? '<span class="pill g">aktiven</span>' : u.status === 'parent' ? '<span class="pill o">čaka starša</span>' : '<span class="pill">še ni potrdil</span>'; }
function restoreCards(us) {
  const req = us.filter(u => u.status === 'frozen'), del = us.filter(u => u.status === 'deleted'), H = 3600000;
  if (!req.length && !del.length) return '';
  return `${req.length ? `<h2 class="h2">${ic('lock')} Zamrznjeni računi (${req.length})</h2><div class="card list" style="margin-bottom:10px">${req.map(u => { const left = Math.max(0, Math.round((u.frozen_at + 170 * H - Date.now()) / H)); return `<div class="it" style="flex-wrap:wrap;align-items:flex-start"><div class="grow" style="min-width:200px"><b>${esc(u.name)}</b> <span class="mut sm">@${esc(u.username)}</span><div class="mut xs">zamrznjen ${fmtT(u.frozen_at)}</div>
    ${u.restore_at ? `<div class="notice b sm" style="margin-top:8px">${ic('info')}<div><b>Prošnja (${fmtT(u.restore_at)}):</b><br>${esc(u.restore_reason || '')}</div></div>` : `<div class="mut xs" style="margin-top:4px">Še ni oddal prošnje · izbris čez ${left} ur</div>`}</div>
    ${u.restore_at ? `<div class="row" style="gap:6px"><button class="btn btn-p btn-sm" data-a="admRestore" data-id="${u.id}">Obnovi</button><button class="btn btn-d btn-sm" data-a="admRestore" data-id="${u.id}" data-ok="0">Zavrni</button></div>` : `<button class="btn btn-s btn-sm" data-a="admRestore" data-id="${u.id}">Obnovi</button>`}</div>`; }).join('')}</div>` : ''}
  ${del.length ? `<h2 class="h2">${ic('trash')} Izbrisani računi (${del.length})</h2><div class="card list" style="margin-bottom:10px">${del.map(u => { const left = Math.max(0, Math.ceil((u.deleted_at + 10 * 864e5 - Date.now()) / 864e5)); return `<div class="it"><div class="grow"><b>${esc(u.name)}</b> <span class="mut sm">@${esc(u.username)}</span><div class="mut xs">izbrisan ${fmtT(u.deleted_at)} · trajni izbris čez ${left} ${left === 1 ? 'dan' : left === 2 ? 'dneva' : 'dni'}</div></div><button class="btn btn-s btn-sm" data-a="admRestore" data-id="${u.id}">${ic('rot', 'ic-s')} Obnovi</button></div>`; }).join('')}</div>` : ''}`;
}
function userForm(id) {
  const u = id ? A.users.find(x => x.id === id) : { plan: 'mini_sola' }, se = A.seats || {};
  UF = { plan: u.plan || 'mini_sola' };
  modal(`${sheetHead(id ? 'Uredi uporabnika' : 'Nov uporabnik', id ? '' : (se.used >= se.limit ? `Vsa mesta (${se.limit}) so zasedena – uporabnik bo uvrščen v čakalno vrsto.` : 'Uporabnik po e-pošti dobi povabilo in si sam izbere uporabniško ime in geslo.'))}
  <div class="field"><label class="lbl" for="uf_n">Ime in priimek</label><input id="uf_n" class="inp" value="${esc(u.name || '')}" autofocus></div>
  <div class="field"><label class="lbl" for="uf_e">E-pošta</label><input id="uf_e" type="email" class="inp" value="${esc(u.email || '')}"></div>
  ${id && u.username ? `<div class="field"><label class="lbl" for="uf_u">Uporabniško ime</label><input id="uf_u" class="inp" value="${esc(u.username || '')}" autocapitalize="none"></div>` : ''}
  <div class="field"><label class="lbl">Paket</label><div class="plangrid" id="uf_pl">${PLAN_ORDER.map(k => `<button type="button" class="${UF.plan === k ? 'on' : ''}" data-a="ufPlan" data-p="${k}"><b>${esc(A.plans?.[k]?.name || k)}</b><small>${PLAN_DESC[k]}</small></button>`).join('')}</div>
    ${id && u.status !== 'queued' ? '<p class="hint">Če uporabnik izgubi zvezke (paket Učitelj), se hranijo še 30 dni. Če se paket v tem času spremeni nazaj, ostanejo.</p>' : ''}</div>
  <div class="row"><div class="field grow"><label class="lbl" for="uf_c">AI krediti / mesec</label><input id="uf_c" type="number" min="0" class="inp" placeholder="po paketu" value="${u.credits ?? ''}"></div><div class="field grow"><label class="lbl" for="uf_m">Največ zvezkov</label><input id="uf_m" type="number" min="0" class="inp" placeholder="po paketu" value="${u.max_nb ?? ''}"></div></div>
  <p class="hint" style="margin:-6px 0 12px">Prazno = kot določa paket. 1 kredit = 1 vprašanje ali naloga za AI.</p>
  <label class="chk" style="margin-bottom:10px"><input type="checkbox" id="uf_mu" ${u.ai_music ? 'checked' : ''}><span>Glasbeni AI <span class="beta">DEMO</span> <span class="mut xs">(notni zapisi)</span></span></label>
  ${id && u.has_pw ? `<label class="chk" style="margin-bottom:10px"><input type="checkbox" id="uf_ul" ${u.ai_ultra ? 'checked' : ''}><span>Ultra AI <span class="beta" style="background:linear-gradient(90deg,#7c3aed,#db2777)">ZASEBNO</span> <span class="mut xs">(slike, video, pogovor v živo – samo en račun)</span></span></label>` : ''}
  <label class="chk" style="margin-bottom:14px"><input type="checkbox" id="uf_vo" ${u.ai_voice ? 'checked' : ''}><span>Zvočno učenje – Božiček 🎅 <span class="mut xs">(AI odgovarja na glas; samo do 31. 12.)</span></span></label>
  ${id && u.has_pw ? `<div class="field"><label class="lbl" for="uf_p">Ponastavi geslo (neobvezno)</label><input id="uf_p" class="inp" autocomplete="off" placeholder="vsaj 8 znakov"><p class="hint">Uporabnik ga bo moral ob prvi prijavi zamenjati.</p></div>` : ''}
  <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="userSave" data-id="${id || ''}">${id ? 'Shrani' : se.used >= se.limit ? 'Dodaj v čakalno vrsto' : 'Pošlji povabilo'}</button></div>`);
}
let UF = {};
function vAdminIns() {
  const l = (A.insL || []), act = l.filter(x => x.status !== 'invited'), inv = l.filter(x => x.status === 'invited');
  const dual = x => x.role && x.role !== 'ins';
  const row = x => `<div class="it" style="flex-wrap:wrap"><span class="si md" style="--h:${dual(x) ? 150 : 245};--s:75%">${ic(dual(x) ? 'user' : 'cap')}</span><div class="grow" style="min-width:180px"><b>${esc(x.name)}</b> ${x.username ? `<span class="mut sm">@${esc(x.username)}</span>` : ''}${dual(x) ? ' <span class="pill g">DigitNotes račun</span>' : ''}<div class="mut xs">${esc(x.email || '')}</div>
    <div class="row-w" style="gap:5px;margin-top:5px">${x.status === 'invited' ? `<span class="pill o">povabljen${x.invite_exp ? ' · velja do ' + fmtT(x.invite_exp) : ''}</span>` : x.status === 'onboard' || (dual(x) && !x.ins_terms) ? '<span class="pill o">še ni odprl Inštruktorja</span>' : '<span class="pill g">aktiven</span>'}${x.status !== 'invited' ? `<span class="pill">${x.studs} instruirancev</span><span class="pill">${x.done30} ur v 30 dneh</span><span class="pill">${x.planned} napovedanih</span><span class="pill">aktiven ${since(x.last_active)}</span>` : ''}</div></div>
    <div class="row" style="gap:6px">${x.status === 'invited' ? `<button class="btn btn-s btn-sm" data-a="insInvite" data-id="${x.id}">Pošlji znova</button>` : `<button class="btn btn-s btn-i" data-a="userLogout" data-id="${x.id}" title="Odjavi z vseh naprav">${ic('out', 'ic-s')}</button>`}${dual(x) ? `<button class="btn btn-s btn-sm" data-a="insGrant" data-id="${x.id}" data-on="0">Odvzemi dostop</button>` : `<button class="btn btn-s btn-i" data-a="insForm" data-id="${x.id}" title="Uredi">${ic('edit', 'ic-s')}</button><button class="btn btn-d btn-i" data-a="delUser" data-id="${x.id}" title="Izbriši">${ic('trash', 'ic-s')}</button>`}</div></div>`;
  const has = new Set(l.map(x => x.id)), cand = (A.users || []).filter(u => ['user', 'admin'].includes(u.role) && !has.has(u.id) && u.status !== 'deleted' && u.username);
  return `<div class="row" style="margin:6px 0 10px"><div class="h1 grow">Inštruktorji</div><button class="btn btn-p btn-sm" data-a="insForm">${ic('plus', 'ic-s')} Dodaj</button></div>
  <div class="card pad insapp"><img src="../instruktor/Logo.png" alt=""><div class="grow"><b>DigitNotes Inštruktor</b><div class="mut xs">Ločena aplikacija za evidenco inštrukcij. Novega inštruktorja povabiš po e-pošti, obstoječemu uporabniku DigitNotes pa dostop dodeliš spodaj.</div>${A.insUrl ? `<a class="xs" href="${esc(A.insUrl)}" target="_blank" rel="noopener">${esc(A.insUrl.replace(/^https?:\/\//, ''))}</a>` : ''}</div></div>
  <div class="card pad" style="margin-top:12px"><b>Dodeli Inštruktor obstoječemu računu</b><p class="mut xs" style="margin:2px 0 10px">Uporabnik se v Inštruktor prijavi z istim uporabniškim imenom in geslom kot v DigitNotes. Zapiski in inštrukcije ostanejo ločeni. Pogoj: vsaj 15 let.</p>
    ${cand.length ? `<div class="row"><select id="ig_u" class="inp grow"><option value="">Izberi račun …</option>${cand.map(u => `<option value="${u.id}">${esc(u.name)} (@${esc(u.username)})${u.role === 'admin' ? ' · administrator' : ''}</option>`).join('')}</select><button class="btn btn-p" data-a="insGrant" data-on="1">Dodeli</button></div>` : '<p class="mut sm">Ni računov, ki bi jim lahko dodelil dostop.</p>'}</div>
  ${inv.length ? `<h2 class="h2">${ic('send')} Povabljeni (${inv.length})</h2><div class="card list">${inv.map(row).join('')}</div>` : ''}
  <h2 class="h2">${ic('cap')} Inštruktorji (${act.length})</h2>${act.length ? `<div class="card list">${act.map(row).join('')}</div>` : '<div class="card empty">Še ni inštruktorjev. Dodaj prvega – po e-pošti dobi povabilo (velja 72 ur).</div>'}
  <div class="notice b sm" style="margin:14px 0">${ic('shield')}<div>Administrator vidi samo število instruirancev in ur – <b>ne</b> imen instruirancev, snovi in opomb. Za te podatke je upravljavec inštruktor.</div></div>`;
}
function insForm(id) {
  const x = id ? (A.insL || []).find(y => y.id === id) : {};
  modal(`${sheetHead(id ? 'Uredi inštruktorja' : 'Nov inštruktor', id ? '' : 'Po e-pošti dobi povabilo v aplikacijo DigitNotes Inštruktor in si sam izbere uporabniško ime in geslo.')}
  <div class="field"><label class="lbl" for="if_n">Ime in priimek</label><input id="if_n" class="inp" value="${esc(x.name || '')}" autofocus></div>
  <div class="field"><label class="lbl" for="if_e">E-pošta</label><input id="if_e" type="email" class="inp" value="${esc(x.email || '')}"></div>
  <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="insSave" data-id="${id || ''}">${id ? 'Shrani' : 'Pošlji povabilo'}</button></div>`);
}
function vAdminMsg() {
  return `<div class="row" style="margin:6px 0 14px"><div class="h1 grow">Sporočila</div><button class="btn btn-p btn-sm" data-a="msgForm">${ic('send', 'ic-s')} Novo</button></div>
  ${A.sent.length ? `<div class="card list">${A.sent.map(m => { const to = JSON.parse(m.to_json || '[]'); return `<div class="it" style="align-items:flex-start"><div class="grow"><b>${esc(m.title)}</b>${m.email ? ' <span class="pill">✉ e-pošta</span>' : ''}<p class="sm" style="white-space:pre-wrap;margin:4px 0">${esc(m.text)}</p><div class="mut xs">${fmtT(m.t)} · ${m.all_users ? 'vsi uporabniki' : to.map(id => A.users.find(u => u.id === id)?.name || '(izbrisan)').join(', ')}</div></div><button class="btn btn-d btn-i" data-a="delSent" data-id="${m.id}" title="Umakni">${ic('trash', 'ic-s')}</button></div>`; }).join('')}</div>` : '<div class="card empty">Še ni poslanih sporočil.</div>'}`;
}
function msgForm(pre) {
  const us = A.users.filter(u => u.role === 'user'); if (!us.length) return toast('Ni uporabnikov.', true);
  modal(`${sheetHead('Novo sporočilo')}
  <div class="field"><label class="lbl" for="mf_t">Naslov</label><input id="mf_t" class="inp" maxlength="120" autofocus></div>
  <div class="field"><label class="lbl" for="mf_x">Besedilo</label><textarea id="mf_x" class="inp" rows="5" maxlength="4000"></textarea></div>
  <div class="field"><label class="lbl">Prejemniki</label><div class="seg" style="margin-bottom:8px"><button type="button" class="${pre ? '' : 'on'}" data-a="mfMode" data-m="all">Vsi (${us.length})</button><button type="button" class="${pre ? 'on' : ''}" data-a="mfMode" data-m="sel">Izbrani</button></div>
    <div id="mf_l" class="card ${pre ? '' : 'hide'}" style="max-height:200px;overflow-y:auto;padding:8px">${us.map(u => `<label class="chk" style="padding:5px"><input type="checkbox" class="mf_c" value="${u.id}" ${u.id === pre ? 'checked' : ''}><span>${esc(u.name)} <span class="mut xs">@${esc(u.username)}</span></span></label>`).join('')}</div><input type="hidden" id="mf_m" value="${pre ? 'sel' : 'all'}"></div>
  <label class="chk" style="margin-bottom:8px"><input type="checkbox" id="mf_e"><span>Pošlji tudi po e-pošti</span></label>
  <p class="hint" style="margin-bottom:14px">Sporočilo se prikaže v aplikaciji in kot push obvestilo. Po e-pošti dobijo le uporabniki, ki tega niso izklopili. Pošiljaj samo obvestila o storitvi – za oglasna sporočila bi potreboval posebno privolitev (ZEKom-2).</p>
  <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="sendMsg">${ic('send', 'ic-s')} Pošlji</button></div>`);
}
function maintCard() {
  const m = A.maint || {};
  return `<h2 class="h2">${ic('tool')} Vzdrževanje</h2><div class="card pad ${m.on ? 'mton' : ''}">
    <div class="row"><div class="grow"><b>${m.on ? 'Aplikacija je v vzdrževanju' : 'Aplikacija deluje normalno'}</b><div class="mut xs">${m.on ? 'Vklopljeno ' + (m.since ? fmtT(m.since) : '') + ' · prijavi se lahko samo administrator' : 'Ko vklopiš vzdrževanje, uporabniki vidijo obvestilo in se ne morejo prijaviti.'}</div></div><span class="pill ${m.on ? 'o' : 'g'}">${m.on ? 'VZDRŽEVANJE' : 'DELUJE'}</span></div>
    ${m.forced ? `<div class="notice o sm" style="margin-top:12px">${ic('info')}<div>Vzdrževanje je vklopljeno s spremenljivko <b>MAINTENANCE=1</b> v Cloudflare. Tukaj ga ni mogoče izklopiti – v Cloudflare jo nastavi na 0.</div></div>` : ''}
    <div class="field" style="margin-top:14px"><label class="lbl" for="mt_note">Opomba za uporabnike (neobvezno)</label><textarea id="mt_note" class="inp" maxlength="300" placeholder="npr. Nameščamo novo različico z novimi funkcijami.">${esc(m.note || '')}</textarea></div>
    <div class="field"><label class="lbl" for="mt_until">Predviden konec (neobvezno)</label><div class="row-w" style="margin-bottom:8px">${[[30, '30 min'], [60, '1 ura'], [120, '2 uri'], ['jutri', 'Jutri 7:00'], ['', 'Ni določeno']].map(([v, l]) => `<button type="button" class="btn btn-s btn-sm" data-a="mtQuick" data-m="${v}">${l}</button>`).join('')}</div><input id="mt_until" class="inp" type="datetime-local" value="${esc(m.until || '')}"></div>
    <div class="row-w" style="justify-content:flex-end">${m.on ? `<button class="btn btn-s" data-a="maintSave" data-on="1">Posodobi opombo</button><button class="btn btn-p" data-a="maintOff">${ic('check', 'ic-s')} Omogoči aplikacijo</button>` : `<button class="btn btn-d" data-a="maintOn">${ic('tool', 'ic-s')} Vklopi vzdrževanje</button>`}</div>
  </div>`;
}
function demoCard() {
  return `<h2 class="h2">${ic('eye')} DEMO račun</h2><div class="card pad"><p class="sm">Preizkusi aplikacijo tako, kot jo vidijo uporabniki – s testnimi podatki. Deluje tudi med vzdrževanjem, zato lahko spremembe preveriš, preden aplikacijo spet omogočiš.</p>
    <p class="mut xs" style="margin-top:6px">DEMO račun nima gesla, ne prejema obvestil ali e-pošte in ga uporabniki ne vidijo. Seja velja največ 12 ur.</p>
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn btn-p" data-a="demoOpen">${ic('eye', 'ic-s')} Odpri DEMO</button><button class="btn btn-s" data-a="demoReset">${ic('rot', 'ic-s')} Ponastavi podatke</button></div></div>`;
}
function vAdminSys() {
  const s = A.stats || {};
  return `<div class="h1" style="margin:6px 0 14px">Sistem</div>${maintCard()}${demoCard()}<h2 class="h2">${ic('chart')} Pregled</h2>
  <div class="stats" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))"><div class="card pad"><div class="mut xs">Uporabniki</div><div class="h1">${s.users ?? '–'}</div></div><div class="card pad"><div class="mut xs">Fotografije</div><div class="h1">${s.photos ?? '–'}</div><div class="mut xs">${mb(s.bytes || 0)}</div></div><div class="card pad"><div class="mut xs">Naprave (push)</div><div class="h1">${s.devices ?? '–'}</div></div><div class="card pad"><div class="mut xs">Push v čakanju</div><div class="h1">${s.queue ?? '–'}</div></div></div>
  <h2 class="h2">Prostor za fotografije</h2><div class="card pad">${(s.shards || []).map(x => `<div class="row" style="margin-bottom:8px"><b style="width:40px">${esc(x.shard)}</b><div class="bar"><i style="width:${Math.min(100, x.b / 4.8e8 * 100)}%;${x.b > 4e8 ? 'background:#f97316' : ''}"></i></div><span class="sm" style="width:120px;text-align:right">${mb(x.b)} / 480 MB</span></div>`).join('') || '<span class="mut sm">Ni fotografij.</span>'}
  <p class="hint">Aktivna baza: <b>${esc(s.active || '')}</b>. Ko se približa 480 MB, ustvari novo bazo D1 (P1, P2 …) in jo nastavi kot PHOTO_ACTIVE – navodila v NAVODILA.md.</p></div>
  <h2 class="h2">E-pošta</h2><div class="card pad"><p class="sm">Pošlji testno sporočilo in preveri, ali pošiljanje deluje.</p>
    <div class="row" style="margin-top:10px"><input id="mt_to" class="inp grow" type="email" placeholder="${esc(U.email)}"><button class="btn btn-p btn-sm" data-a="mailTest">Pošlji test</button></div><div id="mt_out" class="sm" style="margin-top:10px"></div></div>
  <h2 class="h2">Uvoz iz DigitNotes 1</h2><div class="card pad"><p class="sm">Prenese uporabnike, zvezke, urnike, ure in fotografije iz stare baze Firebase. Gesla ostanejo enaka. Po uvozu <b>izbriši podatke v Firebase</b> (navodila v NAVODILA.md).</p>
    <div class="field" style="margin-top:10px"><label class="lbl" for="imp_u">Naslov stare baze</label><input id="imp_u" class="inp" value="https://digitnotes-bdeb7-default-rtdb.europe-west1.firebasedatabase.app"></div>
    <button class="btn btn-p btn-sm" data-a="importOld">Začni uvoz</button><div id="imp_s" class="sm" style="margin-top:10px"></div></div>
  <p class="mut xs" style="margin-top:14px">Različica pogojev: ${esc(s.terms || '')} · aplikacija ${VER}</p>`;
}
async function importOld() {
  const base = $('imp_u').value.trim().replace(/\/$/, ''), out = $('imp_s'), log = m => out.innerHTML += esc(m) + '<br>';
  out.innerHTML = '';
  try {
    log('Berem uporabnike …'); const all = await (await fetch(base + '/u.json')).json() || {};
    const ids = Object.keys(all).filter(k => all[k]?.profile); log(`Najdenih ${ids.length} uporabnikov.`);
    for (const id of ids) {
      const x = all[id];
      try { await api('/admin/import/user', { user: { id, ...x } }); } catch (e) { log('⚠ ' + x.profile.name + ': ' + e.message); continue; }
      log(`✓ ${x.profile.name}`);
      const pm = x.pm || {}; let n = 0, tot = Object.values(pm).reduce((a, o) => a + Object.keys(o || {}).length, 0);
      for (const [nid, o] of Object.entries(pm)) for (const [pid, meta] of Object.entries(o || {})) {
        const data = await (await fetch(`${base}/pd/${id}/${pid}.json`)).json();
        if (typeof data === 'string' && data.startsWith('data:image/jpeg')) { await api('/admin/import/photo', { id: pid, uid: id, nid, lk: meta.l || null, date: meta.dt || null, t: meta.t, data }); n++; }
        out.lastChild && (out.innerHTML = out.innerHTML.replace(/ fotografije \d+\/\d+<br>$/, '') + ` fotografije ${n}/${tot}<br>`);
      }
    }
    log('Uvoz je končan. Zdaj izbriši podatke v Firebase in zakleni pravila (NAVODILA.md, korak 9).'); await loadAdmin();
  } catch (e) { log('Napaka: ' + e.message); }
}

// ============================================================ DOGODKI (delegirano – brez inline JavaScripta, združljivo s CSP)
const ACT = {
  theme: d => { setTheme(d.t); render(); },
  festBurst: () => { festBurst(); const sl = document.querySelector('.sleigh'); if (sl) { sl.style.animation = 'none'; void sl.offsetWidth; sl.style.animation = ''; } },
  giftClose: () => { const o = document.querySelector('.giftov'); if (o) { o.classList.add('out'); setTimeout(() => o.remove(), 400); } },
  festOff: () => { lss('dn2_fest', '0'); closeModal(); festSync(); render(); toast('Praznični prikaz je izklopljen. Vklopiš ga v Nastavitvah.'); },
  openFound: d => { S.nb = d.nid; const list = sortedPhotos(d.nid); VP = { list, share: null, name: nbOf(d.nid)?.name }; VI = Math.max(0, list.findIndex(p => p.id === d.id)); drawViewer(); },
  fStart: focusStart, fPause: focusPause, fReset: () => confirmBox('Ustavim časovnik? Nedokončan krog se ne shrani.', focusReset, 'Ustavi'),
  fLen: d => { FT.work = +d.w; FT.brk = +d.b; fSave(); render(); },
  focusDel: () => confirmBox('Izbrišem vso statistiko fokusa?', async () => { try { await api('/focus/delete', {}); D.focus = []; toast('Statistika izbrisana.'); render(); } catch (e) { toast(e.message, true); } }, 'Izbriši'),
  webToggle() {
    if (!S.ai.web && !localStorage.getItem('dn2_webok')) {
      _cf = () => { try { localStorage.setItem('dn2_webok', '1'); } catch { } S.ai.web = true; render(); };
      return modal(`${sheetHead('Iskanje na spletu', '', `<span class="ailogo">${ic('globe')}</span>`)}<p class="sm">Ko je vklopljeno, AI poišče dodatne podatke na <b>Wikipediji</b> in jih navede kot vire.</p>
      <div class="notice b sm" style="margin:12px 0">${ic('shield')}<div>• Strežnik DigitNotes iz tvojega vprašanja naredi kratko iskalno poizvedbo in jo pošlje Wikipediji (Wikimedia Foundation, ZDA).<br>• Wikipedija ne dobi tvojega imena, e-pošte ali IP-naslova.<br>• V vprašanja ne piši osebnih podatkov.<br>• Spletne vire vedno preveri.</div></div>
      <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="cfOk">Vklopi</button></div>`);
    }
    S.ai.web = !S.ai.web; render();
  },
  pickGt: (d, el) => { LM.gtype = d.v; $('lm_gt').value = d.v; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  openGrades: d => { S.gnid = d.id; go('grade'); },
  copyMsg: d => { let o; try { o = JSON.parse(S.ai.msgs[+d.i].content); } catch { return; } navigator.clipboard?.writeText(o.text).then(() => toast('Kopirano.')); },
  async editExisting(d) { try { const u = await photoUrl(d.id), b = await (await fetch(u)).blob(), data = await editPhoto(b); if (!data) return; await api('/photo/replace', { id: d.id, data }); URL.revokeObjectURL(PHC.get(d.id)); PHC.delete(d.id); const p = D.ph.find(x => x.id === d.id); if (p) p.hasOcr = 0; render(); toast('Fotografija posodobljena.'); } catch (e) { toast(e.message, true); } },
  maintCheck: () => maintCheck(true), demoOpen, demoExit,
  demoReset: () => confirmBox('Ponastavim DEMO račun? Vse spremembe v njem se izbrišejo in naložijo se začetni testni podatki.', async () => { try { await api('/admin/demo/reset', {}); toast('DEMO račun je ponastavljen.'); } catch (e) { toast(e.message, true); } }, 'Ponastavi'),
  mtQuick: d => { const el = $('mt_until'); if (!el) return; if (d.m === '') el.value = ''; else if (d.m === 'jutri') { const t = new Date(); t.setDate(t.getDate() + 1); t.setHours(7, 0, 0, 0); el.value = localDT(t); } else el.value = localDT(new Date(Date.now() + +d.m * 60000)); },
  maintOn: () => confirmBox('Vklopim vzdrževanje? Vsi prijavljeni uporabniki bodo videli zaslon za vzdrževanje, prijaviti se bo mogel samo administrator.', () => maintSet(true), 'Vklopi'),
  maintSave: () => maintSet(true),
  maintOff: () => maintSet(false),
  hoursSet: async d => { const n = +d.n; if (n < HN() && (D.tt || []).some(x => x.h > n)) { _cf = async () => { closeModal(); await hoursApply(n); }; return modal(`${sheetHead('Odstranim ' + HN() + '. uro?')}<p class="sm">V urniku so pri tej uri vpisani predmeti – odstranjeni bodo iz urnika. Vpisane ure in zapiski ostanejo.</p><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-d" data-a="cfOk">Odstrani</button></div>`); } hoursApply(n); },
  restoreReq: async () => { try { const r = await api('/me/restore', { reason: $('rs_r').value.trim() }); U = r.user; renderFrozen(); toast('Prošnja je poslana administratorju.'); } catch (e) { if (e.message !== '__gate') toast(e.message, true); } },
  frozenCheck: async () => { await refreshMe(); if (U && U.status !== 'frozen') { toast('Račun je spet aktiven.'); afterLogin(); } else toast('Prošnja še čaka na administratorja.'); },
  gradeForm: d => gradeForm({ nid: d.nid }),
  gView: d => { try { localStorage.setItem('dn2_gexp', d.v); } catch { } render(); },
  planForm: d => planForm({ nid: d.nid }),
  planOpen: d => planOpen(d.id),
  planEdit: d => { const g = D.grades.find(x => x.id === d.id); planForm(g); },
  pfType: (d, el) => { PF.gtype = d.v; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  async pfSave() { const d = $('pf_d').value; if (!d) return toast('Izberi datum.', true); try { await api('/grade/save', { id: PF.id || undefined, st: 'plan', nid: $('pf_n').value, gtype: PF.gtype, date: d, h: $('pf_h').value || null, note: $('pf_t').value.trim() }); closeModal(); await loadData(); render(); toast(PF.id ? 'Shranjeno.' : 'Ocenjevanje je napovedano.'); } catch (e) { toast(e.message, true); } },
  ppPick: (d, el) => { PP.g = d.g; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  async ppSave(d) { if (!PP.g) return toast('Izberi oceno.', true); const g = D.grades.find(x => x.id === d.id); try { await api('/grade/save', { id: g.id, st: d.st || null, nid: g.nid, grade: PP.g, gtype: g.gtype, date: g.date, h: g.h, note: g.note }); closeModal(); await loadData(); render(); toast(d.st ? 'Pričakovanje shranjeno – ocena je siva.' : 'Ocena je vpisana.'); } catch (e) { toast(e.message, true); } },
  gradeOpen: d => gradeOpen(d.id),
  gfPick: (d, el) => { GF.grade = d.g; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  gfType: (d, el) => { GF.gtype = d.v; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  gfFix: d => { const o = gradeList().find(x => x.id === d.id); gradeForm({ nid: o.nid, fix: o.id, old: o.grade, gtype: o.gtype }); },
  gfEdit: d => { const o = gradeList().find(x => x.id === d.id); gradeForm({ nid: o.nid, id: o.gid, grade: o.grade, gtype: o.gtype, date: o.date, note: o.note }); },
  async gfSave() {
    if (!GF.grade) return toast('Izberi oceno.', true);
    try { await api('/grade/save', { id: GF.id || undefined, nid: GF.nid, fix: GF.fix || undefined, grade: GF.grade, gtype: GF.gtype, date: $('gf_d').value, note: $('gf_n').value.trim() }); closeModal(); await loadData(); render(); toast(GF.fix ? 'Ocena je popravljena.' : 'Ocena je shranjena.'); } catch (e) { toast(e.message, true); }
  },
  gfDel: d => confirmBox(d.fix ? 'Odstranim popravek? Ostane izvirna ocena.' : 'Izbrišem oceno? Izbriše se tudi njen popravek.', async () => { try { await api('/grade/delete', { id: d.id }); await loadData(); render(); toast('Izbrisano.'); } catch (e) { toast(e.message, true); } }, 'Izbriši'),
  async admRestore(d) { try { const r = await api('/admin/restore', { id: d.id, ok: d.ok !== '0' }); await loadAdmin(); render(); toast(r.status === 'active' ? 'Račun je obnovljen – uporabnik je dobil e-pošto.' : 'Prošnja zavrnjena – račun je izbrisan (obnova možna še 10 dni).'); } catch (e) { toast(e.message, true); } },
  closeModal, cfOk: () => { const f = _cf; closeModal(); f && f(); }, logout,
  authMode: d => { AUTH.mode = d.m; renderLogin(); },
  async parentCheck() { await refreshMe(); if (U.status === 'active') afterLogin(); else toast('Privolitev še ni potrjena.'); },
  async parentResend() { try { await fetch(API + '/me/parent/resend', { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: '{}' }).then(async r => { if (!r.ok) throw new Error((await r.json()).error); }); toast('Prošnja je ponovno poslana.'); } catch (e) { toast(e.message, true); } },
  go: d => { if (d.v === 'set' && S.view === 'set') return; go(d.v); },
  setTab: d => { S.tab = d.t; S.view = 'set'; render(); },
  openLesson: d => openLesson(d.d, +d.h), lmKind: d => lmKind(d.k), lmSubNb: d => { LM.nid = d.id; LM.n = nbOf(d.id); LM.kind = 'sub'; lmNotesForm(); }, lmSave, lmBack: () => lmChoose(), lmEdit: () => lmChoose(),
  lmDelete: () => confirmBox('Izbrišem vnos te ure? Fotografije ostanejo v zvezku.', async () => { try { await api('/lesson/delete', { k: LM.k }); delete D.lsMap[LM.k]; D.ls = D.ls.filter(x => x.k !== LM.k); render(); toast('Vnos izbrisan.'); } catch (e) { toast(e.message, true); } }, 'Izbriši'),
  lmDelPhoto: d => delPhotoReq(d.id, () => lmNotesForm()),
  pickGrade: (d, el) => { LM.grade = d.g; $('lm_g').value = d.g; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  shiftDate: d => { S.date = addD(S.date, +d.n * (S.week ? 7 : 1)); render(); }, goToday: () => { S.date = today(); render(); }, setWeek: d => { S.week = d.w === '1'; render(); },
  openNb: d => { S.nb = d.id; go('nb'); }, nbForm: d => nbForm(d.id),
  nfIc: d => { NF.i = d.i; if (!NF.cm) NF.c = SUBJ_C[d.i]; $('nfp').outerHTML = nfPicker(); },
  nfC: d => { NF.c = +d.c; NF.cm = true; $('nfp').outerHTML = nfPicker(); },
  async nbSave(d) { try { await api('/nb/save', { id: d.id || undefined, name: $('nf_n').value, emoji: `i:${NF.i}:${NF.c}`, teachers: $('nf_t').value.split(',').map(s => s.trim()).filter(Boolean) }); closeModal(); await loadData(); render(); toast('Zvezek shranjen.'); } catch (e) { toast(e.message, true); } },
  delNb: d => confirmBox('Izbrisal se bo zvezek z <b>vsemi fotografijami, vnosi ur, roki in AI pogovori</b>. Tega ni mogoče razveljaviti.', async () => { try { await api('/nb/delete', { id: d.id }); await loadData(); if (S.nb === d.id) S.view = 'nbs'; render(); toast('Zvezek izbrisan.'); } catch (e) { toast(e.message, true); } }, 'Izbriši'),
  shareNb() {
    setTimeout(coLoad, 0);
    const n = nbOf(S.nb), link = n.shareToken ? location.origin + location.pathname + '?share=' + n.shareToken : '';
    modal(`${sheetHead('Deli zvezek', 'Deljeni zvezek lahko vidijo samo prijavljeni uporabniki DigitNotes, ki dobijo povezavo.')}
    <label class="row" style="justify-content:space-between;padding:8px 0 14px"><b>Deljenje vklopljeno</b><span class="sw"><input type="checkbox" data-c="shareToggle" ${n.share ? 'checked' : ''}><span></span></span></label>
    ${n.share ? `<input class="inp" readonly value="${esc(link)}" id="shl"><div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn btn-p" data-a="copyShare">Kopiraj povezavo</button></div>
    <div class="card pad" style="margin-top:16px;background:var(--card2)"><label class="row" style="justify-content:space-between;gap:12px"><div><b>Dovoli solastništvo</b><div class="mut xs">Kdor odpre povezavo, si lahko zvezek doda med svoje zvezke in se iz njega uči z AI. Urejati ga ne more.</div></div><span class="sw"><input type="checkbox" data-c="coToggle" ${n.coown ? 'checked' : ''}><span></span></span></label>
    ${n.coown ? `<div id="colist" style="margin-top:12px"><span class="mut sm">Nalagam solastnike …</span></div>` : ''}</div>` : '<p class="mut sm">Ko deljenje izklopiš, stara povezava preneha delovati in vsa solastništva se prekinejo.</p>'}
    <div class="notice o sm" style="margin-top:14px">${ic('info')}<div>Deli samo svoje zapiske. Na fotografijah naj ne bo osebnih podatkov drugih (npr. imen ali obrazov sošolcev).</div></div>`);
  },
  async coRemove(d) { try { await api('/nb/coown/remove', { id: S.nb, uid: d.uid }); const n = nbOf(S.nb); if (n) n.co = Math.max(0, (n.co || 1) - 1); toast('Solastništvo prekinjeno.'); coLoad(); } catch (e) { toast(e.message, true); } },
  async coAdd() { try { const r = await api('/shared/add', { t: SH.token }); await loadData(); SH.added = true; toast('Zvezek je dodan med tvoje zvezke.'); S.nb = r.id; S.view = 'nb'; history.replaceState(null, '', location.pathname); render(); } catch (e) { toast(e.message, true); } },
  coLeave: d => confirmBox('Odstranim zvezek iz tvojega seznama? Lastnikov zvezek ostane nespremenjen. Tvoji AI pogovori o njem ostanejo shranjeni.', async () => { try { await api('/shared/leave', { id: d.id }); await loadData(); S.view = 'nbs'; render(); toast('Zvezek odstranjen iz tvojega seznama.'); } catch (e) { toast(e.message, true); } }, 'Odstrani'),
  copyHere: () => navigator.clipboard?.writeText(location.href).then(() => toast('Povezava kopirana. Odpri aplikacijo in jo prilepi v Zvezki → Prilepi povezavo.')),
  async pasteLink() {
    let t = ''; try { t = await navigator.clipboard.readText(); } catch { }
    modal(`<form data-f="openLink">${sheetHead('Odpri deljeni zvezek', 'Prilepi povezavo, ki si jo dobil od sošolca.')}<input id="pl_u" class="inp" placeholder="https://…/app/?share=…" value="${esc(/share=/.test(t) ? t : '')}" autocomplete="off"><div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" type="submit">Odpri</button></div></form>`);
  },
  copyShare: () => navigator.clipboard.writeText($('shl').value).then(() => toast('Povezava kopirana.')),
  closeShared: () => { SH = null; SHARE = null; history.replaceState(null, '', location.pathname); go('home'); },
  viewer: (d, el, e) => { if (lpT === 'fired') return; openViewer(+d.i); }, closeViewer, vStep: d => { VI = (VI + +d.n + VP.list.length) % VP.list.length; drawViewer(); },
  dlPhoto: d => dlPhoto(d.id), dlPhotoCtx: d => { VP = curPhotos(); dlPhoto(d.id); },
  viewPhoto: d => { VP = { list: (D.ph || []).filter(p => p.lk === LM.k), share: null, name: LM.n.name }; VI = VP.list.findIndex(p => p.id === d.id); drawViewer(); },
  replacePhoto(d) { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = async () => { if (!i.files[0]) return; try { const data = await resize(i.files[0]); await api('/photo/replace', { id: d.id, data }); PHC.delete(d.id); const p = D.ph.find(x => x.id === d.id); if (p) p.hasOcr = 0; render(); toast('Fotografija zamenjana.'); } catch (e) { toast(e.message, true); } }; i.click(); },
  delPhoto: d => delPhotoReq(d.id, () => render()),
  makePdf,
  aiFor: d => { S.ai = { nid: d.id, mode: 'chat', chat: null, msgs: [], busy: false, web: S.ai.web }; go('ai'); },
  async aiConsent() { if (!$('ai_ok').checked) return toast('Za vklop potrdi, da razumeš pogoje.', true); try { U = (await api('/me/settings', { aiConsent: true })).user; render(); } catch (e) { toast(e.message, true); } },
  ultraTool: d => { S.ai.tool = d.t; render(); setTimeout(() => $('ai_q')?.focus(), 30); },
  liveStart: () => liveStart(), liveEnd: () => liveEnd(), liveTap: () => liveTap(),
  liveMute: () => { LV.muted = !LV.muted; if (LV.st === 'listen' || LV.st === 'hear' || LV.st === 'mute') LV.st = LV.muted ? 'mute' : 'listen'; LV.speech = false; liveRender(); },
  liveVid: d => { const m = LV.items[+d.k]; if (!m?.o) return; S.ai.msgs.push({ role: 'assistant', content: JSON.stringify(m.o) }); vidOpen(S.ai.msgs.length - 1); S.ai.msgs.pop(); },
  vidPlay: d => vidOpen(+d.i), vidClose: () => vidClose(), vidPause: () => vidPause(), vidStep: d => { if (!VPL.el) return; VPL.paused = false; VPL.el.querySelector('.vpause').classList.add('hide'); vidScene(VPL.i + +d.n); }, vidDl: () => vidExport(),
  aimgDl: d => aimgDownload(d.id), aimgZoom: async d => { const u = await aimgLoad(d.id); modal(`<img src="${u}" alt="" style="width:100%;border-radius:18px;display:block"><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-s" data-a="aimgDl" data-id="${esc(d.id)}">${ic('dl', 'ic-s')} Prenesi</button><button class="btn btn-p" data-a="closeModal">Zapri</button></div>`); },
  santaSay: d => santaSay(+d.i), santaVoice: () => { S.ai.voice = S.ai.voice === false; if (!S.ai.voice) santaStop(); try { localStorage.setItem('dn2_santa_voice', S.ai.voice ? '1' : '0'); } catch { } render(); },
  aiMode: d => { santaStop(); S.ai.mode = d.m; S.ai.chat = null; S.ai.msgs = []; render(); }, aiNew: () => { closeModal(); S.ai.chat = null; S.ai.msgs = []; render(); setTimeout(() => $('ai_q')?.focus(), 50); },
  aiRun: () => aiAsk(S.ai.mode, $('ai_q')?.value.trim() || undefined), aiOcr,
  abcPlay: (d, el) => abcPlay(+d.i, el), abcCopy: d => navigator.clipboard?.writeText(d.src).then(() => toast('Zapis ABC kopiran.')),
  musicImgDel: () => { S.ai.img = null; render(); },
  aiSuggest: d => { S.ai.mode = d.m; if (d.m === 'chat' || S.ai.nid === 'general') aiAsk(d.m, d.q); else aiAsk(d.m); },
  aiHist() {
    const ch = (D.chats || []).slice(0, 40);
    modal(`${sheetHead('Pogovori', 'Tvoji pogovori z AI. Izbrišeš jih lahko kadarkoli.')}<button class="btn btn-p btn-w" data-a="aiNew" style="margin-bottom:12px">${ic('newc', 'ic-s')} Nov pogovor</button>
    ${ch.length ? `<div class="card list">${ch.map(c => { const nn = c.nid ? nbAny(c.nid) : null; return `<div class="it"><button class="grow" style="text-align:left" data-a="aiOpen" data-id="${c.id}"><b class="sm">${esc(c.title)}</b><div class="mut xs">${nn ? esc(nn.name) : c.nid ? 'Zvezek ni več na voljo' : 'Splošni pogovor'} · ${fmtT(c.upd)}</div></button><button class="btn btn-s btn-i" data-a="aiDel" data-id="${c.id}" aria-label="Izbriši">${ic('trash', 'ic-s')}</button></div>`; }).join('')}</div>` : '<div class="card empty sm">Še nimaš pogovorov.</div>'}`);
  },
  async aiOpen(d) { closeModal(); try { const r = await api('/ai/chat?id=' + d.id); S.ai = { nid: r.chat.nid || 'general', mode: r.chat.mode === 'live' ? 'ultra' : r.chat.mode, chat: r.chat.id, voice: S.ai.voice, msgs: r.msgs, busy: false, web: S.ai.web }; render(); } catch (e) { toast(e.message, true); } },
  aiDel: d => confirmBox('Izbrišem ta pogovor?', async () => { await api('/ai/chat/delete', { id: d.id }); D.chats = D.chats.filter(c => c.id !== d.id); if (S.ai.chat === d.id) { S.ai.chat = null; S.ai.msgs = []; } render(); }, 'Izbriši'),
  flip: (d, el) => el.classList.toggle('flip'),
  fcNext: d => { const st = FCS[d.i]; st.i++; if (d.k === '1') st.ok++; render(); },
  qzPick: d => { (QZ[d.i] = QZ[d.i] || {})[d.q] = +d.o; render(); },
  openInbox, ibBack: () => { IBSEL = null; renderInbox(); },
  async ibRead(d) { IBSEL = d.id; const m = D.inbox.find(x => x.id === d.id); if (m && !m.read) { m.read = 1; api('/inbox/read', { id: d.id }).catch(() => { }); setBadge(D.inbox.filter(x => !x.read).length); } renderInbox(); },
  async ibAll() { D.inbox.forEach(m => m.read = 1); await api('/inbox/read', { all: true }).catch(() => { }); setBadge(0); renderInbox(); },
  async ibDel(d) { await api('/inbox/delete', { id: d.id }).catch(() => { }); D.inbox = D.inbox.filter(m => m.id !== d.id); IBSEL = null; renderInbox(); },
  pushOn: () => pushSync(true), noNotif: () => { localStorage.setItem('dn2_nonotif', '1'); render(); }, noInst: () => { localStorage.setItem('dn2_noinst', '1'); render(); },
  install: async () => { if (DEFERRED) { DEFERRED.prompt(); await DEFERRED.userChoice; DEFERRED = null; render(); } },
  async pushTest() { try { if (!localStorage.getItem('dn2_push')) await pushSync(true); const r = await api('/push/test', {}); toast(`Testno obvestilo poslano (${r.n} ${r.n === 1 ? 'naprava' : 'naprave'}).`); } catch (e) { toast(e.message, true); } },
  async saveProfile() { try { U = (await api('/me/settings', { name: $('ac_n').value, username: $('ac_u').value.trim() })).user; toast('Shranjeno.'); render(); } catch (e) { toast(e.message, true); } },
  async saveEmail() { try { U = (await api('/me/settings', { email: $('ac_e').value.trim(), password: $('ac_ep').value })).user; toast('E-pošta spremenjena.'); render(); } catch (e) { toast(e.message, true); } },
  async savePw() { try { await api('/me/password', { old: $('ac_o').value, password: $('ac_p').value }); toast('Geslo spremenjeno.'); render(); } catch (e) { toast(e.message, true); } },
  timesReset: () => confirmBox('Povrnem privzete čase ur?', async () => { await api('/times/reset', {}); D.times = []; render(); }, 'Povrni', false),
  async offAdd() { try { await api('/off/add', { from: $('of1').value, to: $('of2').value || $('of1').value }); await loadData(); render(); toast('Prosti dnevi dodani.'); } catch (e) { toast(e.message, true); } },
  async offDel(d) { await api('/off/del', { date: d.d }); D.off = D.off.filter(x => x !== d.d); render(); },
  exportData,
  deleteMe: () => confirmBox('Res želiš <b>trajno izbrisati</b> račun in vse podatke?', async () => { try { await api('/me/delete', { password: $('del_p')?.value || '' }); hardLogout(); toast('Račun je izbrisan.'); } catch (e) { toast(e.message, true); } }, 'Trajno izbriši'),
  itemForm: d => itemForm(d.id), itKind: (d, el) => { $('it_k').value = d.k; el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  async itSave(d) { try { const ex = d.id ? D.items.find(x => x.id === d.id) : null; await api('/item/save', { id: d.id || undefined, kind: $('it_k').value, title: $('it_t').value, nid: $('it_n').value || null, due: $('it_d').value, done: ex?.done }); closeModal(); await loadData(); render(); toast('Shranjeno.'); } catch (e) { toast(e.message, true); } },
  async itDel(d) { await api('/item/delete', { id: d.id }); closeModal(); D.items = D.items.filter(x => x.id !== d.id); render(); },
  // admin
  userForm: d => userForm(d.id), msgForm: d => msgForm(d.id),
  async userSave(d) { try { const r = await api('/admin/user/save', { id: d.id || undefined, name: $('uf_n').value, email: $('uf_e').value.trim(), username: $('uf_u')?.value.trim() || undefined, password: $('uf_p')?.value || undefined, plan: UF.plan, maxNb: $('uf_m').value, credits: $('uf_c').value, aiMusic: $('uf_mu').checked, aiVoice: $('uf_vo').checked, aiUltra: $('uf_ul') ? $('uf_ul').checked : undefined }); closeModal(); await loadAdmin(); render(); toast(d.id ? 'Uporabnik shranjen.' : r.status === 'queued' ? `Mesta so zasedena – uporabnik je v čakalni vrsti (${r.pos}. mesto) in je dobil e-pošto.` : 'Povabilo je poslano po e-pošti (velja 12 ur).'); } catch (e) { toast(e.message, true); } },
  insForm: d => insForm(d.id),
  async insSave(d) { try { await api('/admin/ins/save', { id: d.id || undefined, name: $('if_n').value.trim(), email: $('if_e').value.trim() }); closeModal(); await loadAdmin(); render(); toast(d.id ? 'Shranjeno.' : 'Povabilo v Inštruktor je poslano (velja 72 ur).'); } catch (e) { toast(e.message, true); } },
  async insGrant(d) {
    const id = d.id || $('ig_u')?.value; if (!id) return toast('Izberi račun.', true);
    const go = async () => { try { const r = await api('/admin/ins/grant', { id, on: d.on === '1' }); await loadAdmin(); render(); toast(d.on === '1' ? (r.mailed ? 'Dostop je dodeljen – uporabnik je dobil e-pošto.' : 'Dostop je dodeljen.') : 'Dostop do Inštruktorja je odvzet.'); } catch (e) { toast(e.message, true); } };
    if (d.on === '1') return go();
    confirmBox('Odvzamem dostop do Inštruktorja? Njegovi inštruktorski podatki ostanejo shranjeni, dokler mu dostopa ne dodeliš znova ali jih sam ne izbriše. Račun DigitNotes ostane nespremenjen.', go, 'Odvzemi');
  },
  async insInvite(d) { try { await api('/admin/ins/invite', { id: d.id }); await loadAdmin(); render(); toast('Povabilo je poslano znova.'); } catch (e) { toast(e.message, true); } },
  ufPlan: d => { UF.plan = d.p; document.querySelectorAll('#uf_pl button').forEach(b => b.classList.toggle('on', b.dataset.p === d.p)); },
  uMenu: d => uMenu(d.id),
  async uState(d) {
    const u = A.users.find(x => x.id === d.id), go2 = async () => { try { await api('/admin/user/state', { id: d.id, do: d.do }); closeModal(); await loadAdmin(); render(); toast({ freeze: 'Račun je zamrznjen – uporabnik je dobil e-pošto.', queue: 'Uporabnik je v čakalni vrsti, mesto je sproščeno.', invite: 'Povabilo je poslano (velja 12 ur).', top: 'Uporabnik je na začetku vrste.' }[d.do]); } catch (e) { toast(e.message, true); } };
    if (d.do === 'freeze' || d.do === 'queue') return confirmBox(d.do === 'freeze' ? `Zamrznem račun uporabnika <b>${esc(u.name)}</b>?` : `Premaknem <b>${esc(u.name)}</b> v čakalno vrsto? Mesto dobi naslednji v vrsti.`, go2, d.do === 'freeze' ? 'Zamrzni' : 'Premakni');
    go2();
  },
  seatsEdit: () => { const se = A.seats || {}; modal(`${sheetHead('Število mest', 'Koliko uporabnikov je lahko hkrati v skupini.')}<div class="field"><label class="lbl" for="se_n">Mesta</label><input id="se_n" type="number" min="1" max="500" class="inp" value="${se.limit}"></div><p class="hint" style="margin-bottom:14px">Če mesta povečaš, prvi v čakalni vrsti takoj dobijo povabilo. Če jih zmanjšaš, nikogar ne odstranimo – nova mesta se zapolnijo, ko se sprostijo.</p><div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="seatsSave">Shrani</button></div>`); },
  async seatsSave() { try { const r = await api('/admin/seats', { n: $('se_n').value }); closeModal(); await loadAdmin(); render(); toast(r.invited ? `Shranjeno. Povabil${r.invited === 1 ? 'o poslano 1 osebi' : 'a poslana: ' + r.invited}.` : 'Število mest je shranjeno.'); } catch (e) { toast(e.message, true); } },
  async usageDays(d) { try { A.usage = await api('/admin/usage?days=' + d.n); render(); } catch (e) { toast(e.message, true); } },
  invDone: () => { history.replaceState(null, '', location.pathname); renderLogin(); },
  async userLogout(d) { await api('/admin/user/logout', { id: d.id }); toast('Uporabnik je odjavljen z vseh naprav.'); },
  delUser: d => { const u = A.users.find(x => x.id === d.id); confirmBox(`Trajno izbrišem uporabnika <b>${esc(u.name)}</b> z vsemi podatki?`, async () => { try { await api('/admin/user/delete', { id: d.id }); await loadAdmin(); render(); toast('Uporabnik izbrisan.'); } catch (e) { toast(e.message, true); } }, 'Izbriši'); },
  mfMode: (d, el) => { $('mf_m').value = d.m; $('mf_l').classList.toggle('hide', d.m !== 'sel'); el.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); },
  async sendMsg() { const all = $('mf_m').value === 'all', to = [...document.querySelectorAll('.mf_c:checked')].map(c => c.value); try { const r = await api('/admin/message', { title: $('mf_t').value, text: $('mf_x').value, all, to, email: $('mf_e').checked }); closeModal(); await loadAdmin(); S.view = 'amsg'; render(); toast(`Poslano ${r.n} uporabnikom${r.mailed ? `, ${r.mailed} po e-pošti` : ''}.`); } catch (e) { toast(e.message, true); } },
  delSent: d => confirmBox('Sporočilo se umakne tudi iz nabiralnikov prejemnikov. (Že poslanih e-poštnih sporočil ni mogoče umakniti.)', async () => { await api('/admin/sent/delete', { id: d.id }); await loadAdmin(); render(); }, 'Umakni'),
  async mailTest() { const o = $('mt_out'); o.innerHTML = 'Pošiljam …'; try { const r = await api('/admin/mailtest', { to: $('mt_to').value.trim() }); o.innerHTML = r.ok ? `<span style="color:var(--g700)">✅ Poslano prek ${esc(r.provider)} (pošiljatelj ${esc(r.sender)}). Preveri nabiralnik in mapo z neželeno pošto.</span>` : `<div class="err">❌ ${esc(r.error || 'Neznana napaka')}</div>`; } catch (e) { o.innerHTML = `<div class="err">${esc(e.message)}</div>`; } },
  importOld: () => confirmBox('Uvozim podatke iz DigitNotes 1? Obstoječi uvoženi podatki se prepišejo.', importOld, 'Uvozi', false)
};
const CHANGE = {
  festSet: (d, el) => { lss('dn2_fest', el.checked ? '1' : '0'); festSync(); render(); if (el.checked) festBurst(); },
  snowSet: (d, el) => { lss('dn2_snow', el.checked ? '1' : '0'); festSync(); },
  obAge() { const y = +$('ob_y')?.value, m = +$('ob_m')?.value, box = $('ob_parent'); if (!box) return; box.classList.toggle('hide', !(y && m && ageFrom(y, m) < 15)); },
  setDate: (d, el) => { if (el.value) { S.date = el.value; render(); } },
  lmFiles: async (d, el) => { const f = [...el.files]; el.value = ''; if (!f.length) return; LM.textDraft = $('lm_text')?.value; const box = $('lm_ph'); if (box) box.insertAdjacentHTML('beforeend', f.map(() => '<div class="ph up skel">nalagam…</div>').join('')); await uploadFiles(f, LM.nid, LM.k, LM.date); const t = LM.textDraft; LM.addGrade = $('lm_ag')?.checked; LM.grade = $('lm_g')?.value || LM.grade; lmNotesForm(); if (t != null) $('lm_text').value = t; },
  lmAddGrade: (d, el) => { LM.addGrade = el.checked; $('lm_gbox').classList.toggle('hide', !el.checked); },
  gradeTyped: (d, el) => { LM.grade = el.value; document.querySelectorAll('.gradepick button').forEach(b => b.classList.toggle('on', b.dataset.g === el.value.trim())); },
  nbFiles: async (d, el) => { const f = [...el.files]; el.value = ''; if (!f.length) return; toast(`Nalagam ${f.length} …`); await uploadFiles(f, S.nb, null, today()); render(); },
  coToggle: async (d, el) => { try { await api('/nb/coown', { id: S.nb, on: el.checked }); const n = nbOf(S.nb); n.coown = el.checked; if (!el.checked) n.co = 0; ACT.shareNb(); render(); } catch (e) { el.checked = !el.checked; toast(e.message, true); } if (!el.checked) toast('Solastništvo izklopljeno – zvezek je odstranjen pri vseh solastnikih.'); },
  shareToggle: async (d, el) => { try { const r = await api('/nb/share', { id: S.nb, on: el.checked }); const n = nbOf(S.nb); n.share = !!r.token; n.shareToken = r.token; render(); ACT.shareNb(); } catch (e) { toast(e.message, true); } },
  musicImg: async (d, el) => { const f = el.files?.[0]; if (!f) return; try { S.ai.img = await resize(f); render(); } catch { toast('Fotografije ni bilo mogoče prebrati.', true); } },
  pfNb: () => { PF.h = ''; if (hasTT()) $('pf_h').innerHTML = pfHours(); }, pfDate: () => { PF.h = ''; if (hasTT()) $('pf_h').innerHTML = pfHours(); },
  aiNb: (d, el) => { S.ai = { nid: el.value, mode: S.ai.mode, chat: null, msgs: [], busy: false, web: S.ai.web }; render(); },
  sq: () => {},
  fNb: (d, el) => { FT.nid = el.value || null; fSave(); },
  ttSet: async (d, el) => { const v = el.value, body = { d: +d.d, h: +d.h }; if (v === 'M') body.malica = true; else if (v) { const i = v.indexOf('|'); body.nid = v.slice(0, i); body.teacher = v.slice(i + 1); } try { await api('/tt/set', body); D.tt = D.tt.filter(x => !(x.d === body.d && x.h === body.h)); if (v) D.tt.push({ d: body.d, h: body.h, nid: body.nid || null, teacher: body.teacher || null, malica: body.malica ? 1 : 0 }); } catch (e) { toast(e.message, true); } },
  timeSet: async (d, el) => { const c = tm(+d.h), n = { h: +d.h, s: c[0], e: c[1] }; n[d.k] = el.value; try { await api('/times/set', n); D.times = D.times.filter(x => x.h !== n.h).concat(n); } catch (e) { toast(e.message, true); render(); } },
  setOpt: async (d, el) => { try { U = (await api('/me/settings', { [d.k]: d.inv ? !el.checked : el.checked })).user; if (d.k === 'remind' && el.checked) pushSync(true); toast('Shranjeno.'); render(); } catch (e) { toast(e.message, true); el.checked = !el.checked; } },
  itemDone: async (d, el) => { const it = D.items.find(x => x.id === d.id); try { await api('/item/save', { ...it, done: el.checked }); it.done = el.checked ? 1 : 0; render(); } catch (e) { toast(e.message, true); } }
};
function delPhotoReq(id, after) {
  const p = (D.ph || []).find(x => x.id === id);
  confirmBox(`Izbrišem fotografijo?${p?.lk ? ' Odstranila se bo tudi iz ure v urniku.' : ''}`, async () => { try { await api('/photo/delete', { id }); D.ph = D.ph.filter(x => x.id !== id); PHC.delete(id); after && after(); toast('Fotografija izbrisana.'); } catch (e) { toast(e.message, true); } }, 'Izbriši');
}
document.addEventListener('click', e => {
  if (!e.target.closest('#ctx')) $('ctx').classList.add('hide');
  if (e.target.id === 'modal') { if (!$('modal').querySelector('[data-f=pwforce]')) closeModal(); return; }
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = ACT[el.dataset.a]; if (!f) return;
  if (el.tagName === 'A' || el.tagName === 'BUTTON') e.preventDefault();
  if (el.dataset.a === 'closeModal' && el.closest('[data-f=pwforce]')) return;
  if (el.closest('#ctx')) $('ctx').classList.add('hide');
  f(el.dataset, el, e);
});
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && CHANGE[el.dataset.c]) CHANGE[el.dataset.c](el.dataset, el, e); });
document.addEventListener('input', e => { const el = e.target.closest('[data-c=gradeTyped]'); if (el) CHANGE.gradeTyped(el.dataset, el); if (e.target.id === 'sq') { SQ.q = e.target.value; searchRun(); } });
document.addEventListener('submit', e => { const f = e.target.closest('[data-f]'); if (!f) return; e.preventDefault(); if (f.dataset.f === 'openLink') { const m = /share=([A-Za-z0-9_-]{8,40})/.exec($('pl_u').value) || /^([A-Za-z0-9_-]{16,40})$/.exec($('pl_u').value.trim()); if (!m) return toast('To ni povezava do deljenega zvezka.', true); closeModal(); SHARE = m[1]; openShared(); return; }
  if (f.dataset.f === 'aiAsk') { const q = $('ai_q').value.trim(); if (q || ((S.ai.mode === 'music' || S.ai.mode === 'chat' || S.ai.mode === 'santa') && S.ai.img)) aiAsk(S.ai.mode, q); return; } FORMS[f.dataset.f]?.(); });
document.addEventListener('scroll', () => $('ctx').classList.add('hide'), true);

// ============================================================ zagon
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => { });
setInterval(() => { if (U && U.role !== 'admin' && (S.view === 'home' || S.view === 'sched') && $('modal').classList.contains('hide') && !document.hidden) render(); }, 60000);
festSync();
boot();
