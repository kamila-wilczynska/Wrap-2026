# Wrap-2026

Year-in-Review "Wrap Up" Page

A personalised year-in-review experience built for a commercial client, in the style of "Spotify Wrapped". Logged-in users see their own yearly activity stats as a swipeable set of cards.
They can also generate a shareable summary image and share it on social media or download it.

Features
Personalised stat cards: articles read, reading streak, polls, comments, likes, busiest month, favourite day and time, top topic, loyalty points, tier and leaderboard rank
Dynamic reader persona badge based on time-of-day habits (e.g. "Early Bird News Reader", "Owl News Watcher"), with correct a/an grammar
Smart card logic: empty stats are hidden, cards with too little data are dropped, and the remaining cards are renumbered automatically
Three user states with different content:
logged out: locked preview cards and a login prompt
new account (under 7 days old): a welcome message
eligible user: full personalised wrap-up
Membership-aware messaging: members and free users see different copy and CTAs
Community section with site-wide totals in compact formatting (e.g. "26.4M")
Shareable PNG summary card:
rendered client-side from HTML with html-to-image
native share sheet on mobile (Web Share API), with clipboard copy and download as fallbacks
custom canvas compositing that fixes missing background images on iOS Safari
pre-rendered in the background so the share sheet opens straight after a click
Custom slider with arrows, dots, counter, swipe support and ResizeObserver-based recalculation
Fully responsive, mobile-first layout with accessibility touches (ARIA labels, live-region toasts)
Tech stack
HTML5, CSS3 (Grid, Flexbox, custom properties, state classes on <html>)
Vanilla JavaScript (ES2020+, async/await, Fetch API, MutationObserver, ResizeObserver, IntersectionObserver, Web Share API, Clipboard API, Canvas)
html-to-image for PNG export
Integration with a third-party identity SDK and an authenticated REST API (Bearer token)
Configuration

Environment-specific values live in window.GBN_CONFIG in the header block. The repository contains placeholders only:

js
window.GBN_CONFIG = {
  wrapApiUrl: 'https://YOUR_API_DOMAIN/YOUR/WRAP/ENDPOINT',
  accessTokenStorageKey: 'YOUR_ACCESS_TOKEN_STORAGE_KEY',
  communityFallback: { /* ... */ },
};
Note

This is a commercial project. Brand assets and content belong to the client and are shown for portfolio purposes only.
