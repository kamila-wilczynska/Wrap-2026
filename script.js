// Demo only: fake user and fake API data, no real endpoints or accounts.
const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_ACCOUNT_AGE_DAYS = 7;
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Pick the demo user with ?user=anon | new | member
const mode = new URLSearchParams(location.search).get("user") ?? "member";

const DEMO_USERS = {
  anon: null,
  new: {
    name: { first: "Sam" },
    createdAt: new Date(Date.now() - 2 * DAY_MS).toISOString(),
    isMember: false,
  },
  member: {
    name: { first: "Alex" },
    createdAt: "2025-01-15T10:00:00Z",
    isMember: true,
  },
};

// Same shape a real API could return
const MOCK_STATS = {
  articlesRead: 342,
  longestStreak: 18,
  pollsVoted: 27,
  commentsPosted: 9,
  articlesLiked: 64,
  busiestMonth: 3,
  favouriteDay: "Wednesday",
  favouriteTimeOfDay: "morning",
  topic: "Technology",
  pointsEarned: 1250,
  rewardsRedeemed: 2,
  tier: "Silver",
  rank: 1370,
};

const getCurrentUser = async () => DEMO_USERS[mode] ?? null;
const fetchStats = async () => MOCK_STATS; // swap for a real fetch() later

const formatNumber = (n) =>
  typeof n === "number" ? n.toLocaleString("en-GB") : "-";
const capitalize = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "-");

const daysSince = (iso) =>
  Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / DAY_MS));

const setStat = (key, value) => {
  document.querySelectorAll(`[data-stat="${key}"]`).forEach((el) => {
    el.textContent = value ?? "-";
  });
};

const TITLES = {
  morning: "Early bird reader",
  afternoon: "Afternoon regular",
  evening: "Prime-time fan",
  night: "Night owl reader",
};

const render = (user, stats) => {
  document
    .querySelectorAll("[data-name]")
    .forEach((el) => (el.textContent = user.name.first));

  setStat("articlesRead", formatNumber(stats.articlesRead));
  setStat("longestStreak", formatNumber(stats.longestStreak));
  setStat("daysSinceJoined", formatNumber(daysSince(user.createdAt)));
  setStat("pollsVoted", formatNumber(stats.pollsVoted));
  setStat("commentsPosted", formatNumber(stats.commentsPosted));
  setStat("articlesLiked", formatNumber(stats.articlesLiked));
  setStat("busiestMonth", MONTHS[stats.busiestMonth - 1]);
  setStat("favouriteDay", stats.favouriteDay);
  setStat("favouriteTime", capitalize(stats.favouriteTimeOfDay));
  setStat("topic", stats.topic);
  setStat("pointsEarned", formatNumber(stats.pointsEarned));
  setStat("rewardsRedeemed", formatNumber(stats.rewardsRedeemed));
  setStat("tier", stats.tier);
  setStat("rank", `#${formatNumber(stats.rank)}`);
  setStat("shareTitle", TITLES[stats.favouriteTimeOfDay] ?? "News reader");
};

// Slider: buttons scroll one card, counter follows the scroll position
const initSlider = () => {
  const track = document.getElementById("track");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const counter = document.querySelector(".counter");

  const cards = () =>
    [...track.children].filter((c) => c.getClientRects().length > 0);
  const step = () => cards()[0].offsetWidth + 20; // card width + gap

  const update = () => {
    const total = cards().length;
    const index = Math.round(track.scrollLeft / step());
    counter.textContent = `${Math.min(index + 1, total)} / ${total}`;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  next.addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
};

// Share card -> PNG (download, native share, social links)
const FILE_NAME = "year-in-review.png";
const SHARE_TEXT = "My Year in Review 2026 #YearInReviewDemo";
const EXPORT_BG = "#14213d";

const initShare = () => {
  const card = document.getElementById("share-card");
  const shareBtn = document.getElementById("share");
  const downloadBtn = document.getElementById("download");
  const message = document.getElementById("message");
  const socialList = document.getElementById("social-links");
  const pageUrl = location.origin + location.pathname;

  // Render the card to a PNG file (twice: the first pass can miss fonts and images)
  const renderFile = async () => {
    await document.fonts.ready;
    // const options = { pixelRatio: 3, backgroundColor: EXPORT_BG, cacheBust: true };
    // margin: 0 stops the page centering (margin: auto) from shifting the card inside the PNG
    const options = {
      pixelRatio: 3,
      backgroundColor: EXPORT_BG,
      cacheBust: true,
      style: { margin: "0" },
    };
    await window.htmlToImage.toBlob(card, options);
    const blob = await window.htmlToImage.toBlob(card, options);
    if (!blob?.size) throw new Error("Empty PNG");
    return new File([blob], FILE_NAME, { type: "image/png" });
  };

  const downloadFile = (file) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = FILE_NAME;
    document.body.append(link); // some browsers ignore clicks on detached links
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const run = async (button, task) => {
    button.disabled = true;
    message.textContent = "";
    try {
      await task();
    } catch (err) {
      if (err?.name === "AbortError") return; // user closed the share sheet
      console.error("Share image failed", err);
      message.textContent = "Could not create the image. Please try again.";
    } finally {
      button.disabled = false;
    }
  };

  downloadBtn.addEventListener("click", () =>
    run(downloadBtn, async () => {
      downloadFile(await renderFile());
      message.textContent = "Image downloaded. Add it to your post.";
    }),
  );

  // Native share sheet with the image attached (works on most phones)
  const probe = new File([""], FILE_NAME, { type: "image/png" });
  if (navigator.canShare?.({ files: [probe] })) {
    shareBtn.hidden = false;
    shareBtn.addEventListener("click", () =>
      run(shareBtn, async () => {
        const file = await renderFile();
        await navigator.share({
          files: [file],
          title: "My Year in Review",
          text: `${SHARE_TEXT} ${pageUrl}`,
        });
      }),
    );
  }

  // Social links: they share the page link and text, the image is added by hand
  const text = encodeURIComponent(SHARE_TEXT);
  const url = encodeURIComponent(pageUrl);
  const links = [
    ["X", `https://twitter.com/intent/tweet?text=${text}&url=${url}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
  ];
  links.forEach(([name, href]) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = name;
    li.append(a);
    socialList.append(li);
  });
};

const init = async () => {
  const user = await getCurrentUser();
  const root = document.documentElement;

  if (!user) {
    root.dataset.state = "anon";
    return;
  }
  if (daysSince(user.createdAt) < MIN_ACCOUNT_AGE_DAYS) {
    root.dataset.state = "new";
    return;
  }

  if (user.isMember) root.dataset.members = "";
  root.dataset.state = "eligible";

  render(user, await fetchStats());
  initSlider();
  initShare();
};

init();
