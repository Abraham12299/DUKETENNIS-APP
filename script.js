/* ============================================================
   RUBIX TENNIS — Firebase auth + admin approval system
   ============================================================ */

/* ── Firebase (reuses duketennis-gh project) ─────────── */
const firebaseConfig = {
  apiKey: "AIzaSyAbWWK4e0TGCFoBQIgofxwUlgdHh1ty70o",
  authDomain: "duketennis-gh.firebaseapp.com",
  projectId: "duketennis-gh",
  storageBucket: "duketennis-gh.firebasestorage.app",
  messagingSenderId: "1060208106177",
  appId: "1:1060208106177:web:cb703ca666a492688b5240"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db   = firebase.firestore();

/* ── Constants ───────────────────────────────────────── */
const SUPER_ADMIN_EMAIL = 'abrahamsosu16@gmail.com';
const ROLE_LABEL = { admin:'Admin', editor:'Editor', player:'Player' };

/* ── Icons ───────────────────────────────────────────── */
const I = {
  pin:'<path d="M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5Z"/><circle cx="12" cy="10" r="2.6"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="M5.3 6.4A9 9 0 0 1 12 21M18.7 6.4A9 9 0 0 0 12 21"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-3.9 3.4-6 7.5-6s7.5 2.1 7.5 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="3"/><path d="M22 19c0-2.8-2.2-4.5-5-4.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16.5 16.5"/>',
  calendar:'<rect x="3.5" y="5.5" width="17" height="15" rx="3.5"/><path d="M3.5 10.5h17M8.5 3.5v4M15.5 3.5v4"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  shield:'<path d="M12 3.5 5 6.5v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5v-5l-7-3Z"/>',
  shield2:'<path d="M12 3.5 5 6.5v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5v-5l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  wallet:'<rect x="3.5" y="6.5" width="17" height="13" rx="3"/><path d="M3.5 10.5h17M16 15h1.5"/>',
  bell:'<path d="M18 16V11a6 6 0 1 0-12 0v5l-2 3h16l-2-3ZM10 21h4"/>',
  trophy:'<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0V4Z"/><path d="M7.5 5.5H4.5v1.8a3.2 3.2 0 0 0 3.2 3.2M16.5 5.5h3v1.8a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 14v3.5M9 20.5h6"/>',
  mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 5 7.5-5"/>',
  check:'<path d="M5 12.8 9.6 17.4 19 7.5"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  logout:'<path d="M9 3.5H5a1.5 1.5 0 0 0-1.5 1.5v14a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  plus:'<path d="M12 5.5v13M5.5 12h13"/>',
  warn:'<path d="M12 3.5 3 20h18L12 3.5Z"/><path d="M12 9.5v4M12 17h0"/>'
};
function ico(n, cls='') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;
}
function googleSvg() {
  return `<svg width="22" height="22" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>`;
}

/* ── Utilities ───────────────────────────────────────── */
const $  = (s, r) => (r||document).querySelector(s);
const $$ = (s, r) => Array.from((r||document).querySelectorAll(s));
const escapeHTML = s => String(s??'').replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + (Number(n)||0).toFixed(2).replace(/\.00$/,'');
const fmtDate = d => new Date(d).toLocaleDateString('en', {month:'short', day:'numeric'});
const initials = name => (name||'? ?').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();

/* ── Toast ───────────────────────────────────────────── */
let _toast;
function toast(msg) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id='toast'; el.className='toast';
    $('#layer').appendChild(el); }
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(_toast);
  _toast = setTimeout(() => el.classList.remove('is-on'), 2200);
}

/* ── State ───────────────────────────────────────────── */
const APP = {
  screen: 'loading',   // loading | gate | email-form | onboarding | app
  tab: 'home',         // home | play | courts | trophy | profile | admin
  adminTab: 'overview',// overview | approvals | users | courts | reports | audit
  authUser: null,
  user: null,
  players: [],
  courts: [],
  reports: [],
  requests: [],
  audit: [],
  map: null,
  markers: []
};

function isSuperAdmin() { return APP.user && APP.user.email === SUPER_ADMIN_EMAIL; }
function isEditorOrAdmin() {
  return APP.user && (APP.user.role === 'editor' || isSuperAdmin());
}
function rolePill(role) {
  const r = role || 'player';
  return `<span class="role-pill role-pill--${r}">${ROLE_LABEL[r]||'Player'}</span>`;
}

/* ── Auth ────────────────────────────────────────────── */
function bindAuth() {
  auth.onAuthStateChanged(async (u) => {
    if (!u) {
      APP.authUser = null; APP.user = null;
      APP.screen = 'gate';
      render();
      return;
    }
    APP.authUser = u;
    try {
      await ensureUserProfile(u);
      await refreshCache();
      APP.screen = APP.user.profileComplete ? 'app' : 'onboarding';
      APP.tab = 'home';
      render();
    } catch (e) {
      console.error('Auth:', e);
      alert('Sign-in failed: ' + e.message);
      auth.signOut();
    }
  });
}

