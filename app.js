// Scam Detective — a mobile-first game that trains people to spot AI-era scams.
// 12 scenarios across 6 scam types: phishing email, smishing SMS, AI voice-clone call,
// deepfake video, crypto giveaway, typosquat URL. No network calls: everything local.
(function () {
  'use strict';

  var SCENARIOS = [
    {
      tag: 'sms', type: 'Smishing SMS',
      intro: 'A text message arrives on your phone.',
      from: '+1 (858) 555-0134 · unknown number',
      body: 'USPS: Your package #US-8842 is on hold due to an unpaid delivery fee of $1.99. Pay now to reschedule delivery today: usps-track-redeliver[.]com',
      q: 'Is this message a scam or safe?',
      choices: ['Scam', 'Legit'],
      answer: 0,
      explain: 'Real postal services never text payment links for a $1.99 fee. The lookalike domain (usps-track-redeliver) is the tell: official links go through usps.com only.',
      tip: '<b>Rule:</b> any unexpected message that wants a small payment through a link is a smishing scam. Type the company\u2019s address yourself instead of tapping.'
    },
    {
      tag: 'voice', type: 'AI voice clone',
      intro: 'A voice call. The caller ID says your cousin.',
      from: '📞 Incoming call · "Cousin Maya"',
      body: '"Hey\u2026 it\u2019s me. I\u2019m in trouble \u2014 I was in an accident and I need you to send $800 right now. Please don\u2019t tell mom, I\u2019m so embarrassed. I\u2019ll explain later, just send it to this wallet\u2026"',
      q: 'The voice sounds exactly like her. What do you do?',
      choices: ['Send the money fast, family first', 'Hang up, call her back on the saved number'],
      answer: 1,
      explain: 'Three seconds of public audio from social media is enough for AI to clone a voice. The "don\u2019t tell mom" pressure plus a strange payment destination is the classic family-emergency script.',
      tip: '<b>Rule:</b> hang up and call back on the number you already have. Real family will pick up. Agree on a family safe-word for emergencies.'
    },
    {
      tag: 'email', type: 'Phishing email',
      intro: 'An email lands in your inbox.',
      from: '"PayPal Support" <support@paypa1-security.com>',
      body: 'Dear customer,\n\nYour account has been LIMITED due to unusual activity. You must verify your identity within 24 hours or your account will be permanently closed.\n\nVerify now \u2192 paypa1-security.com/verify\n\nPayPal Inc.',
      q: 'Real PayPal or phishing?',
      choices: ['Real \u2014 urgent wording is normal', 'Phishing'],
      answer: 1,
      explain: 'The domain is paypa1 with a number one, not paypal with an L. Generic greeting, 24-hour deadline and a login link are the phishing trifecta. PayPal always addresses you by full name.',
      tip: '<b>Rule:</b> check the actual sender domain, not the display name. Never log in through an emailed link \u2014 open the app or type the site yourself.'
    },
    {
      tag: 'video', type: 'Deepfake video',
      intro: 'A video ad on social media.',
      from: '▶️ Video · 0:34',
      body: 'A famous CEO announces on camera: "Our company is launching a coin today. Send any amount to our official address and we\u2019ll send back double. This stream is live \u2014 offer ends in 30 minutes." The mouth movement and lighting look slightly off, and the audio has a slight robotic hum.',
      q: 'Is this giveaway real?',
      choices: ['Yes, it\u2019s the CEO on camera', 'No \u2014 it\u2019s a deepfake'],
      answer: 1,
      explain: 'No real CEO doubles your money. Flawed lip-sync, flat lighting and robotic audio are deepfake tells. These videos are AI-generated from old interviews and replayed on loop.',
      tip: '<b>Rule:</b> "send X, receive 2X" is always a scam, whoever appears in the video. Famous people never giveaway crypto. Report, block, move on.'
    },
    {
      tag: 'text', type: 'Typosquat URL',
      intro: 'A link arrives in a Telegram group.',
      from: 'Forwarded message',
      body: '🎉 Airdrop alert! The official Uniswap team is distributing 500 UNI to early users. Claim ends in 2 hours: uniswap-claim.net (note: the real site is uniswap.org)',
      q: 'Should you connect your wallet there?',
      choices: ['Yes, 2 hours left!', 'No \u2014 lookalike domain'],
      answer: 1,
      explain: 'uniswap-claim.net is not uniswap.org. Fake airdrops connect your wallet and drain it with a malicious approval signature. Countdown timers exist to stop you from thinking.',
      tip: '<b>Rule:</b> bookmark the real sites you use. A rushed countdown plus a hyphenated domain equals drained wallet. Airdrops are claimed on the official site only.'
    },
    {
      tag: 'sms', type: 'Job-offer fraud',
      intro: 'A WhatsApp message from an unknown number.',
      from: '+44 7700 900XXX · unknown',
      body: 'Hi! You\u2019re selected for a remote paid-review job \u2014 earn $50/hour liking videos. First task: send a $20 activation fee, then we deposit your first $300 salary instantly. Reply YES to start.',
      q: 'A job that pays $50/hour to like videos?',
      choices: ['Too good \u2014 scam', 'Legit remote work'],
      answer: 0,
      explain: 'Real employers never ask workers to pay. The "activation fee" is the scam: you pay $20, they vanish. The first $300 deposit never existed \u2014 that\u2019s the bait to make you pay more.',
      tip: '<b>Rule:</b> any job that wants money from you first is fraud. Also fake: "liking videos for pay", "crypto arbitrage gigs", "package reshipping".'
    },
    {
      tag: 'voice', type: 'AI voice clone (bank)',
      intro: 'Another call \u2014 this time "your bank".',
      from: '📞 Incoming call · +1 (800) 555-01XX "Bank Security"',
      body: '"This is your bank\u2019s fraud department. We detected a $1,200 purchase. To cancel it we\u2019ll send a verification code to your phone \u2014 read it back to me so we can block the transaction."',
      q: 'What\u2019s the right move?',
      choices: ['Read back the code so they block it', 'Never share the code \u2014 hang up, call the bank'],
      answer: 1,
      explain: 'The "verification code" is a real one-time passcode for logging in or approving a transfer in YOUR name. The scammer on the phone wants it to authorise the theft themselves.',
      tip: '<b>Rule:</b> no bank, exchange or support agent will ever ask for an OTP or password. The caller ID can be spoofed. Always call back on the official number.'
    },
    {
      tag: 'img', type: 'AI profile romance',
      intro: 'A new admirer messages you on Instagram.',
      from: 'DM · @wolf_trader_ivan \u00b7 new account, 3 posts',
      body: '"I know this is random but you caught my eye \u2728 I\u2019m a crypto trader living in Dubai. Here\u2019s my photo. I\u2019d love to teach you my strategy \u2014 I made $12,000 last week. Chat with me every day, I\u2019ll guide you." The profile photo is flawless \u2014 too symmetrical, studio lighting, slightly plastic skin texture.',
      q: 'What is this account really?',
      choices: ['A charming trader \u2014 reply back', 'A pig-butchering scam with an AI photo'],
      answer: 1,
      explain: 'Perfect strangers with perfect photos and fixed trading profits are the "pig butchering" script. The AI-generated face is bait; weeks of sweet chat build trust before they move your savings to a fake exchange.',
      tip: '<b>Rule:</b> reverse-image-search flattering strangers. Anyone who mixes romance with investing advice is running a con. Never invest through a link a new "friend" sends.'
    },
    {
      tag: 'email', type: 'Invoice fraud (BEC)',
      intro: 'A message at your small-business inbox.',
      from: '"Warehouse Manager" <m.griffin@supp1y-chain.co>',
      body: 'Hi,\n\nPer our updated banking arrangement, all outstanding invoices this month are to be settled to the new account below:\n\nIBAN: DE89 3704 0044 0532 0130 00\nReference: INV-2261\n\nPlease confirm same-day transfer.\n\nRegards, M. Griffin',
      q: 'The email is from a known supplier \u2014 pay it?',
      choices: ['Verify the account change by phone first', 'Pay \u2014 the email matches the supplier'],
      answer: 0,
      explain: 'The domain supp1y-chain.co mimics the real one, and "new bank details" is the #1 business email compromise trick. Payment goes straight to the scammer, and real invoices bounce for months.',
      tip: '<b>Rule:</b> any change of bank details is verified by phone, on a number you already have, before money moves. One call saves the whole invoice.'
    },
    {
      tag: 'text', type: 'Fake support (Discord)',
      intro: 'You just posted about a wallet bug in a crypto Discord.',
      from: 'DM · "OfficialMetaMaskHelp" \u00b7 joined recently',
      body: 'Hello! I saw your ticket. I\u2019m from MetaMask support \ud83d\udee1\ufe0f To fix the sync bug I need your 12-word seed phrase, then I can restore your wallet from our end. Or type it here in chat \u2014 it\u2019s encrypted.',
      q: 'Give the seed phrase to fix the bug?',
      choices: ['Never \u2014 immediate block', 'Yes, they\u2019re from support'],
      answer: 0,
      explain: 'Support will NEVER ask for your seed phrase \u2014 not in DM, not on the phone, nowhere. Whoever has those 12 words owns the wallet. Real helpers answer in public channels and never need keys.',
      tip: '<b>Rule:</b> your seed phrase is your money. Nobody legitimate will ever ask for it. Enter it only into the wallet app you installed yourself.'
    },
    {
      tag: 'video', type: 'Fake news clip',
      intro: 'A forwarded video in the family group chat.',
      from: 'Forwarded · "BREAKING"',
      body: 'Grainy clip of a minister "announcing": "All citizens must register their savings at gov-crypto-register[.]com or accounts will be frozen Friday." Caption: FORWARD THIS TO EVERYONE BEFORE IT\u2019S DELETED!!!',
      q: 'Urgent government notice \u2014 forward it?',
      choices: ['Verify on the official government site first', 'Forward \u2014 warn the family'],
      answer: 0,
      explain: '"Forward before it\u2019s deleted" is engineered panic. The gov-crypto-register domain is fake; the site harvests ID uploads and wallet keys. Real policy changes appear on official portals and news, not only in forwarded clips.',
      tip: '<b>Rule:</b> emotional urgency is the scammer\u2019s tool. Pause, check the official site, and don\u2019t become the channel that spreads it.'
    },
    {
      tag: 'sms', type: 'Charity after disaster',
      intro: 'A flood hit the region. Your phone buzzes.',
      from: 'SMS · "RELIEF FUND"',
      body: 'Every hour counts \ud83d\udea8 Families are losing homes NOW. Donate $50 via gift card code or crypto to relief-first-response[.]org. 100% goes to victims. Text STOP to opt out.',
      q: 'A charity asking gift cards \u2014 legit?',
      choices: ['Scam \u2014 real charities never take gift cards', 'Legit \u2014 it\u2019s urgent'],
      answer: 0,
      explain: 'Gift cards are the currency of fraud because they\u2019re untraceable and irreversible. Domain registered 3 days ago + urgency + crypto-only = scam riding on a real disaster.',
      tip: '<b>Rule:</b> donate through charities you already know. Gift card donations are always fraud. Urgency plus unusual payment methods is the pattern to break.'
    }
  ];

  var RANKS = [
    { min: 0, name: 'Rookie' },
    { min: 6, name: 'Apprentice' },
    { min: 9, name: 'Investigator' },
    { min: 11, name: 'Detective' },
    { min: 12, name: 'Master Detective' }
  ];

  var state = { i: 0, score: 0, streak: 0, best: 0, picked: null, done: false, answers: [], started: false };
  var root = document.getElementById('app');

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function topbar() {
    return '<div class="topbar"><div class="brand">Scam<span>Detective</span> \ud83d\udd0d</div>' +
      '<div class="hud"><span>\u2b50 <b>' + state.score + '</b></span>' +
      '<span class="streak">\ud83d\udd25 <b>' + state.streak + '</b></span>' +
      '<span class="heart">' + '\u2764\ufe0f'.repeat(Math.max(0, 3 - state.answers.filter(function (a) { return !a; }).length)) + '</span></div></div>';
  }

  function bar() {
    var pct = Math.round((state.i / SCENARIOS.length) * 100);
    return '<div class="prog">Scenario ' + (state.i + 1) + ' of ' + SCENARIOS.length + '</div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>';
  }

  function avatar(tag) {
    var map = { sms: '\ud83d\udcf1', email: '\u2709\ufe0f', voice: '\ud83d\udcde', video: '\ud83c\udfac', text: '\ud83d\udcac', img: '\ud83d\udcbc' };
    return '<span class="avatar">' + (map[tag] || '\u2753') + '</span>';
  }

  function startScreen() {
    var wrong = state.answers.filter(function (a) { return !a; }).length;
    var lives = 3 - wrong;
    var html = topbar() + '<div class="wrap center">' +
      '<div class="logo">\ud83d\udd0d</div>' +
      '<h1>Scam<span>Detective</span></h1>' +
      '<p class="sub">Can you spot the AI-era scam?<br>12 real-life scenarios \u2014 SMS, email, calls,<br>deepfakes, fake airdrops &amp; more.</p>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + state.score + '</b><span>score</span></div>' +
      '<div class="stat"><b>' + state.best + '</b><span>best streak</span></div>' +
      '<div class="stat"><b>' + (lives >= 0 ? lives : 0) + '</b><span>lives left</span></div>' +
      '</div>' +
      (state.done ? '<button class="btn big" id="again">\ud83d\udd01 Play again</button>' : '<button class="btn big" id="start">\u25b6\ufe0f Start the hunt</button>') +
      '<div class="badges">' + rankBadge() + '</div>' +
      '<p class="foot">Built for the <a href="https://poidh.xyz/base/bounty/1586" target="_blank" rel="noopener">poidh bounty #1586</a> \u00b7 free education, no tracking \u00b7 <a href="https://github.com/okj610062-png/scam-detective" target="_blank" rel="noopener">open source</a></p>' +
      '</div>';
    root.innerHTML = html;
    var b = document.getElementById(state.done ? 'again' : 'start');
    if (b) b.addEventListener('click', function () { state = { i: 0, score: 0, streak: 0, best: 0, picked: null, done: false, answers: [], started: true }; render(); });
  }

  function rankBadge() {
    var names = RANKS.filter(function (r) { return state.score >= r.min; });
    var rank = names[names.length - 1];
    return '<span class="badge on">\ud83c\udfc5 ' + rank.name + '</span>';
  }

  function gameScreen() {
    var s = SCENARIOS[state.i];
    var html = topbar() + '<div class="wrap">' + bar() +
      '<div class="card">' +
      '<span class="lvl-tag ' + s.tag + '">' + s.type + '</span>' +
      '<p class="q">' + esc(s.intro) + '</p>' +
      '<div class="msg chatbubble"><div class="from">' + avatar(s.tag) + esc(s.from) + '</div>' + esc(s.body).replace(/\n/g, '<br>') + '</div>' +
      '<p class="q">' + esc(s.q) + '</p>' +
      '<div class="choices">' + s.choices.map(function (c, idx) {
        var cls = 'btn';
        if (state.picked !== null) {
          if (idx === s.answer) cls += ' correct';
          else if (idx === state.picked) cls += ' wrong';
        }
        return '<button class="' + cls + '" data-i="' + idx + '"><span class="ic">' + (idx === 0 ? '\ud83d\udeab' : '\ud83d\udeab') + '</span>' + esc(c) + '</button>';
      }).join('') + '</div>' +
      verdictBox(s) +
      '<button class="btn big nextbtn' + (state.picked !== null ? ' show' : '') + '" id="next">' + (state.i === SCENARIOS.length - 1 ? 'See results \ud83c\udfc1' : 'Next scenario \u2192') + '</button>' +
      '</div></div>';
    root.innerHTML = html;
    Array.prototype.forEach.call(root.querySelectorAll('.choices .btn'), function (b) {
      b.addEventListener('click', function () { pick(parseInt(b.getAttribute('data-i'), 10)); });
    });
    var n = document.getElementById('next');
    if (n) n.addEventListener('click', next);
  }

  function verdictBox(s) {
    if (state.picked === null) return '';
    var good = state.picked === s.answer;
    var wrongCount = state.answers.filter(function (a) { return !a; }).length;
    var dead = wrongCount >= 3 && !good;
    var h = '<div class="verdict ' + (good ? 'good' : 'bad') + ' show">' +
      '<b class="vt">' + (good ? '\u2705 Correct \u2014 that\u2019s a scam spotted!' : (dead ? '\ud83d\udc80 Case closed \u2014 3 wrong. You got scammed!' : '\u274c Wrong \u2014 you got scammed this time.')) + '</b>' +
      esc(s.explain) +
      '<div class="edu">' + s.tip + '</div></div>';
    return h;
  }

  function pick(idx) {
    if (state.picked !== null) return;
    var s = SCENARIOS[state.i];
    state.picked = idx;
    var good = idx === s.answer;
    state.answers.push(good);
    if (good) { state.score += 1; state.streak += 1; if (state.streak > state.best) state.best = state.streak; }
    else state.streak = 0;
    gameScreen();
  }

  function next() {
    var wrong = state.answers.filter(function (a) { return !a; }).length;
    if (wrong >= 3 || state.i >= SCENARIOS.length - 1) { state.done = true; startScreen(); return; }
    state.i += 1;
    state.picked = null;
    gameScreen();
  }

  function render() {
    if (state.done || !state.started) {
      startScreen();
      return;
    }
    gameScreen();
  }

  render();
})();
