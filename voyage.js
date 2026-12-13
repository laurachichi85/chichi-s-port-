/* Chuyến tàu liên hành tinh — bản thử (tiếng Việt).
   Trang kéo ngang: vé → lịch trình → 4 hành tinh (mỗi hành tinh có các tiểu hành tinh bấm vào được) → trạm cuối.
   Cô gái lớn dần qua mỗi hành tinh, mỗi câu chuyện một dáng hình riêng (images/girl/). Toàn bộ chữ nằm trong DATA. */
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
      stubHint: "xé khi lên tàu",
      cta: "Lên tàu · Cất cánh",
      ctaNote: "Bấm để soát vé, xé cuống và bắt đầu hành trình",
      ctaBusy: ["Đang soát vé…", "Xé cuống vé…", "Cất cánh!"],
      ctaDone: "Đã lên tàu · Tiếp tục bay",
      boarded: "Đã lên tàu",
      say: "Xin chào, tôi là Chi Chi, còn được gọi là Laura. Ngôn ngữ đã từng làm tôi đau đớn, nhưng cũng chính ngôn ngữ đã kéo tôi đứng dậy."
    },
    board: {
      title: "Lịch trình chuyến bay",
      motto: "越挫越勇",
      mottoSub: "Càng ngã, càng lớn",
      mottoLine: "Tôi đã ngã nhiều lần, nhưng chưa bao giờ thôi yêu cuộc sống. Càng rơi vào thế khó, tôi càng muốn vươn lên.",
      cols: ["Điểm đến", "Chặng", "Bạn sẽ thấy"],
      missionLabel: "Nhiệm vụ của chuyến bay",
      mission: "Khi không rõ ai đang nói, là một người thật, một bài quảng cáo hay một AI, thì người đọc và người học đặt niềm tin vào đâu?",
      missionSub: "Hai hướng nghiên cứu: Truyền thông văn hoá · Giáo dục tiếng Trung",
      doneLabel: "Hành trang đã có",
      done: [
        ["6 năm", "học tiếng Trung · HSK6 251"],
        ["10+ năm", "học tiếng Anh · IELTS 7.0"],
        ["7", "công trình nghiên cứu · 3 bài đăng tạp chí"],
        ["10K", "thành viên cộng đồng Trạm Hán ngữ"],
        ["5K", "người theo dõi TikTok"]
      ]
    },
    planets: [
      {
        mark: "初探", key: "Chạm Ngõ", name: "Hành tinh Chạm Ngõ", line: "Những năm lời nói làm tôi đau, và thứ đã kéo tôi đứng dậy.",
        color: "#a8cdf2", size: 0.72, mood: "sad", land: "storm", pose: "sitstars",
        asteroids: [
          { title: "Bạo lực ngôn từ", when: "Lớp 7 – lớp 11 · 2017 – 2021", mood: "scared", pose: "hugknees",
            body: "Từ cuối lớp 7 đến hết lớp 11, tôi đi qua những năm bị bạo lực ngôn từ ở trường. Rồi tôi bắt đầu quan sát: một lời nói lan đi thế nào, và vì sao người ta tin nó.",
            lesson: "Tôi hiểu từ rất sớm rằng lời nói có thể làm người khác đau đến mức nào." },
          { title: "Những ngày tối nhất", when: "Những năm cấp 2, cấp 3", mood: "sad", pose: "back",
            body: "Tôi thu mình lại và nghi ngờ chính mình, có những ngày rất khó để đứng dậy. Lên Hà Nội học cấp 3, tôi chọn dùng lời nói theo hướng ngược lại: viết để giúp người khác, và dần tìm lại mình qua những việc nhỏ có ích.",
            lesson: "Sự nhạy cảm từng khiến tôi đau dần trở thành khả năng quan sát." },
          { title: "Học tiếng Trung", when: "Hè 2021", mood: "determined", pose: "write",
            body: "Ngay sau khi đạt IELTS 7.0, tôi rẽ sang một ngôn ngữ mới: tiếng Trung. Mỗi ngày tôi học 4–6 tiếng, và sau 10 tháng thì đạt HSK5.",
            wins: ["IELTS 7.0", "HSK5 sau 10 tháng"],
            lesson: "Lần này, tôi tự chọn thứ ngôn ngữ mình muốn học." },
          { title: "Cây hợp hoan", when: "2021", mood: "moved", pose: "holdstar",
            body: "Tôi đến với tiếng Trung qua phim ảnh và âm nhạc, nhưng thứ giữ tôi ở lại là văn của 史铁生 (Sử Thiết Sinh). Năm 21 tuổi, ông bị liệt cả hai chân.",
            list: ["Trong 《我与地坛》, một người ngồi xe lăn, giữa những ngày tưởng không sống tiếp được, đã chọn lặng lẽ quan sát cuộc đời thay vì gục ngã.",
                   "Trong 《合欢树》 (Cây hợp hoan), ông kể về mẹ: bà nhặt về một mầm cây tưởng là cây trinh nữ, hoá ra là cây hợp hoan. Mẹ mất rồi, cây vẫn lớn lên và nở hoa.",
                   "Tôi đọc ông trong chính những ngày tối nhất của mình, và hiểu ra một điều: 求知即是新生, học hỏi là được sinh ra lần nữa."],
            lesson: "Ngôn từ từng làm tôi đau, giờ kéo tôi trở lại. Mưa bắt đầu tạnh." }
        ]
      },
      {
        mark: "深耕", key: "Đào Sâu", name: "Hành tinh Đào Sâu", line: "Học tập, nghiên cứu, giải thưởng: những ngôi sao tôi tự thắp.",
        color: "#c8b5ec", size: 0.9, mood: "proud", land: "study", pose: "lookup",
        asteroids: [
          { title: "“很有意思”", when: "Đại học Hà Nội · 2022", mood: "shocked", pose: "wave",
            body: "Mới học, tôi khen một người bạn “很有意思”, tưởng là “ý tứ” theo nghĩa Hán Việt, hoá ra lại là “thú vị”. Thêm “对你” thì thành “có cảm tình với bạn”, còn “意思意思” lại là chuyện quà cáp.",
            lesson: "Nghĩa của một lời nói nằm ở ngữ cảnh và văn hoá. Người Việt học tiếng Trung dễ tự tin nhầm, vì tưởng vốn Hán Việt đã đủ." },
          { title: "Nghiên cứu khoa học", when: "2023 – 2026", mood: "curious", pose: "idea",
            body: "Từ một đề tài nhỏ về chữ 水 đến bài trên tạp chí, tôi theo đuổi một mạch: ngôn ngữ, truyền thông và niềm tin.",
            list: ["Trưởng nhóm: tính nước trong văn hoá Trung Hoa qua các từ ngữ chứa chữ 水, đối chiếu với tiếng Việt (kỷ yếu khoa).",
                   "Tác giả chính: truyền thông số và xuất khẩu hàng hoá văn hoá ASEAN+3 (Tạp chí Kinh tế - Tài chính).",
                   "Tác giả thứ hai: sở hữu trí tuệ, truyền thông số và tăng trưởng ASEAN+3 (Tạp chí Kinh tế - Tài chính).",
                   "Tác giả thứ hai: tổng quan về nội dung do AI tạo ra và niềm tin người tiêu dùng (chờ đăng).",
                   "Đồng tác giả: hình ảnh 旗袍 và áo dài trên mạng xã hội.",
                   "Khoá luận: thuật ngữ logistics trên báo Trung – Việt."],
            wins: ["7 công trình", "3 bài đăng tạp chí"],
            lesson: "Ngôn ngữ không chỉ chở thông tin, mà còn kiến tạo ý nghĩa." },
          { title: "Đường lên HSK6", when: "2024 – 2026", mood: "determined", pose: "startrail",
            body: "Tôi giành học bổng một học kỳ học trực tuyến chương trình HSK6 của Đại học Giao thông Tây An, đạt HSK6 năm 2025. Điểm chưa ưng, tôi thi lại.",
            wins: ["HSK6 từ 236 lên 251", "HSKK cao cấp 72", "Học bổng ĐH Giao thông Tây An"],
            lesson: "Chưa ưng thì làm lại, và làm tốt hơn." },
          { title: "Giải thưởng", when: "2024 – 2025", mood: "happy", pose: "spin",
            body: "Hai lần tôi đứng ở nơi từng làm mình sợ nhất: trước người khác, và trước chính cuốn sách đã cứu mình.",
            list: ["Diễn vở Cinderella bằng tiếng Trung, cả đội đoạt giải Khuyến khích Cuộc thi Kịch nói tiếng Trung mùa 2.",
                   "Dịch 《我与地坛》 dự Cuộc thi Dịch văn học Trung – Việt lần thứ nhất, cùng hơn 2.000 thí sinh, nhận giấy chứng nhận."],
            wins: ["Giải Khuyến khích kịch nói", "Chứng nhận cuộc thi dịch văn học"],
            lesson: "Có những cuốn sách mình đọc hai lần: một lần để được cứu, một lần để trao lại." },
          { title: "Gây quỹ bằng con chữ", when: "2019 – 2021", mood: "proud", pose: "heart",
            body: "Ngay trong những năm khó nhất, tôi viết nội dung cho hai dự án thiện nguyện.",
            list: ["Firest (2019 – 2020): đưa trang dự án lên 20.000 người theo dõi, gây quỹ cho trẻ em khó khăn.",
                   "Libra (2021): làm nội dung và PR, quyên khoảng 80 triệu đồng xây trường cho trẻ em vùng cao."],
            wins: ["20.000 người theo dõi", "80 triệu đồng gây quỹ"],
            lesson: "Lần đầu tiên, tôi dùng chính con chữ để làm một điều tốt." },
          { title: "Ngày tốt nghiệp", when: "2026", mood: "happy", pose: "yay",
            body: "Cử nhân Ngôn ngữ Trung Quốc (Biên – Phiên dịch), Đại học Hà Nội. Bên cạnh đó là chương trình tiếng Pháp B1 và Chứng chỉ Nghiệp vụ Báo chí.",
            wins: ["GPA 3.38/4.0", "Tiếng Pháp B1", "Nghiệp vụ Báo chí"],
            lesson: "Bốn năm học để hiểu đúng một lời nói." }
        ]
      },
      {
        mark: "破界", key: "Vượt Giới Hạn", name: "Hành tinh Vượt Giới Hạn", line: "Đứng lớp, phiên dịch, xây cộng đồng, kể chuyện: những nơi tôi trao lại.",
        color: "#f8c9a6", size: 1.08, mood: "determined", land: "work", pose: "dance",
        asteroids: [
          { title: "Gia sư", when: "2021 – nay", mood: "proud", pose: "wave2",
            body: "Người từng thu mình giờ đứng lớp mỗi tuần.",
            list: ["Từ 2021: gia sư HSK 1–5, tiếng Anh thi chuyên, thi đại học, và tiếng Việt cho người nước ngoài.",
                   "2022: giáo viên, trợ giảng tiếng Anh ở Oxbridge Education.",
                   "2025: dạy HSK 1–3 ở Trung tâm tiếng Trung Gia Minh, tự xây giáo trình."],
            lesson: "Đứng lớp cho tôi thấy học viên Việt Nam hay sai ở đâu, và họ học từ những nguồn nào." },
          { title: "Phiên dịch", when: "2021 – nay", mood: "determined", pose: "armsopen",
            body: "Tôi dịch từ báo cáo y tế, phụ đề phim, truyện tranh đến hợp đồng, rồi phiên dịch Trung – Anh – Việt ở triển lãm, hội nghị và các buổi gặp đối tác.",
            wins: ["Phiên dịch Trung – Anh – Việt", "Kính, xây dựng, in ấn, y tế…"],
            lesson: "Đứng giữa bàn đàm phán, tôi thấy một câu dịch lệch có thể đổi cả một thương vụ." },
          { title: "LIFE THH · Trạm Hán ngữ", when: "2024 – 2025", mood: "moved", pose: "heart",
            body: "Thực tập truyền thông doanh nghiệp ở LIFE THH, tôi xây Trạm Hán ngữ: một group học tiếng Trung và văn hoá, nơi người học hỏi mà không sợ bị cười. Tôi từng thiếu một nơi an toàn như thế.",
            wins: ["Từ 0 lên gần 10.000 thành viên"],
            lesson: "Đó là cách tôi trả ơn những điều đã nâng tôi dậy." },
          { title: "Hưng Thịnh Phát", when: "12/2025 – 4/2026", mood: "determined", pose: "run",
            body: "Phiên dịch kiêm hành chính cho đối tác Shenzhen Chasing Technology: phiên dịch Trung – Việt, tìm khách hàng, soạn báo giá và hợp đồng, nghiệm thu tại công trình.",
            wins: ["Phiên dịch toàn thời gian"],
            lesson: "Ngôn ngữ chỉ có giá trị khi giúp hai bên thật sự hiểu nhau." },
          { title: "RR Donnelley", when: "5/2026 – 10/2026", mood: "embarrassed", pose: "sleep",
            body: "Account Executive – CSR: quản lý trọn chu trình đơn hàng, từ nhà cung cấp, chứng từ, thông quan đến giao hàng, và làm đầu mối với khách hàng lớn. Ban ngày đi làm, buổi tối viết nghiên cứu.",
            wins: ["Account Executive – CSR"],
            lesson: "Bận rộn không phải lý do để dừng lại." },
          { title: "TikTok", when: "2026 – nay", mood: "happy", pose: "headphones",
            body: "Tôi chia sẻ động lực học, mẹo ôn thi và cả hành trình săn học bổng, kể công khai cả những lần chưa thành công. Song song, tôi dịch và biên tập nội dung văn hoá Trung Hoa cho Mộng Trung Hoa.",
            wins: ["5.000+ người theo dõi trong chưa đầy 7 tháng"],
            lesson: "Một câu chuyện được kể thật có thể làm ai đó bớt cô đơn." },
          { title: "Gloweb", when: "10/2026 – nay", mood: "moved", pose: "twirl",
            body: "Phụ trách nội dung cho một startup website cưới và sự kiện: xây chiến lược nội dung và kể những chuyện tình xuyên văn hoá.",
            wins: ["Phụ trách nội dung"],
            lesson: "Mỗi câu chuyện tình là một cây cầu giữa hai nền văn hoá." },
          { title: "Disco Hi-Tec", when: "12/2026 – nay", mood: "curious", pose: "idea",
            body: "Sales Assistant ở Disco Hi-Tec Việt Nam (Hà Nội): phiên dịch và biên dịch Trung – Anh giữa kỹ sư bán hàng và khách hàng về thiết bị sản xuất bán dẫn, soạn báo giá, giữ liên lạc với khách và theo dõi hậu mãi.",
            wins: ["Phiên dịch Trung – Anh", "Thiết bị bán dẫn"],
            lesson: "Ở ngành kỹ thuật cao, dịch đúng một thuật ngữ là giữ được niềm tin của cả hai phía." }
        ]
      },
      {
        mark: "致远", key: "Vươn Xa", name: "Hành tinh Vươn Xa", line: "Một lá thư không đỗ, một câu hỏi rõ hơn, và con đường phía trước.",
        color: "#f4a483", size: 1.26, mood: "proud", land: "dawn", pose: "telescope",
        asteroids: [
          { title: "Trượt CSC 2026", when: "2026", mood: "shocked", pose: "back",
            body: "Lần đầu nộp hồ sơ học bổng CSC vào ngành Truyền thông quốc tế, Đại học Nhân dân Trung Quốc (RUC), tôi không đỗ. Tôi đọc lại kế hoạch của chính mình như cách rà một nguồn tin, và thấy nó nói nhiều về con người tôi muốn trở thành, nhưng chưa trả lời được câu hỏi quan trọng nhất.",
            table: [["", "Năm ngoái", "Năm nay"],
                    ["Học để làm gì?", "Làm “cầu nối văn hoá”", "Trả lời một câu hỏi cụ thể về niềm tin"],
                    ["Tạo ra gì?", "Thúc đẩy hiểu biết hai nước", "Bộ hướng dẫn gắn nhãn và ghi nguồn"],
                    ["Cho ai?", "“Nhân dân hai nước”", "Biên tập viên, giáo viên, người học Việt Nam"]],
            lesson: "Lý tưởng thì vẫn vậy; điều tôi đổi là cách làm." },
          { title: "Hoàn thiện bản thân", when: "2026", mood: "determined", pose: "reachstar",
            body: "Những tháng sau đó, tôi vừa đi làm toàn thời gian vừa viết nghiên cứu, thi lại HSK và mở kênh TikTok để kể công khai hành trình săn học bổng.",
            wins: ["2 bài Tạp chí Kinh tế - Tài chính", "HSK6 từ 236 lên 251"],
            lesson: "Một lá thư không đỗ không phải là dấu chấm hết. Càng ngã, càng lớn." },
          { title: "Khi không rõ ai đang nói", when: "2025 – 2026", mood: "angry", pose: "wand",
            body: "Ba phát hiện đến gần như cùng lúc, ở ba nơi tôi đang đứng.",
            list: ["Lớp học: trong gần 100 tập podcast luyện nghe, hơn 60 tập sai pinyin, đúng những lỗi học viên sẽ nhại theo.",
                   "Báo chí: nhiều bài PR được trình bày như tin tức, mỗi nước “ngụy trang” một kiểu.",
                   "AI: nhân vật AI 方桃子 quảng cáo kính áp tròng rồi bị gỡ, vì khán giả cho rằng AI không thể có trải nghiệm thật."],
            lesson: "Câu chuyện từng làm tôi đau đang lặp lại ở quy mô lớn hơn, và giờ tôi có công cụ để nghiên cứu nó." },
          { title: "Hướng nghiên cứu", when: "Hai hướng, một câu hỏi", mood: "curious", pose: "telescope",
            body: "Nghề báo dạy tôi rằng ghi rõ nguồn giúp người đọc tự điều chỉnh niềm tin. Tôi muốn kiểm chứng điều đó trong thời đại AI, ở toà soạn và trong lớp học.",
            dirs: [["Truyền thông văn hoá", "智能传播背景下中越网络新闻原生广告的跨文化对比研究", "Quảng cáo trên báo mạng Trung – Việt “ngụy trang” thành tin tức ra sao, và nhãn AI thay đổi niềm tin của độc giả Việt Nam thế nào?"],
                   ["Giáo dục tiếng Trung", "AI生成中文教学视听内容的来源标注对越南汉语学习者信任、纠错与学习效果的影响研究", "Khi nội dung dạy tiếng Trung có lỗi, nhãn AI giúp người học bắt được lỗi, hay khiến họ nghi ngờ mọi thứ?"]],
            lesson: "Hai hướng, cùng một đích: một bộ hướng dẫn gắn nhãn và ghi nguồn, dùng được ngay." },
          { title: "Mục tiêu", when: "Phía trước", mood: "smug", pose: "leap",
            body: "Học thạc sĩ ở Trung Quốc, rồi làm việc 1–2 năm trong ngành truyền thông số hoặc nội dung giáo dục để hiểu ngành từ bên trong. Sau đó về Việt Nam, đưa bộ hướng dẫn vào toà soạn, trung tâm và cộng đồng học tiếng Trung, và tiếp tục dạy học. Khi đủ trải nghiệm, tôi sẽ học lên tiến sĩ.",
            lesson: "Sự thấu hiểu giữa hai nước bắt đầu từ những lời người ta nghe mỗi ngày, và tôi muốn những lời ấy đáng tin hơn." }
        ]
      }
    ],
    end: {
      title: "Trạm cuối · Hành tinh hoa",
      heading: "Hái một bông hoa, hoặc trồng một bông",
      hint: "Bấm vào một bông hoa để nhận lời chúc. Để lại lời nhắn, một bông hoa mới sẽ mọc lên.",
      quote: "Những gì từng làm tôi đau, tôi muốn biến thành một điều tử tế để trao lại. Bạn để lại cho tôi một bông hoa nhé?",
      sign: "with love, Kim Chi",
      wishFrom: "Lời chúc của Kim Chi",
      wishes: [
        "Chúc bạn luôn được nghe những lời tử tế.",
        "Chúc bạn đủ dũng cảm để đổi hướng, và đủ bền bỉ để đi tiếp.",
        "Chúc bạn tìm được một nơi an toàn để lên tiếng.",
        "Chúc mọi lá thư bạn đang chờ đều mang tin vui.",
        "Chúc bạn học được một điều mới mỗi ngày, như được sinh ra lần nữa.",
        "Chúc bạn càng ngã càng lớn, như hoa sau mưa.",
        "Chúc chuyến du hành của bạn thật đẹp, dù hành tinh tiếp theo là đâu.",
        "Chúc hôm nay có ai đó ôm bạn một cái thật chặt."
      ],
      bookTitle: "Trồng một bông hoa",
      bookNote: "Bản thử: bông hoa và lời nhắn chỉ lưu trên máy của bạn.",
      namePh: "Tên của bạn",
      msgPh: "Lời nhắn cho Kim Chi…",
      send: "Trồng hoa",
      planted: "Bông hoa của bạn đã mọc. Cảm ơn bạn!"
    }
  };

  /* ================= hình vẽ ================= */
  // cô gái: mỗi dáng là một ảnh riêng trong images/girl/, chọn theo từng câu chuyện
  const POSE_BY_MOOD = { calm: "back", happy: "twirl", sad: "hugknees", scared: "hugknees", shocked: "back", angry: "wand", determined: "run",
    proud: "reachstar", curious: "lookup", moved: "holdstar", embarrassed: "sleep", smug: "leap" };
  const poseOf = (o) => o.pose || POSE_BY_MOOD[o.mood] || "back";
  const girl = (pose, cls = "") => `<img class="girl ${cls}" src="images/girl/${pose}.webp" alt="" aria-hidden="true" draggable="false" decoding="async">`;
  const MOOD_NAME = { calm: "bình yên", happy: "vui", sad: "buồn", scared: "sợ hãi", shocked: "sốc", angry: "giận", determined: "quyết tâm",
    proud: "tự hào", curious: "tò mò", moved: "xúc động", embarrassed: "mệt", smug: "tự tin, hơi gian" };

  // tàu vũ trụ (mũi bên phải), cửa sổ chừa chỗ cho cô gái
  let shipN = 0;
  const ship = (withCat) => { const id = `win${++shipN}`; return `<svg class="ship" viewBox="-14 0 100 60" aria-hidden="true">
    <path class="flame" d="M6 24 Q-12 30 6 36 Q-2 30 6 24 Z"/>
    <path class="sl" d="M6 30 Q20 11 54 20 Q70 25 78 30 Q70 35 54 40 Q20 49 6 30 Z"/>
    <path class="sl" d="M20 17 L12 4 L30 14 M20 43 L12 56 L30 46"/>
    <circle class="sl win" cx="50" cy="30" r="8.5"/>
    ${withCat ? `<clipPath id="${id}"><circle cx="50" cy="30" r="7.6"/></clipPath><image class="cat-in" href="images/girl/face.webp" x="42" y="22" width="16" height="16" clip-path="url(#${id})"/>` : ""}
    <path class="sl" d="M24 30 L36 30"/></svg>`; };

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
      storm: at(430, `<path class="ll" d="M-30 0 L-30 -46 L0 -72 L30 -46 L30 0 M-8 0 L-8 -22 L8 -22 L8 0"/>`) +
             at(960, `<path class="ll" d="M0 0 L0 -50 M0 -34 L-14 -46 M0 -40 L12 -52"/><path class="ll" d="M-30 -56 Q-40 -82 -14 -88 Q-4 -110 18 -96 Q42 -98 36 -72 Q46 -54 22 -52 Q4 -44 -12 -52 Q-34 -46 -30 -56 Z"/>`) +
             `<g class="storm" transform="translate(0 92)"><path class="ll cloud" d="M250 70 q-6 -34 30 -34 q14 -28 48 -14 q36 -8 40 28 q24 6 14 30 h-120 q-22 -2 -12 -10z"/>
               <path class="bolt" d="M318 98 l-16 26 h16 l-12 26"/>
               <path class="ll cloud" d="M1020 60 q-4 -26 24 -26 q12 -22 38 -10 q28 -6 30 22 q18 4 10 22 h-92 q-16 -2 -10 -8z"/>
               <g class="rain">${Array.from({ length: 26 }, (_, k) => { const x = 120 + k * 46, y = 40 + (k * 37) % 90; return `<path d="M${x} ${y} l-6 16"/>`; }).join("")}</g></g>`,
      dawn: at(440, `<path class="ll" d="M0 0 L0 -96 M0 -96 L44 -84 L0 -70"/>`) +
            at(970, `<path class="ll" d="M-24 0 L0 -34 L24 0 M0 -34 L-10 -60 L40 -82 L48 -66 L4 -44 Z"/>`),
      future: at(440, `<path class="ll" d="M0 0 L0 -96 M0 -96 L44 -84 L0 -70"/>`) +
              at(970, `<path class="ll" d="M-24 0 L0 -34 L24 0 M0 -34 L-10 -60 L40 -82 L48 -66 L4 -44 Z"/><path class="ll glow" d="M70 -120 L70 -108 M64 -114 L76 -114"/>`)
    };
    const behind = p.land === "dawn" ? `<g class="sun"><circle cx="700" cy="250" r="120"/><path class="rays" d="M700 70 v-40 M560 120 l-26 -28 M840 120 l26 -28 M480 220 h-40 M920 220 h40"/></g>` : "";
    return `<svg class="land" viewBox="0 0 1400 500" preserveAspectRatio="xMidYMax slice" style="--pc:${p.color}" aria-hidden="true">
      ${behind}
      <path class="ground" d="M0 500 L0 330 Q700 130 1400 330 L1400 500 Z"/>
      <path class="ll horizon" d="M0 330 Q700 130 1400 330"/>
      <path class="ll faint" d="M180 400 Q700 250 1220 400 M90 460 Q700 330 1310 460"/>
      <circle class="ll faint" cx="320" cy="440" r="14"/><circle class="ll faint" cx="1100" cy="420" r="9"/><circle class="ll faint" cx="760" cy="410" r="6"/>
      ${O[p.land] || ""}
    </svg>`;
  }

  /* ================= dựng trang ================= */
  const track = document.getElementById("track");
  const T = DATA.ticket, B = DATA.board, E = DATA.end;
  const pages = [];
  const page = (id, cls, html, label) => { pages.push({ id, label }); return `<section class="page ${cls}" id="${id}" aria-label="${esc(label)}">${html}</section>`; };

  let html = "";
  // 1 · sân ga: cô gái và tấm vé
  html += page("ve", "pg-ticket", `
    <div class="platform">
      <div class="cat-hold">${girl("wave", "k-hold")}<p class="say bubble">${esc(T.say)}</p></div>
      <div class="ticket" id="ticket">
        <div class="t-main">
          <div class="t-name"><span class="nm">Kim Chi</span><span class="han">阮金芝</span></div>
          <dl>${T.fields.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
          <div class="stamp" aria-hidden="true">${esc(T.boarded)}<small>KC · 2026</small></div>
        </div>
        <div class="t-stub" id="stub" aria-hidden="true">
          <span class="t-head">${esc(T.head)}</span>
          <span class="mono to">${esc(T.no)} · 4 hành tinh</span>
          <span class="tear-hint">${esc(T.stubHint)}</span>
        </div>
      </div>
      <div class="t-side">
        <div class="t-tags card card--glass">
          <div class="t-row"><span class="lbl">${esc(T.traitsLabel)}</span>${T.traits.map(([m, n]) => `<span class="chip"><b>${m}</b>${esc(n)}</span>`).join("")}</div>
          <div class="t-row"><span class="lbl">${esc(T.bagLabel)}</span>${T.bags.map(([m, n]) => `<span class="chip bag"><b>${m}</b>${esc(n)}</span>`).join("")}</div>
        </div>
        <div class="board-cta">
          <button class="btn btn--primary btn--lg btn--block" id="onboard" type="button"><span class="tx">${esc(T.cta)}</span></button>
          <p class="t-caption">${esc(T.ctaNote)}</p>
        </div>
      </div>
    </div>
    <div class="dock">${ship(false)}</div>`, "Sân ga");

  // 2 · lịch trình (overview)
  html += page("lich-trinh", "pg-board", `
    <div class="board-wrap scroll-y">
      <h2 class="mono">${esc(B.title)}</h2>
      <div class="motto"><span class="han">${esc(B.motto)}</span><span class="sub">${esc(B.mottoSub)}</span><p>${esc(B.mottoLine)}</p></div>
      <table class="board">
        <thead><tr>${B.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${DATA.planets.map((p, i) => `<tr style="--pc:${p.color}" data-go="${i + 2}">
          <td><span class="mk">${p.mark}</span><span class="flip">${esc(p.key)}</span></td>
          <td class="mono">${two(i + 1)} · ${p.asteroids.length} tiểu hành tinh</td>
          <td>${esc(p.line)}</td></tr>`).join("")}</tbody>
      </table>
      <div class="board-low">
        <div class="mission"><span class="lbl">${esc(B.missionLabel)}</span><p>${esc(B.mission)}</p><small>${esc(B.missionSub)}</small></div>
        <div class="done"><span class="lbl">${esc(B.doneLabel)}</span>${B.done.map(([n, t]) => `<div><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join("")}</div>
      </div>
    </div>`, "Lịch trình");

  // 3–6 · bốn hành tinh
  // tiểu hành tinh xếp thành vòng cung giữa tiêu đề và mặt đất
  const spot = (j, n) => { const t = n > 1 ? j / (n - 1) : .5; return [10 + 80 * t, 64 - 22 * Math.sin(Math.PI * t)]; };
  // mỗi tiểu hành tinh là một hành tinh vẽ tay (images/planets/), xoay vòng qua cả hành trình
  const PLANET_IMG = ["moon", "jupiter", "ice", "neptune", "saturn", "mars"];
  DATA.planets.forEach((p, i) => {
    const off = DATA.planets.slice(0, i).reduce((n, q) => n + q.asteroids.length, 0);
    html += page(`hanh-tinh-${i + 1}`, `pg-planet${p.asteroids.length % 2 ? " mid" : ""}${p.land === "storm" ? " sky-storm" : ""}${p.land === "dawn" ? " sky-dawn" : ""}`, `
      <div class="p-head" style="--pc:${p.color}">
        <span class="mk">${p.mark}</span>
        <span class="lbl">Hành tinh ${two(i + 1)} · ${["cô bé tí hon", "cô bé lớn thêm chút", "cô gái đã lớn", "cô gái trưởng thành"][i]}</span>
        <h2>${esc(p.name)}</h2>
        <p>${esc(p.line)}</p>
      </div>
      <div class="belt" style="--pc:${p.color}">${p.asteroids.map((a, j) => `
        <button class="rock" type="button" data-p="${i}" data-a="${j}" style="--x:${spot(j, p.asteroids.length)[0].toFixed(1)}%;--y:${spot(j, p.asteroids.length)[1].toFixed(1)}%;--d:${(j * 0.7).toFixed(1)}s">
          <span class="orb${PLANET_IMG[(off + j) % PLANET_IMG.length] === "saturn" ? " ring" : ""}"><img src="images/planets/${PLANET_IMG[(off + j) % PLANET_IMG.length]}.webp" alt="" draggable="false" decoding="async"><span class="num">${two(j + 1)}</span></span>
          <span class="rl">${esc(a.title)}</span><span class="rw mono">${esc(a.when)}</span>
        </button>`).join("")}</div>
      ${land(p)}
      <img class="girl planet-cat" src="images/girl/${poseOf(p)}.webp" alt="" aria-hidden="true" draggable="false" style="--ps:${p.size}">
      <p class="tap mono">bấm vào một tiểu hành tinh để nghe chuyện</p>`, p.name);
  });

  // 7 · trạm cuối: hành tinh hoa
  html += page("tram-cuoi", "pg-end", `
    <div class="end-top scroll-y">
      <div class="end-left">
        <span class="lbl">${esc(E.title)}</span>
        <h2>${esc(E.heading)}</h2>
        <p class="end-hint">${esc(E.hint)}</p>
        <div class="wishcard card card--glass" id="wish" aria-live="polite" hidden></div>
      </div>
      <div class="end-right">
        <p class="quote">${esc(E.quote)}</p>
        <p class="sign">${esc(E.sign)}</p>
        <div class="book card">
          <h3>${esc(E.bookTitle)}</h3>
          <form id="bookForm">
            <input class="input" name="name" maxlength="40" placeholder="${esc(E.namePh)}" aria-label="${esc(E.namePh)}" required>
            <textarea class="input" name="msg" maxlength="300" rows="2" placeholder="${esc(E.msgPh)}" aria-label="${esc(E.msgPh)}" required></textarea>
            <button class="btn btn--primary btn--sm" type="submit">${esc(E.send)}</button>
          </form>
          <small class="note">${esc(E.bookNote)}</small>
        </div>
      </div>
    </div>
    <div class="garden" id="garden">
      <div class="g-ground"></div>
      ${girl("moon", "garden-girl")}
    </div>`, "Hành tinh hoa");

  track.innerHTML = html;

  /* ================= tuyến bay (thanh trên cùng) ================= */
  const route = document.getElementById("route");
  const stopNames = ["Sân ga", "Lịch trình", "初探", "深耕", "破界", "致远", "Hành tinh hoa"];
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

  /* ================= lên tàu: bấm nút → soát vé, xé cuống → cất cánh ================= */
  const ticket = document.getElementById("ticket"), onboard = document.getElementById("onboard");
  const ctaText = onboard.querySelector(".tx");
  let torn = false;
  function board() {
    if (torn) { go(1); return; }               // đã lên tàu: nút chỉ đưa sang trang tiếp
    torn = true;
    const pg = document.getElementById("ve"), t = (ms) => (reduced ? Math.min(ms, 300) : ms);
    onboard.disabled = true;
    ctaText.textContent = T.ctaBusy[0];
    ticket.classList.add("checking");          // vé rung nhẹ: đang soát
    setTimeout(() => { ticket.classList.remove("checking"); ticket.classList.add("torn"); ctaText.textContent = T.ctaBusy[1]; }, t(700));
    setTimeout(() => { pg.classList.add("boarding"); ctaText.textContent = T.ctaBusy[2]; }, t(1300));
    setTimeout(() => pg.classList.add("launch"), t(2400));
    setTimeout(() => { go(1); onboard.disabled = false; ctaText.textContent = T.ctaDone; }, t(3500));
  }
  onboard.addEventListener("click", board);

  /* ================= ngăn kéo câu chuyện ================= */
  const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
  let drawerOpen = false, lastFocus = null;
  function openDrawer(pi, ai) {
    const p = DATA.planets[pi], a = p.asteroids[ai];
    drawer.style.setProperty("--pc", p.color);
    drawer.innerHTML = `
      <button class="x btn btn--ghost btn--sm" type="button">Đóng</button>
      <div class="d-art">${girl(poseOf(a), "k-mood")}<span class="mood badge">Chi đang ${esc(MOOD_NAME[a.mood] || "")}</span><span class="d-count t-num">${two(ai + 1)} / ${two(p.asteroids.length)}</span></div>
      <div class="d-scroll">
        <span class="lbl">${p.mark} ${esc(p.name)} · tiểu hành tinh ${two(ai + 1)}</span>
        <h3 id="drawerTitle">${esc(a.title)}</h3>
        <span class="when mono">${esc(a.when)}</span>
        <p>${esc(a.body)}</p>
        ${a.list ? `<ul>${a.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${a.table ? `<table class="cmp">${a.table.map((r, k) => `<tr>${r.map((c, j) => k === 0 || j === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>` : ""}
        ${a.dirs ? `<div class="dirs">${a.dirs.map(([l, t, q]) => `<div><span class="lbl">${esc(l)}</span><p class="topic">${esc(t)}</p><p>${esc(q)}</p></div>`).join("")}</div>` : ""}
        ${a.wins ? `<div class="wins"><span class="lbl">Thành tích</span>${a.wins.map((w) => `<span class="chip">${esc(w)}</span>`).join("")}</div>` : ""}
        <div class="lesson card card--accent"><p>${esc(a.lesson)}</p></div>
        <div class="d-nav">
          ${ai > 0 ? `<button class="btn btn--ghost btn--sm" type="button" data-step="-1">Trước: ${esc(p.asteroids[ai - 1].title)}</button>` : "<span></span>"}
          ${ai < p.asteroids.length - 1 ? `<button class="btn btn--ghost btn--sm" type="button" data-step="1">Tiếp: ${esc(p.asteroids[ai + 1].title)}</button>` : ""}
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

  /* ================= hành tinh hoa (bản thử: hoa trồng thêm chỉ lưu trên máy) ================= */
  const KEY = "kc-garden", garden = document.getElementById("garden"), wishEl = document.getElementById("wish");
  const FC = ["#a8cdf2", "#c8b5ec", "#f2b5d4", "#f8c9a6", "#ff9db8", "#ffd95e"];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  // chỗ trồng hoa dọc mặt đất, chừa khoảng giữa cho cô gái; xếp xen kẽ để hoa mới mọc rải đều
  const SLOTS = [];
  for (let k = 0; k < 24; k++) { const f = 0.04 + 0.92 * k / 23; if (f < 0.40 || f > 0.60) SLOTS.push(f); }
  const order = SLOTS.map((f, k) => [f, (k * 7) % SLOTS.length]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
  const flowerSvg = (c, h) => `<svg viewBox="0 0 40 ${h}" width="40" height="${h}" aria-hidden="true">
      <path d="M20 ${h} Q${h % 2 ? 16 : 24} ${h * 0.6} 20 22" fill="none" stroke="#8fd3a8" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M20 ${h * 0.7} q-10 -6 -12 -14 q9 1 12 10" fill="#8fd3a8"/>
      ${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="20" cy="11" rx="5.5" ry="9" fill="${c}" transform="rotate(${r} 20 20)"/>`).join("")}
      <circle cx="20" cy="20" r="4.5" fill="#ffd95e" stroke="#0b0e33" stroke-width="1"/></svg>`;
  function place(f, k, label, data, fresh) {
    const u = (f + 0.15) / 1.3, top = 30 + 70 * (1 - Math.sqrt(1 - (2 * u - 1) ** 2));
    const h = 46 + ((k * 13) % 30), lap = Math.floor(k / order.length) * 1.6;
    const b = document.createElement("button");
    b.type = "button"; b.className = `flower${fresh ? " fresh" : ""}`;
    b.style.cssText = `left:${(f * 100 + lap).toFixed(2)}%;top:${top.toFixed(2)}%;--d:${(k % 6) * 0.4}s`;
    b.setAttribute("aria-label", label);
    b.innerHTML = flowerSvg(FC[k % FC.length], h);
    b.addEventListener("click", () => showWish(data));
    garden.appendChild(b);
  }
  function showWish(d) {
    wishEl.hidden = false;
    wishEl.innerHTML = `<span class="lbl">${esc(d.from)}</span><p>${esc(d.text)}</p>`;
    wishEl.classList.remove("pop"); void wishEl.offsetWidth; wishEl.classList.add("pop");
  }
  function grow() {
    garden.querySelectorAll(".flower").forEach((el) => el.remove());
    let k = 0;
    E.wishes.forEach((w) => { place(order[k % order.length], k, "Hái một bông hoa để nhận lời chúc", { from: E.wishFrom, text: w }); k++; });
    const mine = load();
    mine.forEach((n, j) => { place(order[k % order.length], k, `Bông hoa của ${n.name}`, { from: `Lời nhắn của ${n.name}`, text: n.msg }, j === mine.length - 1 && n.fresh); k++; });
  }
  document.getElementById("bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, name = f.elements.name.value.trim(), msg = f.elements.msg.value.trim();
    if (!name || !msg) return;
    const all = load().map((n) => ({ ...n, fresh: false })); all.push({ name, msg, t: Date.now(), fresh: true });
    localStorage.setItem(KEY, JSON.stringify(all.slice(-40)));
    f.reset(); grow();
    showWish({ from: E.planted, text: msg });
  });
  grow();
})();