async function ensureUserProfile(authUser) {
  const ref = db.collection('users').doc(authUser.uid);
  const snap = await ref.get();

  if (!snap.exists) {
    const role = authUser.email === SUPER_ADMIN_EMAIL ? 'admin' : 'player';
    const name = authUser.displayName || (authUser.email || '').split('@')[0] || 'Player';
    const initialProfile = {
      uid: authUser.uid,
      email: authUser.email || '',
      name,
      initials: initials(name),
      username: '',
      role,
      city: 'Accra',
      level: '3.5',
      hand: 'Right',
      profileComplete: false,
      utr: 5.00,
      wins: 0, losses: 0, points: 0,
      wallet: 0,
      lat: 5.6037 + (Math.random() - 0.5) * 0.06,
      lng: -0.1870 + (Math.random() - 0.5) * 0.06,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      lastActive: firebase.firestore.FieldValue.serverTimestamp()
    };
    await ref.set(initialProfile);
    APP.user = { ...initialProfile, uid: authUser.uid };
    return;
  }

  const data = snap.data();
  const updates = {};

  // Role migration: only abrahamsosu16 is admin
  if (authUser.email === SUPER_ADMIN_EMAIL) {
    if (data.role !== 'admin') updates.role = 'admin';
  } else if (data.role === 'admin' || data.role === 'client') {
    updates.role = data.role === 'client' ? 'player' : 'player';
  } else if (!data.role) {
    updates.role = 'player';
  }

  // Migration from DUKETENNIS legacy fields
  if (data.username && data.gender && !data.profileComplete) {
    updates.profileComplete = true;
  }
  if (!data.initials && data.name) updates.initials = initials(data.name);
  if (!data.utr) updates.utr = 5.00;
  if (typeof data.lat !== 'number') {
    updates.lat = 5.6037 + (Math.random() - 0.5) * 0.06;
    updates.lng = -0.1870 + (Math.random() - 0.5) * 0.06;
  }
  updates.lastActive = firebase.firestore.FieldValue.serverTimestamp();

  if (Object.keys(updates).length) await ref.update(updates);
  APP.user = { uid: authUser.uid, ...data, ...updates };
}

async function refreshCache() {
  const [courtsSnap, usersSnap, reportsSnap, reqSnap, auditSnap] = await Promise.all([
    db.collection('courts').limit(50).get(),
    db.collection('users').limit(100).get(),
    isEditorOrAdmin() ? db.collection('reports').limit(50).get() : Promise.resolve({docs:[]}),
    isSuperAdmin() ? db.collection('adminRequests').limit(50).get() : Promise.resolve({docs:[]}),
    isEditorOrAdmin() ? db.collection('auditLog').orderBy('ts','desc').limit(30).get()
      : Promise.resolve({docs:[]})
  ]);
  APP.courts   = courtsSnap.docs.map(d => ({ id:d.id, ...d.data() }));
  APP.players  = usersSnap.docs
    .map(d => ({ uid:d.id, ...d.data() }))
    .filter(u => u.uid !== APP.user.uid && u.profileComplete);
  APP.reports  = reportsSnap.docs.map(d => ({ id:d.id, ...d.data() }));
  APP.requests = reqSnap.docs.map(d => ({ id:d.id, ...d.data() }))
    .sort((a,b) => (b.requestedAt?.seconds||0) - (a.requestedAt?.seconds||0));
  APP.audit    = auditSnap.docs.map(d => ({ id:d.id, ...d.data() }));
}

async function seedIfEmpty() {
  const cSnap = await db.collection('courts').limit(1).get();
  if (cSnap.empty) {
    const sample = [
      { name:'Health Conscious Tennis Club', price:12, surface:'Hard', rating:4.6,
        courtCount:3, hue:152, lat:5.53644, lng:-0.22923, status:'approved' },
      { name:'GAEC Tennis Court', price:8, surface:'Hard', rating:4.2,
        courtCount:2, hue:96, lat:5.66878, lng:-0.23214, status:'approved' },
      { name:'Reach Tennis Club', price:10, surface:'Clay', rating:4.4,
        courtCount:4, hue:24, lat:5.63795, lng:-0.25049, status:'approved' },
      { name:'Stanchart Tennis Club', price:15, surface:'Hard', rating:4.7,
        courtCount:5, hue:280, lat:5.57201, lng:-0.19091, status:'approved' }
    ];
    await Promise.all(sample.map(c => db.collection('courts').add({
      ...c, createdAt: firebase.firestore.FieldValue.serverTimestamp()
    })));
  }
}

function signInGoogle() {
  auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())
    .catch(e => alert('Google sign-in failed: ' + e.message));
}
async function signInEmail(email, password, create) {
  try {
    if (create) await auth.createUserWithEmailAndPassword(email, password);
    else        await auth.signInWithEmailAndPassword(email, password);
  } catch (e) { alert(e.message); }
}

/* ── Views: gate & onboarding ────────────────────────── */
function viewGate() {
  return `<div class="gate"><div class="gate__inner">
    <div class="gate__logo">R</div>
    <div class="gate__title">RUBIX</div>
    <div class="gate__sub">Tennis, simplified.<br>Find players · Book courts · Compete.</div>
    <div class="gate__cards">
      <button class="entry-card" data-action="google-signin">
        <div class="entry-card__ico google-btn">${googleSvg()}</div>
        <div class="entry-card__main">
          <div class="entry-card__t">Continue with Google</div>
          <div class="entry-card__s">Fastest way in.</div>
        </div>
      </button>
      <button class="entry-card" data-action="show-email-form">
        <div class="entry-card__ico" style="background:rgba(255,255,255,.08)">${ico('mail')}</div>
        <div class="entry-card__main">
          <div class="entry-card__t">Continue with Email</div>
          <div class="entry-card__s">Sign in or create an account.</div>
        </div>
      </button>
    </div>
    <div class="gate__foot">RUBIX TENNIS</div>
  </div></div>`;
}

