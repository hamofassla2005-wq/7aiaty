// Aya's birthday experience — no libraries required.
let currentLanguage = 'en';
let currentTheme = 'velvet';
const splashScreen = document.getElementById('splashScreen');
const splashEnter = document.getElementById('splashEnter');
let splashDismissed = false;
let splashTimer;

function dismissSplash() {
  if (splashDismissed) return;
  splashDismissed = true;
  window.clearTimeout(splashTimer);
  splashScreen.classList.add('is-leaving');
  splashScreen.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  window.setTimeout(() => {
    splashScreen.hidden = true;
  }, 800);
}

document.body.style.overflow = 'hidden';
splashEnter.focus();
splashEnter.addEventListener('click', () => {
  dismissSplash();
  if (backgroundMusic && backgroundMusic.paused) {
    backgroundMusic.play().then(() => {
      if (typeof updateSoundToggle === 'function') updateSoundToggle(true);
    }).catch(() => {});
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !splashDismissed) dismissSplash();
});
splashTimer = window.setTimeout(dismissSplash, 6400);

const stars = document.getElementById('stars');
for (let i = 0; i < 72; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
  star.style.animationDelay = `${Math.random() * 4}s`;
  if (Math.random() > .8) {
    star.style.width = '3px';
    star.style.height = '3px';
  }
  stars.appendChild(star);
}

// Generate ambient floating bokeh hearts in the background
const ambientHeartsContainer = document.getElementById('ambientHearts');
if (ambientHeartsContainer) {
  const heartSymbols = ['♡', '♥', '✧', '♡', '✦'];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement('span');
    heart.className = 'ambient-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    const size = 14 + Math.random() * 20;
    const duration = 18 + Math.random() * 18;
    const delay = -(Math.random() * 32);
    const left = Math.random() * 98;
    const drift = (Math.random() - 0.5) * 90;
    const opacity = 0.12 + Math.random() * 0.16;
    
    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.setProperty('--duration', `${duration}s`);
    heart.style.setProperty('--delay', `${delay}s`);
    heart.style.setProperty('--drift', `${drift}px`);
    heart.style.setProperty('--target-opacity', `${opacity}`);
    ambientHeartsContainer.appendChild(heart);
  }
}

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Expand each reason with a little personal note.
const reasonNotes = {
  en: {
    '01': 'Your smile is my favorite notification. One look at it, and a hard day gets softer.',
    '02': 'I hope you give yourself the same patience and kindness you give everyone else.',
    '03': 'The care you put into your work says so much about the beautiful person you are.',
    '04': 'Even the things you think are small are part of what makes you unforgettable to me.',
    '05': 'No scan, chart, or equation could explain it. My heart just knows: it is you.'
  },
  ar: {
    '01': 'ضحكتك أحلى خبر ممكن يوصلني؛ لمحة منها كفاية تخلّي أصعب يوم أهون.',
    '02': 'أتمنى تدي لنفسك نفس الصبر والحنية اللي بتديهم لكل اللي حواليكي.',
    '03': 'اهتمامك بشغلك بيحكي قد إيه إنتِ إنسانة جميلة وحنينة.',
    '04': 'حتى التفاصيل الصغيرة اللي مش بتاخدي بالك منها هي اللي بتخليكي مميزة.',
    '05': 'مفيش أشعة ولا معادلة تقدر تفسرها... قلبي عارف إنك إنتِ.'
  }
};
document.querySelectorAll('.reason').forEach((button) => {
  button.addEventListener('click', () => {
    const wasActive = button.classList.contains('active');
    document.querySelectorAll('.reason').forEach((item) => {
      item.classList.remove('active');
      const oldNote = item.querySelector('.reason-note');
      if (oldNote) oldNote.remove();
      item.querySelector('.reason-plus').textContent = '+';
    });
    if (!wasActive) {
      button.classList.add('active');
      button.querySelector('.reason-plus').textContent = '×';
      const note = document.createElement('span');
      note.className = 'reason-note';
      note.dataset.i18n = `reasonNote${button.dataset.reason}`;
      note.textContent = reasonNotes[currentLanguage][button.dataset.reason];
      note.style.cssText = 'grid-column:2/4;color:var(--muted);font-size:12px;line-height:1.8;padding:0 0 8px;animation:fadeIn .3s ease';
      button.appendChild(note);
    }
  });
});

// Local photo preview. To publish photos, add them to the project and reference them in HTML.
document.querySelectorAll('.photo-slot input').forEach((input) => {
  input.addEventListener('change', () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast(currentLanguage === 'ar' ? 'من فضلك اختاري ملف صورة.' : 'Please choose an image file.');
      return;
    }
    const slot = input.closest('.photo-slot');
    const img = slot.querySelector('img');
    const placeholder = slot.querySelector('.photo-placeholder');
    const reader = new FileReader();
    reader.onload = () => {
      img.src = reader.result;
      img.hidden = false;
      placeholder.style.display = 'none';
      showToast(currentLanguage === 'ar'
        ? 'تمت معاينة الصورة! أضيفي ملفها إلى المشروع لنشرها.'
        : 'Photo preview added! Add the image file to the project to publish it.');
    };
    reader.readAsDataURL(file);
  });
});

const modal = document.getElementById('giftModal');
function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('closeModal').focus();
  burstHearts();
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  document.getElementById('giftButton').focus();
}
document.getElementById('giftButton').addEventListener('click', openModal);
document.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

