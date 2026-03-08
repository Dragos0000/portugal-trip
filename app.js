/* ═══════════════════════════════════════════════════════════════════
   PORTUGAL OR BUST — app.js
   ═══════════════════════════════════════════════════════════════════ */

/* ── populate rider cards from CONFIG ────────────────────────────── */
(function populateRiders() {
  const cards = document.querySelectorAll('.rider-card');
  const cities = ['Manchester', 'Amsterdam', 'Bucharest'];
  const borderCols = ['#4cc9f0', '#f72585', '#7bed9f'];

  CONFIG.riders.forEach((rider, i) => {
    const card = cards[i];
    if (!card) return;

    card.querySelector('.rider-name').textContent     = rider.name;
    card.querySelector('.rider-nickname').textContent = `"${rider.nickname}"`;
    card.querySelector('.rider-origin').textContent   = '✈ ' + rider.origin;
    card.querySelector('.rider-bike').textContent     = '🏍️ ' + rider.bike;
    card.querySelector('.rider-flag').textContent   = rider.flag;
    card.dataset.city = cities[i];

    const img = card.querySelector('img');
    const placeholder = card.querySelector('.avatar-placeholder');

    if (rider.photo) {
      img.src = rider.photo;
      img.alt = rider.name;
      img.style.display = 'block';
      placeholder.style.display = 'none';
    } else {
      img.style.display = 'none';
      placeholder.style.display = 'flex';
      // show initials if name given
      const initials = rider.name.split(' ').map(w => w[0]).join('').toUpperCase();
      placeholder.querySelector('.avatar-initials').textContent = initials || '?';
    }

    card.style.borderColor = borderCols[i] + '55';
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = `0 16px 40px ${borderCols[i]}33`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });
})();

/* ── COUNTDOWN to arrival ────────────────────────────────────────── */
const arrivalDate  = new Date(CONFIG.arrivalDateTime);
const tripStart    = new Date(CONFIG.tripStartDateTime);

function fmtDate(d) {
  return d.toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

document.getElementById('arrival-display').textContent  = fmtDate(arrivalDate);
document.getElementById('trip-start-display').textContent = fmtDate(tripStart);

function pad(n) { return String(Math.floor(n)).padStart(2, '0'); }

function updateCountdown() {
  const now  = Date.now();
  const diff = arrivalDate - now;

  if (diff <= 0) {
    // show full celebration overlay
    document.getElementById('arrived-overlay').style.display = 'flex';
    document.getElementById('countdown-heading').textContent = '🎉 WE\'RE IN LISBON!';
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }

  // hide overlay while counting down
  document.getElementById('arrived-overlay').style.display = 'none';

  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000)  / 60000);
  const secs  = Math.floor((diff % 60000)    / 1000);

  document.getElementById('cd-days').textContent  = pad(days);
  document.getElementById('cd-hours').textContent = pad(hours);
  document.getElementById('cd-mins').textContent  = pad(mins);
  document.getElementById('cd-secs').textContent  = pad(secs);
}

/* ── TRIP elapsed timer ──────────────────────────────────────────── */
const tripSection = document.getElementById('trip-section');
const preTripMsg  = document.getElementById('trip-pre-msg');
const tripTimerEl = document.getElementById('trip-timer');
const wheelieTrack = document.getElementById('wheelie-track');

