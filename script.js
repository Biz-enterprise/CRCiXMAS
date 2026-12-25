/* CRCi Christmas. Edit the messages in the lists below; edit photos in photos.js */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = window.CRCI_PHOTOS || [], SLOTS = window.CRCI_SLOTS || {};
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const list = key => (SLOTS[key] || []).map(id => byId[id]).filter(Boolean);
const thumb = p => p.src;
const img = p => make('img', { src: thumb(p), alt: p.caption, loading: 'lazy', width: p.w, height: p.h, onerror() { this.alt = 'Photo unavailable'; } });

/* ---------- MESSAGES ---------- */
const PEOPLE = [
  ['🌟','Our Amazing Members','You are the steady flame. You keep showing up, keep the idea alive and make newcomers feel they have always belonged.','#8d1026'],
  ['🤲','Our Dedicated Volunteers','You give what cannot be bought back: your time. Every hour you shared told a child, “you are worth it.”','#14684a'],
  ['💡','Our Wonderful Facilitators','You turn a quiet group into a lively one. Your patience gives shy voices the courage to speak.','#1d3a7a'],
  ['🍎','Our Teachers','Long after a session ends, you are still there, encouraging one more page and one more try. Thank you.','#8a4b08'],
  ['🧭','Our Coordinators and Leadership','You plan, call, check and carry. When the day runs smoothly, it is because you worried about it first.','#4d2577'],
  ['🏡','Our Parents and Guardians','You trusted us with your treasure. Your encouragement at home is where every reader grows.','#0c6470'],
  ['🎁','Our Supporters and Partners','You opened doors, shared resources and believed in the work. Your kindness reaches a child you may never meet.','#7a1550'],
  ['🎬','Everyone Behind the Scenes','Balloons tied, chairs arranged, photos taken, water passed round. Nothing here happened by itself. We see you.','#33454f']];
const NOTES = [
  ['To our students','Your curiosity is the best light in the room.'],['To our volunteers','You chose to come. That choice changed the day.'],
  ['To our facilitators','Thank you for listening as much as you teach.'],['To our members','Family is built one gathering at a time. Thank you for building ours.'],
  ['To our teachers','You plant seeds you may not see bloom. They do.'],['To our supporters','Your generosity turns plans into afternoons to remember.'],
  ['To the whole CRCi family','Together we are louder, warmer and braver.'],['To a new reader','One page today is a wonderful start.']];
const ORNAMENTS = ['You make a difference.','Thank you for showing up.','Every child deserves a chance to shine.','Your contribution matters.','Thank you for the memories.','Keep dreaming and keep reading.','Your kindness was noticed.','Somebody is braver because of you.','There is always a seat for you here.'];
const SURPRISES = ['🌟 You found the star! Wish for something good for a friend today.','📚 Secret book! Tell someone about a story you love.','❄️ Lucky snowflake! Give yourself credit for how far you have come.'];
const DOORS = [['💭','Imagine','A story lets a reader visit places they have never seen.'],['❓','Wonder','Every page can start a new question, and questions start learning.'],['🗣️','Speak','Reading aloud and sharing ideas help confidence grow.'],['🌱','Grow','Reading is a habit that can last a lifetime.']];
const QUIZ = [ // [question, options, index of correct option, explanation]
  ['What does CRCi stand for?',['Children Reading for a Change initiative','Community Resource Centre initiative','Child Rights Care institute'],0,'Reading is right there in the name.'],
  ['In which year was CRCi officially registered?',['2012','2018','2022'],1,'April 2018, with the Corporate Affairs Commission.'],
  ['What is CRCi’s community reading campaign called?',['Open-Book','Story Night','Page Parade'],0,'Open-Book brings books and encouragement into communities.'],
  ['Which three words appear on the CRCi banner?',['Faith, Hope, Charity','Creativity, Excellence, Humanity','Read, Write, Count'],1,'Creativity, Excellence, Humanity.'],
  ['Who are at the heart of the mission?',['The banners','The children','The snacks'],1,'Always the children.'],
  ['With which bar association branch did CRCi launch a Rivers State campaign in 2026?',['Degema','Ikeja','Enugu'],0,'The Nigerian Bar Association, Degema branch, with FIDA.']];

