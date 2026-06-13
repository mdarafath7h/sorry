/* ==========================================
   NOOR'S SPECIAL WEBSITE - script.js
   ========================================== */

// =============== IMAGES & GIFS ===============
const NOOR_IMAGES = [
  'IMG_20260530_213019_850.jpg',
  'IMG_20260530_233119_560.jpg',
  'IMG_20260531_010944_957.jpg',
  'IMG_20260531_184216_488.jpg',
  'IMG_20260531_184243_423.jpg',
  'IMG_20260614_001052.jpg',
  'IMG_20260614_001142.jpg',
  'IMG_20260614_001207.jpg',
];

const APOLOGY_GIFS = [
  'eduwis-preschool.gif',
  'piu-sorry-piu-sry.gif',
  'sad-cry.gif',
  'sad-sorry.gif',
  'toddler-sad.gif',
];

const GALLERY_CAPTIONS = [
  'My Favorite Person 💕',
  'Queen Noor 👑',
  'My Sunshine ☀️',
  'Cutie Noor 🥰',
  'Moonlight Girl 🌙',
  'My Happy Thought 🌸',
  'Noor Being Adorable ✨',
  'Simply Perfect 💖',
];

const YOU_AND_ME_IMAGES = [
  'you and me 1.jpg',
  'you and me 2.jpg',
  'you and me 3.jpg',
  'you and me 4.jpg',
  'you and me 5.jpg',
  'you and me 6.jpg',
];

const YOU_AND_ME_CAPTIONS = [
  'Perfect Match! 💑',
  'My Happiest View 💖',
  'Made for Each Other ✨',
  'You and Me, Always 💕',
  'Beside You is My Favorite Place 🗺️💞',
  'Arafath ❤️ Noor Forever ♾️'
];

// =============== MUSIC ===============
let isMuted = true;
const bgMusic = document.getElementById('bgMusic');

function toggleMusic() {
  if (isMuted) {
    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => {});
    document.getElementById('muteBtn').textContent = '🔇';
    isMuted = false;
  } else {
    bgMusic.pause();
    document.getElementById('muteBtn').textContent = '🎵';
    isMuted = true;
  }
}

// =============== THEME ===============
let isDark = false;
function toggleTheme() {
  isDark = !isDark;
  document.body.setAttribute('data-theme', isDark ? 'dark' : '');
  document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
}

// =============== CURSOR (Desktop only) ===============
const cursorHeart = document.getElementById('cursor-heart');
const isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
if (isTouchDevice) {
  cursorHeart.style.display = 'none';
  document.body.style.cursor = 'auto';
} else {
  document.addEventListener('mousemove', (e) => {
    cursorHeart.style.left = e.clientX + 'px';
    cursorHeart.style.top = e.clientY + 'px';
  });
}

// =============== CLICK HEARTS (Optimized - no lag) ===============
// Use a pool of pre-created elements to avoid DOM thrashing
const heartPool = [];
const MAX_POOL = 30;
let activeHearts = 0;
const MAX_ACTIVE = 20; // Limit concurrent hearts to avoid lag

function getPooledHeart() {
  if (heartPool.length > 0) return heartPool.pop();
  const el = document.createElement('div');
  el.className = 'click-heart-particle';
  el.style.cssText = 'position:fixed;pointer-events:none;z-index:99998;transform:translate(-50%,-50%);will-change:transform,opacity;';
  return el;
}

function returnToPool(el) {
  el.style.display = 'none';
  if (heartPool.length < MAX_POOL) heartPool.push(el);
  else el.remove();
  activeHearts = Math.max(0, activeHearts - 1);
}

document.addEventListener('click', (e) => {
  spawnClickHeart(e.clientX, e.clientY);
});

function spawnClickHeart(x, y) {
  if (activeHearts >= MAX_ACTIVE) return; // Skip if too many active
  const hearts = ['💗','💕','💖','💓','💞','✨','🌸'];
  const count = 3; // Reduced from 5 to 3 for performance
  for (let i = 0; i < count; i++) {
    if (activeHearts >= MAX_ACTIVE) break;
    activeHearts++;
    const el = getPooledHeart();
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.display = '';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.fontSize = (0.8 + Math.random() * 0.7) + 'rem';
    el.style.opacity = '1';
    document.body.appendChild(el);

    const angle = (Math.random() * 360) * (Math.PI / 180);
    const dist = 30 + Math.random() * 50;
    const fx = Math.cos(angle) * dist;
    const fy = Math.sin(angle) * dist - 50;
    let t = 0;
    const startTime = performance.now();
    const duration = 800;

    function animateHeart(now) {
      t = (now - startTime) / duration;
      if (t >= 1) {
        returnToPool(el);
        return;
      }
      el.style.transform = `translate(calc(-50% + ${fx * t}px), calc(-50% + ${fy * t}px)) scale(${1 - t * 0.8})`;
      el.style.opacity = 1 - t;
      requestAnimationFrame(animateHeart);
    }
    requestAnimationFrame(animateHeart);
  }
}

// =============== BACKGROUND PARTICLES ===============
function createParticles() {
  const container = document.getElementById('bg-particles');
  const symbols = ['✨', '⭐', '🌟', '💫', '🌸', '🦋', '🌺'];
  // Fewer particles on mobile
  const count = isTouchDevice ? 12 : 20;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.6 + Math.random() * 1.2}rem;
      animation-duration: ${6 + Math.random() * 10}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(el);
  }
}

function createBgHearts() {
  const container = document.getElementById('bg-hearts');
  const hearts = ['💖', '💗', '💕', '💓', '❤️', '🩷'];
  const count = isTouchDevice ? 10 : 15;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.7 + Math.random() * 1.5}rem;
      animation-duration: ${8 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(el);
  }
}

// =============== PAGE NAVIGATION ===============
let currentPage = 'page-loading';

function goToPage(pageId) {
  const current = document.getElementById(currentPage);
  const next = document.getElementById(pageId);
  if (!next) return;
  current.classList.remove('active');
  setTimeout(() => {
    next.classList.add('active');
    currentPage = pageId;
    onPageEnter(pageId);
  }, 300);
}

function onPageEnter(pageId) {
  if (pageId === 'page-letter') startLetter();
  if (pageId === 'page-gallery') buildGallery();
  if (pageId === 'page-reasons') buildReasons();
  if (pageId === 'page-apology') buildApology();
  if (pageId === 'page-final') startFinalAnimation();
  if (pageId === 'page-you-and-me') buildYouAndMe();
}

// =============== LOADING SCREEN ===============
function startLoading() {
  const bar = document.getElementById('loadingBar');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 4 + 1;
    if (progress >= 100) {
      progress = 100;
      bar.style.width = '100%';
      clearInterval(interval);
      setTimeout(() => goToPage('page-welcome'), 600);
    } else {
      bar.style.width = progress + '%';
    }
  }, 80);
}