function burstHearts() {
  const symbols = ['♡', '✦', '♥', '✧'];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement('span');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    const heartColor = currentTheme === 'velvet'
      ? (Math.random() > .5 ? '#ff7eb3' : '#f3c677')
      : (Math.random() > .5 ? '#b85275' : '#c99a5b');
    heart.style.cssText = `position:fixed;left:${35 + Math.random() * 30}%;top:${40 + Math.random() * 20}%;z-index:50;pointer-events:none;color:${heartColor};font-size:${12 + Math.random() * 22}px;transition:transform 1.3s ease,opacity 1.3s ease;opacity:1`;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random() - .5) * 500}px,${-100 - Math.random() * 350}px) rotate(${Math.random() * 300}deg)`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 1500);
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 3500);
}

// Browsers require a user gesture before starting audio, so music starts from this button.
const soundToggle = document.getElementById('soundToggle');
const backgroundMusic = document.getElementById('backgroundMusic');

if (!soundToggle || !backgroundMusic) {
  console.error('Sound button or audio element was not found.');
} else {
  const soundText = soundToggle.querySelector('span');

  function updateSoundToggle(isPlaying) {
    if (soundText) {
      soundText.textContent = currentLanguage === 'ar'
        ? (isPlaying ? 'الصوت يعمل' : 'الصوت متوقف')
        : (isPlaying ? 'sound on' : 'sound off');
    }
    soundToggle.setAttribute('aria-pressed', String(isPlaying));
    const label = currentLanguage === 'ar'
      ? (isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى')
      : (isPlaying ? 'Turn music off' : 'Turn music on');
    soundToggle.setAttribute('aria-label', label);
    soundToggle.title = label;

    const vinyl = document.getElementById('vinylPlayer');
    if (vinyl) {
      vinyl.classList.toggle('is-playing', isPlaying);
    }
  }

  soundToggle.addEventListener('click', async () => {
    if (!backgroundMusic.paused) {
      backgroundMusic.pause();
      updateSoundToggle(false);
      return;
    }

    try {
      await backgroundMusic.play();
      updateSoundToggle(true);
    } catch (error) {
      console.error('Audio playback failed:', error);
      showToast(currentLanguage === 'ar'
        ? 'تعذّر تشغيل الموسيقى. تأكدي من وجود ملف MP3 داخل مجلد الموسيقى.'
        : 'Music could not be played. Check that the MP3 file is in the music folder.');
      updateSoundToggle(false);
    }
  });

  backgroundMusic.addEventListener('error', () => {
    console.error('The music file could not be loaded:', backgroundMusic.currentSrc);
    updateSoundToggle(false);
  });

  backgroundMusic.addEventListener('pause', () => updateSoundToggle(false));
  backgroundMusic.addEventListener('playing', () => updateSoundToggle(true));
}

const translations = {
  en: {
    pageTitle: 'For Aya, With All My Heart ✦',
    brand: 'a little universe',
    brandFor: 'for Aya',
    brandAria: 'For Aya home',
    splashTransmission: 'AYA · A SPECIAL TRANSMISSION',
    splashKicker: 'A little message for your heart <span>✦</span>',
    splashTitle: 'In every picture…<br>you are <em>my favorite&nbsp;view.</em>',
    splashSubtitle: 'Happy birthday, Aya — you light up my heart <span>♡</span>',
    splashEnter: 'Open your surprise <span aria-hidden="true">→</span>',
    splashStatus: 'Preparing your surprise',
    languageLabel: 'Choose language',
    heroEyebrow: 'A SPECIAL TRANSMISSION · JUST FOR YOU',
    scanLabel: 'HEART / 001',
    loveDetected: 'LOVE DETECTED',
    heroIntro: 'To my favorite person, my beautiful doctor…',
    heroTitle: 'Happy Birthday,<br><em>Aya.</em>',
    heroSub: "If love had an image, <span>you'd be my favorite view.</span>",
    heroArabic: 'Happy birthday to the most beautiful part of my life, my heart’s doctor. ❤️',
    scrollCue: '<span class="scroll-line"></span> SCROLL TO OPEN YOUR GIFT <span>↓</span>',
    cornerLeft: 'AXIAL // 01<br>LOVE_PROTOCOL: ACTIVE',
    cornerRight: 'AYA.exe<br>RUNNING IN MY HEART',
    letterEyebrow: '01 / A NOTE FROM ME',
    letterHeading: 'A few words from<br><em>my heart to yours.</em>',
    letterLabel: 'PERSONAL LETTER',
    forAya: '♡ FOR AYA',
    letterHi: 'My dearest Aya,',
    letterPara1: "You're the kind of person who makes an ordinary day feel like something worth remembering. I love your smile, your kindness, the way you care, and all the little things that make you <em>you.</em>",
    letterPara2: "You spend your days looking closely, finding answers in images that others might not understand. But here's one thing I hope you'll always see clearly: <strong>you are loved more than words can show.</strong>",
    letterPara3: "On your birthday, I wish you peaceful days, beautiful surprises, dreams that come true, and a thousand reasons to smile. And if I get to be part of those smiles, I'll consider myself the luckiest person alive.",
    letterArabic: 'Aya, my loveliest surprise and kindest heart… May your new year be just like you: beautiful, warm, and full of things that make you happy. May all your wishes come true, and may your smile always shine. I love you more than words can say. ❤️',
    signature: 'Always, with all my heart <span>♡</span>',
    letterStamp: 'MADE<br>WITH<br>LOVE',
    radiologyEyebrow: '02 / A LITTLE MEDICAL MAGIC',
    radiologyHeading: 'Doctor by profession.<br><em>Magic by nature.</em>',
    radiologyCopy: "You read scans to find what matters. I don't need an MRI to know what matters most to me.",
    scanMind: '01 / THE MIND',
    scanMindCopy: 'Brilliant in every dimension.',
    scanHeart: '02 / THE HEART',
    scanHeartCopy: 'Diagnosis: dangerously lovable.',
    scanSoul: '03 / THE SOUL',
    scanSoulCopy: 'Rare. Radiant. One of a kind.',
    radiologyFoot: "NOT A REAL MEDICAL SCAN — JUST A HEART THAT'S VERY SURE.",
    reasonsEyebrow: '03 / THE THINGS I LOVE',
    reasonsHeading: 'If I had to choose<br><em>a thousand times…</em>',
    reasonsCopy: "I'd still choose you. Here's a tiny start to the list.",
    reason1: 'The way your smile changes the whole room.',
    reason2: 'Your strength, even on the days you feel tired.',
    reason3: 'Your beautiful heart and the care you give people.',
    reason4: "All the little things you probably don't notice about yourself.",
    reason5: "Simply because you're Aya. And that's everything.",
    reasonHint: 'TAP EACH LINE TO REVEAL A LITTLE MORE ✦',
    reasonsIntro: 'IF YOU EVER FORGET...',
    reasonsTitle: 'Here are a few reasons <span>I love you</span>',
    reasonNote01: reasonNotes.en['01'],
    reasonNote02: reasonNotes.en['02'],
    reasonNote03: reasonNotes.en['03'],
    reasonNote04: reasonNotes.en['04'],
    reasonNote05: reasonNotes.en['05'],
    card1Title: 'Your Beautiful Soul',
    card1Copy: 'You make ordinary moments feel like the most beautiful memories.',
    card2Title: 'Your Kind Heart',
    card2Copy: 'You chose a profession that helps people, and that says so much about you.',
    card3Title: 'The Way You Make Me Feel',
    card3Copy: 'Somehow, just talking to you makes even my hardest days better.',
    secondLetterEyebrow: 'A LETTER FOR YOU',
    secondLetterTitle: 'My Dearest Aya,',
    secondLetter1: 'If I could give you one thing in life, I would give you the ability to see yourself through my eyes. Only then would you understand how incredibly special you are to me.',
    secondLetter2: 'I hope this new year of your life brings you success in your career, peace in your heart, endless reasons to smile, and all the happiness you deserve.',
    secondLetter3: "Keep being the amazing doctor, beautiful soul, and wonderful girl that you are. I will always be proud of you and the dreams you're working so hard to achieve.",
    secondSignature: 'Forever cheering for you,<br><span>Your Favorite Person ❤️</span>',
    discoveryLine: 'You will always be my favorite discovery, Aya. ❤️',
    galleryEyebrow: '04 / MY FAVORITE PERSON',
    galleryHeading: 'Every picture of you<br><em>feels like home.</em>',
    galleryCopy: "If I could keep one moment forever, I'd choose one where I see you laughing. ❤️",
    photoAlt1: 'My beautiful Aya',
    photoAlt2: 'A beautiful memory of Aya',
    photoAlt3: 'Aya, someone very special',
    photoLabel1: 'MY FAVORITE VIEW',
    photoTitle1: 'Your eyes tell a story ❤️',
    photoCopy1: 'Among all the beautiful things, my eyes always choose you.',
    photoLabel2: 'THE WAY YOU SMILE',
    photoTitle2: 'Your smile is my peace',
    photoCopy2: 'Your smile alone can turn an entire day around.',
    photoLabel3: 'ALWAYS YOU',
    photoTitle3: 'You are my choice',
    photoCopy3: "If I could go back, I'd choose you again, every time. 💗",
    galleryEnding: "Every picture of you reminds me how lucky I am to have you in my life. ♡",
    finalEyebrow: 'FINAL CHAPTER · ONE LAST THING ✦',
    finalHeading: 'My favorite<br><em>part of the universe</em><br>is you.',
    finalCopy: 'Whatever this new year of your life brings, I hope you remember how special you are — not just today, but every ordinary day after it.',
    finalArabic: 'Happy birthday, Aya. May every day be as lovely as you, and may I always see you happy, successful, and living your dreams. ❤️',
    giftButton: '<span>OPEN YOUR FINAL SURPRISE</span><b>♡</b>',
    finalSign: 'Made with love, just for Aya <span>♥</span>',
    footerEdition: 'AYA · BIRTHDAY EDITION',
    footerMade: 'BUILT WITH CODE. SENT WITH LOVE. <b>✦</b>',
    close: 'Close',
    modalEyebrow: 'A LITTLE SECRET FOR YOU',
    modalTitle: 'Aya, you are<br><em>my once in a lifetime.</em>',
    modalArabic: "I don't need a special occasion to tell you how precious you are to me, but today is another chance to remind you that having you in my life is a blessing. I love you, Aya. ❤️",
    modalEnd: 'Happy Birthday, beautiful. ✦',
    modalButton: 'KEEP THIS IN YOUR HEART ♡',

    reportHospital: 'HOSPITAL OF UNCONDITIONAL LOVE',
    reportDept: 'Department of Cardiology & Radiology',
    reportStatus: 'CLINICALLY PROVEN',
    reportPatientLabel: 'PATIENT / DOCTOR:',
    reportPatient: 'Dr. Aya (The Queen of Hearts)',
    reportDateLabel: 'EXAM DATE:',
    reportDate: 'Your Special Birthday',
    reportPulseLabel: 'HEART RATE:',
    reportPulse: '140 BPM (Whenever I look at you)',
    reportBloodTypeLabel: 'BLOOD TYPE:',
    reportBloodType: '100% Pure Sweetness',
    reportFindingsTitle: 'RADIOLOGY FINDINGS & DIAGNOSIS:',
    reportFindings: 'Scan reveals an extraordinarily beautiful heart, completely innocent of any flaws, and hopelessly loved. Continuous high levels of charm and radiant kindness detected.',
    reportRxTitle: 'PRESCRIBED TREATMENT:',
    reportRx: 'Daily doses of infinite smiles, warm coffee, peace of mind, and endless love from the person who made this site.',
    reportStampTop: 'OFFICIAL STAMP',
    reportStampMid: 'CERTIFIED LOVE',
    reportStampBot: 'DR. AYA FOREVER',

    openWhenEyebrow: 'SPECIAL CAPSULES · JUST FOR YOU',
    openWhenHeading: 'Open whenever<br><em>you need a little warmth.</em>',
    openWhenCopy: 'Little reminders waiting for the right moment. Click any envelope whenever you need it.',
    capsuleTag1: 'AFTER A LONG SHIFT',
    capsuleTitle1: 'Open after a long hospital shift',
    capsulePreview: 'Click to open letter ✉️',
    capsuleBadge1: '🩺 For Dr. Aya',
    capsuleHeading1: 'For every effort that makes a difference…',
    capsuleBody1: 'I know working in the hospital and focusing on cases and scans takes all your energy. But I want to remind you that your hard work never goes unseen. You bring hope and comfort to so many people every day. I am endlessly proud of your strength and resilience. Rest now, have a warm drink, and remember that my heart is always cheering for you and waiting for your smile to brighten the day. ☕🤍',
    capsuleTag2: 'WHEN YOU NEED A SMILE',
    capsuleTitle2: 'Open when you feel down and need to smile',
    capsuleBadge2: '☕ Just a reminder',
    capsuleHeading2: 'Your smile is too precious!',
    capsuleBody2: "If anything upset you today, just remember that your smile is my whole paradise. Nothing in this world is worth disturbing your peace or dimming your radiant kindness. Leave all the worries behind, and remember there's someone here who loves you and would do anything to see you laughing. Smile right now, because the world is brighter when you do! 😊✨",
    capsuleTag3: 'WHEN YOU MISS ME',
    capsuleTitle3: 'Open when you feel longing or miss me',
    capsuleBadge3: '💗 In my heart',
    capsuleHeading3: 'You are never alone…',
    capsuleBody3: "Even when we are apart or the day keeps us busy, you never leave my thoughts for a single second. You are in every beautiful thought and in every prayer from my heart. Don't ever feel alone... you live inside my heart, safe and surrounded by all my love. No distance can ever lessen how much you mean to me. I love you so much. 💕",
    capsuleTag4: 'A PROUD MOMENT',
    capsuleTitle4: 'Open on a day you are proud of your achievement',
    capsuleBadge4: '🌟 Big Congratulations',
    capsuleHeading4: 'I always knew you could do it!',
    capsuleBody4: 'Huge congratulations, my clever doctor! I never had a single doubt about your brilliance. Your dedication and ambition inspire me every single day. This is just one step on your journey toward all the great dreams you will achieve. I am the proudest person alive today, forever standing by your side and cheering for you with unending love. 🏆🎉',

    cakeEyebrow: 'BIRTHDAY WISH · MAKE A WISH ✦',
    cakeHeading: 'Blow the candle,<br><em>make a wish.</em>',
    cakeCopy: 'Close your eyes, think of the happiest thing you desire, and blow out the candle on your cake.',
    cakeBlowBtn: '🎂 Make a wish & blow the candle ✦',
    wishBadge: "✨ AYA'S BIRTHDAY WISH SENT ✨",
    wishTitle: 'May all your sweetest wishes come true! ❤️',
    wishCopy: 'Your wish has traveled straight to the stars! Wishing you a year full of happiness, health, peace of mind, and limitless success in your career and life, my heart’s doctor. Happy Birthday to the most beautiful part of my world.',
    cakeRelightBtn: 'Light the candle again 🕯️',

    vinylTitle: 'Music for Aya ♫',

    langEyebrow: 'ONE FEELING · 20 LANGUAGES ✦',
    langHeading: 'Love in<br><em>20 Languages.</em>',
    langCopy: 'One feeling, twenty languages, but in all of them... my heart says Aya. ❤️',
    terminalTitle: 'Love in 20 Languages',
    terminalFinalMsg: 'One feeling, 20 languages. ♥',
    langReplayBtn: '▶ Replay Animation',

    surpriseEyebrow: "CUPID'S SPECIAL TRANSMISSION ✦",
    surpriseHeading: 'A Special<br><em>Birthday Surprise.</em>',
    surpriseCopy: "Shoot love's arrow at the heart and watch your magical birthday surprise unfold! 🏹💖",
    surpriseStageTitle: 'Birthday Surprise',
    goldHappy: 'Happy Birthday',
    goldName: 'Aya ❤️',
    shootArrowBtn: "🏹 Shoot Love's Arrow for Your Surprise!",
    surpriseBlowBtn: '🎂 Make a wish & blow the candle ✦',
    surpriseResetBtn: '↺ Shoot the Arrow Again',
    wishRibbon: '✨ AYA’S BIRTHDAY WISH SENT TO THE UNIVERSE ✨',
    surpriseWishTitle: 'May all your sweetest wishes come true! ❤️',
    surpriseWishCopy: 'Happy Birthday to my favorite doctor and the queen of my heart! May your new year be radiant with joy, peace, and endless smiles.',

    flowerEyebrow: 'GIFT FOR HER ✦',
    flowerHeading: 'Flowers For You,<br><em>blooming with love.</em>',
    flowerCopy: "Tap the glowing heart to unwrap a magical bouquet of purple tulips, and open the secret love letter inside! 🌸✉️",
    flowerStageTitle: 'Gift For Her',
    flowersBannerTitle: 'Flowers For You',
    tapToOpen: 'TAP TO OPEN',
    envelopeHint: 'TAP LETTER',
    postcardTo: 'Dear Aya,',
    postcardQuote: "Today is not just a special day for the rest of the world, but for me it's the most unique day of the year... Happy Birthday!",
    postcardFooter: 'I love you just the way you are. Happy Birthday! ❤️',
    flowerResetBtn: '↺ Bloom flowers again',

    counterEyebrow: 'OUR STORY IN TIME ✦',
    counterHeading: 'Every Second With You<br><em>is a blessing.</em>',
    counterCopy: 'Every second, minute, and day with you reminds me that you are my favorite choice and the sweetest blessing in my life. ❤️',
    counterStatus: 'LIVE · COUNTING FOREVER',
    counterDays: 'DAYS',
    counterHours: 'HOURS',
    counterMinutes: 'MINUTES',
    counterSeconds: 'SECONDS',
    counterFootnote: 'And with every passing second… my love for you grows deeper. ✨',

    scratchEyebrow: 'EXCLUSIVE FOR AYA ✦',
    scratchHeading: 'Love Coupons,<br><em>scratch to reveal.</em>',
    scratchCopy: 'Rub with mouse or touch on the cards to reveal your special gifts and love coupons! 🎟️✨',
    scratchHint: 'Scratch Me ✦',
    coupon1Tag: 'ROMANTIC DATE 🕯️',
    coupon1Title: 'Candlelight Romantic Dinner',
    coupon1Desc: 'Valid anytime and anywhere you choose, a private, enchanting dinner for your beautiful eyes.',
    coupon2Tag: 'HOSPITAL SHIFT 🩺',
    coupon2Title: 'Coffee & Sweets for Hospital Shift',
    coupon2Desc: 'Special delivery to my favorite doctor during any tough shift to bring back your sweetest smile.',
    coupon3Tag: 'VIP QUEEN 👑',
    coupon3Title: 'Queen For A Full Day',
    coupon3Desc: 'Your wish is my command for 24 continuous hours, whatever you point at shall be done!',
    coupon4Tag: 'ROAD TRIP 🚗',
    coupon4Title: 'Surprise Sunset Road Trip',
    coupon4Desc: 'A getaway trip to the sea at sunset with our favorite songs and pure serenity.',
    couponClaimed: '✓ Claimed with love! 💖',
    couponResetBtn: '↺ Cover coupons to scratch again',

    cassetteEyebrow: 'VINTAGE RADIO & CASSETTE ✦',
    cassetteHeading: 'Radio For Aya,<br><em>voice & soundtrack.</em>',
    cassetteCopy: 'A vintage radio & tape deck playing your special voice note and sweetest melodies. 📻🎙️',
    cassetteBrand: 'VINTAGE RADIO & STEREO DECK · HI-FI',
    tapeTitle: 'FOR AYA · RADIO BROADCAST & VOICE NOTE 🎙️',
    tapeNote: 'Recorded with all my heart for Doctor Aya ❤️',
    tapePlayLabel: 'Play Radio ♫',
    tapeSideToggle: 'Flip Tape to SIDE B ↻',
    trackVoice: 'Radio Voice Note 🎙️',
    trackMusic: 'Birthday Music ♫',
    sideBPlayBtn: 'Play Voice Note Now 🎙️',
    sideBBadge: 'SIDE B · A SECRET VOICE NOTE 🎙️',
    sideBText: '"If there is one thing I wish for each day, it is to see you comfortable and happy, free of all worries. Your voice and laughter are the sweetest melody I have ever heard, Aya." ❤️',

    quizEyebrow: 'INTERACTIVE FUN ✦',
    quizHeading: 'The Aya Love Quiz,<br><em>how well are you loved?</em>',
    quizCopy: 'Answer these 3 fun questions to receive your official certified diploma at the end! 🏆💖',
    quizQ1: 'Who is the prettiest & brightest doctor in the galaxy? 🩺✨',
    quizQ1A: 'Doctor Aya, without question! ❤️',
    quizQ1B: 'Aya, no one else comes close 💖',
    quizQ1C: 'All of the above, 1,000,000% correct! 🌟',
    quizQ2: 'What is my dearest wish for you on your birthday? 🎂🎁',
    quizQ2A: 'That your radiant smile never fades 😊',
    quizQ2B: 'That you achieve all your dreams and become Egypt’s top consultant 👩‍⚕️',
    quizQ2C: 'That you stay the light of my life forever 💗',
    quizQ2D: 'All of this and more, with unending love! 🏆',
    quizQ3: 'How immense is my love for you across the universe? 🌌❤️',
    quizQ3A: 'More than all the stars in the night sky ✨',
    quizQ3B: 'Deeper than all oceans combined 🌊',
    quizQ3C: 'Beyond any number or limit, words cannot describe! 💖',
    certTag: 'OFFICIAL CERTIFICATE OF LOVE',
    certTitle: 'Certified Diploma of Infinite Love 🏆❤️',
    certSubtitle: 'Issued with highest honors from the bottom of my heart',
    certBody: 'This document certifies that Doctor <strong>Aya</strong> has completed the Heart Examination with First Class Honors (100%), and is officially registered as the sweetest, most precious, and most beloved person in the entire universe forever.',
    certSeal: 'FOREVER VERIFIED<br>AYA #1',
    certSig: 'With all my love,<br>Your biggest admirer ❤️',
    quizReplayBtn: '↺ Replay Quiz for Fun',

    starMapEyebrow: "COSMIC DESTINY · AYA'S SKY ✦",
    starMapHeading: 'The Stars on the Day<br><em>you were born.</em>',
    starMapCopy: 'On the day you were born, the brightest stars aligned to form the sweetest, kindest heart. Tap any star to reveal its secret! ✨🌌',
    domeTag: 'CELESTIAL MAP // AYA · 20.12',

    jarEyebrow: 'DAILY LOVE MESSAGE ✦',
    jarHeading: 'The Magic Wish Jar,<br><em>a note for every mood.</em>',
    jarCopy: 'A magical jar filled with hidden love notes for your heart.. Tap it whenever you need a smile! 🫙✨',
    jarCounter: '365 love notes waiting for you ♡',
    jarPullBtn: 'Pick a note for your heart today ✦',

    wheelEyebrow: 'SPIN & WIN A DATE ✦',
    wheelHeading: 'The Wheel of Love,<br><em>spin for your surprise.</em>',
    wheelCopy: 'Spin the wheel of love and discover your special treat or date today! Every choice made with love for you. 🎡💖',
    wheelSpinBtn: 'Spin the Wheel of Surprises ✦',
    wheelResultTag: '🎉 Congratulations, Queen of Hearts! You won:',

    polaroidEyebrow: 'VINTAGE PHOTOBOOTH ✦',
    polaroidHeading: "Aya's Memory Strip,<br><em>instant moments.</em>",
    polaroidCopy: 'A classic vintage photo booth film strip.. Tap the flash button to watch the moments light up! 📸✨',
    polaroidCaption1: 'Prettiest soul in the world ♡',
    polaroidCaption2: 'The smile that steals my heart ✨',
    polaroidCaption3: 'My first and forever choice 💗',
    polaroidCaption4: 'The smile that lights up my whole world 🌸',
    cameraFlashBtn: 'Snap with camera flash! ⚡',

    keepsakeEyebrow: 'FOREVER MEMORY · KEEPSAKE ✦',
    keepsakeHeading: 'A Keepsake Poster,<br><em>for you to hold forever.</em>',
    keepsakeCopy: 'A royal keepsake card crafted with love for your birthday.. Save it in high resolution to your phone in one click! 📜💖',
    posterBadge: 'SPECIAL BIRTHDAY EDITION // 2026',
    posterSub: 'The Queen of Hearts · My Favorite Person',
    posterQuote: '"In every picture… you are the most beautiful view. And in every heart, yours is the kindest I will ever know. Happy Birthday to the light of my life."',
    downloadPosterBtn: 'Save Keepsake Poster to Your Phone ✦',
    posterHint: 'Instantly downloads high-res PNG image for your camera roll or Instagram story ♡',
    certDownloadBtn: 'Save Certificate to Your Phone 💾',

    vaultEyebrow: 'TOP SECRET · FOR YOUR EYES ONLY ✦',
    vaultHeading: 'The Secret Love Vault,<br><em>locked with your special code.</em>',
    vaultCopy: 'A private safe locked with a secret code.. Enter your birthday (20/12/2006) to unlock a message meant for no one else! 🔐✨',
    vaultHint: '💡 Hint: Month 12 Day 20 (20/12/2006)',
    vaultClear: 'Clear',
    vaultLetterTitle: 'My promise & secret to you, dearest Aya ❤️',

    crystalEyebrow: 'FUTURE VISIONS · OUR TOMORROW ✦',
    crystalHeading: 'The Magic Crystal Ball,<br><em>glimpses of our future.</em>',
    crystalCopy: 'A magical orb that peeks into the sweetest moments and milestones waiting for us.. Touch the orb to reveal a new vision! 🔮✨',
    crystalTapBtn: 'Touch the Orb & Peek into Tomorrow ✨',

    reactionEyebrow: 'SHARE YOUR SMILE · CONNECT ✦',
    reactionHeading: 'Send Your Reaction,<br><em>straight to my WhatsApp.</em>',
    reactionCopy: 'Seen all the surprises? Your happiness means the world to me.. Pick or write your sweet words and send it directly to my WhatsApp! 💌✨',
    reactionLabel: 'Edit the message or write what is in your heart:',
    reactionSendBtn: 'Send Reaction to WhatsApp Now ✦',

    timelineEyebrow: 'OUR SPECIAL JOURNEY · MILESTONES ⏳',
    timelineHeading: 'Chapters of Us,<br><em>written in the stars.</em>',
    timelineCopy: 'From the first glance that changed everything to this very day and all the tomorrows... here are the sweetest milestones of our story. Tap any milestone to explore! ✨💖',
    timelineFilterAll: '✦ All Chapters',
    timelineFilterLove: '💖 Love Moments',
    timelineFilterDoctor: '🩺 Proud of My Doctor',
    timelineFilterBirthday: '🎂 Birthday Special',
    m1Badge: 'CHAPTER 01 · THE FIRST SPARK',
    m1Date: 'The Very Beginning',
    m1Title: 'The Day Fate Brought Us Together 🌸',
    m1Story: 'A single look and an innocent smile captured my heart in a heartbeat. I never knew that tender girl would become my entire universe, my most precious person, and the reason behind all my happiness.',
    m2Badge: 'CHAPTER 02 · REALIZING IT\'S YOU',
    m2Date: 'When My Heart Knew',
    m2Title: 'When I Knew You Were The One 💖',
    m2Story: 'With every gentle word, every kind gesture, and the pure warmth in your heart, I thanked God more each day for blessing me with the kindest soul on earth. Your voice softened every hard day and filled me with deep peace.',
    m3Badge: 'CHAPTER 03 · YOUR BRILLIANCE',
    m3Date: 'My Clever Doctor',
    m3Title: 'Doctor of My Heart & My Greatest Pride 🩺✨',
    m3Story: 'Every exam, every shift, every long hour you gave to heal and comfort people... I stood in awe of your dedication and resilience. I am so proud watching you achieve your dreams, forever cheering for you with all my love.',
    m4Badge: 'CHAPTER 04 · ENDLESS PROMISE',
    m4Date: 'The Forever Promise',
    m4Title: 'My Promise to Always Be By Your Side 💍❤️',
    m4Story: 'I made a promise and I will keep it forever: to be your sanctuary where you find rest, your rock whenever you feel tired, and the one who fights to keep a bright smile on your face every day of your life.',
    m5Badge: 'CHAPTER 05 · TODAY & FOREVER',
    m5Date: 'Your Birthday · Dec 20',
    m5Title: 'The Day That Lit Up The Entire World 🎂👑',
    m5Story: 'The happiest day of the year... the day the sweetest girl in the universe was born. This website, every word, and every surprise is just a tiny glimpse of the love I carry for you. Happy birthday, my queen and my favorite view!',
    timelineAddPrompt: 'And our journey is only just beginning... every coming day is a brand new page we will write together with endless love! ✨',
    timelineAddBtn: 'Celebrate every memory & shower hearts 💖',

    pianoEyebrow: 'CRYSTAL MELODY · PLAY FOR HER 🎹',
    pianoHeading: 'A Melody for Aya,<br><em>play from the heart.</em>',
    pianoCopy: 'A rose-crystal piano dedicated to the queen of my heart.. Play a tune yourself or click auto-play to hear a sweet birthday melody! 🎹✨',
    pianoAutoPlay: 'Auto Play "Happy Birthday" 🎵',
    pianoGuide: 'Notes Guide / Guide',
    pianoLyricReady: 'Touch the keys or try auto-play for Aya 💖',
    pianoFootHint: '💡 You can play by touch, click, or using keyboard keys (A - L) ♡',

    downloadLockscreenBtn: '📱 Download Phone Lockscreen Wallpaper (9:16) ✨',
    posterHint: 'Instantly saves a high-res PNG poster or phone lockscreen wallpaper ♡',
    bucketEyebrow: 'OUR 2027 WISH LIST · TOGETHER ✦',
    bucketHeading: 'Dreams waiting for us,<br><em>which ones come first?</em>',
    bucketCopy: 'Sweet plans and dreams waiting for us next year.. Tap the ones you want to start with and send me your picks! 🌸✨',
    bucketTag: 'BUCKET LIST // AYA & ME',
    wishItem1Title: 'Sunset walk & coffee by the sea',
    wishItem1Desc: 'Calm waves, our favorite songs, and zero rush anywhere.',
    wishItem2Title: 'Celebrate your clinic & big milestones',
    wishItem2Desc: 'Being first in line cheering while you achieve your biggest dream.',
    wishItem3Title: 'A getaway trip together',
    wishItem3Desc: 'Two days away from everything, full of laughs and new memories.',
    wishItem4Title: 'Morning coffee & breakfast date',
    wishItem4Desc: 'Starting the morning together with your smile brightening the day.',
    wishItem5Title: 'A special photoshoot for your smile',
    wishItem5Desc: 'Fresh favorite pictures to frame and cherish forever.',
    wishItem6Title: 'Candlelit dinner of your choice',
    wishItem6Desc: 'You pick the spot, the menu, everything — and I handle the rest.',
    bucketSendBtn: 'Send my selected wishes on WhatsApp ✦'
  },
  ar: {
    pageTitle: 'لآية، بكل الحب ✦',
    brand: 'عالم صغير',
    brandFor: 'لآية',
    brandAria: 'الصفحة الرئيسية لآية',
    splashTransmission: 'آية · رسالة خاصة',
    splashKicker: 'رسالة خاصة لقلبك <span>✦</span>',
    splashTitle: 'في كل الصور…<br>إنتِ <em>أجمل صورة.</em>',
    splashSubtitle: 'كل سنة وإنتِ نور قلبي يا آية <span>♡</span>',
    splashEnter: 'ادخلي لمفاجأتك <span aria-hidden="true">←</span>',
    splashStatus: 'جاري تجهيز مفاجأتك',
    languageLabel: 'اختاري اللغة',
    heroEyebrow: 'رسالة خاصة · من قلبي لقلبك',
    scanLabel: 'القلب / ٠٠١',
    loveDetected: 'الحب موجود',
    heroIntro: 'لأجمل إنسانة وأحلى دكتورة…',
    heroTitle: 'عيد ميلاد سعيد،<br><em>يا آية.</em>',
    heroSub: 'لو كان للحب صورة، <span>هتكون صورتك أجملهم.</span>',
    heroArabic: 'كل سنة وإنتِ أجمل حاجة حصلتلي، يا دكتورة قلبي. ❤️',
    scrollCue: '<span class="scroll-line"></span> انزلي وافتحي هديتك <span>↓</span>',
    cornerLeft: 'الأشعة // ٠١<br>الحب: يعمل',
    cornerRight: 'آية.exe<br>شغالة في قلبي',
    letterEyebrow: '٠١ / رسالة مني ليكي',
    letterHeading: 'كلمتين من<br><em>قلبي لقلبك.</em>',
    letterLabel: 'جواب خاص',
    forAya: '♡ لآية',
    letterHi: 'يا آية حبيبتي،',
    letterPara1: 'إنتِ من الناس اللي بيخلّوا اليوم العادي ذكرى حلوة. بحب ضحكتك وطيبتك واهتمامك، وكل تفصيلة صغيرة بتخليكي إنتِ.',
    letterPara2: 'بتقضي أيامك بتدوري على الحقيقة في الصور والأشعة. بس في حاجة أتمنى تشوفيها دايمًا بوضوح: <strong>إنتِ محبوبة أكتر من أي كلام يوصف.</strong>',
    letterPara3: 'في عيد ميلادك، بتمنالك أيام هادية ومفاجآت حلوة وأحلام تتحقق وألف سبب يخليكي تضحكي. ولو كنت سبب في ضحكة واحدة منهم، هبقى أسعد إنسان.',
    letterArabic: 'يا آية، يا أجمل صدفة وأحنّ قلب… أتمنى سنتك الجديدة تكون شبه قلبك: جميلة، دافية، ومليانة حاجات تفرّحك. ربنا يحققلك كل اللي بتتمنيه، ويفضل الضحك منوّر وشك دايمًا. بحبك أكتر من أي كلام ممكن يوصف. ❤️',
    signature: 'دايمًا، بكل قلبي <span>♡</span>',
    letterStamp: 'صُنِع<br>بكل<br>الحب',
    radiologyEyebrow: '٠٢ / لمسة سحر طبية',
    radiologyHeading: 'دكتورة في شغلك.<br><em>وسحر في روحك.</em>',
    radiologyCopy: 'بتقري الأشعة عشان تكتشفي المهم. وأنا مش محتاج أشعة عشان أعرف إنك أهم حاجة عندي.',
    scanMind: '٠١ / العقل',
    scanMindCopy: 'عبقرية من كل ناحية.',
    scanHeart: '٠٢ / القلب',
    scanHeartCopy: 'التشخيص: جميلة بشكل خطير.',
    scanSoul: '٠٣ / الروح',
    scanSoulCopy: 'نادرة، منورة، ومفيش منك اتنين.',
    radiologyFoot: 'دي مش أشعة حقيقية — ده قلب متأكد من حبه.',
    reasonsEyebrow: '٠٣ / الحاجات اللي بحبها فيكي',
    reasonsHeading: 'لو كان عليّ أختار<br><em>ألف مرة…</em>',
    reasonsCopy: 'هختارك إنتِ كل مرة. ودي بداية صغيرة للقائمة.',
    reason1: 'ضحكتك اللي بتنور المكان كله.',
    reason2: 'قوتك، حتى في الأيام اللي بتحسي فيها بالتعب.',
    reason3: 'قلبك الجميل والحنية اللي بتديهاللي حواليكي.',
    reason4: 'كل التفاصيل الصغيرة اللي يمكن مش واخدة بالك إنها بتميزك.',
    reason5: 'عشان إنتِ آية وبس. وده كل اللي محتاجه.',
    reasonHint: 'اضغطي على كل سطر عشان تعرفي أكتر ✦',
    reasonsIntro: 'لو نسيتي في يوم...',
    reasonsTitle: 'إليك بعض الأسباب التي تجعلني <span>أحبك</span>',
    reasonNote01: reasonNotes.ar['01'],
    reasonNote02: reasonNotes.ar['02'],
    reasonNote03: reasonNotes.ar['03'],
    reasonNote04: reasonNotes.ar['04'],
    reasonNote05: reasonNotes.ar['05'],
    card1Title: 'روحك الجميلة',
    card1Copy: 'بتخلي اللحظات العادية أحلى ذكريات.',
    card2Title: 'قلبك الحنين',
    card2Copy: 'اختيارك لمهنة بتساعدي بيها الناس بيحكي كتير عن جمال قلبك.',
    card3Title: 'إحساسي معاكي',
    card3Copy: 'مجرد كلامي معاكي بيخلّي أصعب أيامي أهون.',
    secondLetterEyebrow: 'جواب مخصوص ليكي',
    secondLetterTitle: 'يا آية حبيبتي،',
    secondLetter1: 'لو أقدر أديكي حاجة واحدة في الدنيا، هديكي فرصة تشوفي نفسك بعيوني. وقتها بس هتعرفي إنتِ مميزة وغالية عندي قد إيه.',
    secondLetter2: 'بتمنى سنتك الجديدة تجيبلك النجاح في شغلك وراحة البال وأسباب كتير للضحك وكل السعادة اللي تستاهليها.',
    secondLetter3: 'خليكي دايمًا الدكتورة الشاطرة والروح الجميلة والبنت الرائعة اللي إنتِ عليها. هفضل فخور بيكي وبكل حلم بتتعبي عشان تحققيه.',
    secondSignature: 'دايمًا في ضهرك،<br><span>أكتر حد بيحبك ❤️</span>',
    discoveryLine: 'ستظلين أنتِ اكتشافي المفضل يا آية. ❤️',
    galleryEyebrow: '٠٤ / أجمل إنسانة في عيني',
    galleryHeading: 'كل صورة ليكي<br><em>بتحسسني إني في بيتي.</em>',
    galleryCopy: 'لو كان بإيدي أحتفظ بلحظة واحدة للأبد، هختار لحظة وأنا شايفك فيها بتضحكي. ❤️',
    photoAlt1: 'آية الجميلة',
    photoAlt2: 'ذكرى جميلة لآية',
    photoAlt3: 'آية، أغلى إنسانة',
    photoLabel1: 'أجمل صورة عندي',
    photoTitle1: 'عيونك حكاية ❤️',
    photoCopy1: 'وسط كل حاجة حلوة، عيني دايمًا بتختارك إنتِ.',
    photoLabel2: 'ضحكتك الحلوة',
    photoTitle2: 'ضحكتك أماني',
    photoCopy2: 'ضحكتك لوحدها قادرة تصلّح يوم كامل.',
    photoLabel3: 'دايمًا إنتِ',
    photoTitle3: 'إنتِ اختياري',
    photoCopy3: 'لو رجع بيا الزمن، هختارك تاني وكل مرة. 💗',
    galleryEnding: 'كل صورة ليكي بتفكرني إني محظوظ إنك في حياتي. ♡',
    finalEyebrow: 'الختام · وآخر حاجة من قلبي ✦',
    finalHeading: 'أجمل جزء<br><em>في الكون كله</em><br>هو إنتِ.',
    finalCopy: 'مهما كانت سنتك الجديدة مليانة بإيه، أتمنى تفضلي فاكرة قد إيه إنتِ مميزة — مش النهارده بس، لكن في كل يوم عادي كمان.',
    finalArabic: 'عيد ميلاد سعيد يا آية. يا رب كل أيامك تبقى حلوة زيك، وكل سنة وأنا بشوفك مبسوطة وناجحة ومحققة كل أحلامك. ❤️',
    giftButton: '<span>افتحي مفاجأتك الأخيرة</span><b>♡</b>',
    finalSign: 'اتعمل بكل الحب عشان آية <span>♥</span>',
    footerEdition: 'آية · عيد الميلاد',
    footerMade: 'اتعمل بحب وبشوية كود <b>✦</b>',
    close: 'إغلاق',
    modalEyebrow: 'سر صغير ليكي',
    modalTitle: 'يا آية، إنتِ<br><em>أجمل حكاية في عمري.</em>',
    modalArabic: 'مش محتاج مناسبة عشان أقولك إنك غالية عندي، بس النهارده فرصة زيادة أفكرك إن وجودك في حياتي نعمة. بحبك يا آية. ❤️',
    modalEnd: 'عيد ميلاد سعيد يا جميلة. ✦',
    modalButton: 'خلي الكلام ده في قلبك ♡',

    reportHospital: 'مستشفى الحب الأبدي',
    reportDept: 'قسم طب القلب والأشعة التشخيصية',
    reportStatus: 'معتمد رسمياً',
    reportPatientLabel: 'المريضة / الدكتورة:',
    reportPatient: 'د. آية (ملكة القلوب)',
    reportDateLabel: 'تاريخ الفحص:',
    reportDate: 'يوم ميلادك المميز',
    reportPulseLabel: 'النبض:',
    reportPulse: '١٤٠ نبضة في الدقيقة (كل ما بشوفك)',
    reportBloodTypeLabel: 'فصيلة الدم:',
    reportBloodType: 'سكر خالص ١٠٠٪',
    reportFindingsTitle: 'نتائج الأشعة والتشخيص:',
    reportFindings: 'أظهر الفحص قلباً فائق الجمال والرقة، بريئاً من أي عيب، ومحبوباً بلا حدود. تم رصد مستويات مستمرة ومرتفعة جداً من السحر، الجاذبية، والطيبة النادرة.',
    reportRxTitle: 'العلاج والروشتة الطبية:',
    reportRx: 'جرعات يومية غير محدودة من الضحك وراحة البال، قهوة دافية، وحب أبدي واهتمام من صاحب الموقع.',
    reportStampTop: 'الختم الرسمي',
    reportStampMid: 'حب معتمد',
    reportStampBot: 'د. آية إلى الأبد',

    openWhenEyebrow: 'كبسولات خاصة لقلبك ✦',
    openWhenHeading: 'افتحيها في أي وقت<br><em>تحتاجي فيه طبطبة وحب.</em>',
    openWhenCopy: 'رسائل صغيرة ومشاعر مستنياكي في الوقت الصح. اضغطي على أي جواب لما تحتاجيه.',
    capsuleTag1: 'بعد شيفت طويل',
    capsuleTitle1: 'افتحيها بعد شيفت طويل في المستشفى',
    capsulePreview: 'اضغطي لفتح الرسالة ✉️',
    capsuleBadge1: '🩺 لدكتورة قلبي',
    capsuleHeading1: 'لكل تعب بيصنع فرق…',
    capsuleBody1: 'عارف إن الشغل في المستشفى والتركيز في الحالات والأشعة بياخد كل طاقتك وتركيزك، بس عاوز أفكرك دايمًا إن تعبك ده مش بيضيع، وإنك بتعملي أعظم حاجة في الدنيا وبتكوني سبب في راحة وأمل ناس كتير. فخور بيكي وبقوتك لأبعد حد ممكن تتخيليه. ارتاحي دلوقتي، اشربي حاجة دافية، وافتكري إن قلبي دايمًا بيدعيلك ومستني ضحكتك تنور اليوم. ☕🤍',
    capsuleTag2: 'محتاجة تبتسمي',
    capsuleTitle2: 'افتحيها لما تكوني متضايقة ومحتاجة تبتسمي',
    capsuleBadge2: '☕ تذكرة صغيرة لقلبك',
    capsuleHeading2: 'الضحكة دي غالية أوي!',
    capsuleBody2: 'لو في أي حاجة ضايقتك النهاردة، افتكري بس إن ضحكتك دي بالنسبة لي جنّة كاملة. مفيش أي حاجة في الدنيا تستاهل تاخد من هدوء روحك ولا رقة قلبك. ارمي كل الزعل ورا ضهرك، وافتكري إن في حد هنا بيحبك ومستعد يعمل أي حاجة في الدنيا عشان بس يشوفك بتضحكي ومبسوطة. اضحكي يلا، الدنيا بتنور لما تضحكي! 😊✨',
    capsuleTag3: 'وقت الاشتياق',
    capsuleTitle3: 'افتحيها لما تحسي بالاشتياق أو الوحدة',
    capsuleBadge3: '💗 في قلبي دايمًا',
    capsuleHeading3: 'إنتِ مش لوحدك أبداً…',
    capsuleBody3: 'حتى وإحنا بعاد أو اليوم واخدنا، إنتِ مابتغبيش عن بالي ولا ثانية واحدة. إنتِ في كل فكرة حلوة بتخطر على بالي، وفي كل دعوة من قلبي ليكي. متفكريش أبدًا إنك لوحدك في أي وقت... إنتِ ساكنة في قلبي ومحمية بكل حبي، ومفيش مسافة تقدر تقلل من وجودك جوايا. بحبك أوي. 💕',
    capsuleTag4: 'لحظة فخر',
    capsuleTitle4: 'افتحيها في يوم تكوني فخورة فيه بنجاحك',
    capsuleBadge4: '🌟 ألف مبروك يا بطلة',
    capsuleHeading4: 'كنت عارف إنك هتقدري!',
    capsuleBody4: 'ألف مبروك يا شطورة! مكنش عندي شك لحظة واحدة في شطارتك وقدرتك على النجاح. إصرارك وطموحك بيبهروني كل يوم، واليوم ده خطوة صغيرة في طريق أحلامك الكبيرة اللي هتوصلي لها كلها بإذن الله. أنا أكتر شخص فرحان بيكي وفخور بإنجازك، ودايمًا واقف في ضهرك أسقفلك بحب لا ينتهي. 🏆🎉',

    cakeEyebrow: 'كعكة الميلاد · تمني أمنية ✦',
    cakeHeading: 'اطفي الشمعة،<br><em>واتمني أمنية من قلبك.</em>',
    cakeCopy: 'غمضي عينك، فكري في أكتر حاجة نفسك فيها، واطفي الشمعة على كعكة عيد ميلادك.',
    cakeBlowBtn: '🎂 تمني أمنية واطفي الشمعة ✦',
    wishBadge: '✨ أمنية عيد ميلاد آية انطلقت ✨',
    wishTitle: 'يا رب كل أمنياتك الحلوة تتحقق! ❤️',
    wishCopy: 'أمنيتك وصلت لنجوم السما! بتمنى ليكي سنة كلها سعادة، صحة، راحة بال، ونجاح ملوش حدود في شغلك وحياتك يا دكتورة قلبي. كل سنة وإنتِ أجمل حاجة في عمري.',
    cakeRelightBtn: 'ولعي الشمعة تاني 🕯️',

    vinylTitle: 'موسيقى لآية ♫',

    langEyebrow: 'شعور واحد · ٢٠ لغة ✦',
    langHeading: 'أحبكِ<br><em>بـ ٢٠ لغة مختلفة.</em>',
    langCopy: 'شعور واحد، بـ ٢٠ لغة من كل بلاد العالم… وكلهم بيقولوا إنك أجمل حاجة في قلبي يا آية. ❤️',
    terminalTitle: 'Love in 20 Languages',
    terminalFinalMsg: 'شعور واحد، ٢٠ لغة... وآية واحدة بس في قلبي. ♥',
    langReplayBtn: '▶ أعد التشغيل / Replay',

    surpriseEyebrow: 'سهم كيوبيد الخاص ✦',
    surpriseHeading: 'مفاجأة عيد ميلاد<br><em>خاصة وساحرة.</em>',
    surpriseCopy: 'أطلقي سهم الحب على القلب وشوفي مفاجأة عيد ميلادك الساحرة! 🏹💖',
    surpriseStageTitle: 'مفاجأة عيد الميلاد',
    goldHappy: 'Happy Birthday',
    goldName: 'Aya ❤️',
    shootArrowBtn: '🏹 أطلقي سهم الحب لمفاجأة عيد ميلادك!',
    surpriseBlowBtn: '🎂 تمني أمنية واطفي الشمعة ✦',
    surpriseResetBtn: '↺ أطلقي السهم مرة تانية',
    wishRibbon: '✨ أمنية عيد ميلاد آية انطلقت إلى السماء ✨',
    surpriseWishTitle: 'يا رب كل أمنياتك وأحلامك الحلوة تتحقق! ❤️',
    surpriseWishCopy: 'عيد ميلاد سعيد يا دكتورة قلبي، ويا رب سنتك الجديدة تكون كلها نجاح وراحة بال وضحك منور وشك الجميل دايمًا.',

    flowerEyebrow: 'هدية خاصة لآية ✦',
    flowerHeading: 'باقة ورد خاصة،<br><em>تتفتح بحب لعيونك.</em>',
    flowerCopy: 'اضغطي على القلب لتتفتح باقة وردك البنفسجية الساحرة، وافتحي الجواب المخبأ فيها! 🌸✉️',
    flowerStageTitle: 'هدية لآية (Gift For Her)',
    flowersBannerTitle: 'Flowers For You 🌸',
    tapToOpen: 'اضغطي هنا ✦',
    envelopeHint: 'اضغطي لفتح الجواب',
    postcardTo: 'حبيبتي آية،',
    postcardQuote: 'النهارده مش مجرد يوم عادي في العالم، ده اليوم اللي اتولدت فيه أجمل ضحكة وأطيب قلب في الكون... كل سنة وإنتِ عيدي.',
    postcardFooter: 'بحبك زي ما إنتِ بكل تفاصيلك.. عيد ميلاد سعيد يا روحي! ❤️',
    flowerResetBtn: '↺ تفتيح الباقة والجواب مرة تانية',

    counterEyebrow: 'حكايتنا مع الوقت ✦',
    counterHeading: 'كل ثانية وإنتِ معايا<br><em>نعمة من ربنا.</em>',
    counterCopy: 'كل ثانية ودقيقة ويوم بتمر وإنتِ في حياتي، بتأكد إنك أجمل اختيار وأعظم هدية من ربنا. ❤️',
    counterStatus: 'مباشر · بعدّ حبك للأبد',
    counterDays: 'أيام',
    counterHours: 'ساعات',
    counterMinutes: 'دقائق',
    counterSeconds: 'ثواني',
    counterFootnote: 'وكل ثانية بتعدي… حبي ليكي بيكبر أكتر من اللي قبلها. ✨',

    scratchEyebrow: 'حصري لقلب آية ✦',
    scratchHeading: 'كوبونات الحب،<br><em>امسحي عشان تكتشفيها.</em>',
    scratchCopy: 'امسحي بالماوس أو بإيدك على الكوبونات عشان تكتشفي مفاجآتك وهدايا الحب الخاصة بيكي! 🎟️✨',
    scratchHint: 'امسحي هنا ✦',
    coupon1Tag: 'عشاء رومانسي 🕯️',
    coupon1Title: 'عشاء رومانسي على ضوء الشموع',
    coupon1Desc: 'صالح للاستخدام في أي وقت ومكان تختاريه، عشاء خاص ومميز لعيونك الحلوة.',
    coupon2Tag: 'شيفت المستشفى 🩺',
    coupon2Title: 'قهوة وشوكولاتة لنبطشية المستشفى',
    coupon2Desc: 'توصيل مخصوص لأحلى دكتورة في أي نبطشية صعبة تهوّن عليكي التعب وترسم ضحكتك.',
    coupon3Tag: 'ملكة اليوم 👑',
    coupon3Title: 'يوم كامل إنتِ الملكة فيه',
    coupon3Desc: 'طلباتك أوامر طوال ٢٤ ساعة بدون أي اعتراض، وكل اللي تشاوري عليه يتنفذ فوراً!',
    coupon4Tag: 'مغامرة على البحر 🚗',
    coupon4Title: 'فسحة ومغامرة مفاجئة على البحر',
    coupon4Desc: 'خروجة لأجمل مكان تحبيه على البحر وقت الغروب مع أغانينا المفضلة وراحة بال تامة.',
    couponClaimed: '✓ تم التفعيل بحب! 💖',
    couponResetBtn: '↺ إعادة تغطية الكوبونات لمسحها مرة تانية',

    cassetteEyebrow: 'راديو وكاسيت الذكريات ✦',
    cassetteHeading: 'راديو الذكريات لآية،<br><em>صوت وتسجيل خاص.</em>',
    cassetteCopy: 'راديو كلاسيكي لتشغيل التسجيل الصوتي المخصص لقلبك وأحلى نغمات يا آية. 📻🎙️',
    cassetteBrand: 'راديو كلاسيكي وكاسيت · HI-FI STEREO',
    tapeTitle: 'لآية · تسجيل صوتي خاص بالراديو 🎙️',
    tapeNote: 'اتسجل بكل الحب لدكتورة قلبي آية ❤️',
    tapePlayLabel: 'تشغيل الراديو ♫',
    tapeSideToggle: 'قلب الشريط لـ SIDE B ↻',
    trackVoice: 'التسجيل الصوتي لآية 🎙️',
    trackMusic: 'موسيقى عيد الميلاد ♫',
    sideBPlayBtn: 'استمعي للتسجيل الصوتي الآن 🎙️',
    sideBBadge: 'SIDE B · رسالة صوتية سرية 🎙️',
    sideBText: '"لو في حاجة واحدة أتمناها كل يوم، فهي إني أشوفك مرتاحة ومبسوطة، ومفيش أي حاجة تضايقك أبداً. صوتك وضحكتك هما أعذب لحن سمعته في حياتي يا آية." ❤️',

    quizEyebrow: 'لعبة واختبار لطيف ✦',
    quizHeading: 'اختبار حب آية،<br><em>قد إيه إنتِ محبوبة؟</em>',
    quizCopy: 'جاوبي على الـ ٣ أسئلة دي وشوفي الشهادة المعتمدة اللي مجهزهالك في الآخر! 🏆💖',
    quizQ1: 'مين أجمل وأشطر دكتورة في المجرة كلها؟ 🩺✨',
    quizQ1A: 'دكتورة آية بلا منازع ❤️',
    quizQ1B: 'آية مفيش غيرها في الكون 💖',
    quizQ1C: 'كل الخيارات السابقة صحيحة بنسبة مليون ٪! 🌟',
    quizQ2: 'أمنيتي الخاصة ليكي في عيد ميلادك إيه؟ 🎂🎁',
    quizQ2A: 'ضحكتك متفارقش وشك أبدًا وتفضلي مبسوطة 😊',
    quizQ2B: 'تحققي كل طموحاتك وتبقي أكبر دكتورة في مصر 👩‍⚕️',
    quizQ2C: 'تفضلي منورة حياتي للأبد 💗',
    quizQ2D: 'كل ده وأكتر مع حب لا ينتهي! 🏆',
    quizQ3: 'مقياس حبي ليكي قد إيه في الكون؟ 🌌❤️',
    quizQ3A: 'أكتر من عدد نجوم السما مجتمعة ✨',
    quizQ3B: 'أعمق من كل المحيطات والبحار 🌊',
    quizQ3C: 'ملوش رقم ولا حدود ولا يقدر يتوصف بكلام! 💖',
    certTag: 'شهادة حب رسمية ومعتمدة',
    certTitle: 'شهادة حب وتقدير معتمدة لآية 🏆❤️',
    certSubtitle: 'مُنحت بقرار رسمي من أعماق القلب وبامتياز',
    certBody: 'تشهد هذه الوثيقة بأن الدكتورة <strong>آية</strong> قد اجتازت اختبار القلب بنسبة امتياز مع مرتبة الشرف الأولى (١٠٠٪)، وتم اعتمادها رسمياً كأغلى وأجمل وأحن إنسانة في الكون إلى الأبد.',
    certSeal: 'معتمد للأبد<br>AYA #1',
    certSig: 'بكل الحب،<br>صاحب الموقع وعاشق ضحكتك ❤️',
    quizReplayBtn: '↺ إعادة الاختبار للمرح مرة تانية',

    starMapEyebrow: 'خريطة السماء يوم ميلادك ✦',
    starMapHeading: 'النجوم في اليوم<br><em>اللي اتولدتي فيه.</em>',
    starMapCopy: 'في اليوم اللي اتولدتي فيه، اتجمعت أجمل نجوم السما عشان ترسم ملامح أطيب وأحن قلب. اضغطي على أي نجمة عشان تكتشفي سرها! ✨🌌',
    domeTag: 'خريطة النجوم // آية · 20.12',

    jarEyebrow: 'رسالة حب يومية ✦',
    jarHeading: 'برطمان الأمنيات السحري،<br><em>رسالة لكل وقت ومود.</em>',
    jarCopy: 'برطمان مليان رسائل وأمنيات حب مخبأة لقلبك.. كل ما تضغطي عليه هيطلعلك ورقة حب جديدة مخصوصة ليكي! 🫙✨',
    jarCounter: '٣٦٥ رسالة حب مستنياكي في أي وقت ♡',
    jarPullBtn: 'اسحبي رسالة لقلبك اليوم ✦',

    wheelEyebrow: 'لفّي واكسبي خروجة ✦',
    wheelHeading: 'عجلة الحظ والدلع،<br><em>لفّي وشوفي مفاجأتك.</em>',
    wheelCopy: 'لفّي عجلة الحظ وشوفي هديتك أو خروجتك المميزة النهاردة هتكون إيه! كل الخيارات معمولة بحب لعيونك. 🎡💖',
    wheelSpinBtn: 'لفّي عجلة المفاجآت ✦',
    wheelResultTag: '🎉 مبروك يا دكتورة قلبي! كسبتي:',

    polaroidEyebrow: 'فوتوبوث كلاسيكي ✦',
    polaroidHeading: 'شريط ذكريات آية،<br><em>لحظات فورية بالحب.</em>',
    polaroidCopy: 'شريط صور كلاسيكي زي كاميرات البولارويد القديمة.. اضغطي على زر الفلاش وشوفي اللحظات بتنور إزاي! 📸✨',
    polaroidCaption1: 'أحلى ملامح في الدنيا ♡',
    polaroidCaption2: 'الضحكة اللي بتسرق قلبي ✨',
    polaroidCaption3: 'اختياري الأول والأخير 💗',
    polaroidCaption4: 'ضحكتك اللي بتنور الدنيا كلها 🌸',
    cameraFlashBtn: 'اضغطي لتشغيل فلاش الكاميرا! ⚡',

    keepsakeEyebrow: 'ذكرى أبدية · بوستر آية ✦',
    keepsakeHeading: 'بوستر وكارت تذكاري،<br><em>يفضل معاكي للأبد.</em>',
    keepsakeCopy: 'صممتلك بوستر وكارت تذكاري خاص ومرسوم بحب لعيد ميلادك.. تقدري تحفظيه كصورة عالية الدقة على تليفونك بنقرة واحدة! 📜💖',
    posterBadge: 'إصدار عيد ميلاد خاص // 2026',
    posterSub: 'ملكة القلوب · أحلى إنسانة في عيني',
    posterQuote: '"في كل الصور… إنتِ أجمل صورة. وفي كل القلوب، قلبك أنقى وأحن قلب عرفته. كل سنة وإنتِ منورة حياتي يا آية."',
    downloadPosterBtn: 'احفظي البوستر كصورة في تليفونك بنقرة واحدة ✦',
    posterHint: 'يتم تحميل البوستر كصورة PNG عالية الجودة فوراً للستوري أو ألبوم الصور ♡',
    certDownloadBtn: 'احفظي الشهادة كصورة في تليفونك 💾',

    vaultEyebrow: 'سرية تامة · لعينيكِ فقط ✦',
    vaultHeading: 'خزنة الرسائل السرية،<br><em>مقفولة برقمك الخاص.</em>',
    vaultCopy: 'خزنة أمان سرية مقفلة برقم سرّي.. دخّلي تاريخ ميلادك (20/12/2006) عشان تشوفي الرسالة اللي مفيش حد غيرك يقدر يقرأها! 🔐✨',
    vaultHint: '💡 تلميح: شهر 12 يوم 20 (20/12/2006)',
    vaultClear: 'مسح',
    vaultLetterTitle: 'عهدي وسري ليكي، يا أجمل آية في حياتي ❤️',

    crystalEyebrow: 'رؤى المستقبل · بكرة سوا ✦',
    crystalHeading: 'بلورة المستقبل السحرية،<br><em>لمحات من أحلى أيامنا الجاية.</em>',
    crystalCopy: 'بلورة سحرية بتشوف أحلى اللحظات والخطوات اللي مستنيانا سوا في بكرة.. المسِ البلورة واكتشفي رؤية جديدة! 🔮✨',
    crystalTapBtn: 'المسِ البلورة واكتشفي بكرة ✨',

    reactionEyebrow: 'شاركي فرحتك · واصلي الحب ✦',
    reactionHeading: 'ابعتيلي ردة فعلك،<br><em>على الواتساب فوراً.</em>',
    reactionCopy: 'شُفتي كل المفاجآت؟ فرحتك هي أكبر مكسب في الدنيا.. اختاري أو اكتبي ردك وكلمتك الحلوة وابعتيهالي على الواتساب بضغطة واحدة! 💌✨',
    reactionLabel: 'عدّلي الرسالة أو اكتبي اللي في قلبك:',
    reactionSendBtn: 'ابعتيلي ردك على الواتساب الآن ✦',

    timelineEyebrow: 'رحلتنا معاً · محطات لا تُنسى ⏳',
    timelineHeading: 'حكايتنا سوى،<br><em>محفورة في القلب.</em>',
    timelineCopy: 'من أول نظرة وصدفة غيرت كل حاجة، لغاية اليوم وكل لحظة جاية.. دي أهم وأغلى محطات في رحلتنا سوا. اضغطي على أي محطة لاكتشاف تفاصيلها! ✨💖',
    timelineFilterAll: '✦ جميع المحطات / All',
    timelineFilterLove: '💖 لحظات الحب',
    timelineFilterDoctor: '🩺 فخري بدكتورتي',
    timelineFilterBirthday: '🎂 عيد الميلاد',
    m1Badge: 'المحطة ٠١ · أول نظرة ولقاء',
    m1Date: 'البداية الأولى · The Beginning',
    m1Title: 'اليوم اللي الصدفة جمعتنا فيه 🌸',
    m1Story: 'نظرة واحدة وضحكة بريئة كانت كفيلة تلفت قلبي من أول ثانية.. مكنتش أعرف وقتها إن البنت الرقيقة دي هتبقى دنيتي كلها وأغلى شخص في حياتي وسبب كل فرحة أعيشها.',
    m2Badge: 'المحطة ٠٢ · لما اتأكدت إنك إنتِ',
    m2Date: 'لحظة الأمان · When I Knew',
    m2Title: 'لما اتأكدت إنك الشخص الصح 💖',
    m2Story: 'مع كل كلام ومعاملة وطيبة قلب شفتها منك، كنت بتأكد كل يوم إن ربنا رزقني بأحن إنسانة على وجه الأرض. كلامك كان بيهوّن أي تعب ووجودك كان بيملاني راحة بال وسلام ملوش مثيل.',
    m3Badge: 'المحطة ٠٣ · شطارتك وطموحك',
    m3Date: 'أشطر دكتورة · My Doctor',
    m3Title: 'دكتورة قلبي اللي شطارتها بتبهرني 🩺✨',
    m3Story: 'كل امتحان، كل شيفت، وكل لحظة تعبتي وسهرتي فيها عشان تنجحي وتساعدي الناس.. كنت بقف مبهور بيكي وبطاقتك. فخور إني بشوفك بتكبري وبتحققي أحلامك ودايمًا بكون أول واحد يسقفلك من كل قلبه.',
    m4Badge: 'المحطة ٠٤ · عهد الحب والأمان',
    m4Date: 'عهد القلوب · The Promise',
    m4Title: 'وعد إني هفضل في ضهرك دايمًا 💍❤️',
    m4Story: 'وعدتك وهفضل وافي بوعدي.. أكون السند اللي ترتاحي فيه، والكتف اللي تتسندي عليه في وقت تعبك، والشخص اللي يحارب عشان يشوف ابتسامتك منورة وشك طول العمر ويفضل يحبك أكتر كل يوم.',
    m5Badge: 'المحطة ٠٥ · اليوم ودائماً',
    m5Date: 'عيد ميلادك · 20 ديسمبر',
    m5Title: 'اليوم اللي نوّر الدنيا بوجودك 🎂👑',
    m5Story: 'أسعد يوم في السنة كلها.. اليوم اللي اتولدت فيه أجمل وأحن بنت في الدنيا. الموقع ده وكل كلمة وكل مفاجأة فيه جزء صغير أوي من اللي في قلبي ليكي. كل سنة وإنتِ دنيتي وحبيبتي وأغلى نعم ربنا عليا!',
    timelineAddPrompt: 'ورحلتنا مع بعض لسه في أولها.. وكل يوم جاي هو صفحة جديدة هنكتبها سوا بكل الحب! ✨',
    timelineAddBtn: 'احتفلي بكل ذكرى وانثري القلوب 💖',

    pianoEyebrow: 'بيانو نغمات الحب الكريستالي 🎹',
    pianoHeading: 'اعزفي لحناً لقلبك،<br><em>أو دعي السحر يعزف لكِ.</em>',
    pianoCopy: 'بيانو وردي كريستالي مخصص لدكتورة قلبي.. اعزفي عليه بنفسك أو اضغطي على زر العزف التلقائي واستمتعي بلحن عيد الميلاد الرقيق! 🎹✨',
    pianoAutoPlay: 'عزف "Happy Birthday" تلقائياً 🎵',
    pianoGuide: 'دليل النغمات / Notes',
    pianoLyricReady: 'اضغطي على المفاتيح أو جربي العزف التلقائي لآية 💖',
    pianoFootHint: '💡 يمكنك العزف باللمس أو باستخدام لوحة المفاتيح (A - L) ♡',

    downloadLockscreenBtn: '📱 حمّلي خلفية لقفل الموبايل بمقاس شاشتك (9:16) ✨',
    posterHint: 'يتم تحميل البوستر أو خلفية الموبايل كصورة PNG عالية الجودة فوراً ♡',
    bucketEyebrow: 'قائمة أحلامنا الجاية · سوا ✦',
    bucketHeading: 'أحلام مستنيانا سوا،<br><em>تختاري نبدأ بإيه؟</em>',
    bucketCopy: 'دي شوية خطط وأحلام حلوة نفسنا نعيشها سوا الفترة الجاية.. اضغطي على الحاجات اللي نفسك نبدأ بيها وبعتيلي اختيارك بضغطة! 🌸✨',
    bucketTag: 'أحلامنا // آية وأنا',
    wishItem1Title: 'سهرة هادية ع البحر وقت الغروب',
    wishItem1Desc: 'مشوار رايق وصوت الموج وأغانينا المفضلة من غير أي استعجال.',
    wishItem2Title: 'الاحتفال بنجاحك وعيادتك الخاصة',
    wishItem2Desc: 'أكون أول واحد يباركلك ويسقفلك وإنتِ بتحققي حلمك الكبير.',
    wishItem3Title: 'سفرية حلوة نغيّر فيها جو سوا',
    wishItem3Desc: 'يومين فصَلان عن الدنيا كلها ومليانين ضحك وذكريات جديدة.',
    wishItem4Title: 'قهوة الصبح وفطار رايق مع بعض',
    wishItem4Desc: 'نبدأ اليوم سوا بضحكتك اللي بتفتح نفسي على الدنيا كلها.',
    wishItem5Title: 'فوتوسيشن مخصوص لضحكتك الحلوة',
    wishItem5Desc: 'صور جديدة تفضل ذكرى حلوة نعلقها ونحتفظ بيها طول العمر.',
    wishItem6Title: 'عشا فخم على ذوقك ومزاجك',
    wishItem6Desc: 'تختاري المكان والأكلة وكل حاجة وأنا عليا التنفيذ فوراً.',
    bucketSendBtn: 'ابعتيلي الأحلام اللي اخترتيها على الواتساب ✦'
  }
};

const languageButtons = document.querySelectorAll('.language-option');
function setLanguage(language) {
  currentLanguage = language;
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('is-arabic', language === 'ar');
  splashScreen.lang = language;
  splashScreen.dir = language === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const translation = dictionary[element.dataset.i18n];
    if (translation !== undefined) element.innerHTML = translation;
    element.lang = language;
    element.dir = language === 'ar' ? 'rtl' : 'ltr';
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const translation = dictionary[element.dataset.i18nAlt];
    if (translation !== undefined) element.alt = translation;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const translation = dictionary[element.dataset.i18nAria];
    if (translation !== undefined) element.setAttribute('aria-label', translation);
  });

  document.querySelector('.language-switch').setAttribute('aria-label', dictionary.languageLabel);
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  document.title = dictionary.pageTitle;

  try {
    window.localStorage.setItem('aya-birthday-language', language);
  } catch (error) {
    console.error('Could not save the selected language:', error);
  }

  if (soundToggle && backgroundMusic) {
    const soundText = soundToggle.querySelector('span');
    const isPlaying = !backgroundMusic.paused;
    if (soundText) {
      soundText.textContent = language === 'ar'
        ? (isPlaying ? 'الصوت يعمل' : 'الصوت متوقف')
        : (isPlaying ? 'sound on' : 'sound off');
    }
    const label = language === 'ar'
      ? (isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى')
      : (isPlaying ? 'Turn music off' : 'Turn music on');
    soundToggle.setAttribute('aria-label', label);
    soundToggle.title = label;
  }

  if (typeof updateThemeToggleButton === 'function') {
    updateThemeToggleButton();
  }

  if (typeof window.redrawLoveWheel === 'function') {
    window.redrawLoveWheel();
  }

  if (typeof window.syncLuxuryExperienceLanguage === 'function') {
    window.syncLuxuryExperienceLanguage();
  }
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

// ===================================================
// THEME TOGGLE (BLUSH GOLD <-> VELVET ROSE)
// ===================================================
const themeToggleBtn = document.getElementById('themeToggle');

let savedLanguage = 'ar';
try {
  const storedLanguage = window.localStorage.getItem('aya-birthday-language');
  if (storedLanguage === 'ar' || storedLanguage === 'en') savedLanguage = storedLanguage;
} catch (error) {
  console.error('Could not read the saved language:', error);
}
setLanguage(savedLanguage);

function updateThemeToggleButton() {
  if (!themeToggleBtn) return;
  const iconEl = themeToggleBtn.querySelector('.theme-toggle-icon');
  const labelEl = themeToggleBtn.querySelector('.theme-toggle-label');
  const isVelvet = currentTheme === 'velvet';

  if (iconEl) iconEl.textContent = isVelvet ? '🌸' : '🌙';
  if (labelEl) {
    labelEl.textContent = currentLanguage === 'ar'
      ? (isVelvet ? 'ناعم' : 'مخملي')
      : (isVelvet ? 'Blush' : 'Velvet');
  }
  const aria = currentLanguage === 'ar'
    ? (isVelvet ? 'التبديل إلى البينك الناعم والذهبي' : 'التبديل إلى البينك الغامق المخملي')
    : (isVelvet ? 'Switch to Blush & Gold theme' : 'Switch to Velvet Rose theme');
  themeToggleBtn.setAttribute('aria-pressed', String(isVelvet));
  themeToggleBtn.setAttribute('aria-label', aria);
  themeToggleBtn.title = aria;
}

function syncThemeSvgAndMeta(theme) {
  const isVelvet = theme === 'velvet';
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', isVelvet ? '#381229' : '#f7d8e6');
  }

  const heartGlowStops = document.querySelectorAll('#heartGlow stop');
  if (heartGlowStops.length >= 2) {
    heartGlowStops[0].setAttribute('stop-color', isVelvet ? '#ff9ec4' : '#f07aad');
    heartGlowStops[1].setAttribute('stop-color', isVelvet ? '#f3c677' : '#d94684');
  }

  const contourStops = document.querySelectorAll('#heartContourGlow stop');
  if (contourStops.length >= 3) {
    contourStops[0].setAttribute('stop-color', isVelvet ? '#ff9ec4' : '#f48fb8');
    contourStops[1].setAttribute('stop-color', isVelvet ? '#ff77b7' : '#d94684');
    contourStops[2].setAttribute('stop-color', isVelvet ? '#f3c677' : '#b8326a');
  }

  const fillStops = document.querySelectorAll('#heartFillPulse stop');
  if (fillStops.length >= 3) {
    fillStops[0].setAttribute('stop-color', isVelvet ? '#ff77b7' : '#f28ab8');
    fillStops[1].setAttribute('stop-color', isVelvet ? '#b82568' : '#d94684');
    fillStops[2].setAttribute('stop-color', isVelvet ? '#381229' : '#f7d8e6');
  }

  const tapGradStops = document.querySelectorAll('#tapHeartGrad stop');
  if (tapGradStops.length >= 3) {
    tapGradStops[0].setAttribute('stop-color', isVelvet ? '#ffc4dc' : '#fbd0e2');
    tapGradStops[1].setAttribute('stop-color', isVelvet ? '#ff77b7' : '#ec639c');
    tapGradStops[2].setAttribute('stop-color', isVelvet ? '#d8346e' : '#c73472');
  }

  const bowString = document.getElementById('bowString');
  if (bowString) {
    bowString.setAttribute('stroke', isVelvet ? '#ffffff' : '#d94684');
  }
}

function applyTheme(theme, showFeedback = false) {
  currentTheme = theme === 'velvet' ? 'velvet' : 'blush';
  if (currentTheme === 'velvet') {
    document.documentElement.setAttribute('data-theme', 'velvet');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  syncThemeSvgAndMeta(currentTheme);
  updateThemeToggleButton();

  if (typeof window.redrawLoveWheel === 'function') {
    window.redrawLoveWheel();
  }

  try {
    window.localStorage.setItem('aya-birthday-theme', currentTheme);
  } catch (error) {
    console.error('Could not save the selected theme:', error);
  }

  if (showFeedback && typeof showToast === 'function') {
    showToast(currentLanguage === 'ar'
      ? (currentTheme === 'velvet' ? 'تم التفعيل: بينك مخملي ليلي ✨🌙' : 'تم التفعيل: بينك ناعم مع لمسات ذهبي 🌸✨')
      : (currentTheme === 'velvet' ? 'Velvet Rose dark theme enabled ✨🌙' : 'Blush & Gold soft theme enabled 🌸✨'));
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    applyTheme(currentTheme === 'velvet' ? 'blush' : 'velvet', true);
  });
}

let savedTheme = 'velvet';
try {
  const storedTheme = window.localStorage.getItem('aya-birthday-theme');
  if (storedTheme === 'velvet' || storedTheme === 'blush') savedTheme = storedTheme;
} catch (error) {
  console.error('Could not read the saved theme:', error);
}
applyTheme(savedTheme, false);

// ===================================================
// FLOATING VINYL PLAYER INTERACTION
// ===================================================
const vinylPlayer = document.getElementById('vinylPlayer');
if (vinylPlayer && soundToggle) {
  vinylPlayer.addEventListener('click', () => {
    soundToggle.click();
  });
}

// ===================================================
// OPEN WHEN... CAPSULE LETTERS INTERACTION
// ===================================================
document.querySelectorAll('.capsule-card').forEach((card) => {
  const envelope = card.querySelector('.capsule-envelope');
  const letter = card.querySelector('.capsule-letter');
  const closeBtn = card.querySelector('.capsule-close');

  if (envelope && letter) {
    envelope.addEventListener('click', () => {
      letter.hidden = false;
      envelope.style.display = 'none';
      envelope.setAttribute('aria-expanded', 'true');
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        letter.hidden = true;
        envelope.style.display = '';
        envelope.setAttribute('aria-expanded', 'false');
      });
    }
  }
});

// ===================================================
// CUPID'S BOW & ARROW BIRTHDAY SURPRISE LOGIC
// ===================================================
const cupidBow = document.getElementById('cupidBow');
const cupidArrow = document.getElementById('cupidArrow');
const targetHeart = document.getElementById('targetHeart');
const surpriseCake = document.getElementById('surpriseCake');
const cakeCandle = document.getElementById('cakeCandle');
const surpriseFlame = document.getElementById('surpriseFlame');
const surpriseSmoke = document.getElementById('surpriseSmoke');
const goldenBanner = document.getElementById('goldenBanner');
const cupidTheatre = document.getElementById('cupidTheatre');
const shootArrowBtn = document.getElementById('shootArrowBtn');
const surpriseBlowBtn = document.getElementById('surpriseBlowBtn');
const surpriseResetBtn = document.getElementById('surpriseResetBtn');
const surpriseWishCard = document.getElementById('surpriseWishCard');

let arrowShooting = false;

function shootCupidArrow() {
  if (arrowShooting) return;
  arrowShooting = true;

  if (shootArrowBtn) shootArrowBtn.disabled = true;

  // Step 1: Draw the bow back
  if (cupidBow) cupidBow.classList.add('drawn');

  // Step 2: Release and shoot arrow towards heart
  setTimeout(() => {
    if (cupidArrow) cupidArrow.classList.add('flying');

    // Step 3: Arrow impacts heart
    setTimeout(() => {
      if (targetHeart) targetHeart.classList.add('burst');
      burstHeartShards();

      // Step 4: Hide heart & bow, assemble cake & float balloons
      setTimeout(() => {
        if (targetHeart) targetHeart.style.display = 'none';
        if (cupidBow) cupidBow.style.opacity = '0';
        if (cupidTheatre) cupidTheatre.classList.add('balloons-active');

        // Reveal cake
        if (surpriseCake) {
          surpriseCake.hidden = false;
          surpriseCake.classList.add('assembled');
        }

        // Reveal Golden Calligraphy Banner
        setTimeout(() => {
          if (goldenBanner) goldenBanner.hidden = false;
          if (shootArrowBtn) shootArrowBtn.hidden = true;
          if (surpriseBlowBtn) surpriseBlowBtn.hidden = false;
          if (surpriseResetBtn) surpriseResetBtn.hidden = false;
        }, 1100);

      }, 400);

    }, 380);

  }, 350);
}

function blowSurpriseCandle() {
  if (surpriseFlame && surpriseFlame.classList.contains('extinguished')) return;
  if (surpriseFlame) surpriseFlame.classList.add('extinguished');
  if (surpriseSmoke) {
    surpriseSmoke.style.animation = 'smokePuff 1.4s ease-out forwards';
  }

  burstCelebrationConfetti();

  if (surpriseWishCard) surpriseWishCard.hidden = false;
  if (surpriseBlowBtn) surpriseBlowBtn.hidden = true;

  showToast(currentLanguage === 'ar' ? '✨ انطلقت أمنيتك إلى السماء!' : '✨ Your birthday wish has been sent to the universe!');
}

function resetSurpriseStage() {
  arrowShooting = false;

  if (cupidBow) {
    cupidBow.classList.remove('drawn');
    cupidBow.style.opacity = '1';
  }
  if (cupidArrow) {
    cupidArrow.classList.remove('flying');
  }
  if (targetHeart) {
    targetHeart.classList.remove('burst');
    targetHeart.style.display = '';
  }
  if (surpriseCake) {
    surpriseCake.hidden = true;
    surpriseCake.classList.remove('assembled');
  }
  if (surpriseFlame) {
    surpriseFlame.classList.remove('extinguished');
  }
  if (surpriseSmoke) {
    surpriseSmoke.style.animation = '';
  }
  if (cupidTheatre) {
    cupidTheatre.classList.remove('balloons-active');
  }
  if (goldenBanner) {
    goldenBanner.hidden = true;
  }
  if (surpriseWishCard) {
    surpriseWishCard.hidden = true;
  }

  if (shootArrowBtn) {
    shootArrowBtn.hidden = false;
    shootArrowBtn.disabled = false;
  }
  if (surpriseBlowBtn) surpriseBlowBtn.hidden = true;
  if (surpriseResetBtn) surpriseResetBtn.hidden = true;
}

if (shootArrowBtn) shootArrowBtn.addEventListener('click', shootCupidArrow);
if (surpriseBlowBtn) surpriseBlowBtn.addEventListener('click', blowSurpriseCandle);
if (surpriseResetBtn) surpriseResetBtn.addEventListener('click', resetSurpriseStage);

// ===================================================
// INTERACTIVE BIRTHDAY CAKE & WISH LOGIC
// ===================================================
const interactiveCake = document.getElementById('interactiveCake');
const candleWrapper = document.getElementById('candleWrapper');
const blowCandleBtn = document.getElementById('blowCandleBtn');
const wishRevealBox = document.getElementById('wishRevealBox');
const relightCandleBtn = document.getElementById('relightCandleBtn');

function blowInteractiveCandle() {
  if (!candleWrapper || candleWrapper.classList.contains('extinguished')) return;
  candleWrapper.classList.add('extinguished');
  burstCelebrationConfetti();

  if (wishRevealBox) {
    wishRevealBox.classList.add('show');
    wishRevealBox.setAttribute('aria-hidden', 'false');
  }

  showToast(currentLanguage === 'ar' ? '✨ انطلقت أمنيتك إلى السماء!' : '✨ Your birthday wish has been sent to the universe!');
}

function relightInteractiveCandle() {
  if (!candleWrapper) return;
  candleWrapper.classList.remove('extinguished');
  if (wishRevealBox) {
    wishRevealBox.classList.remove('show');
    wishRevealBox.setAttribute('aria-hidden', 'true');
  }
}

if (blowCandleBtn) blowCandleBtn.addEventListener('click', blowInteractiveCandle);
if (interactiveCake) interactiveCake.addEventListener('click', blowInteractiveCandle);
if (relightCandleBtn) relightCandleBtn.addEventListener('click', relightInteractiveCandle);

function burstHeartShards() {
  const symbols = ['💖', '💕', '💗', '✨', '🌸', '♡'];
  for (let i = 0; i < 35; i++) {
    const shard = document.createElement('span');
    shard.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    shard.style.position = 'fixed';
    shard.style.left = '50%';
    shard.style.top = '48%';
    shard.style.zIndex = '999';
    shard.style.pointerEvents = 'none';
    shard.style.fontSize = `${14 + Math.random() * 22}px`;
    shard.style.transition = `transform ${1.2 + Math.random()}s cubic-bezier(0.2, 0.8, 0.3, 1), opacity ${1.2 + Math.random()}s ease`;
    shard.style.opacity = '1';

    document.body.appendChild(shard);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 320;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      shard.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg) scale(${0.7 + Math.random() * 0.7})`;
      shard.style.opacity = '0';
    });
    setTimeout(() => shard.remove(), 2400);
  }
}

