'use strict';
// Korean is the default and lives in index.html. The English text lives here,
// matched to each element by its data-i18n key. When you change the wording,
// update both: Korean in index.html, English in this file.
// Link straight to the English version with ?lang=en.
const ENGLISH = {
  "map-title": "From Yeouido Station",
  "map-label": "Simple map from Yeouido Station Exit 1 to FKI Tower. Go straight along Uisadang-daero, turn left beside Hana Securities, and cross the street.",
  "map-park": "Yeouido Park",
  "map-yeouidaero": "Yeoui-daero",
  "map-uisadang": "Uisadang-daero",
  "map-yeouinaru": "Yeouinaru-ro",
  "map-hana": "<tspan x=\"193\">Hana</tspan><tspan x=\"193\" dy=\"15\">Securities</tspan>",
  "map-shinhan": "<tspan x=\"193\">Shinhan</tspan><tspan x=\"193\" dy=\"15\">Investment</tspan>",
  "map-ifc": "IFC Mall",
  "map-fki": "FKI Tower",
  "map-here": "Our wedding",
  "map-exit": "<tspan x=\"268\">Yeouido Stn.</tspan><tspan x=\"268\" dy=\"16\">Exit 1</tspan>",
  "map-note": "This is a simple sketch, not to scale.",
  "tip-nickname": "Nickname <span>(optional)</span>",
  "tip-nickname-example": "e.g. Tteokbokki Fairy",
  "tip-heading": "Korea tips from our friends",
  "tip-invite": "Do you live in Korea, or have you ever visited? We’d love to hear about your favorite restaurants and places to visit. We hope your tips bring extra joy to everyone’s trip, before and after the wedding. Write in English or Korean. It’s anonymous, so feel free to sign it with a fun nickname!",
  "tip-kind": "Type",
  "tip-kind-food": "Restaurant",
  "tip-kind-sight": "Place to visit",
  "tip-kind-other": "Other",
  "tip-place-label": "Name and area",
  "tip-text-label": "Why you recommend it, or a tip",
  "tip-place-example": "e.g. Gwangjang Market (Jongno)",
  "tip-text-example": "e.g. Try the mung bean pancakes!",
  "tip-privacy": "Anyone can read your tip, so please leave out real names and contact details.",
  "tip-send": "Share a tip",
  "tip-see-all": "See all tips",
  "tips-add": "Share a tip",
  "tips-title": "Korea tips from our friends · Mingyu & Kristie",
  "tips-eyebrow": "Korea travel tips",
  "tips-heading": "Korea tips from our friends",
  "tips-intro": "Friends who live in Korea or have visited before are sharing their favorite restaurants and places to visit. We hope their tips bring extra joy to your trip, before and after the wedding.",
  "tips-back": "Back to the invitation",
  "join-mingyu-kristie-for-their-wedding-on": "Join Mingyu & Kristie for their wedding on June 12, 2027, at FKI Tower in Seoul, South Korea.",
  "mingyu-kristie-june-12-2027": "Mingyu & Kristie · June 12, 2027",
  "skip-to-content": "Skip to content",
  "mingyu-and-kristie-home": "Mingyu and Kristie home",
  "menu": "Menu <span aria-hidden=\"true\">☰</span>",
  "main-navigation": "Main navigation",
  "home": "Home",
  "our-story": "Our Story",
  "wedding": "Wedding",
  "gallery": "Gallery",
  "visiting-korea": "Visiting Korea",
  "rsvp": "RSVP",
  "gifts": "Gifts",
  "play-wedding-music": "Play wedding music",
  "together-with-our-friends-and-families": "Together With Our Friends And Families",
  "mingyu-kristie": "Mingyu <em>&</em> Kristie",
  "mingyu-kristie-2": "Mingyu & Kristie",
  "min-gyu-min-ji": "Min(gyu) & Min(ji)",
  "our-long-awaited-celebration-two-years-i": "Our long-awaited celebration, two years in the making",
  "june-12-2027-seoul-korea": "JUNE 12, 2027 <span>·</span> SEOUL, KOREA",
  "countdown-to-the-wedding": "Countdown to the wedding",
  "days": "Days",
  "hours": "Hours",
  "minutes": "Minutes",
  "join-us-in-seoul": "Join us in Seoul <span aria-hidden=\"true\">↗</span>",
  "mingyu-and-kristie-walking-hand-in-hand": "Mingyu and Kristie walking hand in hand in front of a garden fountain",
  "to-a-lifetime-of-love-and-laughter": "To a lifetime of love and laughter",
  "a-day-to-remember": "A day to remember <span aria-hidden=\"true\">↓</span>",
  "you-re-invited": "You're invited",
  "our-favorite-people-one-very-special-day": "Our favorite people.<br>One very special day.",
  "we-re-finally-getting-married-please-joi": "We’re finally getting married! Please join us for the fun in the heart of Seoul.",
  "with-love-mingyu-and-kristie": "With love, Mingyu and Kristie",
  "one-of-the-songs-we-both-love": "One of the songs we both love :)",
  "can-t-take-my-eyes-off-you-wedding-music": "Can’t Take My Eyes off You — wedding music",
  "a-little-hello": "A little hello",
  "before-the-big-day": "Before the big day",
  "introduction-video-placeholder-our-video": "Introduction video placeholder. Our video is coming soon.",
  "a-little-of-us-on-film": "A little of us, on film",
  "introduction-video-coming-soon": "INTRODUCTION VIDEO · COMING SOON",
  "mingyu-and-kristie-embracing-beneath-the": "Mingyu and Kristie embracing beneath the trees",
  "mingyu-and-kristie-holding-hands-beside": "Mingyu and Kristie holding hands beside a brick townhouse staircase",
  "01-our-story": "01 / Our story",
  "becoming-minmin": "Becoming MinMin",
  "it-all-started-with-a-little-help-from-h": "It all started with a little help from Hinge (an online dating app) in late 2022.",
  "mingyu-and-kristie-had-several-mutual-fr": "Mingyu and Kristie had several mutual friends during their undergrad years at Georgia Tech, but it wasn’t until they met online that they got to know each other. There was just one tiny detail Mingyu forgot to mention in his profile: while Kristie was living and working in Atlanta, Mingyu was a six-hour drive away at Virginia Tech, finishing his PhD.",
  "mingyu-promised-he-would-visit-atlanta-k": "Mingyu promised he would visit Atlanta. Kristie was not convinced. Then, over Thanksgiving break, he actually made the drive down. Their first date was at Ponce City Market, followed by a visit to their old stomping grounds at Georgia Tech. Kristie arrived 30 minutes late due to parking traffic... and she still hasn’t heard the end of it four years later.",
  "despite-their-different-upbringings-cult": "Despite their different upbringings, cultures, and life stages (Mingyu: a Korean PhD student who came to America in his twenties; Kristie: a Korean-American young working adult who was born and raised in the U.S.), they had fun getting to know one another and seeing how their foundational values and dreams seemed to align.",
  "so-they-decided-to-give-long-distance-da": "So they decided to give long-distance dating a try. Over the next few years came many trips back and forth from Atlanta to Blacksburg (and cities in-between), graduation, new jobs, family introductions, a legal wedding, and eventually a move to Statesboro, Georgia, where Mingyu currently works as an assistant professor at Georgia Southern University’s ECE/CompE department and Kristie continues to work remotely.",
  "after-a-few-logistical-delays-we-re-fina": "After a few logistical delays, we’re finally getting the chance to celebrate our marriage in Seoul - surrounded by the family and friends and mentors who have loved, supported, and prayed for us along the way over many many years.",
  "we-re-so-grateful-you-re-part-of-our-sto": "We’re so grateful you’re part of our story, and we can’t wait to see you there!",
  "02-the-celebration": "02 / The celebration",
  "a-date-with-forever": "A date with forever",
  "when": "When",
  "saturday-june-12-2027": "Saturday, June 12, 2027",
  "4-00-pm-korea-standard-time-utc-9": "4:00 PM · Korea Standard Time (UTC+9)",
  "please-arrive-between-3-00-and-3-45-pm-t": "Please arrive between 3:00 and 3:45 PM. The ceremony begins at 4:00 PM, and we’ll wrap up the reception by 6:00 PM.",
  "where": "Where",
  "fki-tower": "FKI Tower <span lang=\"ko\">전경련회관</span>",
  "24-yeoui-daero-yeongdeungpo-gu-seoul-24": "24 Yeoui-daero, Yeongdeungpo-gu, Seoul<br><span lang=\"ko\">서울 영등포구 여의대로 24</span>",
  "a-50-story-glass-tower-on-yeouido-an-isl": "A 50-story glass tower on Yeouido, an island in the Han River. Head to the FKI wedding hall. Ours is the only ceremony taking place there at that time.",
  "the-entrance-to-fki-tower-with-a-stone-f": "The entrance to FKI Tower, with a stone FKI sign in front of the glass building",
  "the-entrance-to-fki-tower": "The entrance to FKI Tower",
  "meet-us-in-yeouido": "Meet us in Yeouido",
  "open-fki-tower-in-your-map-app": "Open FKI Tower in your map app",
  "naver-map": "Naver Map",
  "kakaomap": "KakaoMap",
  "google-maps": "Google Maps",
  "finding-your-way": "Finding your way",
  "by-subway-yeouido-station-line-5-or-line": "<strong>By subway</strong><br>Take Line 5 or 9 to Yeouido Station (<span lang=\"ko\">여의도역</span>) and use Exit 1. It’s a 5 to 7 minute walk. Go straight toward Hana Securities (<span lang=\"ko\">하나증권</span>), turn left by its parking lot, then cross the street to FKI Tower. Exit 2 is closed for construction.",
  "by-taxi-take-a-regular-taxi-kakao-taxi-o": "<strong>By taxi</strong><br>Take a regular taxi, Kakao Taxi, or Uber. If you need to show your driver the address:<br><span class=\"taxi-address\" lang=\"ko\">서울 영등포구 여의대로 24, FKI타워 (전경련회관)</span>",
  "by-car-on-site-parking-is-free-for-3-hou": "<strong>By car</strong><br>On-site parking is free for 3 hours if you plan to drive.",
  "what-to-expect": "What to expect",
  "3-00-3-45-pm": "3:00–3:45 PM",
  "come-say-hi": "Come say hi",
  "please-arrive-between-3-00-and-3-45-pm-m": "Please arrive between 3:00 and 3:45 PM. Mingyu, his parents, and Kristie’s parents will be at the entrance from 3:00 PM to greet everyone.",
  "before-the-ceremony": "Before the ceremony",
  "visit-kristie": "Visit Kristie",
  "kristie-will-be-in-her-powder-room-stop": "Kristie will be in her powder room. Stop by to see her and take photos together before the ceremony.",
  "after-your-greetings": "After your greetings",
  "find-your-table": "Find your table",
  "let-the-wedding-hall-staff-know-you-re-h": "Let the wedding hall staff know you’re here for our ceremony, and they’ll seat you at your assigned table, such as “Mingyu’s Georgia Tech friends” or “Kristie’s US family friends.”",
  "4-00-6-00-pm": "4:00–6:00 PM",
  "ceremony-and-reception": "Ceremony and reception",
  "both-take-place-in-the-same-space-so-you": "Both take place in the same space, so you can stay right where you are. Everything will take 2 hours at most.",
  "bringing-little-ones-infants-and-childre": "<strong>Bringing little ones?</strong> Infants and children are welcome! We don’t recommend bringing a stroller, though. Space is limited, so you would have to sit in the back.",
  "03-collected-moments": "03 / Collected moments",
  "a-glimpse-of-our-world": "A glimpse of our world",
  "a-few-of-our-favorite-memories-photograp": "A few of our favorite memories, photographed in Savannah, GA.<br>Select any image for a closer look.",
  "mingyu-and-kristie-holding-hands-beneath": "Mingyu and Kristie holding hands beneath the trees",
  "mingyu-and-kristie-together-in-the-eveni": "Mingyu and Kristie together in the evening sunlight",
  "mingyu-and-kristie-standing-in-front-of": "Mingyu and Kristie standing in front of a garden fountain",
  "mingyu-and-kristie-holding-hands-on-a-su": "Mingyu and Kristie holding hands on a sunlit path",
  "mingyu-and-kristie-looking-back-while-ho": "Mingyu and Kristie looking back while holding hands",
  "a-black-and-white-portrait-of-mingyu-and": "A black-and-white portrait of Mingyu and Kristie beneath the trees",
  "mingyu-and-kristie-sitting-together-on-a": "Mingyu and Kristie sitting together on a garden bench",
  "mingyu-and-kristie-holding-hands-in-fron": "Mingyu and Kristie holding hands in front of a garden gate",
  "kristie-embracing-mingyu-beside-a-garden": "Kristie embracing Mingyu beside a garden trellis",
  "mingyu-and-kristie-sharing-a-playful-mom": "Mingyu and Kristie sharing a playful moment beside a trellis",
  "kristie-embracing-mingyu-on-a-park-bench": "Kristie embracing Mingyu on a park bench",
  "mingyu-and-kristie-together-on-a-leafy-s": "Mingyu and Kristie together on a leafy street",
  "mingyu-and-kristie-holding-hands-beside-2": "Mingyu and Kristie holding hands beside colorful houses",
  "our-memories-01": "Our memories · 01",
  "01-our-memories": "01 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-02": "Our memories · 02",
  "02-our-memories": "02 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-03": "Our memories · 03",
  "03-our-memories": "03 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-04": "Our memories · 04",
  "04-our-memories": "04 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-05": "Our memories · 05",
  "05-our-memories": "05 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-06": "Our memories · 06",
  "06-our-memories": "06 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-07": "Our memories · 07",
  "07-our-memories": "07 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-08": "Our memories · 08",
  "08-our-memories": "08 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-09": "Our memories · 09",
  "09-our-memories": "09 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-10": "Our memories · 10",
  "10-our-memories": "10 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-11": "Our memories · 11",
  "11-our-memories": "11 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-12": "Our memories · 12",
  "12-our-memories": "12 / Our memories <span aria-hidden=\"true\">↗</span>",
  "our-memories-13": "Our memories · 13",
  "13-our-memories": "13 / Our memories <span aria-hidden=\"true\">↗</span>",
  "04-a-little-further-from-home": "04 / A little further from home",
  "make-yourself-at-home-in-korea": "Make yourself at home<br>in Korea.",
  "coming-from-abroad-we-re-so-glad-you-re": "Coming from abroad? We’re so glad you’re making the journey.<br>A few notes to help you start planning.",
  "01-t-money-card": "<span>01</span> T-money card",
  "a-rechargeable-transit-card-can-make-get": "A rechargeable transit card can make getting around easier. We’ll add purchase and top-up tips before your trip.",
  "02-naver-map": "<span>02</span> Naver Map",
  "consider-downloading-naver-map-for-local": "Consider downloading Naver Map for local directions. We’ll share a venue pin and useful saved destinations here.",
  "03-esim-mobile-data": "<span>03</span> eSIM / mobile data",
  "check-your-phone-s-esim-compatibility-be": "Check your phone’s eSIM compatibility before traveling. Provider options and arrival connectivity tips will follow.",
  "04-from-incheon-airport": "<span>04</span> From Incheon Airport",
  "airport-rail-buses-and-taxis-offer-ways": "Airport rail, buses, and taxis offer ways into Seoul. Recommended routes and current details will be added once plans are finalized.",
  "05-where-to-stay": "<span>05</span> Where to stay",
  "yeouido-is-a-convenient-starting-point-f": "Yeouido is a convenient starting point for the wedding. Our suggested neighborhoods and hotel options are coming soon; no room block is confirmed yet.",
  "06-getting-to-the-venue": "<span>06</span> Getting to the venue",
  "take-line-5-or-9-to-yeouido-station-and": "Take Line 5 or 9 to Yeouido Station and use Exit 1. It’s a 5 to 7 minute walk. For taxis, show your driver: <span lang=\"ko\">서울 영등포구 여의대로 24, FKI타워 (전경련회관)</span>.",
  "05-save-your-seat": "05 / Save your seat",
  "will-you-join-us": "Will you join us?",
  "we-hope-you-can-be-part-of-our-day-we-ca": "We hope you can be part of our day.<br>We can’t wait to celebrate together.",
  "a-little-note": "A little note",
  "your-reply-comes-straight-to-us-if-your": "Your reply comes straight to us. If your plans change, just send the form again.",
  "full-name-required": "Full name <span>(required)</span>",
  "email-required": "Email <span>(required)</span>",
  "will-you-be-attending-required": "Will you be attending? <span>(required)</span>",
  "joyfully-accept": "Joyfully accept",
  "regretfully-decline": "Regretfully decline",
  "number-of-guests-including-you": "Number of guests <span>(including you)</span>",
  "meal-preference": "Meal preference",
  "regular": "Regular",
  "vegetarian": "Vegetarian",
  "food-allergies-or-dietary-restrictions-o": "Food allergies or dietary restrictions <span>(optional)</span>",
  "a-message-for-us-optional": "A message for us <span>(optional)</span>",
  "send-rsvp": "Send RSVP",
  "rsvp-received": "RSVP received",
  "send-another-response": "Send another response",
  "06-with-gratitude": "06 / With gratitude",
  "your-presence-is-our-favorite-gift": "Your presence is<br>our favorite gift.",
  "sharing-this-day-with-you-means-more-tha": "Sharing this day with you means more than anything. If you’re coming from the US and would like to send a wedding gift, you can find us on Venmo. Please make sure our name is on the profile before you send.",
  "korean-bank-transfer": "Korean bank transfer",
  "details-to-be-shared": "Details to be shared",
  "international-gifts": "Kristie’s friends and family",
  "payment-option-to-be-confirmed": "Venmo<br><a class=\"venmo-link\" href=\"https://venmo.com/u/anchovy012\" target=\"_blank\" rel=\"noopener\">@anchovy012</a>",
  "optional-qr-code": "Mingyu’s friends and family",
  "a-space-reserved-for-later": "Venmo<br><a class=\"venmo-link\" href=\"https://venmo.com/u/Mingyu-Kim-10\" target=\"_blank\" rel=\"noopener\">@Mingyu-Kim-10</a>",
  "we-can-t-wait-to-celebrate-with-you-in-s": "We can't wait to celebrate with you in Seoul.",
  "june-12-2027-with-love-always": "JUNE 12, 2027 · WITH LOVE, ALWAYS",
  "collected-moments": "Collected moments",
  "close": "Close ✕",
  "close-photo-viewer": "Close photo viewer",
  "previous-photo": "Previous photo",
  "next-photo": "Next photo"
};