function viewEmailForm() {
  return `<div class="onboard-wrap">
    <button class="btn btn--ghost btn--sm" data-action="go-gate"
      style="align-self:flex-start;margin-bottom:16px">← Back</button>
    <div class="onboard-eyebrow">Sign in</div>
    <div class="onboard-title">Continue with Email</div>
    <div class="onboard-sub">Sign in or create a new account.</div>
    <div class="onboard-body">
      <div class="form-field">
        <label class="form-label">Email</label>
        <input class="form-input" id="em-email" type="email" placeholder="you@example.com">
      </div>
      <div class="form-field">
        <label class="form-label">Password (min 6)</label>
        <input class="form-input" id="em-pass" type="password" placeholder="••••••">
      </div>
    </div>
    <div class="onboard-footer">
      <button class="btn btn--outline" data-action="email-create">Create</button>
      <button class="btn btn--primary" data-action="email-signin">Sign in</button>
    </div>
  </div>`;
}

function viewOnboarding() {
  return `<div class="onboard-wrap">
    <div class="onboard-progress">
      <div class="onboard-progress__seg is-on"></div>
      <div class="onboard-progress__seg"></div>
      <div class="onboard-progress__seg"></div>
    </div>
    <div class="onboard-eyebrow">Step 1 of 1</div>
    <div class="onboard-title">Welcome to RUBIX.</div>
    <div class="onboard-sub">Just a few details and you're on the map.</div>
    <div class="onboard-body">
      <div class="form-field">
        <label class="form-label">Username</label>
        <input class="form-input" id="ob-username"
          placeholder="e.g. amatennis" value="${escapeHTML(APP.user.username||'')}">
      </div>
      <div class="form-row">
        <div class="form-field">
          <label class="form-label">City</label>
          <input class="form-input" id="ob-city" value="${escapeHTML(APP.user.city||'Accra')}">
        </div>
        <div class="form-field">
          <label class="form-label">Level</label>
          <select class="form-input" id="ob-level">
            ${['2.5','3.0','3.5','4.0','4.5','5.0','5.5'].map(l =>
              `<option value="${l}" ${APP.user.level===l?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-field">
        <label class="form-label">Dominant hand</label>
        <select class="form-input" id="ob-hand">
          <option value="Right" ${APP.user.hand==='Right'?'selected':''}>Right</option>
          <option value="Left" ${APP.user.hand==='Left'?'selected':''}>Left</option>
        </select>
      </div>
    </div>
    <div class="onboard-footer">
      <button class="btn btn--primary btn--block" data-action="finish-onboarding">Finish</button>
    </div>
  </div>`;
}

/* ── Map home ────────────────────────────────────────── */
function viewHome() {
  const available = APP.players.filter(p => p.avail !== 'off');
  return `
    <div id="map"></div>
    <div class="map-overlay">
      <div class="map-search">
        <div class="map-search__field">
          ${ico('search')}
          <input placeholder="Search courts, players…" readonly>
        </div>
      </div>
    </div>
    <div class="sheet">
      <div class="sheet__handle"></div>
      <div class="sheet__head">
        <div>
          <div class="sheet__title">Near you</div>
          <div class="sheet__sub">${available.length} players · ${APP.courts.length} courts</div>
        </div>
      </div>
      <div class="sheet__scroll">
        ${available.length ? available.slice(0,10).map(playerRow).join('') :
          `<div class="empty-state"><div class="empty-state__ico">🎾</div>
           <div class="empty-state__t">No players nearby</div>
           <div class="empty-state__s">Invite friends to join RUBIX.</div></div>`}
      </div>
    </div>`;
}

function playerRow(p) {
  return `<div class="prow">
    <div class="av" style="--c1:hsl(${p.hue||200},60%,58%);--c2:hsl(${p.hue||200},60%,38%)">
      <span class="av__ini">${p.initials || initials(p.name)}</span>
    </div>
    <div class="prow__main">
      <div class="prow__name">
        ${escapeHTML(p.username || p.name)}
        ${p.verified ? '<span class="verified">✓</span>' : ''}
      </div>
      <div class="prow__meta">
        <span class="prow__utr">UTR ${Number(p.utr||5).toFixed(2)}</span>
        <span>${p.wins||0}W–${p.losses||0}L</span>
        <span>${escapeHTML(p.city||'Accra')}</span>
      </div>
    </div>
  </div>`;
}

/* ── Player views ────────────────────────────────────── */
function viewPlay() {
  const all = APP.players.sort((a,b) => (b.utr||0) - (a.utr||0));
  return `<div class="section-pad">
    <div class="live-ticker">
      <div class="live-ticker__head">
        <span class="live-pulse"></span>
        <span class="live-ticker__title">LIVE NOW</span>
      </div>
      <div class="live-match">
        <div class="live-match__court">Riverside · Centre Court</div>
        <div class="live-match__row">
          <span class="live-match__name">Maya O.</span>
          <span class="live-match__score">6–4 · 3–2</span>
        </div>
        <div class="live-match__row">
          <span class="live-match__name">Diego M.</span>
          <span class="live-match__score">—</span>
        </div>
      </div>
    </div>
    <div class="sec-title">Players <small>${all.length}</small></div>
    ${all.length ? all.map(p => `
      <div class="player-card">
        <div class="av" style="--c1:hsl(${p.hue||200},60%,58%);--c2:hsl(${p.hue||200},60%,38%)">
          <span class="av__ini">${p.initials || initials(p.name)}</span>
        </div>
        <div class="player-card__main">
          <div class="player-card__name">
            ${escapeHTML(p.username || p.name)}
            ${p.verified ? '<span class="verified">✓</span>' : ''}
          </div>
          <div class="player-card__meta">
            <span class="utr">UTR ${Number(p.utr||5).toFixed(2)}</span>
            <span>${p.wins||0}W–${p.losses||0}L</span>
            <span>${escapeHTML(p.city||'Accra')}</span>
          </div>
        </div>
        <button class="btn btn--primary btn--sm" data-action="challenge" data-uid="${p.uid}">Challenge</button>
      </div>
    `).join('') : '<p style="padding:16px;color:var(--muted)">No players yet.</p>'}
  </div>`;
}

function viewCourts() {
  return `<div class="pad" style="padding-top:14px">
    ${APP.courts.map(c => `
      <div class="court-card">
        <div class="court-card__img" style="--c1:hsl(${c.hue||150},55%,55%);--c2:hsl(${c.hue||150},55%,35%)">
          <div class="court-card__price">${money(c.price)}<small>/hr</small></div>
        </div>
        <div class="court-card__body">
          <div class="court-card__name">${escapeHTML(c.name)}</div>
          <div class="court-card__meta">
            <span class="star">★</span>${c.rating||4.5}
            <span>${c.surface||'Hard'}</span>
            <span>${c.courtCount||1} courts</span>
          </div>
        </div>
      </div>
    `).join('')}
  </div>`;
}

function viewTrophy() {
  return `<div class="pad" style="padding-top:14px">
    <div class="tourney-card">
      <div class="tourney-card__banner" style="--c1:hsl(150,55%,55%);--c2:hsl(150,55%,30%)">
        <div class="tourney-card__status"><span class="badge badge--green">Open</span></div>
        <div class="tourney-card__prize"><b>$1,200</b><span>PRIZE POOL</span></div>
      </div>
      <div class="tourney-card__body">
        <div class="tourney-card__name">RUBIX Open · Men's Singles</div>
        <div class="tourney-card__meta">
          <span>${ico('calendar')} ${fmtDate(Date.now()+6*86400000)}</span>
          <span>${ico('user')} 18/32</span>
        </div>
      </div>
    </div>
    <div class="tourney-card">
      <div class="tourney-card__banner" style="--c1:hsl(24,55%,55%);--c2:hsl(24,55%,30%)">
        <div class="tourney-card__status"><span class="badge badge--amber">Soon</span></div>
        <div class="tourney-card__prize"><b>$800</b><span>PRIZE POOL</span></div>
      </div>
      <div class="tourney-card__body">
        <div class="tourney-card__name">Accra Clay Classic</div>
        <div class="tourney-card__meta">
          <span>${ico('calendar')} ${fmtDate(Date.now()+14*86400000)}</span>
          <span>${ico('user')} 9/16</span>
        </div>
      </div>
    </div>
  </div>`;
}

function viewProfile() {
  const u = APP.user;
  const editorBadge = u.role === 'editor'
    ? `<span class="role-pill role-pill--editor">Editor</span>` : '';
  const adminBadge = u.role === 'admin'
    ? `<span class="role-pill role-pill--admin">Admin</span>` : '';
  const applyBtn = u.role === 'player'
    ? `<button class="btn btn--outline btn--block" data-action="apply-editor"
         style="margin-top:12px">Apply to become an Editor</button>` : '';

  return `<div class="pad" style="padding-top:14px">
    <div class="hero" style="margin:0 -18px 18px">
      <div class="hero__cover"></div>
      <div class="hero__inner">
        <div class="hero__avatar-wrap">
          <div class="hero__avatar">
            <div class="av" style="--c1:hsl(${u.hue||158},60%,55%);--c2:hsl(${u.hue||158},60%,40%);
              width:76px;height:76px;border-radius:28px;font-size:24px">
              <span class="av__ini">${u.initials || initials(u.name)}</span>
            </div>
          </div>
        </div>
        <div class="hero__name">${escapeHTML(u.username || u.name || 'You')}</div>
        <div class="hero__loc">${escapeHTML(u.city||'Accra')} · Level ${u.level||'3.5'}</div>
        <div class="hero__chips">
          ${adminBadge} ${editorBadge}
          <span class="pill">${u.hand||'Right'}-handed</span>
        </div>
      </div>
    </div>
    <div class="stats">
      <div class="stat"><b>${(u.wins||0)+(u.losses||0)}</b><span>Played</span></div>
      <div class="stat"><b>${u.wins||0}</b><span>Wins</span></div>
      <div class="stat"><b>${u.losses||0}</b><span>Losses</span></div>
      <div class="stat stat--hl"><b>${Number(u.utr||5).toFixed(2)}</b><span>UTR</span></div>
    </div>
    <div class="sec-title">Wallet</div>
    <div class="wallet-hero">
      <div class="wallet-hero__inner">
        <div class="wallet-hero__label">BALANCE</div>
        <div class="wallet-hero__balance">${money(u.wallet)}</div>
      </div>
    </div>
    ${applyBtn}
    <div class="sec-title">Account</div>
    <div class="menu-row">
      <div class="menu-row__ico">${ico('settings')}</div>
      <div class="menu-row__main">
        <div class="menu-row__t">Preferences</div>
        <div class="menu-row__s">Notifications, privacy</div>
      </div>
    </div>
    <div class="menu-row" data-action="logout">
      <div class="menu-row__ico">${ico('logout')}</div>
      <div class="menu-row__main">
        <div class="menu-row__t">Sign out</div>
        <div class="menu-row__s">${escapeHTML(u.email||'')}</div>
      </div>
    </div>
  </div>`;
}

/* ── Admin shell ─────────────────────────────────────── */
function viewAdmin() {
  const tabs = isSuperAdmin()
    ? [['overview','Overview'],['approvals','Approvals'],['users','Users'],
       ['courts','Courts'],['reports','Reports'],['audit','Audit']]
    : [['overview','Overview'],['courts','Courts'],['reports','Reports'],['audit','Audit']];

  const sub = {
    overview: viewAdminOverview,
    approvals: viewAdminApprovals,
    users: viewAdminUsers,
    courts: viewAdminCourts,
    reports: viewAdminReports,
    audit: viewAdminAudit
  }[APP.adminTab] || viewAdminOverview;

  return `<div class="section-pad">
    <div class="admin-tabs">
      ${tabs.map(([k,l]) =>
        `<button class="admin-tab ${APP.adminTab===k?'is-on':''}"
          data-action="admin-tab" data-tab="${k}">${l}</button>`).join('')}
    </div>
    ${sub()}
  </div>`;
}

function viewAdminOverview() {
  const pendingReqs = APP.requests.filter(r => r.status === 'pending').length;
  const pendingReports = APP.reports.filter(r => r.status === 'pending').length;
  return `
    <div class="admin-stat-grid">
      <div class="admin-stat">
        <div class="admin-stat__v">${APP.players.length}</div>
        <div class="admin-stat__l">Total Users</div>
      </div>
      <div class="admin-stat">
        <div class="admin-stat__v">${APP.courts.length}</div>
        <div class="admin-stat__l">Courts</div>
      </div>
      <div class="admin-stat">
        <div class="admin-stat__v">${pendingReqs}</div>
        <div class="admin-stat__l">Pending Approvals</div>
      </div>
      <div class="admin-stat">
        <div class="admin-stat__v">${pendingReports}</div>
        <div class="admin-stat__l">Pending Reports</div>
      </div>
    </div>
    <div class="sec-title">Recent Activity</div>
    ${APP.audit.length ? APP.audit.slice(0,5).map(a => `
      <div class="audit-row">
        <div class="audit-row__main">
          <div class="audit-row__t">${escapeHTML(a.action||'Action')} · ${escapeHTML(a.targetName||a.target||'')}</div>
          <div class="audit-row__m">${escapeHTML(a.actorName||a.actor||'')} · ${
            a.ts?.toDate ? a.ts.toDate().toLocaleString() : 'just now'}</div>
        </div>
      </div>
    `).join('') : '<div class="empty-state"><div class="empty-state__ico">📋</div><div class="empty-state__t">No activity yet</div></div>'}
  `;
}

function viewAdminApprovals() {
  if (!isSuperAdmin()) return `<p style="padding:20px;color:var(--muted)">Only the super admin can approve editors.</p>`;
  const pending = APP.requests.filter(r => r.status === 'pending');
  const resolved = APP.requests.filter(r => r.status !== 'pending').slice(0, 10);

  return `
    <div class="sec-title">Pending Requests <small>${pending.length}</small></div>
    ${pending.length ? pending.map(r => `
      <div class="approval-card">
        <div class="approval-card__name">${escapeHTML(r.name || r.email || 'Unknown')}</div>
        <div class="approval-card__meta">${escapeHTML(r.email || '')}</div>
        <div class="approval-card__reason">${escapeHTML(r.reason || 'No reason provided')}</div>
        <div class="approval-card__actions">
          <button class="btn btn--outline btn--sm" data-action="reject-request" data-id="${r.id}">Reject</button>
          <button class="btn btn--primary btn--sm" data-action="approve-request" data-id="${r.id}">Approve as Editor</button>
        </div>
      </div>
    `).join('') : `<div class="empty-state"><div class="empty-state__ico">✨</div>
      <div class="empty-state__t">No pending requests</div></div>`}

    ${resolved.length ? `<div class="sec-title">Recently Resolved</div>
      ${resolved.map(r => `
        <div class="user-admin-row">
          <div class="user-admin-row__main">
            <div class="user-admin-row__name">${escapeHTML(r.name||r.email)}
              ${r.status === 'approved'
                ? '<span class="role-pill role-pill--editor">Approved</span>'
                : '<span class="role-pill role-pill--player">Rejected</span>'}
            </div>
            <div class="user-admin-row__meta">${escapeHTML(r.email||'')}</div>
          </div>
        </div>
      `).join('')}` : ''}
  `;
}

function viewAdminUsers() {
  const all = APP.players.concat([APP.user]);
  return `<div class="sec-title">All Users <small>${all.length}</small></div>
    ${all.map(u => `
      <div class="user-admin-row">
        <div class="av av--sm" style="--c1:hsl(${u.hue||200},60%,58%);--c2:hsl(${u.hue||200},60%,38%)">
          <span class="av__ini">${u.initials || initials(u.name)}</span>
        </div>
        <div class="user-admin-row__main">
          <div class="user-admin-row__name">
            ${escapeHTML(u.username || u.name || 'Unnamed')}
            ${rolePill(u.role)}
          </div>
          <div class="user-admin-row__meta">${escapeHTML(u.email || '')}</div>
        </div>
        ${isSuperAdmin() && u.uid !== APP.user.uid ? `
          <select data-action="set-role" data-uid="${u.uid}"
            style="padding:6px 8px;border-radius:8px;font-size:11px;font-weight:700;border:1px solid var(--line)">
            <option value="player" ${u.role==='player'?'selected':''}>Player</option>
            <option value="editor" ${u.role==='editor'?'selected':''}>Editor</option>
          </select>
        ` : ''}
      </div>
    `).join('')}`;
}

function viewAdminCourts() {
  return `<div class="sec-title">Courts <small>${APP.courts.length}</small></div>
    ${APP.courts.map(c => `
      <div class="user-admin-row">
        <div class="user-admin-row__main">
          <div class="user-admin-row__name">
            ${escapeHTML(c.name)}
            <span class="role-pill role-pill--${c.status==='approved'?'editor':'player'}">${c.status||'unverified'}</span>
          </div>
          <div class="user-admin-row__meta">${c.surface||'Hard'} · ${money(c.price||0)}/hr · ${c.courtCount||1} courts</div>
        </div>
        ${isEditorOrAdmin() ? `
          <button class="btn btn--outline btn--sm"
            data-action="verify-court" data-id="${c.id}">
            ${c.status==='approved' ? 'Unverify' : 'Verify'}
          </button>
        ` : ''}
      </div>
    `).join('')}`;
}

function viewAdminReports() {
  const pending = APP.reports.filter(r => r.status === 'pending');
  return `<div class="sec-title">Reports <small>${pending.length} pending</small></div>
    ${pending.length ? pending.map(r => `
      <div class="approval-card">
        <div class="approval-card__name">${escapeHTML(r.type||'Report')}</div>
        <div class="approval-card__meta">Against: ${escapeHTML(r.reportedUser||'—')}</div>
        <div class="approval-card__reason">${escapeHTML(r.reason||'No details')}</div>
        <div class="approval-card__actions">
          <button class="btn btn--outline btn--sm" data-action="dismiss-report" data-id="${r.id}">Dismiss</button>
          <button class="btn btn--primary btn--sm" data-action="resolve-report" data-id="${r.id}">Resolve</button>
        </div>
      </div>
    `).join('') : `<div class="empty-state"><div class="empty-state__ico">✅</div>
      <div class="empty-state__t">No reports</div>
      <div class="empty-state__s">Everything is clean.</div></div>`}`;
}

function viewAdminAudit() {
  return `<div class="sec-title">Audit Log <small>Last 30</small></div>
    ${APP.audit.length ? APP.audit.map(a => `
      <div class="audit-row">
        <div class="audit-row__main">
          <div class="audit-row__t">${escapeHTML(a.action||'')}</div>
          <div class="audit-row__m">${escapeHTML(a.actorName||'')} → ${escapeHTML(a.targetName||a.target||'')}
            · ${a.ts?.toDate ? a.ts.toDate().toLocaleString() : ''}</div>
        </div>
      </div>
    `).join('') : '<div class="empty-state"><div class="empty-state__ico">📜</div><div class="empty-state__t">No actions logged</div></div>'}`;
}

/* ── Admin actions ───────────────────────────────────── */
async function approveEditorRequest(id) {
  if (!isSuperAdmin()) return toast('Only super admin can approve');
  const ref = db.collection('adminRequests').doc(id);
  const snap = await ref.get();
  if (!snap.exists) return;
  const data = snap.data();
  const batch = db.batch();
  batch.update(ref, {
    status: 'approved',
    reviewedBy: APP.user.uid,
    reviewedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  batch.update(db.collection('users').doc(data.uid), { role: 'editor' });
  batch.set(db.collection('auditLog').doc(), {
    action: 'approve_editor',
    actor: APP.user.uid, actorName: APP.user.name || APP.user.email,
    target: data.uid, targetName: data.name || data.email,
    ts: firebase.firestore.FieldValue.serverTimestamp()
  });
  await batch.commit();
  await refreshCache();
  toast(`Approved ${data.name || data.email} as editor`);
  render();
}

async function rejectEditorRequest(id) {
  if (!isSuperAdmin()) return toast('Only super admin can reject');
  await db.collection('adminRequests').doc(id).update({
    status: 'rejected',
    reviewedBy: APP.user.uid,
    reviewedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  await refreshCache();
  toast('Request rejected');
  render();
}

async function setUserRole(uid, role) {
  if (!isSuperAdmin()) return toast('Only super admin can change roles');
  await db.collection('users').doc(uid).update({ role });
  await db.collection('auditLog').add({
    action: 'set_role_' + role,
    actor: APP.user.uid, actorName: APP.user.name || APP.user.email,
    target: uid, targetName: uid,
    ts: firebase.firestore.FieldValue.serverTimestamp()
  });
  await refreshCache();
  toast('Role updated');
  render();
}

async function toggleCourtVerify(id) {
  const court = APP.courts.find(c => c.id === id);
  if (!court) return;
  const next = court.status === 'approved' ? 'unverified' : 'approved';
  await db.collection('courts').doc(id).update({ status: next });
  await refreshCache();
  toast(`Court ${next}`);
  render();
}

async function dismissReport(id) {
  await db.collection('reports').doc(id).update({
    status: 'dismissed',
    resolvedBy: APP.user.uid,
    resolvedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  await refreshCache();
  toast('Report dismissed');
  render();
}

async function resolveReport(id) {
  await db.collection('reports').doc(id).update({
    status: 'resolved',
    resolvedBy: APP.user.uid,
    resolvedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  await refreshCache();
  toast('Report resolved');
  render();
}

/* ── Editor application flow ─────────────────────────── */
function showEditorApplyModal() {
  const modal = document.createElement('div');
  modal.className = 'popup';
  modal.id = 'editor-modal';
  modal.innerHTML = `
    <div class="popup__pill">${ico('shield')} EDITOR ACCESS</div>
    <h3>Apply to become an Editor</h3>
    <p>Editors help moderate content, verify courts, and review reports. The super admin reviews all requests.</p>
    <div class="form-field" style="margin-top:14px">
      <label class="form-label">Why do you want to be an editor?</label>
      <textarea class="form-input" id="editor-reason"
        placeholder="Tell us briefly…" style="min-height:80px"></textarea>
    </div>
    <div class="popup__btns">
      <button class="btn btn--outline" data-action="close-editor-modal">Cancel</button>
      <button class="btn btn--primary" data-action="submit-editor-apply">Submit</button>
    </div>`;
  const scrim = document.createElement('div');
  scrim.className = 'scrim';
  scrim.dataset.action = 'close-editor-modal';
  $('#layer').appendChild(scrim);
  $('#layer').appendChild(modal);
}

async function submitEditorApply() {
  const reason = ($('#editor-reason')?.value || '').trim();
  if (reason.length < 10) return toast('Please give a reason (10+ chars)');
  const existing = await db.collection('adminRequests')
    .where('uid', '==', APP.user.uid)
    .where('status', '==', 'pending').limit(1).get();
  if (!existing.empty) return toast('You already have a pending request');
  await db.collection('adminRequests').add({
    uid: APP.user.uid,
    name: APP.user.name,
    email: APP.user.email,
    username: APP.user.username || '',
    reason,
    status: 'pending',
    requestedAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  closeEditorModal();
  toast('Request submitted — the admin will review it');
}

function closeEditorModal() {
  $('#editor-modal')?.remove();
  $('#layer .scrim')?.remove();
}

/* ── Leaflet map ─────────────────────────────────────── */
function destroyMap() {
  if (APP.map) { APP.map.remove(); APP.map = null; APP.markers = []; }
}

function initMap() {
  destroyMap();
  const el = $('#map');
  if (!el) return;

  APP.map = L.map('map', {
    center: [5.57, -0.19], zoom: 12, zoomControl: false, preferCanvas: true
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OSM &copy; CARTO', subdomains: 'abcd', maxZoom: 19
  }).addTo(APP.map);

  APP.courts.forEach(c => {
    if (!c.lat || !c.lng) return;
    const html = `<div class="rx-pin rx-pin--court">${ico('ball')}</div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[38,38], iconAnchor:[19,19] });
    L.marker([c.lat, c.lng], { icon }).addTo(APP.map)
      .on('click', () => toast(`${c.name} · ${money(c.price)}/hr`));
  });

  APP.players.filter(p => p.lat && p.lng).forEach(p => {
    const html = `<div class="rx-pin"
      style="--c1:hsl(${p.hue||200},60%,58%);--c2:hsl(${p.hue||200},60%,38%)">
      ${p.initials || initials(p.name)}</div>`;
    const icon = L.divIcon({ html, className:'', iconSize:[44,44], iconAnchor:[22,22] });
    L.marker([p.lat, p.lng], { icon }).addTo(APP.map)
      .on('click', () => toast(`${p.username||p.name} · UTR ${Number(p.utr||5).toFixed(2)}`));
  });

  if (APP.user.lat && APP.user.lng) {
    const meIcon = L.divIcon({
      html: '<div class="rx-me"><div class="rx-me__ring"></div><div class="rx-me__dot"></div></div>',
      className:'', iconSize:[20,20], iconAnchor:[10,10]
    });
    L.marker([APP.user.lat, APP.user.lng], { icon: meIcon, interactive:false }).addTo(APP.map);
  }

  setTimeout(() => APP.map.invalidateSize(), 150);
}

