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
  - "role" is what you did on that video (shown under the player). Leave it out if you are not sure.
  - "hidden: true" takes a video off the site. Delete it to show the video again.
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
    en: "Video editor based in Vietnam. For the past 7 years I've been editing corporate films, podcasts, YouTube videos and social content for clients in Vietnam, Singapore, Australia and the US. For me, editing is more than cutting. I find the story in the footage first, then shape the pace and the music around it so the whole piece flows.",
    vi: "Video editor ở Việt Nam. 7 năm qua tôi dựng phim doanh nghiệp, podcast, video YouTube và nội dung social cho khách hàng ở Việt Nam, Singapore, Úc và Mỹ. Với tôi, dựng phim không chỉ là cắt ghép. Tôi tìm câu chuyện trong footage trước, rồi chỉnh nhịp và nhạc theo câu chuyện đó để cả video liền mạch."
  },



  showreel: D("1yoI8w9OHlag_46j1SIuu3kAl9HmMHmyE"),
  portfolioPdf: D("1U70ikarKeNMkWWD6ze_KdaCyOuveB9ed"),

  about: {
    en: [
      "I take projects from raw footage to final export. That means sorting and syncing multicam, finding the story, then sound, color and graphics.",
      "I've worked with Sacombank and Vietbank, and with a few US-based YouTubers and podcasters. I'm registered as a freelance business, so invoicing is simple and you work with me directly. I work remotely and I'm used to different time zones."
    ],
    vi: [
      "Tôi nhận dự án từ footage thô cho đến file xuất cuối: sắp xếp và sync multicam, tìm câu chuyện, rồi làm âm thanh, màu và đồ họa.",
      "Tôi đã làm cho Sacombank, Vietbank và một số YouTuber, podcaster ở Mỹ. Tôi có đăng ký hộ kinh doanh nên xuất hóa đơn đơn giản, và bạn làm việc trực tiếp với tôi. Tôi làm việc từ xa và quen với chuyện lệch múi giờ."
    ]
  },

  stats: [
    { value: "7+", label: { en: "years editing", vi: "năm dựng phim" } },
    { value: "4", label: { en: "countries: Vietnam, Singapore, Australia, US", vi: "quốc gia: Việt Nam, Singapore, Úc, Mỹ" } }
  ],

  // "How I work"
  process: [
    {
      title: { en: "Brief and footage", vi: "Brief và footage" },
      text: { en: "I read the brief and script, then watch all the footage before I cut anything.", vi: "Tôi đọc brief, kịch bản, rồi xem hết footage trước khi bắt đầu dựng." }
    },
    {
      title: { en: "Rough cut", vi: "Bản dựng thô" },
      text: { en: "Story and pacing come first. For social videos I work out the opening early, because the first few seconds decide whether people keep watching.", vi: "Ưu tiên câu chuyện và nhịp trước. Với video social, tôi chốt phần mở đầu sớm vì vài giây đầu quyết định người ta có xem tiếp hay không." }
    },
    {
      title: { en: "Sound and finishing", vi: "Âm thanh và hoàn thiện" },
      text: { en: "Dialogue cleanup, music, graphics and color, plus small VFX fixes when a shot needs it.", vi: "Xử lý thoại, nhạc, đồ họa, màu, và sửa VFX nhỏ khi cảnh cần." }
    },
    {
      title: { en: "Feedback", vi: "Góp ý" },
      text: { en: "I share review links and turn notes around quickly, whether they come from the director, the producer or the client.", vi: "Tôi gửi link duyệt và sửa nhanh theo góp ý, dù từ đạo diễn, producer hay khách hàng." }
    },
    {
      title: { en: "Delivery", vi: "Bàn giao" },
      text: { en: "Exports for each platform (16:9, 9:16, with or without subtitles), on time. I keep project files organized and archived, so re-edits later are easy.", vi: "Xuất đúng định dạng từng nền tảng (16:9, 9:16, có hoặc không phụ đề), đúng hạn. Project được lưu trữ gọn gàng để sau này sửa lại cũng dễ." }
    }
  ],

  // Work experience (newest first). No dates on purpose; add "period" text if you want them.
  experience: [
    {
      when: { en: "Since 2019", vi: "Từ 2019" },
      role: { en: "Freelance Video Editor", vi: "Freelance Video Editor" },
      place: { en: "Remote", vi: "Làm việc từ xa" },
      text: {
        en: "End-to-end post-production for brands and creators in Vietnam, Australia and the US, and for Playstack LLC and Media MICE (Singapore) since 2024. Projects cover editing, sound, color and motion graphics, delivered remotely across time zones.",
        vi: "Đảm nhận trọn gói hậu kỳ cho nhiều thương hiệu và nhà sáng tạo nội dung tại Việt Nam, Úc và Mỹ, đồng thời hợp tác với Playstack LLC và Media MICE (Singapore) từ 2024. Công việc gồm dựng phim, âm thanh, chỉnh màu và motion graphics, làm việc từ xa với nhiều múi giờ."
      }
    },
    {
      when: { en: "Since 2022", vi: "Từ 2022" },
      role: { en: "Senior Video Editor, G92 Media", vi: "Senior Video Editor, G92 Media" },
      place: { en: "Saigon, Vietnam", vi: "Sài Gòn, Việt Nam" },
      text: {
        en: "Senior editor on corporate films, event coverage and digital content for major clients in Vietnam and abroad, including Sacombank, Vietbank, JLL and Kühne Logistics University (Germany). I was full-time until December 2026 and still work with G92 on a project basis.",
        vi: "Editor chính cho các dự án phim doanh nghiệp, video sự kiện và nội dung digital của nhiều khách hàng lớn trong và ngoài nước như Sacombank, Vietbank, JLL và Đại học Kühne Logistics (Đức). Tôi làm toàn thời gian đến tháng 12/2026 và hiện vẫn cộng tác với G92 theo từng dự án."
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

  tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Audition", "Claude Code"],

  categories: {
    all: { en: "All", vi: "Tất cả" },
    talking: { en: "Talking head", vi: "Talking head" },
    podcast: { en: "Podcast", vi: "Podcast" },
    reels: { en: "Reels & shorts", vi: "Reels & shorts" },
    corporate: { en: "Corporate film", vi: "Phim doanh nghiệp" },
    interview: { en: "Interviews", vi: "Phỏng vấn" },
    social: { en: "Events & social", vi: "Sự kiện & social" }
  },

  projects: [
    // Corporate film
    { title: "Scholarship Trailer (EN)", client: "Sacombank", role: { en: "Lead editor on a team, handling the picture edit, audio, sound design and color", vi: "Editor chính trong đội, phụ trách dựng hình, âm thanh, SFX và màu" }, category: "corporate", url: D("1UkNPDZAvOI43gIkUzLy7VIz3igNCkbyj"), thumb: "assets/thumbs/1UkNPDZAvOI43gIkUzLy7VIz3igNCkbyj.jpg" },
    { title: "Ươm mầm ước mơ: Scholarship Recap (Director's Cut)", client: "Sacombank", role: { en: "Lead editor and lead motion designer on a team, handling the picture edit, audio, sound design and color", vi: "Editor chính kiêm lead motion graphics trong đội, phụ trách dựng hình, âm thanh, SFX và màu" }, category: "corporate", url: D("1p9vhXMjqhSM1nUAR73NZ658C5hgHwI14"), thumb: "assets/thumbs/1p9vhXMjqhSM1nUAR73NZ658C5hgHwI14.jpg" },
    { title: "Annual Report", client: "Sacombank", role: { en: "Lead editor and lead motion designer on a team, handling the picture edit, audio, sound design and color", vi: "Editor chính kiêm lead motion graphics trong đội, phụ trách dựng hình, âm thanh, SFX và màu" }, category: "corporate", url: D("1lBDE5UOnSJQ3LynusiLuBbdUriaC3JA1"), thumb: "assets/thumbs/1lBDE5UOnSJQ3LynusiLuBbdUriaC3JA1.jpg" },
    { title: "Ex Program", client: "IAA", role: { en: "Edited start to finish, including motion graphics", vi: "Dựng trọn gói từ đầu đến cuối, gồm cả motion graphics" }, category: "corporate", url: D("1JyJQvcg62nEqCDfNZMWuZkFiA7rJ2Hs-"), thumb: "assets/thumbs/1JyJQvcg62nEqCDfNZMWuZkFiA7rJ2Hs-.jpg" },

    // Podcast
    { title: "Dock & Talk #6: Leadership with Compassion, Don Lam on Balancing Growth and Empathy", client: "Campus Saigon", role: { en: "Created the hook intro, cut the main episode in multicam from the client's script, then added motion graphics and handled the audio", vi: "Dựng hook intro, cắt multicam nội dung chính theo kịch bản của khách, làm motion graphics và xử lý âm thanh" }, category: "podcast", url: D("12Dvi9EBuRkfjSBK-N0cQieIe5A_Izmck"), thumb: "assets/thumbs/12Dvi9EBuRkfjSBK-N0cQieIe5A_Izmck.jpg" },
    { title: "Dock & Talk #4: Hai Ninh Nguyen on Human-Centric Leadership in Vietnam", client: "Campus Saigon", role: { en: "Created the hook intro, cut the main episode in multicam from the client's script, then added motion graphics and handled the audio", vi: "Dựng hook intro, cắt multicam nội dung chính theo kịch bản của khách, làm motion graphics và xử lý âm thanh" }, category: "podcast", url: "https://www.youtube.com/watch?v=9Ib9duMmCVs", thumb: "assets/thumbs/9Ib9duMmCVs.jpg" },
    { title: "Sự thật về sự nghiệp tuổi trung niên (Ep03)", client: "Tôi & Đi làm sau 30", role: { en: "Edited the intro with motion graphics, made the outro card, and handled the multicam cut and audio", vi: "Dựng intro kèm motion graphics, làm outro card, cắt multicam và xử lý âm thanh" }, category: "podcast", url: "https://www.youtube.com/watch?v=syUin6lThjE", thumb: "assets/thumbs/syUin6lThjE.jpg" },
    { title: "Skyrocket Sales & Avoid Legal Risks: Discover the Game-Changing AI Tool!", client: "Ryan Stewman · via Playstack LLC", role: { en: "Edited start to finish, from the hook intro with motion graphics to story, audio, sound design and color", vi: "Dựng trọn gói, từ hook intro kèm motion graphics, nội dung chính đến âm thanh, SFX và màu" }, category: "podcast", url: "https://www.youtube.com/watch?v=e5uR4-GGiHg", thumb: "assets/thumbs/e5uR4-GGiHg.jpg" },
    { title: "REal Talk: What's the Future of Hotel Investment in Vietnam?", client: "JLL", role: { en: "Edited start to finish, from story and multicam cut to audio and color", vi: "Dựng trọn gói, từ nội dung, cắt multicam đến âm thanh và màu" }, category: "podcast", url: D("15ljdpj6xWo9hbC5E0mIkbWAPk5AmlLuH"), thumb: "assets/thumbs/15ljdpj6xWo9hbC5E0mIkbWAPk5AmlLuH.jpg?v=2" },
    { title: "REal Talk: What Are the Key Forces Transforming Vietnam's Industrial & Logistics Market?", client: "JLL", role: { en: "Edited start to finish, from story and multicam cut to audio and color", vi: "Dựng trọn gói, từ nội dung, cắt multicam đến âm thanh và màu" }, category: "podcast", url: D("1ISjxNlNhjjNxaeQxQixm0-1HNCHEXolI"), thumb: "assets/thumbs/1ISjxNlNhjjNxaeQxQixm0-1HNCHEXolI.jpg?v=2" },

    // Talking head
    { title: "When Your Co-Founder Becomes Your Competitor", client: "YN & Associates", role: { en: "Edited start to finish, including After Effects graphics and audio", vi: "Dựng trọn gói, gồm đồ họa After Effects và xử lý âm thanh" }, category: "talking", url: D("1W-hb2uSoBHG2J1nhy49iCiUDyIlF4_9K"), thumb: "assets/thumbs/1W-hb2uSoBHG2J1nhy49iCiUDyIlF4_9K.jpg" },
    { title: "Axi Select Explained in 10 Minutes", client: "Axi Select · via Playstack LLC", role: { en: "Edited start to finish, with motion graphics built in After Effects and Claude Code, plus audio and color", vi: "Dựng trọn gói, làm motion graphics bằng After Effects kết hợp Claude Code, xử lý âm thanh và màu" }, category: "talking", url: D("1UC3G4sUvbGlWnK4jdNYhHOYfDBpHB7l0"), thumb: "assets/thumbs/1UC3G4sUvbGlWnK4jdNYhHOYfDBpHB7l0.jpg" },
    { title: "Why I Recommend Blogging to Every Law Firm (Even If It Takes Time)", client: "Jason Hennessey · via Playstack LLC", role: { en: "Edited start to finish from the client's script", vi: "Dựng trọn gói theo kịch bản của khách" }, category: "talking", url: D("1jSkkXGOgsX21_ux1RYSJoIigGnY-7Gng"), thumb: "assets/thumbs/1jSkkXGOgsX21_ux1RYSJoIigGnY-7Gng.jpg" },
    { title: "Why Every Business Owner Needs to Think Like an SEO Strategist", client: "Jason Hennessey · via Playstack LLC", role: { en: "Edited start to finish from the client's script", vi: "Dựng trọn gói theo kịch bản của khách" }, category: "talking", url: D("1a5iwFlPgpVu5MnBA9pZxDLTumPFKVsdd"), thumb: "assets/thumbs/1a5iwFlPgpVu5MnBA9pZxDLTumPFKVsdd.jpg" },
    { title: "The Ultimate Guide to Apple Notes: 32 Features to Streamline Your Day", client: "Mike Dee · via Playstack LLC", role: { en: "Edited start to finish from the client's script", vi: "Dựng trọn gói theo kịch bản của khách" }, category: "talking", url: D("1XjasqKElaVeLW5AF8RqRTj2-OR0J67Ea"), thumb: "assets/thumbs/1XjasqKElaVeLW5AF8RqRTj2-OR0J67Ea.jpg" },
    { title: "3 Notion Alternatives to Simplify Your Digital Life", client: "Mike Dee · via Playstack LLC", role: { en: "Edited start to finish from the client's script", vi: "Dựng trọn gói theo kịch bản của khách" }, category: "talking", url: D("1BEl4G7XsLKBlbumaZxd5zGMHxiVeXDKP"), thumb: "assets/thumbs/1BEl4G7XsLKBlbumaZxd5zGMHxiVeXDKP.jpg?v=2" },
    { title: "These Two Writing Exercises Changed How I Write (From Ursula K. Le Guin)", client: "ProWritingAid", role: { en: "Edited start to finish", vi: "Dựng trọn gói từ đầu đến cuối" }, category: "talking", url: D("1jzMA-6OoQQrvRKA1750mkNJarLys4oQX"), thumb: "assets/thumbs/1jzMA-6OoQQrvRKA1750mkNJarLys4oQX.jpg?v=2" },

    // MICE — Interviews
    { title: { en: "SwissPhob IOL: Interview at ExCeL London", vi: "SwissPhob IOL: Phỏng vấn tại ExCeL London" }, client: "Appasamy", role: { en: "Handled the visuals for the agency's editorial team: B-roll, reframing and template-based motion graphics, plus audio, sound design and color", vi: "Phụ trách phần hình cho team editorial của agency: chèn B-roll, reframe và motion graphics theo template, kèm xử lý âm thanh, SFX và màu" }, hidden: true, category: "interview", url: D("1G74VO9miSdh_xqy1GnFecu9wf4KTY6Aq") },
    { title: "Turning Data Into Daily Practice", client: "Dr. Obeda Kailani & Dr. Ahmed Elshinnawi", role: { en: "Handled the visuals for the agency's editorial team: B-roll, reframing and template-based motion graphics, plus audio, sound design and color", vi: "Phụ trách phần hình cho team editorial của agency: chèn B-roll, reframe và motion graphics theo template, kèm xử lý âm thanh, SFX và màu" }, hidden: true, category: "interview", url: D("1pZ_Ib2lPloZ4x7kSNA9B6u7RKjW5J_-l"), thumb: "assets/thumbs/1pZ_Ib2lPloZ4x7kSNA9B6u7RKjW5J_-l.jpg" },
    { title: "Presbyopia in Focus: Patient Profiling & IOL Selection", client: "Drs. Francesco Carones & Andrea Janeková", role: { en: "Handled the visuals for the agency's editorial team: B-roll, reframing and template-based motion graphics, plus audio, sound design and color", vi: "Phụ trách phần hình cho team editorial của agency: chèn B-roll, reframe và motion graphics theo template, kèm xử lý âm thanh, SFX và màu" }, hidden: true, category: "interview", url: D("1N6_qQeQ4uSSEObPn4xTv5OHhmaXA7NGA"), thumb: "assets/thumbs/1N6_qQeQ4uSSEObPn4xTv5OHhmaXA7NGA.jpg" },
    { title: "Interventional Glaucoma: Future Mainstream Treatment", client: "Glaukos · Dr. Jasper Wong", role: { en: "Handled the visuals for the agency's editorial team: B-roll, reframing and template-based motion graphics, plus audio, sound design and color", vi: "Phụ trách phần hình cho team editorial của agency: chèn B-roll, reframe và motion graphics theo template, kèm xử lý âm thanh, SFX và màu" }, hidden: true, category: "interview", url: D("1vVATTmzx26T7G492sPPuhipONq2IZKLy") },

    // Event highlight + Social media shorts
    { title: { en: "Best Friend Turned Competitor", vi: "Bạn thân thành đối thủ" }, client: "YN & Associates", role: { en: "Edited start to finish, including After Effects graphics and audio", vi: "Dựng trọn gói, gồm đồ họa After Effects và xử lý âm thanh" }, category: "reels", vertical: true, url: D("1VNJoDj98DxCAz-io6_bqQOvyKnukU35O"), thumb: "assets/thumbs/1VNJoDj98DxCAz-io6_bqQOvyKnukU35O.jpg" },
    { title: { en: "Expert Interview Sizzle Reel at AOC 2026, Da Nang", vi: "Sizzle reel phỏng vấn chuyên gia tại AOC 2026, Đà Nẵng" }, client: "HOYA Vision Care", role: { en: "Handled all visuals, audio, sound design and color on the editorial team's cut, using motion graphics supplied by the agency", vi: "Phụ trách toàn bộ phần hình, âm thanh, SFX và màu trên bản cắt nội dung của team editorial, dùng motion graphics do agency cung cấp" }, hidden: true, category: "social", url: D("1f8zByNLBNlciN6htXHlpubx6dujLxl8v") },
    { title: { en: "MiYOSMART Case Study Contest at AOC 2026, Da Nang", vi: "Cuộc thi MiYOSMART Case Study tại AOC 2026, Đà Nẵng" }, client: "HOYA Vision Care", role: { en: "Handled all visuals, audio, sound design and color on the editorial team's cut, using motion graphics supplied by the agency", vi: "Phụ trách toàn bộ phần hình, âm thanh, SFX và màu trên bản cắt nội dung của team editorial, dùng motion graphics do agency cung cấp" }, hidden: true, category: "social", url: D("1TAjoHxRAU7sGUDMNSIuZorlHIPI_3Ae3") },
    { title: "What is Axi Select?", client: "Axi Select · via Playstack LLC", role: { en: "Vertical version of my 16:9 edit, reframed with AI", vi: "Bản dọc từ bản ngang tôi dựng, reframe bằng AI" }, category: "reels", vertical: true, url: D("1W-PeCNr4BRKakKcuouzQB74Cn2Ik0OA8"), thumb: "assets/thumbs/1W-PeCNr4BRKakKcuouzQB74Cn2Ik0OA8.jpg" },
    { title: { en: "11 Words, 1.8 Billion VND Lost", vi: "11 chữ = 1,8 tỷ?" }, client: "YN & Associates", role: { en: "Edited start to finish, including After Effects graphics and audio", vi: "Dựng trọn gói, gồm đồ họa After Effects và xử lý âm thanh" }, category: "reels", vertical: true, url: D("1Z9I3uBO_MlqoUFf1vgZkU3yg3RT9MLFF"), thumb: "assets/thumbs/1Z9I3uBO_MlqoUFf1vgZkU3yg3RT9MLFF.jpg" },
    { title: "SVR Topialyse Gel Lavant", client: "Laboratoire SVR Vietnam", role: { en: "Edited start to finish", vi: "Dựng trọn gói từ đầu đến cuối" }, category: "reels", vertical: true, url: D("1-2zuv1Bz0Rv3nfoLFYPrChnFhStFAkuQ"), thumb: "assets/thumbs/1-2zuv1Bz0Rv3nfoLFYPrChnFhStFAkuQ.jpg" },
    { title: { en: "How Podcasts Build Brand Trust", vi: "Podcast xây niềm tin cho thương hiệu" }, client: "Podcast 101", role: { en: "Edited start to finish", vi: "Dựng trọn gói từ đầu đến cuối" }, category: "reels", vertical: true, url: D("1JU7JkaR69qQAkOoLrxmhVk3U6W7XjG3n"), thumb: "assets/thumbs/1JU7JkaR69qQAkOoLrxmhVk3U6W7XjG3n.jpg" },
    { title: { en: "One Podcast a Week for Two Years", vi: "Mỗi tuần một podcast, trong 2 năm" }, client: "Podcast 101", role: { en: "Edited start to finish", vi: "Dựng trọn gói từ đầu đến cuối" }, category: "reels", vertical: true, url: D("1WtWttvdJgE7Zgfmwa8BGVscUWQ7CtNpt"), thumb: "assets/thumbs/1WtWttvdJgE7Zgfmwa8BGVscUWQ7CtNpt.jpg" },
    { title: { en: "Is a 100M VND Company Film a Waste?", vi: "Phim 100 triệu: phí hay không?" }, client: "G92 Media", role: { en: "Edited start to finish", vi: "Dựng trọn gói từ đầu đến cuối" }, category: "reels", vertical: true, url: D("1CYSG76e8zDusm7P7YogmRw8d35qKZD4M"), thumb: "assets/thumbs/1CYSG76e8zDusm7P7YogmRw8d35qKZD4M.jpg" }
  ],

  contact: {
    email: "ngthithanhtu205@gmail.com",
    phone: "+84 346 511 614",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/tu-nguyen-2a117810a" }
    ]
  }
};
