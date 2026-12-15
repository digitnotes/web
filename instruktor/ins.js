/* DigitNotes Inštruktor 3.0 – evidenca inštrukcij (brez zunanjih knjižnic) */
'use strict';
const API = (window.DN_API || '').replace(/\/$/, '');
const VER = '3.2.1';

// ============================================================ ikone
const P = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  log: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5M9 7h7M9 11h5"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>', l: '<path d="m15 18-6-6 6-6"/>', r: '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M20 6 9 17l-5-5"/>', edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', alert: '<path d="m10.3 3.9-8.5 14.7A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.4L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>', chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-3"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>',
  wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0M12 20h.01"/>', copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>', archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  q: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>', play: '<path d="m6 3 14 9-14 9z"/>'
};
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

// ============================================================ pomočniki
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const pd = s => new Date(s + 'T00:00:00');
const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); };
const today = () => iso(new Date());
const wdOf = s => (pd(s).getDay() + 6) % 7;
const monOf = s => addD(s, -wdOf(s));
const fmtD = s => pd(s).toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtS = s => pd(s).toLocaleDateString('sl-SI', { day: 'numeric', month: 'numeric' });
const fmtL = s => pd(s).toLocaleDateString('sl-SI', { weekday: 'short', day: 'numeric', month: 'numeric' });
const DAYS_S = ['Pon', 'Tor', 'Sre', 'Čet', 'Pet', 'Sob', 'Ned'];
const toMin = x => +x.slice(0, 2) * 60 + +x.slice(3, 5);
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const pl = (n, a, b, c, d) => `${n} ${n % 100 === 1 ? a : n % 100 === 2 ? b : (n % 100 === 3 || n % 100 === 4) ? c : d}`;
const nUr = n => pl(n, 'ura', 'uri', 'ure', 'ur');
const hrs = m => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ' ' + r + ' min' : ''}` : `${r} min`; };
const isApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const initials = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0].toUpperCase()).join('');
const hueOf = t => { let h = 0; for (const c of String(t || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return [232, 262, 200, 330, 160, 24, 290, 190][h % 8]; };
const avatar = (s, size = '') => `<span class="av ${size}" style="--h:${hueOf(s?.id || s?.name)}">${esc(initials(s?.name))}</span>`;

function toast(m, err) { const t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = m; $('toasts').appendChild(t); setTimeout(() => t.remove(), 3800); }
function modal(html) { const m = $('modal'); m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; m.classList.remove('hide'); const f = m.querySelector('[autofocus]'); if (f) setTimeout(() => f.focus(), 50); }
function closeModal() { $('modal').classList.add('hide'); $('modal').innerHTML = ''; }
const sheetHead = (title, sub = '') => `<div class="sheet-h"><div><h3>${title}</h3>${sub ? `<p class="mut sm">${sub}</p>` : ''}</div><button class="btn btn-s btn-i x" data-a="closeModal" aria-label="Zapri">${ic('x')}</button></div>`;
let _cf = null;
function confirmBox(msg, fn, label = 'Potrdi', danger = true) { _cf = fn; modal(`<div class="row" style="align-items:flex-start;margin-bottom:18px"><span style="color:#f59e0b">${ic('alert', 'ic-l')}</span><p>${msg}</p></div><div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn ${danger ? 'btn-d' : 'btn-p'}" data-a="cfOk">${label}</button></div>`); }

// ============================================================ API
const TOKEN_KEY = 'dni_t';
let TOK = localStorage.getItem(TOKEN_KEY) || '';
async function api(path, body) {
  if (!API) throw new Error('Strežnik ni nastavljen.');
  let r;
  try { r = await fetch(API + path, { method: body !== undefined ? 'POST' : 'GET', headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(TOK ? { Authorization: 'Bearer ' + TOK } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined }); }
  catch { throw new Error('Ni povezave s strežnikom. Preveri internet.'); }
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && TOK && !path.startsWith('/auth/') && !path.startsWith('/me/password')) { hardLogout(); throw new Error(j.error || 'Prijava je potekla.'); }
  if (r.status === 428) { await refreshMe(); throw new Error('__gate'); }
  if (r.status === 503 && j.maint) { if (!path.startsWith('/auth/')) { renderMaint(j.maint); throw new Error('__gate'); } throw new Error('Aplikacija je v vzdrževanju.'); }
  if (!r.ok) throw new Error(j.error || 'Napaka (' + r.status + ')');
  return j;
}

// ============================================================ stanje
let U = null, CFG = {}, D = { set: { len: 60, subjects: [], rooms: [], modes: [] }, students: [], avail: [], lessons: [] };
let S = { view: 'home', day: today(), filter: 'all', sid: null, arch: false, q: '' };
const stOf = id => D.students.find(x => x.id === id);
const availOf = d => (D.avail.find(x => x.date === d) || {}).blocks || [];
const lessOn = d => D.lessons.filter(l => l.date === d).sort((a, b) => a.start.localeCompare(b.start));
const lessOf = id => D.lessons.find(l => l.id === id);
const lDur = l => Math.max(0, toMin(l.end) - toMin(l.start));
// barva ure: zelena = vpisana, modra = odpovedana, rumena = danes napovedana in nevpisana, rdeča = pretekla in nevpisana
function lst(l) {
  if (l.status === 'done') return 'g'; if (l.status === 'cancel') return 'b'; if (l.status === 'draft') return 'd';
  const t = today(); if (l.date < t || (l.date === t && toMin(l.end) <= nowMin())) return 'r';
  return l.date === t ? 'y' : 'n';
}
const LST_T = { g: 'Vpisana', b: 'Odpovedana', y: 'Danes · nevpisana', r: 'Ni vpisana', n: 'Napovedana', d: 'Osnutek' };
const who = l => l.studs.length === 1 ? l.studs[0].name : pl(l.studs.length, 'instruiranec', 'instruiranca', 'instruiranci', 'instruirancev');

async function boot() {
  try { CFG = await fetch(API + '/config').then(r => r.json()); } catch { CFG = {}; }
  const inv = new URLSearchParams(location.search).get('invite');
  if (inv) return renderInvite(inv);
  if (!TOK) return renderLogin();
  try { const r = await api('/me'); U = r.user; await afterLogin(); } catch (e) { if (e.message !== '__gate') renderLogin(); }
}
async function refreshMe() { try { const r = await fetch(API + '/me', { headers: { Authorization: 'Bearer ' + TOK } }); if (r.ok) { U = (await r.json()).user; gate(); } } catch { } }
function gate() {
  if (!U) { renderLogin(); return true; }
  if (U.role !== 'ins') { hardLogout('Ta račun ni inštruktorski.'); return true; }
  if (!U.termsOk || U.status === 'onboard') { renderOnboard(); return true; }
  return false;
}
async function afterLogin() {
  if (gate()) return;
  await loadData(); render(); pushSync();
  const l = new URLSearchParams(location.search).get('l');
  if (l && lessOf(l)) { history.replaceState(null, '', location.pathname); openLesson(l); }
}
async function loadData() { const r = await api('/ins/data'); Object.assign(D, r); }
function hardLogout(msg) { TOK = ''; localStorage.removeItem(TOKEN_KEY); U = null; renderLogin(msg); }
async function logout() { const sid = localStorage.getItem('dni_push'); try { if (sid) await api('/push/unsub', { id: sid }); await api('/auth/logout', {}); } catch { } localStorage.removeItem('dni_push'); try { const reg = await navigator.serviceWorker?.getRegistration(); const s = await reg?.pushManager?.getSubscription(); await s?.unsubscribe(); } catch { } hardLogout(); }

// ============================================================ PRIJAVA, POVABILO, PRIVOLITEV
let AUTH = { mode: 'login', email: '' };
const authShell = inner => `<div class="auth"><div class="authbox"><div class="authlogo"><img src="Logo.png" alt=""><div><div class="h1" style="font-size:23px">DigitNotes <span class="ins-t">Inštruktor</span></div><div class="mut sm">Evidenca inštrukcij</div></div></div>${inner}</div>
  <div class="authfoot"><a href="../index.html">DigitNotes</a> · <a href="zasebnost.html">Zasebnost</a> · <a href="pogoji.html">Pogoji uporabe</a></div></div>`;
