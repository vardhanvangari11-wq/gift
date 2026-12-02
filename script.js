/* =========================================================
   PERSONALIZED CONTENT CONFIGURATION
   (Edit photos or captions easily right here)
========================================================= */
const PHOTOS = [
  {
    src: 'photos/photo1.jpg',
    caption: 'Best photo that remains for long, and i dont think we can be like this anymore',
    placeholderLabel: 'Add your real photo as photos/photo1.jpg'
  }
  /*
    TO ADD MORE PHOTOS:
    1. Put photo2.jpg inside the "photos" folder.
    2. Uncomment the block below:
    ,
    {
      src: 'photos/photo2.jpg',
      caption: '[ADD YOUR CAPTION FOR PHOTO 2]',
      placeholderLabel: 'Add your real photo as photos/photo2.jpg'
    }
  */
];

const REASONS = [
  '“You’re the kindest, most beautiful soul, and my heart feels lucky to have you.”',
  '“Every message and every call from you makes me feel loved, valued, and important to someone special”',
  '“You’re my little piece of home, the place where my heart feels safe and happy.”',
  '“Your eyes have this magical way of pulling me closer, making me fall for you a little more every time.”',
  '“You’re not hard to handle, you’re just someone who deserves to be loved a little extra.”'
];

const LETTER_PARAGRAPHS = [
  'Hope this year brings you a beautiful new beginning, everything you’ve ever wished for, and all the happiness you deserve.',
  'Every moment with you feels like a complete day. The time we spend together becomes such a beautiful memory that even thinking about it makes me smile.',
  'I know what I am to you and how you see me, and I accept that. But I want you to know that you’re so much more special than you think. I can’t just let go of what I feel for you, even though I can’t always show it. These feelings will always stay with me, and I’ll carry them in my heart for a long time. I respect your choice, always.',
  'I know what you’ve been through, and the last thing I ever want is to become another reason for you to feel overwhelmed or hurt. I’ll always be there for you, whatever the situation may be. I’ll support you, stand by you, and care for you whenever you need me.',
  'And lastly, there’s one thing I wish I could say to you, but I’ll leave it unspoken…....Many more happy returns of the day, Sanju. ❤️'
];

/* =========================================================
   APP STATE & STAGE NAVIGATION
========================================================= */
let currentStage = 1;
const totalStages = 7;

function goToStage(stageNum) {
  if (stageNum < 1 || stageNum > totalStages) return;

  document.querySelectorAll('.stage').forEach((el) => el.classList.remove('active'));
  const target = document.getElementById(`stage-${stageNum}`);
  target.classList.add('active');
  currentStage = stageNum;

  document.querySelectorAll('#stage-indicator .dot').forEach((dot) => {
    const dotStage = Number(dot.dataset.stage);
    dot.classList.toggle('active', dotStage === stageNum);
    dot.classList.toggle('completed', dotStage < stageNum);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (stageNum === 7) {
    launchCelebrationConfetti();
  }
}

/* =========================================================
   GENTLE BUILT-IN MUSIC BOX (Web Audio API - No External File Needed)
   Starts ONLY after user interaction
========================================================= */
let audioCtx = null;
let isMusicPlaying = false;
let melodyTimer = null;
let noteStep = 0;

// Soft "Happy Birthday" music-box frequencies (Hz)
const MELODY_NOTES = [
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [349.23, 0.55], [329.63, 0.9],
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [392.00, 0.55], [349.23, 0.9],
  [261.63, 0.35], [261.63, 0.25], [523.25, 0.55], [440.00, 0.55], [349.23, 0.55], [329.63, 0.55], [293.66, 0.9],
  [466.16, 0.35], [466.16, 0.25], [440.00, 0.55], [349.23, 0.55], [392.00, 0.55], [349.23, 1.1]
];

function playSoftNote(freq, duration) {
  if (!audioCtx || !isMusicPlaying) return;
  const now = audioCtx.currentTime;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration * 1.15);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + duration * 1.2);
}