function burstCelebrationConfetti() {
  const colors = currentTheme === 'velvet'
    ? ['#ff7eb3', '#f3c677', '#ff5c9d', '#ffffff', '#fbcfe8']
    : ['#d4839f', '#cfa27e', '#b85275', '#f3dce6', '#ffffff', '#e8b8cb'];
  const symbols = ['🎂', '✨', '💖', '🎉', '✦', '🌸', '★'];
  for (let i = 0; i < 70; i++) {
    const confetti = document.createElement('span');
    const isSymbol = Math.random() > 0.55;
    if (isSymbol) {
      confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      confetti.style.fontSize = `${16 + Math.random() * 20}px`;
    } else {
      confetti.style.width = `${6 + Math.random() * 10}px`;
      confetti.style.height = `${8 + Math.random() * 14}px`;
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    }
    confetti.style.position = 'fixed';
    confetti.style.left = `${35 + Math.random() * 30}%`;
    confetti.style.top = `${40 + Math.random() * 20}%`;
    confetti.style.zIndex = '999';
    confetti.style.pointerEvents = 'none';
    confetti.style.opacity = '1';
    confetti.style.transition = `transform ${1.4 + Math.random() * 1.6}s cubic-bezier(0.25, 1, 0.5, 1), opacity ${1.4 + Math.random() * 1.6}s ease`;

    document.body.appendChild(confetti);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 140 + Math.random() * 480;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance - 90;
      confetti.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 720}deg)`;
      confetti.style.opacity = '0';
    });
    setTimeout(() => confetti.remove(), 3200);
  }
}

// ===================================================
// MEMORY PHOTOS LIGHTBOX MODAL
// ===================================================
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
const closeLightboxBackdrop = document.getElementById('closeLightbox');

function openLightbox(imgSrc, captionText) {
  if (!lightboxModal || !lightboxImg) return;
  lightboxImg.src = imgSrc;
  if (lightboxCaption) lightboxCaption.textContent = captionText || '';
  lightboxModal.classList.add('open');
  lightboxModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.remove('open');
  lightboxModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.memory-card').forEach((card) => {
  const img = card.querySelector('img');
  const caption = card.querySelector('.memory-caption h3');
  const trigger = card.querySelector('.memory-image');
  if (trigger && img) {
    trigger.addEventListener('click', () => {
      openLightbox(img.src, caption ? caption.textContent : '');
    });
  }
});

if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
if (closeLightboxBackdrop) closeLightboxBackdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('open')) {
    closeLightbox();
  }
});

// ===================================================
// CURSOR SPARKLES & PARTICLES TRAIL
// ===================================================
let lastSparkleTime = 0;
function createSparkle(x, y) {
  const now = Date.now();
  if (now - lastSparkleTime < 90) return; // calm, elegant frequency
  lastSparkleTime = now;

  const sparkle = document.createElement('span');
  sparkle.className = 'cursor-sparkle';
  const symbols = ['✦', '✧', '♡', '⋆', '✨'];
  sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;
  const colors = currentTheme === 'velvet'
    ? ['#ff7eb3', '#f3c677', '#ff9ec4', '#ffffff']
    : ['#b85275', '#cfa27e', '#d4839f', '#8f3656'];
  sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1200);
}

window.addEventListener('pointermove', (e) => {
  createSparkle(e.clientX, e.clientY);
});

// ===================================================
// LOVE IN 20 LANGUAGES ANIMATION LOGIC
// ===================================================
const loveLanguagesData = [
  { text: 'أحبكِ', lang: 'Arabic (العربية)', flag: '❤️', x: 50, y: 14, size: 22, isArabic: true, highlight: true },
  { text: 'Nakupenda', lang: 'Swahili (السواحيلية)', flag: '🇰🇪', x: 42, y: 22, size: 14 },
  { text: "Je t'aime", lang: 'French (الفرنسية)', flag: '🇫🇷', x: 58, y: 22, size: 15 },
  { text: 'أحبكِ', lang: 'Arabic (العربية)', flag: '✨', x: 27, y: 27, size: 16, isArabic: true },
  { text: 'أحبكِ', lang: 'Arabic (العربية)', flag: '✨', x: 73, y: 27, size: 16, isArabic: true },
  { text: 'मैं तुमसे प्यार करता/करती हूँ', lang: 'Hindi (الهندية)', flag: '🇮🇳', x: 50, y: 30, size: 13 },
  { text: 'Aku cinta kamu', lang: 'Indonesian (الإندونيسية)', flag: '🇮🇩', x: 22, y: 36, size: 13 },
  { text: 'Ti amo', lang: 'Italian (الإيطالية)', flag: '🇮🇹', x: 77, y: 36, size: 15 },
  { text: 'আমি তোমাকে ভালোবাসি', lang: 'Bengali (البنغالية)', flag: '🇧🇩', x: 19, y: 46, size: 13 },
  { text: '愛してる', lang: 'Japanese (اليابانية)', flag: '🇯🇵', x: 33, y: 44, size: 16 },
  { text: '我爱你', lang: 'Chinese (الصينية)', flag: '🇨🇳', x: 67, y: 44, size: 16 },
  { text: 'Eu te amo', lang: 'Portuguese (البرتغالية)', flag: '🇧🇷', x: 79, y: 48, size: 14 },
  { text: 'Ik hou van jou', lang: 'Dutch (الهولندية)', flag: '🇳🇱', x: 20, y: 56, size: 13 },
  { text: 'Seni seviyorum', lang: 'Turkish (التركية)', flag: '🇹🇷', x: 67, y: 55, size: 14 },
  { text: 'Σ’ αγαπώ', lang: 'Greek (اليونانية)', flag: '🇬🇷', x: 34, y: 55, size: 14 },
  { text: 'Я тебя люблю', lang: 'Russian (الروسية)', flag: '🇷🇺', x: 79, y: 59, size: 14 },
  { text: 'Ich liebe dich', lang: 'German (الألمانية)', flag: '🇩🇪', x: 22, y: 66, size: 14 },
  { text: 'I love you', lang: 'English (الإنجليزية)', flag: '🇬🇧', x: 50, y: 64, size: 17, highlight: true },
  { text: 'میں تم سے محبت کرتا ہوں', lang: 'Urdu (الأردية)', flag: '🇵🇰', x: 34, y: 66, size: 13, isArabic: true },
  { text: 'دوستت دارم', lang: 'Persian (الفارسية)', flag: '🇮🇷', x: 67, y: 67, size: 14, isArabic: true },
  { text: 'Te amo', lang: 'Spanish (الإسبانية)', flag: '🇪🇸', x: 34, y: 77, size: 15 },
  { text: '사랑해', lang: 'Korean (الكورية)', flag: '🇰🇷', x: 50, y: 76, size: 15 },
  { text: 'أحبكِ', lang: 'For Aya (لآية)', flag: '💖', x: 50, y: 88, size: 21, isArabic: true, highlight: true }
];

const languagesCloud = document.getElementById('languagesCloud');
const heartStage = document.getElementById('heartStage');
const replayLanguagesBtn = document.getElementById('replayLanguagesBtn');

let languagesAnimationPlayed = false;
let langTimeouts = [];

function initLanguagesCloud() {
  if (!languagesCloud) return;
  languagesCloud.innerHTML = '';

  loveLanguagesData.forEach((item, index) => {
    const el = document.createElement('span');
    el.className = `lang-item ${item.isArabic ? 'arabic-word' : ''} ${item.highlight ? 'highlight' : ''}`;
    el.textContent = item.text;
    el.style.left = `${item.x}%`;
    el.style.top = `${item.y}%`;
    el.style.fontSize = `${item.size}px`;
    el.dataset.tooltip = `${item.flag} ${item.lang}`;
    el.id = `lang-item-${index}`;
    languagesCloud.appendChild(el);
  });
}

function playLanguagesAnimation() {
  if (!languagesCloud || !heartStage) return;
  
  // Clear any ongoing timeouts
  langTimeouts.forEach((t) => clearTimeout(t));
  langTimeouts = [];

  heartStage.classList.remove('beating');
  const items = languagesCloud.querySelectorAll('.lang-item');
  items.forEach((item) => {
    item.classList.remove('revealed', 'flashing');
  });

  // Staggered reveal
  loveLanguagesData.forEach((item, index) => {
    const el = document.getElementById(`lang-item-${index}`);
    if (!el) return;

    const delay = 250 + index * 240;
    
    // Flash in
    const t1 = setTimeout(() => {
      el.classList.add('flashing');
    }, delay);
    langTimeouts.push(t1);

    // Settle to regular revealed state
    const t2 = setTimeout(() => {
      el.classList.remove('flashing');
      el.classList.add('revealed');
    }, delay + 220);
    langTimeouts.push(t2);
  });

  // When all words are revealed
  const totalDuration = 250 + loveLanguagesData.length * 240 + 300;
  const tFinish = setTimeout(() => {
    heartStage.classList.add('beating');
    burstMiniHearts();
  }, totalDuration);
  langTimeouts.push(tFinish);
}

function burstMiniHearts() {
  if (!heartStage) return;
  const symbols = ['❤️', '💖', '✨', '✦', '💗'];
  const rect = heartStage.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 28; i++) {
    const heart = document.createElement('span');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.position = 'fixed';
    heart.style.left = `${centerX}px`;
    heart.style.top = `${centerY}px`;
    heart.style.zIndex = '99';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    heart.style.transition = `transform ${1.2 + Math.random()}s cubic-bezier(0.2, 0.8, 0.3, 1), opacity ${1.2 + Math.random()}s ease`;
    heart.style.opacity = '1';

    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 260;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      heart.style.transform = `translate(${x}px, ${y}px) scale(${0.8 + Math.random() * 0.6})`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 2500);
  }
}

initLanguagesCloud();

// Auto play when section scrolls into view
const languagesSection = document.getElementById('loveLanguages');
if (languagesSection) {
  const langObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !languagesAnimationPlayed) {
        languagesAnimationPlayed = true;
        playLanguagesAnimation();
        langObserver.unobserve(languagesSection);
      }
    });
  }, { threshold: 0.25 });
  langObserver.observe(languagesSection);
}

if (replayLanguagesBtn) {
  replayLanguagesBtn.addEventListener('click', () => {
    playLanguagesAnimation();
  });
}

// ===================================================
// GIFT FOR HER: FLOWERS BOUQUET & ENVELOPE SURPRISE
// ===================================================
const flowerTheatre = document.getElementById('flowerTheatre');
const flowerStars = document.getElementById('flowerStars');
const flowersBanner = document.getElementById('flowersBanner');
const flowerTapTrigger = document.getElementById('flowerTapTrigger');
const bouquetContainer = document.getElementById('bouquetContainer');
const flowerEnvelopeBox = document.getElementById('flowerEnvelopeBox');
const flowerEnvelope = document.getElementById('flowerEnvelope');
const flowerPostcard = document.getElementById('flowerPostcard');
const closePostcardBtn = document.getElementById('closePostcardBtn');
const flowerResetBtn = document.getElementById('flowerResetBtn');

// Initialize stars in night sky
if (flowerStars) {
  for (let i = 0; i < 35; i++) {
    const star = document.createElement('span');
    star.className = 'f-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 90}%`;
    const size = Math.random() > 0.7 ? 3 : (Math.random() > 0.4 ? 2 : 1.5);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.animationDuration = `${1.8 + Math.random() * 2}s`;
    flowerStars.appendChild(star);
  }
}