// =============== FUNNY NO BUTTON ===============
// BUG FIX: NO button is now contained within the question card, not position:fixed
let noClickCount = 0;
const funnyMessages = [
  "Nice try 😏",
  "No option disabled by boyfriend protection system 😂",
  "You can't escape this website 🤭",
  "Haha, not gonna work 😂",
  "The NO button has left the chat 👋",
  "Error 404: NO not found 💕",
  "Did you really think that would work? 🥺",
  "The YES button is waiting for you... 👀",
  "Your finger is too slow for NO 😏",
  "NO has been permanently deleted 🗑️",
  "Amake maf koro please 🥺💕",
  "Tumi best Noor 👑",
  "Ektu consider koro 😭",
];

function runAway(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const btn = document.getElementById('noBtn');
  if (!btn) return;
  noClickCount++;

  // Keep button inside the question card (relative to card)
  const card = btn.closest('.question-content') || btn.parentElement;
  const cardRect = card ? card.getBoundingClientRect() : { width: 300, height: 400 };
  const btnW = btn.offsetWidth || 100;
  const btnH = btn.offsetHeight || 44;

  const maxX = Math.max(0, (card ? cardRect.width : 300) - btnW - 20);
  const maxY = Math.max(0, (card ? cardRect.height : 400) - btnH - 20);

  const x = 10 + Math.random() * maxX;
  const y = 60 + Math.random() * Math.max(10, maxY - 60);
  const rot = (Math.random() - 0.5) * 40;
  const scale = Math.max(0.5, 1 - noClickCount * 0.06);

  btn.style.left = x + 'px';
  btn.style.top = y + 'px';
  btn.style.transform = `rotate(${rot}deg) scale(${scale})`;

  // YES button grows
  const yesBtn = document.getElementById('yesBtn');
  if (yesBtn) {
    const yesScale = Math.min(1.6, 1 + noClickCount * 0.1);
    yesBtn.style.transform = `scale(${yesScale})`;
    yesBtn.style.boxShadow = `0 0 ${noClickCount * 8}px rgba(255,107,157,0.8)`;
  }

  // Show funny message
  const msgEl = document.getElementById('funnyMsg');
  if (msgEl) {
    msgEl.textContent = funnyMessages[noClickCount % funnyMessages.length];
    msgEl.style.animation = 'none';
    void msgEl.offsetWidth;
    msgEl.style.animation = 'fadeInUp 0.4s ease';
  }

  playSound('pop');
}

function handleYes() {
  playSound('pop');
  goToPage('page-letter');
}

// =============== FINAL NO BUTTON ===============
let finalNoCount = 0;
function finalRunAway(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const btn = document.getElementById('finalNo');
  if (!btn) return;
  finalNoCount++;

  const card = btn.closest('.final-content') || btn.parentElement;
  const cardRect = card ? card.getBoundingClientRect() : { width: 400, height: 500 };
  const btnW = btn.offsetWidth || 100;
  const btnH = btn.offsetHeight || 44;

  const maxX = Math.max(0, (card ? cardRect.width : 400) - btnW - 10);
  const maxY = Math.max(0, (card ? cardRect.height : 500) - btnH - 10);

  const x = 5 + Math.random() * maxX;
  const y = 60 + Math.random() * Math.max(10, maxY - 80);
  const rot = (Math.random() - 0.5) * 60;
  const scale = Math.max(0.4, 1 - finalNoCount * 0.08);
  const opacity = Math.max(0.2, 1 - finalNoCount * 0.1);

  btn.style.left = x + 'px';
  btn.style.top = y + 'px';
  btn.style.transform = `rotate(${rot}deg) scale(${scale})`;
  btn.style.opacity = opacity;

  const yesBtn = document.getElementById('finalYes');
  if (yesBtn) {
    const s = Math.min(1.8, 1 + finalNoCount * 0.12);
    yesBtn.style.transform = `scale(${s})`;
  }

  const msgEl = document.getElementById('finalFunnyMsg');
  if (msgEl) {
    const msgs = [
      "There's only one choice here 😏",
      "The NO is getting smaller... 👀",
      "Just say YES already! 🥺",
      "Your finger cannot catch NO 🤭",
      "The universe wants you to say YES 💖",
      "Amake maf koro Noor 🥺💕",
      "Please please please 🙏",
      "I'll be super good I promise! 💝",
    ];
    msgEl.textContent = msgs[finalNoCount % msgs.length];
    msgEl.style.animation = 'none';
    void msgEl.offsetWidth;
    msgEl.style.animation = 'fadeInUp 0.4s ease';
  }

  playSound('pop');
}

function handleFinalYes() {
  const mainEl = document.getElementById('finalMain');
  const msgEl = document.getElementById('finalMessage');
  if (mainEl && msgEl) {
    mainEl.style.display = 'none';
    msgEl.style.display = 'flex';
  }
  startConfetti();
  startHeartRain();
  playSound('celebration');
  if (!isMuted) bgMusic.play();
}

// =============== LETTER TYPEWRITER ===============
const letterLines = [
  "Dear Noor,",
  "",
  "I know I'm not perfect.",
  "",
  "Maybe I'm not exactly the kind of person you deserve.",
  "",
  "You deserve someone kind, mature, understanding, and wonderful.",
  "",
  "But somewhere between our conversations, your smile, your calm voice,",
  "and the way you talk, I started liking you much more than I ever planned.",
  "",
  "Whenever you talk to me, my day feels lighter.",
  "",
  "Whenever I see your message, I smile.",
  "",
  "I love how softly you speak.",
  "",
  "I love how calm and sweet you are.",
  "",
  "I love how comfortable you make people feel.",
  "",
  "I know I have flaws.",
  "I know I have bad habits.",
  "I know there are things about me that need to change.",
  "",
  "And honestly, I want to become a better person.",
  "Not because someone forced me.",
  "But because you inspire me to be better.",
  "",
  "If you stay beside me, help me grow, correct me when I'm wrong,",
  "and guide me when I make mistakes, I promise I'll always try to improve.",
  "",
  "I don't need perfection.",
  "",
  "I just need you.",
  "",
  "You have become very special to me.",
  "More special than you probably realize.",
  "",
  "And if I ever made you upset, hurt your feelings, or disappointed you,",
  "I'm truly sorry.",
  "",
  "You mean a lot to me.",
  "More than these words can explain.",
  "",
  "❤️",
];

