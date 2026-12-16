/*
  ============================================================
  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
  ============================================================
  - Text fields have an English (en) and Vietnamese (vi) version.
  - For videos, paste the full YouTube or Vimeo link in "url".
    Thumbnails are pulled automatically from YouTube.
    For Vimeo (or to use your own still), set "thumb" to an image
    path, e.g. "assets/my-still.jpg".
  - Leave "url" empty ("") to show a placeholder card.
  - "category" must match one of the keys in "categories".
*/

window.SITE = {
  name: "Your Name",
  role: { en: "Video Editor & Motion Designer", vi: "Dựng phim & Motion Designer" },
  location: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },

  tagline: {
    en: "I cut stories that move — podcasts, shorts, brand films and motion that land on the beat.",
    vi: "Tôi dựng những câu chuyện có nhịp — podcast, video ngắn, phim thương hiệu và motion chạm đúng beat."
  },

  // Full showreel link (YouTube or Vimeo). Leave "" to hide the play button.
  showreel: "",

  about: {
    en: [
      "I'm a video editor and motion designer at G92 Media, working on podcasts, corporate films, vertical shorts and brand intros.",
      "My focus is pacing: finding the hook, cutting on the beat, and adding motion only where it makes the story clearer."
    ],
    vi: [
      "Tôi là editor và motion designer tại G92 Media, làm podcast, phim doanh nghiệp, video ngắn dọc và intro thương hiệu.",
      "Điều tôi chú trọng là nhịp phim: tìm được hook, cắt theo beat, và chỉ thêm motion khi nó giúp câu chuyện rõ hơn."
    ]
  },

  stats: [
    { value: "5+", label: { en: "Years editing", vi: "Năm kinh nghiệm" } },
    { value: "300+", label: { en: "Videos delivered", vi: "Video đã hoàn thành" } },
    { value: "40+", label: { en: "Brands & clients", vi: "Thương hiệu & khách hàng" } }
  ],

  services: [
    {
      title: { en: "Podcast & interview editing", vi: "Dựng podcast & phỏng vấn" },
      text: { en: "Multicam cuts, clean audio, subtitles and trailers.", vi: "Dựng multicam, xử lý âm thanh, phụ đề và trailer." }
    },
    {
      title: { en: "Vertical shorts", vi: "Video ngắn dọc" },
      text: { en: "Reels, TikTok and Shorts with hooks, reframing and captions.", vi: "Reels, TikTok, Shorts với hook, reframe 9:16 và phụ đề." }
    },
    {
      title: { en: "Motion graphics", vi: "Motion graphics" },
      text: { en: "Intros, kinetic type, lower thirds and logo animation.", vi: "Intro, kinetic typography, lower third và logo animation." }
    },
    {
      title: { en: "Brand & corporate films", vi: "Phim thương hiệu & doanh nghiệp" },
      text: { en: "From raw footage to a finished film, color and sound included.", vi: "Từ footage thô đến bản hoàn chỉnh, bao gồm màu và âm thanh." }
    }
  ],

  tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Photoshop", "Audition"],

  categories: {
    all: { en: "All", vi: "Tất cả" },
    podcast: { en: "Podcast", vi: "Podcast" },
    shorts: { en: "Shorts", vi: "Video ngắn" },
    motion: { en: "Motion", vi: "Motion" },
    brand: { en: "Brand film", vi: "Phim thương hiệu" }
  },

  projects: [
    { title: "Project title", client: "Client", year: "2026", category: "podcast", vertical: false, url: "", thumb: "" },
    { title: "Project title", client: "Client", year: "2026", category: "shorts", vertical: true, url: "", thumb: "" },
    { title: "Project title", client: "Client", year: "2026", category: "motion", vertical: false, url: "", thumb: "" },
    { title: "Project title", client: "Client", year: "2025", category: "brand", vertical: false, url: "", thumb: "" },
    { title: "Project title", client: "Client", year: "2025", category: "shorts", vertical: true, url: "", thumb: "" },
    { title: "Project title", client: "Client", year: "2025", category: "podcast", vertical: false, url: "", thumb: "" }
  ],

  contact: {
    email: "",
    phone: "",
    links: [
      { label: "YouTube", url: "" },
      { label: "Instagram", url: "" },
      { label: "Behance", url: "" },
      { label: "LinkedIn", url: "" }
    ]
  }
};
