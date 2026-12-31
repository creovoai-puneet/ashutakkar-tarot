(() => {
  'use strict';

  const UPI_ID = 'takkar.puneet123-2@okicici';
  const SUPPORT_EMAIL = 'puneettakkar293@gmail.com';

  const MAJOR_ARCANA = [
    { num: '0', sym: '✦', name: 'The Fool', kw: 'New Beginnings • Trust • Leap of Faith', love: 'Open your heart to an unexpected connection or a fresh chapter without carrying past doubts.', career: 'A bold new project or direction is calling; take the first practical step today.', advice: 'Curiosity opens doors that overthinking keeps closed.' },
    { num: 'I', sym: '❖', name: 'The Magician', kw: 'Manifestation • Skill • Focus', love: 'Clear, confident communication brings magnetic warmth into your relationships.', career: 'You already hold every tool needed to turn an idea into tangible income.', advice: 'Channel your energy into one priority rather than scattering it.' },
    { num: 'II', sym: '☾', name: 'The High Priestess', kw: 'Intuition • Stillness • Inner Knowing', love: 'Listen to subtle feelings rather than rushing for immediate labels.', career: 'Observe quietly before signing or announcing a big decision; more details will surface.', advice: 'Your calm first instinct is wiser than outside noise.' },
    { num: 'III', sym: '❀', name: 'The Empress', kw: 'Abundance • Nurture • Harmony', love: 'Warmth, mutual care, and domestic peace blossom when you receive as freely as you give.', career: 'Creative ventures and client relationships flourish with patient nurturing.', advice: 'Prioritize rest and beauty; abundance grows in calm soil.' },
    { num: 'IV', sym: '♛', name: 'The Emperor', kw: 'Structure • Stability • Leadership', love: 'Loyalty and clear boundaries build a deeply secure partnership.', career: 'Create a disciplined schedule and take ownership—authority and respect follow.', advice: 'Steady consistency beats sudden bursts of effort.' },
    { num: 'V', sym: '⚷', name: 'The Hierophant', kw: 'Wisdom • Tradition • Mentorship', love: 'Shared family values, sincerity, and long-term commitment come into focus.', career: 'Learning from a seasoned mentor or structured course accelerates your growth.', advice: 'Honor timeless principles while staying authentic to yourself.' },
    { num: 'VI', sym: '♡', name: 'The Lovers', kw: 'Alignment • Choice • Heartfelt Bond', love: 'Deep mutual attraction and honest conversation invite a meaningful turning point.', career: 'Choose partnerships and work that align with your core values, not just short-term gain.', advice: 'Make choices from clarity and self-respect, never pressure.' },
    { num: 'VII', sym: '✧', name: 'The Chariot', kw: 'Momentum • Victory • Determination', love: 'Moving forward together requires shared direction and leaving old hesitations behind.', career: 'Fast progress arrives when you stay focused and steer through minor distractions.', advice: 'Keep both hands on the reins—you are closer to victory than you think.' },
    { num: 'VIII', sym: '∞', name: 'Strength', kw: 'Gentle Courage • Patience • Grace', love: 'Compassion and calm understanding soften tension far better than force.', career: 'Quiet resilience under pressure earns lasting trust from clients and peers.', advice: 'True power is steady, kind, and unhurried.' },
    { num: 'IX', sym: '✺', name: 'The Hermit', kw: 'Reflection • Clarity • Solitude', love: 'Taking brief quiet space helps you understand what your heart truly desires.', career: 'Step back to review your long-term strategy; quality matters more than speed right now.', advice: 'Answers arrive clearly when you pause the rush.' },
    { num: 'X', sym: '☸', name: 'Wheel of Fortune', kw: 'Turning Point • Timing • Destiny', love: 'A timely shift or serendipitous conversation changes the rhythm of your love life.', career: 'Stay adaptable—an unexpected opportunity is rotating into your favor.', advice: 'Welcome change gracefully; a new cycle is opening.' },
    { num: 'XI', sym: '⚖', name: 'Justice', kw: 'Balance • Truth • Fair Outcomes', love: 'Honesty and equal effort restore harmony in relationships.', career: 'Contracts, negotiations, and fair decisions work in your favor when facts are clear.', advice: 'Act with integrity and the outcome will align naturally.' },
    { num: 'XII', sym: '◈', name: 'The Hanged Man', kw: 'Fresh Perspective • Pause • Surrender', love: 'Viewing the situation from your partner’s eyes unlocks sudden peace.', career: 'A short delay is protecting you or letting a better option mature—don’t force it.', advice: 'Shift how you look at the pause, and clarity appears.' },
    { num: 'XIII', sym: '☽', name: 'Transformation', kw: 'Renewal • Release • Rebirth', love: 'Letting go of an outdated pattern makes room for genuine emotional closeness.', career: 'Closing one chapter cleanly frees energy for a stronger, higher-aligned path.', advice: 'Release what has completed its purpose with gratitude.' },
    { num: 'XIV', sym: '△', name: 'Temperance', kw: 'Healing • Moderation • Flow', love: 'Patience, gentle compromise, and emotional balance bring deep comfort.', career: 'Blend creativity with steady pacing to achieve sustainable success without burnout.', advice: 'The middle path holds the calmest, strongest results.' },
    { num: 'XV', sym: '❖', name: 'The Shadow', kw: 'Awareness • Freedom • Self-Mastery', love: 'Notice any attachment or fear-based habit—naming it restores your freedom.', career: 'Avoid shortcuts or draining commitments; reclaim control over your time and energy.', advice: 'You always hold the key to step out of limiting patterns.' },
    { num: 'XVI', sym: '⚡', name: 'The Tower', kw: 'Breakthrough • Truth • Clearing', love: 'Sudden honesty clears away confusion so something far more authentic can stand.', career: 'A shake-up removes a fragile plan and points you toward a sturdier foundation.', advice: 'What falls away was never strong enough to hold your future.' },
    { num: 'XVII', sym: '★', name: 'The Star', kw: 'Hope • Renewal • Serenity', love: 'Healing energy surrounds your heart—faith and tenderness return naturally.', career: 'Long-term dreams receive quiet blessings; keep showing up with sincerity.', advice: 'You are guided and supported—trust the slow unfolding.' },
    { num: 'XVIII', sym: '☾', name: 'The Moon', kw: 'Dreams • Subconscious • Sensitivity', love: 'Avoid assuming the worst in silence; gentle clarity dispels imagined worries.', career: 'Wait for clear facts before making big financial moves; let the fog settle.', advice: 'Walk step by step—only the next lantern needs to be lit.' },
    { num: 'XIX', sym: '☀', name: 'The Sun', kw: 'Joy • Success • Warm Clarity', love: 'Openness, laughter, and genuine mutual warmth brighten your bonds.', career: 'Visibility, recognition, and positive outcomes shine on your honest work.', advice: 'Step forward with warmth—your light is welcome here.' },
    { num: 'XX', sym: '✶', name: 'Judgement', kw: 'Awakening • Calling • Clarity', love: 'Forgiveness and honest self-reflection bring a meaningful renewal.', career: 'Answer the bigger calling you have felt quietly—your past experience prepared you.', advice: 'Rise into your next chapter without looking back in regret.' },
    { num: 'XXI', sym: '◎', name: 'The World', kw: 'Completion • Fulfillment • Global Reach', love: 'A cycle reaches harmonious wholeness and mutual celebration.', career: 'A milestone completes successfully—opportunities expand across cities or borders.', advice: 'Celebrate how far you have come before beginning the next ascent.' },
  ];

  const I18N = {
    en: {
      brandSub: 'Intuitive Tarot & Vastu',
      navDaily: 'Daily Card',
      navServices: 'Readings & Fees',
      navCourse: 'Learn Tarot',
      navAbout: 'About',
      navFaq: 'FAQ',
      navBook: 'Book Reading',
      heroKicker: 'Ashu Takkar • Ludhiana & Online Worldwide',
      heroTitle: 'Clear, Compassionate Tarot Guidance for Love, Career & Life Path.',
      heroLead: 'When life feels uncertain, grounded intuitive insight brings calm clarity. With 5+ years of experience, Ashu Takkar offers confidential 1-on-1 Tarot readings, Vastu consultancy, and practical Tarot mentorship in English, Hindi, and Punjabi.',
      ctaBook: 'Book a Personal Reading',
      ctaDraw: 'Draw Free Daily Card',
      metaExp: 'Intuitive Tarot Experience',
      metaLang: 'Audio, Video & In-Person',
      metaEthic: 'Zero Fear-Based Remedies',
      heroCaption: 'Confidential 1-on-1 Sessions',
      oracleKicker: 'Free Intuitive Reflection',
      oracleTitle: 'Draw Your Daily Guidance Card',
      oracleLead: 'Take a quiet breath, hold one question in mind, and tap the card below to reveal today’s Major Arcana reflection.',
      tapReveal: 'Tap to Reveal Card',
      oracleReady: 'Ready for your pull',
      oraclePrompt: 'Focus on your question and tap the card.',
      oracleSub: 'Each draw selects from all 22 Major Arcana archetypes to offer a calm perspective for your Love, Career, and Inner Focus today.',
      drawBtn: 'Reveal Today’s Card',
      drawAgain: 'Draw Another Card',
      deepReadingBtn: 'Book Full Personal Reading',
      servKicker: 'Consultations & Transparent Fees',
      servTitle: 'Personal Tarot Readings & Vastu Sessions',
      servLead: 'Choose a focused session or an in-depth multi-card spread. Every consultation includes direct live UPI booking and confidential follow-up notes.',
      aboutKicker: 'About Ashu Takkar',
      aboutTitle: 'Intuitive Wisdom, Rooted in Calm Honesty.',
      bookKicker: 'Reserve Your Slot',
      bookTitle: 'Book a Reading or Tarot Class',
      bookLead: 'Select your consultation, pay securely via Live GPay / UPI, and submit your details to receive your confirmed session slot by email.',
      langBtn: 'हिन्दी',
    },
    hi: {
      brandSub: 'इंट्यूटिव टैरो व वास्तु',
      navDaily: 'डेली कार्ड',
      navServices: 'रीडिंग व फीस',
      navCourse: 'टैरो सीखें',
      navAbout: 'परिचय',
      navFaq: 'सवाल-जवाब',
      navBook: 'रीडिंग बुक करें',
      heroKicker: 'आशु टक्कर • लुधियाना व ऑनलाइन वर्ल्डवाइड',
      heroTitle: 'प्यार, करियर और जीवन के लिए स्पष्ट व भरोसेमंद टैरो मार्गदर्शन।',
      heroLead: 'जब मन में उलझन हो, तो सही इंट्यूटिव मार्गदर्शन शांति और स्पष्टता देता है। 5+ वर्षों के अनुभव के साथ आशु टक्कर इंग्लिश, हिन्दी और पंजाबी में गोपनीय 1-ऑन-1 टैरो रीडिंग, वास्तु परामर्श और प्रैक्टिकल टैरो कोर्स प्रदान करते हैं।',
      ctaBook: 'पर्सनल रीडिंग बुक करें',
      ctaDraw: 'फ्री डेली कार्ड निकालें',
      metaExp: 'इंट्यूटिव टैरो अनुभव',
      metaLang: 'ऑडियो, वीडियो व इन-पर्सन',
      metaEthic: 'बिना डर के सच्चा मार्गदर्शन',
      heroCaption: '100% गोपनीय 1-ऑन-1 सेशन',
      oracleKicker: 'फ्री डेली टैरो मार्गदर्शन',
      oracleTitle: 'अपना आज का मार्गदर्शन कार्ड निकालें',
      oracleLead: 'एक शांत साँस लें, मन में अपना सवाल सोचें और नीचे कार्ड पर टैप करके आज का संदेश जानें।',
      tapReveal: 'कार्ड देखने के लिए टैप करें',
      oracleReady: 'कार्ड चुनने के लिए तैयार',
      oraclePrompt: 'अपना प्रश्न सोचें और कार्ड पर टैप करें।',
      oracleSub: 'यह सभी 22 मेजर आर्काना कार्ड्स में से एक चुनकर आपके प्यार, करियर और जीवन के लिए आज का मार्गदर्शन देता है।',
      drawBtn: 'आज का कार्ड देखें',
      drawAgain: 'नया कार्ड निकालें',
      deepReadingBtn: 'पूरी पर्सनल रीडिंग बुक करें',
      servKicker: 'परामर्श व पारदर्शी फीस',
      servTitle: 'पर्सनल टैरो रीडिंग और वास्तु सेशन',
      servLead: 'अपनी आवश्यकता के अनुसार सेशन चुनें। सीधी लाइव UPI बुकिंग और पूर्ण गोपनीयता के साथ।',
      aboutKicker: 'आशु टक्कर के बारे में',
      aboutTitle: 'सच्चा और शांत इंट्यूटिव मार्गदर्शन।',
      bookKicker: 'अपना स्लॉट बुक करें',
      bookTitle: 'टैरो रीडिंग या कोर्स बुक करें',
      bookLead: 'अपनी सेवा चुनें, लाइव GPay / UPI से पेमेंट करें और ईमेल द्वारा अपना कन्फर्म स्लॉट प्राप्त करें।',
      langBtn: 'EN',
    },
  };

  let currentLang = 'en';
  let lastIndex = -1;
  let hasDrawn = false;

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Language Switcher
  const langToggle = document.getElementById('langToggle');
  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        if (key === 'drawBtn' && hasDrawn) {
          el.textContent = dict.drawAgain;
        } else {
          el.textContent = dict[key];
        }
      }
    });
    if (langToggle) langToggle.textContent = dict.langBtn;
  }
  if (langToggle) {
    langToggle.addEventListener('click', () => applyLang(currentLang === 'en' ? 'hi' : 'en'));
  }

  // Daily Tarot Card Draw
  const cardBtn = document.getElementById('tarotCardBtn');
  const drawAgainBtn = document.getElementById('drawAgainBtn');
  const cardNumeral = document.getElementById('cardNumeral');
  const cardSymbol = document.getElementById('cardSymbol');
  const cardName = document.getElementById('cardName');
  const cardKeywords = document.getElementById('cardKeywords');
  const oracleStatus = document.getElementById('oracleStatus');
  const oracleHeading = document.getElementById('oracleHeading');
  const oracleSummary = document.getElementById('oracleSummary');
  const oraclePillars = document.getElementById('oraclePillars');
  const pillarLove = document.getElementById('pillarLove');
  const pillarCareer = document.getElementById('pillarCareer');
  const pillarAdvice = document.getElementById('pillarAdvice');

  function drawCard() {
    let idx;
    do {
      idx = Math.floor(Math.random() * MAJOR_ARCANA.length);
    } while (idx === lastIndex && MAJOR_ARCANA.length > 1);
    lastIndex = idx;
    const c = MAJOR_ARCANA[idx];

    const reveal = () => {
      cardNumeral.textContent = c.num;
      cardSymbol.textContent = c.sym;
      cardName.textContent = c.name;
      cardKeywords.textContent = c.kw;
      oracleStatus.textContent = `Major Arcana ${c.num} • Upright`;
      oracleHeading.textContent = `${c.name} — ${c.kw}`;
      oracleSummary.textContent = `Today’s pull highlights ${c.kw.toLowerCase()}. Reflect gently on how this energy mirrors your current question.`;
      pillarLove.textContent = c.love;
      pillarCareer.textContent = c.career;
      pillarAdvice.textContent = c.advice;
      oraclePillars.hidden = false;
      cardBtn.classList.add('flipped');
      hasDrawn = true;
      drawAgainBtn.textContent = I18N[currentLang].drawAgain;
    };

    if (cardBtn.classList.contains('flipped')) {
      cardBtn.classList.remove('flipped');
      setTimeout(reveal, 260);
    } else {
      reveal();
    }
  }

  if (cardBtn) cardBtn.addEventListener('click', drawCard);
  if (drawAgainBtn) drawAgainBtn.addEventListener('click', drawCard);

  // Booking & Live UPI Sync
  const serviceSelect = document.getElementById('bkService');
  const payServiceLabel = document.getElementById('payServiceLabel');
  const payAmountLabel = document.getElementById('payAmountLabel');
  const upiPayLink = document.getElementById('upiPayLink');
  const copyUpiBtn = document.getElementById('copyUpiBtn');
  const copySummaryBtn = document.getElementById('copySummaryBtn');
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');

  function syncPaymentBox() {
    if (!serviceSelect) return;
    const [svcName, price] = serviceSelect.value.split('|');
    const amount = Number(price) || 599;
    const formatted = `₹${amount.toLocaleString('en-IN')}`;
    payServiceLabel.textContent = svcName;
    payAmountLabel.textContent = formatted;
    upiPayLink.textContent = `Pay ${formatted} via GPay / UPI`;
    const note = encodeURIComponent(`Ashu Takkar Tarot - ${svcName}`);
    upiPayLink.href = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Ashu Takkar Tarot')}&am=${amount}&cu=INR&tn=${note}`;
  }

  if (serviceSelect) {
    serviceSelect.addEventListener('change', syncPaymentBox);
    syncPaymentBox();
  }

  document.querySelectorAll('.select-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svc = btn.getAttribute('data-service');
      const price = btn.getAttribute('data-price');
      if (serviceSelect && svc && price) {
        const targetVal = `${svc}|${price}`;
        for (const opt of serviceSelect.options) {
          if (opt.value === targetVal || opt.value.endsWith(`|${price}`)) {
            serviceSelect.value = opt.value;
            break;
          }
        }
        syncPaymentBox();
      }
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(UPI_ID);
        copyUpiBtn.textContent = 'Copied ✓';
        setTimeout(() => { copyUpiBtn.textContent = 'Copy UPI'; }, 2200);
      } catch {
        copyUpiBtn.textContent = UPI_ID;
      }
    });
  }

  function buildBookingSummary() {
    const name = document.getElementById('bkName')?.value.trim() || '(Not provided)';
    const phone = document.getElementById('bkPhone')?.value.trim() || '(Not provided)';
    const email = document.getElementById('bkEmail')?.value.trim() || '(Not provided)';
    const lang = document.getElementById('bkLang')?.value || 'English';
    const [svcName, price] = (serviceSelect?.value || 'Tarot Reading|599').split('|');
    const mode = document.getElementById('bkMode')?.value || 'Voice Call';
    const question = document.getElementById('bkQuestion')?.value.trim() || 'Will share during session';
    const utr = document.getElementById('bkUtr')?.value.trim() || 'Pending / Sending screenshot';
    return [
      'Ashu Takkar Tarot — New Booking Request',
      `Service: ${svcName} (₹${price})`,
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Email: ${email}`,
      `Language: ${lang}`,
      `Session Mode: ${mode}`,
      `Question / Focus: ${question}`,
      `UPI Reference / UTR: ${utr}`,
      `UPI Paid To: ${UPI_ID}`,
    ].join('\n');
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', async () => {
      const txt = buildBookingSummary();
      try {
        await navigator.clipboard.writeText(txt);
        bookingStatus.textContent = 'Booking details copied! Paste in WhatsApp or email to puneettakkar293@gmail.com.';
        bookingStatus.classList.add('visible');
      } catch {
        bookingStatus.textContent = 'Please email your details directly to puneettakkar293@gmail.com.';
        bookingStatus.classList.add('visible');
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bkName')?.value.trim();
      const phone = document.getElementById('bkPhone')?.value.trim();
      const email = document.getElementById('bkEmail')?.value.trim();
      if (!name || !phone || !email) {
        bookingStatus.textContent = 'Please enter your Name, Phone/WhatsApp, and Email to confirm your booking.';
        bookingStatus.style.background = '#faecea';
        bookingStatus.style.color = '#8f472f';
        bookingStatus.classList.add('visible');
        return;
      }
      bookingStatus.style.background = '#ebf3ec';
      bookingStatus.style.color = '#3d5a45';
      const [svcName, price] = (serviceSelect?.value || 'Tarot Reading|599').split('|');
      const body = buildBookingSummary();
      const subject = `Tarot Booking: ${svcName} (₹${price}) — ${name}`;
      bookingStatus.innerHTML = `Booking summary prepared for <strong>${name}</strong>. Click <a href="mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}" style="text-decoration:underline;font-weight:700;">Send Confirmation Email to ${SUPPORT_EMAIL}</a> or copy details above.`;
      bookingStatus.classList.add('visible');
      try {
        localStorage.setItem('visitor_name', name);
      } catch {}
    });
  }
})();
