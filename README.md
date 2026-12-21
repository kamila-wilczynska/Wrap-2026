# Year in Review (demo)

A personalised year-in-review page built with plain HTML, CSS and JavaScript. Signed-in users see their yearly activity as a swipeable set of cards and can turn a summary into a shareable image.

This is an independent demo project. All data is mocked, and all copy, colours and layout are original placeholder content.

**Live demo:** https://kamila-wilczynska.github.io/Wrap-2026/

Try the three user states:

- [Logged out](https://kamila-wilczynska.github.io/Wrap-2026/?user=anon)
- [New account](https://kamila-wilczynska.github.io/Wrap-2026/?user=new)
- [Member](https://kamila-wilczynska.github.io/Wrap-2026/?user=member)

## Features

- **Stat cards** in a horizontal slider: articles read, longest streak, days since joining, polls, comments, likes, busiest month, favourite day and time, top topic, points, tier and leaderboard rank
- **Slider** built on CSS scroll-snap, with previous/next buttons, a counter and touch swiping
- **Reader title** based on time-of-day habits (e.g. "Early bird reader", "Night owl reader")
- **Three user states** with different content:
  - logged out: a login prompt
  - new account (under 7 days old): a "come back soon" message
  - eligible user: the full personalised review
- **Members-only card**, hidden for non-members
- **Shareable PNG summary card**, rendered in the browser with `html-to-image`
  - native share sheet with the image attached on supported devices (Web Share API)
  - download as a fallback and on desktop
  - links to share the page on X, Facebook and LinkedIn
- Responsive layout, keyboard-visible focus styles and reduced-motion support

## Tech stack

- HTML5
- CSS3 (Grid, Flexbox, custom properties, scroll-snap)
- Vanilla JavaScript (ES2020+, async/await, Web Share API)
- [html-to-image](https://github.com/bubkoo/html-to-image) for PNG export (loaded from a CDN)

## How it works

There is no backend. `script.js` contains a fake user (`DEMO_USERS`) and a mock stats object (`MOCK_STATS`) in the same shape a real API could return. To connect real data, replace `getCurrentUser()` and `fetchStats()`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

The image export and native sharing need an internet connection (for the library) and HTTPS (for sharing files).

## Project structure

```
index.html   page markup
styles.css   styles
script.js    mock data, slider, user states, image export and sharing
```