function scheduleNextNote() {
  if (!isMusicPlaying) return;
  const [freq, dur] = MELODY_NOTES[noteStep % MELODY_NOTES.length];
  playSoftNote(freq, dur);
  noteStep++;
  melodyTimer = setTimeout(scheduleNextNote, dur * 1000);
}

function updateSoundButton() {
  const icon = document.getElementById('sound-icon');
  const label = document.getElementById('sound-label');
  if (isMusicPlaying) {
    icon.textContent = '🔊';
    label.textContent = 'Music On';
  } else {
    icon.textContent = '🔇';
    label.textContent = 'Music Off';
  }
}

function startMusic() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  if (!isMusicPlaying) {
    isMusicPlaying = true;
    updateSoundButton();
    scheduleNextNote();
  }
}

function stopMusic() {
  isMusicPlaying = false;
  clearTimeout(melodyTimer);
  updateSoundButton();
}

document.getElementById('sound-toggle').addEventListener('click', () => {
  if (isMusicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

/* =========================================================
   STAGE 1: WELCOME SCREEN
========================================================= */
document.getElementById('btn-open-surprise').addEventListener('click', () => {
  const giftBox = document.getElementById('gift-box');
  giftBox.classList.add('opening');
  startMusic(); // Starts gentle music only after recipient clicks

  setTimeout(() => {
    goToStage(2);
  }, 550);
});

/* =========================================================
   STAGE 2: BIRTHDAY COUNTDOWN (3rd Dec)
========================================================= */
function updateCountdown() {
  const now = new Date();
  const year = now.getFullYear();

  // Check if today IS December 3rd
  if (now.getMonth() === 11 && now.getDate() === 3) {
    document.getElementById('countdown-status').textContent = '🎉 Today is 3rd Dec — Happy Birthday, Pinky! 🎉';
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }

  let target = new Date(year, 11, 3, 0, 0, 0); // Month 11 = December
  if (now > target) {
    target = new Date(year + 1, 11, 3, 0, 0, 0);
  }

  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById('btn-to-cake').addEventListener('click', () => goToStage(3));

/* =========================================================
   STAGE 3: HARRY POTTER PINK STEP CAKE
========================================================= */
const btnLight = document.getElementById('btn-light-candles');
const btnBlow = document.getElementById('btn-blow-candles');
const btnToReasons = document.getElementById('btn-to-reasons');
const wishBanner = document.getElementById('cake-wish-banner');

btnLight.addEventListener('click', () => {
  document.querySelectorAll('.flame').forEach((f) => f.classList.remove('hidden'));
  document.querySelectorAll('.smoke').forEach((s) => s.classList.add('hidden'));
  btnLight.classList.add('hidden');
  btnBlow.classList.remove('hidden');
});

btnBlow.addEventListener('click', () => {
  document.querySelectorAll('.flame').forEach((f) => f.classList.add('hidden'));
  document.querySelectorAll('.smoke').forEach((s) => {
    s.classList.remove('hidden');
  });

  btnBlow.classList.add('hidden');
  wishBanner.classList.remove('hidden');
  btnToReasons.classList.remove('hidden');
  launchCelebrationConfetti();
});

btnToReasons.addEventListener('click', () => goToStage(4));

/* =========================================================
   STAGE 4: 5 REASONS I LOVE YOU
========================================================= */
let revealedCount = 0;
const reasonCard = document.getElementById('reason-card-display');
const reasonNumberEl = document.getElementById('reason-number');
const reasonTextEl = document.getElementById('reason-text');
const reasonsCounterEl = document.getElementById('reasons-counter');
const btnTapReason = document.getElementById('btn-tap-reason');
const btnToMemories = document.getElementById('btn-to-memories');
const heartTriggers = document.querySelectorAll('.heart-trigger');

function revealReason(index) {
  reasonCard.classList.remove('pop');
  void reasonCard.offsetWidth; // trigger reflow for replayable pop animation
  reasonCard.classList.add('pop');

  reasonNumberEl.textContent = `Reason ${index + 1} of ${REASONS.length}`;
  reasonTextEl.textContent = REASONS[index];

  heartTriggers[index].classList.add('revealed');
  heartTriggers.forEach((h) => h.classList.remove('active-next'));

  const nextUnrevealed = Array.from(heartTriggers).findIndex((h) => !h.classList.contains('revealed'));
  if (nextUnrevealed !== -1) {
    heartTriggers[nextUnrevealed].classList.add('active-next');
    reasonsCounterEl.textContent = `Tap the heart to reveal reason ${nextUnrevealed + 1} of ${REASONS.length}`;
  } else {
    reasonsCounterEl.textContent = 'All 5 reasons revealed 💖';
    btnTapReason.classList.add('hidden');
    btnToMemories.classList.remove('hidden');
  }
}

btnTapReason.addEventListener('click', () => {
  const nextIndex = Array.from(heartTriggers).findIndex((h) => !h.classList.contains('revealed'));
  if (nextIndex !== -1) {
    revealReason(nextIndex);
  }
});

heartTriggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.index);
    revealReason(idx);
  });
});