/* ---------- LOADER & INTRO ---------- */
const loader = $('#loader'), intro = $('#intro');
const ready = () => loader.classList.add('done');
addEventListener('load', ready); setTimeout(ready, 1800);
const behind = $$('body > header, body > main, body > footer');
document.body.classList.add('lock'); behind.forEach(e => e.inert = true);
function closeIntro() {
  if (intro.classList.contains('gone')) return;
  intro.classList.add('gone'); document.body.classList.remove('lock'); behind.forEach(e => e.inert = false);
  setTimeout(() => intro.hidden = true, calm ? 0 : 700);
}
$('#skip').onclick = closeIntro;
addEventListener('keydown', e => { if (e.key === 'Escape' && !intro.hidden) closeIntro(); });
$('#openSurprise').onclick = () => {
  ['.intro-tree', '#introTitle', '.sub', '#introMsg', '#openSurprise'].forEach(s => $(s, intro).hidden = true);
  $('#introGreet').hidden = false; intro.scrollTop = 0; burst(innerWidth / 2, innerHeight / 3, 140);
  setTimeout(closeIntro, calm ? 1500 : 2800);
};

/* ---------- SNOW, SPARKLES, CONFETTI ---------- */
const cv = $('#fx'), cx = cv.getContext('2d'); let W, H, bits = [];
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
size(); addEventListener('resize', size);
const rnd = (a, b) => a + Math.random() * (b - a);
const flakes = calm ? [] : Array.from({ length: innerWidth < 700 ? 35 : 80 }, (_, i) => ({ x: rnd(0, innerWidth), y: rnd(0, innerHeight), r: rnd(1, 3), v: rnd(.3, 1.1), c: i % 6 ? '#ffffffcc' : '#ffd873cc' }));
function burst(x, y, n = 80) {
  if (calm) return;
  for (let i = 0; i < n; i++) bits.push({ x, y, vx: rnd(-6, 6), vy: rnd(-10, 2), r: rnd(3, 7), life: rnd(60, 120), c: ['#e8cf8e', '#c3213b', '#17805a', '#fff'][i % 4] });
}
if (!calm) (function loop(t) {
  cx.clearRect(0, 0, W, H);
  for (const f of flakes) { f.y += f.v; f.x += Math.sin((t || 0) / 900 + f.r * 9) * .3; if (f.y > H) { f.y = -5; f.x = rnd(0, W); } cx.fillStyle = f.c; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill(); }
  bits = bits.filter(b => b.life-- > 0);
  for (const b of bits) { b.vy += .25; b.vx *= .98; b.x += b.vx; b.y += b.vy; cx.fillStyle = b.c; cx.fillRect(b.x, b.y, b.r, b.r * .7); }
  requestAnimationFrame(loop);
})();
if (!calm && matchMedia('(pointer: fine)').matches) { let last = 0; addEventListener('pointermove', e => { if (e.timeStamp - last > 90) { last = e.timeStamp; bits.push({ x: e.clientX, y: e.clientY, vx: rnd(-1, 1), vy: 0, r: 4, life: 25, c: '#e8cf8e' }); } }); }

