{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// ---------- Yard illustration ----------
function yard(neat, uid, house = true) {
  let s = 17;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  let lawn = '', extra = '';
  if (neat) {
    for (let i = -4; i < 14; i++) lawn += `<path d="M${i * 60} 400 L${i * 60 + 160} 282 L${i * 60 + 190} 282 L${i * 60 + 30} 400Z" fill="#5ea63c" opacity=".55"/>`;
    extra = `<path d="M20 316 Q60 300 110 312 Q150 300 196 314 L196 336 Q110 326 20 340Z" fill="#6b4226"/>`;
    const fl = ['#ff7eb6', '#ffc93c', '#ffffff', '#ff7eb6', '#ffc93c', '#c18bff', '#ffffff', '#ffc93c'];
    fl.forEach((c, i) => extra += `<g transform="translate(${34 + i * 21} ${312 - (i % 2) * 6})"><path d="M0 0 v14" stroke="#2f7d3e" stroke-width="3"/><circle r="7" fill="${c}"/><circle r="2.5" fill="#8a4b00"/></g>`);
  } else {
    for (let i = 0; i < 170; i++) {
      const x = r() * 600, y = 290 + r() * 115, h = 14 + r() * 26;
      lawn += `<path d="M${x} ${y} q${(r() - .5) * 10} ${-h / 2} ${(r() - .5) * 16} ${-h}" stroke="${r() > .5 ? '#7d8f3a' : '#5d7a2e'}" stroke-width="3" fill="none"/>`;
    }
    for (let i = 0; i < 5; i++) lawn += `<ellipse cx="${60 + r() * 480}" cy="${320 + r() * 70}" rx="${28 + r() * 30}" ry="${8 + r() * 6}" fill="#b49a5a" opacity=".75"/>`;
    for (let i = 0; i < 6; i++) { const x = 40 + r() * 520, y = 310 + r() * 80; lawn += `<circle cx="${x}" cy="${y}" r="5" fill="#f5e14a"/><circle cx="${x}" cy="${y}" r="2" fill="#c9a400"/>`; }
    extra = `<path d="M20 330 Q110 318 196 330" stroke="#6b5a32" stroke-width="10" fill="none" opacity=".4"/>`;
  }
  const hedge = neat
    ? [0, 1, 2].map(i => `<ellipse cx="${330 + i * 70}" cy="300" rx="38" ry="28" fill="#2f7d3e"/><ellipse cx="${322 + i * 70}" cy="290" rx="24" ry="14" fill="#4b9c57"/>`).join('')
    : `<path d="M286 312 q6 -60 30 -40 q10 -40 34 -12 q16 -46 40 -6 q20 -40 38 4 q24 -36 36 6 q30 -20 30 48Z" fill="#3c6e34"/><path d="M300 300 l-8 -30 M350 280 l4 -34 M420 286 l14 -30 M470 296 l20 -24" stroke="#3c6e34" stroke-width="5"/>`;
  return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${neat ? 'A tidy front yard with a striped lawn, trimmed hedges and a flower bed' : 'An overgrown front yard with long grass, weeds and untrimmed hedges'}">
    <defs><linearGradient id="sky${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf2"/><stop offset="1" stop-color="#eef8fb"/></linearGradient></defs>
    <rect width="600" height="400" fill="url(#sky${uid})"/>
    <circle cx="110" cy="70" r="30" fill="#fff3c0"/>
    <path d="M0 250 Q150 200 300 236 T600 224 V300 H0Z" fill="#a8cf8e"/>
    ${house ? `<rect x="300" y="130" width="230" height="160" fill="#f6efe2"/>
    <rect x="470" y="130" width="60" height="160" fill="#e6dccb"/>
    <path d="M280 136 L415 54 L550 136Z" fill="#7a3f25"/><path d="M415 54 L550 136 H470Z" fill="#5e2e1a"/>
    <rect x="392" y="200" width="44" height="90" rx="4" fill="#1e5a36"/><circle cx="428" cy="248" r="3" fill="#ffc93c"/>
    <rect x="322" y="170" width="50" height="46" fill="#cfe9f5" stroke="#fff" stroke-width="6"/>
    <rect x="456" y="170" width="50" height="46" fill="#cfe9f5" stroke="#fff" stroke-width="6"/>` : ''}
    <rect y="282" width="600" height="118" fill="${neat ? '#79c152' : '#93a04e'}"/>
    ${lawn}
    <path d="M394 290 L436 290 L470 400 L360 400Z" fill="${neat ? '#e8e0d0' : '#cbbf9f'}"/>
    ${neat ? '<path d="M380 330 H452 M372 362 H460" stroke="#cfc4ae" stroke-width="3"/>' : '<path d="M400 320 l-6 -10 M440 350 l8 -12 M380 380 l-8 -10 M456 372 l10 -12" stroke="#5d7a2e" stroke-width="4"/>'}
    ${hedge}
    <rect x="106" y="160" width="20" height="140" fill="#6b4226"/>
    <path d="M126 160 v140 h-8 v-140Z" fill="#4e2f1a"/>
    <circle cx="116" cy="140" r="70" fill="#2f7d3e"/><circle cx="76" cy="168" r="44" fill="#2f7d3e"/><circle cx="160" cy="170" r="46" fill="#276b34"/>
    <circle cx="96" cy="118" r="34" fill="#4b9c57"/>
    ${extra}
  </svg>`;
}
const heroArt = $('#art');
if (heroArt) heroArt.innerHTML = yard(true, 'h');
const cmp = $('#compare');
if (cmp) {
  cmp.innerHTML = `${yard(true, 'a')}<div class="top">${yard(false, 'b')}</div><div class="handle"></div><span class="lab" style="left:14px">Before</span><span class="lab" style="right:14px">After</span>`;
  const set = () => { const v = $('#baRange').value; cmp.querySelector('.top').style.clipPath = `inset(0 ${100 - v}% 0 0)`; cmp.querySelector('.handle').style.left = v + '%'; };
  $('#baRange').addEventListener('input', set); set();
}

// ---------- Service icons (home) ----------
const ICON = {
  mow:'<rect x="8" y="34" width="40" height="8" rx="4" fill="#79c152"/><path d="M12 34 l4 -12 M20 34 l2 -16 M28 34 l-1 -14 M36 34 l3 -12 M44 34 l-3 -10" stroke="#2f7d3e" stroke-width="3" stroke-linecap="round"/>',
  hedge:'<ellipse cx="28" cy="30" rx="22" ry="16" fill="#2f7d3e"/><ellipse cx="22" cy="24" rx="10" ry="6" fill="#4b9c57"/><rect x="8" y="44" width="40" height="5" rx="2" fill="#6b4226"/>',
  mulch:'<path d="M6 46 Q28 18 50 46Z" fill="#6b4226"/><path d="M14 40 l6 -4 M28 32 l6 2 M36 40 l6 -3" stroke="#8a5a36" stroke-width="3"/>',
  leaf:'<path d="M10 46 Q10 12 46 10 Q46 44 10 46Z" fill="#ffc93c"/><path d="M10 46 L38 18" stroke="#c98a00" stroke-width="3"/>',
  flower:'<path d="M28 30 v20" stroke="#2f7d3e" stroke-width="4"/><g fill="#ff7eb6"><circle cx="28" cy="16" r="8"/><circle cx="18" cy="24" r="8"/><circle cx="38" cy="24" r="8"/><circle cx="22" cy="34" r="7"/><circle cx="34" cy="34" r="7"/></g><circle cx="28" cy="26" r="6" fill="#ffc93c"/>',
  drop:'<path d="M28 8 Q46 30 46 38 A18 18 0 0 1 10 38 Q10 30 28 8Z" fill="#5bb6e6"/><path d="M18 38 a10 10 0 0 0 8 9" stroke="#fff" stroke-width="3" fill="none"/>',
};
const svcEl = $('#services');
if (svcEl) {
  const S = [
    ['mow', 'Lawn care', 'Weekly or every-other-week mowing, edging and blowing, with stripes on request.', 'From $39 a visit'],
    ['hedge', 'Hedges & shrubs', 'Shaping, thinning and clean-up so hedges stay dense and tidy.', 'From $140'],
    ['mulch', 'Mulch & beds', 'Bed edging, weed barrier and a fresh layer of hardwood mulch.', 'From $90'],
    ['leaf', 'Seasonal cleanups', 'Leaves, debris and cut-backs in spring and fall, hauled away.', 'From $150'],
    ['flower', 'Planting design', 'New beds planned around your sun, soil and how much care you want.', 'From $650'],
    ['drop', 'Irrigation checks', 'Sprinkler start-up, repairs and winter shut-off.', 'From $85'],
  ];
  svcEl.innerHTML = S.map(([i, t, d, p]) => `<div class="svc"><svg viewBox="0 0 56 56" aria-hidden="true">${ICON[i]}</svg><h3>${t}</h3><p class="muted">${d}</p><div class="from">${p}</div></div>`).join('');
}

// ---------- Quote calculator ----------
const optsEl = $('#opts');
if (optsEl) {
  const SVC = [
    {id:'mow',   name:'Lawn mowing & edging',      note:'Recurring, priced per visit', rec:true, calc:a => 35 + 4 * a},
    {id:'fert',  name:'Fertilizing & weed control',note:'5 treatments a year, billed monthly', rec:true, calc:a => (60 + 6 * a) * 5 / 12},
    {id:'hedge', name:'Hedge & shrub trimming',    note:'One visit', calc:a => 140 + 6 * a},
    {id:'mulch', name:'Fresh mulch for beds',      note:'Edging, weeding and new mulch', calc:a => 90 + 9 * a},
    {id:'clean', name:'Spring or fall cleanup',    note:'Leaves, debris and haul-away', calc:a => 150 + 10 * a},
    {id:'aer',   name:'Aeration & overseeding',    note:'Thicker lawn by next season', calc:a => 80 + 8 * a},
    {id:'bed',   name:'New garden bed planting',   note:'Design, plants and install, up to 100 sq ft', calc:() => 650},
  ];
  const FREQ = {weekly:[4.33, 'Weekly'], biweekly:[2.17, 'Every two weeks'], monthly:[1, 'Monthly']};
  optsEl.innerHTML = SVC.map((s, i) => `<label class="opt" for="o_${s.id}"><input type="checkbox" id="o_${s.id}" ${i === 0 || i === 2 ? 'checked' : ''}><span>${s.name}<small>${s.note}</small></span><span class="pr" id="p_${s.id}"></span></label>`).join('');
  $('#visit').min = ymd(new Date());

  function calc() {
    const sq = +$('#size').value, a = sq / 1000, [visits, fl] = FREQ[$('#freq').value];
    $('#sizeOut').textContent = sq.toLocaleString('en-US') + ' sq ft';
    let monthly = 0, once = 0;
    const rows = [];
    for (const s of SVC) {
      const base = s.calc(a);
      $('#p_' + s.id).textContent = s.id === 'mow' ? money(base) + ' / visit' : s.rec ? money(base) + ' / mo' : money(base);
      if (!$('#o_' + s.id).checked) continue;
      if (s.id === 'mow') { monthly += base * visits; rows.push([`Mowing, ${fl.toLowerCase()}`, base * visits, '/ mo']); }
      else if (s.rec) { monthly += base; rows.push([s.name, base, '/ mo']); }
      else { once += base; rows.push([s.name, base, '']); }
    }
    const max = Math.max(1, ...rows.map(r => r[1]));
    $('#monthly').textContent = monthly ? `${money(monthly * .9)}–${money(monthly * 1.1)}` : '$0';
    $('#once').textContent = once ? `${money(once * .9)}–${money(once * 1.1)}` : '$0';
    $('#rows').innerHTML = rows.length ? rows.map(([n, v, u]) => `<div class="r"><span>${esc(n)}</span><b>${money(v)}${u ? ' ' + u : ''}</b><i><b style="width:${Math.round(v / max * 100)}%"></b></i></div>`).join('')
      : '<p style="margin:0">Pick at least one service to see an estimate.</p>';
    return rows;
  }
  $('#calc').addEventListener('input', calc);
  $('#calc').addEventListener('change', calc);
  $('#reqForm').addEventListener('submit', e => {
    e.preventDefault();
    const rows = calc();
    if (!rows.length) { $('#qErr').textContent = 'Pick at least one service first.'; return; }
    if (!e.target.checkValidity()) { $('#qErr').textContent = 'Please add your name, email, phone and address.'; e.target.reportValidity(); return; }
    $('#qErr').textContent = '';
    $('#qOkText').textContent = `Thanks, ${$('#qName').value.trim()}. We'll visit ${$('#qAddr').value.trim()} to confirm the price${$('#visit').value ? ' around ' + new Date($('#visit').value + 'T12:00').toLocaleDateString('en-US', {weekday:'long', month:'long', day:'numeric'}) : ''}, and we'll call ${$('#qPhone').value.trim()} the day before.`;
    e.target.reset(); calc();
    $('#reqForm').hidden = true; $('#qOk').hidden = false;
  });
  $('#qAgain').addEventListener('click', () => { $('#qOk').hidden = true; $('#reqForm').hidden = false; });
  calc();
}

// ---------- Contact ----------
const cf = $('#contactForm');
if (cf) {
  cf.addEventListener('submit', e => {
    e.preventDefault();
    if (!cf.checkValidity()) { $('#cErr').textContent = 'Please add your name, email and a message.'; cf.reportValidity(); return; }
    $('#cErr').textContent = '';
    $('#cOkText').textContent = `Thanks, ${$('#cName').value.trim()}. We reply within one business day, usually sooner.`;
    cf.reset(); cf.hidden = true; $('#cOk').hidden = false;
  });
  $('#cAgain').addEventListener('click', () => { $('#cOk').hidden = true; cf.hidden = false; });
}
}