let letterTyped = false;
function startLetter() {
  if (letterTyped) return;
  letterTyped = true;
  const container = document.getElementById('letterBody');
  container.innerHTML = '';

  let lineIndex = 0;
  function nextLine() {
    if (lineIndex >= letterLines.length) {
      document.getElementById('letterFooter').style.display = 'block';
      return;
    }
    const line = letterLines[lineIndex];
    const p = document.createElement('p');
    if (line === '') {
      p.innerHTML = '&nbsp;';
      p.style.animationDelay = '0s';
      container.appendChild(p);
      lineIndex++;
      setTimeout(nextLine, 100);
    } else {
      p.style.animationDelay = '0s';
      container.appendChild(p);
      typeIntoEl(p, line, () => {
        lineIndex++;
        setTimeout(nextLine, 60);
      });
    }
    setTimeout(() => {
      const lc = document.querySelector('.letter-container');
      if (lc) lc.scrollTop = lc.scrollHeight;
    }, 50);
  }
  nextLine();
}

function typeIntoEl(el, text, cb) {
  let i = 0;
  const speed = 20;
  function tick() {
    el.textContent = text.slice(0, i);
    i++;
    if (i <= text.length) {
      setTimeout(tick, speed);
    } else {
      if (cb) cb();
    }
  }
  tick();
}

// =============== GALLERY ===============
let galleryBuilt = false;
function buildGallery() {
  if (galleryBuilt) return;
  galleryBuilt = true;
  const grid = document.getElementById('galleryGrid');
  const rotations = [-4, -2, 1, 3, -3, 2, -1, 4];

  NOOR_IMAGES.forEach((img, i) => {
    const card = document.createElement('div');
    card.className = 'polaroid-card';
    card.style.setProperty('--rot', `${rotations[i % rotations.length]}deg`);
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <img src="${img}" alt="Noor" loading="lazy" />
      <div class="polaroid-hearts">💖 💕 ✨</div>
      <div class="polaroid-caption">${GALLERY_CAPTIONS[i % GALLERY_CAPTIONS.length]}</div>
    `;
    card.addEventListener('click', () => openLightbox(img));
    grid.appendChild(card);
  });
}

function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// =============== REASONS ===============
const reasons = [
  { emoji: '😊', text: 'I love your smile' },
  { emoji: '🌸', text: 'I love how calm you are' },
  { emoji: '💬', text: 'I love talking with you' },
  { emoji: '💖', text: 'I love your kindness' },
  { emoji: '🥺', text: 'I love your cute personality' },
  { emoji: '✨', text: 'I love how special you make me feel' },
  { emoji: '🌙', text: 'I love how you light up my days' },
  { emoji: '🎵', text: 'I love your sweet voice' },
  { emoji: '🌺', text: 'I love how gentle you are' },
  { emoji: '💫', text: 'I love your warm heart' },
  { emoji: '🦋', text: 'I love how you make me feel at ease' },
  { emoji: '🌼', text: 'I love your beautiful mind' },
  { emoji: '🍀', text: 'I love how lucky I feel near you' },
  { emoji: '🌈', text: 'I love how you brighten everything' },
  { emoji: '🌟', text: 'I love your radiant energy' },
  { emoji: '💝', text: 'I love how caring you are' },
  { emoji: '🎀', text: 'I love every little thing about you' },
  { emoji: '🌻', text: 'I love how you make me laugh' },
  { emoji: '🍓', text: 'I love your sweetness' },
  { emoji: '💌', text: 'I love your thoughtful words' },
  { emoji: '🌙', text: 'I love how you always understand' },
  { emoji: '🦄', text: 'I love how unique and magical you are' },
  { emoji: '🌸', text: 'I love how your presence calms me' },
  { emoji: '💎', text: 'I love how precious you are' },
  { emoji: '🎶', text: 'I love the music in your laughter' },
  { emoji: '🌿', text: 'I love your peaceful soul' },
  { emoji: '⭐', text: 'I love how you shine in every room' },
  { emoji: '🍰', text: 'I love how you make life sweeter' },
];

let reasonsBuilt = false;
function buildReasons() {
  if (reasonsBuilt) return;
  reasonsBuilt = true;
  const grid = document.getElementById('reasonsGrid');
  reasons.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <span class="reason-emoji">${r.emoji}</span>
      <div class="reason-text">${r.text}</div>
    `;
    grid.appendChild(card);
  });
}

// =============== PICKUP LINES ===============
const pickupLines = [
  "Are you WiFi? Because I feel connected to you. 📶💕",
  "Are you magic? Because everything looks better when you're around. ✨",
  "Are you the moon? Because you light up my darkest nights. 🌙",
  "Are you a camera? Every time I look at you, I smile. 📷😊",
  "Are you a dream? Because I never want to wake up. 💤💖",
  "Are you stars? Because you make my night bright. ⭐",
  "Are you a flower? Because you bloom in my heart daily. 🌸",
  "Are you music? Because my heart dances to your rhythm. 🎵",
  "Are you autumn? Because I fall for you every day. 🍂",
  "Are you the sun? Because you brighten my world. ☀️",
  "Are you a library book? Because I've been checking you out. 📚😏",
  "Are you a magnet? Because I'm always drawn to you. 🧲💕",
  "Are you a shooting star? Because I've been wishing for you. 🌠",
  "Are you a rainbow? Because you appear after my storms. 🌈",
  "Are you time? Because you're precious and I never want to waste you. ⏰💖",
  "If you were a fruit, you'd be a fine-apple. 🍍😂",
  "Are you a parking ticket? Because you've got FINE written all over you. 😏",
  "Are you a dictionary? Because you add meaning to my life. 📖",
  "Are you oxygen? Because I need you to breathe. 💨💕",
  "Are you a butterfly? Because you give me butterflies. 🦋",
  "Are you gravity? Because I keep falling for you. 🌍💫",
  "Are you a candle? Because you make everything warm and bright. 🕯️✨",
  "Are you a map? Because I keep getting lost in your eyes. 🗺️😊",
  "Are you poetry? Because every word about you is beautiful. 📝💖",
  "Are you winter? Because you make my heart warm. ❄️🔥",
  "Are you a key? Because you unlock something special in my heart. 🔑💕",
  "Are you the sky? Because my world looks incomplete without you. 🌤️",
  "Are you a song? Because I keep playing you in my head. 🎶",
  "Are you a pillow? Because I want to keep you close every night. 🛏️😊",
  "Are you a wish? Because you came true for me. 🌟",
  "Are you a Sunday morning? Because you make everything feel perfect. ☀️🌸",
  "Are you honey? Because you are naturally sweet. 🍯💕",
  "Are you an alarm? Because you wake up everything inside me. ⏰💖",
  "Are you a star? Because I look for you every night. ⭐🌙",
  "Are you a painting? Because I want to admire you forever. 🎨",
  "Are you rain? Because you refresh everything around you. 🌧️🌈",
  "Are you my heartbeat? Because things feel wrong when you're not there. 💓",
  "Are you a secret? Because I want to keep you forever. 🤫💖",
  "Are you a gem? Because you're rare, precious and beautiful. 💎",
  "Are you the missing puzzle piece? Because everything is complete with you. 🧩💕",
  "If kisses were snowflakes, I'd send you a blizzard. ❄️😘",
  "Are you a photo? Because I want to keep you in my heart forever. 📸💖",
  "Are you coffee? Because you make mornings worth waking up for. ☕✨",
  "Are you a cloud? Because even from a distance you look magical. ☁️💫",
  "Are you calm? Because being near you is my favorite feeling. 🌿💕",
  "Are you a garden? Because you make everything bloom around you. 🌺",
  "Are you electricity? Because you spark something in me. ⚡💖",
  "Are you a novel? Because I never want to reach your last page. 📚💕",
  "Are you my favorite notification? Because you always make me smile. 📱💖",
  "Are you forever? Because that's how long I'd like you around. ♾️💗",
];

