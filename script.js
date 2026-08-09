/* =====================================
   ENGAGEMENT INVITATION - JavaScript
===================================== */

let musicPlaying = false;
let countdownInterval = null;

// Target Date: 10 August 2026
const targetDateStr = '2026-08-10T00:00:00';

document.addEventListener('DOMContentLoaded', () => {
  createPetals();
  startCountdown(new Date(targetDateStr));
  addFlowers();
  setupMusic();
});

function startCountdown(targetDate) {
  if (countdownInterval) clearInterval(countdownInterval);

  function tick() {
    const now  = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      document.getElementById('days').textContent    = '00';
      document.getElementById('hours').textContent   = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      document.getElementById('eventDateDisplay').textContent = '🎉 مبروك الخطوبة!';
      clearInterval(countdownInterval);
      return;
    }

    document.getElementById('days').textContent    = String(Math.floor(diff / 86400000)).padStart(2,'0');
    document.getElementById('hours').textContent   = String(Math.floor((diff % 86400000) / 3600000)).padStart(2,'0');
    document.getElementById('minutes').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
    document.getElementById('seconds').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
  }

  tick();
  countdownInterval = setInterval(tick, 1000);
}

function setupMusic() {
  const audio = document.getElementById('bgMusic');
  audio.load();

  // Attempt autoplay
  audio.play().then(() => {
    musicPlaying = true;
    updateMusicUI(true);
  }).catch(() => {
    // Autoplay blocked by browser, user must click
    console.log("Autoplay prevented, user interaction required.");
  });
}

function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  
  if (!audio.src || (audio.src.includes('music.webm') && audio.readyState === 0)) {
    showNotification('🎵 جاري تحميل ملف الصوت، يرجى الانتظار...');
    audio.load();
  }

  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    updateMusicUI(false);
  } else {
    audio.play().then(() => {
      musicPlaying = true;
      updateMusicUI(true);
    }).catch(() => {
      showNotification('⚠️ تعذّر تشغيل الصوت');
    });
  }
}

function updateMusicUI(playing) {
  const playIcon  = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const waves     = document.getElementById('musicWaves');

  if (playing) {
    playIcon.style.display  = 'none';
    pauseIcon.style.display = 'block';
    waves.classList.add('active');
  } else {
    playIcon.style.display  = 'block';
    pauseIcon.style.display = 'none';
    waves.classList.remove('active');
  }
}

function createPetals() {
  const container = document.getElementById('petals-container');
  const petals = ['🌸','🌺','💮','🌷','💐','🌼','🌹'];
  for (let i = 0; i < 25; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left              = `${Math.random() * 100}%`;
    petal.style.fontSize          = `${12 + Math.random() * 18}px`;
    petal.style.animationDuration = `${5 + Math.random() * 10}s`;
    petal.style.animationDelay    = `${Math.random() * 8}s`;
    petal.style.opacity           = `${0.5 + Math.random() * 0.5}`;
    container.appendChild(petal);
  }
}

function addFlowers() {
  const top = document.querySelector('.floral-top');
  const bot = document.querySelector('.floral-bottom');
  if (top) top.innerHTML = `
    <div class="flowers-emoji-top" style="padding-top:24px;font-size:clamp(30px,8vw,52px);">🌸🌺🌼🌷🌻🌹</div>
    <div style="text-align:center;font-size:clamp(22px,5vw,36px);opacity:0.7;padding-top:6px;">🌿🍃🌾🍃🌿</div>
  `;
  if (bot) bot.innerHTML = `
    <div style="text-align:center;font-size:clamp(22px,5vw,36px);opacity:0.7;padding-top:16px;">🌿🍃🌾🍃🌿</div>
    <div class="flowers-emoji-bottom" style="font-size:clamp(30px,8vw,52px);">🌹🌻🌷🌼🌺🌸</div>
  `;
}

function showNotification(msg) {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed;bottom:30px;left:50%;transform:translateX(-50%);
    background:linear-gradient(135deg,#5a2d82,#7b4fa6);color:white;
    padding:14px 28px;border-radius:100px;
    font-family:'Noto Naskh Arabic',serif;font-size:14px;font-weight:600;
    box-shadow:0 8px 30px rgba(90,45,130,0.4);z-index:9999;
    animation:toastIn 0.4s ease,toastOut 0.4s ease 2.6s forwards;
    white-space:nowrap;max-width:90vw;text-align:center;
  `;
  if (!document.getElementById('toast-style')) {
    const s = document.createElement('style');
    s.id = 'toast-style';
    s.textContent = `
      @keyframes toastIn  { from{opacity:0;transform:translateX(-50%) translateY(20px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
      @keyframes toastOut { from{opacity:1} to{opacity:0;transform:translateX(-50%) translateY(10px)} }
    `;
    document.head.appendChild(s);
  }
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

document.addEventListener('click', (e) => {
  if (e.target.closest('.music-icon') || e.target.closest('.location-link')) return;
  const sparkles = ['✨','💫','⭐','🌟','💜','🌸','💍'];
  const el = document.createElement('div');
  el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
  el.style.cssText = `
    position:fixed;left:${e.clientX-12}px;top:${e.clientY-12}px;
    font-size:24px;pointer-events:none;z-index:9999;
    animation:sparkleAnim 0.8s ease forwards;
  `;
  if (!document.getElementById('sparkle-style')) {
    const s = document.createElement('style');
    s.id = 'sparkle-style';
    s.textContent = `@keyframes sparkleAnim{0%{opacity:1;transform:scale(0) rotate(0deg)}50%{opacity:1;transform:scale(1.4) rotate(180deg)}100%{opacity:0;transform:scale(0.5) rotate(360deg) translateY(-30px)}}`;
    document.head.appendChild(s);
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
});