// Messages that main.js shows while the page is in use.
const MESSAGES = {
  "ko": {
    "tips.loading": "추천을 불러오는 중…",
    "tips.empty": "아직 추천이 없습니다. 첫 번째로 남겨주세요!",
    "tips.loadError": "추천을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.",
    "tips.thanks": "추천을 남겨주셔서 감사합니다!",
    "tips.sending": "보내는 중…",
    "tips.send": "추천 남기기",
    "tips.sendError": "추천이 저장되지 않았습니다. 잠시 후 다시 시도해 주세요.",
    "tips.food": "음식점",
    "tips.sight": "관광지",
    "tips.other": "기타",
    "tips.original": "원문",
    "tips.by": "글쓴이:",
    "music.pauseWedding": "음악 끄기",
    "music.playWedding": "음악 재생",
    "music.pause": "음악 끄기",
    "music.play": "음악 재생",
    "music.on": "음악 켜짐",
    "music.off": "음악 꺼짐",
    "music.error": "지금은 음악을 재생할 수 없습니다.",
    "rsvp.sending": "보내는 중…",
    "rsvp.send": "답변 보내기",
    "rsvp.name": "성함을 입력해 주세요.",
    "rsvp.error": "죄송합니다. 답변이 전송되지 않았습니다. 인터넷 연결을 확인하고 잠시 후 다시 시도해 주세요."
  },
  "en": {
    "tips.loading": "Loading tips…",
    "tips.empty": "No tips yet. Be the first to share one!",
    "tips.loadError": "The tips didn’t load. Please refresh the page in a moment.",
    "tips.thanks": "Thank you for sharing your tip!",
    "tips.sending": "Sending…",
    "tips.send": "Share a tip",
    "tips.sendError": "Your tip wasn’t saved. Please try again in a moment.",
    "tips.food": "Restaurant",
    "tips.sight": "Place to visit",
    "tips.other": "Other",
    "tips.original": "Translated automatically. Original:",
    "tips.by": "Shared by",
    "music.pauseWedding": "Pause wedding music",
    "music.playWedding": "Play wedding music",
    "music.pause": "Pause music",
    "music.play": "Play music",
    "music.on": "Music on",
    "music.off": "Music off",
    "music.error": "Music is temporarily unavailable.",
    "rsvp.sending": "Sending…",
    "rsvp.send": "Send RSVP",
    "rsvp.name": "Please enter your full name.",
    "rsvp.error": "Sorry, your RSVP didn’t go through. Please check your connection and try again in a moment."
  }
};