function bloomFlowers() {
  if (!flowerTheatre || flowerTheatre.classList.contains('is-bloomed')) return;
  flowerTheatre.classList.add('is-bloomed');

  // Reveal banner and flowers
  if (flowersBanner) flowersBanner.hidden = false;
  if (bouquetContainer) bouquetContainer.hidden = false;
  if (flowerEnvelopeBox) flowerEnvelopeBox.hidden = false;
  if (flowerResetBtn) flowerResetBtn.hidden = false;

  burstMiniPurpleSparks();
}

function openPostcardLetter() {
  if (!flowerEnvelope || !flowerPostcard) return;
  flowerEnvelope.classList.add('is-open');
  flowerPostcard.hidden = false;
}

function closePostcardLetter(e) {
  if (e) e.stopPropagation();
  if (!flowerEnvelope || !flowerPostcard) return;
  flowerPostcard.hidden = true;
  flowerEnvelope.classList.remove('is-open');
}

function resetFlowersStage() {
  if (!flowerTheatre) return;
  flowerTheatre.classList.remove('is-bloomed');
  if (flowersBanner) flowersBanner.hidden = true;
  if (bouquetContainer) bouquetContainer.hidden = true;
  if (flowerEnvelopeBox) flowerEnvelopeBox.hidden = true;
  if (flowerPostcard) flowerPostcard.hidden = true;
  if (flowerEnvelope) flowerEnvelope.classList.remove('is-open');
  if (flowerResetBtn) flowerResetBtn.hidden = true;
}