/* ── Header / Tabs / Render ──────────────────────────── */
function renderHeader() {
  const hdr = $('#hdr');
  if (APP.screen !== 'app') { hdr.innerHTML=''; hdr.className=''; return; }
  hdr.className = 'hdr hdr--solid';
  const titles = { home:'', play:'Play', courts:'Courts', trophy:'Trophy',
    profile:'Me', admin:'Admin' };
  hdr.innerHTML = `
    <div class="hdr__title">${titles[APP.tab]||''}</div>
    <div class="hdr__spacer"></div>
    <button class="icon-btn" data-action="logout" title="Sign out">${ico('logout')}</button>`;
}

function renderTabs() {
  const tabs = $('#tabs');
  if (APP.screen !== 'app') { tabs.innerHTML=''; tabs.style.display='none'; return; }
  tabs.style.display = '';
  const items = [
    ['home','compass','Map'],
    ['play','users','Play'],
    ['courts','pin','Courts'],
    ['trophy','trophy','Trophy'],
    ...(isEditorOrAdmin() ? [['admin','shield','Admin']] : []),
    ['profile','user','Me']
  ];
  tabs.innerHTML = items.map(([k,i,l]) => `
    <button class="tab ${APP.tab===k?'is-active':''}" data-action="tab" data-tab="${k}">
      <span class="tab__ico">${ico(i)}</span>${l}
    </button>`).join('');
}

