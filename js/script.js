/* cursor */
const isMobile = window.matchMedia("(pointer: coarse)").matches;

if (!isMobile) {
  const cur = document.getElementById('cursor'),
        ring = document.getElementById('cursorRing');

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx - 4 + 'px';
    cur.style.top = my - 4 + 'px';
  });

  (function anim() {
    rx += (mx - rx) * .12;
    ry += (my - ry) * .12;
    ring.style.left = rx - 16 + 'px';
    ring.style.top = ry - 16 + 'px';
    requestAnimationFrame(anim);
  })();
}

/* nav */
window.addEventListener('scroll', () => { document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50); });

/* reveal */
const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }); }, { threshold: .08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

/* menu tab */
function switchTab(el) { document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active')); el.classList.add('active'); }

/* menu add */
document.querySelectorAll('.menu-add').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        this.textContent = '✓'; this.style.background = 'var(--sage)'; this.style.color = '#fff'; this.style.borderColor = 'var(--sage)';
        setTimeout(() => { this.textContent = '+'; this.style.background = ''; this.style.color = ''; this.style.borderColor = ''; }, 1400);
    });
});

/* floor plan */
function switchFloor(el, floor) {
    document.querySelectorAll('.res-floor-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    ['indoor', 'outdoor', 'private'].forEach(f => { const d = document.getElementById('floor-' + f); if (d) d.style.display = f === floor ? 'block' : 'none'; });
    document.querySelectorAll('.table-unit.selected').forEach(t => { t.classList.remove('selected'); t.classList.add('available'); });
    document.getElementById('res-selected-text').textContent = 'Belum ada meja dipilih — klik meja di denah';
}

function selectTable(el, id, name, cap) {
    if (el.classList.contains('booked')) return;
    document.querySelectorAll('.table-unit.selected').forEach(t => { t.classList.remove('selected'); t.classList.add('available'); });
    el.classList.remove('available'); el.classList.add('selected');
    document.getElementById('res-selected-text').textContent = 'Meja ' + name + ' · ' + cap + ' · ✓ Terpilih';
}

function selectTime(el) {
    if (el.classList.contains('full')) return;
    document.querySelectorAll('.time-slot').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
}

function submitReservation() {
    const btn = document.getElementById('res-submit');
    btn.textContent = '✓ Reservasi Terkirim!'; btn.style.background = 'var(--sage)';
    setTimeout(() => { btn.textContent = 'Konfirmasi Reservasi'; btn.style.background = ''; }, 3000);
}

/* testimonials */
const testimonials = [
    { q: '"Nasi gorengnya juara banget. Sudah coba banyak tempat, tapi Kanta punya balance rasa yang susah dicari di tempat lain. Dan tempatnya nyaman sekali untuk kerja atau santai."', a: '— Anisa Rahma · Marketing Manager, Jakarta' },
    { q: '"Kita bawa anjing ke sini dan mereka sangat welcome. Area garden-nya asri, makanannya enak, kopinya tidak kalah sama specialty coffee shop manapun."', a: '— Bagas Hendro · Photographer, Bandung' },
    { q: '"Live music Jumat-nya bikin suasana makin spesial. Pasta Balado-nya unexpectedly enak — konsep fusion yang tidak gimmicky sama sekali. Pasti balik!"', a: '— Dita Fitriani · Freelance Designer, Surabaya' }
];
let ti = 0;
function changeTesti(i) { ti = i; document.getElementById('testi-quote').textContent = testimonials[i].q; document.getElementById('testi-author').textContent = testimonials[i].a; document.querySelectorAll('.testi-dot').forEach((d, j) => d.classList.toggle('active', i === j)); }
setInterval(() => { ti = (ti + 1) % 3; changeTesti(ti); }, 5500);

/* min date */
const di = document.getElementById('res-date'); if (di) di.min = new Date().toISOString().split('T')[0];