function burstMiniPurpleSparks() {
  const symbols = ['🌸', '✨', '💜', '✦', '🌷', '✧'];
  for (let i = 0; i < 24; i++) {
    const spark = document.createElement('span');
    spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    spark.style.position = 'fixed';
    spark.style.left = '50%';
    spark.style.top = '45%';
    spark.style.zIndex = '999';
    spark.style.pointerEvents = 'none';
    spark.style.fontSize = `${14 + Math.random() * 18}px`;
    spark.style.transition = `transform ${1.2 + Math.random()}s cubic-bezier(0.2, 0.8, 0.3, 1), opacity ${1.2 + Math.random()}s ease`;
    spark.style.opacity = '1';

    document.body.appendChild(spark);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 260;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      spark.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg) scale(${0.7 + Math.random() * 0.7})`;
      spark.style.opacity = '0';
    });
    setTimeout(() => spark.remove(), 2400);
  }
}

if (flowerTapTrigger) flowerTapTrigger.addEventListener('click', bloomFlowers);
if (flowerEnvelope) flowerEnvelope.addEventListener('click', openPostcardLetter);
if (closePostcardBtn) closePostcardBtn.addEventListener('click', closePostcardLetter);
if (flowerResetBtn) flowerResetBtn.addEventListener('click', resetFlowersStage);

const bearsSvg = document.querySelector('.bears-svg.animated-kiss');
if (bearsSvg) {
  bearsSvg.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = bearsSvg.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    for (let i = 0; i < 8; i++) {
      const h = document.createElement('span');
      h.textContent = ['💖', '💕', '💗', '✨'][Math.floor(Math.random() * 4)];
      h.style.position = 'fixed';
      h.style.left = `${x}px`;
      h.style.top = `${y}px`;
      h.style.zIndex = '9999';
      h.style.pointerEvents = 'none';
      h.style.fontSize = `${14 + Math.random() * 14}px`;
      h.style.transition = 'transform 1s cubic-bezier(0.2, 0.8, 0.3, 1), opacity 1s ease';
      document.body.appendChild(h);
      requestAnimationFrame(() => {
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 70;
        h.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 35}px) scale(${1 + Math.random() * 0.5})`;
        h.style.opacity = '0';
      });
      setTimeout(() => h.remove(), 1100);
    }
  });
}

/* ==========================================================================
   FEATURE 1: LIVE LOVE JOURNEY COUNTER LOGIC
   ========================================================================== */