btnToMemories.addEventListener('click', () => goToStage(5));

/* =========================================================
   STAGE 5: PHOTO MEMORIES GALLERY
========================================================= */
let currentPhotoIndex = 0;
const galleryTrack = document.getElementById('gallery-track');
const galleryCaption = document.getElementById('gallery-caption');
const galleryDots = document.getElementById('gallery-dots');

function buildGallery() {
  galleryTrack.innerHTML = '';
  galleryDots.innerHTML = '';

  PHOTOS.forEach((photo, idx) => {
    const slide = document.createElement('div');
    slide.className = 'gallery-slide';

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = 'lazy';

    // Graceful placeholder if user hasn't added their real photo file yet
    img.onerror = () => {
      slide.innerHTML = `
        <div class="photo-placeholder">
          <div style="font-size:2.4rem;">📷</div>
          <strong>[PHOTO PLACEHOLDER]</strong>
          <p>${photo.placeholderLabel}</p>
        </div>
      `;
    };

    slide.appendChild(img);
    galleryTrack.appendChild(slide);

    const dot = document.createElement('span');
    dot.addEventListener('click', () => showPhoto(idx));
    galleryDots.appendChild(dot);
  });

  showPhoto(0);
}

function showPhoto(index) {
  if (PHOTOS.length === 0) return;
  currentPhotoIndex = (index + PHOTOS.length) % PHOTOS.length;
  galleryTrack.style.transform = `translateX(-${currentPhotoIndex * 100}%)`;
  galleryCaption.textContent = `“${PHOTOS[currentPhotoIndex].caption}”`;

  Array.from(galleryDots.children).forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentPhotoIndex);
  });
}

document.getElementById('btn-prev-photo').addEventListener('click', () => showPhoto(currentPhotoIndex - 1));
document.getElementById('btn-next-photo').addEventListener('click', () => showPhoto(currentPhotoIndex + 1));

// Touch Swipe Support for Mobile
let touchStartX = 0;
const swipeArea = document.getElementById('gallery-swipe-area');
swipeArea.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

swipeArea.addEventListener('touchend', (e) => {
  const diffX = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diffX) > 40) {
    if (diffX < 0) showPhoto(currentPhotoIndex + 1);
    else showPhoto(currentPhotoIndex - 1);
  }
}, { passive: true });

buildGallery();
document.getElementById('btn-to-letter').addEventListener('click', () => goToStage(6));