function renderLogin(err) {
  const m = AUTH.mode; let h = '';
  if (m === 'login') h = `<form data-f="login">${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><label class="lbl" for="lu">Uporabniško ime ali e-pošta</label><input id="lu" class="inp" autocomplete="username" autocapitalize="none" required autofocus></div>
    <div class="field"><label class="lbl" for="lp">Geslo</label><input id="lp" type="password" class="inp" autocomplete="current-password" required></div>
    <button class="btn btn-p btn-w" type="submit">Prijavi se</button>
    <div class="row" style="justify-content:space-between;margin-top:14px"><button type="button" class="linkbtn" data-a="authMode" data-m="forgot">Pozabljeno geslo?</button></div>
    <p class="hint" style="margin-top:14px">Dostop do aplikacije podeli administrator DigitNotes – povabilo dobiš po e-pošti.</p></form>`;
  if (m === 'forgot') h = `<form data-f="forgot"><h2 class="h2" style="margin-top:0">Pozabljeno geslo</h2><p class="mut sm" style="margin-bottom:14px">Vpiši e-poštni naslov svojega računa. Poslali ti bomo enkratno kodo.</p>${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><label class="lbl" for="fe">E-pošta</label><input id="fe" type="email" class="inp" required autofocus value="${esc(AUTH.email)}"></div>
    <button class="btn btn-p btn-w" type="submit">Pošlji kodo</button><button type="button" class="btn btn-s btn-w" style="margin-top:8px" data-a="authMode" data-m="login">Nazaj na prijavo</button></form>`;
  if (m === 'code') h = `<form data-f="reset"><h2 class="h2" style="margin-top:0">Vpiši kodo</h2><p class="mut sm" style="margin-bottom:14px">Na <b>${esc(AUTH.email)}</b> smo poslali 6-mestno kodo.</p>${err ? `<div class="err">${esc(err)}</div>` : ''}
    <div class="field"><label class="lbl" for="rc">Koda</label><input id="rc" class="inp code" inputmode="numeric" maxlength="6" required autofocus></div>
    <div class="field"><label class="lbl" for="rp">Novo geslo</label><input id="rp" type="password" class="inp" minlength="8" autocomplete="new-password" required></div>
    <button class="btn btn-p btn-w" type="submit">Nastavi geslo</button></form>`;
  $('app').innerHTML = authShell(h);
}
function renderMaint(m) { $('app').innerHTML = authShell(`<div class="notice o">${ic('alert')}<div><b>Aplikacija je v vzdrževanju.</b>${m?.note ? `<br>${esc(m.note)}` : ''}</div></div><button class="btn btn-s btn-w" style="margin-top:12px" data-a="reload">Poskusi znova</button>`); }
let INV = null;
async function renderInvite(tok) {
  $('app').innerHTML = authShell('<div class="mut sm" style="text-align:center;padding:20px">Nalagam povabilo …</div>');
  try { INV = { tok, ...(await api('/invite/info?app=ins&t=' + encodeURIComponent(tok))) }; }
  catch (e) { $('app').innerHTML = authShell(`<div class="notice o">${ic('alert')}<div>${esc(e.message)}</div></div><button class="btn btn-s btn-w" style="margin-top:14px" data-a="invDone">Na prijavo</button>`); return; }
  $('app').innerHTML = authShell(`<form data-f="invite"><h2 class="h2" style="margin-top:0">Pozdravljen/-a, ${esc(INV.name.split(' ')[0])}!</h2>
    <p class="mut sm" style="margin-bottom:14px">Povabljen si v aplikacijo <b>DigitNotes Inštruktor</b>. Izberi si uporabniško ime in geslo.</p><div id="inv_err"></div>
    <div class="field"><label class="lbl">E-pošta</label><input class="inp" value="${esc(INV.email)}" disabled></div>
    <div class="field"><label class="lbl" for="iv_u">Uporabniško ime</label><input id="iv_u" class="inp" autocapitalize="none" autocomplete="username" pattern="[A-Za-z0-9._-]{3,30}" required autofocus></div>
    <div class="field"><label class="lbl" for="iv_p">Geslo (vsaj 8 znakov)</label><input id="iv_p" type="password" class="inp" minlength="8" autocomplete="new-password" required></div>
    <div class="field"><label class="lbl" for="iv_r">Ponovi geslo</label><input id="iv_r" type="password" class="inp" minlength="8" autocomplete="new-password" required></div>
    <button class="btn btn-p btn-w" type="submit">Aktiviraj račun</button></form>`);
}
function renderOnboard() {
  const yNow = new Date().getFullYear(), ys = []; for (let y = yNow - 15; y >= yNow - 80; y--) ys.push(y);
  const months = ['januar', 'februar', 'marec', 'april', 'maj', 'junij', 'julij', 'avgust', 'september', 'oktober', 'november', 'december'];
  $('app').innerHTML = authShell(`<form data-f="onboard"><h2 class="h2" style="margin-top:0">Dobrodošel, ${esc((U.name || '').split(' ')[0])}!</h2>
    <p class="mut sm" style="margin-bottom:14px">Preden začneš, potrebujemo nekaj potrditev.</p>
    <div class="field"><label class="lbl">Mesec in leto rojstva</label><div class="row"><select id="ob_m" class="inp"><option value="">Mesec</option>${months.map((x, i) => `<option value="${String(i + 1).padStart(2, '0')}">${x}</option>`).join('')}</select><select id="ob_y" class="inp"><option value="">Leto</option>${ys.map(y => `<option>${y}</option>`).join('')}</select></div><p class="hint">Inštruktorski račun lahko uporabljaš od 15. leta naprej.</p></div>
    <div class="notice b sm" style="margin-bottom:12px">${ic('shield')}<div>Ker vpisuješ podatke o svojih instruirancih, si za te podatke <b>upravljavec</b> ti, DigitNotes pa jih zate le hrani (obdelovalec). Vpisuj samo, kar potrebuješ za evidenco – brez telefonov, naslovov in zdravstvenih podatkov.</div></div>
    <label class="chk" style="margin-bottom:10px"><input type="checkbox" id="ob_a"><span>Prebral sem in se strinjam s <a href="pogoji.html" target="_blank" rel="noopener">pogoji uporabe</a> (vključno z dogovorom o obdelavi podatkov) in <a href="zasebnost.html" target="_blank" rel="noopener">politiko zasebnosti</a>.</span></label>
    <label class="chk" style="margin-bottom:16px"><input type="checkbox" id="ob_b"><span>Instruiranci (pri mladoletnih njihovi starši) vedo, da vodim evidenco inštrukcij v tej aplikaciji.</span></label>
    <div id="ob_err" class="err hide"></div><button class="btn btn-p btn-w" type="submit">Nadaljuj</button><button type="button" class="btn btn-s btn-w" style="margin-top:8px" data-a="logout">Odjava</button></form>`);
}
const FORMS = {
  async login() {
    const b = document.querySelector('[data-f=login] button[type=submit]'); b.disabled = true;
    try { const r = await api('/auth/login', { login: $('lu').value.trim(), password: $('lp').value, app: 'ins' }); TOK = r.token; localStorage.setItem(TOKEN_KEY, TOK); U = r.user; await afterLogin(); }
    catch (e) { if (e.message !== '__gate') renderLogin(e.message); }
  },
  async forgot() { AUTH.email = $('fe').value.trim(); try { await api('/auth/reset/request', { email: AUTH.email }); AUTH.mode = 'code'; renderLogin(); } catch (e) { renderLogin(e.message); } },
  async reset() { try { await api('/auth/reset/confirm', { email: AUTH.email, code: $('rc').value, password: $('rp').value }); AUTH.mode = 'login'; renderLogin(); toast('Geslo je nastavljeno. Prijavi se.'); } catch (e) { renderLogin(e.message); } },
  async invite() {
    const e = $('inv_err'), p1 = $('iv_p').value;
    if (p1 !== $('iv_r').value) { e.innerHTML = '<div class="err">Gesli se ne ujemata.</div>'; return; }
    try { const r = await api('/invite/accept', { t: INV.tok, username: $('iv_u').value.trim(), password: p1, app: 'ins' }); history.replaceState(null, '', location.pathname); TOK = r.token; localStorage.setItem(TOKEN_KEY, TOK); U = r.user; await afterLogin(); }
    catch (er) { if (er.message !== '__gate') e.innerHTML = `<div class="err">${esc(er.message)}</div>`; }
  },
  async onboard() {
    const y = $('ob_y').value, m = $('ob_m').value, er = $('ob_err');
    if (!$('ob_a').checked || !$('ob_b').checked) { er.textContent = 'Za uporabo potrdi obe izjavi.'; er.classList.remove('hide'); return; }
    try { const r = await api('/me/onboard', { accept: true, birthYm: y && m ? `${y}-${m}` : '' }); U = r.user; await afterLogin(); }
    catch (e) { if (e.message !== '__gate') { er.textContent = e.message; er.classList.remove('hide'); } }
  },
  async pw() {
    const a = $('pw_n').value; if (a.length < 8) return toast('Geslo mora imeti vsaj 8 znakov.', true); if (a !== $('pw_r').value) return toast('Gesli se ne ujemata.', true);
    try { await api('/me/password', { old: $('pw_o').value, password: a }); closeModal(); toast('Geslo je spremenjeno.'); } catch (e) { toast(e.message, true); }
  }
};

// ============================================================ OGRODJE
const NAV = [['home', 'Domov', 'home'], ['log', 'Dnevnik', 'log'], ['cal', 'Koledar', 'cal'], ['studs', 'Instruiranci', 'users'], ['set', 'Nastavitve', 'gear']];
function shell(inner) {
  const act = { stud: 'studs' }[S.view] || S.view, red = D.lessons.filter(l => lst(l) === 'r' || lst(l) === 'd').length;
  return `<div class="app ins"><header class="top" id="top"><div class="topin">
    <a class="brand" href="#" data-a="go" data-v="home"><img src="Logo.png" alt="">DigitNotes <span class="ins-t">Inštruktor</span></a><span style="flex:1"></span>
    <button class="topbtn" data-a="planForm" aria-label="Napovej uro">${ic('plus')}</button></div></header>
    <main class="wrap" id="main"><div class="view">${inner}</div></main>
    <nav class="nav">${NAV.map(([v, l, i]) => `<button class="${act === v ? 'on' : ''}" data-a="go" data-v="${v}">${ic(i)}<span>${l}</span>${v === 'log' && red ? `<span class="nbadge">${red}</span>` : ''}</button>`).join('')}</nav></div>`;
}
function render() {
  if (!U || gate()) return;
  const V = { home: vHome, log: vLog, cal: vCal, studs: vStuds, stud: vStud, set: vSet };
  $('app').innerHTML = shell((V[S.view] || vHome)());
  const c = $('clock'); if (c) c.textContent = new Date().toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' });
  const t = $('top'); if (t) t.classList.toggle('sc', scrollY > 4);
  if (S.view === 'cal') { const n = document.querySelector('.tl .now') || document.querySelector('.tl .les') || document.querySelector('.tl .blk'); const box = document.querySelector('.tlwrap'); if (n && box && !S.calScrolled) { box.scrollTop = Math.max(0, n.offsetTop - 80); S.calScrolled = true; } }
}
function go(v) { S.view = v; S.calScrolled = false; render(); scrollTo(0, 0); }
addEventListener('scroll', () => { const t = $('top'); if (t) t.classList.toggle('sc', scrollY > 4); }, { passive: true });
setInterval(() => { if (U && !document.hidden && $('modal').classList.contains('hide') && ['home', 'log', 'cal'].includes(S.view)) render(); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && U && U.termsOk) loadData().then(() => { if ($('modal').classList.contains('hide')) render(); }).catch(() => { }); });

