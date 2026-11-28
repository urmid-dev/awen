/* Awen v2 prototype: front end only, scripted mock data, no backend calls.
   Flow: 1 splash → 2 sign-up → 3 intro → 4 mission → 5 talk → 6 review / results / feedback; Home and Feedback via the bottom nav. */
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
    mic: s => ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', s || 36, 2.4),
    list: s => ic('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>', s),
    bulb: s => ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>', s),
    close: s => ic('<path d="M6 6l12 12M18 6 6 18"/>', s),
    back: s => ic('<path d="M15 18l-6-6 6-6"/>', s),
    speaker: s => ic('<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>', s || 20),
    chevDown: s => ic('<path d="M6 9l6 6 6-6"/>', s),
    chevRight: s => ic('<path d="M9 6l6 6-6 6"/>', s),
    pencil: s => ic('<path d="M4 20h4L19 9l-4-4L4 16z"/>', s || 16),
    clock: s => ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', s || 20),
    check: s => ic('<path d="M20 6 9 17l-5-5"/>', s || 16, 3),
    arrow: s => ic('<path d="M5 12h14M13 6l6 6-6 6"/>', s || 18),
    fold: s => ic('<path d="M7 15l5-5 5 5"/>', s || 20)
  };

  /* ---------------- content ---------------- */
  /* Each scenario has the same shape: intro scenes + captions, a list of three items, Jordan's script,
     hints and the feedback each mock line earns. S.scenario picks one. */
  const SC = {
    food: {
      title: 'Fast-food order', place: 'Awen Burger', meta: 'Awen Station · 3 levels', listTitle: 'Order list', listSub: '3 items to get',
      doneLine: 'Jordan got your whole order.', outfit: 'food',
      scenes: () => [A.city(), A.station(), A.shopFront()], front: () => A.shopFront(), room: pose => A.interior(pose), thumb: () => A.burgerThumb(),
      captions: ['You’ve just arrived in Awen, a city famous for its food.', 'You step off the train, starving. There’s a fast-food restaurant in the station. Go order:'],
      items: [
        { id: 'burger', label: 'A beef cheeseburger', short: 'Cheeseburger' },
        { id: 'cola', label: 'A cola', short: 'Cola' },
        { id: 'fries', label: 'Medium fries', short: 'Medium fries' }
      ],
      script: {
        greet: 'Hi there, welcome to Awen Burger! What can I get for you?',
        burger: { said: 'Hi, I want a beef cheeseburger, please.', phrases: ['Can I get…', 'a beef cheeseburger', 'please'], full: 'Can I get a beef cheeseburger, please?', reply: 'Sure thing! Anything to drink?' },
        cola: { said: 'And one cola.', phrases: ['I’d like…', 'a cola', 'to drink'], full: 'I’d like a cola to drink, please.', reply: 'Got it. Any sides with that?' },
        fries: { said: 'Can I get one medium fries?', phrases: ['Could I also get…', 'medium fries'], full: 'Could I also get medium fries, please?', reply: 'Perfect! One cheeseburger, a cola and medium fries. That’s $9.50. Enjoy your meal!' }
      },
      feedback: {
        burger: { kind: 'better', said: 'I want a beef cheeseburger, please.', better: 'Could I get a beef cheeseburger, please?', why: '“Could I get…” sounds friendlier than “I want…” when you order.' },
        cola: { kind: 'better', said: 'And one cola.', better: 'And a cola to drink, please.', why: '“To drink” makes it clear this is your drink order.' },
        fries: { kind: 'fix', said: 'Can I get one medium fries?', better: 'Can I get medium fries?', why: '“Fries” is plural, so drop “one”. Or say “one medium order of fries”.' }
      }
    },
    hotel: {
      title: 'Hotel check-in', place: 'Awen Hotel', meta: 'Awen Hotel · 3 levels', listTitle: 'To-do list', listSub: '3 things to do',
      doneLine: 'You’re all checked in. Sleep well!', outfit: 'hotel',
      scenes: () => [A.hotelStreet(), A.hotelFront()], front: () => A.hotelFront(), room: pose => A.lobby(pose), thumb: () => A.hotelThumb(),
      captions: ['The sun is setting over Awen. After a long day of exploring, it’s time to find your bed.', 'Your hotel is just down the street. Walk up to the front desk and sort out your stay:'],
      items: [
        { id: 'checkin', label: 'Check in and show your ID', short: 'Check in' },
        { id: 'quiet', label: 'Ask for a quiet room', short: 'Quiet room' },
        { id: 'breakfast', label: 'Ask when breakfast is', short: 'Breakfast time' }
      ],
      script: {
        greet: 'Good evening, welcome to the Awen Hotel! How can I help you?',
        checkin: { said: 'Hi, I have a booking. I want check in. Here is my passport.', phrases: ['I’d like to…', 'check in', 'Here’s my passport'], full: 'Hi, I’d like to check in, please. Here’s my passport.', reply: 'Thank you! Here’s your passport back, and here’s your key card. You’re in room 512.' },
        quiet: { said: 'Can I have a room is quiet?', phrases: ['Could I have…', 'a quiet room', 'away from the street'], full: 'Could I have a quiet room, please?', reply: 'Of course. Room 512 faces the garden, so it’s nice and quiet. Anything else?' },
        breakfast: { said: 'When is breakfast tomorrow?', phrases: ['What time is…', 'breakfast', 'tomorrow morning'], full: 'What time is breakfast served tomorrow morning?', reply: 'Breakfast is from 7 to 10 a.m. on the first floor. Enjoy your stay!' }
      },
      feedback: {
        checkin: { kind: 'fix', said: 'Hi, I have a booking. I want check in. Here is my passport.', better: 'Hi, I have a booking. I’d like to check in. Here’s my passport.', why: 'After “want”, add “to” before the verb. “I’d like to” sounds more polite at a front desk.' },
        quiet: { kind: 'fix', said: 'Can I have a room is quiet?', better: 'Can I have a quiet room?', why: 'Put the adjective before the noun: “a quiet room”. Or say “a room that is quiet”.' },
        breakfast: { kind: 'better', said: 'When is breakfast tomorrow?', better: 'What time is breakfast served tomorrow?', why: '“What time is … served?” is the usual way to ask hotel staff about meal times.' }
      }
    }
  };
  const sc = key => SC[key || S.scenario || 'food'];
  const ICONS = Object.assign({}, A.FOOD, A.HOTEL_ICONS);
  const LEVELS = [
    { name: 'Beginner', pips: 1, desc: 'Hints and a live transcript help you the whole way.', hints: true, transcript: true },
    { name: 'Intermediate', pips: 2, desc: 'You can read the transcript, but there are no hints.', hints: false, transcript: true },
    { name: 'Advanced', pips: 3, desc: 'Just you and Jordan. Listen and answer, no help.', hints: false, transcript: false }
  ];
  const EXTRA_FIXES = [
    { kind: 'fix', said: 'How much it is?', better: 'How much is it?', why: 'In a question, “is” comes before “it”.' },
    { kind: 'fix', said: 'I want eat here.', better: 'I want to eat here.', why: 'After “want”, use “to” before the verb.' },
    { kind: 'fix', said: 'Can I have a ketchups?', better: 'Can I have some ketchup?', why: '“Ketchup” is uncountable: use “some”, not “a”.' }
  ];

  /* ---------------- state ---------------- */
  const fresh = () => ({
    screen: 'splash', name: '', scenario: null,
    intro: 0, memoFolded: false, memoAnimated: false, level: null, reviewSheet: false,
    talk: null, review: null, result: null, fb: null, fbMore: { fix: false, better: false },
    history: [], lastBetter: {}, detail: null, histTab: 'feedback', longFb: false, toast: ''
  });
  let S = fresh();
  let timers = [];
  /* window.__freeze = true stops timed transitions (used when capturing screens into Figma). */
  const later = (fn, ms) => { if (window.__freeze) return 0; const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function newTalk(level) {
    const items = {}; sc().items.forEach(i => { items[i.id] = { done: false, hint: 0 }; });
    return { level, scenario: S.scenario || 'food', phase: 'door', log: [], items, hint: 0, showList: false, start: Date.now(), recStart: 0 };
  }
  const nextItem = T => sc(T.scenario).items.find(i => !T.items[i.id].done);
  const doneCount = T => sc(T.scenario).items.filter(i => T.items[i.id].done).length;

  /* ---------------- speech out (Jordan's voice) ---------------- */
  let voice = null;
  const pickVoice = () => { try { const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); voice = vs.find(v => /Samantha|Google US|Jenny|Aria|Natural/i.test(v.name)) || vs[0] || null; } catch (e) {} };
  try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
  const say = text => { try { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = .95; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
  const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };

  /* ---------------- navigation ---------------- */
  function go(screen, patch) {
    clearTimers(); hush();
    S.screen = screen; S.toast = '';
    if (patch) Object.assign(S, patch);
    render();
    enter(screen);
  }
  function enter(screen) {
    if (screen === 'splash') runSplash();
    if (screen === 'intro') runIntro();
    if (screen === 'talk' && S.talk && S.talk.phase === 'door') runDoor();
    if (screen === 'results') later(() => {}, 0);
  }

  /* ---------------- shared bits ---------------- */
  const nav = on => `<nav class="nav" aria-label="Main">
    <button class="${on === 'home' ? 'on' : ''}" data-act="nav" data-to="home" aria-current="${on === 'home' ? 'page' : 'false'}">${I.home()}Home</button>
    <button class="${on === 'history' ? 'on' : ''}" data-act="nav" data-to="history" aria-current="${on === 'history' ? 'page' : 'false'}">${I.notes()}Feedback</button></nav>`;
  const food = id => `<span class="ico">${ICONS[id]}</span>`;
  const fmtTime = ms => { const s = Math.max(1, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const waveBars = (n, play) => `<span class="wave ${play ? 'play' : ''}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="height:${6 + ((i * 7) % 17)}px;animation-delay:${(i % 6) * .08}s"></i>`).join('')}</span>`;

  /* ================= VIEWS ================= */
  const V = {};

  /* 1 · splash */
  V.splash = () => `<div class="screen">${A.city()}
    <div class="splash-text col gap8"><h1 class="t48">Awen</h1><p class="t16 ink2 sb">Explore the city, speak the language</p></div>
    <div class="loader col gap8"><div class="loader-track" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100"><div class="loader-fill" id="loader-fill"></div></div>
    <p class="t13 muted center sb">Opening the city gates…</p></div></div>`;
  function runSplash() {
    let p = 0;
    const tick = () => {
      p = Math.min(100, p + 4 + Math.random() * 6);
      const f = document.getElementById('loader-fill'); if (f) f.style.width = p + '%';
      if (p >= 100) later(() => go('signup'), 350); else later(tick, 90);
    };
    later(tick, 300);
  }

  /* 2 · sign-up */
  V.signup = () => {
    const ok = S.name.trim() && S.scenario;
    return `<form class="screen" data-form="signup" novalidate>
      <div class="signup-hill" aria-hidden="true">${A.city()}</div>
      <div class="col gap24 grow scroll" style="padding:176px var(--margin) 0;position:relative">
        <h1 class="t36">Welcome to Awen</h1>
        <div class="col gap8"><label for="name" class="t16 b">Your name</label>
          <input id="name" class="field" data-model="name" maxlength="24" autocomplete="given-name" placeholder="Traveler, enter your name here" value="${esc(S.name)}"></div>
        <div class="col gap12"><h2 class="t16 b">Choose a scenario to practice</h2>
          <div class="grid2" role="radiogroup" aria-label="Scenario">
            ${Object.keys(SC).map(k => `<button type="button" role="radio" aria-checked="${S.scenario === k}" class="scn-card ${S.scenario === k ? 'on' : ''}" data-act="pickScenario" data-v="${k}">
              <span class="thumb">${SC[k].thumb()}</span><span class="body"><span class="t16 b">${SC[k].title}</span></span></button>`).join('')}
          </div></div>
      </div>
      <div style="padding:16px var(--margin) 32px"><button type="submit" class="btn btn-primary" ${ok ? '' : 'disabled'}>Continue</button></div>
    </form>`;
  };

  /* 3 · intro animation */
  V.intro = () => {
    const n = S.intro, X = sc(), caps = X.captions;
    return `<div class="screen" data-act="introNext">
      ${X.scenes().map((svg, i) => `<div class="scene ${n === i ? 'on' : ''}">${svg}</div>`).join('')}
      <button class="skip" data-act="introSkip">Skip</button>
      <div class="caption ${n < caps.length ? 'on' : ''}" aria-live="polite"><p class="t16 b">${esc(caps[Math.min(n, caps.length - 1)])}</p>
        <div class="dots" aria-hidden="true">${caps.map((_, i) => `<i class="${n === i ? 'on' : ''}"></i>`).join('')}</div></div>
    </div>`;
  };
  function runIntro() {
    const last = sc().scenes().length - 1, steps = [3600, 4200, 2200];
    later(() => { if (S.screen !== 'intro') return; if (S.intro < last) { S.intro++; render(); runIntro(); } else go('mission', { memoFolded: false, memoAnimated: false, level: null }); }, S.intro === last && last === 1 ? 4600 : steps[S.intro]);
  }

  /* 4 · mission page */
  const memo = (opts) => {
    const T = opts && opts.talk, X = sc(T && T.scenario);
    return `<div class="memo ${opts && opts.animate ? 'memo-in' : ''}">
      <div class="row between" style="margin-bottom:4px"><h2 class="t24">${X.listTitle}</h2><span class="t13 muted b">${X.place}</span></div>
      <div class="memo-lines">${X.items.map((it, i) => {
        const done = T && T.items[it.id].done;
        return `<div class="memo-item ${done ? 'done' : ''} ${opts && opts.animate ? 'reveal' : ''}" style="animation-delay:${.5 + i * .35}s">${food(it.id)}<span class="label t16 b">${it.label}</span><span class="box">${done ? `<span style="color:#fff">${I.check(14)}</span>` : ''}</span></div>`;
      }).join('')}</div>
      ${opts && opts.foot ? opts.foot : ''}
    </div>`;
  };
  V.mission = () => {
    const animate = !S.memoAnimated;
    S.memoAnimated = true;
    if (!S.memoFolded) return `<div class="screen">${sc().front()}<div class="dim"></div>
      <div class="col grow" style="justify-content:flex-end;padding:0 var(--margin) 24px;position:relative">
        ${memo({ animate, foot: `<button class="btn btn-primary" style="margin-top:20px" data-act="fold">${I.fold()}Fold the list</button>` })}
      </div>${nav('home')}</div>`;
    return `<div class="screen">
      <div class="col gap24 grow scroll pad" style="padding-top:56px">
        <button class="memo-mini ${animate ? '' : 'still'}" data-act="unfold" aria-label="Open the list" style="${animate ? '' : 'animation:none'}">
          <span class="col" style="text-align:left"><span class="t16 b">${sc().listTitle}</span><span class="t13 muted sb">${sc().listSub}</span></span>
          <span class="icons" style="margin-left:auto">${sc().items.map(it => `<span>${ICONS[it.id]}</span>`).join('')}</span><span class="muted">${I.chevDown(20)}</span></button>
        <div class="col gap16"><h1 class="t24">Choose a difficulty</h1>
          <div class="col gap12">${LEVELS.map((l, i) => `<div class="level ${S.level === i ? 'on' : ''}">
            <button class="level-head" data-act="pickLevel" data-i="${i}" aria-expanded="${S.level === i}">
              <span class="pips" aria-hidden="true">${[1, 2, 3].map(p => `<i class="${p <= l.pips ? 'on' : ''}"></i>`).join('')}</span>
              <span class="t16 b">${l.name}</span><span class="chev">${I.chevDown(20)}</span></button>
            <div class="level-body"><div><div class="inner">
              <p class="t16 ink2">${l.desc}</p>
              <div class="support"><span class="chip ${l.hints ? 'sage' : 'grey'}">${l.hints ? I.check(14) : ''}Hints</span><span class="chip ${l.transcript ? 'sage' : 'grey'}">${l.transcript ? I.check(14) : ''}Transcript</span></div>
              <button class="btn btn-primary" data-act="start">Start mission</button>
            </div></div></div></div>`).join('')}</div></div>
      </div>${nav('home')}
      ${S.reviewSheet ? reviewSheet() : ''}</div>`;
  };
  const reviewSheet = () => `<div class="sheet-scrim" data-act="closeSheet"><div class="sheet" role="dialog" aria-label="Review before you start" data-stop="1">
    <span class="grab"></span>
    <div class="col gap4"><h2 class="t24">Before you start</h2><p class="t16 ink2">Try to use these this time!</p></div>
    <div class="col gap12">${(S.lastBetter[S.scenario] || []).slice(0, 2).map(b => `<div class="expr"><span class="t16 b grow">${esc(b.better)}</span><button class="hear" data-act="say" data-text="${esc(b.better)}" aria-label="Hear it">${I.speaker()}</button></div>`).join('')}</div>
    <button class="btn btn-primary" data-act="beginTalk">Let’s go</button></div></div>`;

  /* 5 · in mission */
  V.talk = () => {
    const T = S.talk, L = LEVELS[T.level], it = nextItem(T), X = sc(T.scenario), SCRIPT = X.script;
    const last = T.log[T.log.length - 1];
    const door = T.phase === 'door';
    let box = '';
    if (last) {
      const me = last.who === 'me';
      const showText = L.transcript || me;
      box = `<div class="dbox ${me ? 'me' : ''}" key="${T.log.length}">
        <div class="who"><span class="name ${me ? 'me' : 'jo'}">${me ? 'You' : 'Jordan'}</span>${waveBars(22, !me && T.phase === 'ready' && T.speaking)}
          ${me ? '' : `<button class="replay" data-act="replay" aria-label="Hear Jordan again">${I.speaker(18)}</button>`}</div>
        ${showText ? `<p class="line">${esc(last.text)}</p>` : `<p class="hidden-line">Listen carefully. Tap replay to hear it again.</p>`}
        ${T.phase === 'thinking' && me ? '' : ''}</div>`;
    }
    if (T.phase === 'thinking') box += `<div class="dbox" style="min-height:0;margin-top:8px;padding:12px 20px"><span class="row gap12"><span class="name t16 b" style="color:var(--orange-deep)">Jordan</span><span class="typing"><i></i><i></i><i></i></span></span></div>`;
    const status = { ready: 'Tap the mic and answer Jordan', rec: 'Listening… tap when you’re done', trans: 'Turning your voice into text…', thinking: 'Jordan is thinking…', done: T.scenario === 'hotel' ? 'All set!' : 'Order complete!' }[T.phase] || '';
    const hintPop = T.hint && it && T.phase === 'ready' && L.hints ? `<div class="hint-pop" role="dialog" aria-label="Hint">
      <div class="row between"><span class="row gap8 t13 b" style="color:#8A6400">${I.bulb(18)}${T.hint === 1 ? 'HINT 1 OF 2 · KEY PHRASES' : 'HINT 2 OF 2 · FULL SENTENCE'}</span><button class="t13 b muted" data-act="hintClose" style="height:32px">Close</button></div>
      ${T.hint === 1 ? `<div class="phrases">${SCRIPT[it.id].phrases.map(p => `<span class="phrase">${esc(p)}</span>`).join('')}</div>
        <button class="t13 b" style="align-self:flex-start;color:var(--orange-deep);height:32px;text-decoration:underline" data-act="hintMore">Still stuck? Show the full sentence</button>`
        : `<div class="row gap12"><p class="t16 b grow">${esc(SCRIPT[it.id].full)}</p><button class="hear" data-act="say" data-text="${esc(SCRIPT[it.id].full)}" aria-label="Hear it">${I.speaker()}</button></div>`}
    </div>` : '';
    const micInner = T.phase === 'rec' ? '<span class="stop"></span>' : T.phase === 'trans' || T.phase === 'thinking' ? '<span class="typing"><i></i><i></i><i></i></span>' : I.mic();
    return `<div class="screen ${door ? 'walk-in' : ''}">${X.room(door ? 'hi' : T.phase === 'done' ? 'cheer' : 'talk')}
      ${door ? `<div class="doors"><div class="dl">${A.doorPanel('l')}</div><div class="dr">${A.doorPanel('r')}</div></div>` : ''}
      ${door ? '' : `<div class="talk-top">
        <button class="icon-btn" data-act="leaveTalk" aria-label="Leave mission">${I.close(22)}</button>
        <button class="icon-btn" data-act="toggleList" aria-label="${X.listTitle}, ${doneCount(T)} of 3 done">${I.list(22)}<span class="badge">${doneCount(T)}/3</span></button>
        <span class="level-chip">${L.name}</span></div>
      <div class="dialogue">${box}</div>
      ${hintPop}
      <p class="status t13 b" style="color:var(--card);text-shadow:0 1px 2px rgba(74,46,31,.5)" id="status">${status}${T.phase === 'rec' ? ' · <span id="rec-time">0:00</span>' : ''}</p>
      <div class="controls">
        <button class="ctl ${L.hints && T.phase !== 'done' ? '' : 'ghost'}" data-act="hint" ${T.phase === 'ready' ? '' : 'disabled'} aria-label="Hint"><span class="circle">${I.bulb()}${T.hint ? `<span class="badge">${T.hint}</span>` : ''}</span>Hint</button>
        <button class="mic ${T.phase === 'rec' ? 'rec' : ''} ${T.phase === 'trans' || T.phase === 'thinking' ? 'busy' : ''}" data-act="mic" ${T.phase === 'ready' || T.phase === 'rec' ? '' : 'disabled'} aria-label="${T.phase === 'rec' ? 'Finish speaking' : 'Start speaking'}">${micInner}</button>
        <span class="ctl ghost"><span class="circle"></span>·</span>
      </div>`}
      ${T.showList ? `<div class="list-pop" data-act="toggleList">${memo({ talk: T, foot: '<p class="t13 muted b center" style="margin-top:12px">Tap anywhere to close</p>' })}</div>` : ''}
      ${S.toast ? `<div class="toast" role="alert">${esc(S.toast)}</div>` : ''}
    </div>`;
  };
  function runDoor() {
    later(() => {
      const T = S.talk; if (!T || S.screen !== 'talk') return;
      const greet = sc(T.scenario).script.greet;
      T.phase = 'ready'; T.log.push({ who: 'jo', text: greet }); T.start = Date.now(); T.speaking = true;
      render(); say(greet); later(() => { if (S.talk) { S.talk.speaking = false; } }, 2500);
    }, 2400);
  }
  let recTick = null;
  function micTap() {
    const T = S.talk;
    if (T.phase === 'ready') {
      hush(); T.phase = 'rec'; T.recStart = Date.now(); render();
      clearInterval(recTick);
      recTick = setInterval(() => { const e = document.getElementById('rec-time'); if (e) e.textContent = fmtTime(Date.now() - T.recStart); }, 250);
      return;
    }
    if (T.phase === 'rec') {
      clearInterval(recTick);
      T.phase = 'trans'; render();
      later(() => {
        const it = nextItem(T); if (!it) return;
        const st = T.items[it.id];
        const SCRIPT = sc(T.scenario).script;
        const text = T.hint === 2 ? SCRIPT[it.id].full : SCRIPT[it.id].said;
        T.log.push({ who: 'me', text, item: it.id });
        st.done = true; st.hint = Math.max(st.hint, T.hint); T.hint = 0;
        T.phase = 'thinking'; render();
        later(() => {
          const reply = SCRIPT[it.id].reply;
          T.log.push({ who: 'jo', text: reply });
          const finished = !nextItem(T);
          T.phase = finished ? 'done' : 'ready'; T.speaking = true; render(); say(reply);
          if (finished) { T.end = Date.now(); later(() => startReview(), 3600); }
        }, 1100);
      }, 900);
    }
  }

  /* 6 · wrap-up: transcript review → results → feedback */
  function startReview() {
    const T = S.talk;
    S.review = { lines: T.log.map(l => Object.assign({}, l)), edited: {}, saving: false };
    go('review');
  }
  V.review = () => {
    const R = S.review;
    return `<div class="screen">
      <div class="col gap8 pad" style="padding-bottom:16px"><h1 class="t36">Check your transcript</h1><p class="t16 ink2">Tap your lines to fix anything we heard wrong.</p></div>
      <div class="col gap12 grow scroll" style="padding:4px var(--margin) 16px">${R.lines.map((l, i) => `<div class="tr-row ${l.who === 'me' ? 'me' : ''}">
        <span class="tr-av ${l.who === 'me' ? 'me' : 'jo'}" aria-hidden="true">${l.who === 'me' ? 'You' : 'J'}</span>
        <div class="tr-text ${R.edited[i] ? 'edited' : ''}" ${l.who === 'me' ? `contenteditable="true" spellcheck="false" data-edit="${i}" aria-label="Your line ${i}, editable"` : ''}>${esc(l.text)}</div>
      </div>`).join('')}</div>
      <div style="padding:16px var(--margin) 32px"><button class="btn btn-primary" data-act="reviewDone" ${R.saving ? 'disabled' : ''}>${R.saving ? 'Saving your edits…' : 'Continue'}</button></div>
    </div>`;
  };
  function buildResult() {
    const T = S.talk, R = S.review;
    const X = sc(T.scenario), FEEDBACK = X.feedback;
    const items = X.items.map(it => ({ id: it.id, short: it.short, hint: T.items[it.id].hint }));
    // Feedback uses the edited transcript: a line the learner rewrote correctly no longer gets the note.
    const fb = [];
    R.lines.forEach((l, i) => {
      if (l.who !== 'me' || !l.item) return;
      const f = FEEDBACK[l.item]; if (!f) return;
      if (T.items[l.item].hint === 2) return;
      if (l.text.trim().replace(/[.?!]$/, '') !== f.said.replace(/[.?!]$/, '')) return;
      fb.push(f);
    });
    const fix = fb.filter(f => f.kind === 'fix').concat(S.longFb ? EXTRA_FIXES : []);
    const better = fb.filter(f => f.kind === 'better');
    S.result = { items, time: (T.end || Date.now()) - T.start, level: T.level, scenario: T.scenario };
    S.fb = { fix, better };
    S.fbMore = { fix: false, better: false };
    if (better.length) S.lastBetter[T.scenario] = better;
    S.history.unshift({ id: Date.now(), date: new Date(), scenario: T.scenario, level: T.level, items, time: S.result.time, lines: R.lines.map(l => Object.assign({}, l)), fix, better });
  }
  const PILL = [['green', 'On your own'], ['yellow', '1 hint'], ['grey', 'Full sentence']];
  /* Confetti shower: each piece falls (outer), sways side to side (middle) and tumbles in 3D (inner),
     all with random timing. Positions are spread in even strips across the width so the shower covers
     the screen evenly while each piece still looks random. */
  const confetti = (n) => {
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
    const r = S.result;
    return `<div class="screen">${confetti(70)}
      <div class="result-art">${A.cheer(sc(r.scenario).outfit)}</div>
      <div class="col gap4 center" style="padding:0 var(--margin)"><h1 class="t36 accent">You did great!</h1><p class="t16 ink2">${sc(r.scenario).doneLine}</p></div>
      <div class="col gap12 grow" style="padding:24px var(--margin) 0">
        ${r.items.map(it => `<div class="res-row ${PILL[it.hint][0]}">${food(it.id)}<span class="t16 b">${it.short}</span><span class="pill ${PILL[it.hint][0]}">${it.hint === 0 ? I.check(14) : ''}${PILL[it.hint][1]}</span></div>`).join('')}
        <div class="time t16 sb ink2" style="margin-top:8px">${I.clock()}Time ${fmtTime(r.time)} · ${LEVELS[r.level].name}</div>
      </div>
      <div style="padding:16px var(--margin) 32px"><button class="btn btn-primary" data-act="toFeedback">See my feedback</button></div>
    </div>`;
  };
  const fbList = (list, key, title, sub, emptyText) => {
    const open = S.fbMore[key], shown = open ? list : list.slice(0, 3);
    return `<section class="col gap12"><div class="col gap4"><h2 class="t24">${title}</h2><p class="t13 muted b">${sub}</p></div>
      ${list.length ? shown.map(f => `<div class="fb-card"><p class="t16 fb-said">${esc(f.said)}</p>
        <p class="t16 fb-better"><span class="arrow">${I.arrow()}</span><span class="grow">${esc(f.better)}</span><button class="hear" data-act="say" data-text="${esc(f.better)}" aria-label="Hear it" style="width:36px;height:36px">${I.speaker(18)}</button></p>
        <p class="t13 ink2">${esc(f.why)}</p></div>`).join('') : `<p class="empty-ok t16">${emptyText}</p>`}
      ${list.length > 3 ? `<button class="more-btn" data-act="more" data-k="${key}">${open ? 'Show less' : 'Show ' + (list.length - 3) + ' more'}</button>` : ''}</section>`;
  };
  const fbBody = (fb) => fbList(fb.fix, 'fix', 'Fix these', 'Grammar and word mistakes', 'No mistakes this time!') +
    fbList(fb.better, 'better', 'Say it more naturally', 'We’ll bring these back next time', 'You already sounded natural.');
  V.feedback = () => `<div class="screen">
    <div class="pad" style="padding-bottom:8px"><h1 class="t36">Feedback</h1></div>
    <div class="col gap32 grow scroll" style="padding:16px var(--margin) 24px">${fbBody(S.fb)}</div>
    <div style="padding:16px var(--margin) 32px"><button class="btn btn-primary" data-act="backToMission">Back to mission</button></div></div>`;

  /* Shared · Home */
  V.home = () => `<div class="screen">
    <div class="col gap24 grow scroll pad">
      <div class="col gap4"><p class="t16 muted b">Hi, ${esc(S.name || 'traveler')}</p><h1 class="t36">Where to next?</h1></div>
      <div class="col gap16">
        ${Object.keys(SC).map(k => { const n = S.history.filter(h => h.scenario === k).length; return `<button class="home-card" data-act="openScenario" data-v="${k}"><span class="txt"><span class="t24">${SC[k].title}</span><span class="t13 muted b">${SC[k].meta}</span>
          ${n ? `<span class="chip sage" style="align-self:flex-start">${I.check(14)}Played ${n}×</span>` : ''}</span><span class="pic">${SC[k].thumb()}</span></button>`; }).join('')}
      </div></div>${nav('home')}</div>`;

  /* Shared · Feedback history */
  const dateStr = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  V.history = () => `<div class="screen">
    <div class="col gap24 grow scroll pad"><h1 class="t36">Feedback</h1>
      ${S.history.length ? `<div class="col gap12">${S.history.map((h, i) => `<button class="hist" data-act="openHist" data-i="${i}">
        <span class="thumb">${sc(h.scenario).thumb()}</span>
        <span class="col gap4 grow"><span class="t16 b">${sc(h.scenario).title}</span><span class="t13 muted b">${dateStr(h.date)} · ${LEVELS[h.level].name}</span>
          <span class="t13 ink2 sb">${h.fix.length} to fix · ${h.better.length} to say better</span></span><span class="muted">${I.chevRight(20)}</span></button>`).join('')}</div>`
        : `<div class="empty col gap12" style="align-items:center"><span style="color:var(--line)">${I.notes(48)}</span><p class="t16 b">Finish a mission to see your feedback here.</p></div>`}
    </div>${nav('history')}</div>`;
  V.histDetail = () => {
    const h = S.history[S.detail];
    return `<div class="screen">
      <div class="row gap12 pad" style="padding-bottom:12px"><button class="icon-btn" data-act="nav" data-to="history" aria-label="Back">${I.back()}</button>
        <div class="col"><h1 class="t24">${sc(h.scenario).title}</h1><p class="t13 muted b">${dateStr(h.date)} · ${LEVELS[h.level].name} · ${fmtTime(h.time)}</p></div></div>
      <div style="padding:0 var(--margin) 12px"><div class="seg" role="tablist">
        <button role="tab" aria-selected="${S.histTab === 'feedback'}" class="${S.histTab === 'feedback' ? 'on' : ''}" data-act="histTab" data-v="feedback">Feedback</button>
        <button role="tab" aria-selected="${S.histTab === 'transcript'}" class="${S.histTab === 'transcript' ? 'on' : ''}" data-act="histTab" data-v="transcript">Transcript</button></div></div>
      <div class="col ${S.histTab === 'feedback' ? 'gap32' : 'gap12'} grow scroll" style="padding:12px var(--margin) 24px">
        ${S.histTab === 'feedback' ? fbBody(h) : h.lines.map(l => `<div class="tr-row"><span class="tr-av ${l.who === 'me' ? 'me' : 'jo'}" aria-hidden="true">${l.who === 'me' ? 'You' : 'J'}</span><div class="tr-text">${esc(l.text)}</div></div>`).join('')}
      </div>${nav('history')}</div>`;
  };

  /* ---------------- render ---------------- */
  function render() {
    const v = V[S.screen];
    $stage.innerHTML = v ? v() : '';
    devSync();
  }

  /* ---------------- actions ---------------- */
  const ACT = {
    pickScenario(el) { S.scenario = el.dataset.v; render(); },
    introNext(el, e) { if (e.target.closest('.skip')) return; clearTimers(); if (S.intro < sc().scenes().length - 1) { S.intro++; render(); runIntro(); } else go('mission', { memoFolded: false, memoAnimated: false, level: null }); },
    introSkip() { go('mission', { memoFolded: false, memoAnimated: false, level: null }); },
    fold() { S.memoFolded = true; S.memoAnimated = false; render(); },
    unfold() { S.memoFolded = false; S.memoAnimated = true; render(); },
    pickLevel(el) { const i = +el.dataset.i; S.level = S.level === i ? null : i; render(); },
    start() { if ((S.lastBetter[S.scenario] || []).length) { S.reviewSheet = true; render(); } else beginTalk(); },
    closeSheet(el, e) { if (e.target.closest('[data-stop]')) return; S.reviewSheet = false; render(); },
    beginTalk() { beginTalk(); },
    leaveTalk() { clearInterval(recTick); go('mission', { memoFolded: true, memoAnimated: true }); },
    toggleList() { S.talk.showList = !S.talk.showList; render(); },
    hint() { const T = S.talk; T.hint = Math.min(2, T.hint + 1); render(); },
    hintMore() { S.talk.hint = 2; render(); },
    hintClose() { S.talk.hint = 0; render(); },
    mic() { micTap(); },
    replay() { const T = S.talk, j = [...T.log].reverse().find(l => l.who === 'jo'); if (j) say(j.text); },
    say(el) { say(el.dataset.text); },
    reviewDone() {
      const R = S.review;
      if (Object.keys(R.edited).length) { R.saving = true; render(); later(() => { R.saving = false; buildResult(); go('results'); }, 700); }
      else { buildResult(); go('results'); }
    },
    toFeedback() { go('feedback'); },
    more(el) { const k = el.dataset.k; S.fbMore[k] = !S.fbMore[k]; render(); },
    backToMission() { go('intro', { intro: 0 }); },
    nav(el) { const to = el.dataset.to; go(to === 'history' ? 'history' : 'home'); },
    openScenario(el) { go('intro', { intro: 0, scenario: el.dataset.v, memoFolded: false, memoAnimated: false, level: null }); },
    openHist(el) { S.detail = +el.dataset.i; S.histTab = 'feedback'; S.fbMore = { fix: false, better: false }; go('histDetail'); },
    histTab(el) { S.histTab = el.dataset.v; render(); }
  };
  function beginTalk() { S.reviewSheet = false; S.talk = newTalk(S.level); go('talk'); }
  function toast(msg) { S.toast = msg; render(); later(() => { S.toast = ''; render(); }, 2200); }

  $stage.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = ACT[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  $stage.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.model === 'name') {
      S.name = el.value;
      const b = $stage.querySelector('button[type=submit]'); if (b) b.disabled = !(S.name.trim() && S.scenario);
    }
    if (el.dataset.edit != null) { const i = +el.dataset.edit; S.review.lines[i].text = el.textContent; S.review.edited[i] = true; el.classList.add('edited'); }
  });
  $stage.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.dataset.form === 'signup' && S.name.trim() && S.scenario) go('intro', { intro: 0 });
  });

  /* ---------------- dev jump panel (like Interstellar's) ---------------- */
  const sampleTalk = (level, upto, extra) => {
    const T = newTalk(level); T.phase = 'ready'; T.start = Date.now() - 95000;
    const X = sc(T.scenario), SCRIPT = X.script;
    T.log.push({ who: 'jo', text: SCRIPT.greet });
    X.items.slice(0, upto).forEach(it => { T.items[it.id].done = true; T.log.push({ who: 'me', text: SCRIPT[it.id].said, item: it.id }); T.log.push({ who: 'jo', text: SCRIPT[it.id].reply }); });
    return Object.assign(T, extra || {});
  };
  const finished = (hints) => { const T = sampleTalk(0, 3); sc(T.scenario).items.forEach((it, i) => { T.items[it.id].hint = hints[i]; }); T.end = Date.now(); T.phase = 'done'; return T; };
  const base = () => Object.assign(fresh(), { name: 'Kelly', scenario: 'food' });
  const hbase = () => Object.assign(fresh(), { name: 'Kelly', scenario: 'hotel' });
  const withHistory = (s, hints) => { S = s; s.talk = finished(hints || [0, 1, 0]); s.review = { lines: s.talk.log.map(l => Object.assign({}, l)), edited: {}, saving: false }; buildResult(); return S; };
  const DEV = [
    ['1 · Starting page', [['Splash (loading)', () => { S = fresh(); go('splash'); }]]],
    ['2 · Sign-up', [['Empty', () => { S = fresh(); go('signup'); }], ['Filled, card selected', () => { S = base(); go('signup'); }]]],
    ['3 · Intro animation', [['City caption', () => { S = base(); go('intro', { intro: 0 }); }], ['Traveler off the train', () => { S = base(); go('intro', { intro: 1 }); }], ['Restaurant', () => { S = base(); go('intro', { intro: 2 }); }]]],
    ['4 · Mission page', [['Memo note', () => { S = base(); go('mission'); }], ['Folded, pick a level', () => { S = base(); go('mission', { memoFolded: true }); }],
      ['Level expanded', () => { S = base(); go('mission', { memoFolded: true, memoAnimated: true, level: 1 }); }],
      ['Review card (returning)', () => { S = withHistory(base()); go('mission', { memoFolded: true, memoAnimated: true, level: 0, reviewSheet: true }); }]]],
    ['5 · In mission', [['Door opening', () => { S = base(); S.level = 0; S.talk = newTalk(0); go('talk'); }],
      ['Beginner · Jordan speaks', () => { S = base(); S.talk = sampleTalk(0, 0); go('talk'); }],
      ['Hint 1 · phrases', () => { S = base(); S.talk = sampleTalk(0, 1, { hint: 1 }); go('talk'); }],
      ['Hint 2 · full sentence', () => { S = base(); S.talk = sampleTalk(0, 1, { hint: 2 }); go('talk'); }],
      ['Recording', () => { S = base(); S.talk = sampleTalk(0, 1, { phase: 'rec', recStart: Date.now() }); go('talk'); }],
      ['Transcribing', () => { S = base(); S.talk = sampleTalk(0, 1, { phase: 'trans' }); go('talk'); }],
      ['Order list open', () => { S = base(); S.talk = sampleTalk(0, 2, { showList: true }); go('talk'); }],
      ['Didn’t catch that', () => { S = base(); S.talk = sampleTalk(0, 1); S.toast = 'Sorry, I didn’t catch that. Try again.'; go('talk'); S.toast = 'Sorry, I didn’t catch that. Try again.'; render(); }],
      ['Intermediate (no hints)', () => { S = base(); S.talk = sampleTalk(1, 1); go('talk'); }],
      ['Advanced (no transcript)', () => { S = base(); S.talk = sampleTalk(2, 1); go('talk'); }]]],
    ['6 · Wrap-up & feedback', [['Transcript review', () => { S = base(); S.talk = finished([0, 1, 2]); S.review = { lines: S.talk.log.map(l => Object.assign({}, l)), edited: {}, saving: false }; go('review'); }],
      ['Results', () => { withHistory(base()); S.talk.items.fries.hint = 2; S.result.items[2].hint = 2; S.result.items[1].hint = 1; go('results'); }],
      ['Feedback', () => { withHistory(base()); go('feedback'); }],
      ['Feedback · long list (folds)', () => { const s = base(); s.longFb = true; withHistory(s); go('feedback'); }],
      ['Feedback · no mistakes', () => { withHistory(base()); S.fb = { fix: [], better: S.fb.better }; go('feedback'); }]]],
    ['Shared pages', [['Home', () => { S = base(); go('home'); }], ['Home · played before', () => { withHistory(base()); go('home'); }],
      ['Feedback · empty', () => { S = base(); go('history'); }], ['Feedback · list', () => { withHistory(base()); go('history'); }],
      ['Feedback · detail', () => { withHistory(base()); S.detail = 0; S.histTab = 'feedback'; go('histDetail'); }]]],
    ['Hotel check-in', [
      ['Hotel · sign-up selected', () => { S = hbase(); go('signup'); }],
      ['Hotel · intro dusk street', () => { S = hbase(); go('intro', { intro: 0 }); }],
      ['Hotel · intro hotel front', () => { S = hbase(); go('intro', { intro: 1 }); }],
      ['Hotel · to-do memo', () => { S = hbase(); go('mission'); }],
      ['Hotel · level expanded', () => { S = hbase(); go('mission', { memoFolded: true, memoAnimated: true, level: 0 }); }],
      ['Hotel · review card', () => { withHistory(hbase()); go('mission', { memoFolded: true, memoAnimated: true, level: 0, reviewSheet: true }); }],
      ['Hotel · door opening', () => { S = hbase(); S.level = 0; S.talk = newTalk(0); go('talk'); }],
      ['Hotel · Jordan speaks', () => { S = hbase(); S.talk = sampleTalk(0, 0); go('talk'); }],
      ['Hotel · hint 1 phrases', () => { S = hbase(); S.talk = sampleTalk(0, 1, { hint: 1 }); go('talk'); }],
      ['Hotel · hint 2 sentence', () => { S = hbase(); S.talk = sampleTalk(0, 1, { hint: 2 }); go('talk'); }],
      ['Hotel · to-do list open', () => { S = hbase(); S.talk = sampleTalk(0, 2, { showList: true }); go('talk'); }],
      ['Hotel · advanced', () => { S = hbase(); S.talk = sampleTalk(2, 1); go('talk'); }],
      ['Hotel · all done', () => { S = hbase(); S.talk = finished([0, 0, 0]); go('talk'); }],
      ['Hotel · transcript review', () => { S = hbase(); S.talk = finished([0, 1, 0]); S.review = { lines: S.talk.log.map(l => Object.assign({}, l)), edited: {}, saving: false }; go('review'); }],
      ['Hotel · results', () => { withHistory(hbase(), [0, 1, 2]); go('results'); }],
      ['Hotel · feedback', () => { withHistory(hbase(), [0, 0, 0]); go('feedback'); }],
      ['Hotel · home, both played', () => { withHistory(base()); const h = S.history; withHistory(Object.assign(hbase(), { history: h })); go('home'); }],
      ['Hotel · feedback list', () => { withHistory(base()); const h = S.history; withHistory(Object.assign(hbase(), { history: h })); go('history'); }]]]
  ];
  const devBtn = document.createElement('button'); devBtn.id = 'dev-btn'; devBtn.textContent = 'DEV · PAGES';
  const devPanel = document.createElement('div'); devPanel.id = 'dev-panel';
  let devIdx = [];
  devPanel.innerHTML = DEV.map(([g, list]) => `<h4>${g}</h4>` + list.map(([label]) => { devIdx.push(label); return `<button data-dev="${devIdx.length - 1}">${label}</button>`; }).join('')).join('');
  const DEV_FN = DEV.flatMap(([, list]) => list.map(x => x[1]));
  document.body.append(devBtn, devPanel);
  devBtn.addEventListener('click', () => devPanel.classList.toggle('on'));
  let devCur = -1;
  devPanel.addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (!b) return; devCur = +b.dataset.dev; clearInterval(recTick); DEV_FN[devCur](); });
  function devSync() { devPanel.querySelectorAll('[data-dev]').forEach(b => b.classList.toggle('on', +b.dataset.dev === devCur)); }
  window.__go = (label) => { const i = devIdx.indexOf(label); if (i >= 0) { devCur = i; DEV_FN[i](); } return devIdx; };
  window.__pages = devIdx;

  go('splash');
})();