/* =========================================================
   STAGE 6: ENVELOPE & PERSONAL LETTER
========================================================= */
const envelopeWrapper = document.getElementById('envelope-wrapper');
const envelope = document.getElementById('envelope');
const envelopeHint = document.getElementById('envelope-hint');
const letterPaper = document.getElementById('letter-paper');
const letterBody = document.getElementById('letter-body');
const btnSkipTyping = document.getElementById('btn-skip-typing');
const btnToFinal = document.getElementById('btn-to-final');

let letterOpened = false;
let typingCancelled = false;
let typingTimer = null;

function renderFullLetter() {
  typingCancelled = true;
  clearTimeout(typingTimer);
  letterBody.innerHTML = '';
  LETTER_PARAGRAPHS.forEach((para) => {
    const p = document.createElement('p');
    p.textContent = para;
    letterBody.appendChild(p);
  });
  btnSkipTyping.classList.add('hidden');
  btnToFinal.classList.remove('hidden');
}

function typeLetterParagraphs(pIndex = 0, charIndex = 0) {
  if (typingCancelled) return;
  if (pIndex >= LETTER_PARAGRAPHS.length) {
    btnSkipTyping.classList.add('hidden');
    btnToFinal.classList.remove('hidden');
    return;
  }

  let currentP = letterBody.children[pIndex];
  if (!currentP) {
    currentP = document.createElement('p');
    letterBody.appendChild(currentP);
  }

  const text = LETTER_PARAGRAPHS[pIndex];
  if (charIndex < text.length) {
    currentP.textContent += text[charIndex];
    typingTimer = setTimeout(() => typeLetterParagraphs(pIndex, charIndex + 1), 22);
  } else {
    typingTimer = setTimeout(() => typeLetterParagraphs(pIndex + 1, 0), 320);
  }
}

function openEnvelope() {
  if (letterOpened) return;
  letterOpened = true;
  envelope.classList.add('open');
  envelopeHint.textContent = 'Reading from the heart...';

  setTimeout(() => {
    envelopeWrapper.classList.add('hidden');
    envelopeHint.classList.add('hidden');
    letterPaper.classList.remove('hidden');
    btnSkipTyping.classList.remove('hidden');
    typingCancelled = false;
    letterBody.innerHTML = '';
    typeLetterParagraphs(0, 0);
  }, 700);
}

envelopeWrapper.addEventListener('click', openEnvelope);
envelopeWrapper.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope();
});

btnSkipTyping.addEventListener('click', renderFullLetter);
btnToFinal.addEventListener('click', () => goToStage(7));

/* =========================================================
   STAGE 7: FINAL SURPRISE & REPLAY
========================================================= */
document.getElementById('btn-reveal-surprise').addEventListener('click', function () {
  document.getElementById('special-surprise-box').classList.remove('hidden');
  this.classList.add('hidden');
  launchCelebrationConfetti();
});

document.getElementById('btn-replay').addEventListener('click', () => {
  // Reset Stage 1 gift box
  document.getElementById('gift-box').classList.remove('opening');

  // Reset Stage 3 cake
  document.querySelectorAll('.flame, .smoke').forEach((el) => el.classList.add('hidden'));
  btnLight.classList.remove('hidden');
  btnBlow.classList.add('hidden');
  btnToReasons.classList.add('hidden');
  wishBanner.classList.add('hidden');

  // Reset Stage 4 reasons
  heartTriggers.forEach((h, i) => {
    h.classList.remove('revealed', 'active-next');
    if (i === 0) h.classList.add('active-next');
  });
  reasonNumberEl.textContent = 'Tap a Heart Above';
  reasonTextEl.textContent = "Each heart holds a quiet truth about why you're so special to me...";
  reasonsCounterEl.textContent = 'Tap the heart to reveal reason 1 of 5';
  btnTapReason.classList.remove('hidden');
  btnToMemories.classList.add('hidden');

  // Reset Stage 5 gallery
  showPhoto(0);

  // Reset Stage 6 letter
  letterOpened = false;
  typingCancelled = true;
  clearTimeout(typingTimer);
  envelope.classList.remove('open');
  envelopeWrapper.classList.remove('hidden');
  envelopeHint.classList.remove('hidden');
  envelopeHint.textContent = 'Tap the pink envelope to open your letter';
  letterPaper.classList.add('hidden');
  letterBody.innerHTML = '';
  btnToFinal.classList.add('hidden');

  // Reset Stage 7 extra surprise
  document.getElementById('special-surprise-box').classList.add('hidden');
  document.getElementById('btn-reveal-surprise').classList.remove('hidden');

  goToStage(1);
});