// ============================================================ DOMOV
function lessonRow(l, showDate) {
  const c = lst(l), s1 = l.studs[0];
  return `<button class="lrow c-${c}" data-a="openLesson" data-id="${l.id}"><span class="lbar"></span><span class="ltime"><b>${l.start}</b><small>${l.end}</small></span>
    ${l.kind === 'group' ? `<span class="av grp">${ic('users', 'ic-s')}</span>` : avatar(s1)}
    <span class="grow"><b>${esc(who(l))}</b><small>${[showDate ? fmtL(l.date) : '', l.subject, l.room].filter(Boolean).map(esc).join(' · ')}${l.status === 'done' && l.topic ? ' · ' + esc(l.topic.slice(0, 60)) : ''}</small></span>
    <span class="lst c-${c}">${LST_T[c]}</span></button>`;
}
function vHome() {
  const t = today(), td = lessOn(t).filter(l => l.status !== 'cancel'), now = nowMin();
  const done = td.filter(l => l.status === 'done').length, todo = td.filter(l => l.status === 'plan' || l.status === 'draft').length, drafts = D.lessons.filter(l => l.status === 'draft').length;
  const nx = td.find(l => l.status === 'plan' && toMin(l.end) > now), red = D.lessons.filter(l => lst(l) === 'r' || lst(l) === 'd');
  const wk = monOf(t), week = D.lessons.filter(l => l.date >= wk && l.date <= addD(wk, 6) && l.status !== 'cancel');
  const wMin = week.reduce((a, l) => a + lDur(l), 0), act = D.students.filter(s => !s.archived).length;
  const h = new Date().getHours(), greet = h < 10 ? 'Dobro jutro' : h < 18 ? 'Dober dan' : 'Dober večer';
  const av = availOf(t);
  return `${installCard()}${notifCard()}
  <div class="hello"><div><div class="mut sm">${greet},</div><div class="h1">${esc((U.name || '').split(' ')[0])}</div></div><div style="text-align:right"><div class="mut xs" style="text-transform:capitalize">${fmtD(t)}</div><div class="clock" id="clock"></div></div></div>
  <div class="ihero"><div class="ih-l"><div class="ih-k">Danes</div><div class="ih-n">${td.length}<small> ${td.length === 1 ? 'ura' : td.length === 2 ? 'uri' : td.length > 2 && td.length < 5 ? 'ure' : 'ur'}</small></div>
    <div class="ih-s">${td.length ? `${done} vpisanih · ${todo} napovedanih` : av.some(b => b.t !== 'busy') ? 'Ni napovedanih ur – imaš prost termin.' : 'Danes ni napovedanih inštrukcij.'}</div></div>
    <div class="ih-r">${(() => { const tot = td.length || 1, p = done / tot, C = 2 * Math.PI * 34; return `<svg viewBox="0 0 80 80" class="iring"><circle cx="40" cy="40" r="34" stroke="rgba(255,255,255,.22)"/><circle cx="40" cy="40" r="34" stroke="#fde68a" stroke-dasharray="${(C * p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 40 40)"/></svg><b>${td.length ? Math.round(p * 100) + '%' : '–'}</b>`; })()}</div>
    ${nx ? `<button class="ih-next" data-a="openLesson" data-id="${nx.id}">${ic('clock', 'ic-s')}<span class="grow"><b>${toMin(nx.start) <= now ? 'Poteka zdaj' : 'Naslednja'} · ${nx.start}–${nx.end}</b><small>${esc(who(nx))}${nx.subject ? ' · ' + esc(nx.subject) : ''}${toMin(nx.start) > now ? ` · čez ${hrs(toMin(nx.start) - now)}` : ''}</small></span>${ic('r', 'ic-s')}</button>` : ''}</div>
  ${red.length ? `<button class="notice r" style="width:100%;text-align:left;margin-top:12px" data-a="logFilter" data-f="todo">${ic('alert')}<div class="grow"><b>Za vpis: ${nUr(red.length)}</b><br><span class="sm">${drafts ? `${drafts} ${drafts === 1 ? 'osnutek' : 'osnutkov'} in nevpisane ure – ` : ''}tapni in dokončaj vpis.</span></div>${ic('r', 'ic-s')}</button>` : ''}
  <div class="istats"><div class="card pad"><div class="mut xs">Ta teden</div><b>${nUr(week.length)}</b><small>${hrs(wMin)}</small></div><div class="card pad"><div class="mut xs">Instruiranci</div><b>${act}</b><small>aktivnih</small></div><div class="card pad"><div class="mut xs">Ta mesec</div><b>${D.lessons.filter(l => l.date.slice(0, 7) === t.slice(0, 7) && l.status === 'done').length}</b><small>vpisanih ur</small></div></div>
  <div class="quick iq"><button data-a="planForm">${tile('plus', 245)}Napovej uro</button><button data-a="availForm" data-d="${t}">${tile('cal', 160)}Razpoložljivost</button><button data-a="studForm">${tile('user', 290)}Instruiranec</button><button data-a="go" data-v="log">${tile('log', 30)}Dnevnik</button></div>
  <h2 class="h2">${ic('cal')} Današnji koledar <button class="btn btn-s btn-sm r" data-a="calDay" data-d="${t}">Odpri</button></h2>
  ${lessOn(t).length ? `<div class="card list">${lessOn(t).map(l => lessonRow(l)).join('')}</div>` : `<div class="card empty sm">${av.length ? `Razpoložljivost danes: ${av.map(b => `<span class="avp t-${b.t}">${b.s}–${b.e}</span>`).join(' ')}<br>` : ''}Danes nimaš napovedanih ur.<br><button class="btn btn-p btn-sm" style="margin-top:10px" data-a="planForm">${ic('plus', 'ic-s')} Napovej uro</button></div>`}
  ${(() => { const up = D.lessons.filter(l => l.date > t && l.date <= addD(t, 7) && l.status === 'plan').slice(0, 5); return up.length ? `<h2 class="h2">${ic('clock')} Prihodnji dnevi</h2><div class="card list">${up.map(l => lessonRow(l, true)).join('')}</div>` : ''; })()}`;
}
const tile = (icon, h) => `<span class="si" style="--h:${h};--s:70%" aria-hidden="true">${ic(icon)}</span>`;

// ============================================================ DNEVNIK
function vLog() {
  return `<div class="row" style="margin:6px 0 10px"><div class="h1 grow">Dnevnik</div><div class="seg vsw"><button class="${S.logMode !== 'list' ? 'on' : ''}" data-a="logMode" data-m="grid">${ic('cal', 'ic-s')} Urnik</button><button class="${S.logMode === 'list' ? 'on' : ''}" data-a="logMode" data-m="list">${ic('log', 'ic-s')} Seznam</button></div></div>
  ${S.logMode === 'list' ? logList() : logGrid()}`;
}
// barve predmetov kot v šolskem urniku
const subjHue = n => { let h = 0; for (const c of String(n || '')) h = (h * 33 + c.charCodeAt(0)) >>> 0; return [200, 140, 30, 280, 350, 90, 230, 170, 50, 310][h % 10]; };
const subjAb = n => (String(n || 'INŠ').replace(/[^A-Za-zČŠŽčšž ]/g, '').trim().slice(0, 3) || 'INŠ').toUpperCase();
const ST_IC = { g: 'check', b: 'ban', y: 'clock', r: 'alert', n: '', d: 'edit' };
function logGrid() {
  const t = today(), mon = S.lwk || monOf(t), days = Array.from({ length: 7 }, (_, i) => addD(mon, i));
  const wl = D.lessons.filter(l => l.date >= mon && l.date <= addD(mon, 6));
  const show = days.filter((d, i) => i < 5 || wl.some(l => l.date === d));
  let a = 14 * 60, b = 18 * 60; wl.forEach(l => { a = Math.min(a, toMin(l.start)); b = Math.max(b, toMin(l.end)); });
  a = Math.floor(a / 60) * 60; b = Math.ceil(b / 60) * 60; const PXG = 1.25, H = (b - a) * PXG;
  let hours = ''; for (let m = a; m <= b; m += 60) hours += `<div class="ghr" style="top:${(m - a) * PXG}px"><span>${hm(m)}</span></div>`;
  const cnt = k => D.lessons.filter(x => x.date <= t && lst(x) === k).length, todo = cnt('r') + cnt('y') + D.lessons.filter(x => x.status === 'draft').length;
  return `<div class="wkbar"><button class="btn btn-s btn-i" data-a="logWeek" data-n="-7" aria-label="Prejšnji teden">${ic('l')}</button><div class="grow" style="text-align:center"><b>${fmtS(mon)} – ${fmtS(addD(mon, 6))}</b><div class="mut xs">${nUr(wl.filter(l => l.status !== 'cancel').length)} · ${wl.filter(l => l.status === 'done').length} vpisanih</div></div>${mon !== monOf(t) ? `<button class="btn btn-s btn-sm" data-a="logWeek" data-n="0">Danes</button>` : ''}<button class="btn btn-s btn-i" data-a="logWeek" data-n="7" aria-label="Naslednji teden">${ic('r')}</button></div>
  ${todo ? `<button class="notice r" style="width:100%;text-align:left;margin-bottom:10px" data-a="logTodo">${ic('alert')}<div class="grow sm"><b>Za vpis: ${todo}</b> – nevpisane ure in osnutki. Tapni za seznam.</div></button>` : ''}
  <div class="tt card" style="--n:${show.length}"><div class="tth"><div></div>${show.map(d => `<div class="${d === t ? 'td' : ''}"><small>${DAYS_S[wdOf(d)]}</small><b>${+d.slice(8)}.${+d.slice(5, 7)}.</b></div>`).join('')}</div>
    <div class="ttb" style="height:${H + 6}px"><div class="ttt">${hours}</div>${show.map(d => `<div class="ttc ${d === t ? 'td' : ''}" data-a="ttTap" data-d="${d}">${d === t && nowMin() >= a && nowMin() <= b ? `<div class="gnow" style="top:${(nowMin() - a) * PXG}px"></div>` : ''}${lessOn(d).map(l => { const c = lst(l), h = Math.max(34, lDur(l) * PXG); return `<button class="gl c-${c} k-${l.status}" style="top:${(toMin(l.start) - a) * PXG}px;height:${h - 2}px;--sh:${subjHue(l.subject)}" data-a="openLesson" data-id="${l.id}" title="${esc(`${l.start}–${l.end} ${l.subject || ''} · ${who(l)}`)}"><b>${esc(subjAb(l.subject))}</b><small>${l.start}</small>${h > 50 ? `<small class="gw">${esc(l.studs.length === 1 ? initials(l.studs[0].name) : l.studs.length + '×')}</small>` : ''}${ST_IC[c] ? `<i class="gst">${ic(ST_IC[c])}</i>` : ''}</button>`; }).join('')}</div>`).join('')}</div></div>
  <div class="legend" style="margin-top:10px"><span class="c-y">danes</span><span class="c-r">nevpisana</span><span class="c-d">osnutek</span><span class="c-g">vpisana</span><span class="c-b">odpovedana</span></div>
  <p class="hint" style="margin:4px 4px 0">Tapni uro za vpis. Tapni prazno polje, da tja napoveš novo uro.</p>`;
}
function logList() {
  const t = today(), F = S.filter;
  let l = D.lessons.filter(x => x.date <= t || x.status === 'draft');
  if (F === 'todo') l = l.filter(x => ['r', 'y', 'd'].includes(lst(x))); else if (F === 'done') l = l.filter(x => x.status === 'done'); else if (F === 'cancel') l = l.filter(x => x.status === 'cancel');
  l.sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start));
  const by = {}; l.slice(0, 200).forEach(x => (by[x.date] = by[x.date] || []).push(x));
  const cnt = k => D.lessons.filter(x => (x.date <= t || x.status === 'draft') && (k === 'todo' ? ['r', 'y', 'd'].includes(lst(x)) : k === 'done' ? x.status === 'done' : x.status === 'cancel')).length;
  return `<div class="row" style="gap:6px;overflow-x:auto;margin-bottom:10px">${[['all', 'Vse'], ['todo', `Za vpis (${cnt('todo')})`], ['done', 'Vpisane'], ['cancel', 'Odpovedane']].map(([k, n]) => `<button class="btn btn-sm ${F === k ? 'btn-k' : 'btn-s'}" data-a="logFilter" data-f="${k}">${n}</button>`).join('')}</div>
  <div class="legend"><span class="c-y">danes, nevpisana</span><span class="c-r">pretekla, nevpisana</span><span class="c-d">osnutek</span><span class="c-g">vpisana</span><span class="c-b">odpovedana</span></div>
  ${Object.keys(by).length ? Object.entries(by).map(([d, ls]) => `<div class="dayh"><b style="text-transform:capitalize">${d === t ? 'Danes' : d === addD(t, -1) ? 'Včeraj' : fmtD(d)}</b><span class="mut xs">${nUr(ls.length)}</span></div><div class="card list" style="margin-bottom:12px">${ls.sort((a, b) => a.start.localeCompare(b.start)).map(x => lessonRow(x)).join('')}</div>`).join('')
      : `<div class="card empty">${F === 'todo' ? `${tile('check', 150)}<br><b>Vse ure so vpisane.</b>` : `${tile('log', 245)}<br><b>Dnevnik je prazen.</b><p class="sm" style="margin-top:6px">Napovej uro v koledarju – po uri jo tukaj vpišeš.</p>`}</div>`}`;
}