function initLoveCounter() {
  const daysEl = document.getElementById('countDays');
  const hoursEl = document.getElementById('countHours');
  const minutesEl = document.getElementById('countMinutes');
  const secondsEl = document.getElementById('countSeconds');
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const loveStartDate = new Date('2025-12-13T00:00:00');

  function updateCounter() {
    const now = new Date();
    let diff = now.getTime() - loveStartDate.getTime();
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days.toLocaleString();
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCounter();
  setInterval(updateCounter, 1000);
}
initLoveCounter();

/* ==========================================================================
   FEATURE 2: INTERACTIVE SCRATCH LOVE COUPONS LOGIC
   ========================================================================== */
function initScratchCoupons() {
  const couponCards = document.querySelectorAll('.coupon-card');
  const resetBtn = document.getElementById('couponResetBtn');
  if (!couponCards.length) return;

  function setupCanvas(card) {
    const canvas = card.querySelector('.scratch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    card.classList.remove('is-revealed', 'is-scratched');
    canvas.style.opacity = '1';
    canvas.style.pointerEvents = 'auto';

    // Metallic rose-champagne foil
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#f5dce6');
    grad.addColorStop(0.3, '#e8c2d1');
    grad.addColorStop(0.6, '#dfa8be');
    grad.addColorStop(1, '#f7e9ef');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Stars on foil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let i = 0; i < 40; i++) {
      const sx = (i * 37) % width;
      const sy = (i * 29) % height;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Centered foil text
    ctx.fillStyle = 'rgba(40, 20, 50, 0.75)';
    ctx.font = 'bold 15px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ Scratch To Reveal ✦', width / 2, height / 2 - 10);
    ctx.font = '12px "Cairo", sans-serif';
    ctx.fillText('امسحي هنا لكشف المفاجأة ♡', width / 2, height / 2 + 15);

    let isDrawing = false;
    let scratchCount = 0;

    function getCoords(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    function scratch(e) {
      if (!isDrawing) return;
      card.classList.add('is-scratched');
      const pos = getCoords(e);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
      ctx.fill();

      scratchCount++;
      if (scratchCount % 12 === 0) {
        checkProgress();
      }
    }

    function checkProgress() {
      if (card.classList.contains('is-revealed')) return;
      try {
        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;
        let clearPixels = 0;
        const total = data.length / 4;
        for (let i = 3; i < data.length; i += 64) {
          if (data[i] < 128) clearPixels++;
        }
        const ratio = clearPixels / (total / 16);
        if (ratio > 0.42) {
          revealCard();
        }
      } catch (err) {}
    }

    function revealCard() {
      if (card.classList.contains('is-revealed')) return;
      card.classList.add('is-revealed');
      canvas.style.opacity = '0';
      canvas.style.pointerEvents = 'none';

      if (typeof burstHearts === 'function') burstHearts();
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 14; i++) {
        const spark = document.createElement('span');
        spark.textContent = ['🎟️', '✨', '💖', '🎉'][Math.floor(Math.random() * 4)];
        spark.style.position = 'fixed';
        spark.style.left = `${cx}px`;
        spark.style.top = `${cy}px`;
        spark.style.zIndex = '9999';
        spark.style.pointerEvents = 'none';
        spark.style.fontSize = `${14 + Math.random() * 12}px`;
        spark.style.transition = 'transform 1s cubic-bezier(0.2, 0.8, 0.3, 1), opacity 1s ease';
        document.body.appendChild(spark);
        requestAnimationFrame(() => {
          const angle = Math.random() * Math.PI * 2;
          const dist = 50 + Math.random() * 120;
          spark.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 40}px) scale(${1 + Math.random() * 0.4})`;
          spark.style.opacity = '0';
        });
        setTimeout(() => spark.remove(), 1100);
      }
    }

    canvas.onpointerdown = (e) => {
      isDrawing = true;
      scratch(e);
    };
    canvas.onpointermove = (e) => {
      scratch(e);
    };
    window.addEventListener('pointerup', () => {
      if (isDrawing) {
        isDrawing = false;
        checkProgress();
      }
    });
  }

  couponCards.forEach((card) => setupCanvas(card));

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      couponCards.forEach((card) => setupCanvas(card));
      if (typeof showToast === 'function') {
        showToast(currentLanguage === 'ar' ? 'تمت إعادة تغطية الكوبونات لمسحها من جديد! 🎟️' : 'Coupons reset! Scratch them again 🎟️');
      }
    });
  }
}
initScratchCoupons();

/* ==========================================================================
   FEATURE 3: RETRO CASSETTE TAPE LOGIC
   ========================================================================== */
function initCassettePlayer() {
  const deckCard = document.querySelector('.cassette-deck-card');
  const playToggle = document.getElementById('tapePlayToggle');
  const playText = document.getElementById('tapePlayText');
  const playIcon = document.getElementById('tapePlayIcon');
  const indicator = document.getElementById('tapeIndicator');
  const sideToggle = document.getElementById('tapeSideToggle');
  const sideBCard = document.getElementById('sideBCard');
  const currentSideEl = document.getElementById('tapeCurrentSide');
  const tapeCounter = document.getElementById('tapeCounter');
  const radioAudio = document.getElementById('radioAudio');
  const trackVoiceBtn = document.getElementById('trackVoiceBtn');
  const trackMusicBtn = document.getElementById('trackMusicBtn');
  const sideBPlayBtn = document.getElementById('sideBPlayBtn');
  if (!deckCard || !playToggle) return;

  let isPlaying = false;
  let currentTrack = 'voice'; // 'voice' or 'music'
  let counterTimer = null;

  function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(Math.floor(seconds % 60)).padStart(2, '0');
    return `${m}:${s}`;
  }

  function getActiveAudio() {
    return currentTrack === 'voice' ? radioAudio : backgroundMusic;
  }

  function updateCassetteState(playing) {
    isPlaying = playing;
    deckCard.classList.toggle('is-playing', isPlaying);
    if (playIcon) playIcon.textContent = isPlaying ? '❚❚' : '▶';
    if (playText) {
      playText.textContent = isPlaying
        ? (currentLanguage === 'ar' ? 'إيقاف الراديو' : 'Pause Radio')
        : (currentLanguage === 'ar' ? 'تشغيل الراديو ♫' : 'Play Radio ♫');
    }
    if (indicator) {
      indicator.textContent = isPlaying ? '● PLAYING' : '● READY';
    }

    if (isPlaying) {
      if (!counterTimer) {
        counterTimer = setInterval(() => {
          const activeAudio = getActiveAudio();
          if (activeAudio && !isNaN(activeAudio.currentTime)) {
            if (tapeCounter) tapeCounter.textContent = formatTime(activeAudio.currentTime);
          }
        }, 300);
      }
    } else {
      clearInterval(counterTimer);
      counterTimer = null;
    }
  }

  async function togglePlay() {
    const activeAudio = getActiveAudio();
    if (!activeAudio) return;

    if (!activeAudio.paused) {
      activeAudio.pause();
      updateCassetteState(false);
      return;
    }

    // Stop the other audio before playing the active one
    if (currentTrack === 'voice') {
      if (backgroundMusic && !backgroundMusic.paused) {
        backgroundMusic.pause();
        if (typeof updateSoundToggle === 'function') updateSoundToggle(false);
      }
    } else {
      if (radioAudio && !radioAudio.paused) {
        radioAudio.pause();
      }
    }

    try {
      await activeAudio.play();
      updateCassetteState(true);
      if (currentTrack === 'music' && typeof updateSoundToggle === 'function') {
        updateSoundToggle(true);
      }
    } catch (err) {
      console.warn('Playback error:', err);
      updateCassetteState(false);
      if (typeof showToast === 'function') {
        showToast(currentLanguage === 'ar'
          ? 'اضغطي مرة تانية لتشغيل الصوت ♫'
          : 'Tap once more to play audio ♫');
      }
    }
  }

  playToggle.addEventListener('click', togglePlay);

  if (radioAudio) {
    radioAudio.addEventListener('play', () => {
      if (currentTrack === 'voice') updateCassetteState(true);
    });
    radioAudio.addEventListener('pause', () => {
      if (currentTrack === 'voice') updateCassetteState(false);
    });
    radioAudio.addEventListener('ended', () => {
      updateCassetteState(false);
      if (tapeCounter) tapeCounter.textContent = '00:00';
    });
    radioAudio.addEventListener('timeupdate', () => {
      if (currentTrack === 'voice' && tapeCounter) {
        tapeCounter.textContent = formatTime(radioAudio.currentTime);
      }
    });
  }

  if (backgroundMusic) {
    backgroundMusic.addEventListener('play', () => {
      if (currentTrack === 'music') updateCassetteState(true);
    });
    backgroundMusic.addEventListener('pause', () => {
      if (currentTrack === 'music') updateCassetteState(false);
    });
  }

  // Track buttons
  function setTrack(track) {
    if (currentTrack === track) return;
    const prevAudio = getActiveAudio();
    const wasPlaying = prevAudio && !prevAudio.paused;
    if (prevAudio) prevAudio.pause();
    updateCassetteState(false);

    currentTrack = track;
    if (trackVoiceBtn) trackVoiceBtn.classList.toggle('active', track === 'voice');
    if (trackMusicBtn) trackMusicBtn.classList.toggle('active', track === 'music');
    if (tapeCounter) tapeCounter.textContent = '00:00';

    if (wasPlaying) {
      togglePlay();
    }
  }

  if (trackVoiceBtn) trackVoiceBtn.addEventListener('click', () => setTrack('voice'));
  if (trackMusicBtn) trackMusicBtn.addEventListener('click', () => setTrack('music'));

  // Side B play voice button
  if (sideBPlayBtn) {
    sideBPlayBtn.addEventListener('click', () => {
      setTrack('voice');
      togglePlay();
      if (typeof burstHearts === 'function') burstHearts();
    });
  }

  // Flip Side A / Side B
  let currentSide = 'A';
  if (sideToggle) {
    sideToggle.addEventListener('click', () => {
      currentSide = currentSide === 'A' ? 'B' : 'A';
      if (currentSideEl) currentSideEl.textContent = `SIDE ${currentSide}`;
      if (sideBCard) sideBCard.hidden = currentSide !== 'B';
      sideToggle.querySelector('span').textContent = currentSide === 'A'
        ? (currentLanguage === 'ar' ? 'قلب الشريط لـ SIDE B ↻' : 'Flip Tape to SIDE B ↻')
        : (currentLanguage === 'ar' ? 'الرجوع لـ SIDE A ↻' : 'Back to SIDE A ↻');

      if (typeof burstHearts === 'function') burstHearts();
    });
  }
}
initCassettePlayer();

/* ==========================================================================
   FEATURE 4: THE AYA LOVE QUIZ & CERTIFICATE LOGIC
   ========================================================================== */
function initLoveQuiz() {
  const quizCard = document.getElementById('quizCard');
  if (!quizCard) return;

  const progressFill = document.getElementById('quizProgressFill');
  const stepCounter = document.getElementById('quizStepCounter');
  const step1 = document.getElementById('quizStep1');
  const step2 = document.getElementById('quizStep2');
  const step3 = document.getElementById('quizStep3');
  const certificate = document.getElementById('quizCertificate');
  const replayBtn = document.getElementById('quizReplayBtn');

  const feedbacks = {
    1: {
      ar: '✨ إجابة صحيحة ١٠٠٪! هو في غيرك يا قمر؟ دكتورة قلبي وأجمل دكتورة في الكون! ❤️',
      en: '✨ 100% Correct! Doctor Aya is without doubt the brightest in the whole universe! ❤️'
    },
    2: {
      ar: '💖 كل أمنيات الدنيا تفداكي! يا رب تحققي كل طموحاتك وضحكتك تفضل منورة دنيتي! ✨',
      en: '💖 May every single wish come true! You deserve all the world’s happiness and more! ✨'
    },
    3: {
      ar: '🏆 مفيش مقياس يقدر يحسبه! حب لا نهائي وأبدي لآية وحدها! جاري استخراج الشهادة… 📜',
      en: '🏆 Infinite & limitless! Issuing your official certificate now… 📜'
    }
  };

  function handleOptionClick(stepNum, nextStepEl, progressPercent) {
    const stepEl = document.getElementById(`quizStep${stepNum}`);
    if (!stepEl) return;
    const options = stepEl.querySelectorAll('.quiz-option');
    const feedbackBox = document.getElementById(`quizFeedback${stepNum}`);

    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        if (opt.disabled) return;
        options.forEach((o) => {
          o.disabled = true;
          o.classList.remove('is-selected');
        });
        opt.classList.add('is-selected');

        if (feedbackBox) {
          feedbackBox.textContent = feedbacks[stepNum][currentLanguage] || feedbacks[stepNum].ar;
          feedbackBox.hidden = false;
        }

        const rect = opt.getBoundingClientRect();
        for (let i = 0; i < 6; i++) {
          const sp = document.createElement('span');
          sp.textContent = ['💖', '✨', '✦'][i % 3];
          sp.style.position = 'fixed';
          sp.style.left = `${rect.left + rect.width / 2}px`;
          sp.style.top = `${rect.top + rect.height / 2}px`;
          sp.style.zIndex = '9999';
          sp.style.pointerEvents = 'none';
          sp.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
          document.body.appendChild(sp);
          requestAnimationFrame(() => {
            const angle = Math.random() * Math.PI * 2;
            const d = 30 + Math.random() * 50;
            sp.style.transform = `translate(${Math.cos(angle) * d}px, ${Math.sin(angle) * d - 20}px) scale(1.2)`;
            sp.style.opacity = '0';
          });
          setTimeout(() => sp.remove(), 900);
        }

        setTimeout(() => {
          stepEl.hidden = true;
          if (nextStepEl) {
            nextStepEl.hidden = false;
            if (progressFill) progressFill.style.width = `${progressPercent}%`;
            if (stepCounter) {
              if (stepNum < 2) {
                stepCounter.textContent = currentLanguage === 'ar' ? `السؤال ${stepNum + 1} من 3` : `Question ${stepNum + 1} of 3`;
              } else if (stepNum === 2) {
                stepCounter.textContent = currentLanguage === 'ar' ? 'السؤال 3 من 3' : 'Question 3 of 3';
              } else {
                stepCounter.textContent = currentLanguage === 'ar' ? 'النتيجة الرسمية 🏆' : 'Official Result 🏆';
              }
            }
          }

          if (nextStepEl === certificate) {
            if (typeof burstHearts === 'function') {
              burstHearts();
              setTimeout(burstHearts, 400);
            }
          }
        }, 1100);
      });
    });
  }

  handleOptionClick(1, step2, 66);
  handleOptionClick(2, step3, 100);
  handleOptionClick(3, certificate, 100);

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      [step1, step2, step3].forEach((s) => {
        if (!s) return;
        s.hidden = true;
        s.querySelectorAll('.quiz-option').forEach((opt) => {
          opt.disabled = false;
          opt.classList.remove('is-selected');
        });
        const fb = s.querySelector('.quiz-feedback');
        if (fb) fb.hidden = true;
      });
      if (certificate) certificate.hidden = true;
      if (step1) step1.hidden = false;
      if (progressFill) progressFill.style.width = '33%';
      if (stepCounter) {
        stepCounter.textContent = currentLanguage === 'ar' ? 'السؤال 1 من 3' : 'Question 1 of 3';
      }
    });
  }
}
initLoveQuiz();

/* ==========================================================================
   FEATURE 1: INTERACTIVE STAR CONSTELLATION MAP LOGIC
   ========================================================================== */
function initStarMap() {
  const stars = document.querySelectorAll('.interactive-star');
  const badgeEl = document.getElementById('starBadge');
  const titleEl = document.getElementById('starTitle');
  const descEl = document.getElementById('starDesc');
  const cardEl = document.getElementById('starRevelationCard');
  if (!stars.length || !titleEl) return;

  const starData = {
    '1': {
      badge: { ar: '🌸 نجمة الحنية والرقة', en: '🌸 THE STAR OF KINDNESS' },
      title: { ar: 'نجمة الحنية الفائقة', en: 'Super Kindness Star' },
      desc: {
        ar: 'قلب دافي بيحس بكل اللي حواليه وبيطمن أي حد بكلمة واحدة.. حنيتك مش مجرد صفة، دي أمان بيخلي الدنيا كلها أهدى وأجمل.',
        en: 'A warm, radiant heart that comforts everyone with a single word. Your kindness is a sanctuary that softens the whole world.'
      }
    },
    '2': {
      badge: { ar: '✨ نجمة الضحكة الصافية', en: '✨ THE STAR OF RADIANT SMILES' },
      title: { ar: 'نجمة الضحكة اللي بتخطف القلب', en: 'Heart-Captivating Smile Star' },
      desc: {
        ar: 'الضحكة اللي قادرة تصلّح أصعب يوم في ثانية.. لما بتضحكي الدنيا كلها بتنور، وقلبي بيطمن إن كل حاجة بخير.',
        en: 'The smile capable of mending any hard day in an instant. When you laugh, everything lights up and my heart knows peace.'
      }
    },
    '3': {
      badge: { ar: '🩺 نجمة الشطارة والطب', en: '🩺 THE STAR OF BRILLIANCE & MEDICINE' },
      title: { ar: 'نجمة دكتورة القلوب الشاطرة', en: 'Doctor of Hearts Star' },
      desc: {
        ar: 'طموحك وشطارتك وإصرارك بيبهروني كل يوم.. دكتورة عظيمة فخور بكل خطوة بتعمليها وبكل تعب بتبذليه عشان تفرّحي وتخففي عن الناس.',
        en: 'Your ambition, brilliance, and dedication inspire me endlessly. An extraordinary doctor whose every single step makes me proud.'
      }
    },
    '4': {
      badge: { ar: '💪 نجمة القوة والصبر', en: '💪 THE STAR OF RESILIENCE & PATIENCE' },
      title: { ar: 'نجمة الصبر والجدعنة', en: 'Strength & Grace Star' },
      desc: {
        ar: 'قوة نادرة بتواجه أي تعب أو شيفت طويل بابتسامة ورضا وثبات.. إنتِ سند وأمان للي حواليكي، وأنا دايمًا في ضهرك أسقفلك.',
        en: 'Rare inner strength that meets any exhausting shift with grace and optimism. You are a rock for everyone, and I am forever in your corner.'
      }
    },
    '5': {
      badge: { ar: '👑 نجمة الجمال والرقة', en: '👑 THE STAR OF PURE BEAUTY' },
      title: { ar: 'نجمة الجمال الاستثنائي', en: 'Timeless Beauty Star' },
      desc: {
        ar: 'جمال بريء من جوة ومن برة ملوش مثيل في الكون.. ملامحك الطيبة وروحك النقية بتخليني كل يوم أقول: إزاي في حد بالجمال ده!',
        en: 'Pure beauty radiating from inside and out. Your innocent features and genuine soul make me wonder every day how anyone could be this lovely.'
      }
    },
    '6': {
      badge: { ar: '❤️ نجمة قلبي وعمري', en: '❤️ MY HEARTSHINE STAR' },
      title: { ar: 'نجمة قلبي (آية)', en: 'My Heart Star (Aya)' },
      desc: {
        ar: 'النجمة اللي بتنور طريقي وبتخليني كل يوم أقول: الحمد لله إنك في حياتي يا آية.. إنتِ بدايتي ونهايتي وكل حاجة حلوة في عمري.',
        en: 'The star guiding my journey every single day. Having you in my life is my sweetest blessing, my forever home, and my favorite view.'
      }
    }
  };

  stars.forEach((star) => {
    star.addEventListener('click', () => {
      const id = star.dataset.star;
      const data = starData[id];
      if (!data) return;

      stars.forEach((s) => s.classList.remove('active'));
      star.classList.add('active');

      if (cardEl) {
        cardEl.style.opacity = '0';
        cardEl.style.transform = 'translateY(6px)';
        setTimeout(() => {
          if (badgeEl) badgeEl.textContent = data.badge[currentLanguage] || data.badge.ar;
          if (titleEl) titleEl.textContent = data.title[currentLanguage] || data.title.ar;
          if (descEl) descEl.textContent = data.desc[currentLanguage] || data.desc.ar;
          cardEl.style.opacity = '1';
          cardEl.style.transform = 'translateY(0)';
        }, 180);
      }

      // Star sparkle
      const rect = star.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 8; i++) {
        const sp = document.createElement('span');
        sp.textContent = ['✨', '✦', '💖'][i % 3];
        sp.style.position = 'fixed';
        sp.style.left = `${cx}px`;
        sp.style.top = `${cy}px`;
        sp.style.zIndex = '9999';
        sp.style.pointerEvents = 'none';
        sp.style.transition = 'transform 0.9s ease, opacity 0.9s ease';
        document.body.appendChild(sp);
        requestAnimationFrame(() => {
          const angle = Math.random() * Math.PI * 2;
          const d = 30 + Math.random() * 60;
          sp.style.transform = `translate(${Math.cos(angle) * d}px, ${Math.sin(angle) * d - 20}px) scale(1.3)`;
          sp.style.opacity = '0';
        });
        setTimeout(() => sp.remove(), 1000);
      }
    });
  });
}
initStarMap();

/* ==========================================================================
   FEATURE 2: MAGIC LOVE WISH JAR LOGIC
   ========================================================================== */
function initWishJar() {
  const glassJar = document.getElementById('glassJar');
  const pullBtn = document.getElementById('jarPullBtn');
  const noteCard = document.getElementById('jarUnfoldedCard');
  const noteText = document.getElementById('jarNoteText');
  const noteTag = document.getElementById('jarNoteTag');
  if (!glassJar || !pullBtn || !noteText) return;

  const loveMessages = [
    {
      ar: 'صباحك ومساكي سكر يا دكتورة قلبي.. حبيت أفكرك إن ضحكتك دي أمانة متغيبيهاش عن وشك، وإن وجودك هو أجمل صدفة في عمري كله. ❤️',
      en: 'Good morning & evening to the doctor of my heart! Never hide that gorgeous smile, because you are my lifetime’s sweetest miracle. ❤️'
    },
    {
      ar: 'في وسط زحمة اليوم والشيفتات المرهقة، افتكري دايمًا إن في حد هنا بيحبك ويدعيلك من كل قلبه وفخور بيكي لأبعد حد. ☕🌸',
      en: 'In the middle of busy days and tiring hospital shifts, always remember that someone here loves you, prays for you, and is immensely proud of you. ☕🌸'
    },
    {
      ar: 'لو كان بإيدي أهديكي كل نجوم السما، مكنتش هتردد ثانية واحدة.. عيونك أنقى وأحلى من كل مجرات الكون. ✨🌌',
      en: 'If I could gift you every star in the heavens, I wouldn’t hesitate for a second. Your eyes outshine every galaxy in the universe. ✨🌌'
    },
    {
      ar: 'يا رب سنتك الجديدة تكون كلها راحة بال، ونجاح ملوش حدود، وضحك منور وشك الجميل دايمًا وأبدًا. 🎂💖',
      en: 'May your new year bring endless serenity, boundless success, and joy that keeps your beautiful face glowing forever. 🎂💖'
    },
    {
      ar: 'وجودك في حياتي نعمة بشكر ربنا عليها كل يوم.. إنتِ السند والأمان والضحكة الصافية اللي بتهوّن أي تعب. 💗',
      en: 'Having you in my life is a blessing I thank God for every single day. You are my safe harbor, my strength, and my pure joy. 💗'
    },
    {
      ar: 'فخور بيكي وبشطارتك وبقلبك الأبيض اللي مفيش زيه.. مفيش دكتورة في الدنيا كلها بحنيتك واهتمامك. 🩺👑',
      en: 'So proud of your brilliance, dedication, and your rare golden heart. No doctor in the whole wide world possesses your tenderness. 🩺👑'
    },
    {
      ar: 'عيونك دول هما وطني ومكاني المفضل في العالم كله.. في أي لحظة تحسي بتعب، افتكري إنك ساكنة جوا قلبي ومحمية بكل حبي. ♡',
      en: 'Your eyes are my homeland and my favorite place on Earth. Whenever you feel weary, remember you live inside my heart, safe in my love. ♡'
    },
    {
      ar: 'أنتي مش بس حبيبتي.. أنتي عيدي وفرحتي وحكايتي الحلوة اللي دايمًا بتمنى تفضل للأبد. كل سنة وإنتِ قمري. 🌟❤️',
      en: 'You are not just my love—you are my celebration, my serenity, and my favorite story that I pray lasts forever. Happy Birthday my moon. 🌟❤️'
    }
  ];

  let lastIndex = -1;

  function pullRandomNote() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * loveMessages.length);
    } while (newIndex === lastIndex && loveMessages.length > 1);
    lastIndex = newIndex;

    const msg = loveMessages[newIndex];
    if (noteCard) {
      noteCard.style.animation = 'none';
      void noteCard.offsetWidth; // trigger reflow
      noteCard.style.animation = 'unfoldNote 0.5s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';
    }

    if (noteText) {
      noteText.textContent = `"${msg[currentLanguage] || msg.ar}"`;
    }
    if (noteTag) {
      noteTag.textContent = currentLanguage === 'ar' ? `✨ رسالة لقلب آية رقم #${newIndex + 1}` : `✨ Message for Aya #${newIndex + 1}`;
    }

    if (typeof burstHearts === 'function') burstHearts();
  }

  glassJar.addEventListener('click', pullRandomNote);
  pullBtn.addEventListener('click', pullRandomNote);
}
initWishJar();

/* ==========================================================================
   FEATURE 3: THE WHEEL OF LOVE LOGIC
   ========================================================================== */
function initWheelOfLove() {
  const canvas = document.getElementById('wheelCanvas');
  const spinBtn = document.getElementById('wheelSpinBtn');
  const centerCap = document.getElementById('wheelCenterCap');
  const resultCard = document.getElementById('wheelResultCard');
  const resultTitle = document.getElementById('wheelResultTitle');
  if (!canvas || !spinBtn) return;

  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 8;

  const slices = [
    { text: 'خروجة أيس كريم 🍦', en: 'Ice Cream Date 🍦', light: '#fbdce9', dark: '#5b2043' },
    { text: 'مكالمة سهر طويلة 📱', en: 'Late Night Call 📱', light: '#f6c7dc', dark: '#732854' },
    { text: 'اختيار فيلم السهرة 🎬', en: 'Movie Night Pick 🎬', light: '#f9e3da', dark: '#633834' },
    { text: 'هدية مفاجأة 🎁', en: 'Surprise Gift 🎁', light: '#f8cfe1', dark: '#802d5d' },
    { text: 'عزومة على أحلى أكلة 🍕', en: 'Favorite Dinner 🍕', light: '#f3bad4', dark: '#4d1938' },
    { text: 'يوم راحة ودلع 🌸', en: 'VIP Relaxation Day 🌸', light: '#fde8f1', dark: '#6a254e' },
    { text: 'فوتوسيشن لضحكتك 📸', en: 'Cute Photoshoot 📸', light: '#f5cde0', dark: '#5e2145' },
    { text: 'أمنية مفتوحة من آية 🌟', en: 'Open Wish Pick 🌟', light: '#f7d9df', dark: '#703846' }
  ];

  const totalSlices = slices.length;
  const sliceAngle = (2 * Math.PI) / totalSlices;
  let currentRotation = 0;
  let isSpinning = false;

  function drawWheel() {
    const isVelvet = currentTheme === 'velvet';
    ctx.clearRect(0, 0, size, size);

    slices.forEach((slice, i) => {
      const angle = i * sliceAngle;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, angle, angle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = isVelvet ? slice.dark : slice.light;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isVelvet ? 'rgba(243, 198, 119, 0.45)' : 'rgba(255, 255, 255, 0.7)';
      ctx.stroke();

      // Text label inside slice
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(angle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = isVelvet ? '#fdf2f7' : '#2d1b24';
      ctx.font = 'bold 13px "Cairo", "DM Sans", sans-serif';
      const label = currentLanguage === 'ar' ? slice.text : slice.en;
      ctx.fillText(label, radius - 20, 5);
      ctx.restore();
    });
  }

  window.redrawLoveWheel = drawWheel;
  drawWheel();

  function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;
    if (resultCard) resultCard.hidden = true;

    // Pick random target slice (0 to totalSlices - 1)
    const targetIndex = Math.floor(Math.random() * totalSlices);
    // 5 to 7 full rotations + angle to align top pointer (which is at -PI/2)
    const extraRotations = 5 + Math.floor(Math.random() * 3);
    const targetSliceCenter = targetIndex * sliceAngle + sliceAngle / 2;
    // Align with top pointer at 270 deg / -90 deg
    const targetAngle = (3 * Math.PI) / 2 - targetSliceCenter;
    const finalRotation = currentRotation + extraRotations * 2 * Math.PI + (targetAngle - (currentRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    canvas.style.transition = 'transform 5s cubic-bezier(0.12, 0.88, 0.28, 1)';
    canvas.style.transform = `rotate(${finalRotation}rad)`;
    currentRotation = finalRotation;

    setTimeout(() => {
      isSpinning = false;
      const winner = slices[targetIndex];
      if (resultCard && resultTitle) {
        resultTitle.textContent = currentLanguage === 'ar' ? winner.text : winner.en;
        resultCard.hidden = false;
      }
      if (typeof burstHearts === 'function') {
        burstHearts();
        setTimeout(burstHearts, 300);
      }
    }, 5100);
  }

  spinBtn.addEventListener('click', spinWheel);
  if (centerCap) centerCap.addEventListener('click', spinWheel);
}
initWheelOfLove();

/* ==========================================================================
   FEATURE 4: VINTAGE PHOTOBOOTH POLAROID FLASH LOGIC
   ========================================================================== */
function initPolaroid() {
  const flashBtn = document.getElementById('cameraFlashBtn');
  const frames = document.querySelectorAll('.polaroid-frame');
  if (!flashBtn) return;

  // Create flash overlay element
  let flashOverlay = document.querySelector('.camera-flash-overlay');
  if (!flashOverlay) {
    flashOverlay = document.createElement('div');
    flashOverlay.className = 'camera-flash-overlay';
    document.body.appendChild(flashOverlay);
  }

  function playSynthesizedShutterSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  }

  flashBtn.addEventListener('click', () => {
    playSynthesizedShutterSound();

    // Trigger visual camera flash
    flashOverlay.classList.add('flashing');
    setTimeout(() => {
      flashOverlay.classList.remove('flashing');
    }, 120);

    // Developing effect on frames
    frames.forEach((frame, idx) => {
      frame.style.transition = 'filter 0.8s ease, transform 0.5s ease';
      frame.style.filter = 'brightness(1.4) saturate(1.3)';
      setTimeout(() => {
        frame.style.filter = 'none';
      }, 700 + idx * 200);
    });

    if (typeof burstHearts === 'function') burstHearts();
    if (typeof showToast === 'function') {
      showToast(currentLanguage === 'ar' ? 'تم التقاط أجمل لحظة لآية! 📸✨' : 'Aya’s favorite moment captured! 📸✨');
    }
  });
}
initPolaroid();

/* ==========================================================================
   FEATURE 5: KEEPSAKE POSTER & CERTIFICATE PNG DOWNLOAD LOGIC
   ========================================================================== */
function initKeepsakePoster() {
  const downloadPosterBtn = document.getElementById('downloadPosterBtn');
  const downloadLockscreenBtn = document.getElementById('downloadLockscreenBtn');
  const certDownloadBtn = document.getElementById('certDownloadBtn');
  const avatarImg = document.getElementById('keepsakeAvatar');

  function drawAvatarCover(ctx, img, cx, cy, radius) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const size = radius * 2;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(size / iw, size / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = cx - drawW / 2;
    const dy = cy - drawH * 0.34;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();
  }

  function generateAndDownloadKeepsake(isCertOnly = false) {
    if (typeof showToast === 'function') {
      showToast(currentLanguage === 'ar' ? 'جاري تجهيز وتحميل البوستر التذكاري لآية... 🎨' : 'Generating Aya’s Keepsake Poster... 🎨');
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');

    const isVelvet = currentTheme === 'velvet';

    // Background Gradient: Velvet Rose-Pink OR Calm Blush Pink
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 1600);
    if (isVelvet) {
      bgGrad.addColorStop(0, '#541d3e');
      bgGrad.addColorStop(0.5, '#381229');
      bgGrad.addColorStop(1, '#260b1b');
    } else {
      bgGrad.addColorStop(0, '#f9e0eb');
      bgGrad.addColorStop(0.5, '#f6d2e2');
      bgGrad.addColorStop(1, '#efc2d7');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 1600);

    // Champagne Gold & Rose Ornate Double Borders
    ctx.strokeStyle = isVelvet ? '#e6b86a' : '#cfa27e';
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, 1120, 1520);

    ctx.strokeStyle = isVelvet ? 'rgba(255, 119, 183, 0.58)' : 'rgba(217, 70, 132, 0.48)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(55, 55, 1090, 1490);
    ctx.setLineDash([]); // Reset line dash

    // Header Kicker
    ctx.fillStyle = isVelvet ? '#ff77b7' : '#d94684';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✦ SPECIAL BIRTHDAY TRANSMISSION // OFFICIAL KEEPSAKE ✦', 600, 130);

    // Main Heading
    ctx.fillStyle = isVelvet ? '#ffffff' : '#3a1628';
    ctx.font = 'bold 64px "Playfair Display", Georgia, serif';
    ctx.fillText('Doctor Aya', 600, 220);

    ctx.fillStyle = isVelvet ? '#f3c677' : '#d94684';
    ctx.font = 'italic 28px "Playfair Display", Georgia, serif';
    ctx.fillText('The Queen of Hearts · My Favorite Person', 600, 275);

    // Draw Avatar Image (Circular Crop)
    function drawAvatarAndFinalize() {
      if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
        drawAvatarCover(ctx, avatarImg, 600, 480, 150);

        // Champagne Gold Ring around Avatar
        ctx.strokeStyle = isVelvet ? '#f3c677' : '#cfa27e';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(600, 480, 154, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crown Icon & Star Accents
      ctx.font = '54px serif';
      ctx.fillText('👑', 600, 330);

      // Certificate / Heartfelt Body
      ctx.fillStyle = isVelvet ? '#ff9ec4' : '#8f3656';
      ctx.font = 'bold 34px "Cairo", sans-serif';
      ctx.fillText('شهادة حب وتقدير معتمدة لآية 🏆❤️', 600, 710);

      ctx.fillStyle = isVelvet ? '#f3dbe6' : '#2d1b24';
      ctx.font = '26px "Cairo", sans-serif';
      const lines = [
        'تشهد هذه الوثيقة بأن الدكتورة آية هي أجمل صدفة وأحن قلب في الوجود.',
        'تم اعتمادها رسمياً كملكة القلوب بمرتبة الشرف الأولى وبحب ملوش حدود.',
        'في كل الصور… إنتِ أجمل صورة. وفي كل الأيام، ضحكتك بتنور الكون كله.'
      ];
      lines.forEach((l, idx) => {
        ctx.fillText(l, 600, 800 + idx * 55);
      });

      // Special Message Box
      ctx.fillStyle = isVelvet ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.78)';
      ctx.fillRect(150, 990, 900, 220);
      ctx.strokeStyle = isVelvet ? 'rgba(255, 126, 179, 0.4)' : 'rgba(184, 82, 117, 0.32)';
      ctx.lineWidth = 2;
      ctx.strokeRect(150, 990, 900, 220);

      ctx.fillStyle = isVelvet ? '#ffffff' : '#2d1b24';
      ctx.font = 'italic 26px "Cairo", sans-serif';
      ctx.fillText('«كل سنة وإنتِ عيدي وسندي وأحلى حاجة في حياتي يا آية» ❤️', 600, 1070);
      ctx.fillStyle = isVelvet ? '#ff7eb3' : '#b85275';
      ctx.font = '22px "Cairo", sans-serif';
      ctx.fillText('مع أطيب أمنياتي بدوام النجاح والتألق في عالم الطب والحياة 🩺✨', 600, 1140);

      // Champagne Rose-Gold Official Stamp & Signature
      ctx.save();
      ctx.translate(350, 1370);
      ctx.strokeStyle = isVelvet ? '#f3c677' : '#cfa27e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 70, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = isVelvet ? '#f3c677' : '#8f3656';
      ctx.font = 'bold 16px monospace';
      ctx.fillText('OFFICIAL SEALS', 0, -20);
      ctx.fillText('AYA #1', 0, 5);
      ctx.fillText('100% LOVE', 0, 30);
      ctx.restore();

      // Signature text
      ctx.textAlign = 'right';
      ctx.fillStyle = isVelvet ? '#ffffff' : '#2d1b24';
      ctx.font = 'italic 28px "Playfair Display", Georgia, serif';
      ctx.fillText('Forever Cheering For You,', 980, 1360);
      ctx.fillStyle = isVelvet ? '#ff7eb3' : '#b85275';
      ctx.font = 'bold 24px "Cairo", sans-serif';
      ctx.fillText('صاحب الموقع وعاشق ضحكتك ❤️', 980, 1405);
      ctx.fillStyle = isVelvet ? '#d2a4ba' : '#725463';
      ctx.font = '18px monospace';
      ctx.fillText('December 20 · Birthday Edition', 980, 1445);

      // Trigger instant PNG Download
      try {
        const link = document.createElement('a');
        link.download = `Aya-Birthday-Keepsake-2026.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (typeof showToast === 'function') {
          showToast(currentLanguage === 'ar' ? 'تم حفظ البوستر التذكاري في ألبوم هاتفك بنجاح! 📜💖' : 'Keepsake poster saved to your device! 📜💖');
        }
      } catch (err) {
        console.error('Error downloading canvas:', err);
      }
    }

    if (avatarImg && (!avatarImg.complete || avatarImg.naturalWidth === 0)) {
      avatarImg.onload = drawAvatarAndFinalize;
    } else {
      drawAvatarAndFinalize();
    }
  }

  if (downloadPosterBtn) {
    downloadPosterBtn.addEventListener('click', () => {
      generateAndDownloadKeepsake(false);
      if (typeof burstHearts === 'function') burstHearts();
    });
  }

  if (certDownloadBtn) {
    certDownloadBtn.addEventListener('click', () => {
      generateAndDownloadKeepsake(true);
      if (typeof burstHearts === 'function') burstHearts();
    });
  }

  function generateAndDownloadLockscreen() {
    if (typeof showToast === 'function') {
      showToast(currentLanguage === 'ar' ? 'جاري تصميم خلفية قفل الموبايل لآية... 📱✨' : 'Designing Aya’s phone lockscreen wallpaper... 📱✨');
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const isVelvet = currentTheme === 'velvet';

    // 9:16 Luxury Pink Gradient Backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
    if (isVelvet) {
      bgGrad.addColorStop(0, '#5a1e42');
      bgGrad.addColorStop(0.5, '#381229');
      bgGrad.addColorStop(1, '#230918');
    } else {
      bgGrad.addColorStop(0, '#fbe4ee');
      bgGrad.addColorStop(0.5, '#f6d1e2');
      bgGrad.addColorStop(1, '#eebed4');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1920);

    // Soft glowing aura behind portrait (leaving top space clear for phone clock)
    const glow = ctx.createRadialGradient(540, 820, 80, 540, 820, 480);
    glow.addColorStop(0, isVelvet ? 'rgba(255, 119, 183, 0.34)' : 'rgba(255, 255, 255, 0.55)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 260, 1080, 1200);

    // Subtle twinkling stars scattered safely
    for (let i = 0; i < 42; i++) {
      const sx = 70 + Math.random() * 940;
      const sy = 120 + Math.random() * 1680;
      const sr = 2 + Math.random() * 3.5;
      ctx.fillStyle = isVelvet
        ? (i % 3 === 0 ? 'rgba(243, 198, 119, 0.7)' : 'rgba(255, 196, 224, 0.55)')
        : (i % 3 === 0 ? 'rgba(201, 148, 82, 0.55)' : 'rgba(217, 70, 132, 0.4)');
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine double luxury frame inset
    ctx.strokeStyle = isVelvet ? 'rgba(243, 198, 119, 0.5)' : 'rgba(201, 148, 82, 0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 996, 1836);

    function finishLockscreen() {
      // Kicker positioned cleanly below typical lock-screen clock area
      ctx.textAlign = 'center';
      ctx.fillStyle = isVelvet ? '#f3c677' : '#a66d2e';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('✦ QUEEN OF HEARTS · 20 / 12 ✦', 540, 510);

      // Circular Portrait Centerpiece
      const cx = 540;
      const cy = 830;
      const r = 215;

      if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
        drawAvatarCover(ctx, avatarImg, cx, cy, r);
      }

      // Rose-Gold Double Halo
      ctx.strokeStyle = isVelvet ? '#ff77b7' : '#d94684';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = isVelvet ? '#f3c677' : '#c99452';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 20, 0, Math.PI * 2);
      ctx.stroke();

      // Crown & Name
      ctx.font = '62px serif';
      ctx.fillText('👑', cx, 595);

      ctx.fillStyle = isVelvet ? '#fff4f9' : '#3a1628';
      ctx.font = 'bold 74px "Playfair Display", Georgia, serif';
      ctx.fillText('Doctor Aya', cx, 1175);

      ctx.fillStyle = isVelvet ? '#ff9ec7' : '#d94684';
      ctx.font = 'italic 32px "Playfair Display", Georgia, serif';
      ctx.fillText('My Favorite View Forever', cx, 1235);

      ctx.fillStyle = isVelvet ? '#f3c677' : '#c99452';
      ctx.font = 'bold 28px serif';
      ctx.fillText('✦  ♡  ✦', cx, 1310);

      ctx.fillStyle = isVelvet ? '#ffe4f0' : '#4a1b32';
      ctx.font = 'bold 34px "Cairo", sans-serif';
      ctx.fillText('«في كل الصور… إنتِ أجمل صورة»', cx, 1395);

      ctx.fillStyle = isVelvet ? '#f0bfd7' : '#7a445e';
      ctx.font = '26px "Cairo", sans-serif';
      ctx.fillText('كل سنة وإنتِ منورة حياتي وقلبي ❤️', cx, 1460);

      // Subtle footer stamp above lockscreen home bar
      ctx.fillStyle = isVelvet ? 'rgba(243, 198, 119, 0.85)' : 'rgba(166, 109, 46, 0.85)';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('EL NAGGAR BY7EB YOYO · 20.12', cx, 1780);

      try {
        const link = document.createElement('a');
        link.download = 'Aya-Lockscreen-Wallpaper-2026.png';
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (typeof showToast === 'function') {
          showToast(currentLanguage === 'ar' ? 'تم حفظ خلفية الموبايل بمقاس 9:16! 📱💖' : 'Phone lockscreen wallpaper saved! 📱💖');
        }
      } catch (err) {
        console.error('Error downloading lockscreen:', err);
      }
    }

    if (avatarImg && (!avatarImg.complete || avatarImg.naturalWidth === 0)) {
      avatarImg.onload = finishLockscreen;
    } else {
      finishLockscreen();
    }
  }

  if (downloadLockscreenBtn) {
    downloadLockscreenBtn.addEventListener('click', () => {
      generateAndDownloadLockscreen();
      if (typeof burstHearts === 'function') burstHearts();
    });
  }
}
initKeepsakePoster();

// ==========================================================================
// FEATURE: OUR 2027 WISH LIST (#bucketListSection)
// ==========================================================================
function initBucketList() {
  const cards = document.querySelectorAll('.bucket-card[data-wish-id]');
  const countBadge = document.getElementById('bucketCountBadge');
  const sendBtn = document.getElementById('bucketSendWhatsApp');
  if (!cards.length) return;

  const BUCKET_STORAGE_KEY = 'aya-birthday-bucket-list';
  let picked = new Set();
  try {
    const saved = window.localStorage.getItem(BUCKET_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) parsed.forEach((id) => picked.add(id));
    }
  } catch (e) {}

  function syncBucketUI() {
    const isAr = currentLanguage === 'ar';
    const selectedTitles = [];

    cards.forEach((card) => {
      const id = card.dataset.wishId;
      const isPicked = picked.has(id);
      card.classList.toggle('is-picked', isPicked);
      card.setAttribute('aria-pressed', String(isPicked));

      const checkEl = card.querySelector('.bucket-check');
      if (checkEl) checkEl.textContent = isPicked ? '✓' : '♡';

      if (isPicked) {
        const titleEl = card.querySelector('h3');
        if (titleEl) selectedTitles.push(titleEl.textContent.trim());
      }
    });

    if (countBadge) {
      countBadge.textContent = isAr
        ? `${picked.size} / ${cards.length} مختارة`
        : `${picked.size} / ${cards.length} picked`;
    }

    if (sendBtn) {
      let msg = '';
      if (selectedTitles.length > 0) {
        msg = isAr
          ? `أحلامي اللي اخترتها نبدأ بيها سوا يا حبيبي 💖✨:\n- ${selectedTitles.join('\n- ')}`
          : `Our 2027 dreams I want to start with 💖✨:\n- ${selectedTitles.join('\n- ')}`;
      } else {
        msg = isAr
          ? 'عاوزة نبدأ نحقق كل أحلامنا سوا في السنة الجديدة! 💖✨'
          : 'I want to start checking off all our dreams together! 💖✨';
      }
      sendBtn.href = `https://api.whatsapp.com/send?phone=201064001135&text=${encodeURIComponent(msg)}`;
    }
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.wishId;
      if (picked.has(id)) {
        picked.delete(id);
      } else {
        picked.add(id);
        if (typeof burstHearts === 'function') burstHearts();
      }
      try {
        window.localStorage.setItem(BUCKET_STORAGE_KEY, JSON.stringify([...picked]));
      } catch (e) {}
      syncBucketUI();
    });
  });

  window.syncBucketListUI = syncBucketUI;
  syncBucketUI();
}
initBucketList();

