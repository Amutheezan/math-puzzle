// The seasons of the web app: a theme for every month and for New Year, Christmas, Diwali and Thanksgiving, each with
// three challenges. The same themes, dates and goals as the Desktop Widgets card (src/DesktopWidgetsMathSeason.cs,
// src/SeasonalIcons.cs and SEASONS in src/DesktopWidgetsPage.cs): change them together.
'use strict';

const Season = (() => {
  const T = {
    tag: (month, season) => month + ' · ' + season, seasons: ['Winter', 'Spring', 'Summer', 'Autumn'],
    holidays: ['New Year', 'Christmas', 'Diwali', 'Thanksgiving'], challenges: 'Season challenges',
    left: n => n === 1 ? 'Last day' : n + ' days left', done: 'Done',
    goals: {
      pass: n => 'Pass ' + n + ' days', days: n => 'Finish ' + n + ' daily quizzes', run: n => 'Pass ' + n + ' days in a row',
      right: n => 'Get ' + n + ' answers right', hard: n => 'Get ' + n + ' hard answers right',
      clean: n => 'Finish ' + n + ' quizzes with no time over', easy: n => 'All easy ones right on ' + n + ' days'
    }
  };

  const SHAPE = {
    flake: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.5L12 6l3-2.5M9 20.5L12 18l3 2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    heart: '<path d="M12 21C5 16 2 12.500 2 8.500 2 5.500 4.300 3.500 7 3.500c2 0 3.800 1.100 5 3 1.200-1.900 3-3 5-3 2.700 0 5 2 5 5 0 4-3 7.500-10 12.500z"/>',
    sprout: '<path d="M11 22v-8C6 14.500 3 11.500 3 6c5-.500 8.500 2 9 6 .500-5 4-8 9-7.500 0 6-3.500 9-8 9.500v8z"/>',
    drop: '<path d="M12 2c4 6 7 9.500 7 13.500a7 7 0 0 1-14 0C5 11.500 8 8 12 2z"/>',
    blossom: '<g><circle cx="12" cy="5.500" r="4.300"/><circle cx="18.200" cy="10" r="4.300"/><circle cx="15.800" cy="17.300" r="4.300"/><circle cx="8.200" cy="17.300" r="4.300"/><circle cx="5.800" cy="10" r="4.300"/></g><circle cx="12" cy="12" r="3" fill="#ffe066"/>',
    petal: '<path d="M12 2c6 4 8 10 4 17-1.500 2.500-6.500 2.500-8 0C4 12 6 6 12 2z"/>',
    sun: '<circle cx="12" cy="12" r="5.500"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.200 4.200l2.100 2.100M17.700 17.700l2.100 2.100M4.200 19.800l2.100-2.100M17.700 6.300l2.100-2.100" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    wave: '<path d="M2 8q2.500-3.500 5 0t5 0 5 0 5 0M2 14q2.500-3.500 5 0t5 0 5 0 5 0M2 20q2.500-3.500 5 0t5 0 5 0 5 0" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round"/>',
    bubble: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9" r="2"/>',
    lantern: '<path d="M12 1v3" stroke="currentColor" stroke-width="2"/><rect x="8" y="4" width="8" height="2.500" rx="1"/><ellipse cx="12" cy="13" rx="7" ry="6.500"/><rect x="8" y="19.500" width="8" height="2.500" rx="1"/><ellipse cx="12" cy="13" rx="2.500" ry="4" fill="#fff3b0"/>',
    glow: '<circle cx="12" cy="12" r="10" opacity=".3"/><circle cx="12" cy="12" r="4.500"/>',
    apple: '<path d="M12 8c3-3 9-1.500 9 4.500 0 5-3.500 9.500-6 9.500-1.300 0-1.800-.800-3-.800s-1.700.800-3 .800c-2.500 0-6-4.500-6-9.500C3 6.500 9 5 12 8z"/><path d="M12 8c0-3 1-5 3.500-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    pumpkin: '<path d="M12 7c-1.500-1-3-1-4.500-.500C4 7 2 10 2 14s2.500 7.500 5.500 7.500c1.500 0 2.500-.500 4.500-.500s3 .500 4.500.500c3 0 5.500-3.500 5.500-7.500s-2-7-5.500-7.500C15 6 13.500 6 12 7z"/><path d="M12 7c0-2.500 1-4 3-5" fill="none" stroke="#4a9c4a" stroke-width="2.500" stroke-linecap="round"/><path d="M7 12l2.500-2 1 3zM17 12l-2.500-2-1 3zM7 16c3 3 7 3 10 0l-2.500.800-1.200-1-1.300 1.200-1.300-1.200-1.200 1z" fill="#2a1500"/>',
    leaf: '<path d="M12 1.500l2.200 4.300 2.800-1.300-1 6 3.500-2.800.800 2.300 3.200-.500-2 5 1.500 1.500-6 3.500.500 2.500-4.800-.800V23h-1.400v-1.800L6.500 22l.500-2.500L1 16l1.500-1.500-2-5 3.200.500.800-2.300L8 10.500l-1-6 2.800 1.300z"/>',
    tree: '<path d="M12 1l6 8h-3l5 7h-3.500l4 5H3.500l4-5H4l5-7H6z"/><rect x="10.500" y="21" width="3" height="3"/>',
    burst: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="12" r="1.800"/>',
    bauble: '<rect x="9.500" y="3.500" width="5" height="4" rx="1"/><path d="M12 3.500V1" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="15" r="8.500"/><path d="M4 13q4 3 8 0t8 0" fill="none" stroke="#fff" stroke-width="1.800"/>',
    diya: '<path d="M2 13c3 1.500 17 1.500 20 0-1 6-5 9-10 9s-9-3-10-9z"/><path d="M12 1.500c3 3.500 4 5.500 2.800 7.600a3.200 3.200 0 0 1-5.600 0C8 7 9 5 12 1.500z" fill="#ffb52e"/><path d="M12 5.500c1.200 1.600 1.600 2.600 1 3.500a1.200 1.200 0 0 1-2 0c-.600-.900-.200-1.900 1-3.500z" fill="#fff3b0"/>',
    star: '<path d="M12 2l3 6.500 7 .800-5.200 4.800 1.400 7L12 17.500 5.800 21.100l1.400-7L2 9.300l7-.800z"/>'
  };
  const GOAL_ICON = {
    pass: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5-6"/>',
    days: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15.500l2 2 4-4"/>',
    run: '<path d="M12 21a6 6 0 0 1-6-6c0-4 4-6 5-12 4 3 7 7 7 12a6 6 0 0 1-6 6zM12 21c-1.700 0-3-1.300-3-3 0-2 2-3 3-5 1 2 3 3 3 5 0 1.700-1.300 3-3 3z"/>',
    right: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".800"/>',
    hard: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    clean: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2.500h6"/>',
    easy: '<path d="M12 3.500l2.600 5.500 6 .700-4.500 4.100 1.200 5.900-5.300-3-5.300 3 1.200-5.900L3.400 9.700l6-.700z"/>'
  };

  // key, dark colours, light colours, bright accent, deep accent, emblem, what drifts, rises, the three goals and their names
  const theme = (key, d, l, a, k, e, p, rise, goals, names) => ({ key, d, l, a, k, e, p, rise, goals: goals.split(' '), names });
  // January to December, then the four holidays.
  const THEMES = [
    theme('january', ['#0f2547', '#1c4a72'], ['#f2f9ff', '#d3e9fb'], '#8fd8ff', '#0b5e8c', 'flake', 'flake', false, 'days:20 clean:10 run:7', ['Fresh start', 'Ice cool', 'Snowball']),
    theme('february', ['#3a1033', '#6a1f45'], ['#fff3f6', '#ffdbe6'], '#ff92b4', '#a8174f', 'heart', 'heart', false, 'right:100 pass:14 easy:8', ['Sweet sums', 'Heart of it', 'Cupid’s aim']),
    theme('march', ['#0d2e22', '#1f5236'], ['#f3fcf1', '#d8f2d4'], '#8fe39a', '#1b6b34', 'sprout', 'petal', false, 'days:20 run:7 hard:20', ['First shoots', 'Growing streak', 'Green thumb']),
    theme('april', ['#0b2c38', '#17505c'], ['#f0fbfd', '#d2eff4'], '#6fe0e8', '#0a626e', 'drop', 'drop', false, 'right:120 days:22 run:7', ['April showers', 'Rain or shine', 'Rainbow run']),
    theme('may', ['#2f1640', '#5c2a5e'], ['#fff4fb', '#fbdcf0'], '#ffa6dd', '#93206e', 'blossom', 'petal', false, 'pass:15 easy:10 right:120', ['In bloom', 'Full blossom', 'Busy bee']),
    theme('june', ['#33200a', '#5e3d0c'], ['#fffbea', '#ffeeb8'], '#ffd24d', '#7d5200', 'sun', 'glow', true, 'run:10 pass:15 clean:12', ['Long days', 'Sunny side', 'Beat the heat']),
    theme('july', ['#062a45', '#0a5266'], ['#eefaff', '#cdeefa'], '#5fd6ff', '#075f85', 'wave', 'bubble', true, 'run:7 hard:20 right:120', ['Surf the streak', 'Deep dive', 'Beach count']),
    theme('august', ['#2b1240', '#6b2a35'], ['#fff5ee', '#ffdfd0'], '#ffa86b', '#98400c', 'lantern', 'glow', true, 'right:120 clean:12 pass:18', ['Firefly hunt', 'Cool head', 'Summer finale']),
    theme('september', ['#2a2408', '#4c3d12'], ['#fcf9e8', '#f1e9bd'], '#e6cf4f', '#6b5800', 'apple', 'leaf', false, 'days:22 easy:10 run:10', ['Back to school', 'Top of class', 'Apple a day']),
    theme('october', ['#1f0f35', '#552408'], ['#fff5e9', '#ffdfb8'], '#ff9d3c', '#924300', 'pumpkin', 'leaf', false, 'pass:15 hard:20 clean:12', ['Pumpkin patch', 'Brain teaser', 'No tricks']),
    theme('november', ['#33150c', '#5f2c10'], ['#fff4ec', '#fbdcc4'], '#ff9a62', '#963a0c', 'leaf', 'leaf', false, 'right:120 run:7 pass:15', ['Leaf pile', 'Harvest week', 'Steady fall']),
    theme('december', ['#08262b', '#143f4d'], ['#f1fbf8', '#d2eee9'], '#86e6cf', '#0d6355', 'tree', 'flake', false, 'run:10 days:24 hard:20', ['Evergreen', 'Snowed in', 'Warm wits']),
    theme('new-year', ['#0b0f2e', '#2c1a55'], ['#f5f4ff', '#dfdcfb'], '#ffd76a', '#4b35a8', 'burst', 'star', true, 'days:4 run:3 right:25', ['Opening night', 'Resolution', 'Countdown']),
    theme('christmas', ['#0c2f1f', '#541420'], ['#f2faf3', '#fbdfe0'], '#ff8f8f', '#a1182b', 'bauble', 'flake', false, 'right:45 run:5 pass:7', ['Advent of answers', 'Merry streak', 'Gift wrap']),
    theme('diwali', ['#24093f', '#5a2400'], ['#fff8e8', '#ffe3c2'], '#ffbf3d', '#8a3f00', 'diya', 'star', true, 'days:5 pass:3 hard:5', ['Row of lamps', 'Bright mind', 'Sparkler']),
    theme('thanksgiving', ['#301b0a', '#573012'], ['#fff6e8', '#f8e2be'], '#ffb45c', '#8a4a07', 'pumpkin', 'leaf', false, 'pass:6 right:40 run:4', ['Second helping', 'Full table', 'Gratitude run'])
  ];

  // The US observance dates of Diwali; a year not listed has no Diwali theme rather than a guessed one.
  const DIWALI = { 2026: [10, 8], 2027: [9, 28], 2028: [9, 17], 2029: [10, 5], 2030: [9, 25] };
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const between = (a, b) => Math.round((b - a) / 86400000);
  function holiday(day) {
    const m = day.getMonth() + 1, n = day.getDate(), y = day.getFullYear();
    if (m === 12 && n >= 29 || m === 1 && n <= 3) return 'new-year';
    if (m === 12 && n >= 18) return 'christmas';
    if (DIWALI[y] && Math.abs(between(new Date(y, DIWALI[y][0], DIWALI[y][1]), day)) <= 2) return 'diwali';
    const thanksgiving = new Date(y, 10, 1 + (4 - new Date(y, 10, 1).getDay() + 7) % 7 + 21);
    const from = between(thanksgiving, day);
    return from >= -7 && from <= 2 ? 'thanksgiving' : null;
  }

  // The theme of a day with its challenges. read(date) gives a day's { right, hard, complete, passed, clean, easy } or null.
  function of(now, read) {
    const day = plus(now, 0), h = holiday(day);
    const theme = h ? THEMES.find(t => t.key === h) : THEMES[day.getMonth()];
    let first, last;
    if (h) {
      for (first = day; holiday(plus(first, -1)) === h; first = plus(first, -1)) {}
      for (last = day; holiday(plus(last, 1)) === h; last = plus(last, 1)) {}
    } else { first = new Date(day.getFullYear(), day.getMonth(), 1); last = new Date(day.getFullYear(), day.getMonth() + 1, 0); }
    const days = [];
    for (let d = first; d <= day; d = plus(d, 1)) days.push(read(d));
    const challenges = theme.goals.map((goal, i) => {
      const kind = goal.split(':')[0], need = +goal.split(':')[1];
      let count = 0, run = 0, best = 0;
      for (const r of days) {
        if (!r) { run = 0; continue; }
        run = r.passed ? run + 1 : 0; best = Math.max(best, run);
        if (kind === 'right' || kind === 'hard') count += r[kind];
        else if (kind === 'pass') count += r.passed ? 1 : 0;
        else if (kind === 'days') count += r.complete ? 1 : 0;
        else if (kind !== 'run') count += r[kind] ? 1 : 0;
      }
      const have = Math.min(need, kind === 'run' ? best : count);
      return { kind, name: theme.names[i], goal: T.goals[kind](need), have, need, done: have >= need };
    });
    const tag = h ? T.holidays[THEMES.indexOf(theme) - 12]
      : T.tag(day.toLocaleDateString(undefined, { month: 'long' }), T.seasons[Math.floor((day.getMonth() + 1) % 12 / 3)]);
    return { theme, tag, left: T.left(between(day, last) + 1), challenges };
  }

  const parse = markup => { const t = document.createElement('template'); t.innerHTML = markup; return t.content.firstChild; };
  const emblem = (name, cls) => parse('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + SHAPE[name] + '</svg>');
  const make = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };

  // The colours of the page and the pieces drifting behind it. Colours are set from the script: the page allows no inline styles.
  let worn = '';
  function wear(now) {
    if (worn === now.theme.key) return;
    worn = now.theme.key;
    const t = now.theme, root = document.documentElement;
    [['--d1', t.d[0]], ['--d2', t.d[1]], ['--l1', t.l[0]], ['--l2', t.l[1]], ['--sa', t.a], ['--sk', t.k]].forEach(p => root.style.setProperty(p[0], p[1]));
    root.classList.add('season');
    const sky = document.getElementById('sky');
    sky.className = t.rise ? 'rise' : '';
    // left %, top %, size rem, seconds for one pass
    sky.replaceChildren(...[[4, 62, 1, 21], [17, 18, .75, 29], [33, 82, 1.25, 24], [48, 8, .875, 33], [64, 54, .75, 19], [79, 30, 1.375, 27], [91, 72, 1, 23]].map((p, i) => {
      const lane = make('i'), piece = emblem(t.p);
      lane.style.left = p[0] + '%'; lane.style.animationDuration = p[3] + 's'; lane.style.animationDelay = -i * 4.3 + 's';
      piece.style.top = p[1] + '%'; piece.style.width = piece.style.height = p[2] + 'rem';
      lane.append(piece);
      return lane;
    }));
  }

  // The season's card: its emblem and name, then the three challenges with their progress.
  function card(now) {
    const box = make('section', undefined, 'card season-card'), head = make('div', undefined, 'season-head'), name = make('div');
    name.append(make('h2', now.tag), make('p', T.challenges + '  ·  ' + now.left, 'muted'));
    head.append(emblem(now.theme.e, 'emblem'), name);
    box.append(head, ...now.challenges.map(c => {
      const row = make('div', undefined, 'goal' + (c.done ? ' done' : '')), badge = make('span', undefined, 'badge'), words = make('div'), top = make('div', undefined, 'row');
      badge.append(c.done ? emblem(now.theme.e) : parse('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + GOAL_ICON[c.kind] + '</svg>'));
      top.append(make('b', c.name), make('span', c.done ? '✓ ' + T.done : c.have + '/' + c.need));
      const bar = make('progress');
      bar.max = c.need; bar.value = c.have; bar.setAttribute('aria-label', c.name);
      words.append(top, make('p', c.goal, 'muted'), bar);
      row.append(badge, words);
      return row;
    }));
    return box;
  }

  return { of, wear, card, emblem };
})();
