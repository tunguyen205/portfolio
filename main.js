(function () {
  "use strict";

  const S = window.SITE;

  const UI = {
    en: {
      "nav.work": "Work", "nav.about": "About", "nav.services": "Services", "nav.contact": "Contact",
      "hero.l1": "Cut on", "hero.l2": "the beat.",
      "hero.reel": "Play showreel", "hero.work": "See the work",
      "work.title": "Selected work",
      "about.title": "About",
      "services.title": "What I do", "services.tools": "Tools",
      "contact.title": "Let's work",
      "contact.lead": "Have a podcast, a brand film or a batch of shorts to cut? Send me a message.",
      "contact.noEmail": "your@email.com",
      "footer.top": "Back to top ↑",
      "card.soon": "Video coming soon"
    },
    vi: {
      "nav.work": "Dự án", "nav.about": "Giới thiệu", "nav.services": "Dịch vụ", "nav.contact": "Liên hệ",
      "hero.l1": "Cắt đúng", "hero.l2": "từng beat.",
      "hero.reel": "Xem showreel", "hero.work": "Xem dự án",
      "work.title": "Dự án tiêu biểu",
      "about.title": "Giới thiệu",
      "services.title": "Tôi làm gì", "services.tools": "Công cụ",
      "contact.title": "Hợp tác",
      "contact.lead": "Bạn có podcast, phim thương hiệu hay một loạt video ngắn cần dựng? Nhắn cho tôi nhé.",
      "contact.noEmail": "email@cuaban.com",
      "footer.top": "Lên đầu trang ↑",
      "card.soon": "Sắp có video"
    }
  };

  let lang = localStorage.getItem("lang") || ((navigator.language || "").startsWith("vi") ? "vi" : "en");
  let filter = "all";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const t = (v) => (v && typeof v === "object" ? v[lang] ?? v.en : v ?? "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- video helpers ----------
  function parseVideo(url) {
    if (!url) return null;
    let m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
    if (m) return { type: "youtube", id: m[1] };
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
    if (m) return { type: "vimeo", id: m[1], hash: m[2] };
    return null;
  }
  function thumbFor(p) {
    if (p.thumb) return p.thumb;
    const v = parseVideo(p.url);
    return v && v.type === "youtube" ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : "";
  }
  function embedFor(url) {
    const v = parseVideo(url);
    if (!v) return "";
    if (v.type === "youtube") return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`;
    return `https://player.vimeo.com/video/${v.id}?autoplay=1${v.hash ? "&h=" + v.hash : ""}`;
  }

  // ---------- render ----------
  function renderStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = UI[lang][el.dataset.i18n] || ""));
    $$("[data-name]").forEach((el) => (el.textContent = S.name));
    $$("[data-role]").forEach((el) => (el.textContent = t(S.role)));
    $$("[data-location]").forEach((el) => (el.textContent = t(S.location)));
    $$("[data-tagline]").forEach((el) => (el.textContent = t(S.tagline)));
    $$(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    document.title = `${S.name} — ${t(S.role)}`;

    const reel = $("#reelBtn");
    reel.disabled = !parseVideo(S.showreel);

    $("#aboutText").innerHTML = t(S.about).map((p) => `<p>${esc(p)}</p>`).join("");
    $("#stats").innerHTML = S.stats
      .map((s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(t(s.label))}</span></div>`)
      .join("");
    $("#servicesList").innerHTML = S.services
      .map((s, i) => `<div class="service"><span class="idx">${String(i + 1).padStart(2, "0")}</span><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p></div>`)
      .join("");
    $("#tools").innerHTML = S.tools.map((x) => `<li>${esc(x)}</li>`).join("");

    const email = $("#email");
    if (S.contact.email) {
      email.textContent = S.contact.email;
      email.href = "mailto:" + S.contact.email;
    } else {
      email.textContent = UI[lang]["contact.noEmail"];
      email.removeAttribute("href");
    }
    const links = S.contact.links.filter((l) => l.url);
    if (S.contact.phone) links.unshift({ label: S.contact.phone, url: "tel:" + S.contact.phone.replace(/\s/g, "") });
    $("#socials").innerHTML = links
      .map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`)
      .join("");

    renderFilters();
    renderGrid();
  }

  function renderFilters() {
    const used = new Set(S.projects.map((p) => p.category));
    const keys = Object.keys(S.categories).filter((k) => k === "all" || used.has(k));
    $("#filters").innerHTML = keys
      .map((k) => `<button type="button" role="tab" data-filter="${k}" class="${k === filter ? "active" : ""}" aria-selected="${k === filter}">${esc(t(S.categories[k]))}</button>`)
      .join("");
  }

  function renderGrid() {
    $("#grid").innerHTML = S.projects
      .map((p) => {
        const th = thumbFor(p);
        const playable = parseVideo(p.url);
        const media = th
          ? `<img src="${esc(th)}" alt="${esc(p.title)}" loading="lazy">`
          : `<div class="placeholder">${esc(UI[lang]["card.soon"])}</div>`;
        return `
        <button type="button" class="card reveal ${p.vertical ? "vertical" : ""} ${filter !== "all" && p.category !== filter ? "hide" : ""}"
          data-cat="${esc(p.category)}" ${playable ? `data-url="${esc(p.url)}"` : "disabled"}>
          <div class="card-media">
            ${media}
            <span class="tag">${esc(t(S.categories[p.category]) || p.category)}</span>
            ${playable ? `<span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>` : ""}
          </div>
          <div class="card-info">
            <div><h3>${esc(p.title)}</h3><p>${esc(p.client)}</p></div>
            <span class="year">${esc(p.year)}</span>
          </div>
        </button>`;
      })
      .join("");
    observeReveals();
  }

  // ---------- modal ----------
  const modal = $("#modal");
  function openVideo(url, vertical) {
    const src = embedFor(url);
    if (!src) return;
    $(".modal-box").classList.toggle("vertical", !!vertical);
    $("#player").innerHTML = `<iframe src="${src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video"></iframe>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal-close").focus();
  }
  function closeVideo() {
    modal.hidden = true;
    $("#player").innerHTML = "";
    document.body.style.overflow = "";
  }

  // ---------- reveal on scroll ----------
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 })
    : null;
  function observeReveals() {
    $$(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  }

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) { lang = langBtn.dataset.lang; localStorage.setItem("lang", lang); renderStatic(); return; }

    const f = e.target.closest("[data-filter]");
    if (f) {
      filter = f.dataset.filter;
      $$("#filters button").forEach((b) => { const on = b === f; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
      $$(".card").forEach((c) => c.classList.toggle("hide", filter !== "all" && c.dataset.cat !== filter));
      return;
    }

    const card = e.target.closest(".card[data-url]");
    if (card) { openVideo(card.dataset.url, card.classList.contains("vertical")); return; }

    if (e.target.closest("#reelBtn")) { openVideo(S.showreel, false); return; }
    if (e.target.closest("[data-close]")) closeVideo();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeVideo(); });

  // timecode ticker (25 fps)
  const tc = $("#tc");
  const start = performance.now();
  (function tick(now) {
    const f = Math.floor(((now - start) / 1000) * 25);
    const p = (n) => String(n).padStart(2, "0");
    tc.textContent = `${p(Math.floor(f / 90000) % 24)}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`;
    requestAnimationFrame(tick);
  })(start);

  $("#year").textContent = new Date().getFullYear();
  $$(".section-head, .about-body, .services, .tools, .contact-lead, .contact-email, .socials").forEach((el) => el.classList.add("reveal"));
  renderStatic();
})();
