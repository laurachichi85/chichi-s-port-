/* Chuyến tàu liên hành tinh — bản thử (tiếng Việt).
   Trang kéo ngang: vé → lịch trình → 4 hành tinh (mỗi hành tinh có các tiểu hành tinh bấm vào được) → trạm cuối.
   Mèo con lớn dần qua mỗi hành tinh, và đổi cảm xúc theo từng câu chuyện. Toàn bộ chữ nằm trong DATA. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const two = (n) => String(n).padStart(2, "0");

  /* ================= nội dung ================= */
  const DATA = {
    ticket: {
      head: "Vé du hành liên hành tinh",
      no: "KC · 2004",
      fields: [
        ["Hành khách", "Kim Chi · 阮金芝"],
        ["Loài", "Mèo con, sinh năm 2004"],
        ["Từ", "Hành tinh Nam Định"],
        ["Đến", "Thạc sĩ · Trung Quốc"],
        ["Hạng vé", "Ngôn ngữ · Truyền thông · Giáo dục"],
        ["Đang là", "Cử nhân Ngôn ngữ Trung Quốc, ĐH Hà Nội (2026)"]
      ],
      traitsLabel: "Đặc điểm nhận dạng",
      traits: [["敏", "Nhạy với ngôn từ"], ["真", "Không tin vội"], ["心", "Trái tim ấm, cái đầu tỉnh"], ["恒", "Bền bỉ và kỷ luật"]],
      bagLabel: "Hành lý mang theo",
      bags: [["真", "Sự thật"], ["人", "Con người"], ["文", "Văn hoá"], ["桥", "Nhịp cầu"]],
      stub: "Cuống vé",
      stubHint: "xé để lên tàu",
      boarded: "Đã lên tàu",
      say: "Xin chào, tôi là Kim Chi. Tôi có một tấm vé, và bốn hành tinh muốn kể cho bạn nghe."
    },
    board: {
      title: "Lịch trình chuyến bay",
      cols: ["Điểm đến", "Chặng", "Bạn sẽ thấy", "Trạng thái"],
      missionLabel: "Nhiệm vụ của chuyến bay",
      mission: "Khi không rõ ai đang nói, là một người thật, một bài quảng cáo hay một AI, thì người đọc và người học đặt niềm tin vào đâu?",
      missionSub: "Hai hướng nghiên cứu: Truyền thông văn hoá · Giáo dục tiếng Trung",
      doneLabel: "Hành trang đã có",
      done: [
        ["~6 năm", "học tiếng Trung · HSK6 251"],
        ["5", "công trình nghiên cứu · 2 bài tạp chí"],
        ["10.000", "thành viên cộng đồng Trạm Hán ngữ"],
        ["2021", "năm bắt đầu đứng lớp"]
      ]
    },
    planets: [
      {
        mark: "起", key: "Gốc Rễ", name: "Hành tinh Gốc Rễ", line: "Nơi lời nói lần đầu làm tôi đau, và nơi tôi học cách đứng dậy.",
        status: "Đã cập bến", color: "#a8cdf2", size: 0.72, mood: "curious", land: "home",
        asteroids: [
          { title: "Nơi tôi lớn lên", when: "Nam Định · 2004 – 2019", mood: "happy",
            body: "Tôi lớn lên ở Nam Định (nay thuộc Ninh Bình), vùng đất của di sản nhà Trần và truyền thống Hán học. Nhà tôi dạy ba điều: tử tế, biết ơn, chăm chỉ. Từ lớp 6, tôi học chuyên Anh, và lần đầu tin rằng mình giỏi một điều gì đó.",
            lesson: "Từ nhỏ, tôi đã quen để ý đến cảm xúc của người khác." },
          { title: "Những năm lặng im", when: "Lớp 7 – lớp 11 · 2017 – 2021", mood: "sad",
            body: "Từ cuối lớp 7 đến hết lớp 11, tôi đi qua những năm bị bạo lực ngôn từ ở trường. Tôi thu mình lại và nghi ngờ chính mình. Rồi tôi bắt đầu quan sát: một lời nói lan đi thế nào, và vì sao người ta tin nó.",
            lesson: "Sự nhạy cảm từng khiến tôi đau dần trở thành khả năng quan sát." },
          { title: "Đứng dậy bằng con chữ", when: "Hà Nội · 2019 – 2021", mood: "determined",
            body: "Lên Hà Nội học cấp 3, tôi chọn dùng lời nói theo hướng ngược lại: viết để giúp người khác.",
            list: ["Firest (2019 – 2020): viết nội dung, đưa trang dự án lên 20.000 người theo dõi, gây quỹ cho trẻ em khó khăn.",
                   "Libra (2021): làm nội dung và PR, quyên khoảng 80 triệu đồng xây trường cho trẻ em vùng cao."],
            wins: ["20.000 người theo dõi", "80 triệu đồng gây quỹ"],
            lesson: "Lần đầu tiên, tôi dùng chính con chữ để làm một điều tốt." },
          { title: "Cây hợp hoan", when: "Hè 2021", mood: "moved",
            body: "Thứ giữ tôi lại với tiếng Trung là 《我与地坛》 của 史铁生: một người ngồi xe lăn chọn lặng lẽ quan sát cuộc đời thay vì gục ngã. Đọc ông trong những ngày tối nhất, tôi hiểu rằng học hỏi là được sinh ra lần nữa. Ngay sau khi đạt IELTS 7.0, tôi rẽ hướng: học tiếng Trung mỗi ngày 4–6 tiếng.",
            wins: ["IELTS 7.0"],
            lesson: "Ngôn từ từng làm tôi đau, giờ kéo tôi trở lại. Lần này, tôi tự chọn thứ ngôn ngữ mình muốn học." }
        ]
      },
      {
        mark: "承", key: "Học Tập", name: "Hành tinh Học Tập", line: "Bốn năm Biên – Phiên dịch: học để hiểu đúng một lời nói.",
        status: "Đã cập bến", color: "#c8b5ec", size: 0.9, mood: "happy", land: "study",
        asteroids: [
          { title: "“很有意思”", when: "Đại học Hà Nội · 2022", mood: "shocked",
            body: "Mới học, tôi khen một người bạn “很有意思”, tưởng là “ý tứ” theo nghĩa Hán Việt, hoá ra lại là “thú vị”. Thêm “对你” thì thành “có cảm tình với bạn”, còn “意思意思” lại là chuyện quà cáp.",
            lesson: "Nghĩa của một lời nói nằm ở ngữ cảnh và văn hoá. Người Việt học tiếng Trung dễ tự tin nhầm, vì tưởng vốn Hán Việt đã đủ." },
          { title: "Chữ 水", when: "2023 – 2024", mood: "curious",
            body: "Tôi làm trưởng nhóm đề tài nghiên cứu đầu tiên: giải mã giá trị văn hoá Trung Hoa qua các từ ngữ chứa chữ 水, và đối chiếu với tiếng Việt.",
            wins: ["Trưởng nhóm 3 người", "Kỷ yếu khoa"],
            lesson: "Mỗi chữ mang theo cả một nền văn hoá." },
          { title: "Đường lên HSK6", when: "2024 – 2026", mood: "determined",
            body: "Tôi giành học bổng một học kỳ học trực tuyến chương trình HSK6 của Đại học Giao thông Tây An, đạt HSK6 năm 2025, rồi tiếp tục thi lại để nâng điểm.",
            wins: ["HSK6 236 → 251", "HSKK cao cấp 72", "Học bổng ĐH Giao thông Tây An"],
            lesson: "Trượt thì làm lại, và làm tốt hơn." },
          { title: "Dịch lại cuốn sách đã cứu mình", when: "2025", mood: "moved",
            body: "Tôi dịch 《我与地坛》, chính cuốn sách từng kéo tôi dậy, để dự Cuộc thi Dịch văn học Trung – Việt lần thứ nhất, cùng hơn 2.000 thí sinh.",
            wins: ["Giấy chứng nhận cuộc thi", "Tổng Lãnh sự quán Trung Quốc tại TP.HCM & Chibooks tổ chức"],
            lesson: "Có những cuốn sách mình đọc hai lần: một lần để được cứu, một lần để trao lại." },
          { title: "Nghiên cứu & công bố", when: "2025 – 2026", mood: "proud",
            body: "Từ khoá luận đến tạp chí, tôi theo đuổi một mạch: ngôn ngữ, truyền thông và niềm tin.",
            list: ["Tác giả chính: tác động của truyền thông số tới xuất khẩu hàng hoá văn hoá ASEAN+3 (Tạp chí Kinh tế - Tài chính).",
                   "Tác giả thứ hai: sở hữu trí tuệ, truyền thông số và tăng trưởng ASEAN+3 (Tạp chí Kinh tế - Tài chính).",
                   "Tác giả thứ hai: bài tổng quan về nội dung do AI tạo ra và niềm tin người tiêu dùng (chờ đăng).",
                   "Đồng tác giả: hình ảnh 旗袍 và áo dài trên mạng xã hội.",
                   "Khoá luận: thuật ngữ logistics trên báo Trung – Việt."],
            wins: ["5 công trình", "2 bài tạp chí"],
            lesson: "Ngôn ngữ không chỉ chở thông tin, mà còn kiến tạo ý nghĩa." },
          { title: "Ngày tốt nghiệp", when: "2026", mood: "happy",
            body: "Cử nhân Ngôn ngữ Trung Quốc (Biên – Phiên dịch), Đại học Hà Nội. Bên cạnh đó là chương trình tiếng Pháp B1 và Chứng chỉ Nghiệp vụ Báo chí.",
            wins: ["GPA 3.38/4.0", "Tiếng Pháp B1", "Nghiệp vụ Báo chí"],
            lesson: "Bốn năm học để hiểu đúng một lời nói." }
        ]
      },
      {
        mark: "轉", key: "Công Việc", name: "Hành tinh Công Việc", line: "Đứng lớp, phiên dịch, xây cộng đồng: những nơi tôi trao lại.",
        status: "Đang ở đây", color: "#f2b5d4", size: 1.08, mood: "proud", land: "work",
        asteroids: [
          { title: "Đứng lớp", when: "2021 – nay", mood: "proud",
            body: "Người từng thu mình giờ đứng lớp mỗi tuần.",
            list: ["Từ 2021: gia sư HSK 1–5, tiếng Anh, và tiếng Việt cho người nước ngoài.",
                   "2022: giáo viên, trợ giảng ở Oxbridge Education.",
                   "2025: dạy HSK 1–3 ở Trung tâm Gia Minh, tự xây giáo trình."],
            lesson: "Đứng lớp cho tôi thấy học viên Việt Nam hay sai ở đâu, và họ học từ những nguồn nào." },
          { title: "Lên sân khấu", when: "2024", mood: "happy",
            body: "Tôi diễn vở Cinderella bằng tiếng Trung, và cả đội đoạt giải Khuyến khích Cuộc thi Kịch nói tiếng Trung mùa 2.",
            wins: ["Giải Khuyến khích"],
            lesson: "Cô bé từng sợ bị nhìn giờ dám đứng giữa sân khấu." },
          { title: "Người đứng giữa hai bờ", when: "2021 – 2026", mood: "determined",
            body: "Tôi dịch từ báo cáo y tế, phụ đề phim đến hợp đồng, rồi phiên dịch Trung – Anh – Việt ở triển lãm, nhà máy và cho một công ty phim ngắn AI. Đầu năm 2026, tôi làm phiên dịch toàn thời gian cho một công ty đối tác Trung Quốc.",
            wins: ["Phiên dịch Trung – Anh – Việt", "Kính, xây dựng, y tế, mỹ phẩm, phim ngắn AI…"],
            lesson: "Đứng giữa bàn đàm phán, tôi thấy một câu dịch lệch có thể đổi cả một thương vụ." },
          { title: "Trạm Hán ngữ", when: "2024 – 2025", mood: "moved",
            body: "Tôi từng thiếu một nơi an toàn để lên tiếng, nên tôi xây một nơi như thế: cộng đồng văn hoá và học tiếng Trung, nơi người học hỏi mà không sợ bị cười.",
            wins: ["0 → gần 10.000 thành viên"],
            lesson: "Đó là cách tôi trả ơn những điều đã nâng tôi dậy." },
          { title: "Kể chuyện trên mạng", when: "2026 – nay", mood: "happy",
            body: "Tôi chia sẻ động lực học, mẹo ôn thi và cả hành trình săn học bổng trên TikTok; dịch, biên tập nội dung về văn hoá Trung Hoa cho Mộng Trung Hoa; làm chiến lược nội dung cho Gloweb, kể những chuyện tình xuyên văn hoá.",
            wins: ["5.000+ người theo dõi TikTok trong 7 tháng"],
            lesson: "Một câu chuyện được kể đúng có thể làm ai đó bớt cô đơn." },
          { title: "Văn phòng toàn thời gian", when: "2026", mood: "embarrassed",
            body: "Ở RR Donnelley, tôi quản lý trọn chu trình đơn hàng, từ nhà cung cấp, chứng từ, thông quan đến giao hàng, và làm đầu mối với khách hàng lớn. Ban ngày đi làm, buổi tối viết nghiên cứu.",
            wins: ["Account Executive – CSR"],
            lesson: "Bận rộn không phải lý do để dừng lại." }
        ]
      },
      {
        mark: "結", key: "Phía Trước", name: "Hành tinh Phía Trước", line: "Một lá thư không đỗ, một câu hỏi rõ hơn, và con đường phía trước.",
        status: "Sắp tới", color: "#f8c9a6", size: 1.26, mood: "determined", land: "future",
        asteroids: [
          { title: "Một lá thư không đỗ", when: "2026", mood: "shocked",
            body: "Lần đầu nộp hồ sơ ngành Truyền thông quốc tế ở Đại học Nhân dân Trung Quốc, tôi không đỗ. Tôi đọc lại kế hoạch của chính mình như cách rà một nguồn tin, và thấy nó nói nhiều về con người tôi muốn trở thành, nhưng chưa trả lời được câu hỏi quan trọng nhất.",
            table: [["", "Năm ngoái", "Năm nay"],
                    ["Học để làm gì?", "Làm “cầu nối văn hoá”", "Trả lời một câu hỏi cụ thể về niềm tin"],
                    ["Tạo ra gì?", "Thúc đẩy hiểu biết hai nước", "Bộ hướng dẫn gắn nhãn và ghi nguồn"],
                    ["Cho ai?", "“Nhân dân hai nước”", "Biên tập viên, giáo viên, người học Việt Nam"]],
            lesson: "Lý tưởng thì vẫn vậy; điều tôi đổi là cách làm." },
          { title: "Đứng dậy lần nữa", when: "2026", mood: "determined",
            body: "Những tháng sau đó, tôi vừa đi làm toàn thời gian vừa viết nghiên cứu, thi lại HSK và mở kênh TikTok để kể công khai hành trình săn học bổng.",
            wins: ["2 bài Tạp chí Kinh tế - Tài chính", "HSK6 236 → 251"],
            lesson: "Một lá thư không đỗ không phải là dấu chấm hết." },
          { title: "Khi không rõ ai đang nói", when: "2025 – 2026", mood: "angry",
            body: "Ba phát hiện đến gần như cùng lúc, ở ba nơi tôi đang đứng.",
            list: ["Lớp học: trong gần 100 tập podcast luyện nghe, hơn 60 tập sai pinyin, đúng những lỗi học viên sẽ nhại theo.",
                   "Báo chí: nhiều bài PR được trình bày như tin tức, mỗi nước “ngụy trang” một kiểu.",
                   "AI: nhân vật AI 方桃子 quảng cáo kính áp tròng rồi bị gỡ, vì khán giả cho rằng AI không thể có trải nghiệm thật."],
            lesson: "Câu chuyện từng làm tôi đau đang lặp lại ở quy mô lớn hơn, và giờ tôi có công cụ để nghiên cứu nó." },
          { title: "Hai hướng, một câu hỏi", when: "Hướng nghiên cứu", mood: "curious",
            body: "Nghề báo dạy tôi rằng ghi rõ nguồn giúp người đọc tự điều chỉnh niềm tin. Tôi muốn kiểm chứng điều đó trong thời đại AI, ở toà soạn và trong lớp học.",
            dirs: [["Truyền thông văn hoá", "智能传播背景下中越网络新闻原生广告的跨文化对比研究", "Quảng cáo trên báo mạng Trung – Việt “ngụy trang” thành tin tức ra sao, và nhãn AI thay đổi niềm tin của độc giả Việt Nam thế nào?"],
                   ["Giáo dục tiếng Trung", "AI生成中文教学视听内容的来源标注对越南汉语学习者信任、纠错与学习效果的影响研究", "Khi nội dung dạy tiếng Trung có lỗi, nhãn AI giúp người học bắt được lỗi, hay khiến họ nghi ngờ mọi thứ?"]],
            lesson: "Hai hướng, cùng một đích: một bộ hướng dẫn gắn nhãn và ghi nguồn, dùng được ngay." },
          { title: "Hành tinh tiếp theo", when: "Phía trước", mood: "proud",
            body: "Học thạc sĩ ở Trung Quốc, rồi làm việc 1–2 năm trong ngành truyền thông số hoặc nội dung giáo dục để hiểu ngành từ bên trong. Sau đó về Việt Nam, đưa bộ hướng dẫn vào toà soạn, trung tâm và cộng đồng học tiếng Trung, và tiếp tục dạy học. Khi đủ trải nghiệm, tôi sẽ học lên tiến sĩ.",
            lesson: "Sự thấu hiểu giữa hai nước bắt đầu từ những lời người ta nghe mỗi ngày, và tôi muốn những lời ấy đáng tin hơn." }
        ]
      }
    ],
    end: {
      title: "Trạm cuối",
      quote: "Ngôn từ từng làm tôi đau, rồi chữa lành cho tôi. Giờ tôi mong mỗi người đọc, người học đều biết mình đang nghe điều gì, và điều ấy có thật sự đúng đắn.",
      sign: "with love, Kim Chi",
      wheelTitle: "Vòng quay lời chúc",
      wheelBtn: "Quay",
      wishes: [
        "Chúc bạn luôn được nghe những lời tử tế.",
        "Chúc bạn đủ dũng cảm để đổi hướng, và đủ bền bỉ để đi tiếp.",
        "Chúc bạn tìm được một nơi an toàn để lên tiếng.",
        "Chúc mọi lá thư bạn đang chờ đều mang tin vui.",
        "Chúc bạn học được một điều mới mỗi ngày, như được sinh ra lần nữa.",
        "Chúc bạn luôn biết mình đang nghe điều gì.",
        "Chúc chuyến du hành của bạn thật đẹp, dù hành tinh tiếp theo là đâu.",
        "Chúc hôm nay có ai đó ôm bạn một cái thật chặt."
      ],
      bookTitle: "Sổ lưu bút",
      bookNote: "Bản thử: lời nhắn chỉ lưu trên máy của bạn.",
      namePh: "Tên của bạn",
      msgPh: "Để lại một lời nhắn cho Kim Chi…",
      send: "Gửi lời nhắn",
      seed: { name: "Kim Chi", msg: "Cảm ơn bạn đã đi cùng tôi hết chuyến bay này. Hẹn gặp ở hành tinh tiếp theo!" }
    }
  };

  /* ================= hình vẽ ================= */
  // mèo con: một dáng vẽ, khuôn mặt đổi theo cảm xúc
  const FACES = {
    calm:       { eyes: "dot", mouth: "w" },
    happy:      { eyes: "arc", mouth: "big", extra: ["blush"] },
    sad:        { eyes: "dot", brows: "sad", mouth: "frown", extra: ["tears"] },
    shocked:    { eyes: "big", mouth: "o", extra: ["lines", "sweat"] },
    angry:      { eyes: "dot", brows: "angry", mouth: "flat", extra: ["vein"] },
    determined: { eyes: "dot", brows: "firm", mouth: "set", extra: ["fire"] },
    proud:      { eyes: "arc", mouth: "w", extra: ["blush", "spark"] },
    curious:    { eyes: "dot", mouth: "w", extra: ["ask"] },
    moved:      { eyes: "arc", mouth: "w", extra: ["blush", "tear"] },
    embarrassed:{ eyes: "dot", mouth: "flat", extra: ["blush", "sweat"] }
  };
  const MOOD_NAME = { calm: "bình yên", happy: "vui", sad: "buồn", shocked: "sốc", angry: "giận", determined: "quyết tâm",
    proud: "tự hào", curious: "tò mò", moved: "xúc động", embarrassed: "ngượng" };

  function kittenInner(mood = "calm") {
    const f = FACES[mood] || FACES.calm, ex = f.extra || [];
    const L = (d) => `<path class="kl" d="${d}"/>`;
    let s = `<circle class="kl helmet" cx="32" cy="30" r="23"/>
      ${L("M17 33 Q16 23 20 19 L19 9 L28 15 Q32 14 36 15 L45 9 L44 19 Q48 23 47 33 Q46 43 32 44 Q18 43 17 33 Z")}
      ${L("M24 44 Q19 56 24 62 L40 62 Q45 56 40 44")}${L("M41 59 Q54 60 53 47 Q52 42 48 43")}
      ${L("M14 31 L22 32 M14 35 L22 34.5 M50 31 L42 32 M50 35 L42 34.5")}`;
    if (f.eyes === "dot") s += `<circle class="kf" cx="26.5" cy="29" r="1.9"/><circle class="kf" cx="37.5" cy="29" r="1.9"/>`;
    if (f.eyes === "arc") s += L("M24 30 Q26.5 26.8 29 30 M35 30 Q37.5 26.8 40 30");
    if (f.eyes === "big") s += `<circle class="kl" cx="26.5" cy="28.5" r="3.3"/><circle class="kl" cx="37.5" cy="28.5" r="3.3"/><circle class="kf" cx="26.5" cy="28.5" r="1"/><circle class="kf" cx="37.5" cy="28.5" r="1"/>`;
    if (f.brows === "sad") s += L("M23 25.5 L29 23.6 M41 25.5 L35 23.6");
    if (f.brows === "angry") s += L("M23 23.4 L29.5 26 M41 23.4 L34.5 26");
    if (f.brows === "firm") s += L("M23.5 24.4 L29.5 25.6 M40.5 24.4 L34.5 25.6");
    s += `<path class="kf" d="M30.6 32.6 L33.4 32.6 L32 34.2 Z"/>`;
    const M = { w: "M29 36 Q32 38.5 32 35.5 Q32 38.5 35 36", big: "M28 35.6 Q32 41.5 36 35.6 Z", frown: "M29 38.6 Q32 36 35 38.6",
      flat: "M29.5 37.2 L34.5 37.2", set: "M29.5 37 Q32 38.2 34.5 37" };
    if (f.mouth === "o") s += `<ellipse class="kl" cx="32" cy="37.8" rx="1.8" ry="2.3"/>`;
    else s += `<path class="kl${f.mouth === "big" ? " fillm" : ""}" d="${M[f.mouth]}"/>`;
    if (ex.includes("blush")) s += `<ellipse class="blush" cx="22" cy="34.5" rx="3" ry="1.6"/><ellipse class="blush" cx="42" cy="34.5" rx="3" ry="1.6"/>`;
    if (ex.includes("tears")) s += `<path class="tear" d="M24.5 31.5 Q22.6 35.5 24.5 36.8 Q26.4 35.5 24.5 31.5 Z"/><path class="tear" d="M39.5 31.5 Q37.6 35.5 39.5 36.8 Q41.4 35.5 39.5 31.5 Z"/>`;
    if (ex.includes("tear")) s += `<path class="tear" d="M40 31.5 Q38.4 35 40 36.2 Q41.6 35 40 31.5 Z"/>`;
    if (ex.includes("lines")) s += `<path class="fx" d="M8 12 L13 16 M32 1 L32 6 M56 12 L51 16"/>`;
    if (ex.includes("sweat")) s += `<path class="tear" d="M47 17 Q45 21 47 22.4 Q49 21 47 17 Z"/>`;
    if (ex.includes("vein")) s += `<path class="vein" d="M48 9 L50.5 12 M55 9 L52.5 12 M48 16 L50.5 13 M55 16 L52.5 13"/>`;
    if (ex.includes("spark")) s += `<path class="fx" d="M54 6 L55.4 10 L59.4 11.4 L55.4 12.8 L54 16.8 L52.6 12.8 L48.6 11.4 L52.6 10 Z"/>`;
    if (ex.includes("fire")) s += `<path class="fx" d="M52 16 Q48 10 53 5 Q53 10 56 10 Q58 14 55 17 Q53 18 52 16 Z"/>`;
    if (ex.includes("ask")) s += `<path class="fx" d="M50 8 Q50 3 55 3 Q60 3 60 8 Q60 11 55 12.5 L55 15"/><circle class="kf" cx="55" cy="18.2" r="1"/>`;
    return s;
  }
  const kitten = (mood, cls = "") => `<svg class="kitten ${cls}" viewBox="-2 -2 68 72" aria-hidden="true">${kittenInner(mood)}</svg>`;

  // tàu vũ trụ (mũi bên phải), cửa sổ chừa chỗ cho mèo
  const ship = (withCat) => `<svg class="ship" viewBox="-14 0 100 60" aria-hidden="true">
    <path class="flame" d="M6 24 Q-12 30 6 36 Q-2 30 6 24 Z"/>
    <path class="sl" d="M6 30 Q20 11 54 20 Q70 25 78 30 Q70 35 54 40 Q20 49 6 30 Z"/>
    <path class="sl" d="M20 17 L12 4 L30 14 M20 43 L12 56 L30 46"/>
    <circle class="sl win" cx="50" cy="30" r="8.5"/>
    ${withCat ? `<g class="cat-in" transform="translate(42.2 21.6) scale(.25)">${kittenInner("happy")}</g>` : ""}
    <path class="sl" d="M24 30 L36 30"/></svg>`;

  // mặt đất của từng hành tinh (đường cong chân trời + vài đồ vật)
  function land(p) {
    const y = (x) => 330 - 200 * (x / 1400) * (1 - x / 1400);
    const at = (x, d) => `<g transform="translate(${x} ${y(x).toFixed(1)})">${d}</g>`;
    const O = {
      home: at(430, `<path class="ll" d="M-30 0 L-30 -46 L0 -72 L30 -46 L30 0 M-8 0 L-8 -22 L8 -22 L8 0"/>`) +
            at(960, `<path class="ll" d="M0 0 L0 -50 M0 -34 L-14 -46 M0 -40 L12 -52"/><path class="ll" d="M-30 -56 Q-40 -82 -14 -88 Q-4 -110 18 -96 Q42 -98 36 -72 Q46 -54 22 -52 Q4 -44 -12 -52 Q-34 -46 -30 -56 Z"/>`),
      study: at(420, `<path class="ll" d="M-46 0 L46 0 L46 -14 L-46 -14 Z M-40 -14 L38 -14 L38 -28 L-40 -28 Z M-34 -28 L42 -28 L42 -42 L-34 -42 Z"/>`) +
             at(980, `<path class="ll" d="M0 0 L0 -70 Q0 -84 14 -84 L30 -84 M30 -84 L18 -66 L42 -66 Z"/><path class="ll glow" d="M30 -60 L30 -50"/>`),
      work: at(420, `<path class="ll" d="M-26 0 L-18 -58 L18 -58 L26 0 M-34 -58 L34 -58"/><path class="ll" d="M30 -96 Q30 -112 50 -112 L86 -112 Q104 -112 104 -96 Q104 -80 86 -80 L60 -80 L46 -68 L50 -80 Q30 -82 30 -96 Z"/>`) +
            at(990, `<path class="ll" d="M-50 0 Q0 -90 50 0 M-30 0 L-30 -36 M0 0 L0 -46 M30 0 L30 -36"/>`),
      future: at(440, `<path class="ll" d="M0 0 L0 -96 M0 -96 L44 -84 L0 -70"/>`) +
              at(970, `<path class="ll" d="M-24 0 L0 -34 L24 0 M0 -34 L-10 -60 L40 -82 L48 -66 L4 -44 Z"/><path class="ll glow" d="M70 -120 L70 -108 M64 -114 L76 -114"/>`)
    };
    const k = 120 * p.size, kx = 700 - k / 2, ky = y(700) - k * 1.02;
    return `<svg class="land" viewBox="0 0 1400 500" preserveAspectRatio="xMidYMax slice" style="--pc:${p.color}" aria-hidden="true">
      <path class="ground" d="M0 500 L0 330 Q700 130 1400 330 L1400 500 Z"/>
      <path class="ll horizon" d="M0 330 Q700 130 1400 330"/>
      <path class="ll faint" d="M180 400 Q700 250 1220 400 M90 460 Q700 330 1310 460"/>
      <circle class="ll faint" cx="320" cy="440" r="14"/><circle class="ll faint" cx="1100" cy="420" r="9"/><circle class="ll faint" cx="760" cy="410" r="6"/>
      ${O[p.land] || ""}
      <svg class="kitten planet-cat" x="${kx}" y="${ky}" width="${k}" height="${k * 1.06}" viewBox="-2 -2 68 72">${kittenInner(p.mood)}</svg>
    </svg>`;
  }

  /* ================= dựng trang ================= */
  const track = document.getElementById("track");
  const T = DATA.ticket, B = DATA.board, E = DATA.end;
  const pages = [];
  const page = (id, cls, html, label) => { pages.push({ id, label }); return `<section class="page ${cls}" id="${id}" aria-label="${esc(label)}">${html}</section>`; };

  let html = "";
  // 1 · sân ga: mèo cầm vé
  html += page("ve", "pg-ticket", `
    <div class="platform">
      <div class="cat-hold">${kitten("happy", "k-hold")}<p class="say">${esc(T.say)}</p></div>
      <div class="ticket" id="ticket">
        <div class="t-main">
          <div class="t-top"><span>${esc(T.head)}</span><span class="mono">${esc(T.no)}</span></div>
          <dl>${T.fields.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
          <div class="t-row"><span class="lbl">${esc(T.traitsLabel)}</span>${T.traits.map(([m, n]) => `<span class="chip"><b>${m}</b>${esc(n)}</span>`).join("")}</div>
          <div class="t-row"><span class="lbl">${esc(T.bagLabel)}</span>${T.bags.map(([m, n]) => `<span class="chip bag"><b>${m}</b>${esc(n)}</span>`).join("")}</div>
          <div class="stamp" aria-hidden="true">${esc(T.boarded)}<small>KC · 2026</small></div>
        </div>
        <button class="t-stub" id="stub" type="button" aria-label="Xé cuống vé để lên tàu">
          <span class="lbl">${esc(T.stub)}</span>
          <span class="bars" aria-hidden="true"></span>
          <span class="mono to">→ 4 hành tinh</span>
          <span class="tear-hint">✂ ${esc(T.stubHint)}</span>
        </button>
      </div>
    </div>
    <div class="dock">${ship(false)}</div>`, "Sân ga");

  // 2 · lịch trình (overview)
  html += page("lich-trinh", "pg-board", `
    <div class="board-wrap scroll-y">
      <h2 class="mono">${esc(B.title)}</h2>
      <table class="board">
        <thead><tr>${B.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${DATA.planets.map((p, i) => `<tr style="--pc:${p.color}" data-go="${i + 2}">
          <td><span class="mk">${p.mark}</span><span class="flip">${esc(p.key)}</span></td>
          <td class="mono">${two(i + 1)} · ${p.asteroids.length} tiểu hành tinh</td>
          <td>${esc(p.line)}</td>
          <td><span class="st mono">${esc(p.status)}</span></td></tr>`).join("")}</tbody>
      </table>
      <div class="board-low">
        <div class="mission"><span class="lbl">${esc(B.missionLabel)}</span><p>${esc(B.mission)}</p><small>${esc(B.missionSub)}</small></div>
        <div class="done"><span class="lbl">${esc(B.doneLabel)}</span>${B.done.map(([n, t]) => `<div><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join("")}</div>
      </div>
    </div>`, "Lịch trình");

  // 3–6 · bốn hành tinh
  // tiểu hành tinh xếp thành vòng cung giữa tiêu đề và mặt đất
  const spot = (j, n) => { const t = n > 1 ? j / (n - 1) : .5; return [10 + 80 * t, 64 - 22 * Math.sin(Math.PI * t)]; };
  DATA.planets.forEach((p, i) => {
    html += page(`hanh-tinh-${i + 1}`, "pg-planet", `
      <div class="p-head" style="--pc:${p.color}">
        <span class="mk">${p.mark}</span>
        <span class="lbl">Hành tinh ${two(i + 1)} · mèo con ${["bé xíu", "lớn thêm chút", "đã lớn", "trưởng thành"][i]}</span>
        <h2>${esc(p.name)}</h2>
        <p>${esc(p.line)}</p>
      </div>
      <div class="belt" style="--pc:${p.color}">${p.asteroids.map((a, j) => `
        <button class="rock" type="button" data-p="${i}" data-a="${j}" style="--x:${spot(j, p.asteroids.length)[0].toFixed(1)}%;--y:${spot(j, p.asteroids.length)[1].toFixed(1)}%;--d:${(j * 0.7).toFixed(1)}s">
          <span class="orb"><span class="mono">${two(j + 1)}</span></span>
          <span class="rl">${esc(a.title)}</span><span class="rw mono">${esc(a.when)}</span>
        </button>`).join("")}</div>
      ${land(p)}
      <p class="tap mono">bấm vào một tiểu hành tinh để nghe chuyện</p>`, p.name);
  });

  // 7 · trạm cuối: vòng quay + sổ lưu bút
  const N = E.wishes.length, seg = 360 / N, PC = ["#a8cdf2", "#c8b5ec", "#f2b5d4", "#f8c9a6"];
  const wedge = (k) => {
    const a0 = (k * seg - 90) * Math.PI / 180, a1 = ((k + 1) * seg - 90) * Math.PI / 180, r = 100;
    return `<path d="M0 0 L${(r * Math.cos(a0)).toFixed(2)} ${(r * Math.sin(a0)).toFixed(2)} A${r} ${r} 0 0 1 ${(r * Math.cos(a1)).toFixed(2)} ${(r * Math.sin(a1)).toFixed(2)} Z" style="--wc:${PC[k % 4]}"/>
      <text transform="rotate(${k * seg + seg / 2}) translate(0 -66)" class="mono">${two(k + 1)}</text>`;
  };
  html += page("tram-cuoi", "pg-end", `
    <div class="end-grid scroll-y">
      <div class="end-left">
        <span class="lbl">${esc(E.title)}</span>
        <h2>${esc(E.wheelTitle)}</h2>
        <div class="wheel-box">
          <svg class="wheel" id="wheel" viewBox="-104 -104 208 208" aria-hidden="true"><g id="wheelG">${E.wishes.map((_, k) => wedge(k)).join("")}</g><circle r="14" class="hub"/></svg>
          <span class="pin" aria-hidden="true"></span>
        </div>
        <button class="spin" id="spin" type="button">${esc(E.wheelBtn)}</button>
        <p class="wish" id="wish" aria-live="polite"></p>
      </div>
      <div class="end-right">
        <div class="end-cat">${kitten("proud", "k-end")}</div>
        <p class="quote">${esc(E.quote)}</p>
        <p class="sign">${esc(E.sign)}</p>
        <div class="book">
          <h3>${esc(E.bookTitle)}</h3>
          <form id="bookForm">
            <input name="name" maxlength="40" placeholder="${esc(E.namePh)}" required>
            <textarea name="msg" maxlength="300" rows="2" placeholder="${esc(E.msgPh)}" required></textarea>
            <button type="submit">${esc(E.send)}</button>
          </form>
          <small class="note">${esc(E.bookNote)}</small>
          <ul class="notes" id="notes"></ul>
        </div>
      </div>
    </div>`, "Trạm cuối");

  track.innerHTML = html;

  /* ================= tuyến bay (thanh trên cùng) ================= */
  const route = document.getElementById("route");
  const stopNames = ["Sân ga", "Lịch trình", "起", "承", "轉", "結", "Trạm cuối"];
  route.innerHTML = `<div class="line"><span class="fill"></span>${stopNames.map((s, i) => `
    <button class="stop" type="button" data-go="${i}" style="--i:${i}"><span class="dot"></span><span class="nm">${esc(s)}</span></button>`).join("")}
    <span class="mini-ship">${ship(true)}</span></div>`;
  const fill = route.querySelector(".fill"), mini = route.querySelector(".mini-ship"), stops = [...route.querySelectorAll(".stop")];

  /* ================= điều hướng ngang ================= */
  const pageEls = [...track.querySelectorAll(".page")];
  const cur = () => Math.round(track.scrollLeft / track.clientWidth);
  // while a smooth flight is under way, count from where the ship is heading, not where it is
  let target = 0, flying = 0;
  const from = () => (Date.now() - flying < 900 ? target : cur());
  const go = (i) => {
    i = Math.max(0, Math.min(pageEls.length - 1, i));
    target = i; flying = Date.now();
    track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };
  let lock = 0;
  track.addEventListener("wheel", (e) => {
    if (drawerOpen) return;
    const inner = e.target.closest(".scroll-y");
    if (inner && inner.scrollHeight > inner.clientHeight + 2) {
      const atTop = inner.scrollTop <= 0, atEnd = inner.scrollTop + inner.clientHeight >= inner.scrollHeight - 2;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atEnd)) return;     // let the page scroll itself first
    }
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;                      // trackpad sideways: native
    e.preventDefault();
    const now = Date.now();
    if (now - lock < 650 || Math.abs(e.deltaY) < 4) return;
    lock = now;
    go(from() + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });
  addEventListener("keydown", (e) => {
    if (drawerOpen) { if (e.key === "Escape") closeDrawer(); return; }
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(from() + 1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(from() - 1); }
  });
  document.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g) go(+g.dataset.go); });

  function onScroll() {
    const max = track.scrollWidth - track.clientWidth || 1, p = track.scrollLeft / max;
    fill.style.width = `${p * 100}%`;
    mini.style.left = `${p * 100}%`;
    const c = cur();
    stops.forEach((s, i) => { s.classList.toggle("past", i < c); s.classList.toggle("now", i === c); });
    pageEls.forEach((el, i) => el.classList.toggle("here", i === c));
    if (c > 0) document.getElementById("hint").classList.add("gone");
  }
  track.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();
  if (matchMedia("(pointer: coarse)").matches) document.getElementById("hint").textContent = "vuốt sang trái để bay";
  setTimeout(() => pageEls[0].classList.add("here"), 60);

  /* ================= xé cuống vé → lên tàu ================= */
  const ticket = document.getElementById("ticket"), stub = document.getElementById("stub");
  let torn = false, drag = null;
  function tear() {
    if (torn) return;
    torn = true;
    ticket.classList.add("torn");
    const pg = document.getElementById("ve");
    setTimeout(() => pg.classList.add("boarding"), 500);
    setTimeout(() => pg.classList.add("launch"), reduced ? 600 : 1700);
    setTimeout(() => go(1), reduced ? 900 : 2900);
  }
  stub.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; stub.setPointerCapture(e.pointerId); });
  stub.addEventListener("pointermove", (e) => {
    if (!drag || torn) return;
    const dx = Math.max(0, e.clientX - drag.x), dy = e.clientY - drag.y;
    stub.style.transform = `translate(${dx * 0.6}px, ${dy * 0.3}px) rotate(${dx * 0.08}deg)`;
    if (dx > 70) { drag = null; stub.style.transform = ""; tear(); }
  });
  stub.addEventListener("pointerup", () => { if (drag) { stub.style.transform = ""; drag = null; tear(); } });

  /* ================= ngăn kéo câu chuyện ================= */
  const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
  let drawerOpen = false, lastFocus = null;
  function openDrawer(pi, ai) {
    const p = DATA.planets[pi], a = p.asteroids[ai];
    drawer.style.setProperty("--pc", p.color);
    drawer.innerHTML = `
      <button class="x" type="button" aria-label="Đóng">✕</button>
      <div class="d-scroll">
        <div class="d-cat">${kitten(a.mood, "k-mood")}<span class="mood mono">mèo con đang ${esc(MOOD_NAME[a.mood] || "")}</span></div>
        <span class="lbl">${p.mark} ${esc(p.name)} · tiểu hành tinh ${two(ai + 1)}</span>
        <h3 id="drawerTitle">${esc(a.title)}</h3>
        <span class="when mono">${esc(a.when)}</span>
        <p>${esc(a.body)}</p>
        ${a.list ? `<ul>${a.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${a.table ? `<table class="cmp">${a.table.map((r, k) => `<tr>${r.map((c, j) => k === 0 || j === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>` : ""}
        ${a.dirs ? `<div class="dirs">${a.dirs.map(([l, t, q]) => `<div><span class="lbl">${esc(l)}</span><p class="topic">${esc(t)}</p><p>${esc(q)}</p></div>`).join("")}</div>` : ""}
        ${a.wins ? `<div class="wins"><span class="lbl">Thành tích</span>${a.wins.map((w) => `<span class="chip">★ ${esc(w)}</span>`).join("")}</div>` : ""}
        <div class="lesson"><span class="lbl">Bài học mèo con nhặt được</span><p>${esc(a.lesson)}</p></div>
        <div class="d-nav">
          ${ai > 0 ? `<button type="button" data-step="-1">← ${esc(p.asteroids[ai - 1].title)}</button>` : "<span></span>"}
          ${ai < p.asteroids.length - 1 ? `<button type="button" data-step="1">${esc(p.asteroids[ai + 1].title)} →</button>` : ""}
        </div>
      </div>`;
    drawer.dataset.p = pi; drawer.dataset.a = ai;
    if (!drawerOpen) lastFocus = document.activeElement;
    drawerOpen = true;
    drawer.classList.add("open"); scrim.classList.add("open"); drawer.setAttribute("aria-hidden", "false");
    drawer.querySelector(".x").focus();
    document.querySelectorAll(".rock").forEach((r) => r.classList.toggle("visited", r.classList.contains("visited") || (+r.dataset.p === pi && +r.dataset.a === ai)));
  }
  function closeDrawer() {
    drawerOpen = false;
    drawer.classList.remove("open"); scrim.classList.remove("open"); drawer.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus();
  }
  track.addEventListener("click", (e) => { const r = e.target.closest(".rock"); if (r) openDrawer(+r.dataset.p, +r.dataset.a); });
  drawer.addEventListener("click", (e) => {
    if (e.target.closest(".x")) closeDrawer();
    const s = e.target.closest("[data-step]");
    if (s) openDrawer(+drawer.dataset.p, +drawer.dataset.a + +s.dataset.step);
  });
  scrim.addEventListener("click", closeDrawer);

  /* ================= vòng quay lời chúc ================= */
  const wheelG = document.getElementById("wheelG"), wishEl = document.getElementById("wish"), spinBtn = document.getElementById("spin");
  let angle = 0, spinning = false;
  spinBtn.addEventListener("click", () => {
    if (spinning) return;
    spinning = true; spinBtn.disabled = true; wishEl.classList.remove("show");
    const k = Math.floor(Math.random() * N);
    // the pin is at the top: bring the middle of wedge k to 0°
    const target = 360 - (k * seg + seg / 2);
    angle += (reduced ? 0 : 360 * 5) + ((target - (angle % 360) + 360) % 360);
    wheelG.style.transition = reduced ? "none" : "transform 4.2s cubic-bezier(.17,.67,.16,1)";
    wheelG.style.transform = `rotate(${angle}deg)`;
    setTimeout(() => {
      wishEl.textContent = `${two(k + 1)} · ${E.wishes[k]}`;
      wishEl.classList.add("show"); spinning = false; spinBtn.disabled = false;
    }, reduced ? 50 : 4300);
  });

  /* ================= sổ lưu bút (bản thử: lưu trên máy) ================= */
  const KEY = "kc-guestbook", notesEl = document.getElementById("notes");
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const show = () => {
    notesEl.innerHTML = [...load().slice().reverse(), E.seed].map((n) =>
      `<li><b>${esc(n.name)}</b><span>${esc(n.msg)}</span></li>`).join("");
  };
  document.getElementById("bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, name = f.elements.name.value.trim(), msg = f.elements.msg.value.trim();
    if (!name || !msg) return;
    const all = load(); all.push({ name, msg, t: Date.now() });
    localStorage.setItem(KEY, JSON.stringify(all.slice(-50)));
    f.reset(); show();
  });
  show();
})();