let lineCount = 0;
let lastLineIndex = -1;

function showPickupLine() {
  let idx;
  do { idx = Math.floor(Math.random() * pickupLines.length); } while (idx === lastLineIndex);
  lastLineIndex = idx;
  lineCount++;

  const display = document.getElementById('pickupDisplay');
  const text = document.querySelector('.pickup-line-text');
  display.style.transform = 'scale(0.95)';
  display.style.opacity = '0.5';

  setTimeout(() => {
    text.textContent = pickupLines[idx];
    display.style.transform = 'scale(1)';
    display.style.opacity = '1';
    display.style.transition = 'all 0.3s ease';
    document.getElementById('lineCount').textContent = lineCount;
  }, 150);

  playSound('pop');
  spawnClickHeart(window.innerWidth / 2, window.innerHeight / 2);
}

// =============== APOLOGY ===============
let apologyBuilt = false;
function buildApology() {
  if (apologyBuilt) return;
  apologyBuilt = true;
  const grid = document.getElementById('apologyGifs');
  APOLOGY_GIFS.forEach(gif => {
    const card = document.createElement('div');
    card.className = 'apology-gif-card';
    card.innerHTML = `<img src="${gif}" alt="Sorry gif" />`;
    grid.appendChild(card);
  });
  startTears();
}

function startTears() {
  const tearIcons = ['😢', '💧', '😭', '🥺'];
  let tearCount = 0;
  // Use requestAnimationFrame-based timing instead of setInterval to reduce lag
  let lastTear = 0;
  function tearLoop(timestamp) {
    if (currentPage !== 'page-apology') return;
    if (timestamp - lastTear > 500) {
      lastTear = timestamp;
      tearCount++;
      const el = document.createElement('div');
      el.className = 'tear-drop';
      const icon = tearCount % 5 === 0 ? '💖' : tearIcons[Math.floor(Math.random() * tearIcons.length)];
      el.textContent = icon;
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        top: -2rem;
        font-size: ${0.8 + Math.random() * 1}rem;
        animation-duration: ${3 + Math.random() * 3}s;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 7000);
      if (tearCount > 40) return;
    }
    requestAnimationFrame(tearLoop);
  }
  requestAnimationFrame(tearLoop);
}

// =============== ACTIVITIES ===============
function openActivity(type) {
  const modal = document.getElementById('activityModal');
  const content = document.getElementById('activityContent');
  modal.style.display = 'flex';

  const activities = {
    catch: buildCatchGame,
    kiss: buildKissGame,
    balloon: buildBalloonGame,
    teddy: buildTeddyGame,
    quiz: buildQuizGame,
    wheel: buildWheelGame,
    diary: buildSecretDiary,
    sticker: buildStickerBoard,
    promise: buildPromiseJar,
  };

  content.innerHTML = '';
  if (activities[type]) activities[type](content);
}

function closeActivity() {
  document.getElementById('activityModal').style.display = 'none';
  document.getElementById('activityContent').innerHTML = '';
}