/* ---------- LIGHTS & TREES ---------- */
$$('.lights').forEach(el => { for (let i = 0; i < 14; i++) el.append(make('i', { style: `--c:${['#ff5964', '#ffd873', '#46d99a', '#6fb6ff'][i % 4]};--d:${i % 5 * .3}s` })); });
function treeSVG(big) {
  const bulbs = [[150,80],[125,125],[180,140],[100,190],[160,185],[215,200],[80,255],[140,245],[200,265],[245,270],[60,310],[120,305],[230,320]]
    .map(([x, y], i) => `<circle class="bulb" style="--d:${i % 4 * .25}s" cx="${x}" cy="${y}" r="4" fill="${['#ffe9a8', '#ff8a8a', '#9be8ff'][i % 3]}"/>`).join('');
  let orns = '';
  if (big) {
    [[150,105],[122,160],[185,165],[150,215],[95,235],[212,240],[75,300],[165,295],[238,298]].forEach(([x, y], i) =>
      orns += `<g class="orn" role="button" tabindex="0" aria-label="Ornament ${i + 1}" data-i="${i}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/><circle class="ball" cx="${x}" cy="${y}" r="12" fill="${['#c3213b', '#e8b84a', '#3d6fd1'][i % 3]}"/></g>`);
    [['⭐',150,30,'Tree-top star'],['📕',112,278,'Something tucked in the branches'],['❄️',275,120,'A lone snowflake']].forEach(([s, x, y, l], i) =>
      orns += `<g class="orn" role="button" tabindex="0" aria-label="${l}" data-s="${i}"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="${i ? 22 : 38}">${s}</text></g>`);
  }
  return `<svg viewBox="0 0 300 390"><rect x="132" y="330" width="36" height="42" fill="#6b4320"/>
  <path d="M150 140 L278 340 Q150 362 22 340Z" fill="#0f5a3d"/><path d="M150 85 L245 260 Q150 280 55 260Z" fill="#17805a"/><path d="M150 40 L215 170 Q150 188 85 170Z" fill="#1e9a6c"/>
  <path d="M95 205 Q160 235 215 195 M65 285 Q160 325 240 262" fill="none" stroke="#e8cf8e" stroke-width="3"/>
  ${bulbs}${big ? orns : '<text x="150" y="55" text-anchor="middle" font-size="42" fill="#ffd873">★</text>'}
  <path d="M110 372 q20 -12 40 0 q20 -12 40 0 v14 q-20 -10 -40 2 q-20 -12 -40 -2z" fill="#fbf4e4"/></svg>`;
}
$$('[data-tree]').forEach(el => el.innerHTML = treeSVG(el.dataset.tree === 'big'));
let next = 0; const found = new Set();
$$('.big-tree .orn').forEach(o => {
  const act = () => {
    const s = o.dataset.s;
    if (s !== undefined) { found.add(s); $('#treeMsg').textContent = SURPRISES[s]; $('#found').textContent = `Surprises found: ${found.size} of 3`; }
    else { $('#treeMsg').textContent = ORNAMENTS[+o.dataset.i % ORNAMENTS.length]; }
    const r = o.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, s !== undefined ? 70 : 18);
  };
  o.onclick = act; o.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } };
});

/* ---------- LIGHTBOX ---------- */
const lb = $('#lightbox'), stage = $('.stage', lb), big = $('img', stage); let set = [], at = 0, opener;
function show(i) {
  at = (i + set.length) % set.length; const p = set[at];
  stage.classList.remove('zoomed'); $('.zoom', lb).setAttribute('aria-pressed', 'false');
  big.src = p.src; big.alt = p.caption; $('figcaption', lb).textContent = `${p.caption} · ${at + 1} of ${set.length}`;
}
function openBox(items, i, from) { set = items; opener = from; lb.hidden = false; document.body.classList.add('lock'); behind.forEach(e => e.inert = true); show(i); $('.x', lb).focus(); }
function closeBox() { lb.hidden = true; document.body.classList.remove('lock'); behind.forEach(e => e.inert = false); opener?.focus(); }
$('.x', lb).onclick = closeBox; $('.prev', lb).onclick = () => show(at - 1); $('.next', lb).onclick = () => show(at + 1);
const zoom = () => { const z = stage.classList.toggle('zoomed'); $('.zoom', lb).setAttribute('aria-pressed', z); if (z) stage.scrollTo((stage.scrollWidth - stage.clientWidth) / 2, (stage.scrollHeight - stage.clientHeight) / 2); };
$('.zoom', lb).onclick = zoom; big.ondblclick = zoom;
addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') closeBox(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
let sx = null, sy = 0;
stage.addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
stage.addEventListener('touchend', e => { if (sx === null || stage.classList.contains('zoomed')) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1)); });

