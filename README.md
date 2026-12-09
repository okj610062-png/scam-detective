# 🔍 Scam Detective

A mobile-first browser game that trains people to spot AI-era scams.

Built for the [poidh bounty #1586](https://poidh.xyz/base/bounty/1586) — *Build the best AI scam detection game*.

## What it is

12 real-life scenarios across 6 scam types:

- 📱 Smishing SMS (fake package fee)
- 📞 AI voice-clone "family emergency" calls
- ✉️ Phishing email (paypa1 lookalike domain)
- 🎬 Deepfake CEO giveaway video
- 💬 Typosquat airdrop link (uniswap-claim.net)
- 💼 Job-offer fraud, BEC invoice change, pig-butchering romance, fake support seed-phrase harvest, fake government clip, disaster-charity fraud

Each round: read the message → scam or safe? → instant verdict with the exact tell + a memorable rule of thumb. 3 lives, streak bonus, rank badges (Rookie → Master Detective).

## Design choices

- **Mobile-first** — most scams arrive on phones, so the game lives where the threat lives
- **Zero dependencies** — plain HTML/CSS/JS, loads instantly on any device
- **No network calls** — nothing is tracked, nothing leaves the browser
- **Education-first** — every wrong answer teaches the exact pattern, not just "wrong"

## Run it

Open `index.html` in any browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## License

MIT

## Live

Play it now: **https://okj610062-png.github.io/scam-detective/**

Screenshots of the live game are in `screenshots/`.
