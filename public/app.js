/* Awen v2 client: the v2 travel-game UI wired to the Awen server API.
   Flow: splash → sign-up (name only) → intro → mission → talk → transcript → results → feedback.
   Home, Notebook and Feedback history sit behind the bottom nav. */
(function () {
  'use strict';
  const A = window.ART;
  const $stage = document.getElementById('stage');
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- icons ---------------- */
  const ic = (d, s, w) => `<svg width="${s || 24}" height="${s || 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 2.2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    home: s => ic('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>', s),
    notes: s => ic('<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>', s),
    book: s => ic('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/>', s),
    mic: s => ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', s || 36, 2.4),
    list: s => ic('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>', s),
    bulb: s => ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>', s),
    close: s => ic('<path d="M6 6l12 12M18 6 6 18"/>', s),
    back: s => ic('<path d="M15 18l-6-6 6-6"/>', s),
    speaker: s => ic('<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>', s || 20),
    chevDown: s => ic('<path d="M6 9l6 6 6-6"/>', s),
    chevRight: s => ic('<path d="M9 6l6 6-6 6"/>', s),
    clock: s => ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', s || 20),
    check: s => ic('<path d="M20 6 9 17l-5-5"/>', s || 16, 3),
    arrow: s => ic('<path d="M5 12h14M13 6l6 6-6 6"/>', s || 18),
    fold: s => ic('<path d="M7 15l5-5 5 5"/>', s || 20),
    keyboard: s => ic('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>', s),
    send: s => ic('<path d="M4 12h15M13 6l6 6-6 6"/>', s || 22, 2.6),
    trash: s => ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', s || 20),
    bookmark: s => ic('<path d="M6 4h12v17l-6-4-6 4z"/>', s || 14)
  };

  /* ---------------- api ---------------- */
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  async function api(path, opts) {
    opts = opts || {};
    const init = { method: opts.method || 'GET', headers: {}, credentials: 'same-origin' };
    if (opts.body instanceof Blob) {
      init.body = opts.body; init.headers['Content-Type'] = opts.body.type || 'application/octet-stream';
    } else if (init.method !== 'GET' && init.method !== 'DELETE') {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(Object.assign({ today: today() }, opts.body || {}));
    }
    let res;
    try { res = await fetch(path, init); } catch (e) { throw new Error('Can’t reach the Awen server. Check your connection.'); }
    let data = null;
    try { data = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) { const err = new Error((data && data.error) || 'Something went wrong. Try again.'); err.status = res.status; throw err; }
    return data || {};
  }

  /* ---------------- per-path art ---------------- */
  /* Paths come from the server (food, shop, dir, hotel, friend). Food and hotel have their own scenes;
     the others use the town and a street scene until they get dedicated art. */
  const PATH_ART = {
    food: { label: 'Food & drink', scenes: () => [A.city(), A.station(), A.shopFront()], front: () => A.shopFront(), room: (p, n) => A.interior(p, n), thumb: () => A.burgerThumb(), outfit: 'food',
      intro: ['You’ve just arrived in Awen, a city famous for its food.', 'You step off the train, starving. There’s a place to eat right in the station.'] },
    hotel: { label: 'Hotels', scenes: () => [A.hotelStreet(), A.hotelFront()], front: () => A.hotelFront(), room: (p, n) => A.lobby(p, n), thumb: () => A.hotelThumb(), outfit: 'hotel',
      intro: ['The sun is setting over Awen. After a long day of exploring, it’s time to find your bed.'] },
    dir: { label: 'Getting around', scenes: () => [A.city(), A.station()], front: () => A.station(), room: (p, n) => A.street(p, n), thumb: () => A.townThumb(), outfit: 'casual',
      intro: ['Awen is big, and you want to see all of it. Time to find your way around.'] },
    shop: { label: 'Shopping', scenes: () => [A.city()], front: () => A.city(), room: (p, n) => A.street(p, n), thumb: () => A.townThumb(), outfit: 'casual',
      intro: ['Awen’s main street is full of little shops.'] },
    friend: { label: 'Making friends', scenes: () => [A.city()], front: () => A.city(), room: (p, n) => A.street(p, n), thumb: () => A.townThumb(), outfit: 'casual',
      intro: ['You’ve settled into Awen. Time to meet some people.'] }
  };
  const PA = id => PATH_ART[id] || PATH_ART.friend;
  const START_PATHS = ['food', 'shop', 'dir', 'hotel', 'friend'];
  const pathLabel = id => { const me = S.me || {}; const p = (me.paths || []).concat(me.otherPaths || []).find(x => x.id === id); return (p && p.label) || PA(id).label; };
  const pathIdFromLabel = label => { const me = S.me || {}; const p = (me.paths || []).concat(me.otherPaths || []).find(x => x.label === label); return p ? p.id : null; };

  /* Item icons: match the checklist label to one of the drawn icons, otherwise a numbered badge. */
  const ICONS = Object.assign({}, A.FOOD, A.HOTEL_ICONS);
  const ICON_RULES = [[/burger|sandwich|wrap|meal|order/i, 'burger'], [/fries|side/i, 'fries'], [/soda|cola|drink|coffee|water/i, 'cola'],
    [/reserv|check|name|nights|id\b|passport|ticket/i, 'checkin'], [/room|quiet|towel|sleep|move/i, 'quiet'], [/breakfast|wi-?fi|password/i, 'breakfast']];
  const numIcon = n => `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#FDE3CF"/><text x="16" y="21" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="14" fill="#C9561A">${n}</text></svg>`;
  const iconFor = (it, i) => { const r = ICON_RULES.find(([re]) => re.test(it.label || '')); return r ? ICONS[r[1]] : numIcon(i + 1); };

  /* Difficulty is the v2 support level (hints, transcript). It also sets the profile level the server uses. */
  const LEVELS = [
    { name: 'Beginner', pips: 1, desc: () => 'Hints, live tips and a transcript help you the whole way.', hints: true, transcript: true, server: 0 },
    { name: 'Intermediate', pips: 2, desc: () => 'You can read the transcript, but there are no hints.', hints: false, transcript: true, server: 1 },
    { name: 'Advanced', pips: 3, desc: n => `Just you and ${n}. Listen and answer, no help.`, hints: false, transcript: false, server: 2 }
  ];
  const FIX_KINDS = ['Grammar', 'Vocabulary', 'Word order'];
  const charName = m => (m && m.character && m.character.name) || 'Jordan';

  /* ---------------- state ---------------- */
  const fresh = () => ({
    screen: 'splash', me: null, name: '', pick: null, formErr: '', busy: false, opening: false,
    path: null, brief: null, intro: 0, memoFolded: false, memoAnimated: false, level: null, reviewSheet: false,
    talk: null, review: null, result: null, fbMore: {}, detail: null, histTab: 'feedback', toast: '', saved: {}, restartSheet: false, newTraveler: false
  });
  let S = fresh();
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  /* ---------------- speech out ---------------- */
  let voice = null;
  const pickVoice = () => { try { const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); voice = vs.find(v => /Samantha|Google US|Jenny|Aria|Natural/i.test(v.name)) || vs[0] || null; } catch (e) {} };
  try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
  const say = text => { try { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = .95; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
  const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };

  /* ---------------- navigation ---------------- */
  function go(screen, patch) {
    clearTimers(); hush();
    if (rec && screen !== 'talk') stopRec(true);
    S.screen = screen; S.toast = '';
    if (patch) Object.assign(S, patch);
    render();
    if (screen === 'splash') runSplash();
    if (screen === 'intro') runIntro();
    if (screen === 'talk' && S.talk && S.talk.phase === 'door') runDoor(S.talk);
  }
  let toastT = null;
  function toast(msg) { S.toast = msg; render(); clearTimeout(toastT); toastT = setTimeout(() => { S.toast = ''; render(); }, 2800); }

  /* ---------------- shared bits ---------------- */
  const nav = on => `<nav class="nav" aria-label="Main">${[['home', 'Home', I.home()], ['notebook', 'Notebook', I.book()], ['history', 'Feedback', I.notes()]].map(([k, l, i]) =>
    `<button class="${on === k ? 'on' : ''}" data-act="nav" data-to="${k}" aria-current="${on === k ? 'page' : 'false'}">${i}${l}</button>`).join('')}</nav>`;
  const fmtTime = ms => { const s = Math.max(1, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const waveBars = (n, play) => `<span class="wave ${play ? 'play' : ''}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="height:${6 + ((i * 7) % 17)}px;animation-delay:${(i % 6) * .08}s"></i>`).join('')}</span>`;
  const hearBtn = (text, small) => `<button class="hear" data-act="say" data-text="${esc(text)}" aria-label="Hear it"${small ? ' style="width:36px;height:36px"' : ''}>${I.speaker(small ? 18 : 20)}</button>`;
  const dayStr = d => { if (/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); return d || ''; };

  /* ================= VIEWS ================= */
  const V = {};

  /* 1 · splash: loads the session while the bar fills */
  V.splash = () => `<div class="screen">${A.city()}
    <div class="splash-text col gap8"><h1 class="t48">Awen</h1><p class="t16 ink2 sb">Explore the city, speak the language</p></div>
    <div class="loader col gap8"><div class="loader-track" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100"><div class="loader-fill" id="loader-fill"></div></div>
    <p class="t13 muted center sb">Opening the city gates…</p></div></div>`;
  function runSplash() {
    let p = 0, me = null, err = null, done = false;
    api('/api/me?today=' + today()).then(r => { me = r; }).catch(e => { err = e; }).finally(() => { done = true; });
    const tick = () => {
      p = Math.min(done ? 100 : 92, p + 4 + Math.random() * 6);
      const f = document.getElementById('loader-fill'); if (f) f.style.width = p + '%';
      if (p >= 100) later(() => {
        if (me && me.user) { S.me = me; S.newTraveler = false; go('signup'); }
        else { if (me) S.me = me; go('signup'); if (err) toast(err.message); }
      }, 350);
      else later(tick, 90);
    };
    later(tick, 300);
  }

  /* 2 · sign-up: just a name and where to start */
  const authOk = () => S.name.trim() && S.pick;
  /* Every launch opens here. A signed-in learner gets "Continue as …" first; the new-traveler form
     stays folded behind a link so the two buttons don't compete. */
  const returning = () => !!(S.me && S.me.user) && !S.newTraveler;
  const firstName = n => String(n || '').split(' ')[0] || 'you';
  V.signup = () => {
    const u = S.me && S.me.user, st = (S.me && S.me.stats) || {};
    const form = `<div class="col gap8"><label for="name" class="t16 b">Your name</label>
          <input id="name" class="field" data-model="name" maxlength="24" autocomplete="given-name" placeholder="Traveler, enter your name here" value="${esc(S.name)}"></div>
        <div class="col gap12"><h2 class="t16 b">Choose where to start</h2>
          <div class="grid2" role="radiogroup" aria-label="Where to start">
            ${START_PATHS.map(k => `<button type="button" role="radio" aria-checked="${S.pick === k}" class="scn-card ${S.pick === k ? 'on' : ''}" data-act="pickPath" data-v="${k}">
              <span class="thumb">${PA(k).thumb()}</span><span class="body"><span class="t16 b">${esc(PA(k).label)}</span></span></button>`).join('')}
          </div></div>
        ${S.formErr ? `<p class="t16 err" role="alert">${esc(S.formErr)}</p>` : ''}`;
    if (returning()) return `<div class="screen">
      <div class="signup-hill" aria-hidden="true">${A.city()}</div>
      <div class="col gap24 grow scroll signup-body">
        <div class="col gap8"><h1 class="t36">Welcome back, ${esc(firstName(u.name))}</h1><p class="t16 ink2">Ready for your next mission?</p></div>
        <div class="stat-row"><span class="chip">${esc(st.streak || 0)}-day streak</span><span class="chip sage">${esc(st.missionsDone || 0)} missions done</span></div>
      </div>
      <div class="col gap8 foot"><button class="btn btn-primary" data-act="continueAs">Continue as ${esc(firstName(u.name))}</button>
        <button class="btn-text" data-act="newTraveler">I’m a new traveler</button></div>
    </div>`;
    return `<form class="screen" data-form="auth" novalidate>
      <div class="signup-hill" aria-hidden="true">${A.city()}</div>
      <div class="col gap24 grow scroll signup-body">
        <h1 class="t36">Welcome to Awen</h1>
        ${form}
        ${u ? `<p class="t13 muted sb">Starting new means ${esc(u.name)}’s progress won’t be reachable from this browser. <button type="button" class="b" style="color:var(--orange-deep);text-decoration:underline;font-size:inherit" data-act="backToReturning">Go back</button></p>` : ''}
      </div>
      <div class="foot"><button type="submit" class="btn btn-primary" ${authOk() && !S.busy ? '' : 'disabled'}>${S.busy ? 'One moment…' : 'Continue'}</button></div>
    </form>`;
  };
  async function submitAuth() {
    if (!authOk() || S.busy) return;
    S.busy = true; S.formErr = ''; render();
    try {
      if (S.me && S.me.user) await api('/api/logout', { method: 'POST' });
      S.me = await api('/api/signup', { method: 'POST', body: { name: S.name.trim(), level: 0, goals: [S.pick], dailyMinutes: 5, hintStyle: 'steps' } });
      S.busy = false; await openPath(S.pick);
    } catch (e) {
      S.busy = false;
      S.formErr = e.status === 409 ? 'Someone already uses that name. Try another one.' : e.message;
      render();
    }
  }

  /* Open a path: add it to the learner's goals if needed, pick the next mission, load its brief. */
  async function openPath(pathId, opts) {
    opts = opts || {};
    if (S.opening) return;
    S.opening = true;
    try {
      let p = (S.me.paths || []).find(x => x.id === pathId);
      const u = S.me.user || {};
      if (!p) {
        const goals = Array.from(new Set((u.goals || []).concat(pathId)));
        S.me = await api('/api/me', { method: 'PATCH', body: { goals, activePath: pathId } });
        p = (S.me.paths || []).find(x => x.id === pathId);
      } else if (u.activePath !== pathId) {
        S.me = await api('/api/me', { method: 'PATCH', body: { activePath: pathId } });
        p = (S.me.paths || []).find(x => x.id === pathId) || p;
      }
      if (!p) throw new Error('Couldn’t open that path.');
      const ms = p.missions || [];
      const m = ms.find(x => x.status === 'today') || ms[ms.length - 1];
      if (!m) throw new Error('No missions here yet.');
      const brief = await api('/api/missions/' + encodeURIComponent(m.id));
      S.opening = false;
      const patch = { path: pathId, brief, intro: 0, memoFolded: false, memoAnimated: false, level: null, reviewSheet: false };
      go(opts.skipIntro ? 'mission' : 'intro', patch);
    } catch (e) {
      S.opening = false;
      go(S.me && S.me.user ? 'home' : 'signup'); toast(e.message);
    }
  }

  /* 3 · intro animation */
  const introCaps = () => {
    const X = PA(S.path), m = S.brief.mission, n = X.scenes().length;
    const goal = [m.place, m.goal].filter(Boolean).join(': ') || m.title;
    if (n === 1) return [X.intro[0] + ' ' + goal];
    return Array.from({ length: n }, (_, i) => i < n - 1 ? (X.intro[i] || X.intro[X.intro.length - 1]) : goal);
  };
  V.intro = () => {
    const n = S.intro, X = PA(S.path), caps = introCaps();
    return `<div class="screen" data-act="introNext">
      ${X.scenes().map((svg, i) => `<div class="scene ${n === i ? 'on' : ''}">${svg}</div>`).join('')}
      <button class="skip" data-act="introSkip">Skip</button>
      <div class="caption on" aria-live="polite"><p class="t16 b">${esc(caps[Math.min(n, caps.length - 1)])}</p>
        <div class="dots" aria-hidden="true">${caps.map((_, i) => `<i class="${n === i ? 'on' : ''}"></i>`).join('')}</div></div>
    </div>`;
  };
  const toMission = () => go('mission', { memoFolded: false, memoAnimated: false, level: null });
  function runIntro() {
    const last = PA(S.path).scenes().length - 1;
    later(() => { if (S.screen !== 'intro') return; if (S.intro < last) { S.intro++; render(); runIntro(); } else toMission(); }, S.intro === last ? 4600 : 4000);
  }

  /* 4 · mission page */
  const memo = opts => {
    opts = opts || {};
    const T = opts.talk, m = T ? T.mission : S.brief.mission, items = m.items || [];
    return `<div class="memo ${opts.animate ? 'memo-in' : ''}">
      <div class="row between gap12" style="margin-bottom:4px"><h2 class="t24">${esc(m.title)}</h2><span class="t13 muted b" style="text-align:right">${esc(m.place || '')}</span></div>
      <div class="memo-lines">${items.map((it, i) => {
        const done = T && T.checklist[it.id];
        return `<div class="memo-item ${done ? 'done' : ''} ${opts.animate ? 'reveal' : ''}" style="animation-delay:${.5 + i * .35}s"><span class="ico">${iconFor(it, i)}</span><span class="label t16 b">${esc(it.label)}</span><span class="box">${done ? `<span style="color:#fff">${I.check(14)}</span>` : ''}</span></div>`;
      }).join('')}</div>
      ${opts.foot || ''}
    </div>`;
  };
  V.mission = () => {
    const animate = !S.memoAnimated, m = S.brief.mission, X = PA(S.path), items = m.items || [];
    S.memoAnimated = true;
    if (!S.memoFolded) return `<div class="screen">${X.front()}<div class="dim"></div>
      <div class="col grow" style="justify-content:flex-end;padding:0 var(--margin) 24px;position:relative">
        <p class="t13 b muted" style="margin-bottom:16px">${esc(pathLabel(S.path))} · Mission ${esc(m.n || 1)}</p>
        ${memo({ animate, foot: `<button class="btn btn-primary" style="margin-top:20px" data-act="fold">${I.fold()}Fold the list</button>` })}
      </div>${nav('home')}</div>`;
    return `<div class="screen">
      <div class="col gap24 grow scroll pad">
        <button class="memo-mini" data-act="unfold" aria-label="Open the list" style="${animate ? '' : 'animation:none'}">
          <span class="col" style="text-align:left"><span class="t16 b">${esc(m.title)}</span><span class="t13 muted sb">${items.length} things to do</span></span>
          <span class="icons" style="margin-left:auto">${items.map((it, i) => `<span>${iconFor(it, i)}</span>`).join('')}</span><span class="muted">${I.chevDown(20)}</span></button>
        <div class="col gap16"><h1 class="t24">Choose a difficulty</h1>
          <div class="col gap12">${LEVELS.map((l, i) => `<div class="level ${S.level === i ? 'on' : ''}">
            <button class="level-head" data-act="pickLevel" data-i="${i}" aria-expanded="${S.level === i}">
              <span class="pips" aria-hidden="true">${[1, 2, 3].map(p => `<i class="${p <= l.pips ? 'on' : ''}"></i>`).join('')}</span>
              <span class="t16 b">${l.name}</span><span class="chev">${I.chevDown(20)}</span></button>
            <div class="level-body"><div><div class="inner">
              <p class="t16 ink2">${esc(l.desc(charName(m)))}</p>
              <div class="support"><span class="chip ${l.hints ? 'sage' : 'grey'}">${l.hints ? I.check(14) : ''}Hints</span><span class="chip ${l.transcript ? 'sage' : 'grey'}">${l.transcript ? I.check(14) : ''}Transcript</span></div>
              <button class="btn btn-primary" data-act="start">Start mission</button>
            </div></div></div></div>`).join('')}</div></div>
      </div>${nav('home')}
      ${S.reviewSheet ? reviewSheet() : ''}</div>`;
  };
  const REUSE_TAG = { REUSE: ['Your goal', ''], PRACTICE: ['Practice', 'sage'], NEW: ['New phrase', 'grey'] };
  const reviewSheet = () => {
    const b = S.brief;
    return `<div class="sheet-scrim" data-act="closeSheet"><div class="sheet" role="dialog" aria-label="Before you start" data-stop="1">
      <span class="grab"></span>
      <div class="col gap4"><h2 class="t24">Before you start</h2><p class="t16 ink2">${b.lastNote ? esc(b.lastNote) : 'Try to use these this time!'}</p></div>
      <div class="col gap12">${(b.reuse || []).slice(0, 3).map(r => { const t = REUSE_TAG[r.tag] || [r.tag, 'grey']; return `<div class="expr"><span class="col gap4 grow"><span class="chip ${t[1]}" style="align-self:flex-start">${esc(t[0])}</span><span class="t16 b">${esc(r.text)}</span></span>${hearBtn(r.text)}</div>`; }).join('')}</div>
      <button class="btn btn-primary" data-act="beginTalk">Let’s go</button></div></div>`;
  };

  /* 5 · in mission */
  const hintsFor = T => {
    if (T.hints && T.hints.length) return T.hints;
    const m = T.mission, out = [];
    if (m.nudge || (m.starters && m.starters.length)) out.push({ text: m.nudge || 'You could start with:', chips: m.starters || [] });
    if (m.keyText || (m.keywords && m.keywords.length)) out.push({ text: m.keyText || 'Key words:', chips: m.keywords || [] });
    if (m.model) out.push({ text: 'Say it like this…', chips: [m.model] });
    return out;
  };
  V.talk = () => {
    const T = S.talk, L = LEVELS[T.level], m = T.mission, name = charName(m), X = PA(T.path), items = m.items || [];
    const door = T.phase === 'door', done = items.filter(it => T.checklist[it.id]).length;
    const last = T.log[T.log.length - 1], prev = T.log[T.log.length - 2];
    let box = '';
    if (L.hints && last && last.who === 'jo' && prev && prev.who === 'me' && prev.tip) {
      box += `<div class="tip-line"><b>Tip:</b> ${esc(prev.tip.better)}</div>`;
    }
    if (last) {
      const me = last.who === 'me';
      box += `<div class="dbox ${me ? 'me' : ''}">
        <div class="who"><span class="name ${me ? 'me' : 'jo'}">${me ? 'You' : esc(name)}</span>${waveBars(22, !me && T.speaking)}
          ${me ? '' : `<button class="replay" data-act="replay" aria-label="Hear ${esc(name)} again">${I.speaker(18)}</button>`}</div>
        ${L.transcript || me ? `<p class="line">${esc(last.text)}</p>` : `<p class="hidden-line">Listen carefully. Tap replay to hear it again.</p>`}</div>`;
    }
    if (T.phase === 'thinking') box += `<div class="dbox" style="min-height:0;margin-top:8px;padding:12px 20px"><span class="row gap12"><span class="t16 b" style="color:var(--orange-deep)">${esc(name)}</span><span class="typing"><i></i><i></i><i></i></span></span></div>`;
    const status = { ready: MIC_OK ? `Tap the mic and answer ${name}` : 'Tap Type to answer', rec: 'Listening… tap when you’re done', trans: 'Turning your voice into text…', thinking: `${name} is thinking…`, done: 'Mission complete!' }[T.phase] || '';
    const hints = hintsFor(T);
    let hintPop = '';
    if (T.hint && T.phase === 'ready' && L.hints && hints.length) {
      const lvl = Math.min(T.hint, hints.length), h = hints[lvl - 1], full = lvl === hints.length;
      const sentence = (h.chips && h.chips[0]) || h.text;
      hintPop = `<div class="hint-pop" role="dialog" aria-label="Hint">
        <div class="row between"><span class="row gap8 t13 b" style="color:#8A6400">${I.bulb(18)}HINT ${lvl} OF ${hints.length}</span><button class="t13 b muted" data-act="hintClose" style="height:32px">Close</button></div>
        ${full ? `<div class="row gap12"><p class="t16 b grow">${esc(sentence)}</p>${hearBtn(sentence)}</div>`
          : `${h.text ? `<p class="t16 b">${esc(h.text)}</p>` : ''}${h.chips && h.chips.length ? `<div class="phrases">${h.chips.map(p => `<span class="phrase">${esc(p)}</span>`).join('')}</div>` : ''}
            <button class="t13 b" style="align-self:flex-start;color:var(--orange-deep);height:32px;text-decoration:underline" data-act="hintMore">Still stuck? Show more</button>`}
      </div>`;
    }
    const micInner = T.phase === 'rec' ? '<span class="stop"></span>' : T.phase === 'trans' || T.phase === 'thinking' ? '<span class="typing"><i></i><i></i><i></i></span>' : I.mic();
    const typeBar = T.typing && T.phase === 'ready' ? `<form class="type-bar" data-form="type"><input class="field" id="type-in" data-model="draft" maxlength="400" autocomplete="off" placeholder="Type your answer" value="${esc(T.draft || '')}" aria-label="Your answer">
      <button type="submit" class="send" aria-label="Send" ${(T.draft || '').trim() ? '' : 'disabled'}>${I.send()}</button></form>` : '';
    return `<div class="screen ${door ? 'walk-in' : ''}">${X.room(door ? 'hi' : T.phase === 'done' ? 'cheer' : 'talk', name)}
      ${door ? `<div class="doors"><div class="dl">${A.doorPanel('l')}</div><div class="dr">${A.doorPanel('r')}</div></div>` : `<div class="talk-top">
        <button class="icon-btn" data-act="leaveTalk" aria-label="Leave mission">${I.close(22)}</button>
        <button class="icon-btn" data-act="toggleList" aria-label="Your list, ${done} of ${items.length} done">${I.list(22)}<span class="badge">${done}/${items.length}</span></button>
        <span class="level-chip">${L.name}</span>
        ${T.turns > 0 && T.phase === 'ready' ? '<button class="end-btn" data-act="endTalk">End</button>' : ''}</div>
      <div class="dialogue ${typeBar ? 'lift' : hintPop ? 'under-hint' : ''}">${box}</div>
      ${typeBar ? '' : hintPop}${typeBar}
      <p class="status t13 b" style="color:var(--card);text-shadow:0 1px 2px rgba(74,46,31,.5)">${status}${T.phase === 'rec' ? ' · <span id="rec-time">0:00</span>' : ''}</p>
      <div class="controls">
        <button class="ctl ${L.hints && T.phase !== 'done' ? '' : 'ghost'}" data-act="hint" ${T.phase === 'ready' ? '' : 'disabled'} aria-label="Hint"><span class="circle">${I.bulb()}${T.segHint ? `<span class="badge">${T.segHint}</span>` : ''}</span>Hint</button>
        <button class="mic ${T.phase === 'rec' ? 'rec' : ''} ${T.phase === 'trans' || T.phase === 'thinking' ? 'busy' : ''}" data-act="mic" ${MIC_OK && (T.phase === 'ready' || T.phase === 'rec') ? '' : 'disabled'} aria-label="${T.phase === 'rec' ? 'Finish speaking' : 'Start speaking'}">${micInner}</button>
        <button class="ctl ${T.phase === 'ready' ? '' : 'ghost'}" data-act="typeToggle" aria-label="Type instead"><span class="circle">${T.typing ? I.close(22) : I.keyboard()}</span>${T.typing ? 'Cancel' : 'Type'}</button>
      </div>`}
      ${T.showList ? `<div class="list-pop" data-act="toggleList">${memo({ talk: T, foot: '<p class="t13 muted b center" style="margin-top:12px">Tap anywhere to close</p>' })}</div>` : ''}
    </div>`;
  };

  const normLine = e => {
    if (!e) return null;
    if (typeof e === 'string') return { who: 'jo', text: e };
    const role = String(e.who || e.role || e.from || e.speaker || '').toLowerCase();
    if (role === 'coach' || role === 'system') return null;
    const text = e.text || e.content || e.line || '';
    if (!text) return null;
    return { who: ['me', 'user', 'learner', 'you', 'student'].includes(role) ? 'me' : 'jo', text, tip: e.lineTip || e.tip || null };
  };
  function speak(T, text) { T.speaking = true; say(text); later(() => { T.speaking = false; }, 2500); }

  async function beginTalk() {
    const m = S.brief.mission, lvl = LEVELS[S.level];
    const T = { level: S.level, path: S.path, mission: m, attemptId: null, phase: 'door', log: [], checklist: {}, hints: m.openingHints || null,
      hint: 0, segHint: 0, hintsUsed: 0, itemHints: {}, showList: false, typing: false, draft: '', start: Date.now(), turns: 0, speaking: false, doorDone: false, ready: false };
    S.reviewSheet = false; S.talk = T;
    go('talk');
    try {
      if (S.me.user && S.me.user.level !== lvl.server) {
        const r = await api('/api/me', { method: 'PATCH', body: { level: lvl.server } });
        if (r && r.user) S.me = r;
      }
      const r = await api('/api/attempts', { method: 'POST', body: { missionId: m.id } });
      if (S.talk !== T) return;
      T.attemptId = r.attemptId;
      if (r.mission) T.mission = Object.assign({}, m, r.mission);
      T.checklist = r.checklist || {};
      T.log = (r.log || []).map(normLine).filter(Boolean);
      T.ready = true; maybeOpen(T);
    } catch (e) {
      if (S.talk !== T) return;
      go('mission', { memoFolded: true, memoAnimated: true }); toast(e.message);
    }
  }
  function runDoor(T) { later(() => { T.doorDone = true; maybeOpen(T); }, 2400); }
  function maybeOpen(T) {
    if (S.talk !== T || T.phase !== 'door' || !T.doorDone || !T.ready || S.screen !== 'talk') return;
    if (!T.log.some(l => l.who === 'jo')) T.log.push({ who: 'jo', text: T.mission.opening || 'Hi there! How can I help you?' });
    T.phase = 'ready'; T.start = Date.now();
    const greet = [...T.log].reverse().find(l => l.who === 'jo');
    render(); speak(T, greet.text);
  }

  /* ---------------- microphone ---------------- */
  const MIC_OK = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let rec = null;
  async function startRec(T) {
    hush();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { toast('Awen needs your microphone. Allow it in your browser, or tap Type.'); return; }
    if (S.talk !== T || T.phase !== 'ready') { stream.getTracks().forEach(t => t.stop()); return; }
    const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } });
    let mr;
    try { mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined); }
    catch (e) { stream.getTracks().forEach(t => t.stop()); toast('Recording isn’t supported here. Tap Type instead.'); return; }
    const r = { mr, stream, chunks: [], start: Date.now(), cancel: false };
    rec = r;
    mr.ondataavailable = ev => { if (ev.data && ev.data.size) r.chunks.push(ev.data); };
    mr.onstop = () => onRecStop(T, r);
    mr.start(250);
    T.phase = 'rec'; render();
    r.tick = setInterval(() => {
      const el = document.getElementById('rec-time'); if (el) el.textContent = fmtTime(Date.now() - r.start);
      if (Date.now() - r.start >= 30000) stopRec();
    }, 250);
  }
  function stopRec(cancel) {
    const r = rec; if (!r) return;
    rec = null; clearInterval(r.tick); r.cancel = !!cancel; r.end = Date.now();
    try { if (r.mr.state !== 'inactive') r.mr.stop(); } catch (e) {}
    r.stream.getTracks().forEach(t => t.stop());
  }
  async function onRecStop(T, r) {
    if (r.cancel || S.talk !== T) return;
    const blob = new Blob(r.chunks, { type: r.mr.mimeType || (r.chunks[0] && r.chunks[0].type) || 'audio/webm' });
    if ((r.end || Date.now()) - r.start < 500 || blob.size < 1500) { T.phase = 'ready'; render(); toast('That was too short. Try again and speak a little longer.'); return; }
    T.phase = 'trans'; render();
    let text = '';
    try { const out = await api('/api/transcribe?missionId=' + encodeURIComponent(T.mission.id), { method: 'POST', body: blob }); text = String((out && out.text) || '').trim(); }
    catch (e) { if (S.talk !== T) return; T.phase = 'ready'; render(); toast(e.message); return; }
    if (S.talk !== T) return;
    if (!/[a-z]/i.test(text)) {
      T.phase = 'ready'; render();
      toast(S.me && S.me.ai && S.me.ai.mock ? 'Mock mode has no speech-to-text. Tap Type to answer.' : 'Sorry, I didn’t catch that. Try again.');
      return;
    }
    sendTurn(T, text);
  }

  /* ---------------- a conversation turn ---------------- */
  async function sendTurn(T, text) {
    T.typing = false; T.draft = ''; T.hint = 0; T.phase = 'thinking';
    const mine = { who: 'me', text };
    T.log.push(mine); render();
    let r;
    try { r = await api('/api/attempts/' + T.attemptId + '/turn', { method: 'POST', body: { text, hintsUsed: T.hintsUsed } }); }
    catch (e) {
      if (S.talk !== T) return;
      T.log.pop(); T.phase = 'ready'; render();
      toast(e.status === 429 ? 'That’s the turn limit for this mission. Tap End to see your feedback.' : e.message);
      return;
    }
    if (S.talk !== T) return;
    if (r.heard) mine.text = r.heard;
    if (r.lineTip && r.lineTip.better) mine.tip = r.lineTip;
    const before = T.checklist, after = r.checklist || before;
    const newly = Object.keys(after).filter(id => after[id] && !before[id]);
    newly.forEach(id => { T.itemHints[id] = T.segHint; });
    if (newly.length) T.segHint = 0;
    T.checklist = after;
    if (r.hints) T.hints = r.hints;
    T.turns = typeof r.turns === 'number' ? r.turns : T.turns + 1;
    if (r.reply) T.log.push({ who: 'jo', text: r.reply });
    T.phase = r.complete ? 'done' : 'ready';
    /* Beginners get the first hint automatically when they seem stuck. */
    const stuck = !r.complete && ((r.understood === false && T.turns >= 2) || T.turns >= 4);
    if (stuck && LEVELS[T.level].hints && hintsFor(T).length && !newly.length) {
      if (!T.segHint) { T.segHint = 1; T.hintsUsed++; }
      T.hint = T.segHint;
    }
    render();
    if (r.reply) speak(T, r.reply);
    if (r.complete) { T.end = Date.now(); later(() => startReview(), 3200); }
  }

  /* 6 · wrap-up: transcript (feedback loads meanwhile) → results → feedback */
  function startReview() {
    const T = S.talk; if (!T || !T.attemptId) return;
    if (rec) stopRec(true);
    T.end = T.end || Date.now();
    S.result = null;
    S.review = { lines: T.log.slice(), loading: true, error: '' };
    go('review');
    finishAttempt(T);
  }
  async function finishAttempt(T) {
    S.review.loading = true; S.review.error = '';
    if (S.screen === 'review') render();
    try {
      const r = await api('/api/attempts/' + T.attemptId + '/finish', { method: 'POST', body: { hintsUsed: T.hintsUsed } });
      if (S.talk !== T) return;
      if (r.state) S.me = r.state;
      S.result = { r, T }; S.fbMore = {}; S.saved = {};
      S.review.loading = false;
    } catch (e) {
      if (S.talk !== T) return;
      if (e.status === 400) { go('mission', { memoFolded: true, memoAnimated: true }); toast('Say something first, then you can end the mission.'); return; }
      S.review.loading = false; S.review.error = e.message;
    }
    if (S.screen === 'review') render();
  }
  V.review = () => {
    const R = S.review, name = charName(S.talk.mission);
    const btn = R.error ? `<button class="btn btn-primary" data-act="retryFinish">Try again</button>`
      : `<button class="btn btn-primary" data-act="toResults" ${R.loading ? 'disabled' : ''}>${R.loading ? 'Getting your feedback…' : 'See my results'}</button>`;
    return `<div class="screen">
      <div class="col gap8 pad" style="padding-bottom:16px"><h1 class="t36">Your conversation</h1><p class="t16 ink2">Here’s what we heard. Your feedback is on its way.</p></div>
      <div class="col gap12 grow scroll" style="padding:4px var(--margin) 16px">${R.lines.map(l => `<div class="tr-row">
        <span class="tr-av ${l.who === 'me' ? 'me' : 'jo'}" aria-hidden="true">${l.who === 'me' ? 'You' : esc(name.charAt(0))}</span>
        <div class="tr-text">${esc(l.text)}</div></div>`).join('')}</div>
      ${R.error ? `<p class="t16 err center" style="padding:0 var(--margin)">${esc(R.error)}</p>` : ''}
      <div class="foot">${btn}</div>
    </div>`;
  };

  /* Pills on the results screen: how much help each item needed (tracked on the client). */
  const pillFor = (done, h) => !done ? ['grey', 'Not done'] : !h ? ['green', 'On your own'] : h >= 3 ? ['grey', 'Full sentence'] : ['yellow', h === 1 ? '1 hint' : h + ' hints'];
  const confetti = n => {
    const cols = ['#E8702A', '#F5C842', '#8A9E78', '#F09CA8', '#D9774F', '#C9561A'];
    const rnd = (a, b) => a + Math.random() * (b - a);
    let s = '';
    for (let i = 0; i < n; i++) {
      const shape = i % 3, w = shape === 1 ? rnd(4, 6) : rnd(7, 11), h = shape === 1 ? rnd(12, 18) : shape === 2 ? w : rnd(9, 14);
      const v = {
        '--x': ((i + rnd(0, 1)) / n * 104 - 2).toFixed(1) + '%', '--delay': rnd(0, 3).toFixed(2) + 's',
        '--d': rnd(4, 6.5).toFixed(2) + 's', '--s': rnd(0.9, 1.8).toFixed(2) + 's', '--sw': rnd(10, 34).toFixed(0) + 'px',
        '--f': rnd(0.7, 1.6).toFixed(2) + 's', '--ax': rnd(0.2, 1).toFixed(2), '--ay': rnd(0.2, 1).toFixed(2),
        '--w': w.toFixed(1) + 'px', '--h': h.toFixed(1) + 'px', '--c': cols[(i * 7 + Math.floor(rnd(0, 3))) % cols.length], '--r': shape === 2 ? '50%' : '2px'
      };
      s += `<i class="cf" style="${Object.entries(v).map(([k, x]) => k + ':' + x).join(';')}"><i class="cf-sway"><i class="cf-p"></i></i></i>`;
    }
    return `<div class="confetti-rain" aria-hidden="true">${s}</div>`;
  };
  V.results = () => {
    const { r, T } = S.result, m = T.mission, rep = r.report || {}, ok = !!r.complete, cl = r.checklist || T.checklist;
    const goal = r.goal && r.goal.title ? r.goal : null;
    return `<div class="screen">${ok ? confetti(70) : ''}
      <div class="col grow scroll">
        <div class="result-art">${A.cheer(PA(T.path).outfit, charName(m))}</div>
        <div class="col gap4 center" style="padding:0 var(--margin)"><h1 class="t36 accent">${ok ? 'You did great!' : 'Good effort!'}</h1>
          <p class="t16 ink2">${esc(rep.summary || (ok ? 'You finished the mission.' : 'You can finish the rest next time.'))}</p></div>
        <div class="col gap12" style="padding:24px var(--margin) 0">
          ${(m.items || []).map((it, i) => { const p = pillFor(cl[it.id], T.itemHints[it.id] || 0); return `<div class="res-row ${p[0]}"><span class="ico">${iconFor(it, i)}</span><span class="t16 b">${esc(it.label)}</span><span class="pill ${p[0]}">${p[1] === 'On your own' ? I.check(14) : ''}${p[1]}</span></div>`; }).join('')}
          <div class="time t16 sb ink2" style="margin-top:8px">${I.clock()}Time ${fmtTime(T.end - T.start)} · ${LEVELS[T.level].name}</div>
          ${r.unlocked && r.unlocked.title ? `<span class="chip sage unlock">${I.check(14)}Unlocked: ${esc(r.unlocked.title)}</span>` : ''}
          ${goal ? `<div class="goal-card"><span class="t13 b kicker">YOUR GOAL${goal.target ? ` · ${esc(goal.uses || 0)} OF ${esc(goal.target)}` : ''}</span><p class="t16 b">${esc(goal.title)}</p></div>` : ''}
        </div>
      </div>
      <div class="foot"><button class="btn btn-primary" data-act="toFeedback">See my feedback</button></div>
    </div>`;
  };

  /* Feedback body, shared by the post-mission screen and history detail */
  const fbList = (list, key, title, sub, emptyText, missionId) => {
    const open = S.fbMore[key], shown = open ? list : list.slice(0, 3);
    return `<section class="col gap12"><div class="col gap4"><h2 class="t24">${title}</h2><p class="t13 muted b">${sub}</p></div>
      ${list.length ? shown.map(f => { const saved = S.saved[f.better]; return `<div class="fb-card">
        <div class="fb-head">${f.kind ? `<span class="chip ${FIX_KINDS.includes(f.kind) ? '' : 'sage'}">${esc(f.kind)}</span>` : '<span></span>'}
          <button class="save-btn" data-act="saveNote" data-title="${esc(f.better)}" data-sub="${esc(f.why)}" data-mid="${esc(missionId || '')}" ${saved ? 'disabled' : ''}>${saved ? I.check(14) + 'Saved' : I.bookmark() + 'Save'}</button></div>
        <p class="t16 fb-said">${esc(f.said)}</p>
        <p class="t16 fb-better"><span class="arrow">${I.arrow()}</span><span class="grow">${esc(f.better)}</span>${hearBtn(f.better, true)}</p>
        ${f.why ? `<p class="t13 ink2">${esc(f.why)}</p>` : ''}</div>`; }).join('') : `<p class="empty-ok t16">${emptyText}</p>`}
      ${list.length > 3 ? `<button class="more-btn" data-act="more" data-k="${key}">${open ? 'Show less' : 'Show ' + (list.length - 3) + ' more'}</button>` : ''}</section>`;
  };
  const SKILL_PILL = { 'Strong': 'green', 'Getting there': 'yellow', 'Practice next': 'grey' };
  const fbBody = (rep, missionId) => {
    if (!rep) return '<p class="empty t16 b">No feedback for this one.</p>';
    const lines = (rep.lines || []).filter(l => l && !l.ok && l.better);
    const fix = lines.filter(l => FIX_KINDS.includes(l.kind)), better = lines.filter(l => !FIX_KINDS.includes(l.kind));
    const next = rep.nextGoal && rep.nextGoal.title ? rep.nextGoal
      : rep.feedback && rep.feedback.suggestion ? { title: rep.feedback.type || 'Next step', tryIt: rep.feedback.suggestion, why: rep.feedback.why } : null;
    const exprs = rep.expressions || [], skills = rep.skills || [];
    return (next ? `<section class="goal-card"><span class="t13 b kicker">TRY NEXT TIME</span><p class="t16 b">${esc(next.title)}</p>
        ${next.tryIt ? `<div class="row gap12"><p class="t16 grow">${esc(next.tryIt)}</p>${hearBtn(next.tryIt, true)}</div>` : ''}${next.why ? `<p class="t13 ink2">${esc(next.why)}</p>` : ''}</section>` : '') +
      fbList(fix, 'fix', 'Fix these', 'Grammar and word mistakes', 'No mistakes this time!', missionId) +
      fbList(better, 'better', 'Say it more naturally', 'Save the ones you like to your notebook', 'You already sounded natural.', missionId) +
      (exprs.length ? `<section class="col gap12"><h2 class="t24">New expressions</h2>${exprs.map(x => `<div class="expr"><span class="col gap4 grow"><span class="t16 b">${esc(x.phrase)}</span>${x.example ? `<span class="t13 ink2">${esc(x.example)}</span>` : ''}</span>${hearBtn(x.example || x.phrase)}</div>`).join('')}</section>` : '') +
      (skills.length ? `<section class="col gap12"><h2 class="t24">Your skills</h2>${skills.map(k => `<div class="skill-row"><span class="t16 b">${esc(k.name)}</span><span class="pill ${SKILL_PILL[k.status] || 'grey'}">${esc(k.status)}</span></div>`).join('')}</section>` : '');
  };
  V.feedback = () => {
    const { r, T } = S.result, next = r.complete && r.unlocked;
    return `<div class="screen">
      <div class="pad" style="padding-bottom:8px"><h1 class="t36">Feedback</h1></div>
      <div class="col gap32 grow scroll" style="padding:16px var(--margin) 24px">${fbBody(r.report, T.mission.id)}</div>
      <div class="col gap8 foot"><button class="btn btn-primary" data-act="continuePath">${next ? 'Next mission' : 'Back to mission'}</button>
        <button class="btn-text" data-act="nav" data-to="home">Home</button></div></div>`;
  };

  /* Shared · Home */
  V.home = () => {
    const me = S.me || {}, u = me.user || {}, st = me.stats || {}, g = me.activeGoal;
    const card = p => {
      const ms = p.missions || [], done = ms.filter(x => x.status === 'done').length, nx = ms.find(x => x.status === 'today');
      return `<button class="home-card" data-act="openPath" data-v="${esc(p.id)}"><span class="txt"><span class="t24">${esc(p.label)}</span>
        <span class="t13 muted b">${nx ? `Mission ${esc(nx.n)} · ${esc(nx.title)}` : 'All done · play again'}</span>
        <span class="chip ${done ? 'sage' : ''}" style="align-self:flex-start">${done ? I.check(14) : ''}${done} of ${ms.length} done</span></span><span class="pic">${PA(p.id).thumb()}</span></button>`;
    };
    const other = p => `<button class="home-card" data-act="openPath" data-v="${esc(p.id)}" style="opacity:.8"><span class="txt"><span class="t24">${esc(p.label)}</span>
      <span class="chip grey" style="align-self:flex-start">+ Add this path</span></span><span class="pic">${PA(p.id).thumb()}</span></button>`;
    return `<div class="screen">
      <div class="col gap24 grow scroll pad">
        <div class="row between" style="align-items:flex-start"><div class="col gap4"><p class="t16 muted b">Hi, ${esc(u.name || 'traveler')}</p><h1 class="t36">Where to next?</h1></div>
          <button class="btn-text" data-act="restartAsk" style="height:36px;font-size:var(--fs-13);white-space:nowrap">Not ${esc(String(u.name || 'you').split(' ')[0])}?</button></div>
        <div class="stat-row"><span class="chip">${esc(st.streak || 0)}-day streak</span><span class="chip sage">${Math.round(st.todayMinutes || 0)} of ${esc(st.dailyMinutes || u.dailyMinutes || 5)} min today</span><span class="chip grey">${esc(st.missionsDone || 0)} missions done</span></div>
        ${g && g.title ? `<div class="goal-card"><span class="t13 b kicker">YOUR GOAL${g.target ? ` · ${esc(g.uses || 0)} OF ${esc(g.target)}` : ''}</span><p class="t16 b">${esc(g.title)}</p>${g.tryIt ? `<div class="row gap12"><p class="t13 ink2 grow">${esc(g.tryIt)}</p>${hearBtn(g.tryIt, true)}</div>` : ''}</div>` : ''}
        <div class="col gap16">${(me.paths || []).map(card).join('')}${(me.otherPaths || []).map(other).join('')}</div>
      </div>${nav('home')}
      ${S.restartSheet ? `<div class="sheet-scrim" data-act="restartCancel"><div class="sheet" role="dialog" aria-label="Start over" data-stop="1">
        <span class="grab"></span>
        <div class="col gap8"><h2 class="t24">Start as a new traveler?</h2>
          <p class="t16 ink2">You’ll pick a name and where to start again. ${esc(u.name || 'This traveler')}’s progress stays saved, but you won’t be able to get back to it from this browser.</p></div>
        <button class="btn btn-primary" data-act="restart">Start over</button>
        <button class="btn-text" data-act="restartCancel">Keep playing as ${esc(String(u.name || 'me').split(' ')[0])}</button></div></div>` : ''}</div>`;
  };

  /* Shared · Notebook */
  V.notebook = () => {
    const nb = (S.me && S.me.notebook) || [];
    const group = (kind, title, sub) => { const list = nb.filter(n => n.kind === kind); return list.length ? `<section class="col gap12"><div class="col gap4"><h2 class="t24">${title}</h2><p class="t13 muted b">${sub}</p></div>
      ${list.map(n => `<div class="expr"><span class="col gap4 grow"><span class="t16 b">${esc(n.title)}</span>${n.sub ? `<span class="t13 ink2">${esc(n.sub)}</span>` : ''}
        <span class="t13 muted b">${[n.missionTitle, n.status && n.status !== 'new' ? n.status : '', n.seen > 1 ? 'seen ' + n.seen + '×' : ''].filter(Boolean).map(esc).join(' · ')}</span></span>
        ${hearBtn(n.say || n.title)}<button class="del" data-act="delNote" data-id="${esc(n.id)}" aria-label="Remove from notebook">${I.trash()}</button></div>`).join('')}</section>` : ''; };
    return `<div class="screen"><div class="col gap32 grow scroll pad"><h1 class="t36">Notebook</h1>
      ${nb.length ? group('expression', 'Expressions', 'Phrases you’ve picked up') + group('practice', 'Practice', 'Things to work on next')
        : `<div class="empty col gap12" style="align-items:center"><span style="color:var(--line)">${I.book(48)}</span><p class="t16 b">Finish a mission and your phrases will show up here.</p></div>`}
    </div>${nav('notebook')}</div>`;
  };

  /* Shared · Feedback history */
  V.history = () => {
    const hs = (S.me && S.me.history) || [];
    return `<div class="screen">
      <div class="col gap24 grow scroll pad"><h1 class="t36">Feedback</h1>
        ${hs.length ? `<div class="col gap12">${hs.map((h, i) => `<button class="hist" data-act="openHist" data-i="${i}">
          <span class="thumb">${PA(pathIdFromLabel(h.pathLabel)).thumb()}</span>
          <span class="col gap4 grow"><span class="t16 b">${esc(h.title)}</span><span class="t13 muted b">${esc([dayStr(h.day), h.pathLabel].filter(Boolean).join(' · '))}</span>
            <span class="t13 ink2 sb">${h.complete ? 'Completed' : 'Not finished'} · ${esc(h.turns || 0)} turns · ${esc(h.hintsUsed || 0)} hints</span></span><span class="muted">${I.chevRight(20)}</span></button>`).join('')}</div>`
          : `<div class="empty col gap12" style="align-items:center"><span style="color:var(--line)">${I.notes(48)}</span><p class="t16 b">Finish a mission to see your feedback here.</p></div>`}
      </div>${nav('history')}</div>`;
  };
  V.histDetail = () => {
    const D = S.detail, h = D.h, d = D.data;
    let body;
    if (D.err) body = `<p class="t16 err">${esc(D.err)}</p>`;
    else if (!d) body = '<div class="row" style="justify-content:center;padding:40px"><span class="spin" aria-label="Loading"></span></div>';
    else if (S.histTab === 'feedback') body = fbBody(d.report, d.missionId);
    else body = (d.log || []).map(normLine).filter(Boolean).map(l => `<div class="tr-row"><span class="tr-av ${l.who === 'me' ? 'me' : 'jo'}" aria-hidden="true">${l.who === 'me' ? 'You' : '•'}</span><div class="tr-text">${esc(l.text)}</div></div>`).join('');
    return `<div class="screen">
      <div class="row gap12 pad" style="padding-bottom:12px"><button class="icon-btn" data-act="nav" data-to="history" aria-label="Back">${I.back()}</button>
        <div class="col"><h1 class="t24">${esc(h.title)}</h1><p class="t13 muted b">${esc([dayStr(h.day), h.pathLabel].filter(Boolean).join(' · '))}</p></div></div>
      <div style="padding:0 var(--margin) 12px"><div class="seg" role="tablist">
        <button role="tab" aria-selected="${S.histTab === 'feedback'}" class="${S.histTab === 'feedback' ? 'on' : ''}" data-act="histTab" data-v="feedback">Feedback</button>
        <button role="tab" aria-selected="${S.histTab === 'transcript'}" class="${S.histTab === 'transcript' ? 'on' : ''}" data-act="histTab" data-v="transcript">Transcript</button></div></div>
      <div class="col ${S.histTab === 'feedback' ? 'gap32' : 'gap12'} grow scroll" style="padding:12px var(--margin) 24px">${body}</div>${nav('history')}</div>`;
  };

  /* ---------------- render ---------------- */
  function render() {
    const v = V[S.screen];
    $stage.innerHTML = (v ? v() : '') + (S.toast ? `<div class="toast" role="alert">${esc(S.toast)}</div>` : '');
    if (S.screen === 'talk' && S.talk && S.talk.typing) { const el = document.getElementById('type-in'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }
  }

  /* ---------------- actions ---------------- */
  const ACT = {
    pickPath(el) { S.pick = el.dataset.v; render(); },
    introNext(el, e) { if (e.target.closest('.skip')) return; clearTimers(); if (S.intro < PA(S.path).scenes().length - 1) { S.intro++; render(); runIntro(); } else toMission(); },
    introSkip() { toMission(); },
    fold() { S.memoFolded = true; S.memoAnimated = false; render(); },
    unfold() { S.memoFolded = false; S.memoAnimated = true; render(); },
    pickLevel(el) { const i = +el.dataset.i; S.level = S.level === i ? null : i; render(); },
    start() { if ((S.brief.reuse || []).length) { S.reviewSheet = true; render(); } else beginTalk(); },
    closeSheet(el, e) { if (e.target.closest('[data-stop]')) return; S.reviewSheet = false; render(); },
    beginTalk() { beginTalk(); },
    leaveTalk() { go('mission', { memoFolded: true, memoAnimated: true }); },
    endTalk() { startReview(); },
    toggleList() { S.talk.showList = !S.talk.showList; render(); },
    hint() {
      const T = S.talk, hs = hintsFor(T);
      if (!hs.length) { toast('No hint for this one. Look at your list.'); return; }
      if (!T.hint && T.segHint) T.hint = T.segHint;
      else { T.hint = Math.min(hs.length, (T.hint || 0) + 1); if (T.hint > T.segHint) { T.hintsUsed += T.hint - T.segHint; T.segHint = T.hint; } }
      T.typing = false; render();
    },
    hintMore() { ACT.hint(); },
    hintClose() { S.talk.hint = 0; render(); },
    mic() { const T = S.talk; if (T.phase === 'ready') { T.typing = false; T.hint = 0; startRec(T); } else if (T.phase === 'rec') stopRec(); },
    typeToggle() { const T = S.talk; if (T.phase !== 'ready') return; T.typing = !T.typing; T.hint = 0; render(); },
    replay() { const j = [...S.talk.log].reverse().find(l => l.who === 'jo'); if (j) say(j.text); },
    say(el) { say(el.dataset.text); },
    retryFinish() { finishAttempt(S.talk); },
    toResults() { if (S.result) go('results'); },
    toFeedback() { go('feedback'); },
    more(el) { const k = el.dataset.k; S.fbMore[k] = !S.fbMore[k]; render(); },
    async saveNote(el) {
      const key = el.dataset.title; if (S.saved[key]) return;
      S.saved[key] = true; render();
      try { const r = await api('/api/notebook', { method: 'POST', body: { title: key, sub: el.dataset.sub || '', missionId: el.dataset.mid || undefined } }); if (r.state) S.me = r.state; toast('Saved to your notebook.'); }
      catch (e) { delete S.saved[key]; toast(e.message); }
    },
    async delNote(el) {
      try { const r = await api('/api/notebook/' + encodeURIComponent(el.dataset.id) + '?today=' + today(), { method: 'DELETE' }); if (r.state) S.me = r.state; render(); }
      catch (e) { toast(e.message); }
    },
    continuePath() { openPath(S.path, { skipIntro: true }); },
    nav(el) { go(el.dataset.to); },
    openPath(el) { openPath(el.dataset.v); },
    openHist(el) {
      const h = S.me.history[+el.dataset.i];
      const D = { h, data: null, err: '' };
      S.detail = D; S.histTab = 'feedback'; S.fbMore = {}; S.saved = {};
      go('histDetail');
      api('/api/attempts/' + encodeURIComponent(h.id)).then(d => { D.data = d; }).catch(e => { D.err = e.message; }).finally(() => { if (S.detail === D && S.screen === 'histDetail') render(); });
    },
    histTab(el) { S.histTab = el.dataset.v; render(); },
    continueAs() { go('home'); },
    newTraveler() { S.newTraveler = true; S.name = ''; S.pick = null; S.formErr = ''; render(); },
    backToReturning() { S.newTraveler = false; S.formErr = ''; render(); },
    restartAsk() { S.restartSheet = true; render(); },
    restartCancel(el, e) { if (e.target.closest('[data-stop]') && el.dataset.act === 'restartCancel' && el.classList.contains('sheet-scrim')) return; S.restartSheet = false; render(); },
    async restart() {
      try { await api('/api/logout', { method: 'POST' }); } catch (e) { toast(e.message); return; }
      S = fresh(); go('signup');
    }
  };

  $stage.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = ACT[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  $stage.addEventListener('input', e => {
    const el = e.target, k = el.dataset.model;
    if (k === 'name') {
      S.name = el.value;
      const b = $stage.querySelector('button[type=submit]'); if (b) b.disabled = !authOk() || S.busy;
    }
    if (k === 'draft' && S.talk) { S.talk.draft = el.value; const b = $stage.querySelector('.type-bar .send'); if (b) b.disabled = !el.value.trim(); }
  });
  $stage.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.dataset.form;
    if (f === 'auth') submitAuth();
    if (f === 'type') { const T = S.talk, t = (T && T.draft || '').trim(); if (T && T.phase === 'ready' && t) sendTurn(T, t.slice(0, 400)); }
  });

  /* ---------------- on-screen keyboard ----------------
     iOS overlays the keyboard instead of resizing the page, so measure it with visualViewport
     and lift the answer box above it. On Android the page resizes and this stays 0. */
  const vv = window.visualViewport;
  const syncKb = () => {
    const kb = vv ? Math.max(0, document.documentElement.clientHeight - vv.height - vv.offsetTop) : 0;
    document.documentElement.style.setProperty('--kb', Math.round(kb) + 'px');
    if (vv && vv.offsetTop) window.scrollTo(0, 0);
  };
  if (vv) { vv.addEventListener('resize', syncKb); vv.addEventListener('scroll', syncKb); }
  document.addEventListener('focusin', e => { if (e.target.id === 'type-in') { document.body.classList.add('kb'); syncKb(); } });
  document.addEventListener('focusout', e => { if (e.target.id === 'type-in') setTimeout(() => { if (!document.activeElement || document.activeElement.id !== 'type-in') document.body.classList.remove('kb'); }, 50); });

  go('splash');
})();