/* =========================================================
   BACKGROUND ANIMATIONS: FALLING ROSE PETALS & FLOATING HEARTS
========================================================= */
const petalCanvas = document.getElementById('petal-canvas');
const pCtx = petalCanvas.getContext('2d');
let petals = [];

function resizeCanvases() {
  petalCanvas.width = window.innerWidth;
  petalCanvas.height = window.innerHeight;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function initPetals() {
  const count = window.innerWidth < 600 ? 16 : 26;
  petals = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: 6 + Math.random() * 8,
    speedY: 0.6 + Math.random() * 1.1,
    speedX: -0.4 + Math.random() * 0.8,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    color: Math.random() > 0.4 ? 'rgba(248, 187, 208, 0.72)' : 'rgba(255, 255, 255, 0.8)'
  }));
}

function animatePetals() {
  pCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);

  petals.forEach((p) => {
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.y * 0.01) * 0.35;
    p.angle += p.spin;

    if (p.y > petalCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * petalCanvas.width;
    }

    pCtx.save();
    pCtx.translate(p.x, p.y);
    pCtx.rotate(p.angle);
    pCtx.fillStyle = p.color;
    pCtx.beginPath();
    pCtx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();
  });

  requestAnimationFrame(animatePetals);
}

// Floating Pink Hearts Spawner
const heartsLayer = document.getElementById('floating-hearts-layer');
function spawnFloatingHeart() {
  const heart = document.createElement('span');
  heart.className = 'bg-heart';
  heart.textContent = Math.random() > 0.3 ? '💗' : '🌸';
  heart.style.left = `${Math.random() * 96}%`;
  heart.style.fontSize = `${12 + Math.random() * 14}px`;
  const duration = 7 + Math.random() * 6;
  heart.style.animationDuration = `${duration}s`;
  heartsLayer.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(spawnFloatingHeart, 1100);

/* =========================================================
   CELEBRATION CONFETTI BURST (Cake Blow-out & Stage 7)
========================================================= */
const confettiCanvas = document.getElementById('confetti-canvas');
const cCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiRunning = false;

function launchCelebrationConfetti() {
  const colors = ['#F8BBD0', '#F48FB1', '#FFFFFF', '#D4AF37', '#E6D7F5', '#D96B98'];
  for (let i = 0; i < 85; i++) {
    confettiPieces.push({
      x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 160,
      y: confettiCanvas.height * 0.45,
      vx: (Math.random() - 0.5) * 10,
      vy: -4 - Math.random() * 8,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      life: 1
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    animateConfetti();
  }
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter((c) => c.life > 0.02 && c.y < confettiCanvas.height + 20);

  confettiPieces.forEach((c) => {
    c.x += c.vx;
    c.y += c.vy;
    c.vy += 0.22; // gentle gravity
    c.rotation += c.vr;
    c.life -= 0.008;

    cCtx.save();
    cCtx.globalAlpha = c.life;
    cCtx.translate(c.x, c.y);
    cCtx.rotate((c.rotation * Math.PI) / 180);
    cCtx.fillStyle = c.color;
    cCtx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.65);
    cCtx.restore();
  });

  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

window.addEventListener('resize', resizeCanvases);
resizeCanvases();
initPetals();
animatePetals();