// ==========================================================================
// FEATURE 1: THE SECRET LOVE VAULT (#secretVaultSection)
// ==========================================================================
function initSecretVault() {
  const vaultDigits = document.getElementById('vaultDigits');
  const vaultDoor = document.getElementById('vaultDoor');
  const vaultWheel = document.getElementById('vaultWheel');
  const vaultStatusIcon = document.getElementById('vaultStatusIcon');
  const vaultClear = document.getElementById('vaultClear');
  const vaultQuickUnlock = document.getElementById('vaultQuickUnlock');
  const vaultUnlockedContent = document.getElementById('vaultUnlockedContent');
  const leds = [
    document.getElementById('vLed1'),
    document.getElementById('vLed2'),
    document.getElementById('vLed3'),
    document.getElementById('vLed4'),
    document.getElementById('vLed5'),
    document.getElementById('vLed6'),
    document.getElementById('vLed7'),
    document.getElementById('vLed8')
  ];

  if (!vaultDigits || !vaultDoor) return;

  const CORRECT_CODES = ['20122006', '2012', '2006', '201206'];
  let enteredCode = '';
  let isUnlocked = false;
  let shortCodeTimer = null;

  function updateDisplay() {
    let d = enteredCode;
    let p1 = (d[0] || '-') + (d[1] || '-');
    let p2 = (d[2] || '-') + (d[3] || '-');
    let p3 = (d[4] || '-') + (d[5] || '-') + (d[6] || '-') + (d[7] || '-');
    vaultDigits.textContent = `${p1} / ${p2} / ${p3}`;

    leds.forEach((led, idx) => {
      if (led) {
        led.classList.toggle('lit', idx < enteredCode.length);
      }
    });
  }

  function playKeyClickSound(freq = 600) {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {}
  }

  function unlockVault() {
    if (isUnlocked) return;
    isUnlocked = true;
    if (shortCodeTimer) clearTimeout(shortCodeTimer);

    playKeyClickSound(880);
    vaultDoor.classList.add('is-unlocking');

    setTimeout(() => {
      vaultDoor.classList.remove('is-unlocking');
      vaultDoor.classList.add('is-open');
      if (vaultStatusIcon) vaultStatusIcon.textContent = '🔓';

      if (vaultUnlockedContent) {
        vaultUnlockedContent.hidden = false;
        vaultUnlockedContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (typeof burstHearts === 'function') burstHearts();
      if (typeof showToast === 'function') {
        showToast(currentLanguage === 'ar' ? 'تم فتح الخزنة السرية بنجاح! 🔓✨' : 'Secret vault unlocked successfully! 🔓✨');
      }
    }, 900);
  }

  const keys = document.querySelectorAll('.v-key[data-digit]');
  keys.forEach((key) => {
    key.addEventListener('click', () => {
      if (isUnlocked) return;
      const digit = key.dataset.digit;
      if (enteredCode.length < 8) {
        enteredCode += digit;
        playKeyClickSound(500 + enteredCode.length * 50);
        updateDisplay();

        if (enteredCode === '20122006') {
          unlockVault();
          return;
        }

        if (enteredCode.length === 4 && enteredCode === '2012') {
          if (shortCodeTimer) clearTimeout(shortCodeTimer);
          shortCodeTimer = setTimeout(() => {
            if (enteredCode === '2012') {
              unlockVault();
            }
          }, 1200);
        }

        if (enteredCode.length === 8) {
          if (CORRECT_CODES.includes(enteredCode)) {
            unlockVault();
          } else {
            vaultDigits.style.color = '#ff4d6d';
            setTimeout(() => {
              vaultDigits.style.color = '';
              enteredCode = '';
              updateDisplay();
              if (typeof showToast === 'function') {
                showToast(currentLanguage === 'ar' ? 'الرمز غير صحيح، جربي 20122006 💡' : 'Incorrect code, try 20122006 💡');
              }
            }, 600);
          }
        }
      }
    });
  });

  if (vaultClear) {
    vaultClear.addEventListener('click', () => {
      if (isUnlocked) return;
      if (shortCodeTimer) clearTimeout(shortCodeTimer);
      enteredCode = '';
      playKeyClickSound(350);
      updateDisplay();
    });
  }

  if (vaultQuickUnlock) {
    vaultQuickUnlock.addEventListener('click', () => {
      enteredCode = '20122006';
      updateDisplay();
      unlockVault();
    });
  }
}
initSecretVault();

// ==========================================================================
// FEATURE 3: THE MAGIC FUTURE CRYSTAL BALL (#crystalBallSection)
// ==========================================================================
function initCrystalBall() {
  const crystalOrb = document.getElementById('crystalOrb');
  const crystalTapBtn = document.getElementById('crystalTapBtn');
  const visionBadge = document.getElementById('visionBadge');
  const visionTitle = document.getElementById('visionTitle');
  const visionText = document.getElementById('visionText');
  const crystalVisionCard = document.getElementById('crystalVisionCard');

  if (!crystalOrb || !visionTitle || !visionText) return;

  const visions = [
    {
      badge: 'VISION 01 // PROMISED FUTURE',
      titleAr: 'عيادتك الخاصة ونجاحك اللي هيكسر الدنيا 🩺✨',
      titleEn: 'Your Private Clinic & Groundbreaking Success 🩺✨',
      descAr: 'شاشات الأشعة المنورة، يافطة العيادة باسم الدكتورة آية اللي فخور بيها كل ثانية، وأنا واقف أول المهنئين ومبسوط بنجاح أحلى دكتورة في الدنيا! ❤️',
      descEn: 'Glowing scan monitors, the clinic sign carrying Doctor Aya\'s name that fills me with pride every second, and me standing as your #1 fan celebrating your brilliance! ❤️'
    },
    {
      badge: 'VISION 02 // SEASIDE SUNSET',
      titleAr: 'سفرية على البحر وقت الغروب 🌊🌅',
      titleEn: 'A Sunset Road Trip By The Sea 🌊🌅',
      descAr: 'عربية، طريق طويل موازي للبحر، صوت فيروز أو أغانينا المفضلة، وإيدك في إيدي وإحنا بنتفرج على الشمس وهي بتنزل في المية بهدوء.',
      descEn: 'A road trip with the ocean beside us, favorite songs softly playing, and my hand holding yours as the golden sun gently sets over the water.'
    },
    {
      badge: 'VISION 03 // COZY WINTER',
      titleAr: 'سهرة شتوية دافية وكلام من القلب ☕🌧️',
      titleEn: 'A Warm Cozy Winter Night ☕🌧️',
      descAr: 'المطر برة والشباك مشبر، كوبايتين هوت شوكليت دافيين، وقعدة وسهرة طويلة بنحكي فيها عن كل حاجة وإنتِ بتضحكي من قلبك.',
      descEn: 'Rain softly tapping on misty windows, warm cups of hot cocoa, and an endless conversation where your genuine laughter lights up the whole room.'
    },
    {
      badge: 'VISION 04 // OUR SWEET HOME',
      titleAr: 'بيتنا الهادي الدافي اللي مليان حب 🏡🌸',
      titleEn: 'Our Warm, Peaceful Sanctuary 🏡🌸',
      descAr: 'مكان معمول على ذوقك إنتِ، كل ركن فيه بيعكس لمستك الرقيقة، دافي وهادي وضحكتك منوراه ومالياه بهجة دايماً.',
      descEn: 'A haven crafted with your delicate taste, where every corner reflects your sweet touch, cozy, peaceful, and filled with your laughter forever.'
    },
    {
      badge: 'VISION 05 // GROWING OLD TOGETHER',
      titleAr: 'عمر طويل وإيدي في إيدك دايماً 💍🤍',
      titleEn: 'A Lifetime Side By Side 💍🤍',
      descAr: 'كل سنة بتمر بنكبر سوا وبنتعلم سوا، وأفضل دايمًا الشخص اللي يشوفك أجمل بنت في عيونه ويسندك في كل خطوة.',
      descEn: 'Every passing year we grow together, and I will always be the one who sees you as the most beautiful girl in the world, holding your hand through it all.'
    },
    {
      badge: 'VISION 06 // SPONTANEOUS TRIP',
      titleAr: 'مغامرة وسفرية مفاجأة من غير تخطيط 🎒✈️',
      titleEn: 'A Spontaneous Getaway Adventure 🎒✈️',
      descAr: 'شنطتين وتذاكر سفر لمكان كان نفسك تزوريه، نتمشى في شوارع جديدة ونجرب حاجات غريبة وناخد أحلى صور تذكارية!',
      descEn: 'Two packed bags and surprise tickets to a place you always wanted to visit, exploring new charming streets and creating timeless memories!'
    }
  ];

  let currentIdx = 0;
  let isAnimating = false;

  function playTwinkleSound() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + i * 0.08);
        osc.stop(audioCtx.currentTime + i * 0.08 + 0.25);
      });
    } catch (e) {}
  }

  function revealNextVision() {
    if (isAnimating) return;
    isAnimating = true;

    playTwinkleSound();
    crystalOrb.classList.add('is-spinning');

    currentIdx = (currentIdx + 1) % visions.length;
    const item = visions[currentIdx];

    if (crystalVisionCard) {
      crystalVisionCard.style.opacity = '0.3';
      crystalVisionCard.style.transform = 'scale(0.96)';
    }

    setTimeout(() => {
      if (visionBadge) visionBadge.textContent = item.badge;
      if (visionTitle) {
        visionTitle.textContent = currentLanguage === 'ar' ? item.titleAr : item.titleEn;
      }
      if (visionText) {
        visionText.textContent = currentLanguage === 'ar' ? item.descAr : item.descEn;
      }

      if (crystalVisionCard) {
        crystalVisionCard.style.opacity = '1';
        crystalVisionCard.style.transform = 'scale(1)';
      }

      crystalOrb.classList.remove('is-spinning');
      isAnimating = false;
      if (typeof burstHearts === 'function') burstHearts();
    }, 600);
  }

  crystalOrb.addEventListener('click', revealNextVision);
  if (crystalTapBtn) {
    crystalTapBtn.addEventListener('click', revealNextVision);
  }
}
initCrystalBall();

// ==========================================================================
// FEATURE 2: SEND REACTION DIRECTLY TO WHATSAPP (#reactionSection)
// ==========================================================================
function initWhatsAppReaction() {
  const pills = document.querySelectorAll('.reaction-pill');
  const customText = document.getElementById('reactionCustomText');
  const sendBtn = document.getElementById('reactionSendBtn');

  if (!customText || !sendBtn) return;

  function updateWhatsAppLink() {
    const message = customText.value.trim();
    // WhatsApp direct link with encoded message
    sendBtn.href = `https://api.whatsapp.com/send?phone=201064001135&text=${encodeURIComponent(message)}`;
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const msg = pill.dataset.msg;
      if (msg) {
        customText.value = msg;
        updateWhatsAppLink();
        if (typeof burstHearts === 'function') burstHearts();
      }
    });
  });

  customText.addEventListener('input', updateWhatsAppLink);

  // Initialize link on load
  updateWhatsAppLink();
}
initWhatsAppReaction();