/* ---------- GALLERIES ---------- */
function tile(items, i, caption) {
  const b = make('button', { type: 'button' }); b.setAttribute('aria-label', 'View photo: ' + items[i].caption); b.append(img(items[i]));
  if (caption) b.append(make('span', { textContent: items[i].caption }));
  b.onclick = () => openBox(items, i, b); return b;
}
for (const key of ['students', 'faces']) { const items = list(key); items.forEach((_, i) => $(`[data-gallery=${key}]`).append(tile(items, i, key === 'faces'))); }
list('story').forEach((p, i) => $$('#story li')[i]?.prepend(img(p)));
$$('[data-scroll]').forEach(b => b.onclick = () => $('.strip').scrollBy({ left: b.dataset.scroll * 340, behavior: calm ? 'auto' : 'smooth' }));
list('smiles').forEach((p, i, items) => {
  const b = tile(items, i, true); b.style.setProperty('--r', `${[-2.5, 2, -1.5, 2.5, -2, 1.5][i % 6]}deg`);
  const open = b.onclick; let armed = false;
  b.onclick = () => { if (armed) { armed = false; open(); return; } armed = true; b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle'); burst(b.getBoundingClientRect().x + 100, b.getBoundingClientRect().y + 80, 25); };
  $('#polaroids').append(b);
});
const CATS = [['all','All'],['together','Team moments'],['create','Student activities'],['gathering','Under the trees'],['voices','On the mic'],['smiles','Faces and good times'],['awards','Awards']];
let cat = 'all', limit = 12;
function paint() {
  const items = P.filter(p => cat === 'all' || p.cat === cat);
  if (cat === 'all') items.sort((a, b) => (b.cat === 'together') - (a.cat === 'together'));
  $('#masonry').replaceChildren(...items.slice(0, limit).map((_, i) => tile(items, i)));
  $('#more').hidden = items.length <= limit;
}
CATS.filter(([k]) => k === 'all' || P.some(p => p.cat === k)).forEach(([k, label]) => {
  const b = make('button', { textContent: label }); b.setAttribute('aria-pressed', k === cat);
  b.onclick = () => { cat = k; limit = 12; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); };
  $('#filters').append(b);
});
$('#more').onclick = () => { limit += 12; paint(); };
paint();

const daily = list('daily'); let day = daily.length ? Math.floor(Date.now() / 864e5) % daily.length : 0;
function memory() { const p = daily[day]; if (!p) return; $('#dailyImg').src = p.src; $('#dailyImg').alt = p.caption; $('#dailyCap').textContent = p.caption; }
memory();
$('#another').onclick = () => { day = (day + 1) % daily.length; $('#dailyImg').classList.add('fade'); setTimeout(() => { memory(); $('#dailyImg').classList.remove('fade'); }, calm ? 0 : 400); };

/* ---------- CARDS, DOORS, NOTES, LETTER, GIFT ---------- */
PEOPLE.forEach(([ico, title, msg, bg]) => {
  const b = make('button', { className: 'card reveal', style: `--bg:${bg}`, innerHTML: `<span class="ico" aria-hidden="true">${ico}</span><b>${title}</b><span class="hint">Tap to open ✉️</span><span class="msg" hidden>${msg}</span>` });
  b.setAttribute('aria-expanded', 'false');
  b.onclick = () => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', open); $('.msg', b).hidden = !open; $('.hint', b).hidden = open; };
  $('#cards').append(b);
});
DOORS.forEach(([ico, word, text]) => {
  const b = make('button', { innerHTML: `${ico}<small>${word}</small>` }); b.setAttribute('aria-pressed', 'false');
  b.onclick = () => { $$('#doors button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#doorText').textContent = text; };
  $('#doors').append(b);
});
NOTES.forEach(([to, msg], i) => {
  const b = make('button', { textContent: to, style: `--bg:${['#ffe1a1', '#ffd0d4', '#cdeedb', '#d3e4ff'][i % 4]};--d:-${i * .7}s` }); b.setAttribute('aria-pressed', 'false');
  b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? msg : to; };
  $('#notes').append(b);
});
$('#envelope').onclick = e => {
  const b = e.currentTarget, open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open); $('#letterText').hidden = !open; $('.hint', b).textContent = open ? 'Tap to close' : 'Tap to open';
};
$('#unwrap').onclick = e => {
  const open = $('#giftBox').classList.toggle('open'); $('#giftMsg').hidden = !open; e.target.textContent = open ? 'Wrap it again' : 'Unwrap your gift';
  if (open) { const r = $('#giftBox').getBoundingClientRect(); burst(r.x + r.width / 2, r.y + 30, 100); }
};

