// --- CANVAS PARTICLES ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function randomParticle() {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1,
    color: Math.random() > 0.5 ? '124,58,237' : '147,51,234'
  };
}

for (let i = 0; i < 80; i++) particles.push(randomParticle());

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;

    // Lines between close particles
    particles.forEach((p2, j) => {
      if (j <= i) return;
      const d = Math.hypot(p2.x - p.x, p2.y - p.y);
      if (d < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - d/120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    });

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// --- SCROLL PROGRESS ---
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = pct + '%';
});

// --- HEADER SCROLL CLASS ---
const hdr = document.getElementById('hdr');
window.addEventListener('scroll', () => {
  hdr.classList.toggle('scrolled', window.scrollY > 40);
});

// --- INTERSECTION OBSERVER ---
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
document.querySelectorAll('[data-slide]').forEach(el => io.observe(el));
document.querySelectorAll('[data-bonus]').forEach(el => io.observe(el));
document.querySelectorAll('[data-founder]').forEach(el => io.observe(el));
document.querySelectorAll('[data-proof]').forEach(el => io.observe(el));

// --- STAT COUNTER ANIMATION ---
const statsIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-card').forEach((card, i) => {
        const delay = parseInt(card.dataset.delay || 0);
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
          const numEl = card.querySelector('.stat-num');
          if (!numEl || !numEl.dataset.count) {
            // Animate rating stars one by one
            const stars = card.querySelectorAll('.rstar');
            stars.forEach((star, si) => {
              setTimeout(() => star.classList.add('lit'), si * 120 + 200);
            });
            return;
          }
          const target = parseInt(numEl.dataset.count);
          let current = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            numEl.textContent = (target > 20 ? Math.floor(current) + '+' : Math.floor(current));
          }, 20);
        }, delay);
      });
      statsIO.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

const sr = document.getElementById('stats-row');
if (sr) statsIO.observe(sr);

// --- STAT CARDS INITIAL STATE ---
document.querySelectorAll('.stat-card').forEach(c => {
  c.style.opacity = '0';
  c.style.transform = 'translateY(30px)';
  c.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.4s, border-color 0.3s';
});

// --- FAQ ---
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const open = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!open) item.classList.add('open');
}

// --- KERALA BUYER POPUP SYSTEM ---
const keralaNames = [
  'Arjun Nair','Meera Krishnan','Vishnu Menon','Anjali Pillai','Rahul Varma',
  'Devika Suresh','Arun Kumar','Priya Gopinath','Sreeraj Mohan','Lakshmi Vijai',
  'Abhijith Raj','Divya Murali','Sreejith Babu','Athira Santhosh','Midhun Nair',
  'Saranya Pillai','Vivek Chandran','Nimisha Suresh','Jibin Jose','Aiswarya Raj',
  'Sarath Krishnan','Reshma Nair','Sujith Menon','Greeshma Varma','Aswin Pillai',
  'Nithya Mohan','Hashim Ali','Fathima Beevi','Muhammed Shafi','Jasmine Fathima',
  'Roshan Mathew','Bincy Thomas','Jithin George','Riya Rajan','Sreelakshmi R',
  'Amal Dev','Keerthi Priya','Govind Krishna','Subha Nair','Ajay Pillai',
  'Anagha Suresh','Krishnadev M','Parvathy Raj','Shyam Sundar','Chandana Nair',
  'Akash Mohan','Kavitha Pillai','Dileep Kumar','Swathy Menon','Unnikrishnan P'
];

const keralaPlaces = [
  'Thiruvananthapuram','Kochi','Kozhikode','Thrissur','Kannur',
  'Kollam','Palakkad','Alappuzha','Malappuram','Kottayam',
  'Kasaragod','Idukki','Pathanamthitta','Wayanad','Ernakulam',
  'Munnar','Varkala','Kovalam','Guruvayur','Thrippunithura',
  'Aluva','Perinthalmanna','Thalassery','Iritty','Vadakara',
  'Manjeri','Tirur','Ponnani','Ottappalam','Shoranur',
  'Chalakudy','Irinjalakuda','Kunnamkulam','Muvattupuzha','Kothamangalam',
  'Thodupuzha','Pala','Changanacherry','Thiruvalla','Adoor',
  'Kayamkulam','Cherthala','Haripad','Mavelikkara','Punalur',
  'Nedumangad','Attingal','Varkala','Karunagappally','Neyyattinkara'
];

// Avatar uses first letter of name
const timeLabels = ['just now','1 min ago','2 min ago','3 min ago','4 min ago','5 min ago'];

// Shuffle arrays to ensure full randomness
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let nameQueue = shuffleArray(keralaNames);
let placeQueue = shuffleArray(keralaPlaces);
let nameIdx = 0, placeIdx = 0;

function getNextName() {
  if (nameIdx >= nameQueue.length) {
    nameQueue = shuffleArray(keralaNames);
    nameIdx = 0;
  }
  return nameQueue[nameIdx++];
}

function getNextPlace() {
  if (placeIdx >= placeQueue.length) {
    placeQueue = shuffleArray(keralaPlaces);
    placeIdx = 0;
  }
  return placeQueue[placeIdx++];
}

let popupTimer = null;
let hideTimer = null;