// ============================================================ VPIS URE
let LE = null;
function openLesson(id) {
  const l = lessOf(id); if (!l) return;
  const future = l.date > today() || (l.date === today() && toMin(l.start) > nowMin() + 30 && l.status === 'plan');
  if (future) return planForm({ id });
  LE = { id, kind: l.kind, open: -1, tOpen: new Set(), nOpen: new Set(), start: l.start, end: l.end, studs: l.studs.map(s => ({ ...s, p: s.p ?? null, a: s.a || l.start, d: s.d || l.end, n: s.n || '' })) };
  const c = lst(l);
  const others = D.students.filter(s => !s.archived && !LE.studs.some(x => x.id === s.id));
  modal(`${sheetHead(`${esc(l.subject || 'Inštrukcija')} · ${l.kind === 'group' ? 'množična ura' : 'solo ura'}`, `<span style="text-transform:capitalize">${fmtD(l.date)}</span> · napovedano ${l.start}–${l.end}${l.room ? ' · ' + esc(l.room) : ''}${l.mode ? ' · ' + esc(l.mode) : ''}`)}
    <div class="lstate c-${c}">${LST_T[c]}</div>
    ${presLegend(l.kind)}
    <div class="card list" id="le_list">${leRows(l)}</div>
    ${l.kind === 'solo' ? `<div class="row" style="margin-top:12px"><div class="field grow"><label class="lbl" for="le_s">Začetek</label><input id="le_s" type="time" class="inp" value="${l.start}"></div><div class="field grow"><label class="lbl" for="le_e">Konec</label><input id="le_e" type="time" class="inp" value="${l.end}"></div></div>`
      : others.length ? `<div class="row" style="margin:10px 0 4px"><select id="le_add" class="inp grow"><option value="">+ Dodaj instruiranca …</option>${others.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select><button class="btn btn-s" data-a="leAdd">Dodaj</button></div>` : ''}
    <div class="field" style="margin-top:12px"><label class="lbl" for="le_t">Snov</label><textarea id="le_t" class="inp" rows="3" maxlength="3000" placeholder="npr. Kvadratna enačba – razcep, diskriminanta">${esc(l.topic || '')}</textarea></div>
    <div class="field"><label class="lbl" for="le_n">Opombe k uri (neobvezno)</label><textarea id="le_n" class="inp" rows="2" maxlength="1500" placeholder="npr. za domov: vaje 4–8">${esc(l.note || '')}</textarea></div>
    <div class="row" style="gap:8px"><button class="btn btn-s grow" data-a="leDraft">${ic('edit', 'ic-s')} Shrani osnutek</button><button class="btn btn-p grow" data-a="leSave">${ic('check', 'ic-s')} ${l.status === 'done' ? 'Shrani' : 'Vpiši uro'}</button></div>
    <p class="hint" style="margin:6px 2px 0">Osnutek se shrani, a se ne šteje v evidenco, dokler uro ne vpišeš.</p>
    <div class="row" style="margin-top:10px;gap:8px"><button class="btn btn-s grow" data-a="planForm" data-id="${l.id}">${ic('cal', 'ic-s')} Prestavi</button>${l.status !== 'cancel' ? `<button class="btn btn-s grow cbtn" data-a="leCancel">${ic('ban', 'ic-s')} Odpovej</button>` : `<button class="btn btn-s grow" data-a="leRestore">Obnovi</button>`}<button class="btn btn-d btn-i" data-a="leDel" aria-label="Izbriši">${ic('trash', 'ic-s')}</button></div>`);
}
const PRES_IC = { null: 'check', 1: 'check', 0: 'x', 2: 'clock' };
const presLegend = kind => `<div class="pleg"><span><i style="background:#2e9d4c">${ic('check')}</i>prisoten</span><span><i style="background:#d93a26">${ic('x')}</i>odsoten</span>${kind === 'group' ? `<span><i style="background:#f2a20c">${ic('clock')}</i>zamuda – nastavi pri ikoni ure</span>` : ''}</div>`;
function lateTxt(s) {
  const late = toMin(s.a) - toMin(LE.start), early = toMin(LE.end) - toMin(s.d), t = [];
  if (late > 0) t.push(`zamuda ${late} min`); if (early > 0) t.push(`odšel ${early} min prej`); return t.join(' · ');
}
function leRows(l) {
  return LE.studs.map((s, i) => { const p = s.p ?? null, open = LE.open === i, here = p === 1 || p === 2, tO = LE.tOpen.has(i) && here && l.kind === 'group', nO = LE.nOpen.has(i);
    return `<div class="lerow st${p}"><button type="button" class="pres s${p}${open ? ' open' : ''}" data-a="presOpen" data-i="${i}" aria-label="Prisotnost: ${p === 1 ? 'prisoten' : p === 0 ? 'odsoten' : p === 2 ? 'zamuda' : 'ni določeno'}">${ic(PRES_IC[p])}</button>
      <span class="nm">${esc(s.name)}${p === 2 ? `<small class="plate">${lateTxt(s)}</small>` : s.n && !nO ? `<small class="pnote">${esc(s.n)}</small>` : ''}</span>
      ${open ? `<span class="presopt"><button type="button" class="o1" data-a="presSet" data-i="${i}" data-v="1" aria-label="Prisoten">${ic('check')}</button><button type="button" class="o0" data-a="presSet" data-i="${i}" data-v="0" aria-label="Odsoten">${ic('x')}</button></span>`
        : `<span class="rtools">${here && l.kind === 'group' ? `<button type="button" class="rt ${p === 2 ? 'on2' : ''} ${tO ? 'act' : ''}" data-a="leTimes" data-i="${i}" aria-label="Čas prihoda in odhoda">${ic('clock')}</button>` : ''}<button type="button" class="rt ${s.n ? 'on' : ''} ${nO ? 'act' : ''}" data-a="leNote" data-i="${i}" aria-label="Opomba za udeleženca">${ic('edit')}</button></span>`}
      ${tO ? `<div class="ptimes"><span class="mut xs">prihod</span><input type="time" class="inp" value="${s.a}" data-c="leT" data-i="${i}" data-k="a"><span class="mut">–</span><input type="time" class="inp" value="${s.d}" data-c="leT" data-i="${i}" data-k="d"><span class="mut xs">odhod</span></div>` : ''}
      ${nO ? `<div class="pnotes"><textarea class="inp" rows="2" maxlength="300" placeholder="Opomba za ${esc(s.name.split(' ')[0])} (npr. pozabil zvezek, odlično sodeloval)" data-c="leN" data-i="${i}">${esc(s.n)}</textarea></div>` : ''}</div>`; }).join('');
}
async function leSave(status) {
  const l = lessOf(LE.id); if (!l) return;
  document.querySelectorAll('[data-c=leN]').forEach(el => { LE.studs[+el.dataset.i].n = el.value.trim(); });
  const b = { ...l, status, topic: $('le_t')?.value.trim() ?? l.topic, note: $('le_n')?.value.trim() ?? l.note };
  if (l.kind === 'solo' && $('le_s')) { b.start = $('le_s').value; b.end = $('le_e').value; if (!b.start || !b.end || b.start >= b.end) return toast('Preveri začetek in konec ure.', true); LE.studs[0].a = b.start; LE.studs[0].d = b.end; if (LE.studs[0].p === 2) LE.studs[0].p = 1; }
  if (status === 'done' && LE.studs.some(s => s.p == null)) return toast(l.kind === 'solo' ? 'Označi, ali je instruiranec prišel (krogec pred imenom), ali shrani osnutek.' : 'Označi prisotnost za vse (krogec pred imenom) ali shrani osnutek.', true);
  b.studs = LE.studs.map(s => ({ id: s.id, name: s.name, p: s.p, a: s.p === 1 || s.p === 2 ? s.a : null, d: s.p === 1 || s.p === 2 ? s.d : null, n: s.n || '' }));
  if (status === 'done' && l.kind === 'group' && !b.studs.some(s => s.p)) return toast('Označi vsaj enega prisotnega ali uro odpovej.', true);
  try { await api('/ins/lesson/save', b); await loadData(); closeModal(); render(); toast(status === 'done' ? 'Ura je vpisana ✓' : status === 'draft' ? 'Osnutek je shranjen – ura se še ne šteje.' : status === 'cancel' ? 'Ura je odpovedana.' : 'Shranjeno.'); } catch (e) { toast(e.message, true); }
}

// ============================================================ NAPOVED URE
let PF = {};
function planForm(o = {}) {
  const l = o.id ? lessOf(o.id) : null, set = D.set, act = D.students.filter(s => !s.archived);
  if (!act.length) return confirmBox('Najprej dodaj vsaj enega instruiranca.', () => studForm(), 'Dodaj instruiranca', false);
  const st = o.sid ? stOf(o.sid) : null;
  PF = { id: l?.id || null, kind: l?.kind || 'solo', sel: new Set(l ? l.studs.filter(s => s.id).map(s => s.id) : st ? [st.id] : []) };
  const date = l?.date || o.d || S.day || today(), start = l?.start || o.s || (() => { const m = Math.ceil((nowMin() + 15) / 15) * 15; return hm(Math.min(m, 20 * 60)); })();
  const end = l?.end || hm(Math.min(toMin(start) + set.len, 23 * 60 + 59)), subj = l?.subject || st?.subjects?.[0] || set.subjects[0] || '';
  const opt = (list, cur) => [...new Set([...(cur ? [cur] : []), ...list])].map(x => `<option ${x === cur ? 'selected' : ''}>${esc(x)}</option>`).join('');
  modal(`${sheetHead(l ? 'Uredi napovedano uro' : 'Napovej uro', 'Ura se pokaže v koledarju in dnevniku. 5 minut po začetku te opomnim.')}
    <div class="seg" style="margin-bottom:14px"><button class="${PF.kind === 'solo' ? 'on' : ''}" data-a="pfKind" data-k="solo">${ic('user', 'ic-s')} Solo ura</button><button class="${PF.kind === 'group' ? 'on' : ''}" data-a="pfKind" data-k="group">${ic('users', 'ic-s')} Množična ura</button></div>
    <div class="lbl" id="pf_lbl">${PF.kind === 'solo' ? 'Instruiranec' : 'Instruiranci'}</div><div class="spick" id="pf_st">${pfStuds()}</div>
    <div class="row" style="margin-top:12px"><div class="field grow"><label class="lbl" for="pf_d">Datum</label><input id="pf_d" type="date" class="inp" value="${date}" data-c="pfChk"></div></div>
    <div class="row"><div class="field grow"><label class="lbl" for="pf_s">Začetek</label><input id="pf_s" type="time" class="inp" value="${start}" data-c="pfStart"></div><div class="field grow"><label class="lbl" for="pf_e">Konec</label><input id="pf_e" type="time" class="inp" value="${end}" data-c="pfChk"></div></div>
    <div id="pf_w"></div>
    <div class="row"><div class="field grow"><label class="lbl" for="pf_sub">Predmet</label><select id="pf_sub" class="inp">${opt(set.subjects, subj)}<option value="">— brez —</option></select></div></div>
    <div class="row"><div class="field grow"><label class="lbl" for="pf_r">Prostor</label><select id="pf_r" class="inp">${opt(set.rooms, l?.room || set.rooms[0] || '')}<option value="">— brez —</option></select></div><div class="field grow"><label class="lbl" for="pf_m">Način</label><select id="pf_m" class="inp">${opt(set.modes, l?.mode || set.modes[0] || '')}<option value="">— brez —</option></select></div></div>
    <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="pfSave">${l ? 'Shrani' : 'Napovej uro'}</button></div>`);
  pfCheck();
}
function pfStuds() {
  return D.students.filter(s => !s.archived || PF.sel.has(s.id)).map(s => `<button type="button" class="${PF.sel.has(s.id) ? 'on' : ''}" data-a="pfStud" data-id="${s.id}">${avatar(s, 'sm')}<span>${esc(s.name)}</span>${PF.kind === 'group' ? `<i>${PF.sel.has(s.id) ? ic('check', 'ic-s') : ''}</i>` : ''}</button>`).join('');
}
function pfCheck() {   // opozorilo, če ura pade v »ne morem« ali se prekriva z drugo uro
  const w = $('pf_w'); if (!w) return; const d = $('pf_d').value, s = $('pf_s').value, e = $('pf_e').value; if (!d || !s || !e) return (w.innerHTML = '');
  const a = toMin(s), b = toMin(e), out = [];
  if (b <= a) out.push('Konec mora biti po začetku.');
  const bl = availOf(d), busy = bl.find(x => x.t === 'busy' && toMin(x.s) < b && toMin(x.e) > a), maybe = bl.find(x => x.t === 'maybe' && toMin(x.s) < b && toMin(x.e) > a);
  if (busy) out.push(`Ta čas je v koledarju označen kot »ne morem« (${busy.s}–${busy.e}).`); else if (maybe) out.push(`Ta čas je označen kot »pod vprašajem« (${maybe.s}–${maybe.e}).`);
  const ov = lessOn(d).find(l => l.id !== PF.id && l.status !== 'cancel' && toMin(l.start) < b && toMin(l.end) > a); if (ov) out.push(`Prekriva se z uro ${ov.start}–${ov.end} (${who(ov)}).`);
  if (bl.length && !busy && !maybe && !bl.some(x => x.t === 'avail' && toMin(x.s) <= a && toMin(x.e) >= b)) out.push('Ura je izven tvojih predvidenih terminov.');
  w.innerHTML = out.length ? `<div class="notice o sm" style="margin-bottom:12px">${ic('alert')}<div>${out.map(esc).join('<br>')}</div></div>` : '';
}

// ============================================================ KOLEDAR
const T0 = 7 * 60, T1 = 22 * 60, PX = 1.1;   // 07:00–22:00, 1,1 px na minuto
function vCal() {
  const d = S.day, mon = monOf(d), t = today(), bl = availOf(d), ls = lessOn(d);
  const days = Array.from({ length: 7 }, (_, i) => addD(mon, i));
  let hours = ''; for (let m = T0; m <= T1; m += 60) hours += `<div class="hr" style="top:${(m - T0) * PX}px"><span>${hm(m)}</span></div>`;
  const blk = bl.map((b, i) => `<button class="blk t-${b.t}" style="top:${(Math.max(T0, toMin(b.s)) - T0) * PX}px;height:${Math.max(14, (Math.min(T1, toMin(b.e)) - Math.max(T0, toMin(b.s))) * PX)}px" data-a="availForm" data-d="${d}"><span>${{ avail: 'Prosto', maybe: 'Pod vprašajem', busy: 'Ne morem' }[b.t]} · ${b.s}–${b.e}</span></button>`).join('');
  const les = ls.map(l => { const top = (Math.max(T0, toMin(l.start)) - T0) * PX, h = Math.max(30, lDur(l) * PX), c = lst(l); return `<button class="les c-${c}" style="top:${top}px;height:${h}px" data-a="openLesson" data-id="${l.id}"><b>${l.start}–${l.end} · ${esc(who(l))}</b><small>${[l.subject, l.room].filter(Boolean).map(esc).join(' · ')}${l.kind === 'group' ? ' · množična' : ''}</small></button>`; }).join('');
  const nowL = d === t && nowMin() >= T0 && nowMin() <= T1 ? `<div class="now" style="top:${(nowMin() - T0) * PX}px"></div>` : '';
  const wkL = D.lessons.filter(l => l.date >= mon && l.date <= addD(mon, 6) && l.status !== 'cancel');
  return `<div class="row" style="margin:6px 0 10px"><div class="h1 grow">Koledar</div><button class="btn btn-s btn-sm" data-a="availForm" data-d="${d}">${ic('clock', 'ic-s')} Razpoložljivost</button></div>
  <div class="wkbar"><button class="btn btn-s btn-i" data-a="calWeek" data-n="-7" aria-label="Prejšnji teden">${ic('l')}</button><div class="grow" style="text-align:center"><b>${fmtS(mon)} – ${fmtS(addD(mon, 6))}</b><div class="mut xs">${nUr(wkL.length)} · ${hrs(wkL.reduce((a, l) => a + lDur(l), 0))}</div></div><button class="btn btn-s btn-i" data-a="calWeek" data-n="7" aria-label="Naslednji teden">${ic('r')}</button></div>
  <div class="wkdays">${days.map((x, i) => { const n = lessOn(x).filter(l => l.status !== 'cancel').length, a = availOf(x); return `<button class="${x === d ? 'on' : ''} ${x === t ? 'td' : ''}" data-a="calDay" data-d="${x}"><small>${DAYS_S[i]}</small><b>${+x.slice(8)}</b><span class="wdots">${a.length ? `<i class="t-${a.some(b => b.t === 'avail') ? 'avail' : a.some(b => b.t === 'maybe') ? 'maybe' : 'busy'}"></i>` : ''}${n ? `<em>${n}</em>` : ''}</span></button>`; }).join('')}</div>
  <div class="row" style="margin:12px 2px 8px"><b class="grow" style="text-transform:capitalize">${fmtD(d)}</b>${d >= t ? `<button class="btn btn-p btn-sm" data-a="planForm" data-d="${d}">${ic('plus', 'ic-s')} Ura</button>` : ''}</div>
  <div class="legend"><span class="t-avail">prosto</span><span class="t-maybe">pod vprašajem</span><span class="t-busy">ne morem</span></div>
  <div class="card tlwrap"><div class="tl" style="height:${(T1 - T0) * PX + 10}px" data-a="calTap" data-d="${d}">${hours}${blk}${nowL}${les}</div></div>
  <p class="hint" style="margin:8px 4px 0">Tapni prazen prostor v koledarju, da na tisti čas napoveš uro.</p>
  <div class="row" style="gap:8px;margin-top:14px"><button class="btn btn-s grow" data-a="availCopy" data-d="${mon}">${ic('copy', 'ic-s')} Kopiraj prejšnji teden</button></div>`;
}
let AF = [];
function availForm(d) {
  AF = availOf(d).map(b => ({ ...b }));
  modal(`${sheetHead('Razpoložljivost', `<span style="text-transform:capitalize">${fmtD(d)}</span>`)}
    <p class="mut sm" style="margin-bottom:10px">Določi, kdaj imaš predvidene ure, kdaj je termin pod vprašajem in kdaj absolutno ne moreš.</p>
    <div id="af_list">${afRows()}</div>
    <div class="row-w" style="margin:10px 0 14px"><button class="btn btn-s btn-sm" data-a="afAdd" data-t="avail">${ic('plus', 'ic-s')} Prosto</button><button class="btn btn-s btn-sm" data-a="afAdd" data-t="maybe">${ic('plus', 'ic-s')} Pod vprašajem</button><button class="btn btn-s btn-sm" data-a="afAdd" data-t="busy">${ic('plus', 'ic-s')} Ne morem</button><button class="btn btn-s btn-sm" data-a="afAllBusy">Ves dan ne morem</button></div>
    <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="afSave" data-d="${d}">Shrani</button></div>`);
}
function afRows() {
  return AF.length ? AF.map((b, i) => `<div class="afrow t-${b.t}"><select class="inp" data-c="afSet" data-i="${i}" data-k="t"><option value="avail" ${b.t === 'avail' ? 'selected' : ''}>Prosto</option><option value="maybe" ${b.t === 'maybe' ? 'selected' : ''}>Pod vprašajem</option><option value="busy" ${b.t === 'busy' ? 'selected' : ''}>Ne morem</option></select><input type="time" class="inp" value="${b.s}" data-c="afSet" data-i="${i}" data-k="s"><span class="mut">–</span><input type="time" class="inp" value="${b.e}" data-c="afSet" data-i="${i}" data-k="e"><button class="btn btn-s btn-i" data-a="afDel" data-i="${i}" aria-label="Odstrani">${ic('x', 'ic-s')}</button></div>`).join('')
    : '<div class="card empty sm">Za ta dan še ni vnosov.</div>';
}

// ============================================================ INSTRUIRANCI
function stStats(id) {
  const ls = D.lessons.filter(l => l.studs.some(s => s.id === id)), done = ls.filter(l => l.status === 'done');
  const mine = l => l.studs.find(s => s.id === id), pres = done.filter(l => mine(l).p === 1 || mine(l).p === 2), abs = done.filter(l => mine(l).p === 0), late = done.filter(l => mine(l).p === 2);
  const t = today(), next = ls.filter(l => l.status === 'plan' && l.date >= t).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))[0];
  const last = pres.sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start))[0];
  const mins = pres.reduce((a, l) => { const s = mine(l); return a + (s.a && s.d ? Math.max(0, toMin(s.d) - toMin(s.a)) : lDur(l)); }, 0);
  return { ls, done, pres, abs, late, cancel: ls.filter(l => l.status === 'cancel'), next, last, mins, rate: pres.length + abs.length ? Math.round(pres.length / (pres.length + abs.length) * 100) : null };
}
function vStuds() {
  const q = S.q.trim().toLowerCase(), l = D.students.filter(s => !!s.archived === S.arch && (!q || s.name.toLowerCase().includes(q) || (s.subjects || []).join(' ').toLowerCase().includes(q)));
  const nArch = D.students.filter(s => s.archived).length;
  return `<div class="row" style="margin:6px 0 12px"><div class="h1 grow">Instruiranci</div><button class="btn btn-p btn-sm" data-a="studForm">${ic('plus', 'ic-s')} Nov</button></div>
  <div class="row" style="margin-bottom:12px"><div class="srch grow">${ic('search', 'ic-s')}<input id="sq" class="inp" placeholder="Išči po imenu ali predmetu" value="${esc(S.q)}" data-c="sq"></div>${nArch ? `<button class="btn btn-sm ${S.arch ? 'btn-k' : 'btn-s'}" data-a="studArch">${ic('archive', 'ic-s')} ${nArch}</button>` : ''}</div>
  ${l.length ? `<div class="scards">${l.map(s => { const x = stStats(s.id); return `<button class="card scard" data-a="openStud" data-id="${s.id}">${avatar(s, 'lg')}<span class="grow"><b>${esc(s.name)}</b><small>${[s.grade, ...(s.subjects || [])].filter(Boolean).map(esc).join(' · ') || 'brez podatkov'}</small>
    <span class="sline"><i>${ic('check', 'ic-s')} ${x.pres.length}</i><i>${ic('clock', 'ic-s')} ${hrs(x.mins)}</i>${x.rate != null ? `<i>${x.rate} % prisotnost</i>` : ''}</span></span>${x.next ? `<span class="snext"><small>naslednja</small><b>${fmtS(x.next.date)}</b><small>${x.next.start}</small></span>` : ''}</button>`; }).join('')}</div>`
      : `<div class="card empty">${tile('users', 290)}<br><b>${S.arch ? 'Ni arhiviranih instruirancev.' : q ? 'Ni zadetkov.' : 'Še nimaš instruirancev.'}</b>${!S.arch && !q ? `<p class="sm" style="margin-top:6px">Dodaj prvega – nato mu napoveš uro.</p><button class="btn btn-p btn-sm" style="margin-top:10px" data-a="studForm">${ic('plus', 'ic-s')} Dodaj instruiranca</button>` : ''}</div>`}`;
}
function vStud() {
  const s = stOf(S.sid); if (!s) { S.view = 'studs'; return vStuds(); }
  const x = stStats(s.id), t = today();
  const months = []; for (let i = 5; i >= 0; i--) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); months.push(iso(d).slice(0, 7)); }
  const mm = months.map(m => x.pres.filter(l => l.date.slice(0, 7) === m).length), mx = Math.max(1, ...mm);
  const MN = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec'];
  const subj = {}; x.pres.forEach(l => { if (l.subject) subj[l.subject] = (subj[l.subject] || 0) + 1; });
  const hist = x.ls.slice().sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start));
  return `<button class="btn btn-s btn-sm" style="margin:6px 0 12px" data-a="go" data-v="studs">${ic('l', 'ic-s')} Instruiranci</button>
  <div class="card pad shead">${avatar(s, 'xl')}<div class="grow"><div class="h1" style="font-size:24px">${esc(s.name)}</div><div class="mut sm">${[s.grade, ...(s.subjects || [])].filter(Boolean).map(esc).join(' · ')}</div>${s.archived ? '<span class="pill">arhiviran</span>' : ''}</div></div>
  ${s.note ? `<div class="notice b sm" style="margin-top:10px">${ic('info')}<div>${esc(s.note)}</div></div>` : ''}
  <div class="row-w" style="margin:12px 0"><button class="btn btn-p btn-sm" data-a="planForm" data-sid="${s.id}">${ic('plus', 'ic-s')} Napovej uro</button><button class="btn btn-s btn-sm" data-a="studForm" data-id="${s.id}">${ic('edit', 'ic-s')} Uredi</button><button class="btn btn-s btn-sm" data-a="studArchive" data-id="${s.id}">${ic('archive', 'ic-s')} ${s.archived ? 'Obnovi' : 'Arhiviraj'}</button><button class="btn btn-d btn-sm" data-a="studDel" data-id="${s.id}">${ic('trash', 'ic-s')}</button></div>
  <div class="istats four"><div class="card pad"><div class="mut xs">Opravljene ure</div><b>${x.pres.length}</b><small>${hrs(x.mins)}</small></div><div class="card pad"><div class="mut xs">Prisotnost</div><b>${x.rate != null ? x.rate + ' %' : '–'}</b><small>${x.abs.length} izostankov · ${x.late.length} zamud</small></div><div class="card pad"><div class="mut xs">Odpovedane</div><b>${x.cancel.length}</b><small>ur</small></div><div class="card pad"><div class="mut xs">Naslednja</div><b>${x.next ? fmtS(x.next.date) : '–'}</b><small>${x.next ? x.next.start : 'ni napovedi'}</small></div></div>
  <h2 class="h2">${ic('chart')} Ure po mesecih</h2><div class="card pad"><div class="mbars">${months.map((m, i) => `<div><b style="height:${mm[i] / mx * 100}%">${mm[i] || ''}</b><small>${MN[+m.slice(5) - 1]}</small></div>`).join('')}</div>
    ${Object.keys(subj).length ? `<div class="row-w" style="margin-top:12px">${Object.entries(subj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<span class="pill">${esc(k)} · ${v}</span>`).join('')}</div>` : ''}${x.last ? `<p class="hint" style="margin-top:10px">Zadnjič prisoten: ${fmtD(x.last.date)}${x.last.topic ? ' – ' + esc(x.last.topic.slice(0, 80)) : ''}</p>` : ''}</div>
  <h2 class="h2">${ic('log')} Zgodovina ur</h2>
  ${hist.length ? `<div class="card list">${hist.map(l => { const m = l.studs.find(z => z.id === s.id), c = lst(l); return `<button class="it hrow c-${c}" data-a="openLesson" data-id="${l.id}"><span class="lbar"></span><div class="grow"><b style="text-transform:capitalize">${fmtL(l.date)} · ${l.start}–${l.end}</b><div class="mut xs">${[l.subject, l.kind === 'group' ? 'množična' : '', l.room].filter(Boolean).map(esc).join(' · ')}</div>${l.topic ? `<div class="sm" style="margin-top:3px">${esc(l.topic)}</div>` : ''}</div>
    <span class="lst c-${c}">${l.status === 'draft' ? 'osnutek' : l.status === 'done' ? (m?.p === 2 ? `zamuda · ${m.a}–${m.d}` : m?.p === 1 ? 'prisoten' : m?.p === 0 ? 'odsoten' : '–') : LST_T[c]}</span></button>`; }).join('')}</div>` : '<div class="card empty sm">Še ni ur s tem instruirancem.</div>'}`;
}
function studForm(id) {
  const s = id ? stOf(id) : {}; SF = new Set(s.subjects || []);
  modal(`${sheetHead(id ? 'Uredi instruiranca' : 'Nov instruiranec')}
    <div class="field"><label class="lbl" for="sf_n">Ime in priimek (ali vzdevek)</label><input id="sf_n" class="inp" maxlength="80" value="${esc(s.name || '')}" autofocus></div>
    <div class="field"><label class="lbl" for="sf_g">Razred ali letnik (neobvezno)</label><input id="sf_g" class="inp" maxlength="40" value="${esc(s.grade || '')}" placeholder="npr. 8. razred, 2. letnik"></div>
    <div class="field"><label class="lbl">Predmeti</label><div class="row-w" id="sf_s">${sfSubj()}</div>${!D.set.subjects.length ? '<p class="hint">Predmete dodaš v Nastavitvah.</p>' : ''}</div>
    <div class="field"><label class="lbl" for="sf_o">Opomba (neobvezno)</label><textarea id="sf_o" class="inp" rows="2" maxlength="500" placeholder="npr. pripravlja se na NPZ">${esc(s.note || '')}</textarea><p class="hint">Ne vpisuj telefonov, naslovov ali zdravstvenih podatkov.</p></div>
    <div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-p" data-a="studSave" data-id="${id || ''}">Shrani</button></div>`);
}
let SF = new Set();
const sfSubj = () => [...new Set([...D.set.subjects, ...SF])].map(x => `<button type="button" class="chipb ${SF.has(x) ? 'on' : ''}" data-a="sfSub" data-s="${esc(x)}">${esc(x)}</button>`).join('');