function render() {
  destroyMap();
  renderHeader();
  renderTabs();
  const main = $('#main');
  main.className = 'main';

  if (APP.screen === 'loading') { main.innerHTML = '<p style="padding:24px">Loading…</p>'; return; }
  if (APP.screen === 'gate')      { main.innerHTML = viewGate(); return; }
  if (APP.screen === 'email-form'){ main.innerHTML = viewEmailForm(); return; }
  if (APP.screen === 'onboarding'){ main.innerHTML = viewOnboarding(); return; }

  // app screen
  if (APP.tab === 'home') {
    main.classList.add('main--map');
    main.innerHTML = viewHome();
    requestAnimationFrame(() => initMap());
  } else if (APP.tab === 'admin' && isEditorOrAdmin()) {
    main.innerHTML = viewAdmin();
  } else {
    const views = { play: viewPlay, courts: viewCourts, trophy: viewTrophy, profile: viewProfile };
    main.innerHTML = (views[APP.tab] || viewPlay)();
  }
}

/* ── Global click delegation ─────────────────────────── */
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  try {
    switch (a) {
      case 'tab': APP.tab = el.dataset.tab; render(); break;
      case 'admin-tab': APP.adminTab = el.dataset.tab; render(); break;
      case 'logout': await auth.signOut(); break;
      case 'google-signin': signInGoogle(); break;
      case 'show-email-form': APP.screen = 'email-form'; render(); break;
      case 'go-gate': APP.screen = 'gate'; render(); break;
      case 'email-signin': {
        const email = $('#em-email').value.trim();
        const pass  = $('#em-pass').value;
        if (!email || !pass) return toast('Fill email & password');
        await signInEmail(email, pass, false);
        break;
      }
      case 'email-create': {
        const email = $('#em-email').value.trim();
        const pass  = $('#em-pass').value;
        if (!email || !pass) return toast('Fill email & password');
        if (pass.length < 6) return toast('Password must be 6+ chars');
        await signInEmail(email, pass, true);
        break;
      }
      case 'finish-onboarding': {
        const username = $('#ob-username').value.trim();
        if (username.length < 3) return toast('Username must be 3+ chars');
        await db.collection('users').doc(APP.user.uid).update({
          username,
          city: $('#ob-city').value.trim() || 'Accra',
          level: $('#ob-level').value,
          hand: $('#ob-hand').value,
          profileComplete: true,
          lastActive: firebase.firestore.FieldValue.serverTimestamp()
        });
        APP.user.username = username;
        APP.user.profileComplete = true;
        APP.user.city = $('#ob-city').value.trim() || 'Accra';
        APP.user.level = $('#ob-level').value;
        APP.user.hand = $('#ob-hand').value;
        APP.screen = 'app';
        await refreshCache();
        render();
        toast('Welcome to RUBIX 🎾');
        break;
      }
      case 'challenge': toast('Challenge sent 🎾'); break;
      case 'apply-editor': showEditorApplyModal(); break;
      case 'close-editor-modal': closeEditorModal(); break;
      case 'submit-editor-apply': await submitEditorApply(); break;
      case 'approve-request': await approveEditorRequest(el.dataset.id); break;
      case 'reject-request': await rejectEditorRequest(el.dataset.id); break;
      case 'verify-court': await toggleCourtVerify(el.dataset.id); break;
      case 'dismiss-report': await dismissReport(el.dataset.id); break;
      case 'resolve-report': await resolveReport(el.dataset.id); break;
    }
  } catch (err) {
    console.error(err);
    toast('Error: ' + err.message);
  }
});

// Role change via <select onchange>
document.addEventListener('change', async (e) => {
  const el = e.target.closest('[data-action="set-role"]');
  if (!el) return;
  await setUserRole(el.dataset.uid, el.value);
});

/* ── Boot ────────────────────────────────────────────── */
(async function boot() {
  render(); // loading state
  // Seed once (only if Firestore is empty)
  try {
    if (auth.currentUser) { await ensureUserProfile(auth.currentUser); await refreshCache(); await seedIfEmpty(); }
  } catch (e) { console.warn('Seed:', e); }
  bindAuth();
})();