const siteLanguage = (() => {
  const attributes = ['alt', 'aria-label', 'content', 'placeholder', 'data-caption'];
  const targets = [];
  document.querySelectorAll('[data-i18n]').forEach(element => {
    targets.push({ element, key: element.dataset.i18n, korean: element.innerHTML });
  });
  attributes.forEach(attribute => {
    document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
      targets.push({ element, attribute, key: element.getAttribute(`data-i18n-${attribute}`), korean: element.getAttribute(attribute) });
    });
  });
  const toggle = document.querySelector('.lang-toggle');
  let current = 'ko';

  function apply(language) {
    current = language;
    document.documentElement.lang = language;
    targets.forEach(({ element, attribute, key, korean }) => {
      const text = language === 'en' ? ENGLISH[key] : korean;
      if (attribute) element.setAttribute(attribute, text);
      else element.innerHTML = text;
    });
    toggle.textContent = language === 'en' ? '한국어' : 'English';
    toggle.lang = language === 'en' ? 'ko' : 'en';
    document.dispatchEvent(new Event('site-language'));
  }

  toggle.addEventListener('click', () => {
    // The two versions differ in length, so hold the reader's place in the section.
    const line = window.innerHeight / 3;
    const section = [...document.querySelectorAll('main > section')].find(item => {
      const box = item.getBoundingClientRect();
      return box.top <= line && box.bottom > line;
    });
    const before = section?.getBoundingClientRect();
    const next = current === 'en' ? 'ko' : 'en';
    apply(next);
    if (section && window.scrollY > 0) {
      const after = section.getBoundingClientRect();
      const progress = (line - before.top) / before.height;
      window.scrollBy({ top: after.top + progress * after.height - line, behavior: 'instant' });
    }
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    try { window.history.replaceState(null, '', url); } catch { /* Language still switches. */ }
  });
  toggle.hidden = false;
  if (new URLSearchParams(window.location.search).get('lang') === 'en') apply('en');
  return {
    get current() { return current; },
    message: key => MESSAGES[current][key]
  };
})();