// --- CATCH THE HEART ---
function buildCatchGame(container) {
  let score = 0;
  let time = 20;
  container.innerHTML = `
    <h3 style="text-align:center;font-family:var(--font-fancy);color:var(--text-dark);margin-bottom:0.5rem;">Catch The Hearts! ❤️</h3>
    <div class="game-score">Score: <span id="cgScore">0</span> | Time: <span id="cgTime">20</span>s</div>
    <div class="game-area" id="catchArea"></div>
  `;
  const area = container.querySelector('#catchArea');
  const scoreEl = container.querySelector('#cgScore');
  const timeEl = container.querySelector('#cgTime');

  function spawnHeart() {
    if (time <= 0) return;
    const heart = document.createElement('div');
    heart.className = 'game-heart';
    heart.textContent = ['❤️','💕','💖','💗','💓'][Math.floor(Math.random()*5)];
    heart.style.left = Math.random() * 85 + '%';
    heart.style.top = Math.random() * 85 + '%';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heart.addEventListener('click', () => {
      score++;
      scoreEl.textContent = score;
      heart.style.transform = 'scale(2)';
      heart.style.opacity = '0';
      playSound('pop');
      setTimeout(() => heart.remove(), 300);
    });
    area.appendChild(heart);
    setTimeout(() => { if (heart.parentNode) heart.remove(); }, 3000);
  }

  const spawnInterval = setInterval(spawnHeart, 600);
  const timerInterval = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if (time <= 0) {
      clearInterval(spawnInterval);
      clearInterval(timerInterval);
      area.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-family:var(--font-fancy);font-size:1.5rem;color:var(--text-dark);text-align:center;padding:1rem;">
        You caught ${score} hearts! 💕<br>${score >= 10 ? 'Amazing! 🎉' : 'Good try! 🌸'}
      </div>`;
    }
  }, 1000);
}

// --- FIND THE KISS ---
function buildKissGame(container) {
  container.innerHTML = `
    <h3 style="text-align:center;font-family:var(--font-fancy);color:var(--text-dark);margin-bottom:0.5rem;">Find The Hidden Kiss! 😘</h3>
    <p style="text-align:center;color:var(--text-mid);margin-bottom:0.5rem;">One of these is a real kiss 😏</p>
    <div class="game-score">Clicks: <span id="kissClicks">0</span> | Found: <span id="kissFound">0</span></div>
    <div class="game-area" id="kissArea"></div>
  `;
  const area = container.querySelector('#kissArea');
  const clicksEl = container.querySelector('#kissClicks');
  const foundEl = container.querySelector('#kissFound');
  let clicks = 0, found = 0;

  const emojis = ['🌸', '⭐', '🌺', '💫', '🌼', '🦋', '✨', '🌟', '🍀', '🌙', '😘', '🌸', '⭐', '🌺', '💫'];
  let kissIndex = Math.floor(Math.random() * emojis.length);

  function render() {
    area.innerHTML = '';
    emojis.forEach((em, i) => {
      const item = document.createElement('div');
      item.className = 'game-kiss-item';
      item.textContent = i === kissIndex ? '😘' : emojis[i];
      item.style.left = (5 + (i % 5) * 19) + '%';
      item.style.top = (10 + Math.floor(i / 5) * 30) + '%';
      item.addEventListener('click', () => {
        clicks++;
        clicksEl.textContent = clicks;
        if (i === kissIndex) {
          found++;
          foundEl.textContent = found;
          item.style.transform = 'scale(3)';
          playSound('celebration');
          setTimeout(() => {
            item.style.transform = 'scale(1)';
            kissIndex = Math.floor(Math.random() * emojis.length);
            render();
          }, 800);
        } else {
          item.style.animation = 'shake 0.3s ease';
          setTimeout(() => item.style.animation = '', 300);
        }
      });
      area.appendChild(item);
    });
  }
  render();
}

// --- POP BALLOONS ---
function buildBalloonGame(container) {
  let popped = 0;
  container.innerHTML = `
    <h3 style="text-align:center;font-family:var(--font-fancy);color:var(--text-dark);margin-bottom:0.5rem;">Pop The Balloons! 🎈</h3>
    <div class="game-score">Popped: <span id="bScore">0</span></div>
    <div class="game-area" id="balloonArea"></div>
    <button class="btn-start" id="spawnMoreBtn" style="margin:0.5rem auto;display:block;">Spawn More! 🎈</button>
  `;
  const area = container.querySelector('#balloonArea');

  function spawnBalloon() {
    const b = document.createElement('div');
    b.className = 'game-balloon';
    const colors = ['🎈', '🎀', '💗', '🩷', '🫧'];
    b.textContent = colors[Math.floor(Math.random() * colors.length)];
    b.style.left = 5 + Math.random() * 85 + '%';
    b.style.top = 5 + Math.random() * 85 + '%';
    b.style.animationDelay = Math.random() * 2 + 's';
    b.addEventListener('click', () => {
      popped++;
      container.querySelector('#bScore').textContent = popped;
      b.style.transform = 'scale(0)';
      b.style.opacity = '0';
      b.style.transition = 'all 0.2s ease';
      playSound('pop');
      spawnClickHeart(
        b.getBoundingClientRect().left + 20,
        b.getBoundingClientRect().top + 20
      );
      setTimeout(() => b.remove(), 200);
    });
    area.appendChild(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, 5000);
  }

  function spawnBalloons() {
    for (let i = 0; i < 8; i++) setTimeout(() => spawnBalloon(), i * 100);
  }

  container.querySelector('#spawnMoreBtn').addEventListener('click', spawnBalloons);
  spawnBalloons();
}

// --- FEED THE TEDDY ---
function buildTeddyGame(container) {
  let fed = 0;
  const foods = ['🍓', '🍰', '🍪', '🍫', '🍬', '🍩'];
  container.innerHTML = `
    <h3 style="text-align:center;font-family:var(--font-fancy);color:var(--text-dark);margin-bottom:0.5rem;">Feed The Hungry Teddy! 🧸</h3>
    <p style="text-align:center;color:var(--text-mid);">Click food to feed the teddy!</p>
    <div style="font-size:5rem;text-align:center;margin:1rem 0;" id="teddyFace">🧸</div>
    <div style="text-align:center;color:var(--text-mid);margin-bottom:1rem;">Fed: <span id="fedCount">0</span> times 🍽️</div>
    <div style="display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;">
      ${foods.map(f => `<span class="game-teddy-food" data-food="${f}">${f}</span>`).join('')}
    </div>
    <div id="teddyMsg" style="text-align:center;margin-top:1rem;font-family:var(--font-fancy);color:var(--pink);min-height:1.5rem;"></div>
  `;

  container.querySelectorAll('.game-teddy-food').forEach(el => {
    el.addEventListener('click', () => {
      fed++;
      const teddy = container.querySelector('#teddyFace');
      const msg = container.querySelector('#teddyMsg');
      container.querySelector('#fedCount').textContent = fed;
      teddy.style.transform = 'scale(1.3)';
      teddy.style.transition = 'transform 0.2s ease';
      setTimeout(() => { teddy.style.transform = 'scale(1)'; }, 300);

      const msgs = ['Yummy! 😋', 'More please! 🥺', 'So delicious! ✨', 'Thank you! 💕', 'Best food ever! 🌸'];
      msg.textContent = msgs[Math.floor(Math.random() * msgs.length)];
      if (fed >= 10) teddy.textContent = '🧸💕';
      if (fed >= 20) teddy.textContent = '😍🧸';
      playSound('pop');
      el.style.transform = 'scale(0)';
      setTimeout(() => { el.style.transform = 'scale(1)'; el.style.transition = 'all 0.3s ease'; }, 400);
    });
  });
}

// --- QUIZ ---
const quizData = [
  {
    q: "What is Noor's best quality?",
    options: ["Her kindness 💖", "Her smile 😊", "Her calmness 🌸", "All of the above ✨"],
    correct: 3
  },
  {
    q: "What does Noor deserve?",
    options: ["Nothing 😅", "Everything beautiful 💫", "Only flowers 🌺", "A small cookie 🍪"],
    correct: 1
  },
  {
    q: "How special is Noor?",
    options: ["Very special ✨", "Extremely special 💖", "The most special 👑", "All of the above 🌟"],
    correct: 3
  },
  {
    q: "What does Noor's smile do?",
    options: ["Nothing 🙃", "Brightens the day ☀️", "Makes me nervous 😅", "Stops time ⏰"],
    correct: 1
  },
  {
    q: "If Noor were a season, she'd be?",
    options: ["Winter ❄️", "Spring 🌸", "Summer ☀️", "She's all seasons 🌈"],
    correct: 3
  },
];

let quizIndex = 0;
let quizScore = 0;

function buildQuizGame(container) {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz(container);
}

function renderQuiz(container) {
  if (quizIndex >= quizData.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:2rem;">
        <div style="font-size:3rem;margin-bottom:1rem;">🎉</div>
        <h3 style="font-family:var(--font-fancy);color:var(--text-dark);font-size:1.8rem;">Quiz Complete!</h3>
        <p style="color:var(--text-mid);margin:1rem 0;">Score: ${quizScore} / ${quizData.length}</p>
        <p style="font-family:var(--font-display);font-style:italic;color:var(--text-dark);">
          ${quizScore >= 4 ? "You know Noor very well! 💖" : "Keep learning about Noor! 🌸"}
        </p>
        <button class="btn-start" style="margin-top:1rem;" id="retryQuiz">Play Again 🔄</button>
      </div>
    `;
    container.querySelector('#retryQuiz').addEventListener('click', () => buildQuizGame(container));
    return;
  }

  const q = quizData[quizIndex];
  container.innerHTML = `
    <h3 style="font-family:var(--font-fancy);color:var(--text-dark);margin-bottom:1rem;font-size:1.3rem;">Memory Quiz About Noor 💡</h3>
    <p style="color:var(--text-mid);font-size:0.85rem;">Question ${quizIndex+1} / ${quizData.length}</p>
    <div class="quiz-question" style="margin:1rem 0;">${q.q}</div>
    ${q.options.map((opt, i) => `
      <button class="quiz-option" data-idx="${i}">${opt}</button>
    `).join('')}
  `;

  container.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const chosen = parseInt(btn.dataset.idx);
      const correct = q.correct;
      container.querySelectorAll('.quiz-option').forEach((o, i) => {
        o.disabled = true;
        if (i === correct) o.classList.add('correct');
        else if (i === chosen && chosen !== correct) o.classList.add('wrong');
      });
      if (chosen === correct) { quizScore++; playSound('celebration'); }
      else playSound('pop');
      setTimeout(() => {
        quizIndex++;
        renderQuiz(container);
      }, 1200);
    });
  });
}

