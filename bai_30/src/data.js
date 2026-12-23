const LESSON_DATA = {
  meta: {
    lessonNumber: 30,
    titleKr: "한국의 대중문화",
    titleVi: "Văn hóa đại chúng Hàn Quốc",
    pdfPath: "./assets/pdf/Dap_an_Bai_30_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai30"
  },

  // TAB 1: LUYỆN NGHE THỂ THAO & LÀN SÓNG HALLYU (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Khán giả tại sân",
      audio: "./assets/audio/q01.mp3",
      transcript: "관중",
      translation: "khán giả (xem trực tiếp tại sân)",
      answer: "관중",
      options: ["관중", "관중석", "경기장", "응원단"],
      correctIndex: 0,
      explanation: "관중 là khán giả (xem trực tiếp tại sân), khác với 관중석 (khán đài / ghế ngồi khán giả)."
    },
    {
      id: 2,
      level: "Cấp 1 — Khán đài / ghế ngồi",
      audio: "./assets/audio/q02.mp3",
      transcript: "관중석",
      translation: "khán đài / ghế ngồi khán giả",
      answer: "관중석",
      options: ["관중", "관중석", "응원가", "입장권"],
      correctIndex: 1,
      explanation: "관중석 là khán đài / ghế ngồi dành cho khán giả."
    },
    {
      id: 3,
      level: "Cấp 1 — Đội cổ vũ",
      audio: "./assets/audio/q03.mp3",
      transcript: "응원단",
      translation: "đội cổ vũ",
      answer: "응원단",
      options: ["응원가", "응원하다", "응원단", "팬 클럽"],
      correctIndex: 2,
      explanation: "응원단 là đội cổ vũ, khác với 응원가 (bài hát cổ vũ)."
    },
    {
      id: 4,
      level: "Cấp 1 — Bài hát cổ vũ",
      audio: "./assets/audio/q04.mp3",
      transcript: "응원가",
      translation: "bài hát cổ vũ",
      answer: "응원가",
      options: ["응원단", "유니폼", "가사", "응원가"],
      correctIndex: 3,
      explanation: "응원가 là bài hát cổ vũ trong sân thi đấu."
    },
    {
      id: 5,
      level: "Cấp 2 — Vé vào cửa",
      audio: "./assets/audio/q05.mp3",
      transcript: "입장권",
      translation: "vé vào cửa",
      answer: "입장권",
      options: ["입장권", "예매하다", "유니폼", "콘서트"],
      correctIndex: 0,
      explanation: "입장권 là vé vào cửa xem thi đấu hoặc biểu diễn."
    },
    {
      id: 6,
      level: "Cấp 2 — Đặt vé trước",
      audio: "./assets/audio/q06.mp3",
      transcript: "예매하다",
      translation: "đặt vé trước",
      answer: "예매하다",
      options: ["관람하다", "예매하다", "응원하다", "구매하다"],
      correctIndex: 1,
      explanation: "예매하다 là đặt mua vé trước (qua ứng dụng hoặc trang web)."
    },
    {
      id: 7,
      level: "Cấp 2 — Nhạc pop Hàn Quốc",
      audio: "./assets/audio/q07.mp3",
      transcript: "K-팝",
      translation: "nhạc pop Hàn Quốc",
      answer: "K-팝",
      options: ["K-댄스", "K-드라마", "K-팝", "K-예능"],
      correctIndex: 2,
      explanation: "K-팝 là nhạc pop Hàn Quốc, khác với K-댄스 (nhảy K-pop)."
    },
    {
      id: 8,
      level: "Cấp 2 — Nhảy K-pop",
      audio: "./assets/audio/q08.mp3",
      transcript: "K-댄스",
      translation: "nhảy K-pop",
      answer: "K-댄스",
      options: ["K-팝", "K-뷰티", "K-웹툰", "K-댄스"],
      correctIndex: 3,
      explanation: "K-댄스 là điệu nhảy / vũ đạo K-pop."
    },
    {
      id: 9,
      level: "Cấp 3 — Làm đẹp Hàn Quốc",
      audio: "./assets/audio/q09.mp3",
      transcript: "K-뷰티",
      translation: "làm đẹp / mỹ phẩm Hàn Quốc",
      answer: "K-뷰티",
      options: ["K-뷰티", "K-푸드", "K-웹툰", "K-예능"],
      correctIndex: 0,
      explanation: "K-뷰티 là xu hướng làm đẹp và mỹ phẩm Hàn Quốc."
    },
    {
      id: 10,
      level: "Cấp 3 — Ẩm thực Hàn Quốc",
      audio: "./assets/audio/q10.mp3",
      transcript: "K-푸드",
      translation: "ẩm thực Hàn Quốc",
      answer: "K-푸드",
      options: ["K-뷰티", "K-푸드", "K-드라마", "K-팝"],
      correctIndex: 1,
      explanation: "K-푸드 là ẩm thực Hàn Quốc."
    },
    {
      id: 11,
      level: "Cấp 3 — Nhảy theo",
      audio: "./assets/audio/q11.mp3",
      transcript: "따라 추다",
      translation: "nhảy theo",
      answer: "따라 추다",
      options: ["따라 부르다", "관람하다", "따라 추다", "응원하다"],
      correctIndex: 2,
      explanation: "따라 추다 là nhảy theo (động tác/vũ đạo), khác với 따라 부르다 (hát theo)."
    },
    {
      id: 12,
      level: "Cấp 3 — Hát theo",
      audio: "./assets/audio/q12.mp3",
      transcript: "따라 부르다",
      translation: "hát theo",
      answer: "따라 부르다",
      options: ["따라 추다", "예매하다", "인기를 끌다", "따라 부르다"],
      correctIndex: 3,
      explanation: "따라 부르다 là hát theo (lời bài hát)."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG BÀI 30 (41 thẻ đơn lẻ — không phiên âm [...])
  vocab: [
    // Xem thi đấu thể thao (13 thẻ — blue)
    { id: "v01", color: "blue", group: "Xem thi đấu thể thao", kr: "경기장", vi: "sân vận động / sân thi đấu", audio: "./assets/audio/v01.mp3" },
    { id: "v02", color: "blue", group: "Xem thi đấu thể thao", kr: "관람하다", vi: "xem, thưởng thức (thi đấu, biểu diễn)", audio: "./assets/audio/v02.mp3" },
    { id: "v03", color: "blue", group: "Xem thi đấu thể thao", kr: "관중", vi: "khán giả (xem trực tiếp tại sân)", audio: "./assets/audio/v03.mp3" },
    { id: "v04", color: "blue", group: "Xem thi đấu thể thao", kr: "관중석", vi: "khán đài / ghế ngồi khán giả", audio: "./assets/audio/v04.mp3" },
    { id: "v05", color: "blue", group: "Xem thi đấu thể thao", kr: "프로 팀", vi: "đội tuyển chuyên nghiệp", audio: "./assets/audio/v05.mp3" },
    { id: "v06", color: "blue", group: "Xem thi đấu thể thao", kr: "응원단", vi: "đội cổ vũ", audio: "./assets/audio/v06.mp3" },
    { id: "v07", color: "blue", group: "Xem thi đấu thể thao", kr: "응원가", vi: "bài hát cổ vũ", audio: "./assets/audio/v07.mp3" },
    { id: "v08", color: "blue", group: "Xem thi đấu thể thao", kr: "응원하다", vi: "cổ vũ", audio: "./assets/audio/v08.mp3" },
    { id: "v09", color: "blue", group: "Xem thi đấu thể thao", kr: "유니폼", vi: "đồng phục thi đấu", audio: "./assets/audio/v09.mp3" },
    { id: "v10", color: "blue", group: "Xem thi đấu thể thao", kr: "팬 클럽", vi: "câu lạc bộ người hâm mộ", audio: "./assets/audio/v10.mp3" },
    { id: "v11", color: "blue", group: "Xem thi đấu thể thao", kr: "입장권", vi: "vé vào cửa", audio: "./assets/audio/v11.mp3" },
    { id: "v12", color: "blue", group: "Xem thi đấu thể thao", kr: "예매하다", vi: "đặt vé trước", audio: "./assets/audio/v12.mp3" },
    { id: "v13", color: "blue", group: "Xem thi đấu thể thao", kr: "인기", vi: "sự yêu thích / độ nổi tiếng", audio: "./assets/audio/v13.mp3" },

    // Làn sóng Hallyu (16 thẻ — green)
    { id: "v14", color: "green", group: "Làn sóng Hallyu", kr: "K-팝", vi: "nhạc pop Hàn Quốc", audio: "./assets/audio/v14.mp3" },
    { id: "v15", color: "green", group: "Làn sóng Hallyu", kr: "K-댄스", vi: "nhảy K-pop", audio: "./assets/audio/v15.mp3" },
    { id: "v16", color: "green", group: "Làn sóng Hallyu", kr: "K-드라마", vi: "phim truyền hình Hàn Quốc", audio: "./assets/audio/v16.mp3" },
    { id: "v17", color: "green", group: "Làn sóng Hallyu", kr: "K-푸드", vi: "ẩm thực Hàn Quốc", audio: "./assets/audio/v17.mp3" },
    { id: "v18", color: "green", group: "Làn sóng Hallyu", kr: "K-뷰티", vi: "làm đẹp / mỹ phẩm Hàn Quốc", audio: "./assets/audio/v18.mp3" },
    { id: "v19", color: "green", group: "Làn sóng Hallyu", kr: "K-웹툰", vi: "truyện tranh mạng Hàn Quốc", audio: "./assets/audio/v19.mp3" },
    { id: "v20", color: "green", group: "Làn sóng Hallyu", kr: "K-예능", vi: "chương trình giải trí Hàn Quốc", audio: "./assets/audio/v20.mp3" },
    { id: "v21", color: "green", group: "Làn sóng Hallyu", kr: "가수", vi: "ca sĩ", audio: "./assets/audio/v21.mp3" },
    { id: "v22", color: "green", group: "Làn sóng Hallyu", kr: "아이돌", vi: "thần tượng", audio: "./assets/audio/v22.mp3" },
    { id: "v23", color: "green", group: "Làn sóng Hallyu", kr: "배우", vi: "diễn viên", audio: "./assets/audio/v23.mp3" },
    { id: "v24", color: "green", group: "Làn sóng Hallyu", kr: "인기를 끌다", vi: "thu hút sự yêu thích / nổi tiếng", audio: "./assets/audio/v24.mp3" },
    { id: "v25", color: "green", group: "Làn sóng Hallyu", kr: "영향을 주다", vi: "gây ảnh hưởng, tác động", audio: "./assets/audio/v25.mp3" },
    { id: "v26", color: "green", group: "Làn sóng Hallyu", kr: "따라 추다", vi: "nhảy theo", audio: "./assets/audio/v26.mp3" },
    { id: "v27", color: "green", group: "Làn sóng Hallyu", kr: "따라 부르다", vi: "hát theo", audio: "./assets/audio/v27.mp3" },
    { id: "v28", color: "green", group: "Làn sóng Hallyu", kr: "가사", vi: "lời bài hát", audio: "./assets/audio/v28.mp3" },
    { id: "v29", color: "green", group: "Làn sóng Hallyu", kr: "단체", vi: "nhóm, tập thể", audio: "./assets/audio/v29.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — orange)
    { id: "v30", color: "orange", group: "Từ vựng EPS bổ sung", kr: "대중문화", vi: "văn hóa đại chúng", audio: "./assets/audio/v30.mp3" },
    { id: "v31", color: "orange", group: "Từ vựng EPS bổ sung", kr: "한류", vi: "làn sóng Hàn Quốc (Hallyu)", audio: "./assets/audio/v31.mp3" },
    { id: "v32", color: "orange", group: "Từ vựng EPS bổ sung", kr: "콘서트", vi: "buổi hòa nhạc / concert", audio: "./assets/audio/v32.mp3" },
    { id: "v33", color: "orange", group: "Từ vựng EPS bổ sung", kr: "안무", vi: "vũ đạo, động tác nhảy", audio: "./assets/audio/v33.mp3" },
    { id: "v34", color: "orange", group: "Từ vựng EPS bổ sung", kr: "화려한 무대", vi: "sân khấu hoành tráng, rực rỡ", audio: "./assets/audio/v34.mp3" },
    { id: "v35", color: "orange", group: "Từ vựng EPS bổ sung", kr: "해외", vi: "nước ngoài, hải ngoại", audio: "./assets/audio/v35.mp3" },
    { id: "v36", color: "orange", group: "Từ vựng EPS bổ sung", kr: "흥미진진하다", vi: "hấp dẫn, kịch tính", audio: "./assets/audio/v36.mp3" },
    { id: "v37", color: "orange", group: "Từ vựng EPS bổ sung", kr: "실감 나는 연기", vi: "diễn xuất chân thực", audio: "./assets/audio/v37.mp3" },
    { id: "v38", color: "orange", group: "Từ vựng EPS bổ sung", kr: "영상", vi: "hình ảnh, video", audio: "./assets/audio/v38.mp3" },
    { id: "v39", color: "orange", group: "Từ vựng EPS bổ sung", kr: "화장품", vi: "mỹ phẩm", audio: "./assets/audio/v39.mp3" },
    { id: "v40", color: "orange", group: "Từ vựng EPS bổ sung", kr: "구매하다", vi: "mua sắm", audio: "./assets/audio/v40.mp3" },
    { id: "v41", color: "orange", group: "Từ vựng EPS bổ sung", kr: "속상하다", vi: "buồn bực, tiếc nuối", audio: "./assets/audio/v41.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는/(으)ㄴ 것 같다' & '-기 쉽다/어렵다' (15 thẻ)
  grammar: [
    {
      id: "g01",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Hình như bây giờ trời đang mưa. (오다)",
      answer: "지금 비가 오는 것 같아요.",
      note: "오다 là động từ → + 는 것 같아요.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Có vẻ cầu thủ kia rất nổi tiếng. (인기가 많다)",
      answer: "저 선수는 인기가 많은 것 같아요.",
      note: "많다 là tính từ có 받침 → + 은 것 같아요.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Dạo này có vẻ Jaya rất bận. (바쁘다)",
      answer: "자야 씨가 요즘 많이 바쁜 것 같아요.",
      note: "바쁘다 là tính từ không có 받침 → + ㄴ 것 같아요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Có vẻ giày hơi nhỏ một chút. (작다)",
      answer: "신발이 조금 작은 것 같아요.",
      note: "작다 là tính từ có 받침 → + 은 것 같아요.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Chắc bây giờ anh ấy đang ngủ. (자다)",
      answer: "지금 자는 것 같아요.",
      note: "자다 là động từ → + 는 것 같아요.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Hình như Dara hay mặc quần jean. (입다)",
      answer: "다라 씨는 청바지를 자주 입는 것 같아요.",
      note: "입다 là động từ → + 는 것 같아요.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Có vẻ bóng chày chuyên nghiệp ở Hàn rất thú vị. (재미있다)",
      answer: "한국의 프로 야구는 재미있는 것 같아요.",
      note: "재미있다 luôn cộng -는 것 같아요.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "su",
      branchLabel: "-는/(으)ㄴ 것 같다",
      prompt: "Có vẻ ở đó hơi xa. (멀다)",
      answer: "거기는 조금 먼 것 같아요.",
      note: "멀다 là tính từ có 받침 ㄹ → bỏ ㄹ + ㄴ 것 같아요.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Khó tìm được nhà có tiền thuê tháng rẻ. (구하다)",
      answer: "월세가 싼 집을 구하기 어려워요.",
      note: "Gắn -기 어렵다 trực tiếp sau gốc động từ 구하다.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Món ăn nào dễ làm vậy? (만들다)",
      answer: "만들기 쉬운 음식이 뭐예요?",
      note: "Gắn -기 쉽다 sau gốc 만들다.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Bài hát này khó hát theo. (따라 부르다)",
      answer: "이 노래는 따라 부르기 어려워요.",
      note: "Gắn -기 어려워요 sau gốc 부르다.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Điệu nhảy này dễ nhảy theo. (따라 추다)",
      answer: "이 춤은 따라 추기 쉬워요.",
      note: "Gắn -기 쉬워요 sau gốc 추다.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Vì trời mưa nên khó lái xe. (운전하다)",
      answer: "비가 와서 운전하기 어려워요.",
      note: "Gắn -기 어려워요 sau gốc 운전하다.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Vì nhà gần nên đi làm rất tiện. (출근하다)",
      answer: "집이 가까워서 출근하기 편해요.",
      note: "Mở rộng -기 + 편하다 (tiện lợi).",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "myeon",
      branchLabel: "-기 쉽다/어렵다",
      prompt: "Công viên này rất thích hợp để đi dạo. (산책하다)",
      answer: "이 공원은 산책하기 좋아요.",
      note: "Mở rộng -기 + 좋다 (tốt, thích hợp).",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-는/(으)ㄴ 것 같다' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "지금 비가 ( ? ).",
      hintVi: "오다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "오다 là động từ → 오는 것 같다."
    },
    {
      id: 2,
      sentence: "신발이 조금 ( ? ).",
      hintVi: "작다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-은 것 같다",
      explanation: "작다 là tính từ có 받침 → 작은 것 같다."
    },
    {
      id: 3,
      sentence: "자야 씨가 요즘 많이 ( ? ).",
      hintVi: "바쁘다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-ㄴ 것 같다",
      explanation: "바쁘다 là tính từ không có 받침 → 바쁜 것 같다."
    },
    {
      id: 4,
      sentence: "한국의 프로 야구는 정말 ( ? ).",
      hintVi: "재미있다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "재미있다 luôn cộng -는 것 같다."
    },
    {
      id: 5,
      sentence: "저 선수는 인기가 ( ? ).",
      hintVi: "많다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-은 것 같다",
      explanation: "많다 là tính từ có 받침 → 많은 것 같다."
    },
    {
      id: 6,
      sentence: "칼로 씨가 지금 ( ? ).",
      hintVi: "자다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "자다 là động từ → 자는 것 같다."
    },
    {
      id: 7,
      sentence: "이 옷이 아주 ( ? ).",
      hintVi: "예쁘다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-ㄴ 것 같다",
      explanation: "예쁘다 là tính từ không có 받침 → 예쁜 것 같다."
    },
    {
      id: 8,
      sentence: "다라 씨는 청바지를 자주 ( ? ).",
      hintVi: "입다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "입다 là động từ → 입는 것 같다."
    },
    {
      id: 9,
      sentence: "역에서 집이 조금 ( ? ).",
      hintVi: "멀다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-ㄴ 것 같다",
      explanation: "멀다 là tính từ có 받침 ㄹ → bỏ ㄹ + ㄴ → 먼 것 같다."
    },
    {
      id: 10,
      sentence: "자야 씨는 K-드라마를 자주 ( ? ).",
      hintVi: "보다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "보다 là động từ → 보는 것 같다."
    },
    {
      id: 11,
      sentence: "동료가 지금 기분이 ( ? ).",
      hintVi: "좋다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-은 것 같다",
      explanation: "좋다 là tính từ có 받침 → 좋은 것 같다."
    },
    {
      id: 12,
      sentence: "요즘 닛차난 씨는 K-팝 음악을 ( ? ).",
      hintVi: "듣다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "듣다 là động từ → 듣는 것 같다."
    },
    {
      id: 13,
      sentence: "김밥이 정말 ( ? ).",
      hintVi: "맛있다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-는 것 같다",
      explanation: "맛있다 luôn cộng -는 것 같다."
    },
    {
      id: 14,
      sentence: "오늘 날씨가 조금 ( ? ).",
      hintVi: "흐리다",
      options: ["-는 것 같다", "-은 것 같다", "-ㄴ 것 같다"],
      answer: "-ㄴ 것 같다",
      explanation: "흐리다 là tính từ không có 받침 → 흐린 것 같다."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn câu ĐÚNG ngữ pháp",
      prompt: "다음 중 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 내일 9시까지 꼭 와면 돼요.",
        "② 푸캄 씨, 기분 나쁘지 마세요.",
        "③ 저는 내년에 제주도에 가 봤습니다.",
        "④ 자야 씨는 K-드라마를 자주 보는 것 같아요."
      ],
      correctIndex: 3,
      explanation: "④ đúng vì 보다 là động từ → + -는 것 같아요. (① 와면 → 오면; ② 나쁘다 là tính từ không dùng -지 마세요; ③ 내년에 là tương lai nên không dùng -아/어 봤습니다)."
    },
    {
      id: 2,
      type: "Điền vào chỗ trống (Trang 348)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "요즘 ( ____ )이/가 인기를 끌고 있습니다. 그래서 한국에 여행 와서 화장품을 사는 사람들이 많습니다.",
      options: [
        "① K-뷰티",
        "② K-푸드",
        "③ K-웹툰",
        "④ K-예능"
      ],
      correctIndex: 0,
      explanation: "① K-뷰티 đúng — xu hướng làm đẹp và mỹ phẩm Hàn Quốc (nhiều người du lịch Hàn Quốc mua 화장품)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 348)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저와 친구는 한국 아이돌을 좋아해서 콘서트에 가려고 했습니다. 그런데 그 아이돌이 인기가 너무 많아서 ( ____ ) 우리는 콘서트에 못 가서 속상했습니다.",
      options: [
        "① 선물을 주고 싶었습니다",
        "② 앱으로 입장권을 샀습니다",
        "③ 표를 예매할 수 없었습니다",
        "④ 행사에 참여하기로 했습니다"
      ],
      correctIndex: 2,
      explanation: "③ 표를 예매할 수 없었습니다 đúng — không thể đặt mua vé trước nên không đi xem concert được và thấy tiếc nuối (속상했습니다)."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 348)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "지난 주말에 동료와 야구를 보러 갔습니다. 우리는 좋아하는 팀을 응원하고 치킨도 먹었습니다. 즐거운 주말이었습니다. 한국의 프로 야구는 정말 ( ____ ).",
      options: [
        "① 가기 힘듭니다",
        "② 보기 어렵습니다",
        "③ 피곤한 것 같습니다",
        "④ 재미있는 것 같습니다"
      ],
      correctIndex: 3,
      explanation: "④ 재미있는 것 같습니다 đúng — có vẻ rất thú vị (phù hợp với 즐거운 주말이었습니다)."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 348)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "한류는 한국 문화의 다양성과 매력을 세계에 알리는 데 큰 역할을 합니다. K-팝은 멋진 댄스와 화려한 무대로 사랑을 받고 있습니다. 비티에스(BTS), 블랙핑크(BLACKPINK) 등의 아이돌 그룹이 해외에서 큰 인기를 끌며 한류의 중심이 되고 있습니다. K-드라마는 흥미진진한 이야기와 배우의 실감 나는 연기, 아름다운 영상 등으로 큰 인기를 얻고 있습니다.",
      options: [
        "① K-드라마는 멋진 댄스로 사랑을 받고 있습니다.",
        "② 한국의 아이돌 그룹은 해외에서 인기가 없습니다.",
        "③ K-팝은 아름다운 영상으로 인기를 얻고 있습니다.",
        "④ 한류는 한국 문화의 매력을 세계에 알리고 있습니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng — khớp câu đầu tiên của đoạn văn: 한류는 한국 문화의 다양성과 매력을 세계에 알리는 데 큰 역할을 합니다."
    },
    {
      id: 6,
      type: "Điền vào chỗ trống (-기 쉽다/어렵다)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "K-팝은 가사가 재미있고 ( ____ ) 쉬워요.",
      options: [
        "① 따라 부르기",
        "② 따라 부르는",
        "③ 따라 부르려고",
        "④ 따라 불러서"
      ],
      correctIndex: 0,
      explanation: "① 따라 부르기 đúng — cấu trúc -기 쉽다/어렵다 (dễ hát theo)."
    },
    {
      id: 7,
      type: "Chọn câu ĐÚNG ngữ pháp (Mở rộng)",
      prompt: "다음 중 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 월세가 싼 집을 구하기 어려워요.",
        "② 월세가 싼 집을 구하은 어려워요.",
        "③ 이 노래는 재미있은 것 같아요.",
        "④ 저 팀은 인기가 많는 것 같아요."
      ],
      correctIndex: 0,
      explanation: "① đúng — 구하다 + -기 어려워요. (② sai cấu trúc; ③ 재미있다 → 재미있는; ④ 많다 → 많은)."
    },
    {
      id: 8,
      type: "Điền vào chỗ trống (Từ vựng thể thao)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "경기장에 ( ____ )이/가 많네요. 모두 유니폼을 입고 응원가를 부르고 있어요.",
      options: [
        "① 관중",
        "② 화장품",
        "③ 배우",
        "④ 웹툰"
      ],
      correctIndex: 0,
      explanation: "① 관중 đúng — khán giả trong sân vận động mặc đồng phục và hát bài cổ vũ."
    }
  ]
};