// ============================================================ NASTAVITVE
function listEditor(key, title, hint, ph) {
  const l = D.set[key] || [];
  return `<div class="card pad" style="margin-bottom:14px"><b>${title}</b><p class="mut xs" style="margin:2px 0 10px">${hint}</p>
    <div class="row-w" style="margin-bottom:10px">${l.map((x, i) => `<span class="tag">${esc(x)}<button data-a="setDel" data-k="${key}" data-i="${i}" aria-label="Odstrani">${ic('x', 'ic-s')}</button></span>`).join('') || '<span class="mut sm">Še ni vnosov.</span>'}</div>
    <div class="row"><input id="ne_${key}" class="inp grow" maxlength="60" placeholder="${ph}" data-c="setEnter" data-k="${key}"><button class="btn btn-s" data-a="setAdd" data-k="${key}">${ic('plus', 'ic-s')} Dodaj</button></div></div>`;
}
function vSet() {
  const theme = localStorage.getItem('dn2_theme') || 'auto', set = D.set, act = D.students.filter(s => !s.archived);
  return `<div class="h1" style="margin:6px 0 14px">Nastavitve</div>
  <div class="card pad" style="margin-bottom:14px"><div class="row"><div class="grow"><b>Instruiranci</b><div class="mut xs">${act.length} aktivnih · ${D.students.length - act.length} arhiviranih</div></div><button class="btn btn-p btn-sm" data-a="studForm">${ic('plus', 'ic-s')} Dodaj</button></div>
    ${act.length ? `<div class="list" style="margin:10px -16px -16px">${act.map(s => `<div class="it">${avatar(s, 'sm')}<div class="grow"><b>${esc(s.name)}</b><div class="mut xs">${[s.grade, ...(s.subjects || [])].filter(Boolean).map(esc).join(' · ')}</div></div><button class="btn btn-s btn-i" data-a="studForm" data-id="${s.id}" aria-label="Uredi">${ic('edit', 'ic-s')}</button><button class="btn btn-d btn-i" data-a="studDel" data-id="${s.id}" aria-label="Izbriši">${ic('trash', 'ic-s')}</button></div>`).join('')}</div>` : ''}</div>
  <div class="card pad" style="margin-bottom:14px"><b>Dolžina ene ure</b><p class="mut xs" style="margin:2px 0 10px">Ko napoveš uro, se konec izračuna samodejno.</p>
    <div class="row-w">${[45, 60, 90, 120].map(n => `<button class="btn btn-sm ${set.len === n ? 'btn-k' : 'btn-s'}" data-a="setLen" data-n="${n}">${n} min</button>`).join('')}<input type="number" class="inp" style="width:100px" min="15" max="240" value="${set.len}" data-c="setLen" aria-label="Minut"></div></div>
  ${listEditor('subjects', 'Predmeti', 'Predmeti, ki jih inštruiraš.', 'npr. Matematika')}
  ${listEditor('rooms', 'Prostori', 'Kje inštruiraš.', 'npr. Doma, Knjižnica, Učilnica 2')}
  ${listEditor('modes', 'Načini inštruiranja', 'Kako poteka ura.', 'npr. V živo, Na daljavo')}
  <div class="card pad" style="margin-bottom:14px"><label class="row" style="justify-content:space-between;gap:12px"><div><b>Opomniki</b><div class="mut xs">5 minut po začetku ure in ob koncu, če ura ni vpisana.</div></div><span class="sw"><input type="checkbox" data-c="setRemind" ${set.remind !== false ? 'checked' : ''}><span></span></span></label>
    ${pushSupported() && CFG.vapid ? (Notification.permission === 'granted' ? '<p class="hint" style="margin-top:8px">Obvestila na tej napravi so vklopljena.</p>' : `<button class="btn btn-s btn-sm" style="margin-top:10px" data-a="pushOn">${ic('bell', 'ic-s')} Vklopi obvestila na tej napravi</button>`) : `<p class="hint" style="margin-top:8px">${isIOS() && !isApp() ? 'Na iPhonu najprej dodaj aplikacijo na domači zaslon (Deli → Dodaj na domači zaslon).' : 'Ta brskalnik ne podpira obvestil.'}</p>`}</div>
  <div class="card pad" style="margin-bottom:14px"><b>Videz</b><div class="seg" style="margin-top:10px">${[['auto', 'Samodejno'], ['light', 'Svetlo'], ['dark', 'Temno']].map(([k, l]) => `<button class="${theme === k ? 'on' : ''}" data-a="theme" data-t="${k}">${l}</button>`).join('')}</div></div>
  <div class="card pad" style="margin-bottom:14px"><b>Račun</b><div class="mut sm" style="margin:4px 0 12px">${esc(U.name)} · @${esc(U.username || '')} · ${esc(U.email || '')}</div>
    <div class="row-w"><button class="btn btn-s btn-sm" data-a="pwForm">${ic('lock', 'ic-s')} Spremeni geslo</button><button class="btn btn-s btn-sm" data-a="export">${ic('dl', 'ic-s')} Prenesi moje podatke</button><button class="btn btn-s btn-sm" data-a="logout">${ic('out', 'ic-s')} Odjava</button><button class="btn btn-d btn-sm" data-a="delAcc">${ic('trash', 'ic-s')} Izbriši račun</button></div></div>
  <p class="hint" style="text-align:center">DigitNotes Inštruktor ${VER} · <a href="pogoji.html" target="_blank">Pogoji</a> · <a href="zasebnost.html" target="_blank">Zasebnost</a></p>`;
}
async function setSave(patch) { try { const r = await api('/ins/set', patch); D.set = r.set; render(); } catch (e) { toast(e.message, true); } }
function setTheme(t) { localStorage.setItem('dn2_theme', t); if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t); }