// --- SPIN THE WHEEL ---
function buildWheelGame(container) {
  const prizes = [
    { emoji: '💖', text: 'A Virtual Hug!' },
    { emoji: '🌸', text: "You're Amazing!" },
    { emoji: '😘', text: 'A Kiss Emoji!' },
    { emoji: '✨', text: "You're Magical!" },
    { emoji: '🎁', text: 'A Surprise!' },
    { emoji: '💌', text: 'A Love Letter!' },
    { emoji: '👑', text: "You're a Queen!" },
    { emoji: '🦋', text: 'Free Butterfly!' },
  ];

  const colors = ['#ffb3d1','#e9d5ff','#fecaca','#bbf7d0','#fde68a','#bfdbfe','#fed7aa','#ddd6fe'];
  let spinning = false;
  let currentRotation = 0;

  container.innerHTML = `
    <div class="wheel-container">
      <h3 style="font-family:var(--font-fancy);color:var(--text-dark);">Spin The Love Wheel! 🎡</h3>
      <div class="spin-pointer">👇</div>
      <canvas id="wheelCanvas" width="220" height="220" style="cursor:pointer;border-radius:50%;"></canvas>
      <button class="btn-start" id="spinBtn" style="margin-top:1rem;">SPIN! 🎡</button>
      <div id="wheelResult" style="text-align:center;margin-top:1rem;font-family:var(--font-fancy);font-size:1.3rem;color:var(--text-dark);min-height:2rem;"></div>
    </div>
  `;

  const canvas = container.querySelector('#wheelCanvas');
  const ctx = canvas.getContext('2d');
  const cx = 110, cy = 110, radius = 105;
  const seg = (2 * Math.PI) / prizes.length;

  function drawWheel(rotation) {
    ctx.clearRect(0, 0, 220, 220);
    prizes.forEach((p, i) => {
      const start = rotation + i * seg;
      const end = start + seg;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.fillStyle = colors[i];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + seg / 2);
      ctx.textAlign = 'right';
      ctx.font = '22px serif';
      ctx.fillText(p.emoji, radius - 15, 8);
      ctx.restore();
    });
    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,107,157,0.5)';
    ctx.stroke();
  }

  drawWheel(currentRotation);

  function spinWheelFn() {
    if (spinning) return;
    spinning = true;
    const spinBtn = container.querySelector('#spinBtn');
    if (spinBtn) spinBtn.disabled = true;

    const extraSpins = (5 + Math.floor(Math.random() * 5)) * 2 * Math.PI;
    const targetAngle = Math.random() * 2 * Math.PI;
    const totalRotation = extraSpins + targetAngle;
    const duration = 3000;
    const start = performance.now();
    const startRot = currentRotation;

    function animate(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      currentRotation = startRot + totalRotation * eased;
      drawWheel(currentRotation);
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        spinning = false;
        if (spinBtn) spinBtn.disabled = false;
        const normalizedAngle = ((-(currentRotation) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const winnerIdx = Math.floor(normalizedAngle / seg) % prizes.length;
        const winner = prizes[winnerIdx];
        const resultEl = container.querySelector('#wheelResult');
        if (resultEl) {
          resultEl.innerHTML = `${winner.emoji} ${winner.text} 🎉`;
          resultEl.style.animation = 'none';
          void resultEl.offsetWidth;
          resultEl.style.animation = 'bounceIn 0.5s ease';
        }
        playSound('celebration');
      }
    }
    requestAnimationFrame(animate);
  }

  canvas.addEventListener('click', spinWheelFn);
  container.querySelector('#spinBtn').addEventListener('click', spinWheelFn);
}

// ============================================
// ✨ NEW CUTE ACTIVITY 1: SECRET LOVE DIARY
// ============================================
function buildSecretDiary(container) {
  const secretMessages = [
    { title: "My First Thought About You 💭", msg: "The first time I talked to you, I thought — this person is different. Special. I was right. 🌸" },
    { title: "What I Do When I Miss You 🥺", msg: "I re-read our old conversations and smile like an idiot. Every. Single. Time. 😅💕" },
    { title: "My Favorite Memory With You 💖", msg: "Every moment I get to talk to you is my new favorite memory. You make ordinary moments magical. ✨" },
    { title: "Something I've Never Told You 🤫", msg: "Sometimes when I'm sad, just knowing you exist in my life makes everything better. 💗" },
    { title: "A Promise I'm Making Today 📜", msg: "I promise to try harder, love better, and never take you for granted. You deserve nothing less. 🌟" },
    { title: "What Your Smile Does To Me ☀️", msg: "It makes the whole world stop. Genuinely. Everything goes quiet and all I see is you. 🦋" },
  ];

  let currentEntry = 0;
  let isOpen = false;

  container.innerHTML = `
    <div style="text-align:center;">
      <h3 style="font-family:var(--font-fancy);color:var(--text-dark);font-size:1.5rem;margin-bottom:0.5rem;">My Secret Love Diary 📖💕</h3>
      <p style="color:var(--text-mid);font-size:0.85rem;margin-bottom:1.5rem;">Tap the diary to reveal a secret...</p>
      <div id="diaryBook" style="cursor:pointer;display:inline-block;transition:transform 0.3s ease;">
        <div style="font-size:6rem;animation:heartBeat 2s ease-in-out infinite;">📖</div>
        <p style="color:var(--pink);font-family:var(--font-fancy);font-size:1.1rem;">Tap to open 💕</p>
      </div>
      <div id="diaryEntry" style="display:none;background:rgba(255,240,248,0.4);border:1px solid var(--glass-border);border-radius:1.5rem;padding:1.5rem;margin-top:1rem;text-align:left;">
        <h4 id="diaryTitle" style="font-family:var(--font-fancy);color:var(--text-dark);font-size:1.2rem;margin-bottom:1rem;text-align:center;"></h4>
        <p id="diaryMsg" style="font-family:var(--font-display);font-style:italic;color:var(--text-dark);line-height:1.8;font-size:1rem;"></p>
      </div>
      <div style="display:flex;gap:1rem;justify-content:center;margin-top:1rem;flex-wrap:wrap;">
        <button class="btn-start" id="prevDiary" style="font-size:0.85rem;padding:0.6rem 1.2rem;">◀ Prev</button>
        <span id="diaryCounter" style="display:flex;align-items:center;color:var(--text-mid);font-size:0.9rem;">1 / ${secretMessages.length}</span>
        <button class="btn-start" id="nextDiary" style="font-size:0.85rem;padding:0.6rem 1.2rem;">Next ▶</button>
      </div>
    </div>
  `;

  function showEntry() {
    const entry = secretMessages[currentEntry];
    container.querySelector('#diaryTitle').textContent = entry.title;
    container.querySelector('#diaryMsg').textContent = entry.msg;
    container.querySelector('#diaryCounter').textContent = `${currentEntry + 1} / ${secretMessages.length}`;
    container.querySelector('#diaryEntry').style.display = 'block';
    container.querySelector('#diaryBook').style.display = 'none';
    playSound('pop');
    spawnClickHeart(window.innerWidth / 2, window.innerHeight / 2);
  }

  container.querySelector('#diaryBook').addEventListener('click', showEntry);
  container.querySelector('#nextDiary').addEventListener('click', () => {
    currentEntry = (currentEntry + 1) % secretMessages.length;
    showEntry();
  });
  container.querySelector('#prevDiary').addEventListener('click', () => {
    currentEntry = (currentEntry - 1 + secretMessages.length) % secretMessages.length;
    showEntry();
  });
}