// Thêm từ vựng mới & dịch nghĩa cho Câu 5 (Tab 5)
LESSON_DATA.reading[4].vocab = [
  { kr: "한류", vi: "làn sóng Hàn Quốc (Hallyu)" },
  { kr: "다양성", vi: "sự đa dạng" },
  { kr: "매력", vi: "sức hấp dẫn, nét cuốn hút" },
  { kr: "역할", vi: "vai trò" },
  { kr: "화려한 무대", vi: "sân khấu hoành tráng, rực rỡ" },
  { kr: "해외", vi: "nước ngoài, hải ngoại" },
  { kr: "중심", vi: "trung tâm" },
  { kr: "흥미진진하다", vi: "hấp dẫn, kịch tính" },
  { kr: "실감 나는 연기", vi: "diễn xuất chân thực" },
  { kr: "영상", vi: "hình ảnh, video" }
];
LESSON_DATA.reading[4].translation =
  "Làn sóng Hàn Quốc (Hallyu) đóng vai trò lớn trong việc quảng bá sự đa dạng và sức hấp dẫn của văn hóa Hàn Quốc ra thế giới. K-pop nhận được nhiều tình cảm nhờ vũ đạo tuyệt đẹp và sân khấu hoành tráng. Các nhóm nhạc thần tượng như BTS, BLACKPINK đang rất nổi tiếng ở nước ngoài và trở thành trung tâm của làn sóng Hallyu. K-drama cũng giành được sự yêu thích lớn nhờ cốt truyện hấp dẫn kịch tính, diễn xuất chân thực của diễn viên và hình ảnh đẹp mắt.";
