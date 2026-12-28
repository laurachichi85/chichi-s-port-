/* Chuyến tàu liên hành tinh — bản thử (tiếng Việt).
   Trang kéo ngang: vé → lịch trình → 4 hành tinh (mỗi hành tinh có các tiểu hành tinh bấm vào được) → trạm cuối.
   Cô gái lớn dần qua mỗi hành tinh, mỗi câu chuyện một dáng hình riêng (images/girl/). Toàn bộ chữ nằm trong DATA. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= nhạc nền (YouTube nhúng chính thức) =================
     Dán mã video YouTube vào MUSIC.id (phần sau "v=" trong link). Để trống thì trang không phát nhạc.
     Trình duyệt chặn tự phát nhạc có tiếng khi chưa bấm gì: trang thử phát ngay, nếu bị chặn thì
     phát im lặng rồi mở tiếng ở cú chạm, bấm hoặc phím đầu tiên của khách (thường là lúc chọn ngôn ngữ). */
  const MUSIC = { id: "_3GKsIFtEoE", start: 0, volume: 45 };
  const music = { player: null, ready: false, wantPlay: true, onChange: () => {} };
  if (MUSIC.id) {
    const box = document.createElement("div");
    box.className = "music-box"; box.innerHTML = `<div id="ytMusic"></div>`;
    document.body.appendChild(box);
    const tag = document.createElement("script"); tag.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(tag);
    const playing = () => music.player && music.player.getPlayerState && music.player.getPlayerState() === 1;
    music.audible = () => playing() && !music.player.isMuted();
    /* cú chạm, bấm, phím đầu tiên ở bất kỳ đâu trên trang đều mở tiếng (trừ chính nút nhạc, nút đó tự lo).
       Safari và Chrome trên điện thoại chỉ tính click / touchend / pointerup là cú bấm thật, nên nghe cả các sự kiện đó. */
    const kick = (e) => {
      if (e && e.target && e.target.closest && e.target.closest(".music-sw")) return;
      if (!music.ready || !music.wantPlay || music.audible()) return;
      const p = music.player;
      if (music.mutedStart) { music.mutedStart = false; p.seekTo(MUSIC.start, true); }
      p.unMute(); p.setVolume(MUSIC.volume); p.playVideo();
      setTimeout(() => music.onChange(music.audible()), 400);
    };
    ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach((ev) => addEventListener(ev, kick, { capture: true, passive: true }));
    window.onYouTubeIframeAPIReady = () => {
      music.player = new YT.Player("ytMusic", {
        width: 200, height: 113, videoId: MUSIC.id,
        playerVars: { autoplay: 1, loop: 1, playlist: MUSIC.id, start: MUSIC.start, controls: 0, modestbranding: 1, rel: 0, playsinline: 1 },
        events: {
          onReady: (e) => {
            music.ready = true; e.target.setVolume(MUSIC.volume);
            if (!music.wantPlay) return;
            e.target.playVideo();
            /* trình duyệt chặn tiếng: phát im lặng trước để nhạc sẵn sàng, cú chạm đầu tiên sẽ mở tiếng từ đầu bài */
            setTimeout(() => { if (music.wantPlay && !playing()) { music.mutedStart = true; e.target.mute(); e.target.playVideo(); } }, 1200);
          },
          onStateChange: (e) => { box.classList.toggle("on", e.data === 1); music.onChange(music.audible()); }
        }
      });
    };
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const two = (n) => String(n).padStart(2, "0");

  /* ================= nội dung ================= */
  const DATA_VI = {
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
      stubHint: "kéo góc giấy sang phải để xé",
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
      mission: "Khi AI cùng viết tin và soạn bài, ai sẽ là người gác cổng, để lỗi sai và quảng cáo trá hình không đến được tay người đọc và người học?",
      missionSub: "Hai hướng nghiên cứu: Gác cổng tin tức thời AI · Giáo dục tiếng Trung",
      doneLabel: "Hành trang đã có",
      done: [
        ["6 năm", "học tiếng Trung · HSK6 251"],
        ["10+ năm", "học tiếng Anh · IELTS 7.0"],
        ["7", "công trình nghiên cứu · 2 bài đăng tạp chí"],
        ["10K", "thành viên cộng đồng Trạm Hán ngữ"],
        ["5K", "người theo dõi TikTok"]
      ]
    },
    planets: [
      {
        mark: "初探", key: "Chạm Ngõ", name: "Hành tinh Chạm Ngõ", line: "Những năm lời nói làm tôi đau, và thứ đã kéo tôi đứng dậy.",
        color: "#6FB8E6", size: 0.72, mood: "sad", land: "storm", pose: "sitstars",
        asteroids: [
          { title: "Bạo lực ngôn từ", when: "Lớp 7 – lớp 11 · 2017 – 2021", mood: "scared", pose: "hugknees",
            body: "Từ cuối lớp 7 đến hết lớp 11, tôi đi qua những năm bị bạo lực ngôn từ ở trường. Rồi tôi bắt đầu quan sát: một lời nói lan đi thế nào, và vì sao người ta tin nó.",
            lesson: "Tôi hiểu từ rất sớm rằng lời nói có thể làm người khác đau đến mức nào." },
          { title: "Những ngày tối nhất", when: "Những năm cấp 2, cấp 3", mood: "sad", pose: "back",
            body: "Có những năm tôi thu mình lại và nghi ngờ chính mình. Lên Hà Nội học cấp 3, tôi bắt đầu dùng ngôn ngữ theo hướng ngược lại: viết cho hai dự án thiện nguyện Firest và Libra, và thấy con chữ cũng có thể giúp những đứa trẻ khó khăn. Sau đó, tiếng Trung và trang văn của 史铁生 giúp tôi tìm lại sức mạnh.",
            lesson: "Sự nhạy cảm từng khiến tôi đau dần trở thành khả năng quan sát." },
          { title: "Học tiếng Trung", when: "Hè 2021", mood: "determined", pose: "write",
            body: "Ngay sau khi đạt IELTS 7.0, tôi rẽ sang một ngôn ngữ mới: tiếng Trung. Mỗi ngày tôi học 4–6 tiếng, và sau 10 tháng thì đạt HSK5.",
            photos: [{ doc: 1, dir: "ielts", n: 1, label: "IELTS 7.0", note: "Bảng điểm IELTS Academic, thi ngày 6/2/2021" }],
            wins: ["IELTS 7.0", "HSK5 sau 10 tháng"],
            lesson: "Lần này, tôi tự chọn thứ ngôn ngữ mình muốn học." },
          { title: "Cây hợp hoan", when: "2021", mood: "moved", pose: "holdstar",
            body: "Tôi đến với tiếng Trung qua phim ảnh và âm nhạc, nhưng thứ giữ tôi ở lại là cuộc đời và trang văn của 史铁生 (Sử Thiết Sinh).",
            list: ["Ngã xuống: năm 1969, ông về vùng nông thôn Thiểm Bắc lao động. Ở đó ông đổ bệnh, và năm 21 tuổi bị liệt cả hai chân.",
                   "Tăm tối: đang ở tuổi đẹp nhất, ông chỉ còn chiếc xe lăn. Ông mất phương hướng và không thấy con đường phía trước. Ngày nào ông cũng lăn xe vào vườn 地坛 (Địa Đàn) bỏ hoang gần nhà, ngồi đó từ sáng đến tối, còn mẹ ông lặng lẽ đi tìm con khắp vườn.",
                   "Sống lại: trong vườn Địa Đàn, ông dần hiểu rằng chết là việc không cần vội, sống thế nào mới là câu hỏi. Ông cầm bút viết. Về sau thận suy, mỗi tuần chạy thận ba lần, ông vẫn viết, và nói rằng nghề chính của mình là bị bệnh, viết văn chỉ là nghề tay trái.",
                   "Cây hợp hoan: trong 《合欢树》, ông kể mẹ nhặt về một mầm cây tưởng là cây trinh nữ, hoá ra là cây hợp hoan. Mẹ mất sớm, không kịp thấy con thành nhà văn; cây vẫn lớn lên và nở hoa.",
                   "Tôi đọc ông trong chính những ngày tối nhất của mình, và hiểu ra: 求知即是新生, học hỏi là được sinh ra lần nữa."],
            lesson: "Ngôn từ từng làm tôi đau, giờ kéo tôi trở lại. Mưa bắt đầu tạnh." }
        ]
      },
      {
        mark: "深耕", key: "Đào Sâu", name: "Hành tinh Đào Sâu", line: "Học tập, nghiên cứu, giải thưởng: những ngôi sao tôi tự thắp.",
        color: "#F2E199", size: 0.9, mood: "proud", land: "study", pose: "lookup",
        asteroids: [
          { title: "“很有意思”", when: "Đại học Hà Nội · 2022", mood: "shocked", pose: "wave",
            body: "Mới học, tôi khen một người bạn “很有意思”, tưởng là “ý tứ” theo nghĩa Hán Việt, hoá ra lại là “thú vị”. Thêm “对你” thì thành “có cảm tình với bạn”, còn “意思意思” lại là chuyện quà cáp.",
            lesson: "Nghĩa của một lời nói nằm ở ngữ cảnh và văn hoá. Người Việt học tiếng Trung dễ tự tin nhầm, vì tưởng vốn Hán Việt đã đủ." },
          { title: "Nghiên cứu khoa học", when: "2023 – 2026", mood: "curious", pose: "idea",
            body: "Từ một đề tài nhỏ về chữ 水 đến bài trên tạp chí, tôi theo đuổi một mạch: ngôn ngữ, truyền thông và niềm tin.",
            list: [["Trưởng nhóm: tính nước trong văn hoá Trung Hoa qua các từ ngữ chứa chữ 水, đối chiếu với tiếng Việt (kỷ yếu khoa).",
                    "Nước gắn liền với nền văn minh lúa nước của Trung Quốc và hiện diện trong mọi mặt đời sống, xã hội và tư duy. Bài viết phân tích hệ thống ngữ nghĩa của các từ ngữ chứa thành tố 水 để tìm hiểu quan niệm về tính nước của người Trung Quốc trên các phương diện đời sống, xã hội, tư tưởng, đồng thời đối chiếu với văn hoá Việt Nam để thấy nét chung và nét riêng của hai nền văn hoá."],
                   ["Tác giả chính: truyền thông số và xuất khẩu hàng hoá văn hoá ASEAN+3 (Tạp chí Kinh tế - Tài chính).",
                    "Dữ liệu bảng của 13 nước ASEAN+3 giai đoạn 2005 – 2024 cho thấy mức độ tham gia mạng xã hội tác động tích cực đến xuất khẩu hàng hoá văn hoá và sáng tạo; khả năng tiếp cận Internet cũng tích cực nhưng yếu hơn, còn quy mô người dùng mạng xã hội không có ý nghĩa. Hiệu quả của truyền thông số vì vậy phụ thuộc vào mức độ tương tác và khả năng biến sự hiện diện trực tuyến thành nhu cầu tiêu dùng. Bài đề xuất khai thác mạng xã hội hiệu quả hơn, phát triển hạ tầng và năng lực số, hỗ trợ doanh nghiệp và nhà sáng tạo quốc tế hoá sản phẩm văn hoá."],
                   ["Tác giả thứ hai: sở hữu trí tuệ, truyền thông số và tăng trưởng ASEAN+3 (Tạp chí Kinh tế - Tài chính).",
                    "Phân tích tác động của bảo hộ quyền sở hữu trí tuệ và truyền thông số đến tăng trưởng kinh tế tại ASEAN+3 giai đoạn 2014 – 2024 bằng mô hình FGLS trên dữ liệu bảng. Bằng sáng chế, FDI và số người dùng mạng xã hội đều có tác động tích cực, trong đó mạng xã hội tác động lớn nhất (0,297); độ mở thương mại tác động âm; đăng ký nhãn hiệu và lạm phát không có tác động đáng kể. Từ đó bài đề xuất tăng cường bảo hộ sở hữu trí tuệ, thúc đẩy chuyển đổi số và thu hút FDI chất lượng cao."],
                   ["Tác giả thứ hai: tổng quan về nội dung do AI tạo ra và niềm tin người tiêu dùng (chờ đăng).",
                    "Tổng quan tích hợp về mối quan hệ giữa nội dung do AI tạo ra và niềm tin người tiêu dùng trong thương mại điện tử và livestream bán hàng, chia thành bốn nhóm: mô tả và hình ảnh sản phẩm, đánh giá trực tuyến, phản hồi chatbot và nhân vật ảo. Niềm tin chịu ảnh hưởng của tính xác thực cảm nhận, sự gần gũi tâm lý, hiện diện xã hội và cảm giác kỳ lạ, đồng thời phụ thuộc vào nhiệm vụ mua sắm và cách công khai vai trò của AI. Bài đề xuất nghiên cứu sau cần phân định rõ vai trò của AI, đối tượng niềm tin và trách nhiệm của con người."],
                   ["Tác giả thứ ba: niềm tin và ý định dựa vào thông tin do AI cung cấp khi mua sắm của người tiêu dùng Việt Nam (chờ đăng).",
                    "Khảo sát trực tuyến 222 người từng dùng AI để tìm hiểu sản phẩm, dựa trên mô hình chấp nhận công nghệ (TAM) và lý thuyết về niềm tin vào hệ thống tự động. Cảm nhận hữu ích và dễ sử dụng đều có liên hệ thuận chiều với niềm tin vào thông tin AI; cả ba yếu tố đều có liên hệ thuận chiều với ý định dựa vào thông tin đó. Điểm niềm tin trung bình (3,28/5) thấp hơn các yếu tố còn lại (khoảng 3,7), gợi ý người dùng thấy AI tiện nhưng vẫn dè dặt. Thang đo tính dễ sử dụng và ý định chưa tách biệt rõ nên kết quả cần được diễn giải thận trọng. Bài đề xuất các nền tảng ghi rõ nguồn và thời điểm cập nhật của thông tin."],
                   ["Đồng tác giả: nhận thức về 旗袍 và áo dài của sinh viên qua mạng xã hội.",
                    "Khảo sát sinh viên Khoa Tiếng Trung, Đại học Hà Nội cho thấy sự “phân tầng nhận thức”: sinh viên năm đầu dễ bị thuật toán dẫn vào nội dung giải trí “phi lịch sử hoá” và mơ hồ về quy chuẩn trang phục, còn sinh viên năm cuối, nhờ kiến thức chuyên ngành, có tư duy phản biện và cách giải mã văn hoá trưởng thành hơn. Giáo dục chuyên ngành là biến số then chốt để hình thành nhận thức văn hoá đúng đắn; bài đề xuất nâng cao năng lực truyền thông và cải tiến giảng dạy."],
                   ["Khoá luận: thuật ngữ logistics trên báo Trung – Việt.",
                    "Khảo sát thuật ngữ logistics trên báo chí Trung – Việt giai đoạn 2015 – 2026, chia thành năm nhóm (vận tải, kho bãi, hải quan, quản lý chuỗi cung ứng, công nghệ logistics) và ba giai đoạn phát triển: bùng nổ thương mại điện tử xuyên biên giới, coi trọng sức chống chịu chuỗi cung ứng, chuyển đổi thông minh và xanh. Bảng hỏi 23 câu cho thấy người học thường dựa vào tiếng Anh nhưng còn khó khăn ở đối ứng từ Hán Việt, phân biệt khái niệm chuyên ngành và dùng thuật ngữ nhất quán. Khoá luận đề xuất xây dựng kho thuật ngữ ba ngữ Trung – Anh – Việt và quy trình dịch AI kết hợp hậu biên tập (MTPE)."]],
            photos: [{ doc: 1, dir: "paper", n: 2, label: "Hai bài trên Tạp chí Kinh tế - Tài chính", note: "Trang đầu hai bài báo: tác giả chính (kỳ 2, tháng 11/2026) và tác giả thứ hai (bản online, 9/2026)" }],
            wins: ["7 công trình", "2 bài đăng tạp chí", "2 bài chờ đăng"],
            lesson: "Ngôn ngữ không chỉ chở thông tin, mà còn kiến tạo ý nghĩa." },
          { title: "Đường lên HSK6", when: "2024 – 2026", mood: "determined", pose: "startrail",
            feat: ["Đại học Giao thông Tây An", "Học bổng một học kỳ · chương trình HSK6 trực tuyến"],
            body: "Tôi giành học bổng một học kỳ học trực tuyến chương trình HSK6 của Đại học Giao thông Tây An, đạt HSK6 năm 2025. Điểm chưa ưng, tôi thi lại.",
            photos: [{ doc: 1, dir: "hsk", n: 1, label: "HSK6 251 · HSKK cao cấp 72", note: "Bảng điểm HSK6 và HSKK cao cấp, thi ngày 17/10/2026" }],
            wins: ["HSK6 từ 236 lên 251", "HSKK cao cấp 72"],
            lesson: "Chưa ưng thì làm lại, và làm tốt hơn." },
          { title: "Giải thưởng", when: "2024 – 2025", mood: "happy", pose: "spin",
            body: "Hai lần tôi đứng ở nơi từng làm mình sợ nhất: trước người khác, và trước chính cuốn sách đã cứu mình.",
            list: ["Diễn vở Cinderella, cả đội đoạt giải Khuyến khích Cuộc thi diễn kịch bằng tiếng Hán mùa 2 (Đại học Đại Nam, 2024). Tôi học được rằng một câu thoại chỉ sống khi mình hiểu nhân vật và thật sự lắng nghe bạn diễn.",
                   "Dịch 《我与地坛》 dự Cuộc thi Dịch văn học Trung – Việt, Việt – Trung lần thứ nhất, cùng hơn 2.000 thí sinh. Tôi học được rằng dịch văn học là giữ được giọng của tác giả, chứ không chỉ đúng nghĩa từng chữ."],
            photos: [{ doc: 1, dir: "drama", n: 1, label: "Diễn kịch", note: "Giấy chứng nhận giải Khuyến khích, Đại học Đại Nam, 5/2024" },
                     { doc: 1, dir: "trans", n: 1, label: "Dịch văn học", note: "Giấy chứng nhận tham gia, hạng mục dịch Trung – Việt, 11/2025" }],
            wins: ["Giải Khuyến khích diễn kịch", "Chứng nhận tham gia dịch văn học"],
            lesson: "Có những cuốn sách mình đọc hai lần: một lần để được cứu, một lần để trao lại." },
          { title: "Gây quỹ bằng con chữ", when: "2019 – 2021", mood: "proud", pose: "heart",
            body: "Ngay trong những năm khó nhất, tôi viết nội dung cho hai dự án thiện nguyện.",
            list: ["Firest (2019 – 2020): đưa trang dự án lên 20.000 người theo dõi, gây quỹ cho trẻ em khó khăn.",
                   "Libra (2021): làm nội dung và PR, quyên khoảng 80 triệu đồng xây trường cho trẻ em vùng cao."],
            photos: [{ dir: "firest", n: 8, label: "Firest", note: "Chuyến đi đến với các em nhỏ, bán hàng gây quỹ trên phố đi bộ Hà Nội và hình minh hoạ của dự án" },
                     { dir: "libra", n: 4, label: "Libra", note: "Hậu trường bán đồ ăn gây quỹ và hình ảnh các bài viết" }],
            wins: ["20.000 người theo dõi", "80 triệu đồng gây quỹ"],
            lesson: "Lần đầu tiên, tôi dùng chính con chữ để làm một điều tốt." },
          { title: "Ngày tốt nghiệp", when: "2026", mood: "happy", pose: "yay",
            body: "Tốt nghiệp loại Giỏi, Cử nhân Ngôn ngữ Trung Quốc (Biên – Phiên dịch), Đại học Hà Nội. Bên cạnh đó là chương trình tiếng Pháp B1 và Chứng chỉ Nghiệp vụ Báo chí.",
            wins: ["Tốt nghiệp loại Giỏi", "GPA 3.38/4.0", "Tiếng Pháp B1", "Nghiệp vụ Báo chí"],
            lesson: "Bốn năm học để hiểu đúng một lời nói." }
        ]
      },
      {
        mark: "破界", key: "Vượt Giới Hạn", name: "Hành tinh Vượt Giới Hạn", line: "Đứng lớp, phiên dịch, xây cộng đồng, kể chuyện: những nơi tôi trao lại.",
        color: "#ECB44D", size: 1.08, mood: "determined", land: "work", pose: "dance",
        asteroids: [
          { title: "Gia sư", when: "2021 – nay", mood: "proud", pose: "wave2",
            body: "Người từng thu mình giờ đứng lớp mỗi tuần.",
            list: ["2021: bắt đầu gia sư tiếng Anh, ôn thi chuyên và thi đại học, và dạy tiếng Việt cho người nước ngoài.",
                   "2022: giáo viên, trợ giảng tiếng Anh ở Oxbridge Education.",
                   "2022, năm nhất đại học: bắt đầu gia sư tiếng Trung HSK 1–3; đến năm tư, tôi nhận thêm học viên HSK 4–5.",
                   "2025: dạy HSK 1–3 ở Trung tâm tiếng Trung Gia Minh theo giáo trình của trung tâm. Với từng học viên, tôi tự thiết kế bài tập riêng dựa trên phần bạn ấy đang yếu."],
            photos: [{ doc: 1, dir: "teach", n: 2, label: "Kết quả dạy học", note: "Học viên thi HSK3 ngày 5/12/2026 đạt 292/300; Trung tâm Gia Minh vinh danh Giáo viên triển vọng" }],
            wins: ["Học viên HSK3 đạt 292/300", "Giáo viên triển vọng · Gia Minh"],
            lesson: "Đứng lớp cho tôi thấy học viên Việt Nam hay sai ở đâu, và họ học từ những nguồn nào." },
          { title: "Phiên dịch", when: "2021 – nay", mood: "determined", pose: "armsopen",
            body: "Tôi dịch từ báo cáo y tế, phụ đề phim, truyện tranh đến hợp đồng, rồi phiên dịch Trung – Anh – Việt ở triển lãm, hội nghị và các buổi gặp đối tác.",
            photos: [{ dir: "interp", n: 6, label: "Tại sự kiện và nhà máy", note: "Liên hoan phim Quốc tế Hà Nội lần VIII, triển lãm thương mại và các buổi khảo sát nhà máy chế biến dứa" }],
            wins: ["Phiên dịch Trung – Anh – Việt", "Kính, xây dựng, in ấn, y tế…"],
            lesson: "Đứng giữa bàn đàm phán, tôi thấy một câu dịch lệch có thể đổi cả một thương vụ." },
          { title: "LIFE THH · Trạm Hán ngữ", when: "2024 – 2025", mood: "moved", pose: "heart",
            body: "Thực tập truyền thông doanh nghiệp ở LIFE THH, tôi xây Trạm Hán ngữ từ con số 0: một group học tiếng Trung và văn hoá, nơi người học hỏi mà không sợ bị cười. Tôi từng thiếu một nơi an toàn như thế.",
            list: ["Xây các trụ cột nội dung (content pillars) cho group.",
                   "Lập kế hoạch đăng bài theo tuần và theo tháng.",
                   "Theo dõi tương tác để chọn khung giờ đăng giúp bài có nhiều tương tác nhất."],
            wins: ["Từ 0 lên gần 10.000 thành viên"],
            lesson: "Đó là cách tôi trả ơn những điều đã nâng tôi dậy." },
          { title: "CLB & dự án", when: "2024 – 2026", mood: "happy", pose: "leap",
            body: "Ngoài giờ học và giờ làm, tôi viết nội dung và làm truyền thông cho một câu lạc bộ ở trường và một dự án cộng đồng.",
            list: ["CLB Bóng đá Đại học Hà Nội (1 – 6/2024): làm nội dung và PR cho trang Facebook 20.000 người theo dõi, giới thiệu trận đấu, lịch thi đấu và kết quả.",
                   "Tinh Linh (5 – 9/2026): phụ trách chính nội dung, PR và seeding cho dự án về thế giới bên trong con người, để bài viết được đăng và lan toả."],
            photos: [{ dir: "hanufc", n: 3, label: "CLB Bóng đá Đại học Hà Nội", note: "Gian hàng của CLB, lễ trao giải và sinh nhật 5 tuổi" },
                     { dir: "tinhlinh", n: 4, label: "Tinh Linh", note: "Tôi phụ trách nội dung, PR và seeding; hình ảnh do ban thiết kế của dự án thực hiện" }],
            wins: ["Trang 20.000 người theo dõi", "Nội dung – PR – Seeding"],
            lesson: "Mỗi cộng đồng có một giọng nói riêng. Muốn viết cho họ, trước hết phải biết lắng nghe." },
          { title: "Hưng Thịnh Phát", when: "12/2025 – 4/2026", mood: "determined", pose: "run",
            body: "Phiên dịch kiêm hành chính ở Hưng Thịnh Phát, công ty con của Shenzhen Chasing Technology: phiên dịch Trung – Việt, tìm khách hàng, soạn báo giá và hợp đồng, nghiệm thu tại công trình.",
            photos: [{ dir: "htp", n: 3, label: "Hưng Thịnh Phát", note: "Vận chuyển và bốc dỡ kính tấm khổ lớn" }],
            wins: ["Phiên dịch toàn thời gian"],
            lesson: "Ngôn ngữ chỉ có giá trị khi giúp hai bên thật sự hiểu nhau." },
          { title: "RR Donnelley", when: "5/2026 – 10/2026", mood: "embarrassed", pose: "sleep",
            body: "Account Executive – CSR: quản lý trọn chu trình đơn hàng, từ nhà cung cấp, chứng từ, thông quan đến giao hàng, và làm đầu mối với khách hàng lớn. Ban ngày đi làm, buổi tối viết nghiên cứu.",
            photos: [{ dir: "rrd", n: 6, label: "RR Donnelley", note: "Cùng đồng nghiệp, Lễ hội âm nhạc vải thiều RRD 2026, triển lãm hí khúc và chuyến đi Trung Quốc" }],
            wins: ["Account Executive – CSR"],
            lesson: "Bận rộn không phải lý do để dừng lại." },
          { title: "TikTok", when: "2026 – nay", mood: "happy", pose: "headphones",
            body: "Tôi chia sẻ động lực học, mẹo ôn thi và cả hành trình săn học bổng, kể công khai cả những lần chưa thành công. Song song, tôi dịch và biên tập nội dung văn hoá Trung Hoa cho Mộng Trung Hoa.",
            photos: [{ dir: "tiktok", n: 4, label: "TikTok", note: "Bìa video về ôn thi HSK và chứng chỉ CAE" },
                     { dir: "mongtrunghoa", n: 3, label: "Mộng Trung Hoa 中国梦", note: "Hình ảnh các bài viết về du học Trung Quốc" }],
            wins: ["5.000+ người theo dõi trong chưa đầy 7 tháng"],
            lesson: "Một câu chuyện được kể thật có thể làm ai đó bớt cô đơn." },
          { title: "Gloweb", when: "10/2026 – nay", mood: "moved", pose: "twirl",
            body: "Ở một startup website cưới và sự kiện, tôi phụ trách nội dung và giữ vai trò chính ở mảng sales – marketing.",
            list: ["Xây chiến lược nội dung và các trụ cột nội dung (content pillars), kể những chuyện tình xuyên văn hoá.",
                   "Liên hệ các xưởng in để mở rộng thêm mảng thiệp cưới giấy.",
                   "Tìm và liên hệ khách hàng tiềm năng.",
                   "Kết nối với các wedding planner để tiến tới hợp tác."],
            photos: [{ dir: "gloweb", n: 4, label: "Gloweb", note: "Mẫu website và thiệp cưới của công ty" }],
            wins: ["Phụ trách nội dung", "Sales – Marketing"],
            lesson: "Mỗi câu chuyện tình là một cây cầu giữa hai nền văn hoá." },
          { title: "Disco Hi-Tec", when: "12/2026 – nay", mood: "curious", pose: "idea",
            body: "Sales Assistant ở Disco Hi-Tec Việt Nam (Hà Nội): phiên dịch và biên dịch Trung – Anh giữa kỹ sư bán hàng và khách hàng về thiết bị sản xuất bán dẫn, soạn báo giá, giữ liên lạc với khách và theo dõi hậu mãi.",
            photos: [{ dir: "disco", n: 2, label: "DISCO", note: "Hình ảnh của công ty: gian hàng triển lãm và đội ngũ" }],
            wins: ["Phiên dịch Trung – Anh", "Thiết bị bán dẫn"],
            lesson: "Ở ngành kỹ thuật cao, dịch đúng một thuật ngữ là giữ được niềm tin của cả hai phía." }
        ]
      },
      {
        mark: "致远", key: "Vươn Xa", name: "Hành tinh Vươn Xa", line: "Một lá thư không đỗ, một câu hỏi rõ hơn, và con đường phía trước.",
        color: "#6FB8E6", size: 1.26, mood: "proud", land: "dawn", pose: "telescope",
        asteroids: [
          { title: "Trượt CSC 2026", when: "2026", mood: "shocked", pose: "back",
            body: "Lần đầu nộp hồ sơ học bổng CSC vào ngành Truyền thông quốc tế, Đại học Nhân dân Trung Quốc (RUC), tôi không đỗ. Tôi đọc lại kế hoạch của chính mình như cách rà một nguồn tin, và thấy nó nói nhiều về con người tôi muốn trở thành, nhưng chưa trả lời được câu hỏi quan trọng nhất.",
            table: [["", "Năm ngoái", "Năm nay"],
                    ["Học để làm gì?", "Làm “cầu nối văn hoá”", "Trả lời một câu hỏi cụ thể: khi AI cùng viết tin, ai gác cổng?"],
                    ["Tạo ra gì?", "Thúc đẩy hiểu biết hai nước", "Bằng chứng thực nghiệm và quy trình phân công người – AI cho toà soạn"],
                    ["Cho ai?", "“Nhân dân hai nước”", "Biên tập viên, toà soạn, giáo viên và người học Việt Nam"]],
            lesson: "Lý tưởng thì vẫn vậy; điều tôi đổi là cách làm." },
          { title: "Hoàn thiện bản thân", when: "2026", mood: "determined", pose: "reachstar",
            body: "Những tháng sau đó, tôi vừa đi làm toàn thời gian vừa viết nghiên cứu và thi lại HSK. Tôi mở kênh TikTok để tiếp tục theo đuổi niềm đam mê với văn hoá Trung Hoa, và kể công khai hành trình săn học bổng, cả những lần chưa thành công. Kênh cũng là nơi tôi tự thực hành nghề truyền thông mình muốn theo đuổi: lên ý tưởng, viết kịch bản, dựng video, rồi đọc số liệu để hiểu khán giả tin và dừng lại ở nội dung nào.",
            wins: ["2 bài Tạp chí Kinh tế - Tài chính", "HSK6 từ 236 lên 251", "5.000+ người theo dõi TikTok"],
            lesson: "Một lá thư không đỗ không phải là dấu chấm hết. Càng ngã, càng lớn." },
          { title: "Khi không ai gác cổng", when: "2025 – 2026", mood: "angry", pose: "wand",
            body: "Ba phát hiện đến gần như cùng lúc, ở ba nơi tôi đang đứng. Điểm chung của chúng: nội dung sai hoặc gây hiểu lầm đã đi thẳng đến người nhận, vì khâu kiểm duyệt bị bỏ qua.",
            list: ["Lớp học: trong gần 100 tập podcast luyện nghe, hơn 60 tập sai pinyin, đúng những lỗi học viên sẽ nhại theo. Không ai rà lại trước khi phát hành.",
                   "Báo chí: nhiều bài PR được trình bày như tin tức, mỗi nước “ngụy trang” một kiểu, và lọt qua khâu biên tập.",
                   "AI: nhân vật AI 方桃子 quảng cáo kính áp tròng rồi bị gỡ, vì khán giả cho rằng AI không thể có trải nghiệm thật. Khi AI tạo sinh bắt đầu cùng viết nội dung, câu hỏi không còn là có dùng AI hay không, mà là ai kiểm tra, và kiểm tra ở khâu nào."],
            lesson: "Câu chuyện từng làm tôi đau đang lặp lại ở quy mô lớn hơn, và giờ tôi có công cụ để nghiên cứu nó." },
          { title: "Hướng đi phía trước", when: "Hai hướng, một câu hỏi", mood: "curious", pose: "telescope",
            body: "Khi AI cùng viết, nên chia việc giữa người và AI thế nào để khâu gác cổng không bị lỏng? Sau thạc sĩ, tôi muốn mang câu trả lời về các toà soạn và lớp học tiếng Trung ở Việt Nam. Chi tiết nằm trong kế hoạch học tập của tôi.",
            dirs: [["Truyền thông", "人机分工模式对新闻把关效果的影响：基于生成式AI辅助新闻写作的实验研究"],
                   ["Giáo dục tiếng Trung", "AI生成中文教学视听内容的来源标注对越南汉语学习者信任、纠错与学习效果的影响研究"]],
            lesson: "Sự thấu hiểu giữa hai nước bắt đầu từ những lời người ta nghe mỗi ngày, và tôi muốn những lời ấy đáng tin hơn." }
        ]
      }
    ],
    end: {
      title: "Trạm cuối · Hành tinh hoa",
      heading: "Hái một bông hoa, hoặc trồng một bông",
      hint: "Bấm vào một bông hoa để nhận lời chúc. Để lại lời nhắn, một bông hoa mới sẽ mọc lên.",
      quote: "Kính gửi thầy cô, cảm ơn thầy cô đã đọc đến đây. Ngôn ngữ từng làm tôi đau, và cũng chính ngôn ngữ giúp tôi đứng dậy. Tôi mong được tiếp tục học tập và nghiên cứu ở Trung Quốc, để trao lại sức mạnh ấy cho nhiều người hơn. Kính mong nhận được góp ý của thầy cô.",
      sign: "Kim Chi",
      letterTitle: "Thư gửi thầy cô",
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
      planted: "Cảm ơn vì đã là một phần của khu vườn xinh đẹp này"
    }
  };

  /* ================= ngôn ngữ =================
     Bản dịch nằm trong i18n.js. Khách mới vào sẽ chọn ngôn ngữ trước; lựa chọn được nhớ (localStorage "kc-lang"). */
  const I18N = window.KC_I18N || { vi: { ui: {} } };
  const LANGS = [["en", "English"], ["zh", "中文"], ["vi", "Tiếng Việt"]];
  const merge = (a, b) => {
    if (b === undefined) return a;
    if (Array.isArray(a)) return a.map((x, k) => merge(x, b[k]));
    if (a && typeof a === "object") { const o = { ...a }; for (const k in b) o[k] = merge(a[k], b[k]); return o; }
    return b;
  };
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k]);
  let saved = null; try { saved = localStorage.getItem("kc-lang"); } catch {}

  function boot(lang) {
  const DATA = merge(DATA_VI, (I18N[lang] || {}).data);
  const U = { ...I18N.vi.ui, ...((I18N[lang] || {}).ui || {}) };
  document.documentElement.lang = { en: "en", zh: "zh-Hans", vi: "vi" }[lang] || "vi";
  document.title = U.docTitle;
  document.getElementById("hint").textContent = U.hint;
  document.getElementById("route").setAttribute("aria-label", U.route);

  /* ================= hình vẽ ================= */
  // cô gái: mỗi dáng là một ảnh riêng trong images/girl/, chọn theo từng câu chuyện
  const POSE_BY_MOOD = { calm: "back", happy: "twirl", sad: "hugknees", scared: "hugknees", shocked: "back", angry: "wand", determined: "run",
    proud: "reachstar", curious: "lookup", moved: "holdstar", embarrassed: "sleep", smug: "leap" };
  const poseOf = (o) => o.pose || POSE_BY_MOOD[o.mood] || "back";
  // động: images/girl/ là ảnh loop (từ cosmic-girl-motion-kit); người bật giảm chuyển động thấy ảnh tĩnh trong images/girl/still/
  const GIRL = reduced ? "images/girl/still/" : "images/girl/";
  const girl = (pose, cls = "") => `<img class="girl ${cls}" src="${GIRL}${pose}.webp?v=2" alt="" aria-hidden="true" draggable="false" decoding="async">`;

  // mặt đất của từng hành tinh: một hành tinh vẽ tay cỡ lớn, cô gái đứng trên đỉnh.
  // Khung 1400 × 500; đỉnh hành tinh ở y = 230 (cách đáy 270, khớp với vị trí cô gái trong css).
  const GROUND = { storm: "ice", study: "moon", work: "mars", dawn: "neptune" };
  function land(p) {
    const R = 900, cx = 700, cy = 230 + R;
    return `<svg class="land" viewBox="0 0 1400 500" preserveAspectRatio="xMidYMax slice" style="--pc:${p.color}" aria-hidden="true">
      <image class="ground-img" href="images/planets/ground-${GROUND[p.land] || "moon"}.webp" x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" preserveAspectRatio="xMidYMin meet"/>
    </svg>`;
  }

  /* ================= dựng trang ================= */
  const track = document.getElementById("track");
  const T = DATA.ticket, B = DATA.board, E = DATA.end;
  const pages = [];
  const page = (id, cls, html, label) => { pages.push({ id, label }); return `<section class="page ${cls}" id="${id}" aria-label="${esc(label)}">${html}</section>`; };

  // bản đồ đường bay ở trang Lịch trình: toạ độ % của 4 hành tinh, đường bay đi qua từng điểm
  const FM = [[12, 59], [37, 41], [63, 59], [88, 41]];
  // trả về từng đoạn cong riêng (điểm đầu → hành tinh 1 → … → điểm cuối) để vẽ lần lượt, khớp lúc từng hành tinh hiện ra
  function flightPath(W = 100, H = 100) {
    const pts = [[1, 67], ...FM, [99, 33]].map(([x, y]) => [+(x * W / 100).toFixed(1), +(y * H / 100).toFixed(1)]), segs = [];
    for (let k = 0; k < pts.length - 1; k++) {           // Catmull-Rom → Bézier cho đường cong mượt
      const p0 = pts[k - 1] || pts[k], p1 = pts[k], p2 = pts[k + 1], p3 = pts[k + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      segs.push(`M${p1.join(" ")} C${c1.map((v) => v.toFixed(2)).join(" ")} ${c2.map((v) => v.toFixed(2)).join(" ")} ${p2.join(" ")}`);
    }
    return segs;
  }

  let html = "";
  // 1 · sân ga: cô gái và tấm vé
  html += page("ve", "pg-ticket", `
    <div class="platform">
      <div class="cat-hold">${girl("wave", "k-hold")}<div class="cat cat-buddy" data-cat="idle" aria-hidden="true"></div><p class="say bubble">${esc(T.say)}</p></div>
      <div class="ticket" id="ticket">
        <div class="t-main">
          <div class="t-name"><span class="nm">Kim Chi</span><span class="han">阮金芝</span></div>
          <dl>${T.fields.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
          <div class="stamp" aria-hidden="true">${esc(T.boarded)}<small>KC · 2026</small></div>
        </div>
        <div class="t-stub" id="stub" aria-hidden="true">
          <span class="t-head">${esc(T.head)}</span>
          <span class="mono to">${esc(T.no)} · ${esc(U.planets4)}</span>
          <span class="tear-hint">${esc(T.stubHint)}</span>
          <span class="curl"></span>
        </div>
      </div>
      <div class="t-side">
        <div class="t-tags">
          <div class="t-card card card--glass">
            <span class="t-label">${esc(T.traitsLabel)}</span>
            <div class="t-row">${T.traits.map(([m, n]) => `<span class="chip"><b>${m}</b>${esc(n)}</span>`).join("")}</div>
          </div>
          <div class="t-card t-bag card card--gold">
            <span class="t-label">${esc(T.bagLabel)}</span>
            <div class="t-row">${T.bags.map(([m, n]) => `<span class="chip bag"><b>${m}</b>${esc(n)}</span>`).join("")}</div>
          </div>
        </div>
        <div class="board-cta">
          <button class="btn btn--primary btn--lg btn--block" id="onboard" type="button"><span class="tx">${esc(T.cta)}</span></button>
          <p class="t-caption">${esc(T.ctaNote)}</p>
        </div>
      </div>
    </div>
    <div class="dock">${girl("leap", "flyer")}</div>`, U.stops[0]);

  // 2 · lịch trình (overview)
  html += page("lich-trinh", "pg-board", `
    <div class="board-wrap">
      <div class="board-head">
        <h2 class="mono">${esc(B.title)}</h2>
        <div class="motto card card--gold"><span class="t-label">${esc(B.mottoSub)}</span><p><span class="han">${esc(B.motto)}</span>${esc(B.mottoLine)}</p></div>
      </div>
      <div class="flightmap" aria-label="${esc(U.flightmapAria)}">
        <svg class="fm-path" viewBox="0 0 100 100" aria-hidden="true">${flightPath().map((d, k) => `<path d="${d}" pathLength="1" style="--k:${k}"/>`).join("")}</svg>
        ${DATA.planets.map((p, i) => { const [x, y] = FM[i], n = DATA.planets.length; return `
        <button class="fm-stop ${i % 2 ? "up" : "down"}" type="button" data-go="${i + 2}" style="--x:${x}%;--y:${y}%;--pc:${p.color};--ax:${[0.28, 0.5, 0.5, 0.72][i] ?? 0.5};--i:${i}">
          <img class="fm-planet" src="images/planets/ground-${GROUND[p.land] || "moon"}.webp" alt="" draggable="false">
          <span class="fm-card card">
            <span class="t-label">${esc(i === 0 ? U.depart : i === n - 1 ? U.arrive : fmt(U.stopN, { n: two(i + 1) }))}</span>
            <span class="fm-title"><span class="han">${p.mark}</span><b>${esc(p.key)}</b></span>
            <span class="fm-line">${esc(p.line)}</span>
            <span class="fm-meta">${esc(fmt(U.leg, { n: two(i + 1), k: p.asteroids.length }))}</span>
          </span>
        </button>`; }).join("")}
      </div>
      <div class="board-low">
        <div class="mission card"><span class="lbl">${esc(B.missionLabel)}</span><p>${esc(B.mission)}</p><small>${esc(B.missionSub)}</small></div>
        <div class="done card"><span class="lbl">${esc(B.doneLabel)}</span>${B.done.map(([n, t]) => `<div><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join("")}</div>
      </div>
    </div>`, U.stops[1]);

  // 3–6 · bốn hành tinh
  // tiểu hành tinh xếp thành vòng cung giữa tiêu đề và mặt đất
  const spot = (j, n) => { const t = n > 1 ? j / (n - 1) : .5; return [10 + 80 * t, 64 - 22 * Math.sin(Math.PI * t)]; };
  // tiểu hành tinh: cùng một hình vẽ tay (images/asteroid.webp), mỗi viên xoay một góc khác để không trùng nhau
  const ROT = [0, 68, 142, 205, 280, 32, 110, 250];
  DATA.planets.forEach((p, i) => {
    const off = DATA.planets.slice(0, i).reduce((n, q) => n + q.asteroids.length, 0);
    html += page(`hanh-tinh-${i + 1}`, `pg-planet${p.asteroids.length % 2 || p.size > 1.2 ? " mid" : ""}`, `
      <div class="p-head" style="--pc:${p.color}">
        <span class="mk">${p.mark}</span>
        <span class="lbl">${esc(fmt(U.planetLbl, { n: two(i + 1) }))} · ${esc(U.ages[i])}</span>
        <h2>${esc(p.name)}</h2>
        <p>${esc(p.line)}</p>
      </div>
      <div class="belt" style="--pc:${p.color}">${p.asteroids.map((a, j) => `
        <button class="rock" type="button" data-p="${i}" data-a="${j}" style="--x:${spot(j, p.asteroids.length)[0].toFixed(1)}%;--y:${spot(j, p.asteroids.length)[1].toFixed(1)}%;--d:${(j * 0.7).toFixed(1)}s">
          <span class="orb"><img src="images/asteroid.webp" alt="" draggable="false" decoding="async" style="rotate:${ROT[(off + j) % ROT.length]}deg${(off + j) % 2 ? ";scale:-1 1" : ""}"><span class="num">${two(j + 1)}</span></span>
          <span class="rl">${esc(a.title)}</span>
        </button>`).join("")}</div>
      ${land(p)}
      <img class="girl planet-cat" src="${GIRL}${poseOf(p)}.webp?v=2" alt="" aria-hidden="true" draggable="false" style="--ps:${p.size}">
      <div class="cat pcat" data-cat="idle" aria-hidden="true"></div>
      <p class="tap mono">${esc(U.tap)}</p>`, p.name);
  });

  // 7 · trạm cuối: hành tinh hoa
  html += page("tram-cuoi", "pg-end", `
    <div class="end-top scroll-y">
      <div class="end-left">
        <span class="lbl">${esc(E.title)}</span>
        <h2>${esc(E.heading)}</h2>
        <div class="letter card card--gold">
          <h3>${esc(E.letterTitle)}</h3>
          <p class="quote">${esc(E.quote)}</p>
          <p class="sign">${esc(E.sign)}</p>
        </div>
        <div class="wishcard card card--glass" id="wish" aria-live="polite" hidden></div>
      </div>
      <div class="end-right">
        <div class="book card">
          <h3>${esc(E.bookTitle)}</h3>
          <p class="end-hint">${esc(E.hint)}</p>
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
      <div class="g-clip"><div class="g-ground"></div></div>
      <div class="g-clip g-front" aria-hidden="true"><div class="g-ground"></div></div>
      ${girl("moon", "garden-girl")}
      <div class="cat cat-sleep" data-cat="sleep" aria-hidden="true"></div>
    </div>`, U.stops[6]);

  track.innerHTML = html;

  /* ================= tuyến bay (thanh trên cùng) ================= */
  // vẽ đường bay theo đúng kích thước điểm ảnh (không kéo giãn), để từng đoạn vẽ dần chính xác
  const fmSvg = document.querySelector(".fm-path");
  const fitPath = () => {
    if (!fmSvg) return;
    const W = Math.round(fmSvg.clientWidth), H = Math.round(fmSvg.clientHeight);
    if (!W || !H) return;
    fmSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    flightPath(W, H).forEach((d, k) => fmSvg.children[k] && fmSvg.children[k].setAttribute("d", d));
  };
  fitPath(); addEventListener("resize", fitPath);

  const route = document.getElementById("route");
  const stopNames = U.stops;
  route.innerHTML = `<div class="line"><span class="fill"></span>${stopNames.map((s, i) => `
    <button class="stop" type="button" data-go="${i}" style="--i:${i}"><span class="dot"></span><span class="nm">${esc(s)}</span></button>`).join("")}
    <span class="mini-ship"></span></div>`;
  const fill = route.querySelector(".fill"), mini = route.querySelector(".mini-ship"), stops = [...route.querySelectorAll(".stop")];

  /* ================= mèo đồng hành =================
     Ảnh: images/cat/<trạng thái>.webp, mỗi file là một dải khung 192px (lấy từ cat-motion-kit, chỉ giữ các trạng thái sạch).
     [số khung, khung/giây, có lặp không] */
  const CAT = { idle: [4, 5, 1], blink: [4, 5, 0], walk: [8, 8, 1], happy: [4, 5, 0], curious: [4, 5, 0], sleep: [4, 5, 1], tail: [4, 5, 1], wink: [4, 5, 0] };
  Object.keys(CAT).forEach((k) => { const im = new Image(); im.src = `images/cat/${k}.webp`; });
  const cats = new Map();
  function cat(el) {
    if (cats.has(el)) return cats.get(el);
    let timer = 0, state = "";
    const rest = el.dataset.cat || "idle";
    const play = (name, fps) => {
      const [n, f, loop] = CAT[name];
      clearTimeout(timer); state = name;
      el.style.backgroundImage = `url("images/cat/${name}.webp")`;
      el.style.backgroundSize = `${n * 100}% 100%`;
      let i = 0;
      const tick = () => {
        el.style.backgroundPosition = `${(i / (n - 1)) * 100}% 0`;
        if (reduced) return;
        if (++i === n) { if (loop) i = 0; else { timer = setTimeout(() => play(rest), 1000 / (fps || f)); return; } }
        timer = setTimeout(tick, 1000 / (fps || f));
      };
      tick();
    };
    const c = { el, play, get state() { return state; } };
    cats.set(el, c); play(rest);
    return c;
  }
  document.querySelectorAll(".cat").forEach(cat);
  setInterval(() => cats.forEach((c) => { if (c.state === "idle" && Math.random() < 0.5) c.play("blink"); }), 5200);
  // mèo ở sân ga: rê chuột thì vẫy đuôi, bấm thì vui
  const buddy = cat(document.querySelector(".cat-buddy"));
  buddy.el.addEventListener("pointerenter", () => buddy.play("tail"));
  buddy.el.addEventListener("pointerleave", () => buddy.play("idle"));
  buddy.el.addEventListener("click", () => buddy.play("happy"));
  const sleeper = cat(document.querySelector(".cat-sleep"));
  sleeper.el.addEventListener("click", () => sleeper.play("wink"));

  // mèo trên mỗi hành tinh: ngồi cạnh cô gái, bấm tiểu hành tinh nào thì đi tới ngồi lên đó
  const CS = () => (innerWidth < 761 ? 64 : 92);                 // cỡ mèo (px)
  const relTo = (pg, el) => { const a = pg.getBoundingClientRect(), b = el.getBoundingClientRect(); return { x: b.left - a.left, y: b.top - a.top + pg.scrollTop, w: b.width, h: b.height }; };
  function seatByGirl(pg) {
    const el = pg.querySelector(".pcat"), g = pg.querySelector(".planet-cat");
    if (!el || !g) return;
    const r = relTo(pg, g), cs = CS();
    el.style.transition = "none";
    el.style.left = `${r.x + r.w * 0.82}px`; el.style.top = `${r.y + r.h - cs * 0.9}px`;
    el.classList.remove("flip"); el.dataset.at = "";
  }
  // đặt mèo cạnh cô gái lần đầu vào trang (chờ ảnh cô gái tải xong để đo đúng)
  function seatOnce(pg) {
    if (!pg || pg.dataset.seated || !pg.querySelector(".pcat")) return;
    const g = pg.querySelector(".planet-cat");
    if (g.complete && g.naturalHeight) { pg.dataset.seated = "1"; requestAnimationFrame(() => seatByGirl(pg)); }
    else g.addEventListener("load", () => seatOnce(pg), { once: true });
  }
  addEventListener("resize", () => document.querySelectorAll(".pg-planet").forEach((pg) => { if (pg.dataset.seated) seatByGirl(pg); }));
  let catBusy = false;
  function catTo(pi, ai, done) {
    const pg = document.getElementById(`hanh-tinh-${pi + 1}`), el = pg && pg.querySelector(".pcat");
    const rock = pg && pg.querySelectorAll(".rock")[ai];
    if (!el || !rock || reduced) { done && done(); return; }
    if (el.dataset.at === String(ai)) { cat(el).play("happy"); done && done(); return; }
    const o = relTo(pg, rock.querySelector(".orb")), cs = CS();
    const x = o.x + o.w / 2 - cs / 2, y = o.y - cs * 0.78;
    const x0 = parseFloat(el.style.left) || x, y0 = parseFloat(el.style.top) || y;
    const dur = Math.min(1100, 320 + Math.hypot(x - x0, y - y0) * 0.9);
    el.classList.toggle("flip", x < x0);
    cat(el).play("walk", 13);
    el.style.transition = `left ${dur}ms cubic-bezier(.45,0,.3,1), top ${dur}ms cubic-bezier(.2,0,.3,1)`;
    el.style.left = `${x}px`; el.style.top = `${y}px`;
    el.dataset.at = String(ai); catBusy = true;
    setTimeout(() => { catBusy = false; cat(el).play("curious"); done && done(); }, dur);
  }

  /* ================= bay giữa các hành tinh lớn =================
     Mèo bay từ hành tinh đang đứng sang hành tinh đích; tới nơi, hành tinh đích phóng to thành mặt đất của trang,
     rồi các tiểu hành tinh mới lần lượt hiện ra. */
  const groundOf = (i) => (i >= 2 && i < 2 + DATA.planets.length ? GROUND[DATA.planets[i - 2].land] || "moon" : i === 2 + DATA.planets.length ? "jupiter" : "");
  const warp = document.createElement("div");
  warp.className = "warp"; warp.setAttribute("aria-hidden", "true");
  warp.innerHTML = `<img class="wp wp-from" alt=""><img class="wp wp-to" alt=""><div class="cat w-cat" data-cat="walk"></div>`;
  document.body.appendChild(warp);
  const wFrom = warp.querySelector(".wp-from"), wTo = warp.querySelector(".wp-to"), wCat = cat(warp.querySelector(".w-cat"));
  let warping = false;
  const canWarp = () => !reduced && innerWidth > 760;
  function doWarp(a, b, land) {
    warping = true;
    const W = innerWidth, H = innerHeight, dir = b > a ? 1 : -1, size = Math.min(W, H) * 0.3, cs = 120;
    const A = { x: dir > 0 ? W * 0.2 : W * 0.8, y: H * 0.62 }, B = { x: dir > 0 ? W * 0.8 : W * 0.2, y: H * 0.36 };
    const place = (img, P, src) => { img.hidden = !src; if (src) img.src = `images/planets/ground-${src}.webp`; Object.assign(img.style, { width: `${size}px`, height: `${size}px`, left: `${P.x - size / 2}px`, top: `${P.y - size / 2}px`, transform: "none", opacity: 1 }); };
    place(wFrom, A, groundOf(a)); place(wTo, B, groundOf(b));
    const c = wCat.el;
    c.classList.toggle("flip", dir < 0);
    const p0 = { x: (groundOf(a) ? A.x : dir > 0 ? -cs : W + cs) - cs / 2, y: (groundOf(a) ? A.y - size / 2 - cs * 0.75 : H * 0.5) };
    const p2 = { x: B.x - cs / 2, y: B.y - size / 2 - cs * 0.75 }, p1 = { x: (p0.x + p2.x) / 2, y: Math.min(p0.y, p2.y) - H * 0.22 };
    Object.assign(c.style, { left: `${p0.x}px`, top: `${p0.y}px`, opacity: 1 });
    wCat.play("walk", 14);
    warp.classList.add("on");
    const fly = 1050, t0 = performance.now() + 250;
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / fly)), e = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, u = 1 - e;
      c.style.left = `${u * u * p0.x + 2 * u * e * p1.x + e * e * p2.x}px`;
      c.style.top = `${u * u * p0.y + 2 * u * e * p1.y + e * e * p2.y}px`;
      c.style.rotate = `${dir * (1 - 2 * e) * -14}deg`;
      if (t < 1) requestAnimationFrame(step); else arrive();
    };
    requestAnimationFrame(step);
    const arrive = () => {
      wCat.play("happy");
      const pg = pageEls[b];
      pg.classList.add("hold");
      track.scrollTo({ left: b * track.clientWidth, behavior: "auto" });
      onScroll();
      // phóng hành tinh đích tới đúng chỗ mặt đất của trang (khung 1400 × 500, đỉnh cách đáy 270, bán kính 900)
      let dest;
      const g = pg.querySelector(".ground-img, .g-ground");
      if (g) { const r = g.getBoundingClientRect(); dest = { x: r.left, y: r.top, w: r.width }; }
      else dest = { x: W / 2 - W, y: H * 0.6, w: W * 2 };
      const sc = dest.w / size;
      wTo.style.transformOrigin = "0 0";
      wTo.animate([{ transform: "none" }, { transform: `translate(${dest.x - (B.x - size / 2)}px, ${dest.y - (B.y - size / 2)}px) scale(${sc})` }],
        { duration: 750, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" });
      wFrom.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, delay: 250, fill: "forwards" });
      setTimeout(() => {
        warp.classList.remove("on");
        setTimeout(() => {
          pg.classList.remove("hold");
          seatByGirl(pg); const pc = pg.querySelector(".pcat"); if (pc) cat(pc).play("happy");
          [wTo, wFrom, c].forEach((el) => el.getAnimations().forEach((an) => an.cancel()));
          warping = false; target = b; flying = Date.now() - 900;
          land && land();
        }, 280);
      }, 800);
    };
  }

  /* ================= điều hướng ngang ================= */
  const pageEls = [...track.querySelectorAll(".page")];
  const cur = () => Math.round(track.scrollLeft / track.clientWidth);
  // while a smooth flight is under way, count from where the ship is heading, not where it is
  let target = 0, flying = 0;
  const from = () => (Date.now() - flying < 900 ? target : cur());
  const go = (i) => {
    i = Math.max(0, Math.min(pageEls.length - 1, i));
    if (warping) return;
    const now = cur();
    if (canWarp() && i !== now && groundOf(i)) { doWarp(now, i); return; }
    target = i; flying = Date.now();
    track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };
  let lastWheel = 0, fired = false;
  track.addEventListener("wheel", (e) => {
    if (drawerOpen) return;
    const inner = e.target.closest(".scroll-y");
    if (inner && inner.scrollHeight > inner.clientHeight + 2) {
      const atTop = inner.scrollTop <= 0, atEnd = inner.scrollTop + inner.clientHeight >= inner.scrollHeight - 2;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atEnd)) return;     // let the page scroll itself first
    }
    e.preventDefault();
    // Một lần vuốt = một trang. Trackpad và Magic Mouse còn bắn sự kiện quán tính 1–2 giây sau khi dừng tay,
    // nên chỉ coi là lần vuốt mới khi đã im lặng ít nhất 240ms; mọi sự kiện trong cùng một lần vuốt bị bỏ qua.
    const now = Date.now();
    if (now - lastWheel > 240) fired = false;
    lastWheel = now;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;   // vuốt ngang hay dọc đều tính
    if (warping || fired || Math.abs(d) < 4) return;
    fired = true;
    go(from() + (d > 0 ? 1 : -1));
  }, { passive: false });
  addEventListener("keydown", (e) => {
    if (viewerKey(e)) return;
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
    // vườn hoa mọc một lần khi khách tới trạm cuối; mọc xong thì giữ nguyên
    const endPg = pageEls[pageEls.length - 1];
    if (c === pageEls.length - 1 && !endPg.dataset.grew) { endPg.dataset.grew = "1"; setTimeout(() => endPg.classList.add("settled"), 5000); }
    seatOnce(pageEls[c]);
    if (c > 0) document.getElementById("hint").classList.add("gone");
  }
  track.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();
  if (matchMedia("(pointer: coarse)").matches) document.getElementById("hint").textContent = U.swipe;
  setTimeout(() => pageEls[0].classList.add("here"), 60);

  /* ================= lên tàu: bấm nút → soát vé, xé cuống → cất cánh ================= */
  const ticket = document.getElementById("ticket"), onboard = document.getElementById("onboard");
  const ctaText = onboard.querySelector(".tx"), stub = document.getElementById("stub"), stubHint = stub.querySelector(".tear-hint");
  let torn = false;
  // gợi ý: nút nhún và chữ "xé khi lên tàu" nháy cho tới khi khách bấm; bấm thẳng vào cuống vé cũng xé được
  onboard.classList.add("nudge"); stubHint.classList.add("nudge"); stub.classList.add("can-tear");
  /* xé theo tay: vết xé chạy từ mép trái tới đúng chỗ ngón tay, phần giấy đã xé cuộn lên lộ mặt sau.
     Toạ độ tính theo ảnh cuống 774 × 322. x: vết xé đã tới đâu; h: giấy cuộn cao bao nhiêu ở mép trái. */
  const TEAR = { x0: 95, h0: 45, x1: 748, h1: 100 };
  const tear = { x: TEAR.x0, h: TEAR.h0, raf: 0 };
  const restH = (x) => TEAR.h0 + (TEAR.h1 - TEAR.h0) * (x - TEAR.x0) / (TEAR.x1 - TEAR.x0);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function peel(x, h) {
    tear.x = x; tear.h = h;
    const A = [x, 322], B = [9, 322 - h], d = [A[0] - B[0], A[1] - B[1]], L = d[0] * d[0] + d[1] * d[1];
    const flip = (p) => { const k = ((p[0] - A[0]) * d[0] + (p[1] - A[1]) * d[1]) / L; return [2 * (A[0] + k * d[0]) - p[0], 2 * (A[1] + k * d[1]) - p[1]]; };
    const mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
    const poly = (ps) => `polygon(${ps.map(([a, b]) => `${(a / 7.74).toFixed(2)}% ${(b / 3.22).toFixed(2)}%`).join(", ")})`;
    const r1 = flip([74, 320]), r2 = flip([13, 288]), hi = mix(B, A, 1.6);
    stub.style.setProperty("--cut", poly([mix(B, A, -.6), [-150, -80], [930, -80], [930, 420], [hi[0], 420], hi]));
    stub.style.setProperty("--flap", poly([A, r1, r2, B]));
    stub.style.setProperty("--bend", poly([A, mix(A, r1, .24), mix(B, r2, .24), B]));
  }
  function peelTo(x, h, ms, done) {
    cancelAnimationFrame(tear.raf);
    const x0 = tear.x, h0 = tear.h, t0 = performance.now();
    const step = (now) => {
      const k = reduced ? 1 : clamp((now - t0) / ms, 0, 1), e = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
      peel(x0 + (x - x0) * e, h0 + (h - h0) * e);
      if (k < 1) tear.raf = requestAnimationFrame(step); else done && done();
    };
    tear.raf = requestAnimationFrame(step);
  }
  // vị trí con trỏ theo toạ độ ảnh vé (vé đang nghiêng nên phải xoay ngược lại)
  const onTicket = (e) => {
    const b = ticket.getBoundingClientRect(), m = new DOMMatrix(getComputedStyle(ticket).transform);
    const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2), w = ticket.offsetWidth;
    return [((dx * m.a + dy * m.b) / w + .5) * 774, (-dx * m.b + dy * m.a) / w * 774];
  };
  let grab = null, dragged = false, onStub = false;
  // nghe trên cả tấm vé để nắm trúng khe hở hay góc giấy cong đều được, nhưng chỉ tính phần cuống (tới y = 350)
  ticket.addEventListener("pointerdown", (e) => {
    const [px, py] = onTicket(e);
    onStub = py < 350;
    if (torn || e.button || !onStub) return;
    cancelAnimationFrame(tear.raf);
    grab = { id: e.pointerId, px, py, x: tear.x }; dragged = false;
    ticket.setPointerCapture(e.pointerId);
  });
  ticket.addEventListener("pointermove", (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const [px, py] = onTicket(e);
    if (!dragged) { if (Math.hypot(px - grab.px, py - grab.py) < 8) return; dragged = true; stub.classList.add("tearing"); }
    // nắm ở đâu cũng được: vết xé bắt kịp ngón tay trong đoạn kéo đầu, rồi đi đúng theo tay
    const go = px - grab.px, near = clamp(go / 160, 0, 1);
    const x = clamp(grab.x + go + (grab.px - grab.x) * near, TEAR.x0, TEAR.x1);
    peel(x, clamp(restH(x) + (grab.py - py) * .12, 40, 125));
    if (x > 700) letGo(true);                  // kéo tới mép phải: đứt hẳn
  });
  function letGo(finish) {
    if (!grab) return;
    grab = null;
    if (finish) board();
    else peelTo(TEAR.x0, TEAR.h0, 380, () => stub.classList.remove("tearing"));   // buông giữa chừng: giấy bật về
  }
  ticket.addEventListener("pointerup", () => letGo(false));
  ticket.addEventListener("pointercancel", () => letGo(false));
  ticket.addEventListener("click", () => { if (!torn && onStub && !dragged) board(); });       // chỉ bấm: vé tự xé
  peel(TEAR.x0, TEAR.h0);

  function board() {
    if (torn) { go(1); return; }               // đã lên tàu: nút chỉ đưa sang trang tiếp
    torn = true;
    onboard.classList.remove("nudge"); stubHint.classList.remove("nudge"); stub.classList.remove("can-tear");
    const pg = document.getElementById("ve"), t = (ms) => (reduced ? Math.min(ms, 300) : ms);
    onboard.disabled = true;
    ctaText.textContent = T.ctaBusy[0];
    stub.classList.add("tearing");
    // khách tự kéo tới cuối thì đứt ngay; còn bấm nút thì vết xé tự chạy hết đường rồi mới đứt
    const byHand = tear.x > 690, wait = byHand ? 90 : 800;
    if (!byHand) ticket.classList.add("checking");
    peelTo(TEAR.x1, TEAR.h1, wait);
    setTimeout(() => { ticket.classList.remove("checking"); ticket.classList.add("torn"); ctaText.textContent = T.ctaBusy[1]; }, t(wait));
    setTimeout(() => { pg.classList.add("boarding"); ctaText.textContent = T.ctaBusy[2]; }, t(wait + 1300));
    setTimeout(() => pg.classList.add("launch"), t(wait + 2300));
    setTimeout(() => { go(1); onboard.disabled = false; ctaText.textContent = T.ctaDone; }, t(wait + 3400));
  }
  onboard.addEventListener("click", board);

  /* ================= ngăn kéo câu chuyện ================= */
  const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
  let drawerOpen = false, lastFocus = null;
  function openDrawer(pi, ai) {
    const p = DATA.planets[pi], a = p.asteroids[ai];
    drawer.style.setProperty("--pc", p.color);
    drawer.innerHTML = `
      <div class="d-bar"><span>${p.mark} ${esc(p.name)} · ${esc(fmt(U.ast, { n: two(ai + 1) }))}</span><button class="x btn btn--sm" type="button">${esc(U.close)}</button></div>
      <div class="d-art">${girl(poseOf(a), "k-mood")}<span class="d-count t-num">${two(ai + 1)} / ${two(p.asteroids.length)}</span></div>
      <div class="d-scroll">
        <h3 id="drawerTitle">${esc(a.title)}</h3>
        <span class="when mono">${esc(a.when)}</span>
        ${a.feat ? `<p class="feat"><b>${esc(a.feat[0])}</b><span>${esc(a.feat[1])}</span></p>` : ""}
        <p>${esc(a.body)}</p>
        ${a.list ? `<ul>${a.list.map((x) => Array.isArray(x)
          ? `<li class="more-item"><span>${esc(x[0])}</span> <button class="more-btn" type="button" aria-expanded="false">${esc(U.more)}</button><p class="more-txt" hidden><span class="lbl">${esc(U.summary)}</span>${esc(x[1])}</p></li>`
          : `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${a.table ? `<table class="cmp">${a.table.map((r, k) => `<tr>${r.map((c, j) => k === 0 || j === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>` : ""}
        ${a.dirs ? `<div class="dirs">${a.dirs.map(([l, t, q]) => `<div><span class="lbl">${esc(l)}</span><p class="topic">${esc(t)}</p>${q ? `<p>${esc(q)}</p>` : ""}</div>`).join("")}</div>` : ""}
        ${a.wins ? `<div class="wins"><span class="lbl">${esc(U.wins)}</span>${a.wins.map((w) => `<span class="chip">${esc(w)}</span>`).join("")}</div>` : ""}
        ${a.photos ? `<div class="shots${a.photos[0].doc ? " docs" : ""}" style="--c:${a.photos.length > 1 ? (a.photos.every((g) => g.n === 1) ? 1 : 4) : a.photos[0].n > 4 ? 3 : a.photos[0].n > 1 && !a.list?.some(Array.isArray) ? 2 : 1}"><span class="lbl">${esc(U.photos)}</span>${a.photos.map((g, gi) => `<div class="shot-row"><b>${esc(g.label)}</b><div class="shot-list">${Array.from({ length: g.n }, (_, k) =>
          `<button class="shot" type="button" data-g="${gi}" data-k="${k}" aria-label="${esc(g.label)}, ${esc(fmt(U.photoN, { n: k + 1 }))}"><img src="images/photos/${g.dir}/s${k + 1}.jpg" alt="" width="220" height="220" draggable="false" decoding="async"></button>`).join("")}</div></div>`).join("")}</div>` : ""}
        <div class="lesson card card--accent"><p>${esc(a.lesson)}</p></div>
        <div class="d-nav">
          ${ai > 0 ? `<button class="btn btn--ghost btn--sm" type="button" data-step="-1">${esc(U.prev)}: ${esc(p.asteroids[ai - 1].title)}</button>` : "<span></span>"}
          ${ai < p.asteroids.length - 1 ? `<button class="btn btn--ghost btn--sm" type="button" data-step="1">${esc(U.next)}: ${esc(p.asteroids[ai + 1].title)}</button>` : ""}
        </div>
      </div>`;
    drawer.dataset.p = pi; drawer.dataset.a = ai;
    drawer.classList.toggle("has-shots", !!a.photos);
    drawer.classList.toggle("docs", !!a.photos?.[0].doc);
    drawer.classList.toggle("long", !!a.list?.some(Array.isArray));
    const col = drawer.querySelector(".shots"), sc = drawer.querySelector(".d-scroll");   // máy tính: cửa sổ cao đủ cho cột ảnh
    const fit = () => { sc.style.minHeight = col && getComputedStyle(col).position === "absolute" ? `${col.offsetTop + col.offsetHeight + 22}px` : ""; };
    fit(); drawer.querySelectorAll(".docs .shot img").forEach((m) => m.addEventListener("load", fit));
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
  track.addEventListener("click", (e) => { const r = e.target.closest(".rock"); if (r && !catBusy) catTo(+r.dataset.p, +r.dataset.a, () => openDrawer(+r.dataset.p, +r.dataset.a)); });
  drawer.addEventListener("click", (e) => {
    if (e.target.closest(".x")) closeDrawer();
    const mb = e.target.closest(".more-btn");
    if (mb) { const t = mb.nextElementSibling, open = t.hidden; t.hidden = !open; mb.setAttribute("aria-expanded", String(open)); mb.textContent = open ? U.less : U.more; }
    const s = e.target.closest("[data-step]");
    if (s) { const pi = +drawer.dataset.p, ai = +drawer.dataset.a + +s.dataset.step; catTo(pi, ai); openDrawer(pi, ai); }
  });
  scrim.addEventListener("click", closeDrawer);

  /* ================= cửa sổ xem ảnh =================
     Ảnh nằm trong images/photos/<thư mục>/: N.jpg là ảnh lớn, sN.jpg là ảnh nhỏ. Khai báo ở "photos" của từng câu chuyện. */
  const viewer = document.createElement("div");
  viewer.className = "viewer"; viewer.hidden = true;
  viewer.innerHTML = `<div class="v-win" role="dialog" aria-modal="true" aria-labelledby="vTitle">
      <div class="d-bar"><span id="vTitle"></span><button class="x btn btn--sm" type="button">${esc(U.close)}</button></div>
      <div class="v-stage"><img alt="" draggable="false"></div>
      <div class="v-foot"><button class="btn btn--ghost btn--sm" type="button" data-v="-1">${esc(U.back1)}</button><p aria-live="polite"></p><button class="btn btn--ghost btn--sm" type="button" data-v="1">${esc(U.next1)}</button></div>
    </div>`;
  document.body.appendChild(viewer);
  const vImg = viewer.querySelector("img");
  let shots = [], shotAt = 0, shotFrom = null;
  function showShot(k) {
    shotAt = (k + shots.length) % shots.length;
    const s = shots[shotAt];
    vImg.src = s.src; vImg.alt = `${s.label}: ${s.note}`;
    viewer.querySelector("#vTitle").textContent = `${s.k} / ${s.n} · ${s.label}`;
    viewer.querySelector(".v-foot p").textContent = s.note;
    new Image().src = shots[(shotAt + 1) % shots.length].src;   // tải sẵn ảnh kế tiếp
  }
  function closeViewer() { viewer.hidden = true; vImg.removeAttribute("src"); if (shotFrom) shotFrom.focus(); }
  drawer.addEventListener("click", (e) => {
    const b = e.target.closest(".shot"); if (!b) return;
    const p = DATA.planets[+drawer.dataset.p], ph = p.asteroids[+drawer.dataset.a].photos;
    shots = ph.flatMap((g) => Array.from({ length: g.n }, (_, k) => ({ src: `images/photos/${g.dir}/${k + 1}.jpg`, label: g.label, note: g.note, k: k + 1, n: g.n })));
    shotFrom = b; viewer.style.setProperty("--pc", p.color); viewer.hidden = false;
    showShot(ph.slice(0, +b.dataset.g).reduce((n, g) => n + g.n, 0) + +b.dataset.k);
    viewer.querySelector(".x").focus();
  });
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer || e.target.closest(".x")) return closeViewer();
    const b = e.target.closest("[data-v]"); if (b) showShot(shotAt + +b.dataset.v);
  });
  let vx = null;   // điện thoại: vuốt ngang để đổi ảnh
  viewer.addEventListener("touchstart", (e) => { vx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  viewer.addEventListener("touchend", (e) => { if (vx === null) return; const d = e.changedTouches[0].clientX - vx; vx = null; if (Math.abs(d) > 45) showShot(shotAt + (d < 0 ? 1 : -1)); });
  function viewerKey(e) {
    if (viewer.hidden) return false;
    if (e.key === "Escape") closeViewer();
    else if (e.key === "ArrowRight") showShot(shotAt + 1);
    else if (e.key === "ArrowLeft") showShot(shotAt - 1);
    else if (e.key === "Tab") {   // giữ con trỏ bàn phím trong cửa sổ ảnh
      const bs = [...viewer.querySelectorAll("button")], at = bs.indexOf(document.activeElement);
      e.preventDefault(); bs[(at + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus();
    }
    return true;
  }

  /* ================= hành tinh hoa (bản thử: hoa trồng thêm chỉ lưu trên máy) ================= */
  const KEY = "kc-garden", garden = document.getElementById("garden"), wishEl = document.getElementById("wish");
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  // chỗ trồng hoa dọc mặt đất, chừa khoảng giữa cho cô gái; xếp xen kẽ để hoa mới mọc rải đều
  const SLOTS = [];
  for (let k = 0; k < 24; k++) { const f = 0.04 + 0.92 * k / 23; if (f < 0.40 || f > 0.60) SLOTS.push(f); }
  const order = SLOTS.map((f, k) => [f, (k * 7) % SLOTS.length]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
  // hoa vẽ tay (images/flower.webp) được nhuộm lại thành nhiều màu: chỉ đổi màu cánh hoa (tím, hồng),
  // giữ nguyên lá xanh và nhuỵ vàng, nên mỗi bông một màu mà vẫn trông như hoa thật.
  // [sắc độ đích (độ), hệ số độ bão hoà, hệ số sáng]; null = giữ màu tím gốc
  const TINTS = [null, [330, 1.7, .97], [208, 1.7, .95], [16, 1.9, .97], [46, 2, 1.02], [352, 2.1, .88], [0, 0.1, 1.15]];
  const tintURL = TINTS.map(() => "images/flower.webp");
  (function tint() {
    const src = new Image();
    src.onload = () => {
      const w = src.naturalWidth, h = src.naturalHeight, cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const cx = cv.getContext("2d", { willReadFrequently: true });
      TINTS.forEach((t, i) => {
        if (!t) return;
        cx.clearRect(0, 0, w, h); cx.drawImage(src, 0, 0);
        const im = cx.getImageData(0, 0, w, h), d = im.data;
        for (let p = 0; p < d.length; p += 4) {
          if (d[p + 3] < 8) continue;
          const r = d[p] / 255, g = d[p + 1] / 255, b = d[p + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, c = mx - mn;
          if (c < 0.06) continue;
          let hh = mx === r ? ((g - b) / c) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4; hh = (hh * 60 + 360) % 360;
          if (!(hh >= 195 || hh <= 12)) continue;                 // chỉ cánh hoa tím/hồng/lam; lá xanh và nhuỵ vàng giữ nguyên
          const sat = c / (1 - Math.abs(2 * l - 1) || 1);
          const off = ((hh - 270 + 540) % 360) - 180, nh = (t[0] + off * 0.4 + 360) % 360, ns = Math.min(1, sat * t[1]), nl = Math.min(1, l * t[2]);
          const q = (1 - Math.abs(2 * nl - 1)) * ns, x = q * (1 - Math.abs(((nh / 60) % 2) - 1)), m = nl - q / 2;
          const [R, G, B] = nh < 60 ? [q, x, 0] : nh < 120 ? [x, q, 0] : nh < 180 ? [0, q, x] : nh < 240 ? [0, x, q] : nh < 300 ? [x, 0, q] : [q, 0, x];
          d[p] = (R + m) * 255; d[p + 1] = (G + m) * 255; d[p + 2] = (B + m) * 255;
        }
        cx.putImageData(im, 0, 0);
        tintURL[i] = cv.toDataURL("image/webp", 0.9);
      });
      garden.querySelectorAll("img[data-tint]").forEach((el) => { el.src = tintURL[+el.dataset.tint]; });
    };
    src.src = "images/flower.webp";
  })();
  const flowerImg = (k, h, c = k) => `<img src="${tintURL[c % TINTS.length]}" data-tint="${c % TINTS.length}" alt="" draggable="false" style="height:${h}px">`;
  function place(f, k, label, data, fresh) {
    // đặt gốc hoa đúng trên mặt cong của hành tinh (.g-ground là hình tròn)
    const gw = garden.clientWidth, g = garden.querySelector(".g-ground");
    const R = g.offsetWidth / 2, x = f * gw, dx = x - gw / 2;
    if (Math.abs(dx) > R * 0.92) return;
    const top = g.offsetTop + R - Math.sqrt(R * R - dx * dx);
    // hoa ở xa (gần rìa hành tinh) nhỏ hơn hoa ở gần đỉnh, cho có chiều sâu
    const depth = 0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - (dx / R) ** 2));
    const h = Math.round(((gw < 760 ? 62 : 84) + ((k * 13) % 34)) * depth), lap = Math.floor(k / order.length) * 1.6;
    const b = document.createElement("button");
    b.type = "button"; b.className = `flower${fresh ? " fresh" : ""}`;
    // nghiêng theo độ cong mặt đất để thân hoa vuông góc với mặt hành tinh
    const tilt = Math.asin(Math.max(-1, Math.min(1, dx / R))) * 180 / Math.PI + ((k * 37) % 9 - 4);
    b.style.cssText = `left:${(f * 100 + lap).toFixed(2)}%;top:${(top + 10).toFixed(1)}px;--d:${(k % 6) * 0.4}s;--sw:${(4 + (k % 5) * 0.5).toFixed(1)}s;--tilt:${tilt.toFixed(1)}deg;--fx:${k % 3 === 1 ? -1 : 1};--g:${(0.25 + (k % order.length) * 0.22).toFixed(2)}s`;
    b.setAttribute("aria-label", label);
    b.innerHTML = flowerImg(k, h);
    b.addEventListener("click", () => showWish(data));
    garden.appendChild(b);
    // mọc thành khóm: thêm một hai bông nhỏ hơn đứng sát bên, chỉ để trang trí
    const kids = 1 + ((k * 5) % 3 ? 1 : 0);
    for (let j = 1; j <= kids; j++) {
      const side = j % 2 ? 1 : -1, off = side * (14 + j * 9), x2 = x + off, dx2 = x2 - gw / 2;
      if (Math.abs(dx2) > R * 0.92) continue;
      const top2 = g.offsetTop + R - Math.sqrt(R * R - dx2 * dx2);
      const t2 = Math.asin(Math.max(-1, Math.min(1, dx2 / R))) * 180 / Math.PI + side * 7;
      const c = document.createElement("span");
      c.className = `flower bud${fresh ? " fresh" : ""}`; c.setAttribute("aria-hidden", "true");
      c.style.cssText = `left:${((x2 / gw) * 100 + lap).toFixed(2)}%;top:${(top2 + 6).toFixed(1)}px;--d:${((k + j) % 6) * 0.5}s;--sw:${(4.4 + j * 0.6).toFixed(1)}s;--tilt:${t2.toFixed(1)}deg;--fx:${side};--g:${(0.6 + (k % order.length) * 0.22 + j * 0.25).toFixed(2)}s`;
      // mỗi bông trong khóm một màu khác, không trùng màu bông chính
      c.innerHTML = flowerImg(k + j, Math.round(h * (0.5 + 0.12 * j)), k + 2 + j * 3);
      garden.insertBefore(c, b);
    }
  }
  function showWish(d) {
    wishEl.hidden = false;
    wishEl.innerHTML = `<span class="lbl">${esc(d.from)}</span><p>${esc(d.text)}</p>`;
    wishEl.classList.remove("pop"); void wishEl.offsetWidth; wishEl.classList.add("pop");
  }
  function grow() {
    garden.querySelectorAll(".flower").forEach((el) => el.remove());
    let k = 0;
    E.wishes.forEach((w) => { place(order[k % order.length], k, U.pick, { from: E.wishFrom, text: w }); k++; });
    const mine = load();
    mine.forEach((n, j) => { place(order[k % order.length], k, fmt(U.flowerOf, { name: n.name }), { from: fmt(U.noteOf, { name: n.name }), text: n.msg }, j === mine.length - 1 && n.fresh); k++; });
  }
  document.getElementById("bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, name = f.elements.name.value.trim(), msg = f.elements.msg.value.trim();
    if (!name || !msg) return;
    const all = load().map((n) => ({ ...n, fresh: false })); all.push({ name, msg, t: Date.now(), fresh: true });
    localStorage.setItem(KEY, JSON.stringify(all.slice(-40)));
    f.reset(); document.getElementById("tram-cuoi").classList.add("settled"); grow();
    showWish({ from: E.planted, text: msg });
  });
  grow();
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(grow, 200); });

  /* nút đổi ngôn ngữ ở góc dưới bên trái */
  const sw = document.createElement("div");
  sw.className = "lang-sw"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", U.langLabel);
  sw.innerHTML = LANGS.map(([k, n]) => `<button type="button" data-lang="${k}" class="${k === lang ? "on" : ""}" aria-pressed="${k === lang}" title="${esc(n)}">${{ en: "EN", zh: "中", vi: "VI" }[k]}</button>`).join("");
  sw.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b || b.dataset.lang === lang) return;
    try { localStorage.setItem("kc-lang", b.dataset.lang); } catch {}
    location.reload();
  });
  document.body.appendChild(sw);

  /* nút bật / tắt nhạc nền, cạnh nút đổi ngôn ngữ */
  if (MUSIC.id) {
    const mb = document.createElement("button");
    mb.type = "button"; mb.className = "music-sw"; mb.setAttribute("aria-label", U.musicLabel);
    const paint = (on) => { mb.textContent = on ? U.musicOn : U.musicOff; mb.classList.toggle("on", on); mb.setAttribute("aria-pressed", String(on)); };
    paint(music.ready && music.audible()); music.onChange = paint;
    /* trạng thái tắt tiếng của YouTube báo về chậm, nên soát lại nhãn nút mỗi giây */
    setInterval(() => { if (music.ready) { const on = music.audible(); if (on !== mb.classList.contains("on")) paint(on); } }, 1000);
    mb.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!music.ready) return;
      const on = music.audible();
      music.wantPlay = !on;
      if (on) music.player.pauseVideo();
      else {
        if (music.mutedStart) { music.mutedStart = false; music.player.seekTo(MUSIC.start, true); }
        music.player.unMute(); music.player.setVolume(MUSIC.volume); music.player.playVideo();
      }
      setTimeout(() => paint(music.audible()), 400);
    });
    document.body.appendChild(mb);
  }
  }

  /* màn chọn ngôn ngữ cho khách mới */
  function pickLang() {
    const el = document.createElement("div");
    el.className = "lang-pick";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "langTitle");
    el.innerHTML = `<div class="lp-win card card--gold">
      <span class="t-label" id="langTitle">Language · 语言 · Ngôn ngữ</span>
      <p class="lp-lead">Choose a language to begin the journey<br><span class="lp-zh">请选择语言，开始旅程</span></p>
      <div class="lp-opts">${LANGS.map(([k, n]) => `<button class="btn ${k === "vi" ? "btn--ghost" : "btn--primary"} btn--block" type="button" data-lang="${k}">${n}</button>`).join("")}</div>
    </div>`;
    document.body.appendChild(el);
    el.querySelector("button").focus();
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]"); if (!b) return;
      try { localStorage.setItem("kc-lang", b.dataset.lang); } catch {}
      el.classList.add("out");
      setTimeout(() => el.remove(), 400);
      boot(b.dataset.lang);
    });
  }

  if (I18N[saved] && LANGS.some(([k]) => k === saved)) boot(saved); else pickLang();
})();
