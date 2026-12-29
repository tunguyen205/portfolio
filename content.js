/*
  ============================================================
  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
  ============================================================
  - Text fields have an English (en) and Vietnamese (vi) version.
  - Videos: paste a Google Drive, YouTube or Vimeo link in "url".
    Google Drive files must be shared as "Anyone with the link".
    Thumbnails are pulled automatically from Drive and YouTube.
    To use your own still, set "thumb" to an image path, e.g. "assets/still.jpg".
  - "vertical: true" for 9:16 videos (they play in a tall player).
  - "category" must match one of the keys in "categories".
*/

const D = (id) => `https://drive.google.com/file/d/${id}/view`;

window.SITE = {
  name: "Tú Nguyễn",
  role: { en: "Video Editor", vi: "Video Editor" },
  location: { en: "Vietnam", vi: "Việt Nam" },

  // Big title on the first screen (two lines, the second is orange)
  headline: {
    en: ["Tú Nguyễn", "Video editor"],
    vi: ["Tú Nguyễn", "Video editor"]
  },

  tagline: {
    en: "Video editor based in Vietnam. For the past 7 years I've been editing corporate films, podcasts, YouTube videos and social content for clients in Vietnam, Australia and the US. For me, editing is more than cutting. I find the story in the footage first, then shape the pace and the music around it so the whole piece flows.",
    vi: "Video editor ở Việt Nam. 7 năm qua mình dựng phim doanh nghiệp, podcast, video YouTube và nội dung social cho khách hàng ở Việt Nam, Úc và Mỹ. Với mình, dựng phim không chỉ là cắt ghép. Mình tìm câu chuyện trong footage trước, rồi chỉnh nhịp và nhạc theo câu chuyện đó để cả video liền mạch."
  },



  showreel: D("1yoI8w9OHlag_46j1SIuu3kAl9HmMHmyE"),
  portfolioPdf: D("1U70ikarKeNMkWWD6ze_KdaCyOuveB9ed"),

  about: {
    en: [
      "I take projects from raw footage to final export. That means sorting and syncing multicam, finding the story, then sound, color and graphics.",
      "I've worked with Sacombank and Vietbank, and with a few US-based YouTubers and podcasters. I'm registered as a freelance business, so invoicing is simple and you work with me directly. I work remotely and I'm used to different time zones."
    ],
    vi: [
      "Mình nhận dự án từ footage thô cho đến file xuất cuối: sắp xếp và sync multicam, tìm câu chuyện, rồi làm âm thanh, màu và đồ họa.",
      "Mình đã làm cho Sacombank, Vietbank và một số YouTuber, podcaster ở Mỹ. Mình có đăng ký hộ kinh doanh nên xuất hóa đơn đơn giản, và bạn làm việc trực tiếp với mình. Mình làm việc từ xa và quen với chuyện lệch múi giờ."
    ]
  },

  stats: [
    { value: "7+", label: { en: "years editing", vi: "năm dựng phim" } },
    { value: "3", label: { en: "countries: Vietnam, Australia, US", vi: "quốc gia: Việt Nam, Úc, Mỹ" } }
  ],

  // "How I work"
  process: [
    {
      title: { en: "Brief and footage", vi: "Brief và footage" },
      text: { en: "I read the brief and script, then watch all the footage before I cut anything.", vi: "Mình đọc brief, kịch bản, rồi xem hết footage trước khi bắt đầu dựng." }
    },
    {
      title: { en: "Rough cut", vi: "Bản dựng thô" },
      text: { en: "Story and pacing come first. For social videos I work out the opening early, because the first few seconds decide whether people keep watching.", vi: "Ưu tiên câu chuyện và nhịp trước. Với video social, mình chốt phần mở đầu sớm vì vài giây đầu quyết định người ta có xem tiếp hay không." }
    },
    {
      title: { en: "Sound and finishing", vi: "Âm thanh và hoàn thiện" },
      text: { en: "Dialogue cleanup, music, graphics and color, plus small VFX fixes when a shot needs it.", vi: "Xử lý thoại, nhạc, đồ họa, màu, và sửa VFX nhỏ khi cảnh cần." }
    },
    {
      title: { en: "Feedback", vi: "Góp ý" },
      text: { en: "I share review links and turn notes around quickly, whether they come from the director, the producer or the client.", vi: "Mình gửi link duyệt và sửa nhanh theo góp ý, dù từ đạo diễn, producer hay khách hàng." }
    },
    {
      title: { en: "Delivery", vi: "Bàn giao" },
      text: { en: "Exports for each platform (16:9, 9:16, with or without subtitles), on time. I keep project files organized and archived, so re-edits later are easy.", vi: "Xuất đúng định dạng từng nền tảng (16:9, 9:16, có hoặc không phụ đề), đúng hạn. Project được lưu trữ gọn gàng để sau này sửa lại cũng dễ." }
    }
  ],

  // Work experience (newest first). No dates on purpose; add "period" text if you want them.
  experience: [
    {
      when: { en: "Now", vi: "Hiện tại" },
      role: { en: "Freelance Video Editor", vi: "Freelance Video Editor" },
      place: { en: "Remote", vi: "Làm việc từ xa" },
      text: {
        en: "End-to-end post-production for clients including Playstack LLC and Media MICE, along with brands and creators in Vietnam, Australia and the US. Projects cover editing, sound, color and motion graphics, delivered remotely across time zones.",
        vi: "Đảm nhận trọn gói hậu kỳ cho các khách hàng như Playstack LLC, Media MICE, cùng nhiều thương hiệu và nhà sáng tạo nội dung tại Việt Nam, Úc và Mỹ. Công việc gồm dựng phim, âm thanh, chỉnh màu và motion graphics, làm việc từ xa với nhiều múi giờ."
      }
    },
    {
      when: { en: "Before", vi: "Trước đó" },
      role: { en: "Senior Video Editor, G92 Media", vi: "Senior Video Editor, G92 Media" },
      place: { en: "Saigon, Vietnam", vi: "Sài Gòn, Việt Nam" },
      text: {
        en: "Senior editor on corporate films, event coverage and digital content for major clients in Vietnam and abroad, including Sacombank, Vietbank, JLL and Kühne Logistics University (Germany).",
        vi: "Editor chính cho các dự án phim doanh nghiệp, video sự kiện và nội dung digital của nhiều khách hàng lớn trong và ngoài nước như Sacombank, Vietbank, JLL và Đại học Kühne Logistics (Đức)."
      }
    }
  ],


  services: [
    {
      title: { en: "Corporate films", vi: "Phim doanh nghiệp" },
      text: { en: "Brand stories, company milestones, explainers.", vi: "Phim thương hiệu, phim kỷ niệm, video giới thiệu." }
    },
    {
      title: { en: "YouTube and podcasts", vi: "YouTube và podcast" },
      text: { en: "Multicam episodes, talking-head videos, clean audio and on-screen graphics.", vi: "Tập multicam, video talking head, âm thanh sạch và đồ họa trên màn hình." }
    },
    {
      title: { en: "Social video", vi: "Video social" },
      text: { en: "Reels, Shorts and TikToks cut from longer content or made from scratch, with captions.", vi: "Reels, Shorts, TikTok cắt từ nội dung dài hoặc dựng mới, có phụ đề." }
    },
    {
      title: { en: "Events and interviews", vi: "Sự kiện và phỏng vấn" },
      text: { en: "Event recaps, sizzle reels and expert interviews.", vi: "Video tổng kết sự kiện, sizzle reel và phỏng vấn chuyên gia." }
    }
  ],

  tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Audition"],

  categories: {
    all: { en: "All", vi: "Tất cả" },
    corporate: { en: "Corporate film", vi: "Phim doanh nghiệp" },
    reels: { en: "Reels & shorts", vi: "Reels & shorts" },
    podcast: { en: "Podcast", vi: "Podcast" },
    talking: { en: "Talking head", vi: "Talking head" },
    interview: { en: "Interviews", vi: "Phỏng vấn" },
    social: { en: "Events & social", vi: "Sự kiện & social" }
  },

  projects: [
    // Corporate film
    { title: "Scholarship Trailer 2026 (EN)", client: "Sacombank", category: "corporate", url: D("1UkNPDZAvOI43gIkUzLy7VIz3igNCkbyj"), thumb: "assets/thumbs/1UkNPDZAvOI43gIkUzLy7VIz3igNCkbyj.jpg" },
    { title: "Ươm mầm ước mơ: Scholarship 2022 Recap (Director's Cut)", client: "Sacombank", category: "corporate", url: D("1p9vhXMjqhSM1nUAR73NZ658C5hgHwI14"), thumb: "assets/thumbs/1p9vhXMjqhSM1nUAR73NZ658C5hgHwI14.jpg" },
    { title: "Annual Report 2023", client: "Sacombank", category: "corporate", url: D("1lBDE5UOnSJQ3LynusiLuBbdUriaC3JA1") },
    { title: "10 Year Journey", client: "IAA", category: "corporate", url: D("19tPHWZurI2xg4ptpnSAklA8TMQdgaQJj") },

    // Podcast
    { title: "Dock & Talk #6: Leadership with Compassion, Don Lam on Balancing Growth and Empathy", client: "Campus Saigon", category: "podcast", url: D("12Dvi9EBuRkfjSBK-N0cQieIe5A_Izmck") },
    { title: "Dock & Talk #4: Hai Ninh Nguyen on Human-Centric Leadership in Vietnam", client: "Campus Saigon", category: "podcast", url: "https://www.youtube.com/watch?v=9Ib9duMmCVs" },
    { title: "Sự thật về sự nghiệp tuổi trung niên (Ep03)", client: "Tôi & Đi làm sau 30", category: "podcast", url: "https://www.youtube.com/watch?v=syUin6lThjE" },
    { title: "Skyrocket Sales & Avoid Legal Risks: Discover the Game-Changing AI Tool!", client: "Ryan Stewman", category: "podcast", url: "https://www.youtube.com/watch?v=e5uR4-GGiHg" },
    { title: "REal Talk: What's the Future of Hotel Investment in Vietnam?", client: "JLL", category: "podcast", url: D("15ljdpj6xWo9hbC5E0mIkbWAPk5AmlLuH"), thumb: "assets/thumbs/15ljdpj6xWo9hbC5E0mIkbWAPk5AmlLuH.jpg" },
    { title: "REal Talk: What Are the Key Forces Transforming Vietnam's Industrial & Logistics Market?", client: "JLL", category: "podcast", url: D("1ISjxNlNhjjNxaeQxQixm0-1HNCHEXolI"), thumb: "assets/thumbs/1ISjxNlNhjjNxaeQxQixm0-1HNCHEXolI.jpg" },

    // Talking head
    { title: "When Your Co-Founder Becomes Your Competitor", client: "YN & Associates", category: "talking", url: D("1W-hb2uSoBHG2J1nhy49iCiUDyIlF4_9K"), thumb: "assets/thumbs/1W-hb2uSoBHG2J1nhy49iCiUDyIlF4_9K.jpg" },
    { title: "Axi Select Explained in 10 Minutes", client: "Axi", category: "talking", url: D("1UC3G4sUvbGlWnK4jdNYhHOYfDBpHB7l0") },
    { title: "Why I Recommend Blogging to Every Law Firm (Even If It Takes Time)", client: "YouTube creator (US)", category: "talking", url: D("1jSkkXGOgsX21_ux1RYSJoIigGnY-7Gng") },
    { title: "Why Every Business Owner Needs to Think Like an SEO Strategist", client: "YouTube creator (US)", category: "talking", url: D("1a5iwFlPgpVu5MnBA9pZxDLTumPFKVsdd") },
    { title: "The Ultimate Guide to Apple Notes: 32 Features to Streamline Your Day", client: "YouTube creator (US)", category: "talking", url: D("1XjasqKElaVeLW5AF8RqRTj2-OR0J67Ea") },
    { title: "3 Notion Alternatives to Simplify Your Digital Life", client: "YouTube creator (US)", category: "talking", url: D("1BEl4G7XsLKBlbumaZxd5zGMHxiVeXDKP"), thumb: "assets/thumbs/1BEl4G7XsLKBlbumaZxd5zGMHxiVeXDKP.jpg" },
    { title: "These Two Writing Exercises Changed How I Write (From Ursula K. Le Guin)", client: "ProWritingAid", category: "talking", url: D("1jzMA-6OoQQrvRKA1750mkNJarLys4oQX"), thumb: "assets/thumbs/1jzMA-6OoQQrvRKA1750mkNJarLys4oQX.jpg" },

    // MICE — Interviews
    { title: "KOL #1 Interview", client: "Appasamy", category: "interview", url: D("1G74VO9miSdh_xqy1GnFecu9wf4KTY6Aq") },
    { title: "Turning Data Into Daily Practice", client: "Dr. Obeda Kailani & Dr. Ahmed Elshinnawi", category: "interview", url: D("1pZ_Ib2lPloZ4x7kSNA9B6u7RKjW5J_-l"), thumb: "assets/thumbs/1pZ_Ib2lPloZ4x7kSNA9B6u7RKjW5J_-l.jpg" },
    { title: "Presbyopia in Focus: Patient Profiling & IOL Selection", client: "Drs. Francesco Carones & Andrea Janeková", category: "interview", url: D("1N6_qQeQ4uSSEObPn4xTv5OHhmaXA7NGA"), thumb: "assets/thumbs/1N6_qQeQ4uSSEObPn4xTv5OHhmaXA7NGA.jpg" },
    { title: "Interventional Glaucoma: Future Mainstream Treatment", client: "Glaukos · Dr. Jasper Wong", category: "interview", url: D("1vVATTmzx26T7G492sPPuhipONq2IZKLy") },

    // Event highlight + Social media shorts
    { title: "Reel 1", client: "YN & Associates", category: "reels", vertical: true, url: D("1VNJoDj98DxCAz-io6_bqQOvyKnukU35O") },
    { title: "KOL Interview Sizzle Reel", client: "AOC Da Nang", category: "social", url: D("1f8zByNLBNlciN6htXHlpubx6dujLxl8v") },
    { title: "Social Media Short #1", client: "AOC Da Nang", category: "social", url: D("1TAjoHxRAU7sGUDMNSIuZorlHIPI_3Ae3") },
    { title: "Axi Select", client: "Axi", category: "reels", vertical: true, url: D("1W-PeCNr4BRKakKcuouzQB74Cn2Ik0OA8"), thumb: "assets/thumbs/1W-PeCNr4BRKakKcuouzQB74Cn2Ik0OA8.jpg" },
    { title: "Reel 2", client: "YN & Associates", category: "reels", vertical: true, url: D("1Z9I3uBO_MlqoUFf1vgZkU3yg3RT9MLFF") },
    { title: "Social Reel", client: "Laboratoire SVR Vietnam", category: "reels", vertical: true, url: D("1-2zuv1Bz0Rv3nfoLFYPrChnFhStFAkuQ") },
    { title: "Reel 1", client: "Podcast 101", category: "reels", vertical: true, url: D("1JU7JkaR69qQAkOoLrxmhVk3U6W7XjG3n"), thumb: "assets/thumbs/1JU7JkaR69qQAkOoLrxmhVk3U6W7XjG3n.jpg" },
    { title: "Reel 2", client: "Podcast 101", category: "reels", vertical: true, url: D("1WtWttvdJgE7Zgfmwa8BGVscUWQ7CtNpt"), thumb: "assets/thumbs/1WtWttvdJgE7Zgfmwa8BGVscUWQ7CtNpt.jpg" },
    { title: "100 triệu phim tổng kết: phí hay không?", client: "G92 Media", category: "reels", vertical: true, url: D("1CYSG76e8zDusm7P7YogmRw8d35qKZD4M"), thumb: "assets/thumbs/1CYSG76e8zDusm7P7YogmRw8d35qKZD4M.jpg" }
  ],

  contact: {
    email: "ngthithanhtu205@gmail.com",
    phone: "+84 346 511 614",
    links: [
      { label: "LinkedIn", url: "" }
    ]
  }
};
