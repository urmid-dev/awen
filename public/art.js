/* Awen v2 illustrations — flat, warm vector scenes drawn as inline SVG strings.
   Style follows the Group 1 splash in Figma: peach sky, orange and clay buildings, sand ground. */
(function () {
  'use strict';
  const C = {
    sky: '#FFE3C2', sky2: '#FFF0DD', sand: '#F0C9A2', sand2: '#E6B98E',
    orange: '#E8702A', orangeDeep: '#C9561A', brick: '#D9774F', clay: '#E9A57C', clayLight: '#F2C09A',
    rust: '#C8693F', cocoa: '#8A4129', door: '#B9563A', cream: '#FFF6EA', sun: '#F5C842',
    sage: '#8A9E78', sageDeep: '#5E7A4E', ink: '#4A2E1F', skin: '#F2BF98', skin2: '#E0A27C', hair: '#4A2E1F',
    white: '#FFFFFF', glass: '#CFE3E0', glassDeep: '#A9CBC6'
  };

  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${C.white}" opacity=".95"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="-14" cy="-8" rx="16" ry="12"/><ellipse cx="12" cy="-10" rx="20" ry="14"/></g>`;
  const sun = (x, y, r) => {
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r1 = r + 10, r2 = r + 20;
      rays += `<line x1="${(x + Math.cos(a) * r1).toFixed(1)}" y1="${(y + Math.sin(a) * r1).toFixed(1)}" x2="${(x + Math.cos(a) * r2).toFixed(1)}" y2="${(y + Math.sin(a) * r2).toFixed(1)}"/>`;
    }
    return `<g class="art-sun"><g stroke="${C.sun}" stroke-width="5" stroke-linecap="round">${rays}</g><circle cx="${x}" cy="${y}" r="${r}" fill="${C.sun}"/></g>`;
  };
  const balloon = (x, y) => `<g transform="translate(${x} ${y})"><g class="art-float">
    <path d="M-12 -46 q-2 -6 2 -6" stroke="${C.ink}" stroke-width="1.6" fill="none" opacity=".5"/>
    <ellipse cx="0" cy="0" rx="26" ry="34" fill="${C.orange}"/>
    <path d="M-7 -33 Q-12 0 -6 30 L6 30 Q12 0 7 -33 Z" fill="${C.sun}"/>
    <ellipse cx="-14" cy="-12" rx="4" ry="8" fill="#F7B79A"/>
    <path d="M-10 32 L-7 50 M10 32 L7 50" stroke="${C.ink}" stroke-width="1.4" opacity=".6"/>
    <rect x="-9" y="50" width="18" height="12" rx="2" fill="#8A6A55"/></g></g>`;
  const bird = (x, y) => `<path d="M${x} ${y} q6 -6 12 0 q6 -6 12 0" stroke="${C.ink}" stroke-width="1.8" fill="none" opacity=".55"/>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w || 9}" height="${h || 10}" rx="1.5" fill="${C.cream}"/>`;
  const archDoor = (x, y, w, h, c) => `<path d="M${x} ${y + h} V${y + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y + h} Z" fill="${c || C.door}"/>`;
  const bush = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.sage}"/>`;
  const lamp = (x, y) => `<g><rect x="${x - 1.2}" y="${y}" width="2.4" height="34" fill="${C.ink}"/><circle cx="${x}" cy="${y - 2}" r="4.5" fill="${C.sun}"/></g>`;
  const flower = (x, y, c) => `<g><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 14}" stroke="${C.sageDeep}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/></g>`;
  const sky = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient></defs><rect width="392" height="844" fill="url(#${id})"/>`;

  /* The row of town buildings, baseline y = 590 */
  const town = (opacity) => `<g opacity="${opacity == null ? 1 : opacity}">
    <path d="M8 520 L42 488 L76 520 Z" fill="#DD6A33"/><rect x="14" y="520" width="56" height="70" fill="${C.clay}"/>${win(24, 530)}${win(50, 530)}${archDoor(32, 556, 18, 34)}
    <rect x="84" y="494" width="64" height="96" fill="${C.brick}"/><rect x="84" y="488" width="64" height="8" rx="2" fill="${C.rust}"/><rect x="132" y="470" width="8" height="20" fill="${C.rust}"/>
    ${win(94, 506)}${win(114, 506)}${win(94, 526)}${win(114, 526)}${win(94, 546)}${win(114, 546)}
    <path d="M152 530 a32 32 0 0 1 64 0 Z" fill="${C.orange}"/><rect x="183" y="484" width="2" height="16" fill="${C.ink}"/><circle cx="184" cy="482" r="4" fill="${C.sun}"/>
    <rect x="152" y="530" width="64" height="60" fill="${C.clayLight}"/>${win(162, 540)}${win(198, 540)}${archDoor(175, 556, 18, 34, C.door)}
    <path d="M216 432 L250 404 L284 432 Z" fill="${C.cocoa}"/><rect x="222" y="432" width="56" height="158" fill="${C.rust}"/>
    <circle cx="250" cy="462" r="15" fill="${C.cream}"/><path d="M250 462 V452 M250 462 H258" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>
    ${win(234, 494)}${win(258, 494)}${win(234, 516)}${win(258, 516)}${archDoor(242, 556, 16, 34, '#8E4127')}
    <path d="M284 516 L318 484 L352 516 Z" fill="#DD6A33"/><rect x="290" y="516" width="56" height="74" fill="${C.clay}"/>${win(300, 528)}${win(326, 528)}${archDoor(309, 556, 18, 34)}
    <rect x="352" y="532" width="40" height="58" fill="${C.brick}"/>${win(360, 544, 8, 8)}${win(374, 544, 8, 8)}
    ${lamp(146, 552)}${lamp(286, 552)}${bush(86, 592, 9)}${bush(282, 594, 7)}
  </g>`;
  const ground = (y, c) => `<path d="M0 ${y + 6} Q196 ${y - 14} 392 ${y + 6} V844 H0 Z" fill="${c || C.sand}"/>`;

  /* ---------- Splash / city ---------- */
  const city = () => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky('gCity')}
    ${bird(44, 128)}${bird(76, 140)}${cloud(78, 152, 1.1)}${cloud(286, 214, .9)}${cloud(172, 280, .7)}${sun(322, 160, 30)}${balloon(118, 176)}
    ${town()}${ground(590)}
    ${flower(70, 644, '#E8702A')}${flower(150, 690, '#F09CA8')}${flower(322, 668, C.sun)}${flower(248, 742, '#E8702A')}
  </svg>`;

  /* ---------- Traveler (side view, walking right-to-left, pulling a suitcase) ---------- */
  const traveler = () => `<g class="traveler">
    <g class="trav-case"><rect x="34" y="74" width="34" height="44" rx="6" fill="${C.sun}"/><rect x="34" y="88" width="34" height="5" fill="#E0A92E"/>
      <circle cx="42" cy="121" r="4" fill="${C.ink}"/><circle cx="60" cy="121" r="4" fill="${C.ink}"/><path d="M50 74 L50 52 L22 56" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g class="trav-legs"><rect class="leg-a" x="-6" y="88" width="10" height="38" rx="5" fill="${C.ink}"/><rect class="leg-b" x="6" y="88" width="10" height="38" rx="5" fill="#6B4632"/></g>
    <rect x="-10" y="38" width="30" height="58" rx="12" fill="${C.sageDeep}"/>
    <rect x="12" y="44" width="16" height="34" rx="6" fill="${C.orange}"/>
    <path d="M6 52 Q14 64 22 56" stroke="${C.skin2}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="4" cy="22" r="16" fill="${C.skin}"/>
    <path d="M-12 20 Q-12 2 4 2 Q20 2 20 16 L-12 16 Z" fill="${C.orange}"/><rect x="-16" y="14" width="22" height="5" rx="2.5" fill="${C.orangeDeep}"/>
    <circle cx="-5" cy="24" r="2" fill="${C.ink}"/><circle cx="-8" cy="29" r="3" fill="#F09CA8" opacity=".7"/>
  </g>`;

  /* ---------- Train station ---------- */
  const station = () => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky('gStation')}
    ${cloud(300, 120, 1)}${cloud(90, 200, .8)}${sun(70, 110, 24)}
    <g opacity=".45">${town(1)}</g>
    <rect x="0" y="300" width="392" height="18" fill="${C.cocoa}"/><path d="M-10 318 H402 L392 340 H0 Z" fill="${C.rust}"/>
    <rect x="40" y="340" width="10" height="250" fill="${C.cocoa}"/><rect x="342" y="340" width="10" height="250" fill="${C.cocoa}"/>
    <rect x="106" y="352" width="180" height="34" rx="8" fill="${C.ink}"/><text x="196" y="375" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="16" fill="${C.cream}" letter-spacing="2">AWEN STATION</text>
    <rect x="0" y="590" width="392" height="254" fill="${C.sand2}"/><rect x="0" y="590" width="392" height="10" fill="${C.sun}"/>
    <g class="train"><rect x="-140" y="430" width="380" height="150" rx="26" fill="${C.orange}"/><rect x="-140" y="520" width="380" height="14" fill="${C.cream}"/>
      <rect x="-110" y="456" width="64" height="48" rx="10" fill="${C.glass}"/><rect x="-30" y="456" width="64" height="48" rx="10" fill="${C.glass}"/><rect x="50" y="456" width="64" height="48" rx="10" fill="${C.glass}"/>
      <rect x="140" y="450" width="56" height="124" rx="8" fill="${C.orangeDeep}"/><rect x="148" y="462" width="40" height="44" rx="6" fill="${C.glassDeep}"/>
      <circle cx="-80" cy="584" r="12" fill="${C.ink}"/><circle cx="40" cy="584" r="12" fill="${C.ink}"/><circle cx="170" cy="584" r="12" fill="${C.ink}"/></g>
    <g transform="translate(250 470)">${traveler()}</g>
    ${flower(30, 640, C.orange)}${flower(360, 700, C.sun)}
  </svg>`;

  /* ---------- Food icons ---------- */
  const FOOD = {
    cola: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 10 H23 L21 29 H11 Z" fill="${C.orange}"/><rect x="8" y="7" width="16" height="4" rx="2" fill="${C.cocoa}"/><path d="M18 7 L21 1" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/><rect x="11" y="16" width="10" height="6" rx="1" fill="${C.cream}"/></svg>`,
    fries: `<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="${C.sun}"><rect x="9" y="4" width="3.5" height="14" rx="1.5"/><rect x="13.5" y="2" width="3.5" height="16" rx="1.5"/><rect x="18" y="4" width="3.5" height="14" rx="1.5"/><rect x="22" y="7" width="3" height="11" rx="1.5"/><rect x="6.5" y="7" width="3" height="11" rx="1.5"/></g><path d="M6 13 H26 L23 30 H9 Z" fill="${C.orange}"/><path d="M12 19 a4 4 0 0 0 8 0" stroke="${C.cream}" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    burger: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14 a12 9 0 0 1 24 0 Z" fill="#E3A15A"/><circle cx="11" cy="9" r="1" fill="${C.cream}"/><circle cx="17" cy="7.5" r="1" fill="${C.cream}"/><circle cx="21" cy="10" r="1" fill="${C.cream}"/><path d="M4 15 H28 L25 19 L22 16 L19 19 L16 16 L13 19 L10 16 L7 19 Z" fill="${C.sun}"/><rect x="3.5" y="18" width="25" height="5" rx="2.5" fill="${C.cocoa}"/><rect x="5" y="23.5" width="22" height="5" rx="2.5" fill="#E3A15A"/></svg>`
  };

  /* ---------- Shop front (Awen Burger) ---------- */
  const awning = (x, y, w, n) => {
    const sw = w / n; let s = '', sc = '';
    for (let i = 0; i < n; i++) {
      s += `<rect x="${x + i * sw}" y="${y}" width="${sw}" height="34" fill="${i % 2 ? C.cream : C.orange}"/>`;
      sc += `<path d="M${x + i * sw} ${y + 34} a${sw / 2} ${sw / 2.4} 0 0 0 ${sw} 0 Z" fill="${i % 2 ? C.cream : C.orange}"/>`;
    }
    return s + sc;
  };
  const shopFront = () => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky('gShop')}
    ${cloud(70, 130, 1)}${cloud(320, 96, .8)}${sun(330, 190, 22)}
    <rect x="-10" y="300" width="70" height="300" fill="${C.clay}" opacity=".7"/><rect x="334" y="270" width="70" height="330" fill="${C.brick}" opacity=".7"/>
    ${win(10, 330, 14, 16)}${win(34, 330, 14, 16)}${win(10, 370, 14, 16)}${win(346, 300, 14, 16)}${win(370, 300, 14, 16)}${win(346, 340, 14, 16)}
    <rect x="52" y="292" width="288" height="300" fill="${C.cream}"/>
    <rect x="44" y="280" width="304" height="16" rx="4" fill="${C.cocoa}"/>
    <rect x="96" y="218" width="200" height="56" rx="16" fill="${C.ink}"/>
    <g transform="translate(110 228) scale(1.15)">${FOOD.burger.replace('<svg viewBox="0 0 32 32" aria-hidden="true">', '').replace('</svg>', '')}</g>
    <text x="214" y="254" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="${C.sun}" letter-spacing="1">AWEN</text>
    <text x="214" y="268" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="10" fill="${C.cream}" letter-spacing="4">BURGER</text>
    <rect x="68" y="296" width="4" height="0"/>
    ${awning(52, 296, 288, 9)}
    <rect x="70" y="360" width="150" height="150" rx="10" fill="${C.glass}"/><rect x="70" y="470" width="150" height="40" fill="${C.orange}" opacity=".85"/>
    <circle cx="120" cy="438" r="16" fill="${C.skin}"/><path d="M104 436 Q104 418 120 418 Q136 418 136 432 Z" fill="${C.orange}"/><rect x="104" y="452" width="32" height="20" rx="8" fill="${C.sageDeep}"/>
    <path d="M78 370 L110 370 L84 400 Z" fill="${C.white}" opacity=".45"/>
    <rect x="238" y="372" width="86" height="220" rx="8" fill="${C.cocoa}"/><rect x="246" y="380" width="70" height="204" rx="6" fill="${C.glassDeep}"/>
    <rect x="258" y="470" width="6" height="30" rx="3" fill="${C.sun}"/><text x="281" y="420" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="${C.ink}">OPEN</text>
    <rect x="52" y="510" width="168" height="82" fill="${C.clayLight}"/>
    <g><rect x="18" y="548" width="28" height="44" rx="6" fill="${C.rust}"/><circle cx="32" cy="536" r="18" fill="${C.sage}"/><circle cx="24" cy="528" r="10" fill="${C.sageDeep}"/></g>
    <g><rect x="346" y="548" width="28" height="44" rx="6" fill="${C.rust}"/><circle cx="360" cy="536" r="18" fill="${C.sage}"/><circle cx="368" cy="528" r="10" fill="${C.sageDeep}"/></g>
    ${ground(592, C.sand)}<rect x="0" y="600" width="392" height="8" fill="${C.sand2}"/>
    ${flower(60, 660, C.orange)}${flower(330, 690, C.sun)}${flower(200, 740, '#F09CA8')}
  </svg>`;

  /* ---------- Jordan (waist up). pose: 'hi' | 'talk' | 'cheer'; outfit: 'food' (cap + apron) | 'hotel' (blazer, bun) ---------- */
  const jordan = (pose, outfit, name) => {
    const hotel = outfit === 'hotel', casual = outfit === 'casual';
    const tag = String(name || 'Jordan').toUpperCase().slice(0, 7).replace(/[&<>"']/g, '');
    const sleeve = hotel ? C.rust : C.sage;
    /* A raised arm (s = -1 left, 1 right). The hotel blazer has full sleeves with a cream shirt cuff;
       the fast-food uniform is a T-shirt, so its arms stay bare. */
    const raised = s => hotel
      ? `<path d="M${46 * s} 30 Q${72 * s} -6 ${65 * s} -40" stroke="${C.rust}" stroke-width="22" fill="none" stroke-linecap="round"/>
         <path d="M${46 * s} 30 Q${60 * s} 4 ${58 * s} -18" stroke="${C.cocoa}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".25"/>
         <ellipse cx="${65 * s}" cy="-44" rx="11" ry="6" fill="${C.cream}"/><circle cx="${66 * s}" cy="-58" r="12" fill="${C.skin}"/>`
      : `<path d="M${46 * s} 30 Q${74 * s} -10 ${66 * s} -52" stroke="${C.skin}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="${66 * s}" cy="-58" r="12" fill="${C.skin}"/>`;
    const armL = pose === 'cheer'
      ? raised(-1)
      : `<path d="M-44 34 Q-58 80 -36 108" stroke="${sleeve}" stroke-width="20" fill="none" stroke-linecap="round"/>`;
    const armR = pose === 'hi' || pose === 'cheer'
      ? `<g class="${pose === 'hi' ? 'art-wave' : ''}">${raised(1)}</g>`
      : `<path d="M44 34 Q58 80 36 108" stroke="${sleeve}" stroke-width="20" fill="none" stroke-linecap="round"/>`;
    const mouth = pose === 'talk' ? `<ellipse cx="0" cy="-58" rx="7" ry="6" fill="${C.cocoa}"/>` : `<path d="M-10 -60 Q0 -48 10 -60" stroke="${C.cocoa}" stroke-width="3.5" fill="${pose === 'cheer' ? C.cocoa : 'none'}" stroke-linecap="round"/>`;
    const body = hotel
      ? `<path d="M-50 20 Q-50 0 -30 0 H30 Q50 0 50 20 V160 H-50 Z" fill="${C.rust}"/>
         <path d="M-18 0 H18 L10 160 H-10 Z" fill="${C.cream}"/><path d="M-6 6 L0 18 L6 6 L3 40 L0 46 L-3 40 Z" fill="${C.orange}"/>
         <path d="M-30 0 L-6 52 L-20 160 H-50 V20 Q-50 0 -30 0 Z" fill="${C.cocoa}" opacity=".35"/><path d="M30 0 L6 52 L20 160 H50 V20 Q50 0 30 0 Z" fill="${C.cocoa}" opacity=".35"/>
         <rect x="18" y="44" width="26" height="14" rx="3" fill="${C.sun}"/>
         <text x="31" y="54" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="7" fill="${C.ink}">${tag}</text>
         <path d="M-16 0 L0 14 L16 0" fill="${C.white}"/>`
      : casual
      ? `<path d="M-50 20 Q-50 0 -30 0 H30 Q50 0 50 20 V160 H-50 Z" fill="${C.sage}"/>
         <rect x="10" y="34" width="34" height="13" rx="3" fill="${C.cream}"/>
         <text x="27" y="43.5" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="7" fill="${C.ink}">${tag}</text>
         <path d="M-16 0 L0 16 L16 0" fill="${C.cream}"/>`
      : `<path d="M-50 20 Q-50 0 -30 0 H30 Q50 0 50 20 V160 H-50 Z" fill="${C.sage}"/>
         <path d="M-30 24 H30 V160 H-30 Z" fill="${C.orange}"/><rect x="-14" y="60" width="28" height="18" rx="4" fill="${C.cream}" opacity=".9"/>
         <text x="0" y="73" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="10" fill="${C.ink}">${tag}</text>
         <path d="M-16 0 L0 16 L16 0" fill="${C.cream}"/>`;
    const head = hotel
      ? `<circle cx="0" cy="-124" r="18" fill="${C.hair}"/>
         <ellipse cx="0" cy="-72" rx="40" ry="44" fill="${C.skin}"/>
         <path d="M-42 -66 Q-46 -118 0 -118 Q44 -118 42 -66 Q36 -96 10 -100 Q-4 -88 -26 -92 Q-38 -86 -42 -66 Z" fill="${C.hair}"/>
         <rect x="-10" y="-112" width="20" height="5" rx="2.5" fill="${C.sun}"/>`
      : casual
      ? `<circle cx="30" cy="-104" r="16" fill="${C.hair}"/>
         <ellipse cx="0" cy="-72" rx="40" ry="44" fill="${C.skin}"/>
         <path d="M-40 -78 Q-40 -122 0 -122 Q40 -122 40 -80 Q20 -100 -6 -96 Q-26 -94 -40 -78 Z" fill="${C.hair}"/>`
      : `<circle cx="30" cy="-104" r="16" fill="${C.hair}"/>
         <ellipse cx="0" cy="-72" rx="40" ry="44" fill="${C.skin}"/>
         <path d="M-40 -78 Q-40 -122 0 -122 Q40 -122 40 -80 Q20 -100 -6 -96 Q-26 -94 -40 -78 Z" fill="${C.hair}"/>
         <path d="M-42 -96 Q-40 -132 0 -132 Q40 -132 42 -96 Z" fill="${C.orange}"/><path d="M-48 -96 H30 Q42 -96 46 -90 H-48 Z" fill="${C.orangeDeep}"/>
         <circle cx="0" cy="-114" r="6" fill="${C.sun}"/>`;
    return `<g class="jordan">
      ${armL}${armR}
      ${body}
      <rect x="-9" y="-28" width="18" height="30" rx="6" fill="${C.skin2}"/>
      ${head}
      <ellipse cx="-38" cy="-70" rx="7" ry="10" fill="${C.skin2}"/><ellipse cx="38" cy="-70" rx="7" ry="10" fill="${C.skin2}"/>
      ${pose === 'cheer' ? `<path d="M-22 -78 Q-15 -86 -8 -78 M8 -78 Q15 -86 22 -78" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : `<circle cx="-15" cy="-78" r="4.5" fill="${C.ink}"/><circle cx="15" cy="-78" r="4.5" fill="${C.ink}"/><circle cx="-13.5" cy="-79.5" r="1.4" fill="${C.white}"/><circle cx="16.5" cy="-79.5" r="1.4" fill="${C.white}"/>`}
      <circle cx="-24" cy="-62" r="7" fill="#F09CA8" opacity=".6"/><circle cx="24" cy="-62" r="7" fill="#F09CA8" opacity=".6"/>
      ${mouth}
    </g>`;
  };

  /* ---------- Interior with counter; Jordan behind it ---------- */
  const menuBoard = (x, items) => `<g transform="translate(${x} 150)"><rect width="104" height="92" rx="8" fill="${C.ink}"/>
    <g transform="translate(10 10) scale(.9)">${items}</g>
    <rect x="52" y="16" width="40" height="5" rx="2.5" fill="${C.cream}" opacity=".8"/><rect x="52" y="28" width="30" height="5" rx="2.5" fill="${C.cream}" opacity=".5"/>
    <rect x="12" y="56" width="80" height="5" rx="2.5" fill="${C.cream}" opacity=".5"/><rect x="12" y="70" width="60" height="5" rx="2.5" fill="${C.cream}" opacity=".5"/></g>`;
  const inner = svg => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const interior = (pose, name) => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="392" height="844" fill="#FBE3C8"/><rect y="0" width="392" height="120" fill="#F6D2AE"/>
    <g stroke="${C.ink}" stroke-width="2" opacity=".6"><line x1="70" y1="0" x2="70" y2="60"/><line x1="196" y1="0" x2="196" y2="44"/><line x1="322" y1="0" x2="322" y2="60"/></g>
    <path d="M52 60 h36 l-6 18 h-24 Z" fill="${C.orange}"/><path d="M178 44 h36 l-6 18 h-24 Z" fill="${C.orange}"/><path d="M304 60 h36 l-6 18 h-24 Z" fill="${C.orange}"/>
    <ellipse cx="70" cy="82" rx="14" ry="5" fill="${C.sun}" opacity=".6"/><ellipse cx="196" cy="66" rx="14" ry="5" fill="${C.sun}" opacity=".6"/><ellipse cx="322" cy="82" rx="14" ry="5" fill="${C.sun}" opacity=".6"/>
    ${menuBoard(18, `<g transform="scale(1.2)">${inner(FOOD.burger)}</g>`)}${menuBoard(144, `<g transform="scale(1.2)">${inner(FOOD.fries)}</g>`)}${menuBoard(270, `<g transform="scale(1.2)">${inner(FOOD.cola)}</g>`)}
    <rect x="0" y="270" width="392" height="10" fill="${C.clay}" opacity=".5"/>
    <g transform="translate(300 300)"><rect width="70" height="110" rx="8" fill="${C.cocoa}"/><rect x="8" y="10" width="54" height="40" rx="4" fill="${C.glass}"/><rect x="8" y="58" width="54" height="40" rx="4" fill="${C.glass}"/></g>
    <g transform="translate(196 478) scale(1.3)">${jordan(pose || 'talk', 'food', name)}</g>
    <rect x="-10" y="560" width="412" height="22" rx="6" fill="${C.orangeDeep}"/>
    <rect x="0" y="580" width="392" height="264" fill="${C.orange}"/>
    <g fill="${C.orangeDeep}" opacity=".35"><rect x="0" y="600" width="392" height="4"/><rect x="0" y="720" width="392" height="4"/></g>
    <g transform="translate(40 514)"><rect width="64" height="48" rx="6" fill="${C.ink}"/><rect x="8" y="8" width="48" height="18" rx="3" fill="${C.glass}"/></g>
    <g transform="translate(280 530)"><rect width="76" height="32" rx="6" fill="#B85820"/></g>
  </svg>`;

  /* ---------- Door: glass double doors from inside the entrance (first-person) ---------- */
  const doorPanel = (side) => `<svg viewBox="0 0 196 844" preserveAspectRatio="none" aria-hidden="true">
    <rect width="196" height="844" fill="${C.cocoa}"/><rect x="${side === 'l' ? 22 : 12}" y="90" width="162" height="640" rx="10" fill="${C.glass}"/>
    <path d="M${side === 'l' ? 40 : 30} 110 L${side === 'l' ? 110 : 100} 110 L${side === 'l' ? 50 : 40} 220 Z" fill="${C.white}" opacity=".5"/>
    <rect x="${side === 'l' ? 160 : 24}" y="400" width="12" height="90" rx="6" fill="${C.sun}"/>
    <text x="98" y="300" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="${C.ink}" opacity=".55">${side === 'l' ? 'PU' : 'SH'}</text></svg>`;

  /* ---------- Thumbnails for scenario cards ---------- */
  const burgerThumb = () => `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="${C.sky}"/>${cloud(126, 22, .6)}
    <rect x="22" y="40" width="116" height="80" fill="${C.cream}"/><rect x="40" y="16" width="80" height="22" rx="8" fill="${C.ink}"/>
    <text x="80" y="32" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="12" fill="${C.sun}">AWEN</text>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${22 + i * 19.33}" y="38" width="19.4" height="12" fill="${i % 2 ? C.cream : C.orange}"/><path d="M${22 + i * 19.33} 50 a9.67 6 0 0 0 19.33 0 Z" fill="${i % 2 ? C.cream : C.orange}"/>`).join('')}
    <rect x="34" y="66" width="56" height="40" rx="4" fill="${C.glass}"/><rect x="100" y="64" width="28" height="56" rx="3" fill="${C.cocoa}"/><rect x="104" y="68" width="20" height="48" rx="2" fill="${C.glassDeep}"/>
    <rect x="0" y="112" width="160" height="8" fill="${C.sand}"/></svg>`;
  const hotelThumb = () => `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#E3ECEB"/>${cloud(30, 24, .55)}
    <rect x="36" y="22" width="88" height="98" fill="${C.clay}"/><rect x="30" y="16" width="100" height="10" rx="3" fill="${C.rust}"/>
    <g fill="${C.cream}"><rect x="46" y="34" width="14" height="14" rx="2"/><rect x="73" y="34" width="14" height="14" rx="2"/><rect x="100" y="34" width="14" height="14" rx="2"/><rect x="46" y="58" width="14" height="14" rx="2"/><rect x="73" y="58" width="14" height="14" rx="2"/><rect x="100" y="58" width="14" height="14" rx="2"/></g>
    <rect x="62" y="86" width="36" height="34" rx="3" fill="${C.sageDeep}"/><path d="M54 84 H106 L100 78 H60 Z" fill="${C.orange}"/>
    <rect x="0" y="114" width="160" height="6" fill="${C.sand}"/></svg>`;

  const cheer = (outfit, name) => `<svg viewBox="0 0 240 230" aria-hidden="true"><circle cx="120" cy="140" r="92" fill="${C.sky}"/><g transform="translate(120 160) scale(.72)">${jordan('cheer', outfit, name)}</g></svg>`;

  /* =================== Hotel check-in scenario =================== */
  const dusk = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3B08A"/><stop offset=".55" stop-color="#FFD7B4"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient></defs><rect width="392" height="844" fill="url(#${id})"/>`;
  const moon = (x, y) => `<g><circle cx="${x}" cy="${y}" r="20" fill="${C.cream}"/><circle cx="${x + 9}" cy="${y - 6}" r="17" fill="#F3B08A"/></g>`;
  const star = (x, y) => `<path d="M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5} Z" fill="${C.cream}"/>`;
  const litWin = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w || 16}" height="${h || 18}" rx="2" fill="${C.sun}"/>`;

  /* Item icons for the hotel memo (32 × 32) */
  const HOTEL_ICONS = {
    checkin: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="7" width="22" height="15" rx="3" fill="${C.sageDeep}"/><rect x="5" y="10" width="7" height="8" rx="1.5" fill="${C.cream}"/><rect x="14" y="11" width="8" height="2" rx="1" fill="${C.cream}"/><rect x="14" y="15" width="6" height="2" rx="1" fill="${C.cream}"/><rect x="11" y="13" width="18" height="12" rx="3" fill="${C.orange}"/><rect x="11" y="16" width="18" height="3" fill="${C.ink}"/><circle cx="25" cy="22" r="1.6" fill="${C.sun}"/></svg>`,
    quiet: `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="14" cy="17" r="11" fill="${C.sun}"/><circle cx="19" cy="12" r="10" fill="${C.cream}"/><path d="M21 4 h6 l-6 7 h6" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    breakfast: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 13 H20 V22 a6 6 0 0 1 -6 6 H10 a6 6 0 0 1 -6 -6 Z" fill="${C.orange}"/><path d="M20 15 h3 a3.5 3.5 0 0 1 0 7 h-3" stroke="${C.orange}" stroke-width="2.5" fill="none"/><path d="M9 4 q2 3 0 6 M14 4 q2 3 0 6" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/><path d="M17 27 q6 -9 13 -1 q-6 3 -13 1 Z" fill="#E3A15A"/><path d="M21 22 l1.5 4 M25 21.5 l0 4" stroke="${C.cocoa}" stroke-width="1.2" stroke-linecap="round"/></svg>`
  };

  /* Intro scene 2: dusk street, the hotel lit up on the left, the traveler walking towards it */
  const hotelStreet = () => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${dusk('gStreet')}
    ${moon(300, 120)}${star(60, 90)}${star(140, 150)}${star(220, 70)}${star(350, 210)}${cloud(110, 230, .7)}
    <g opacity=".4">${town(1)}</g>
    <rect x="18" y="250" width="170" height="350" fill="${C.clay}"/><rect x="10" y="238" width="186" height="16" rx="4" fill="${C.rust}"/>
    <rect x="70" y="190" width="66" height="44" rx="10" fill="${C.ink}"/><text x="103" y="219" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="16" fill="${C.sun}" letter-spacing="1">HOTEL</text>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => (r + c) % 3 === 1 ? `<rect x="${34 + c * 38}" y="${272 + r * 56}" width="22" height="28" rx="3" fill="${C.cream}"/>` : litWin(34 + c * 38, 272 + r * 56, 22, 28)).join('')).join('')}
    <path d="M62 520 H144 L136 506 H70 Z" fill="${C.sageDeep}"/><rect x="74" y="522" width="58" height="78" rx="4" fill="${C.cocoa}"/><rect x="80" y="528" width="46" height="72" rx="3" fill="${C.sun}" opacity=".85"/>
    ${lamp(220, 520)}${lamp(370, 520)}
    <rect x="0" y="600" width="392" height="244" fill="${C.sand2}"/><rect x="0" y="596" width="392" height="10" fill="${C.sand}"/>
    <g fill="${C.sand}" opacity=".7"><rect x="0" y="700" width="60" height="6" rx="3"/><rect x="100" y="700" width="60" height="6" rx="3"/><rect x="200" y="700" width="60" height="6" rx="3"/><rect x="300" y="700" width="60" height="6" rx="3"/></g>
    <g transform="translate(270 474)">${traveler()}</g>
    ${bush(200, 596, 14)}${bush(14, 598, 12)}
  </svg>`;

  /* Intro scene 3 and the mission page background: the hotel entrance */
  const hotelFront = () => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${dusk('gHotel')}
    ${moon(330, 110)}${star(50, 80)}${star(120, 140)}${star(250, 60)}
    <rect x="-10" y="200" width="412" height="400" fill="${C.clay}"/><rect x="-10" y="186" width="412" height="18" rx="4" fill="${C.rust}"/>
    ${[0, 1, 2, 3, 4].map(c => litWin(18 + c * 76, 222, 28, 34)).join('')}${[0, 1, 2, 3, 4].map(c => c === 2 ? '' : (c % 2 ? `<rect x="${18 + c * 76}" y="282" width="28" height="34" rx="3" fill="${C.cream}"/>` : litWin(18 + c * 76, 282, 28, 34))).join('')}
    <rect x="96" y="330" width="200" height="56" rx="16" fill="${C.ink}"/>
    <text x="196" y="364" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="${C.sun}" letter-spacing="1">AWEN</text>
    <text x="196" y="378" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="10" fill="${C.cream}" letter-spacing="4">HOTEL</text>
    <path d="M118 392 h12 l4 -8 l4 8 h12" stroke="${C.sun}" stroke-width="0" fill="none"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${86 + i * 31.4}" y="398" width="31.6" height="26" fill="${i % 2 ? C.cream : C.sageDeep}"/><path d="M${86 + i * 31.4} 424 a15.7 10 0 0 0 31.4 0 Z" fill="${i % 2 ? C.cream : C.sageDeep}"/>`).join('')}
    <rect x="120" y="440" width="152" height="160" rx="8" fill="${C.cocoa}"/>
    <rect x="128" y="448" width="66" height="152" rx="4" fill="${C.sun}" opacity=".8"/><rect x="198" y="448" width="66" height="152" rx="4" fill="${C.sun}" opacity=".8"/>
    <rect x="182" y="510" width="5" height="34" rx="2.5" fill="${C.cocoa}"/><rect x="205" y="510" width="5" height="34" rx="2.5" fill="${C.cocoa}"/>
    <path d="M136 456 L160 456 L140 490 Z" fill="${C.white}" opacity=".35"/>
    <g><rect x="40" y="548" width="34" height="52" rx="6" fill="${C.rust}"/><circle cx="57" cy="532" r="22" fill="${C.sage}"/><circle cx="48" cy="522" r="12" fill="${C.sageDeep}"/></g>
    <g><rect x="318" y="548" width="34" height="52" rx="6" fill="${C.rust}"/><circle cx="335" cy="532" r="22" fill="${C.sage}"/><circle cx="344" cy="522" r="12" fill="${C.sageDeep}"/></g>
    <rect x="104" y="600" width="184" height="12" rx="3" fill="${C.sand}"/><rect x="92" y="612" width="208" height="12" rx="3" fill="${C.sand2}"/>
    ${ground(626, C.sand)}
    ${flower(40, 690, C.orange)}${flower(350, 700, C.sun)}${flower(200, 760, '#F09CA8')}
  </svg>`;

  /* In mission: the reception desk with Jordan behind it */
  const keyRack = () => {
    let s = `<g transform="translate(232 150)"><rect width="140" height="112" rx="10" fill="${C.cocoa}"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const x = 22 + c * 32, y = 24 + r * 32, k = (r * 4 + c) % 3;
      s += `<circle cx="${x}" cy="${y - 8}" r="2.5" fill="${C.cream}"/>` + (k ? `<rect x="${x - 4}" y="${y - 6}" width="8" height="14" rx="2" fill="${k === 1 ? C.sun : C.orange}"/>` : '');
    }
    return s + `</g>`;
  };
  const lobby = (pose, name) => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="392" height="844" fill="#FBE3C8"/><rect y="0" width="392" height="110" fill="#F6D2AE"/>
    <g fill="${C.clay}" opacity=".35">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 52}" y="110" width="4" height="190"/>`).join('')}</g>
    <g stroke="${C.ink}" stroke-width="2" opacity=".6"><line x1="80" y1="0" x2="80" y2="54"/><line x1="312" y1="0" x2="312" y2="54"/></g>
    <circle cx="80" cy="66" r="16" fill="${C.sun}"/><circle cx="312" cy="66" r="16" fill="${C.sun}"/>
    <g transform="translate(24 150)"><rect width="120" height="88" rx="6" fill="${C.rust}"/><rect x="8" y="8" width="104" height="72" rx="3" fill="${C.sky}"/>
      <circle cx="84" cy="30" r="10" fill="${C.sun}"/><path d="M8 80 L44 42 L70 66 L86 52 L112 80 Z" fill="${C.sage}"/></g>
    <g transform="translate(176 172)"><circle r="26" fill="${C.cream}" stroke="${C.cocoa}" stroke-width="5"/><path d="M0 0 V-14 M0 0 H10" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/></g>
    ${keyRack()}
    <rect x="0" y="292" width="392" height="10" fill="${C.clay}" opacity=".5"/>
    <g><rect x="334" y="430" width="40" height="70" rx="8" fill="${C.rust}"/><circle cx="354" cy="410" r="30" fill="${C.sage}"/><circle cx="340" cy="394" r="16" fill="${C.sageDeep}"/><circle cx="370" cy="420" r="12" fill="${C.sageDeep}"/></g>
    <g transform="translate(196 478) scale(1.3)">${jordan(pose || 'talk', 'hotel', name)}</g>
    <rect x="-10" y="560" width="412" height="22" rx="6" fill="${C.cocoa}"/>
    <rect x="0" y="580" width="392" height="264" fill="${C.rust}"/>
    <rect x="0" y="600" width="392" height="40" fill="${C.cream}" opacity=".9"/>
    <text x="196" y="627" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="16" fill="${C.cocoa}" letter-spacing="4">RECEPTION</text>
    <g fill="${C.cocoa}" opacity=".35"><rect x="0" y="700" width="392" height="4"/><rect x="0" y="780" width="392" height="4"/></g>
    <g transform="translate(46 528)"><rect x="0" y="26" width="40" height="6" rx="3" fill="${C.ink}"/><path d="M4 26 a16 16 0 0 1 32 0 Z" fill="${C.sun}"/><circle cx="20" cy="8" r="3" fill="${C.sun}"/></g>
    <g transform="translate(286 540) rotate(-8)"><rect width="52" height="32" rx="5" fill="${C.orange}"/><rect y="8" width="52" height="6" fill="${C.ink}"/><circle cx="42" cy="24" r="3" fill="${C.sun}"/></g>
  </svg>`;

  /* Generic daytime street with the character standing in front of the town (shop, directions, friends) */
  const street = (pose, name) => `<svg class="art" viewBox="0 0 392 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky('gStreetDay')}
    ${cloud(80, 140, 1)}${cloud(300, 96, .8)}${sun(320, 200, 24)}${bird(52, 110)}
    <g opacity=".55">${town(1)}</g>${ground(590)}
    <g transform="translate(196 600) scale(1.3)">${jordan(pose || 'talk', 'casual', name)}</g>
    ${flower(36, 700, C.orange)}${flower(356, 720, C.sun)}
  </svg>`;
  /* Thumbnail cropped from the town row, for paths without their own thumbnail */
  const townThumb = () => `<svg viewBox="0 380 392 294" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect y="380" width="392" height="294" fill="${C.sky}"/>${cloud(300, 430, .9)}${town()}${ground(590)}</svg>`;

  window.ART = { street, townThumb, C, city, station, shopFront, interior, jordan, doorPanel, burgerThumb, hotelThumb, cheer, FOOD,
    hotelStreet, hotelFront, lobby, HOTEL_ICONS };
})();