// ============================================
// ✨ NEW CUTE ACTIVITY 2: STICKER BOARD
// ============================================
function buildStickerBoard(container) {
  const stickers = ['💖','🌸','✨','💕','🦋','🌙','⭐','🌺','💫','🍓','🎀','🌈','💎','🧸','🍰','🌻','💌','🎵','🥺','😘','🌟','💝','🌿','🎊','💗'];

  container.innerHTML = `
    <div style="text-align:center;">
      <h3 style="font-family:var(--font-fancy);color:var(--text-dark);font-size:1.5rem;margin-bottom:0.3rem;">Sticker Board for Noor 🎨</h3>
      <p style="color:var(--text-mid);font-size:0.82rem;margin-bottom:1rem;">Pick stickers and place them on the board! 🌸</p>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;margin-bottom:1rem;padding:0.5rem;background:rgba(255,255,255,0.15);border-radius:1rem;">
        ${stickers.map(s => `<span class="sticker-picker" data-sticker="${s}" style="font-size:1.8rem;cursor:pointer;padding:0.2rem;border-radius:0.5rem;transition:transform 0.2s ease;display:inline-block;">${s}</span>`).join('')}
      </div>
      <div id="stickerBoard" style="position:relative;width:100%;height:220px;background:rgba(255,240,248,0.3);border:2px dashed var(--pink-light);border-radius:1.5rem;overflow:hidden;">
        <p style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--pink-light);font-family:var(--font-fancy);pointer-events:none;" id="boardHint">Tap here after picking a sticker 💕</p>
      </div>
      <button class="btn-start" id="clearBoard" style="margin-top:0.8rem;font-size:0.85rem;padding:0.6rem 1.2rem;">Clear Board 🗑️</button>
    </div>
  `;

  let selectedSticker = null;

  container.querySelectorAll('.sticker-picker').forEach(el => {
    el.addEventListener('click', () => {
      container.querySelectorAll('.sticker-picker').forEach(s => s.style.outline = 'none');
      el.style.outline = '2px solid var(--pink)';
      el.style.transform = 'scale(1.3)';
      setTimeout(() => el.style.transform = 'scale(1)', 200);
      selectedSticker = el.dataset.sticker;
    });
  });

  const board = container.querySelector('#stickerBoard');
  board.addEventListener('click', (e) => {
    if (!selectedSticker) return;
    const hint = container.querySelector('#boardHint');
    if (hint) hint.style.display = 'none';
    const rect = board.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const el = document.createElement('span');
    el.textContent = selectedSticker;
    el.style.cssText = `position:absolute;font-size:2rem;left:${x}px;top:${y}px;transform:translate(-50%,-50%);animation:bounceIn 0.3s ease;pointer-events:none;`;
    board.appendChild(el);
    playSound('pop');
  });

  container.querySelector('#clearBoard').addEventListener('click', () => {
    board.innerHTML = '<p style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--pink-light);font-family:var(--font-fancy);pointer-events:none;" id="boardHint">Tap here after picking a sticker 💕</p>';
    selectedSticker = null;
    container.querySelectorAll('.sticker-picker').forEach(s => s.style.outline = 'none');
  });
}

// ============================================
// ✨ NEW CUTE ACTIVITY 3: PROMISE JAR
// ============================================
function buildPromiseJar(container) {
  const promises = [
    "🌸 I promise to listen to you more carefully.",
    "💕 I promise to never make you feel unimportant.",
    "🥺 I promise to say sorry when I'm wrong.",
    "✨ I promise to always make you smile.",
    "💖 I promise to be patient with you.",
    "🌙 I promise to be there when you need me.",
    "🦋 I promise to grow into a better person for you.",
    "🎀 I promise to cherish every moment with you.",
    "💌 I promise to tell you how special you are every day.",
    "⭐ I promise this is all from the bottom of my heart.",
  ];

  let revealed = [];
  container.innerHTML = `
    <div style="text-align:center;">
      <h3 style="font-family:var(--font-fancy);color:var(--text-dark);font-size:1.5rem;margin-bottom:0.3rem;">Promise Jar 🫙💕</h3>
      <p style="color:var(--text-mid);font-size:0.82rem;margin-bottom:1rem;">Shake the jar to reveal my promises to you 🥺</p>
      <div id="promiseJar" style="font-size:5rem;cursor:pointer;display:inline-block;animation:heartBeat 2s ease-in-out infinite;margin-bottom:1rem;">🫙</div>
      <p style="color:var(--pink);font-family:var(--font-fancy);" id="jarHint">Tap the jar! 💕</p>
      <div id="promiseList" style="margin-top:1rem;text-align:left;max-height:200px;overflow-y:auto;padding-right:0.5rem;"></div>
      <p id="promiseDone" style="display:none;font-family:var(--font-fancy);color:var(--pink);font-size:1.1rem;margin-top:1rem;">All promises revealed! I mean every single one. 💖</p>
    </div>
  `;

  const shuffled = [...promises].sort(() => Math.random() - 0.5);

  container.querySelector('#promiseJar').addEventListener('click', () => {
    if (revealed.length >= shuffled.length) return;
    const promise = shuffled[revealed.length];
    revealed.push(promise);
    const p = document.createElement('div');
    p.style.cssText = `background:rgba(255,107,157,0.1);border-left:3px solid var(--pink);border-radius:0.5rem;padding:0.7rem 1rem;margin-bottom:0.5rem;font-family:var(--font-display);font-style:italic;color:var(--text-dark);font-size:0.95rem;animation:fadeInUp 0.4s ease;`;
    p.textContent = promise;
    const list = container.querySelector('#promiseList');
    list.appendChild(p);
    list.scrollTop = list.scrollHeight;
    playSound('pop');
    spawnClickHeart(window.innerWidth / 2, window.innerHeight / 2);

    container.querySelector('#jarHint').textContent = `${revealed.length} / ${shuffled.length} promises ✨`;
    if (revealed.length >= shuffled.length) {
      container.querySelector('#promiseJar').style.animation = 'none';
      container.querySelector('#promiseDone').style.display = 'block';
      playSound('celebration');
    }
  });
}