/* ---------- SHARING ---------- */
const siteUrl = () => location.protocol.startsWith('http') ? location.href.split('#')[0] : 'https://crcinitiative.com/';
const greeting = 'Merry Christmas, CRCi Family! 🎄❤️ Come and see our Christmas celebration of love, memories and gratitude:';
const wa = text => 'https://wa.me/?text=' + encodeURIComponent(text);
$('#waSite').href = wa(`${greeting} ${siteUrl()}`);
$('#share').onclick = async e => {
  const data = { title: 'CRCi Christmas', text: greeting, url: siteUrl() };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(`${greeting} ${data.url}`); e.target.textContent = 'Link copied ✓'; }
  } catch (err) { if (err.name !== 'AbortError') open(wa(`${greeting} ${data.url}`), '_blank', 'noopener'); }
};

/* ---------- WISH CARD ---------- */
const card = $('#card'), g = card.getContext('2d'), wish = $('#wish'), logo = new Image();
function draw() {
  const text = wish.value.trim() || 'Your Christmas wish appears here.';
  const bg = g.createLinearGradient(0, 0, 0, 1080); bg.addColorStop(0, '#0f3d2e'); bg.addColorStop(1, '#6d0a1c'); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1080);
  g.strokeStyle = '#e8cf8e'; g.lineWidth = 8; g.strokeRect(40, 40, 1000, 1000); g.lineWidth = 2; g.strokeRect(62, 62, 956, 956);
  g.fillStyle = '#ffffffaa'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc((i * 397) % 940 + 70, (i * 613) % 940 + 70, i % 4 + 2, 0, 7); g.fill(); }
  g.textAlign = 'center'; g.fillStyle = '#e8cf8e'; g.font = '700 76px Fraunces, Georgia, serif'; g.fillText('🎄 A Christmas Wish 🎄', 540, 200);
  g.fillStyle = '#fffdf8'; let size = 58, lines;
  do {
    g.font = `500 ${size}px Fraunces, Georgia, serif`; lines = []; let line = '';
    for (let word of text.split(/\s+/)) {
      while (g.measureText(word).width > 840) { let n = word.length; while (g.measureText(word.slice(0, n)).width > 840) n--; if (line) lines.push(line); line = ''; lines.push(word.slice(0, n)); word = word.slice(n); }
      const t = line ? line + ' ' + word : word; if (g.measureText(t).width > 840) { lines.push(line); line = word; } else line = t;
    }
    lines.push(line); size -= 4;
  } while (lines.length * size * 1.4 > 480 && size > 26);
  lines.forEach((l, i) => g.fillText(l, 540, 520 - (lines.length - 1) * size * .7 + i * size * 1.4));
  if (logo.complete && logo.naturalWidth) g.drawImage(logo, 450, 790, 180, 141);
  g.fillStyle = '#e8cf8e'; g.font = '800 36px Nunito, sans-serif'; g.fillText('CRCi Family · Merry Christmas', 540, 990);
  $('#count').textContent = `${wish.value.length} / 160`;
  $('#waWish').href = wa(`🎄 My Christmas wish: ${wish.value.trim() || 'Merry Christmas!'}\n\n— shared from CRCi Christmas ${siteUrl()}`);
}
logo.onload = draw; logo.src = 'assets/images/logo/crci-logo.png'; wish.oninput = draw; document.fonts?.ready.then(draw); draw();
const toBlob = () => new Promise((ok, no) => { try { card.toBlob(b => b ? ok(b) : no(new Error('no image')), 'image/png'); } catch (e) { no(e); } });
const save = blob => { const a = make('a', { href: URL.createObjectURL(blob), download: 'crci-christmas-wish.png' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const blocked = b => b.textContent = 'Publish the site first, or screenshot the card';
$('#download').onclick = async e => { try { save(await toBlob()); } catch { blocked(e.target); } };
$('#shareCard').onclick = async e => {
  try {
    const blob = await toBlob(), file = new File([blob], 'crci-christmas-wish.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: 'My Christmas wish' });
    else { save(blob); e.target.textContent = 'Saved. Attach it to your message'; }
  } catch (err) { if (err.name !== 'AbortError') blocked(e.target); }
};

/* ---------- QUIZ ---------- */
let q = 0, score = 0; const box = $('#quizBox');
function ask(focus) {
  if (q >= QUIZ.length) {
    box.innerHTML = `<h3>You scored ${score} of ${QUIZ.length}</h3><p>${score === QUIZ.length ? 'Full marks! You truly are CRCi family. 🏆' : score >= 4 ? 'Wonderful! You know us well. 🌟' : 'Every reader learns by trying again. 📚'}</p>`;
    const again = make('button', { className: 'btn gold', textContent: 'Play again' }); again.onclick = () => { q = score = 0; ask(true); }; box.append(again); burst(innerWidth / 2, innerHeight / 2, score >= 4 ? 120 : 40); if (focus) again.focus(); return;
  }
  const [question, opts, right, why] = QUIZ[q];
  box.innerHTML = `<progress max="${QUIZ.length}" value="${q}" aria-label="Quiz progress"></progress><p>Question ${q + 1} of ${QUIZ.length} · Score ${score}</p><h3>${question}</h3><div></div><p class="fb" aria-live="polite"></p>`;
  opts.forEach((o, i) => {
    const b = make('button', { className: 'opt', textContent: o });
    b.onclick = () => {
      $$('.opt', box).forEach((x, j) => { x.disabled = true; if (j === right) x.classList.add('right'); });
      if (i === right) score++; else b.classList.add('wrong');
      $('.fb', box).textContent = (i === right ? '✅ Correct! ' : '❌ Not quite. ') + why;
      const n = make('button', { className: 'btn gold', textContent: q === QUIZ.length - 1 ? 'See my result' : 'Next question' }); n.onclick = () => { q++; ask(true); }; box.append(n); n.focus({ preventScroll: true });
    };
    $('div', box).append(b);
  });
  if (focus) $('.opt', box).focus({ preventScroll: true });
}
ask();

/* ---------- MUSIC: "Silent Night" (public domain) played by the browser itself ---------- */
// To use your own licensed track instead, set this to 'assets/audio/christmas-ambience.mp3'
const AUDIO_FILE = '';
const NOTE = { C4:261.6, D4:293.7, E4:329.6, F4:349.2, G4:392, A4:440, B4:493.9, C5:523.3, D5:587.3, E5:659.3, F5:698.5 };
const TUNE = 'G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:5'.split(' ').map(s => s.split(':'));
let ac, master, timer, player;
function playTune() {
  let t = ac.currentTime + .1;
  for (const [n, d] of TUNE) {
    const o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.value = NOTE[n];
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.16, t + .03); v.gain.exponentialRampToValueAtTime(.001, t + d * .55 + .3);
    o.connect(v).connect(master); o.start(t); o.stop(t + d * .55 + .35); t += d * .55;
  }
  timer = setTimeout(playTune, (t - ac.currentTime + 2) * 1000);
}
const soundBtn = $('#sound');
function label(on) { soundBtn.setAttribute('aria-pressed', on); soundBtn.textContent = on ? '🔊 Music on' : '🔇 Music off'; }
function stop() { clearTimeout(timer); player?.pause(); ac?.close(); ac = null; label(false); }
function synth() { const A = window.AudioContext || window.webkitAudioContext; if (!A) { soundBtn.textContent = 'Sound unavailable'; return; } ac = new A(); master = ac.createGain(); master.connect(ac.destination); playTune(); label(true); }
soundBtn.onclick = () => {
  if (soundBtn.getAttribute('aria-pressed') === 'true') return stop();
  if (!AUDIO_FILE) return synth();
  player ||= Object.assign(new Audio(AUDIO_FILE), { loop: true });
  player.play().then(() => label(true), synth);
};

/* ---------- SCROLL, NAV ---------- */
const menu = $('#menuBtn'), nav = $('#nav');
const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const hero = $('#heroImg');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  $('#toTop').classList.toggle('show', scrollY > 700);
  if (!calm && scrollY < innerHeight) hero.style.objectPosition = `50% ${60 - scrollY / 25}%`;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
$('#toTop').onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.id === 'merry') burst(innerWidth / 2, innerHeight / 2, 130); } }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));
} else $$('.reveal').forEach(el => el.classList.add('in'));
})();