function updateTripTimer() {
  const now  = Date.now();
  const diff = now - tripStart;

  if (diff < 0) {
    // COUNT DOWN to ride start
    const heading = document.getElementById('trip-heading');
    if (heading) heading.textContent = '⏳ Time Until We Ride the Mighty Honda CRFs';

    tripTimerEl.style.opacity  = '1';
    wheelieTrack.style.opacity = '0.35';
    preTripMsg.style.display   = 'block';

    const remaining = tripStart - now;
    const days  = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const mins  = Math.floor((remaining % 3600000)  / 60000);
    const secs  = Math.floor((remaining % 60000)    / 1000);

    document.getElementById('tr-days').textContent  = pad(days);
    document.getElementById('tr-hours').textContent = pad(hours);
    document.getElementById('tr-mins').textContent  = pad(mins);
    document.getElementById('tr-secs').textContent  = pad(secs);
    return;
  }

  // COUNT UP — we're riding!
  const heading = document.getElementById('trip-heading');
  if (heading) heading.textContent = '🏍️ Time Since We Started Riding the CRFs';

  tripTimerEl.style.opacity  = '1';
  wheelieTrack.style.opacity = '1';
  preTripMsg.style.display   = 'none';

  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000)  / 60000);
  const secs  = Math.floor((diff % 60000)    / 1000);

  document.getElementById('tr-days').textContent  = pad(days);
  document.getElementById('tr-hours').textContent = pad(hours);
  document.getElementById('tr-mins').textContent  = pad(mins);
  document.getElementById('tr-secs').textContent  = pad(secs);
}

setInterval(() => { updateCountdown(); updateTripTimer(); }, 1000);
updateCountdown();
updateTripTimer();

/* ── PLANE animations along SVG paths ───────────────────────────── */
const planeData = [
  {
    planeId: 'plane-manchester',
    pathId:  'route-manchester',
    color:   '#4cc9f0',
    delay:   0
  },
  {
    planeId: 'plane-amsterdam',
    pathId:  'route-amsterdam',
    color:   '#f72585',
    delay:   1200
  },
  {
    planeId: 'plane-bucharest',
    pathId:  'route-bucharest',
    color:   '#7bed9f',
    delay:   2400
  }
];

function animatePlane({ planeId, pathId, delay }) {
  const planeGroup = document.getElementById(planeId);
  const path       = document.getElementById(pathId);
  if (!planeGroup || !path) return;

  const totalLength = path.getTotalLength();
  planeGroup.style.display = 'block';

  let start = null;
  const duration = 4000; // ms per loop

  function step(ts) {
    if (!start) start = ts + delay;
    const elapsed = ts - start;
    if (elapsed < 0) { requestAnimationFrame(step); return; }

    const t   = (elapsed % duration) / duration;
    const pt  = path.getPointAtLength(t * totalLength);

    // get direction for rotation
    const pt2 = path.getPointAtLength(Math.min((t + 0.01) * totalLength, totalLength));
    const angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;

    planeGroup.setAttribute('transform', `translate(${pt.x},${pt.y}) rotate(${angle})`);
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// wait for SVG to be in DOM then animate
window.addEventListener('load', () => {
  planeData.forEach(d => animatePlane(d));
});

/* ── subtle parallax on map ──────────────────────────────────────── */
window.addEventListener('mousemove', e => {
  const mx = (e.clientX / window.innerWidth  - 0.5) * 10;
  const my = (e.clientY / window.innerHeight - 0.5) * 10;
  const map = document.getElementById('europe-map');
  if (map) map.style.transform = `translate(${mx}px, ${my}px)`;
});

/* ── confetti generator (fires when overlay shown) ───────────────── */
function spawnConfetti() {
  const wrap = document.getElementById('confetti-wrap');
  if (!wrap) return;
  wrap.innerHTML = '';
  const colours = ['#f4a261','#e63946','#4cc9f0','#f72585','#7bed9f','#ffd166','#fff'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colours[Math.floor(Math.random() * colours.length)]};
      width:  ${6 + Math.random() * 8}px;
      height: ${10 + Math.random() * 10}px;
      animation-delay:    ${Math.random() * 3}s;
      animation-duration: ${2 + Math.random() * 3}s;
      transform: rotate(${Math.random() * 360}deg);
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    wrap.appendChild(el);
  }
}

// re-spawn confetti every 5s while overlay is visible
setInterval(() => {
  const overlay = document.getElementById('arrived-overlay');
  if (overlay && overlay.style.display !== 'none') spawnConfetti();
}, 5000);

// also spawn once immediately if overlay is shown on first tick
setTimeout(() => {
  const overlay = document.getElementById('arrived-overlay');
  if (overlay && overlay.style.display !== 'none') spawnConfetti();
}, 100);