// =============== START FINAL ANIMATION ===============
function startFinalAnimation() {
  const yesBtn = document.getElementById('finalYes');
  if (yesBtn) {
    let scale = 1;
    const interval = setInterval(() => {
      if (document.getElementById('finalMain') && document.getElementById('finalMain').style.display !== 'none') {
        scale = Math.min(scale + 0.005, 1.5);
        yesBtn.style.transform = `scale(${scale})`;
      } else {
        clearInterval(interval);
      }
    }, 100);
  }
}

// =============== CONFETTI ===============
const confettiCanvas = document.getElementById('confettiCanvas');
const confCtx = confettiCanvas.getContext('2d');
let confettiParticles = [];
let confettiRunning = false;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

function startConfetti() {
  confettiRunning = true;
  confettiParticles = [];

  for (let i = 0; i < 150; i++) {
    confettiParticles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -window.innerHeight,
      w: 8 + Math.random() * 8,
      h: 8 + Math.random() * 8,
      color: `hsl(${Math.random() * 360}, 80%, 65%)`,
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }
  animateConfetti();
  setTimeout(() => { confettiRunning = false; }, 8000);
}

function animateConfetti() {
  if (!confettiRunning) {
    confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    return;
  }
  confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.rot += p.rotSpeed;
    if (p.y > window.innerHeight + 20) {
      p.y = -20;
      p.x = Math.random() * window.innerWidth;
    }
    confCtx.save();
    confCtx.translate(p.x, p.y);
    confCtx.rotate((p.rot * Math.PI) / 180);
    confCtx.fillStyle = p.color;
    if (p.shape === 'rect') {
      confCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    } else {
      confCtx.beginPath();
      confCtx.arc(0, 0, p.w / 2, 0, 2 * Math.PI);
      confCtx.fill();
    }
    confCtx.restore();
  });
  requestAnimationFrame(animateConfetti);
}

// =============== HEART RAIN ===============
function startHeartRain() {
  const hearts = ['💖','💗','💕','💓','💞','❤️','🌸','✨'];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'heartRainDrop';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
      el.style.animationDuration = (3 + Math.random() * 4) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 8000);
    }, i * 80);
  }
}

// =============== SOUNDS ===============
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    if (type === 'pop') {
      oscillator.frequency.setValueAtTime(600, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
      gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.15);
    } else if (type === 'celebration') {
      oscillator.type = 'sine';
      const notes = [523, 659, 784, 1047];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3);
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.3);
      });
    }
  } catch (e) {}
}

// ============================================
// ✨ NEW PAGE: YOU AND ME GALLERY & MATCH METER
// ============================================
let youAndMeBuilt = false;
function buildYouAndMe() {
  if (youAndMeBuilt) return;
  youAndMeBuilt = true;

  const grid = document.getElementById('youAndMeGrid');
  if (!grid) return;

  const stickers   = ['Mine 💍', 'Cute 🧸', 'Together 💑', 'Beautiful 🌸', 'Forever ♾️', 'Love 💖'];
  const rotations  = [-4, 3, -2, 4, -3, 2];
  const cardColors = [
    'rgba(255,182,193,0.25)',
    'rgba(221,160,221,0.25)',
    'rgba(255,218,185,0.25)',
    'rgba(176,224,230,0.25)',
    'rgba(255,182,193,0.25)',
    'rgba(221,160,221,0.25)',
  ];

  YOU_AND_ME_IMAGES.forEach((img, i) => {
    const card = document.createElement('div');
    card.className = 'ym-photo-card';
    card.style.setProperty('--card-rot', `${rotations[i]}deg`);
    card.style.setProperty('--card-bg', cardColors[i]);
    card.style.animationDelay = `${i * 0.2}s`;
    card.innerHTML = `
      <div class="ym-photo-wrapper">
        <img src="${img}" alt="Arafath &amp; Noor" loading="lazy" class="ym-photo-img" />
        <div class="ym-photo-overlay">
          <span class="ym-photo-heart">❤️</span>
          <span class="ym-photo-view">View 🔍</span>
        </div>
      </div>
      <div class="ym-photo-sticker">${stickers[i]}</div>
      <div class="ym-photo-caption">${YOU_AND_ME_CAPTIONS[i]}</div>
    `;
    card.addEventListener('click', () => {
      openLightbox(img);
      playSound('pop');
      spawnClickHeart(window.innerWidth / 2, window.innerHeight / 2);
    });
    grid.appendChild(card);
  });

  // Compatibility progress meter animation
  setTimeout(() => {
    const bar = document.getElementById('matchBar');
    const val = document.getElementById('matchVal');
    const txt = document.getElementById('matchText');
    if (!bar || !val || !txt) return;

    let percent = 0;
    const interval = setInterval(() => {
      percent += 1;
      if (percent >= 100) {
        percent = 100;
        clearInterval(interval);
        bar.style.width = '100%';
        val.textContent = '100% 💑';
        txt.textContent = 'Absolutely perfect! We were made for each other! 💑✨';
        playSound('celebration');
        startHeartRain();
      } else {
        bar.style.width = percent + '%';
        val.textContent = percent + '%';
        if (percent === 20) txt.textContent = 'Calculating love compatibility... 🔮';
        if (percent === 50) txt.textContent = 'Analyzing amazing chemistry... 🧪✨';
        if (percent === 80) txt.textContent = 'Adding extra sweetness and cute vibes... 🍬💞';
      }
    }, 25);
  }, 1500);
}

function resetToBeginning() {
  location.reload();
}

// =============== INIT ===============
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  createBgHearts();
  startLoading();

  // NO button: keep it contained inside its card (relative positioning)
  // It starts near the normal button position and runs away from there
  const noBtn = document.getElementById('noBtn');
  if (noBtn) {
    noBtn.style.position = 'absolute';
    noBtn.style.left = '60%';
    noBtn.style.top = '70%';
  }
  const finalNo = document.getElementById('finalNo');
  if (finalNo) {
    finalNo.style.position = 'absolute';
    finalNo.style.left = '60%';
    finalNo.style.top = '70%';
  }
});