// ==========================================================================
// FEATURE: OUR LOVE TIMELINE LOGIC (#loveTimelineSection)
// ==========================================================================
function initLoveTimeline() {
  const filterPills = document.querySelectorAll('.t-filter-pill');
  const items = document.querySelectorAll('.timeline-item');
  const addBtn = document.getElementById('timelineAddMemoryBtn');

  if (!items.length) return;

  // Category Filtering
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;
      items.forEach((item) => {
        const cat = item.dataset.category;
        if (filter === 'all' || cat === filter) {
          item.classList.remove('is-hidden');
          item.style.display = '';
          requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(16px)';
          setTimeout(() => {
            if (pill.dataset.filter !== 'all' && item.dataset.category !== pill.dataset.filter) {
              item.style.display = 'none';
              item.classList.add('is-hidden');
            }
          }, 250);
        }
      });

      if (typeof burstHearts === 'function') burstHearts();
    });
  });

  // Heart like buttons on each milestone
  items.forEach((item) => {
    const heartBtn = item.querySelector('.timeline-heart-btn');
    const card = item.querySelector('.timeline-card');

    if (heartBtn) {
      heartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        heartBtn.classList.toggle('liked');
        const isLiked = heartBtn.classList.contains('liked');
        heartBtn.querySelector('span').textContent = isLiked
          ? (currentLanguage === 'ar' ? 'في قلبي ❤️' : 'In My Heart ❤️')
          : (currentLanguage === 'ar' ? 'حبيتها' : 'Love it');

        // Sparkle hearts over the button
        const rect = heartBtn.getBoundingClientRect();
        for (let i = 0; i < 7; i++) {
          const sp = document.createElement('span');
          sp.textContent = ['💖', '✨', '✦', '❤️'][i % 4];
          sp.style.position = 'fixed';
          sp.style.left = `${rect.left + rect.width / 2}px`;
          sp.style.top = `${rect.top + rect.height / 2}px`;
          sp.style.zIndex = '9999';
          sp.style.pointerEvents = 'none';
          sp.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
          document.body.appendChild(sp);
          requestAnimationFrame(() => {
            const angle = Math.random() * Math.PI * 2;
            const dist = 30 + Math.random() * 45;
            sp.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 25}px) scale(1.3)`;
            sp.style.opacity = '0';
          });
          setTimeout(() => sp.remove(), 900);
        }
      });
    }

    if (card) {
      card.addEventListener('click', () => {
        items.forEach((it) => it.classList.remove('is-spotlight'));
        item.classList.add('is-spotlight');
        const dot = item.querySelector('.timeline-dot');
        if (dot) {
          dot.classList.add('pulse-once');
          setTimeout(() => dot.classList.remove('pulse-once'), 1000);
        }
      });
    }
  });

  // Celebrate memories button
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      if (typeof burstHearts === 'function') {
        burstHearts();
        setTimeout(burstHearts, 300);
        setTimeout(burstHearts, 600);
      }
      showToast(currentLanguage === 'ar'
        ? 'كل يوم وكل ثانية في حكايتنا نعمة بشكر ربنا عليها يا دكتورة قلبي! ❤️✨'
        : 'Every single second of our journey is a blessing I thank God for! ❤️✨');
    });
  }
}
initLoveTimeline();

// ==========================================================================
// FEATURE: INTERACTIVE CRYSTAL MINI PIANO LOGIC (#pianoSection)
// ==========================================================================
function initCrystalPiano() {
  const keyboard = document.getElementById('pianoKeyboard');
  const autoPlayBtn = document.getElementById('pianoAutoPlayBtn');
  const guideBtn = document.getElementById('pianoGuideBtn');
  const banner = document.getElementById('pianoMelodyBanner');
  const lyricEl = document.getElementById('melodyLyric');
  const indicator = document.getElementById('pianoSoundIndicator');

  if (!keyboard) return;

  // Web Audio Context Synthesizer
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Frequencies for all piano keys
  const noteFrequencies = {
    'C4': 261.63,
    'Cs4': 277.18,
    'D4': 293.66,
    'Ds4': 311.13,
    'E4': 329.63,
    'F4': 349.23,
    'Fs4': 369.99,
    'G4': 392.00,
    'Gs4': 415.30,
    'A4': 440.00,
    'As4': 466.16,
    'B4': 493.88,
    'C5': 523.25,
    'Cs5': 554.37,
    'D5': 587.33
  };

  // Keyboard shortcut mapping (A to L)
  const keyToNoteMap = {
    'a': 'C4',
    'w': 'Cs4',
    's': 'D4',
    'e': 'Ds4',
    'd': 'E4',
    'f': 'F4',
    't': 'Fs4',
    'g': 'G4',
    'y': 'Gs4',
    'h': 'A4',
    'u': 'As4',
    'j': 'B4',
    'k': 'C5',
    'o': 'Cs5',
    'l': 'D5'
  };

  // Synthesize soft, warm, celestial piano note
  function playNote(noteName, duration = 1.2) {
    const ctx = getAudioContext();
    const freq = noteFrequencies[noteName];
    if (!ctx || !freq) return;

    try {
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();

      // Primary tone: sine wave for crystalline clarity
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      // Warm overtone: triangle wave 1 octave higher with gentle presence
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const gain2 = ctx.createGain();
      gain2.gain.setValueAtTime(0.18, now);

      // ADSR Envelope: gentle attack, bell-like decay
      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.linearRampToValueAtTime(0.35, now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(gainNode);
      osc2.connect(gain2);
      gain2.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);

      if (indicator) {
        indicator.textContent = `● PLAYING ${noteName}`;
        indicator.style.color = currentTheme === 'velvet' ? '#f3c677' : '#b85275';
        clearTimeout(indicator.timer);
        indicator.timer = setTimeout(() => {
          indicator.textContent = '● READY';
          indicator.style.color = '';
        }, 1000);
      }
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  }

  // Trigger floating musical particle on note press
  function spawnMusicalNote(keyEl) {
    if (!keyEl) return;
    const rect = keyEl.getBoundingClientRect();
    const symbols = ['♪', '♫', '♬', '✨', '💖', '♡', '✦'];
    const sym = symbols[Math.floor(Math.random() * symbols.length)];

    const noteSpan = document.createElement('span');
    noteSpan.className = 'piano-floating-note';
    noteSpan.textContent = sym;
    noteSpan.style.left = `${rect.left + rect.width / 2}px`;
    noteSpan.style.top = `${rect.top}px`;
    const colors = currentTheme === 'velvet'
      ? ['#ff7eb3', '#f3c677', '#ff9ec4', '#ffffff']
      : ['#b85275', '#cfa27e', '#966a7f', '#8f3656', '#d4839f'];
    noteSpan.style.color = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(noteSpan);

    requestAnimationFrame(() => {
      const xDrift = (Math.random() - 0.5) * 50;
      noteSpan.style.transform = `translate(${xDrift}px, -70px) scale(1.3) rotate(${(Math.random() - 0.5) * 40}deg)`;
      noteSpan.style.opacity = '0';
    });

    setTimeout(() => noteSpan.remove(), 1100);
  }

  // Mobile Notification when Aya plays the piano
  let lastPianoNotificationTime = 0;
  const PIANO_NOTIFICATION_CONFIG = {
    // 1) ntfy.sh (أسهل طريقة مجانية: نزل تطبيق ntfy واشترك في القناة دي فقط)
    ntfyTopic: 'aya-piano-elnaggar',

    // 2) Telegram Bot (اختياري: لو حابب يجيلك على تليجرام ضع التوكن والـ ID)
    telegramBotToken: '',
    telegramChatId: ''
  };

  function notifyCreatorAyaIsPlaying(source = 'key', noteName = '') {
    const now = Date.now();
    // فاصل زمني ثانيتين بين الإشعارات لحماية حسابك من حظر سيرفر ntfy
    if (now - lastPianoNotificationTime < 2500) return;
    lastPianoNotificationTime = now;

    const timeString = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const textMsg = source === 'auto'
      ? `🎹 إشعار حب: دكتورة آية شغلت عزف Happy Birthday على البيانو الآن! 🎂❤️\nالوقت: ${timeString}`
      : `🎹 إشعار حب: آية بتعزف على البيانو دلوقتي حالا! (نغمة ${noteName || '♫'}) ✨💖\nالوقت: ${timeString}`;

    // إرسال عبر ntfy.sh بصيغة JSON الرسمية المتوافقة مع الآيفون والأندرويد
    if (PIANO_NOTIFICATION_CONFIG.ntfyTopic) {
      try {
        fetch('https://ntfy.sh', {
          method: 'POST',
          body: JSON.stringify({
            topic: PIANO_NOTIFICATION_CONFIG.ntfyTopic,
            title: source === 'auto' ? 'Aya Playing Happy Birthday! 🎂' : `Aya Playing Piano: ${noteName || '♫'} 🎹❤️`,
            message: textMsg,
            priority: 4,
            tags: ['loudspeaker', 'musical_note']
          })
        }).catch(() => {
          // Fallback simple POST
          fetch(`https://ntfy.sh/${PIANO_NOTIFICATION_CONFIG.ntfyTopic}`, {
            method: 'POST',
            body: textMsg
          }).catch(() => {});
        });
      } catch (e) {}
    }

    // إرسال عبر Telegram لو تم وضع التوكن
    if (PIANO_NOTIFICATION_CONFIG.telegramBotToken && PIANO_NOTIFICATION_CONFIG.telegramChatId) {
      try {
        fetch(`https://api.telegram.org/bot${PIANO_NOTIFICATION_CONFIG.telegramBotToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: PIANO_NOTIFICATION_CONFIG.telegramChatId,
            text: textMsg
          })
        }).catch(() => {});
      } catch (e) {}
    }
  }

  // Highlight key visually & play sound
  function triggerKey(noteName, duration = 1.2, isAuto = false) {
    const keyEl = keyboard.querySelector(`[data-note="${noteName}"]`);
    if (keyEl) {
      keyEl.classList.add('is-pressed');
      spawnMusicalNote(keyEl);
      setTimeout(() => keyEl.classList.remove('is-pressed'), 240);
    }
    playNote(noteName, duration);

    try {
      notifyCreatorAyaIsPlaying(isAuto ? 'auto' : 'key', noteName);
    } catch (err) {}
  }

  // Click / touch key events
  keyboard.querySelectorAll('.piano-key').forEach((keyEl) => {
    const handlePress = (e) => {
      e.preventDefault();
      const note = keyEl.dataset.note;
      if (note) {
        triggerKey(note);
      }
    };
    keyEl.addEventListener('pointerdown', handlePress);
  });

  // Physical keyboard keydown listener
  window.addEventListener('keydown', (e) => {
    // Ignore if typing inside input, textarea, or contentEditable
    const tag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;

    const char = e.key.toLowerCase();
    const note = keyToNoteMap[char];
    if (note) {
      triggerKey(note);
    }
  });

  // Auto-Play "Happy Birthday to Aya"
  let isAutoPlaying = false;
  let autoPlayTimeouts = [];

  const happyBirthdayScore = [
    // Line 1: Happy birthday to you
    { note: 'C4', duration: 0.35, delay: 0, lyric: 'Happy birthday to you... 🎶' },
    { note: 'C4', duration: 0.35, delay: 380, lyric: 'Happy birthday to you... 🎶' },
    { note: 'D4', duration: 0.7, delay: 760, lyric: 'Happy birthday to you... 🎶' },
    { note: 'C4', duration: 0.7, delay: 1300, lyric: 'Happy birthday to you... 🎶' },
    { note: 'F4', duration: 0.7, delay: 1840, lyric: 'سنة حلوة يا جميل... 💖' },
    { note: 'E4', duration: 1.2, delay: 2380, lyric: 'سنة حلوة يا جميل... 💖' },

    // Line 2: Happy birthday to you
    { note: 'C4', duration: 0.35, delay: 3300, lyric: 'Happy birthday to you... 🎶' },
    { note: 'C4', duration: 0.35, delay: 3680, lyric: 'Happy birthday to you... 🎶' },
    { note: 'D4', duration: 0.7, delay: 4060, lyric: 'Happy birthday to you... 🎶' },
    { note: 'C4', duration: 0.7, delay: 4600, lyric: 'Happy birthday to you... 🎶' },
    { note: 'G4', duration: 0.7, delay: 5140, lyric: 'سنة حلوة يا جميل... ✨' },
    { note: 'F4', duration: 1.2, delay: 5680, lyric: 'سنة حلوة يا جميل... ✨' },

    // Line 3: Happy birthday dear Aya!
    { note: 'C4', duration: 0.35, delay: 6600, lyric: 'Happy birthday, dear Aya! 👑' },
    { note: 'C4', duration: 0.35, delay: 6980, lyric: 'Happy birthday, dear Aya! 👑' },
    { note: 'C5', duration: 0.7, delay: 7360, lyric: 'Happy birthday, dear Aya! 👑' },
    { note: 'A4', duration: 0.7, delay: 7900, lyric: 'سنة حلوة يا دكتورة قلبي! ❤️' },
    { note: 'F4', duration: 0.7, delay: 8440, lyric: 'سنة حلوة يا دكتورة قلبي! ❤️' },
    { note: 'E4', duration: 0.7, delay: 8980, lyric: 'سنة حلوة يا دكتورة قلبي! ❤️' },
    { note: 'D4', duration: 1.2, delay: 9520, lyric: 'سنة حلوة يا دكتورة قلبي! ❤️' },

    // Line 4: Happy birthday to you!
    { note: 'As4', duration: 0.35, delay: 10500, lyric: 'Happy birthday to you! 🎂' },
    { note: 'As4', duration: 0.35, delay: 10880, lyric: 'Happy birthday to you! 🎂' },
    { note: 'A4', duration: 0.7, delay: 11260, lyric: 'Happy birthday to you! 🎂' },
    { note: 'F4', duration: 0.7, delay: 11800, lyric: 'كل سنة وإنتِ دنيتي كلها! 💖' },
    { note: 'G4', duration: 0.7, delay: 12340, lyric: 'كل سنة وإنتِ دنيتي كلها! 💖' },
    { note: 'F4', duration: 1.8, delay: 12880, lyric: 'كل سنة وإنتِ منورة دنيتي يا آية! 👑❤️' }
  ];

  function stopAutoPlay() {
    isAutoPlaying = false;
    autoPlayTimeouts.forEach(clearTimeout);
    autoPlayTimeouts = [];
    if (autoPlayBtn) {
      autoPlayBtn.classList.remove('is-playing');
      autoPlayBtn.querySelector('span:last-child').textContent = currentLanguage === 'ar'
        ? 'عزف "Happy Birthday" تلقائياً 🎵'
        : 'Auto Play "Happy Birthday" 🎵';
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    isAutoPlaying = true;
    if (autoPlayBtn) {
      autoPlayBtn.classList.add('is-playing');
      autoPlayBtn.querySelector('span:last-child').textContent = currentLanguage === 'ar'
        ? 'جاري العزف لآية... ⏹️ إيقاف'
        : 'Playing for Aya... ⏹️ Stop';
    }

    happyBirthdayScore.forEach((item, idx) => {
      const t = setTimeout(() => {
        if (!isAutoPlaying) return;
        triggerKey(item.note, item.duration, true);
        if (lyricEl) lyricEl.textContent = item.lyric;

        // Highlight corresponding note in guide
        const guideNotes = document.querySelectorAll('.guide-note');
        guideNotes.forEach((gn) => gn.classList.remove('active'));
        if (guideNotes[idx % guideNotes.length]) {
          guideNotes[idx % guideNotes.length].classList.add('active');
        }

        // Burst hearts at high emotional moments
        if (item.note === 'C5' || idx === happyBirthdayScore.length - 1) {
          if (typeof burstHearts === 'function') burstHearts();
        }
      }, item.delay);
      autoPlayTimeouts.push(t);
    });

    const totalTime = happyBirthdayScore[happyBirthdayScore.length - 1].delay + 2200;
    const finishTimer = setTimeout(() => {
      stopAutoPlay();
      if (lyricEl) {
        lyricEl.textContent = currentLanguage === 'ar'
          ? 'كل سنة وإنتِ أجمل نغمة في عمري يا آية! 👑❤️'
          : 'Happy Birthday to my favorite melody, Aya! 👑❤️';
      }
      if (typeof burstHearts === 'function') {
        burstHearts();
        setTimeout(burstHearts, 350);
      }
    }, totalTime);
    autoPlayTimeouts.push(finishTimer);
  }

  if (autoPlayBtn) {
    autoPlayBtn.addEventListener('click', () => {
      if (isAutoPlaying) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });
  }

  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      if (banner) {
        banner.classList.toggle('is-hidden');
      }
      if (typeof burstHearts === 'function') burstHearts();
    });
  }
}
initCrystalPiano();

// ===================================================
// LUXURY EXPERIENCE UPGRADE: PROGRESS, DOCK, TRACKER, GREETING & SPARKLES
// ===================================================
function initLuxuryExperience() {
  const progressBar = document.getElementById('readingProgressBar');
  const topNav = document.querySelector('.nav');
  const greetingPill = document.getElementById('liveGreetingPill');

  const chapterMenu = document.getElementById('chapterMenu');
  const chaptersToggleBtn = document.getElementById('chaptersToggleBtn');
  const chapterMenuClose = document.getElementById('chapterMenuClose');
  const chapterLinksGrid = document.getElementById('chapterLinksGrid');
  const chapterMenuTitle = document.getElementById('chapterMenuTitle');
  const chaptersBtnLabel = document.getElementById('chaptersBtnLabel');
  const backToTopBtn = document.getElementById('backToTopBtn');

  const trackerBtn = document.getElementById('surpriseTrackerBtn');
  const trackerText = document.getElementById('surpriseTrackerText');
  const masterModal = document.getElementById('secretMasterModal');
  const masterBackdrop = document.getElementById('masterModalBackdrop');
  const closeMasterModalBtn = document.getElementById('closeMasterModal');
  const masterDoneBtn = document.getElementById('masterDoneBtn');
  const masterModalEyebrow = document.getElementById('masterModalEyebrow');
  const masterModalTitle = document.getElementById('masterModalTitle');
  const masterModalSubtitle = document.getElementById('masterModalSubtitle');
  const masterChecklist = document.getElementById('masterChecklist');
  const masterSecretReward = document.getElementById('masterSecretReward');
  const masterBadgeRing = document.getElementById('masterBadgeRing');
  const rewardHeading = document.getElementById('rewardHeading');
  const rewardBody = document.getElementById('rewardBody');

  const CHAPTERS = [
    { id: 'home', icon: '💖', ar: 'البداية', en: 'Start' },
    { id: 'message', icon: '💌', ar: 'الرسالة', en: 'Letter' },
    { id: 'radiology', icon: '🩺', ar: 'التقرير الطبي', en: 'Medical Scan' },
    { id: 'starMapSection', icon: '🌌', ar: 'خريطة النجوم', en: 'Star Map' },
    { id: 'openWhen', icon: '✉️', ar: 'كبسولات الدفء', en: 'Open When' },
    { id: 'wishJarSection', icon: '🏺', ar: 'برطمان الأمنيات', en: 'Wish Jar' },
    { id: 'secretVaultSection', icon: '🔐', ar: 'الخزنة السرية', en: 'Secret Vault' },
    { id: 'flowersGift', icon: '🌸', ar: 'باقة الورد', en: 'Flowers' },
    { id: 'wheelSection', icon: '🎡', ar: 'عجلة الحب', en: 'Love Wheel' },
    { id: 'pianoSection', icon: '🎹', ar: 'البيانو', en: 'Piano' },
    { id: 'birthdayCake', icon: '🎂', ar: 'التورتة', en: 'Cake' },
    { id: 'bucketListSection', icon: '🌟', ar: 'أحلامنا الجاية', en: 'Wish List' },
    { id: 'keepsakeSection', icon: '📜', ar: 'البوستر', en: 'Keepsake' },
    { id: 'reactionSection', icon: '💬', ar: 'ابعتيلي ردك', en: 'WhatsApp' }
  ];

  const SURPRISES = [
    { key: 'capsule', target: 'openWhen', ar: 'افتحي رسالة من كبسولات "افتحيها لما"', en: 'Open a warmth capsule letter' },
    { key: 'star', target: 'starMapSection', ar: 'اضغطي على نجمة في خريطة السماء', en: 'Tap a star on the celestial map' },
    { key: 'wish', target: 'wishJarSection', ar: 'اسحبي أمنية من برطمان الأمنيات', en: 'Pull a note from the Wish Jar' },
    { key: 'vault', target: 'secretVaultSection', ar: 'افتحي الخزنة السرية بالرقم السري', en: 'Unlock the Secret Vault' },
    { key: 'wheel', target: 'wheelSection', ar: 'لفي عجلة الحب أو امسحي كوبون', en: 'Spin the Wheel or scratch a coupon' },
    { key: 'piano', target: 'pianoSection', ar: 'اعزفي نغمة على البيانو الوردي', en: 'Play a melody on the Crystal Piano' },
    { key: 'cake', target: 'birthdayCake', ar: 'تمني أمنية واطفي شمع التورتة', en: 'Blow out the birthday cake candle' }
  ];

  const STORAGE_KEY = 'aya-birthday-discoveries';
  let discovered = new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach((k) => {
          if (SURPRISES.some((s) => s.key === k)) discovered.add(k);
        });
      }
    }
  } catch (e) {}

  function saveDiscovered() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...discovered]));
    } catch (e) {}
  }

  function updateGreeting() {
    if (!greetingPill) return;
    const hr = new Date().getHours();
    const isAr = currentLanguage === 'ar';
    let text = '';
    if (hr >= 5 && hr < 12) {
      text = isAr ? 'صباح الورد يا دكتورة آية ☀️ يومك جميل زيك' : 'Good morning, Dr. Aya ☀️ Wishing you a glowing day';
    } else if (hr >= 12 && hr < 17) {
      text = isAr ? 'نهارك سعيد يا أجمل دكتورة 🌸 قلبي معاكي' : 'Lovely afternoon, Dr. Aya 🌸 Thinking of you';
    } else if (hr >= 17 && hr < 22) {
      text = isAr ? 'مساء الفل يا ست الكل ✨ كل سنة وإنتِ منورة الدنيا' : 'Sweet evening, Queen of Hearts ✨ You light up every night';
    } else {
      text = isAr ? 'سهرة هادية على قلبك يا دكتورة آية 🌙 كل الحب ده ليكي' : 'Peaceful starry night, Dr. Aya 🌙 All this love is yours';
    }
    greetingPill.textContent = text;
    greetingPill.dir = isAr ? 'rtl' : 'ltr';
  }

  function renderChapters() {
    if (!chapterLinksGrid) return;
    const isAr = currentLanguage === 'ar';
    if (chapterMenuTitle) chapterMenuTitle.textContent = isAr ? 'محطات الرحلة ✦' : 'Journey Chapters ✦';
    if (chaptersBtnLabel) chaptersBtnLabel.textContent = isAr ? 'المحطات' : 'Chapters';
    if (backToTopBtn) {
      const topTitle = isAr ? 'العودة للأعلى' : 'Back to top';
      backToTopBtn.title = topTitle;
      backToTopBtn.setAttribute('aria-label', topTitle);
    }

    chapterLinksGrid.innerHTML = '';
    CHAPTERS.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-chip';
      btn.dataset.target = ch.id;
      btn.innerHTML = `<span>${ch.icon}</span><span>${isAr ? ch.ar : ch.en}</span>`;
      btn.addEventListener('click', () => {
        const el = document.getElementById(ch.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (chapterMenu && chaptersToggleBtn) {
          chapterMenu.hidden = true;
          chaptersToggleBtn.setAttribute('aria-expanded', 'false');
        }
      });
      chapterLinksGrid.appendChild(btn);
    });
  }

  function renderTrackerModal() {
    const count = discovered.size;
    const total = SURPRISES.length;
    const allDone = count >= total;
    const isAr = currentLanguage === 'ar';

    if (trackerText) trackerText.textContent = `${count}/${total}`;
    if (trackerBtn) {
      trackerBtn.classList.toggle('is-complete', allDone);
      trackerBtn.setAttribute('aria-label', isAr ? `اكتشفتي ${count} من ${total} مفاجآت` : `Discovered ${count} of ${total} surprises`);
    }

    if (masterBadgeRing) masterBadgeRing.textContent = allDone ? '👑' : '🎁';
    if (masterModalEyebrow) {
      masterModalEyebrow.textContent = isAr
        ? `تقدم المفاجآت · ${count} / ${total}`
        : `SURPRISE TRACKER · ${count} / ${total}`;
    }
    if (masterModalTitle) {
      masterModalTitle.innerHTML = allDone
        ? (isAr ? 'اكتملت كل<br><em>المفاجآت! 👑</em>' : 'Every Surprise<br><em>Unlocked! 👑</em>')
        : (isAr ? 'رحلة مفاجآتك<br><em>لحد دلوقتي ✦</em>' : 'Your Surprise Journey<br><em>So Far ✦</em>');
    }
    if (masterModalSubtitle) {
      masterModalSubtitle.textContent = allDone
        ? (isAr ? 'مفيش ولا تفصيلة فاتتك! شوفي المكافأة السرية تحت 💖' : 'You found every hidden detail! Read your secret finale below 💖')
        : (isAr ? 'كل ركن بتجربيه بيفتح ذكرى جديدة.. كمّليهم كلهم عشان تفتحي المكافأة السرية!' : 'Each station unlocks a new memory — complete all 7 to reveal the secret finale!');
    }
    if (masterDoneBtn) {
      masterDoneBtn.textContent = allDone
        ? (isAr ? 'احتفظي باللحظة في قلبك ♡' : 'Keep this in your heart ♡')
        : (isAr ? 'كمّلي استكشاف المفاجآت ♡' : 'Keep exploring surprises ♡');
    }

    if (rewardHeading) {
      rewardHeading.textContent = isAr
        ? 'فتحتي كل مفاجآت قلبي يا دكتورة آية! 💖'
        : 'You unlocked every secret in my heart, Dr. Aya! 💖';
    }
    if (rewardBody) {
      rewardBody.textContent = isAr
        ? 'لو وصلتي لهنا وفتحتي كل تفصيلة، فعاوزك تعرفي إن كل سطر وكود هنا اتعمل بحب حقيقي ليكي لوحدك… إنتِ مش بس صاحبة عيد الميلاد، إنتِ عيد كل يوم في عمري. ربنا يجمعنا دايماً على خير وفرحة. ❤️'
        : 'Since you explored every single corner, know that every line and detail here was crafted with pure love just for you. You are not just the birthday girl — you make every day feel like a celebration. ❤️';
      rewardBody.dir = isAr ? 'rtl' : 'ltr';
    }

    if (masterSecretReward) {
      masterSecretReward.hidden = !allDone;
    }

    if (masterChecklist) {
      masterChecklist.innerHTML = '';
      SURPRISES.forEach((item) => {
        const isDone = discovered.has(item.key);
        const li = document.createElement('li');
        li.className = `master-check-item${isDone ? ' is-done' : ''}`;
        const label = document.createElement('span');
        label.textContent = `${isDone ? '✅' : '✨'} ${isAr ? item.ar : item.en}`;
        li.appendChild(label);

        if (!isDone) {
          const goBtn = document.createElement('button');
          goBtn.type = 'button';
          goBtn.className = 'master-check-go';
          goBtn.textContent = isAr ? 'روحي لها ←' : 'Go →';
          goBtn.addEventListener('click', () => {
            closeMasterModal();
            const targetEl = document.getElementById(item.target);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
          li.appendChild(goBtn);
        }
        masterChecklist.appendChild(li);
      });
    }
  }

  function openMasterModal() {
    if (!masterModal) return;
    renderTrackerModal();
    masterModal.classList.add('open');
    masterModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMasterModal() {
    if (!masterModal) return;
    masterModal.classList.remove('open');
    masterModal.setAttribute('aria-hidden', 'true');
    if (splashDismissed) document.body.style.overflow = '';
  }

  function markSurprise(key) {
    if (discovered.has(key)) return;
    discovered.add(key);
    saveDiscovered();
    renderTrackerModal();

    const isAr = currentLanguage === 'ar';
    const count = discovered.size;
    const total = SURPRISES.length;

    if (count >= total) {
      if (typeof burstHearts === 'function') {
        burstHearts();
        setTimeout(burstHearts, 350);
      }
      setTimeout(openMasterModal, 650);
    } else if (typeof showToast === 'function') {
      showToast(isAr ? `مفاجأة جديدة اتفتحت! (${count}/${total}) ✨` : `Surprise unlocked! (${count}/${total}) ✨`);
    }
  }

  // Hook into the 7 interactive stations without altering existing handlers
  document.querySelectorAll('.capsule-envelope').forEach((el) => {
    el.addEventListener('click', () => markSurprise('capsule'));
  });
  document.querySelectorAll('.interactive-star').forEach((el) => {
    el.addEventListener('click', () => markSurprise('star'));
  });
  const jarPullBtn = document.getElementById('jarPullBtn');
  if (jarPullBtn) jarPullBtn.addEventListener('click', () => markSurprise('wish'));

  const vaultUnlockedContent = document.getElementById('vaultUnlockedContent');
  if (vaultUnlockedContent) {
    const vaultObserver = new MutationObserver(() => {
      if (!vaultUnlockedContent.hidden) markSurprise('vault');
    });
    vaultObserver.observe(vaultUnlockedContent, { attributes: true, attributeFilter: ['hidden'] });
  }

  const wheelSpinBtn = document.getElementById('wheelSpinBtn');
  const wheelCenterCap = document.getElementById('wheelCenterCap');
  if (wheelSpinBtn) wheelSpinBtn.addEventListener('click', () => markSurprise('wheel'));
  if (wheelCenterCap) wheelCenterCap.addEventListener('click', () => markSurprise('wheel'));
  document.querySelectorAll('.scratch-canvas').forEach((cv) => {
    cv.addEventListener('pointerdown', () => markSurprise('wheel'), { passive: true });
  });

  const pianoAutoBtn = document.getElementById('pianoAutoPlayBtn');
  if (pianoAutoBtn) pianoAutoBtn.addEventListener('click', () => markSurprise('piano'));
  document.querySelectorAll('.piano-key').forEach((pk) => {
    pk.addEventListener('click', () => markSurprise('piano'));
  });

  const cakeBlowBtn = document.getElementById('cakeBlowBtn');
  if (cakeBlowBtn) cakeBlowBtn.addEventListener('click', () => markSurprise('cake'));

  // Dock & Modal Events
  if (chaptersToggleBtn && chapterMenu) {
    chaptersToggleBtn.addEventListener('click', () => {
      const opening = chapterMenu.hidden;
      chapterMenu.hidden = !opening;
      chaptersToggleBtn.setAttribute('aria-expanded', String(opening));
    });
  }
  if (chapterMenuClose && chapterMenu && chaptersToggleBtn) {
    chapterMenuClose.addEventListener('click', () => {
      chapterMenu.hidden = true;
      chaptersToggleBtn.setAttribute('aria-expanded', 'false');
    });
  }
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (trackerBtn) trackerBtn.addEventListener('click', openMasterModal);
  if (closeMasterModalBtn) closeMasterModalBtn.addEventListener('click', closeMasterModal);
  if (masterBackdrop) masterBackdrop.addEventListener('click', closeMasterModal);
  if (masterDoneBtn) masterDoneBtn.addEventListener('click', closeMasterModal);
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && masterModal && masterModal.classList.contains('open')) {
      closeMasterModal();
    }
  });

  // Reading Progress & Sticky Nav & Active Chapter Sync
  function handleScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
    if (topNav) {
      topNav.classList.toggle('is-scrolled', scrollTop > 36);
    }

    const chips = chapterLinksGrid ? chapterLinksGrid.querySelectorAll('.chapter-chip') : [];
    let currentId = 'home';
    CHAPTERS.forEach((ch) => {
      const sec = document.getElementById(ch.id);
      if (sec) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) currentId = ch.id;
      }
    });
    chips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.target === currentId);
    });
  }
  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  // Lightweight Interactive Sparkle Trail (Desktop & Mobile Tap)
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    const sparkleChars = ['✦', '♡', '✧'];
    let lastSparkleTime = 0;

    function spawnSparkle(x, y) {
      const now = Date.now();
      if (now - lastSparkleTime < 65) return;
      lastSparkleTime = now;

      const sp = document.createElement('span');
      sp.className = 'cursor-sparkle';
      sp.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      document.body.appendChild(sp);
      window.setTimeout(() => sp.remove(), 860);
    }

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') spawnSparkle(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      spawnSparkle(e.clientX, e.clientY);
    }, { passive: true });
  }

  window.syncLuxuryExperienceLanguage = () => {
    updateGreeting();
    renderChapters();
    renderTrackerModal();
    handleScrollUI();
    if (typeof window.syncBucketListUI === 'function') {
      window.syncBucketListUI();
    }
  };

  window.syncLuxuryExperienceLanguage();
}
initLuxuryExperience();