// ============================================================ NAMESTITEV, OBVESTILA
let DEFERRED = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); DEFERRED = e; if (S.view === 'home' && U) render(); });
function installCard() {
  if (isApp() || localStorage.getItem('dni_noinst')) return '';
  if (isIOS()) return `<div class="notice b" style="margin-bottom:14px">${ic('info')}<div class="grow sm"><b>Namesti Inštruktor na iPhone</b><br>V Safariju tapni <b>Deli</b> in nato <b>»Dodaj na domači zaslon«</b>. Samo tako delujejo opomniki.</div><button class="btn btn-s btn-i" data-a="noInst" aria-label="Skrij">${ic('x', 'ic-s')}</button></div>`;
  if (DEFERRED) return `<div class="notice b" style="margin-bottom:14px">${ic('info')}<div class="grow sm"><b>Namesti DigitNotes Inštruktor</b><br>Kot prava aplikacija na domačem zaslonu.</div><button class="btn btn-p btn-sm" data-a="install">Namesti</button></div>`;
  return '';
}
const b64u2buf = x => { const p = '='.repeat((4 - x.length % 4) % 4), b = atob((x + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && (!isIOS() || isApp());
function notifCard() {
  if (!pushSupported() || !CFG.vapid || Notification.permission !== 'default' || localStorage.getItem('dni_nonotif')) return '';
  return `<div class="notice g" style="margin-bottom:14px">${ic('bell')}<div class="grow sm"><b>Vklopi opomnike</b><br>5 minut po začetku ure in ob koncu, če ura ni vpisana.</div><div class="row" style="flex-direction:column;gap:6px"><button class="btn btn-p btn-sm" data-a="pushOn">Vklopi</button><button class="linkbtn xs" data-a="noNotif">Ne zdaj</button></div></div>`;
}
async function pushSync(ask) {
  if (!pushSupported() || !CFG.vapid) return;
  if (Notification.permission !== 'granted') { if (!ask) return; const r = await Notification.requestPermission(); if (r !== 'granted') { toast('Obvestila niso dovoljena. Vklopiš jih v nastavitvah naprave.', true); render(); return; } }
  try {
    const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
    if (sub) { const cur = new Uint8Array(sub.options.applicationServerKey || []), want = b64u2buf(CFG.vapid); if (cur.length !== want.length || cur.some((v, i) => v !== want[i])) { await sub.unsubscribe(); sub = null; } }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u2buf(CFG.vapid) });
    const r = await api('/push/sub', { sub: sub.toJSON() }); localStorage.setItem('dni_push', r.id);
    if (ask) { toast('Opomniki so vklopljeni.'); render(); }
  } catch (e) { if (ask) toast('Vklop obvestil ni uspel: ' + e.message, true); }
}

// ============================================================ DEJANJA
const ACT = {
  closeModal, reload: () => location.reload(), logout: () => logout(), cfOk: () => { const f = _cf; _cf = null; closeModal(); f && f(); },
  authMode: d => { AUTH.mode = d.m; renderLogin(); }, invDone: () => { history.replaceState(null, '', location.pathname); renderLogin(); },
  go: d => go(d.v), logFilter: d => { S.filter = d.f; S.logMode = 'list'; go('log'); }, logTodo: () => { S.filter = 'todo'; S.logMode = 'list'; render(); },
  logMode: d => { S.logMode = d.m; render(); }, logWeek: d => { S.lwk = +d.n ? addD(S.lwk || monOf(today()), +d.n) : monOf(today()); render(); },
  ttTap: (d, el, e) => { if (e.target !== el) return; const r = el.getBoundingClientRect(), top = [...el.parentElement.querySelectorAll('.ghr')][0]; const a0 = toMin(top.querySelector('span').textContent); const m = Math.round(((e.clientY - r.top) / 1.25 + a0) / 15) * 15; if (d.d < today()) return toast('Za pretekle dneve uro dodaš v koledarju.', true); planForm({ d: d.d, s: hm(Math.max(0, Math.min(23 * 60, m))) }); },
  leDraft: () => leSave('draft'),
  leTimes: d => { const i = +d.i; LE.tOpen.has(i) ? LE.tOpen.delete(i) : LE.tOpen.add(i); $('le_list').innerHTML = leRows(lessOf(LE.id)); },
  leNote: d => { document.querySelectorAll('[data-c=leN]').forEach(el => { LE.studs[+el.dataset.i].n = el.value.trim(); }); const i = +d.i; LE.nOpen.has(i) ? LE.nOpen.delete(i) : LE.nOpen.add(i); $('le_list').innerHTML = leRows(lessOf(LE.id)); document.querySelector(`[data-c=leN][data-i="${i}"]`)?.focus(); },
  calDay: d => { S.day = d.d; S.calScrolled = false; go('cal'); }, calWeek: d => { S.day = addD(S.day, +d.n); S.calScrolled = false; render(); },
  calTap: (d, el, e) => { if (e.target !== el) return; const r = el.getBoundingClientRect(), m = Math.round(((e.clientY - r.top) / PX + T0) / 15) * 15; if (d.d < today()) return; planForm({ d: d.d, s: hm(Math.max(T0, Math.min(T1 - 15, m))) }); },
  openLesson: d => openLesson(d.id),
  presOpen: d => { LE.open = LE.open === +d.i ? -1 : +d.i; $('le_list').innerHTML = leRows(lessOf(LE.id)); },
  presSet: d => { document.querySelectorAll('[data-c=leN]').forEach(el => { LE.studs[+el.dataset.i].n = el.value.trim(); }); const s = LE.studs[+d.i]; s.p = +d.v; if (s.p === 1) { s.a = LE.start; s.d = LE.end; } if (s.p === 0) LE.tOpen.delete(+d.i); LE.open = -1; $('le_list').innerHTML = leRows(lessOf(LE.id)); },
  leAdd: () => { const id = $('le_add').value; if (!id) return; const s = stOf(id), l = lessOf(LE.id); LE.studs.push({ id, name: s.name, p: null, a: l.start, d: l.end }); LE.open = LE.studs.length - 1; $('le_list').innerHTML = leRows(l); const o = $('le_add').querySelector(`option[value="${id}"]`); o?.remove(); },
  leSave: () => leSave('done'), leCancel: () => leSave('cancel'), leRestore: () => leSave('plan'),
  leDel: () => confirmBox('Izbrišem to uro iz koledarja in dnevnika?', async () => { await api('/ins/lesson/delete', { id: LE.id }); await loadData(); render(); toast('Ura je izbrisana.'); }, 'Izbriši'),
  planForm: d => planForm({ id: d.id, d: d.d, sid: d.sid }),
  pfKind: d => { PF.kind = d.k; if (d.k === 'solo' && PF.sel.size > 1) PF.sel = new Set([...PF.sel].slice(0, 1)); document.querySelectorAll('[data-a=pfKind]').forEach(b => b.classList.toggle('on', b.dataset.k === d.k)); $('pf_lbl').textContent = d.k === 'solo' ? 'Instruiranec' : 'Instruiranci'; $('pf_st').innerHTML = pfStuds(); },
  pfStud: d => { if (PF.kind === 'solo') PF.sel = new Set([d.id]); else PF.sel.has(d.id) ? PF.sel.delete(d.id) : PF.sel.add(d.id); $('pf_st').innerHTML = pfStuds(); const s = stOf(d.id), sub = $('pf_sub'); if (PF.sel.has(d.id) && s?.subjects?.[0] && sub && PF.kind === 'solo') { if (![...sub.options].some(o => o.value === s.subjects[0])) sub.insertAdjacentHTML('afterbegin', `<option>${esc(s.subjects[0])}</option>`); sub.value = s.subjects[0]; } },
  async pfSave() {
    if (!PF.sel.size) return toast(PF.kind === 'solo' ? 'Izberi instruiranca.' : 'Izberi instruirance.', true);
    const old = PF.id ? lessOf(PF.id) : null, keep = old ? Object.fromEntries(old.studs.map(s => [s.id, s])) : {};
    const b = { id: PF.id || undefined, date: $('pf_d').value, start: $('pf_s').value, end: $('pf_e').value, kind: PF.kind, subject: $('pf_sub').value, room: $('pf_r').value, mode: $('pf_m').value, status: old?.status || 'plan', topic: old?.topic || '', note: old?.note || '', studs: [...PF.sel].map(id => keep[id] || { id }) };
    if (old) old.studs.filter(s => !s.id).forEach(s => b.studs.push(s));
    try { await api('/ins/lesson/save', b); await loadData(); closeModal(); S.day = b.date; render(); toast(old ? 'Ura je shranjena.' : `Ura je napovedana: ${fmtL(b.date)} ob ${b.start}.`); } catch (e) { toast(e.message, true); }
  },
  availForm: d => availForm(d.d || S.day),
  afAdd: d => { const last = AF[AF.length - 1], s = last ? last.e : '14:00'; AF.push({ s, e: hm(Math.min(toMin(s) + 120, 23 * 60 + 59)), t: d.t }); $('af_list').innerHTML = afRows(); },
  afDel: d => { AF.splice(+d.i, 1); $('af_list').innerHTML = afRows(); },
  afAllBusy: () => { AF = [{ s: '07:00', e: '22:00', t: 'busy' }]; $('af_list').innerHTML = afRows(); },
  async afSave(d) {
    if (AF.some(b => !b.s || !b.e || b.s >= b.e)) return toast('Preveri čase – konec mora biti po začetku.', true);
    try { await api('/ins/avail/save', { date: d.d, blocks: AF }); await loadData(); closeModal(); render(); toast('Razpoložljivost je shranjena.'); } catch (e) { toast(e.message, true); }
  },
  availCopy: d => confirmBox(`Kopiram razpoložljivost iz prejšnjega tedna (${fmtS(addD(d.d, -7))}–${fmtS(addD(d.d, -1))}) v ta teden? Obstoječi vnosi tega tedna se zamenjajo.`, async () => { try { const r = await api('/ins/avail/copy', { from: addD(d.d, -7), to: d.d }); await loadData(); render(); toast(r.copied ? `Kopiranih dni: ${r.copied}.` : 'Prejšnji teden nima vnosov.'); } catch (e) { toast(e.message, true); } }, 'Kopiraj', false),
  openStud: d => { S.sid = d.id; go('stud'); }, studArch: () => { S.arch = !S.arch; render(); },
  studForm: d => studForm(d.id),
  sfSub: d => { SF.has(d.s) ? SF.delete(d.s) : SF.add(d.s); $('sf_s').innerHTML = sfSubj(); },
  async studSave(d) { try { const r = await api('/ins/student/save', { id: d.id || undefined, name: $('sf_n').value.trim(), grade: $('sf_g').value.trim(), subjects: [...SF], note: $('sf_o').value.trim() }); await loadData(); closeModal(); render(); toast(d.id ? 'Shranjeno.' : 'Instruiranec je dodan.'); return r; } catch (e) { toast(e.message, true); } },
  async studArchive(d) { const s = stOf(d.id); try { await api('/ins/student/archive', { id: d.id, on: !s.archived }); await loadData(); render(); toast(s.archived ? 'Instruiranec je spet aktiven.' : 'Instruiranec je arhiviran – zgodovina ostane.'); } catch (e) { toast(e.message, true); } },
  studDel: d => { const s = stOf(d.id); modal(`${sheetHead('Odstrani instruiranca', esc(s.name))}<button class="opt" data-a="studArchive2" data-id="${d.id}">${tile('archive', 215)}<span><b>Arhiviraj</b><small>Skrij ga s seznama. Zgodovina ur ostane, lahko ga kadar koli obnoviš.</small></span></button>
      <button class="opt" data-a="studDel2" data-id="${d.id}">${tile('trash', 355)}<span><b>Izbriši za vedno</b><small>Izbriše podatke instruiranca; v preteklih urah se ime zamenja z »Izbrisan instruiranec«.</small></span></button>`); },
  studArchive2: d => { closeModal(); const s = stOf(d.id); if (!s.archived) ACT.studArchive(d); },
  studDel2: d => confirmBox('Res izbrišem instruiranca za vedno? Tega ni mogoče razveljaviti.', async () => { await api('/ins/student/delete', { id: d.id }); await loadData(); if (S.view === 'stud') S.view = 'studs'; render(); toast('Instruiranec je izbrisan.'); }, 'Izbriši za vedno'),
  setLen: d => setSave({ len: +d.n }),
  setAdd: d => { const el = $('ne_' + d.k), v = el.value.trim(); if (!v) return; setSave({ [d.k]: [...(D.set[d.k] || []), v] }); },
  setDel: d => { const l = [...(D.set[d.k] || [])]; l.splice(+d.i, 1); setSave({ [d.k]: l }); },
  theme: d => { setTheme(d.t); render(); },
  pushOn: () => pushSync(true), noNotif: () => { localStorage.setItem('dni_nonotif', '1'); render(); }, noInst: () => { localStorage.setItem('dni_noinst', '1'); render(); },
  install: async () => { if (!DEFERRED) return; DEFERRED.prompt(); await DEFERRED.userChoice; DEFERRED = null; render(); },
  pwForm: () => modal(`<form data-f="pw">${sheetHead('Spremeni geslo')}<div class="field"><label class="lbl" for="pw_o">Trenutno geslo</label><input id="pw_o" type="password" class="inp" autocomplete="current-password" autofocus></div><div class="field"><label class="lbl" for="pw_n">Novo geslo (vsaj 8 znakov)</label><input id="pw_n" type="password" class="inp" autocomplete="new-password"></div><div class="field"><label class="lbl" for="pw_r">Ponovi novo geslo</label><input id="pw_r" type="password" class="inp" autocomplete="new-password"></div><button class="btn btn-p btn-w" type="submit">Shrani</button></form>`),
  async export() { try { const r = await api('/me/export'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' })); a.download = `DigitNotes_Instruktor_${today()}.json`; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { toast(e.message, true); } },
  delAcc: () => modal(`${sheetHead('Izbriši račun', 'Izbrišejo se vsi instruiranci, ure in razpoložljivost. Tega ni mogoče razveljaviti.')}<div class="field"><label class="lbl" for="da_p">Za potrditev vpiši geslo</label><input id="da_p" type="password" class="inp" autofocus></div><div class="row" style="justify-content:flex-end"><button class="btn btn-s" data-a="closeModal">Prekliči</button><button class="btn btn-d" data-a="delAcc2">Izbriši račun</button></div>`),
  async delAcc2() { try { await api('/me/delete', { password: $('da_p').value }); closeModal(); hardLogout('Račun je izbrisan.'); } catch (e) { toast(e.message, true); } }
};
const CHANGE = {
  leN: (d, el) => { LE.studs[+d.i].n = el.value.trim(); },
  leT: (d, el) => { const s = LE.studs[+d.i]; if (!el.value) return; s[d.k] = el.value; s.p = toMin(s.a) > toMin(LE.start) || toMin(s.d) < toMin(LE.end) ? 2 : 1; $('le_list').innerHTML = leRows(lessOf(LE.id)); },
  pfStart: () => { const s = $('pf_s').value; if (s) $('pf_e').value = hm(Math.min(toMin(s) + D.set.len, 23 * 60 + 59)); pfCheck(); }, pfChk: () => pfCheck(),
  afSet: (d, el) => { AF[+d.i][d.k] = el.value; if (d.k === 't') { el.closest('.afrow').className = 'afrow t-' + el.value; } },
  sq: (d, el) => { S.q = el.value; render(); const i = $('sq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } },
  setLen: (d, el) => setSave({ len: +el.value }),
  setRemind: (d, el) => setSave({ remind: el.checked }),
  setEnter: () => { }
};
document.addEventListener('click', e => {
  if (e.target.id === 'modal') return closeModal();
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = ACT[el.dataset.a]; if (!f) return;
  if (el.tagName === 'A' || el.tagName === 'BUTTON') e.preventDefault();
  f(el.dataset, el, e);
});
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && CHANGE[el.dataset.c]) CHANGE[el.dataset.c](el.dataset, el, e); });
document.addEventListener('input', e => { if (e.target.id === 'sq') { S.q = e.target.value; clearTimeout(window.__sq); window.__sq = setTimeout(() => CHANGE.sq({}, e.target), 250); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); if (e.key === 'Enter' && e.target.dataset?.c === 'setEnter') { e.preventDefault(); ACT.setAdd({ k: e.target.dataset.k }); } });
document.addEventListener('submit', e => { const f = e.target.closest('[data-f]'); if (!f) return; e.preventDefault(); FORMS[f.dataset.f]?.(); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => { });
boot();
