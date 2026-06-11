/* Ricards Kizlo — portfolio interactions */

/* ------------------------------------------------------------
   Work catalogue
   cat: logo | brand | short   ·   ar: v (9:16) | h (16:9)
   ------------------------------------------------------------ */
const WORK = [
  { slug: "strava",          name: "Strava",            cat: "logo",  ar: "h" },
  { slug: "pipelife",        name: "Pipelife",          cat: "logo",  ar: "v" },
  { slug: "lotos-01",        name: "Lotos.io",          cat: "brand", ar: "h" },
  { slug: "ats",             name: "ATS",               cat: "logo",  ar: "v" },
  { slug: "short-07",        name: "Gustavs Gotauts",   cat: "short", ar: "v" },
  { slug: "rias",            name: "RIAS",              cat: "logo",  ar: "v" },
  { slug: "arbitrix",        name: "Arbitrix",          cat: "brand", ar: "h" },
  { slug: "einsteins",       name: "Einšteins",         cat: "logo",  ar: "v" },
  { slug: "brasta",          name: "Brasta",            cat: "logo",  ar: "v" },
  { slug: "short-26",        name: "Gustavs Gotauts",   cat: "short", ar: "v" },
  { slug: "profound",        name: "ProFound",          cat: "logo",  ar: "v" },
  { slug: "stante",          name: "Stante",            cat: "logo",  ar: "v" },
  { slug: "lotos-02",        name: "Lotos.io",          cat: "brand", ar: "h" },
  { slug: "baumera",         name: "Baumera",           cat: "logo",  ar: "v" },
  { slug: "short-31",        name: "Gustavs Gotauts",   cat: "short", ar: "v" },
  { slug: "privacon",        name: "Privacon",          cat: "logo",  ar: "v" },
  { slug: "eko-modulis",     name: "Eko Modulis",       cat: "logo",  ar: "v" },
  { slug: "short-06",        name: "Gustavs Gotauts",   cat: "short", ar: "v" },
  { slug: "rigalit",         name: "Rigalit",           cat: "logo",  ar: "v" },
  { slug: "toget",           name: "ToGet",             cat: "logo",  ar: "v" },
  { slug: "short-08",        name: "Gustavs Gotauts",   cat: "short", ar: "v" },
  { slug: "stuka",           name: "Štuka",             cat: "logo",  ar: "v" },
  { slug: "divanu-darbnica", name: "Divānu Darbnīca",   cat: "logo",  ar: "v" },
  { slug: "fil",             name: "FIL",               cat: "logo",  ar: "v" },
  { slug: "short-19",        name: "Gustavs Gotauts",   cat: "short", ar: "v" },
  { slug: "airsoft-events",  name: "Airsoft Events",    cat: "logo",  ar: "v" },
];

const CAT_LABEL = {
  logo: "Logo Animation",
  brand: "Brand Teaser",
  short: "Short-Form",
};

const V = (slug) => `assets/videos/${slug}.mp4`;
const P = (slug) => `assets/posters/${slug}.jpg`;

/* ------------------------------------------------------------
   Work grid
   ------------------------------------------------------------ */
function cardHTML(item) {
  return `
    <article class="work-card" data-cat="${item.cat}" data-slug="${item.slug}">
      <div class="media ${item.ar}">
        <img src="${P(item.slug)}" alt="${item.name} — ${CAT_LABEL[item.cat]}" loading="lazy">
        <video muted loop playsinline preload="none" data-src="${V(item.slug)}"></video>
      </div>
      <div class="meta">
        <span class="name">${item.name}</span>
        <span class="tag">${CAT_LABEL[item.cat]}</span>
      </div>
    </article>`;
}

function initWorkGrid() {
  const grid = document.querySelector("[data-work-grid]");
  if (!grid) return;

  grid.innerHTML = WORK.map(cardHTML).join("");

  // hover preview (desktop)
  grid.querySelectorAll(".work-card").forEach((card) => {
    const video = card.querySelector("video");
    card.addEventListener("mouseenter", () => {
      if (!video.src) video.src = video.dataset.src;
      video.play().then(() => card.classList.add("playing")).catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("playing");
      video.pause();
      video.currentTime = 0;
    });
    card.addEventListener("click", () => {
      const item = WORK.find((w) => w.slug === card.dataset.slug);
      openLightbox(item);
    });
  });

  // filters
  const chips = document.querySelectorAll(".filter-chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const f = chip.dataset.filter;
      grid.querySelectorAll(".work-card").forEach((card) => {
        card.classList.toggle("hidden", f !== "all" && card.dataset.cat !== f);
      });
    });
  });
}

/* ------------------------------------------------------------
   Lightbox
   ------------------------------------------------------------ */
function openLightbox(item) {
  const lb = document.querySelector(".lightbox");
  if (!lb || !item) return;
  lb.querySelector("video").src = V(item.slug);
  lb.querySelector(".name").textContent = item.name;
  lb.querySelector(".tag").textContent = CAT_LABEL[item.cat];
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  lb.querySelector("video").play().catch(() => {});
}

function closeLightbox() {
  const lb = document.querySelector(".lightbox");
  if (!lb) return;
  const video = lb.querySelector("video");
  video.pause();
  video.removeAttribute("src");
  video.load();
  lb.classList.remove("open");
  document.body.style.overflow = "";
}

function initLightbox() {
  const lb = document.querySelector(".lightbox");
  if (!lb) return;
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  lb.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

/* ------------------------------------------------------------
   Featured cards (home) — same hover/lightbox behaviour
   ------------------------------------------------------------ */
function initFeatured() {
  document.querySelectorAll("[data-featured]").forEach((card) => {
    const video = card.querySelector("video");
    card.addEventListener("mouseenter", () => {
      if (video && !video.src) video.src = video.dataset.src;
      video?.play().then(() => card.classList.add("playing")).catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("playing");
      if (video) { video.pause(); video.currentTime = 0; }
    });
    card.addEventListener("click", () => {
      const item = WORK.find((w) => w.slug === card.dataset.featured);
      openLightbox(item);
    });
  });
}

/* ------------------------------------------------------------
   Hero trio videos autoplay when visible
   ------------------------------------------------------------ */
function initHeroVideos() {
  const vids = document.querySelectorAll(".g-card video[data-src]");
  if (!vids.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting) {
          if (!v.src) v.src = v.dataset.src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    },
    { threshold: 0.25 }
  );
  vids.forEach((v) => io.observe(v));
}

/* ------------------------------------------------------------
   Marquee — duplicate track content for seamless loop
   ------------------------------------------------------------ */
function initMarquee() {
  const track = document.querySelector(".marquee-track");
  if (!track) return;
  track.innerHTML += track.innerHTML;
}

/* ------------------------------------------------------------
   Scroll reveal
   ------------------------------------------------------------ */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   Copy email
   ------------------------------------------------------------ */
function initCopyEmail() {
  const btn = document.querySelector("[data-copy-email]");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copyEmail);
      const old = btn.textContent;
      btn.textContent = "Copied ✓";
      setTimeout(() => (btn.textContent = old), 1800);
    } catch {
      /* clipboard unavailable — mailto link still works */
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initWorkGrid();
  initLightbox();
  initFeatured();
  initHeroVideos();
  initMarquee();
  initReveal();
  initCopyEmail();
});