function closeBuyerPopup() {
  const popup = document.getElementById('buyer-popup');
  if (!popup) return;
  popup.classList.remove('show');
  popup.classList.add('hide');
  clearTimeout(hideTimer);
}

function showBuyerPopup() {
  const popup = document.getElementById('buyer-popup');
  if (!popup) return;

  const name = getNextName();
  const place = getNextPlace();
  const time = timeLabels[Math.floor(Math.random() * timeLabels.length)];
  const firstLetter = name.charAt(0).toUpperCase();

  const avEl = document.getElementById('bp-avatar');
  const nameEl = document.getElementById('bp-name');
  const placeEl = document.getElementById('bp-place');
  const timeEl = document.getElementById('bp-time');

  if (avEl) avEl.textContent = firstLetter;
  if (nameEl) nameEl.textContent = name;
  if (placeEl) placeEl.textContent = '📍 ' + place + ', Kerala';
  if (timeEl) timeEl.textContent = time;

  // Shift badge avatars
  const bavIds = ['bav1','bav2','bav3','bav4'];
  const allExist = bavIds.every(id => document.getElementById(id));
  if (allExist) {
    const letters = bavIds.map(id => document.getElementById(id).textContent);
    letters.shift();
    letters.push(firstLetter);
    bavIds.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.transition = 'none';
      el.style.opacity = '0';
      el.style.transform = 'scale(0.5)';
      setTimeout(() => {
        el.textContent = letters[i];
        el.style.transition = 'opacity 0.35s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)';
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
      }, i * 60 + 100);
    });
  }

  // Reset state
  popup.classList.remove('hide', 'show');
  void popup.offsetWidth;
  popup.classList.add('show');

  // Auto hide after 5s
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    popup.classList.remove('show');
    popup.classList.add('hide');
  }, 5000);
}

// First popup after 4s, then each next one after random 8-18s gap
function scheduleNext() {
  // Random gap: 10s to 22s — feels completely natural, never predictable
  const delay = Math.floor(Math.random() * 12000) + 10000;
  setTimeout(() => {
    showBuyerPopup();
    scheduleNext();
  }, delay);
}




// --- PROOF STRIP DRAG SCROLL ---
(function(){
  const strip = document.getElementById('proofStrip');
  if (!strip) return;
  let isDragging = false, startX, scrollLeft, moved = false;
  strip.addEventListener('mousedown', e => {
    isDragging = true; moved = false;
    strip.classList.add('grabbing');
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
  });
  document.addEventListener('mouseup', () => {
    isDragging = false;
    strip.classList.remove('grabbing');
  });
  strip.addEventListener('mousemove', e => {
    if (!isDragging) return;
    e.preventDefault();
    moved = true;
    strip.scrollLeft = scrollLeft - (e.pageX - strip.offsetLeft - startX) * 1.4;
  });
  // prevent click-to-zoom when dragging
  strip.addEventListener('click', e => {
    if (moved) { e.stopPropagation(); moved = false; }
  }, true);
})();

// --- STRIP SCROLL ARROWS ---
function scrollStrip(dir) {
  const strip = document.getElementById('proofStrip');
  if (!strip) return;
  const cardW = (strip.querySelector('.proof-thumb')?.offsetWidth || 0) + 12;
  const maxScroll = strip.scrollWidth - strip.offsetWidth;
  let next = strip.scrollLeft + dir * cardW;
  if (next < 0) next = maxScroll;
  if (next > maxScroll) next = 0;
  strip.scrollTo({ left: next, behavior: 'smooth' });
}

// --- LIGHTBOX ---
const lbSrcs = Array.from(document.querySelectorAll('.proof-thumb img')).map(img => img.getAttribute('src') || '');
let lbIdx = 0;

function openLightbox(i) {
  lbIdx = i;
  updateLb();
  const lb = document.getElementById('proofLightbox');
  if (lb) { lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeLightbox() {
  const lb = document.getElementById('proofLightbox');
  if (lb) { lb.classList.remove('open'); document.body.style.overflow = ''; }
}
function closeLightboxOutside(e) {
  if (e.target.id === 'proofLightbox') closeLightbox();
}
function lbMove(dir) {
  lbIdx = (lbIdx + dir + lbSrcs.length) % lbSrcs.length;
  updateLb();
}
function updateLb() {
  const img = document.getElementById('lbImg');
  const ctr = document.getElementById('lbCounter');
  if (img) { img.style.transform = 'scale(0.88)'; setTimeout(() => { img.src = lbSrcs[lbIdx]; img.style.transform = ''; }, 120); }
  if (ctr) ctr.textContent = (lbIdx + 1) + ' / ' + lbSrcs.length;
}
// keyboard nav
document.addEventListener('keydown', e => {
  const lb = document.getElementById('proofLightbox');
  if (!lb || !lb.classList.contains('open')) return;
  if (e.key === 'ArrowRight') lbMove(1);
  if (e.key === 'ArrowLeft')  lbMove(-1);
  if (e.key === 'Escape')     closeLightbox();
});
// touch swipe on lightbox
(function(){
  const lb = document.getElementById('proofLightbox');
  if (!lb) return;
  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener('touchend',   e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) lbMove(dx < 0 ? 1 : -1); }, {passive:true});
})();

// First popup: exactly 4 seconds after page opens
setTimeout(() => {
  showBuyerPopup();
  scheduleNext();
}, 4000);
