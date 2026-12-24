const LESSON_DATA = {
  meta: {
    lessonNumber: 33,
    titleKr: "동료와의 관계",
    titleVi: "Quan hệ với đồng nghiệp",
    pdfPath: "./assets/pdf/Dap_an_Bai_33_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai33"
  },

  // TAB 1: LUYỆN NGHE BẦU KHÔNG KHÍ & QUAN HỆ ĐỒNG NGHIỆP (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Cấp trên",
      audio: "./assets/audio/q01.mp3",
      transcript: "상사",
      translation: "cấp trên",
      answer: "상사",
      options: ["상사", "부하", "동료", "윗분"],
      correctIndex: 0,
      explanation: "상사 là cấp trên, trái nghĩa với 부하 (cấp dưới)."
    },
    {
      id: 2,
      level: "Cấp 1 — Cấp dưới",
      audio: "./assets/audio/q02.mp3",
      transcript: "부하",
      translation: "cấp dưới",
      answer: "부하",
      options: ["상사", "부하", "동료", "부장"],
      correctIndex: 1,
      explanation: "부하 là cấp dưới trong công ty."
    },
    {
      id: 3,
      level: "Cấp 1 — Quan hệ tốt",
      audio: "./assets/audio/q03.mp3",
      transcript: "사이가 좋다",
      translation: "mối quan hệ tốt",
      answer: "사이가 좋다",
      options: ["사이가 나쁘다", "분위기가 좋다", "사이가 좋다", "친하다"],
      correctIndex: 2,
      explanation: "사이가 좋다 là có mối quan hệ tốt."
    },
    {
      id: 4,
      level: "Cấp 1 — Quan hệ xấu",
      audio: "./assets/audio/q04.mp3",
      transcript: "사이가 나쁘다",
      translation: "mối quan hệ xấu",
      answer: "사이가 나쁘다",
      options: ["사이가 좋다", "분위기가 나쁘다", "오해하다", "사이가 나쁘다"],
      correctIndex: 3,
      explanation: "사이가 나쁘다 là có mối quan hệ xấu."
    },
    {
      id: 5,
      level: "Cấp 2 — Bầu không khí tốt",
      audio: "./assets/audio/q05.mp3",
      transcript: "분위기가 좋다",
      translation: "bầu không khí làm việc tốt",
      answer: "분위기가 좋다",
      options: ["분위기가 좋다", "분위기가 나쁘다", "사이가 좋다", "자유롭다"],
      correctIndex: 0,
      explanation: "분위기가 좋다 là bầu không khí làm việc tốt."
    },
    {
      id: 6,
      level: "Cấp 2 — Bầu không khí xấu",
      audio: "./assets/audio/q06.mp3",
      transcript: "분위기가 나쁘다",
      translation: "bầu không khí không tốt",
      answer: "분위기가 나쁘다",
      options: ["분위기가 좋다", "분위기가 나쁘다", "규율이 엄격하다", "무섭다"],
      correctIndex: 1,
      explanation: "분위기가 나쁘다 là bầu không khí làm việc không tốt / căng thẳng."
    },
    {
      id: 7,
      level: "Cấp 2 — Tự do, thoải mái",
      audio: "./assets/audio/q07.mp3",
      transcript: "자유롭다",
      translation: "tự do, thoải mái",
      answer: "자유롭다",
      options: ["규율이 엄격하다", "딱딱하다", "자유롭다", "까다롭다"],
      correctIndex: 2,
      explanation: "자유롭다 là tự do, thoải mái; trái nghĩa với 규율이 엄격하다 (kỷ luật nghiêm khắc)."
    },
    {
      id: 8,
      level: "Cấp 2 — Kỷ luật nghiêm khắc",
      audio: "./assets/audio/q08.mp3",
      transcript: "규율이 엄격하다",
      translation: "kỷ luật nghiêm khắc",
      answer: "규율이 엄격하다",
      options: ["자유롭다", "친하다", "가깝다", "규율이 엄격하다"],
      correctIndex: 3,
      explanation: "규율이 엄격하다 là kỷ luật / nội quy nghiêm khắc."
    },
    {
      id: 9,
      level: "Cấp 3 — Nổi giận",
      audio: "./assets/audio/q09.mp3",
      transcript: "화를 내다",
      translation: "nổi giận",
      answer: "화를 내다",
      options: ["화를 내다", "짜증을 내다", "소리를 지르다", "사과하다"],
      correctIndex: 0,
      explanation: "화를 내다 là nổi giận, khác với 짜증을 내다 (bực bội, cáu gắt)."
    },
    {
      id: 10,
      level: "Cấp 3 — Bực bội, cáu gắt",
      audio: "./assets/audio/q10.mp3",
      transcript: "짜증을 내다",
      translation: "bực bội, cáu gắt",
      answer: "짜증을 내다",
      options: ["화를 내다", "짜증을 내다", "말다툼을 하다", "놀리다"],
      correctIndex: 1,
      explanation: "짜증을 내다 là bực bội, cáu gắt."
    },
    {
      id: 11,
      level: "Cấp 3 — Hiểu lầm",
      audio: "./assets/audio/q11.mp3",
      transcript: "오해하다",
      translation: "hiểu lầm",
      answer: "오해하다",
      options: ["사과하다", "화해하다", "오해하다", "의지하다"],
      correctIndex: 2,
      explanation: "오해하다 là hiểu lầm, khác với 사과하다 (xin lỗi) và 화해하다 (làm hòa)."
    },
    {
      id: 12,
      level: "Cấp 3 — Làm hòa",
      audio: "./assets/audio/q12.mp3",
      transcript: "화해하다",
      translation: "làm hòa",
      answer: "화해하다",
      options: ["사과하다", "오해하다", "싸우다", "화해하다"],
      correctIndex: 3,
      explanation: "화해하다 là làm hòa sau khi xảy ra mâu thuẫn / cãi vã."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG (53 thẻ đơn lẻ: 1 thẻ = 1 từ; không phiên âm [...])
  vocab: [
    // Nhóm 1: Bầu không khí nơi làm việc (blue — 19 thẻ)
    { id: 1, kr: "동료", vi: "đồng nghiệp", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: 2, kr: "상사", vi: "cấp trên", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: 3, kr: "부하", vi: "cấp dưới", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: 4, kr: "사이가 좋다", vi: "mối quan hệ tốt", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: 5, kr: "사이가 나쁘다", vi: "mối quan hệ xấu", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: 6, kr: "가깝다", vi: "gần gũi", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: 7, kr: "친하다", vi: "thân thiết", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: 8, kr: "격려하다", vi: "động viên, khích lệ", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: 9, kr: "서로 위해 주다", vi: "quan tâm, giúp đỡ lẫn nhau", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: 10, kr: "분위기가 좋다", vi: "bầu không khí tốt", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: 11, kr: "분위기가 나쁘다", vi: "bầu không khí xấu", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: 12, kr: "자유롭다", vi: "tự do, thoải mái", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: 13, kr: "규율이 엄격하다", vi: "kỷ luật nghiêm khắc", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: 14, kr: "잘하다", vi: "làm tốt", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: 15, kr: "힘내다", vi: "cố lên", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: 16, kr: "정도", vi: "mức độ", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: 17, kr: "지내다", vi: "trải qua, sống", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: 18, kr: "모두", vi: "tất cả", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: 19, kr: "윗분", vi: "cấp trên / người lớn tuổi", group: "Bầu không khí nơi làm việc", color: "blue", audio: "./assets/audio/v19.mp3" },

    // Nhóm 2: Quan hệ đồng nghiệp (green — 22 thẻ)
    { id: 20, kr: "믿다", vi: "tin tưởng", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: 21, kr: "의지하다", vi: "dựa vào, nương tựa", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: 22, kr: "아끼다", vi: "quý mến, yêu thương", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: 23, kr: "따르다", vi: "nghe theo, kính trọng", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: 24, kr: "화를 내다", vi: "nổi giận", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: 25, kr: "짜증을 내다", vi: "bực bội, cáu gắt", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: 26, kr: "말다툼을 하다", vi: "cãi nhau", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: 27, kr: "소리를 지르다", vi: "la hét, quát mắng", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: 28, kr: "오해하다", vi: "hiểu lầm", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: 29, kr: "사과하다", vi: "xin lỗi", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: 30, kr: "화해하다", vi: "làm hòa", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: 31, kr: "에게", vi: "cho, tới (dùng sau danh từ chỉ người - văn viết)", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: 32, kr: "한테", vi: "cho, tới (dùng sau danh từ chỉ người - văn nói)", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: 33, kr: "자꾸", vi: "cứ, liên tục", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: 34, kr: "부장", vi: "trưởng phòng", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: 35, kr: "생각하다", vi: "suy nghĩ", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: 36, kr: "놀리다", vi: "trêu chọc", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: 37, kr: "잔소리하다", vi: "cằn nhằn", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: 38, kr: "그래도", vi: "tuy vậy, dù vậy", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: 39, kr: "가끔", vi: "thỉnh thoảng", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: 40, kr: "무섭다", vi: "đáng sợ", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: 41, kr: "사고가 나다", vi: "xảy ra tai nạn", group: "Quan hệ đồng nghiệp", color: "green", audio: "./assets/audio/v41.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (orange — 12 thẻ)
    { id: 42, kr: "회식", vi: "liên hoan công ty", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: 43, kr: "유대감", vi: "sự gắn kết, tình cảm thân thiết", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: 44, kr: "친목", vi: "tình hữu nghị, sự thân thiết", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: 45, kr: "팀워크", vi: "tinh thần làm việc nhóm", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: 46, kr: "권유", vi: "sự mời, sự khuyến khích", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: 47, kr: "거절하다", vi: "từ chối", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: 48, kr: "음주", vi: "việc uống rượu", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: 49, kr: "추세", vi: "xu hướng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: 50, kr: "성격", vi: "tính cách", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: 51, kr: "딱딱하다", vi: "cứng nhắc, không thoải mái", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: 52, kr: "까다롭다", vi: "khó tính, khắt khe", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: 53, kr: "싸우다", vi: "cãi nhau, đánh nhau", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는/(으)ㄴ 편이다' & '-거든요' (15 thẻ — mặt trước KHÔNG ghi gợi ý quy tắc)
  grammar: [
    {
      id: 1,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Tôi thuộc dạng hay về quê. (가다)",
      answer: "저는 고향에 자주 가는 편이에요.",
      note: "가다 là động từ → + 는 편이에요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: 2,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Bầu không khí công ty tôi tương đối tốt. (좋다)",
      answer: "우리 회사는 분위기가 좋은 편이에요.",
      note: "좋다 là tính từ có 받침 → + 은 편이에요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: 3,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Giá quán ăn này khá đắt nhỉ. (비싸다)",
      answer: "이 식당은 값이 비싼 편이네요.",
      note: "비싸다 là tính từ không có 받침 → + ㄴ 편이네요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: 4,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Tôi thuộc dạng đọc nhiều sách. (읽다)",
      answer: "저는 책을 많이 읽는 편이에요.",
      note: "읽다 là động từ → + 는 편이에요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: 5,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Công ty khá gần nhà. (가깝다)",
      answer: "회사가 집에서 가까운 편이에요.",
      note: "가깝다 bất quy tắc ㅂ đổi thành 우 → 가까운 편이에요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: 6,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Quán cà phê này giá cà phê khá rẻ. (싸다)",
      answer: "이 커피숍은 커피 값이 싼 편이에요.",
      note: "싸다 là tính từ không có 받침 → + ㄴ 편이에요",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: 7,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Công việc của tôi thuộc dạng hơi vất vả. (힘들다)",
      answer: "제 일은 좀 힘든 편이에요.",
      note: "힘들다 bỏ ㄹ + ㄴ → 힘든 편이에요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: 8,
      branch: "pyeon",
      branchLabel: "-는/(으)ㄴ 편이다",
      prompt: "Các đồng nghiệp tương đối thân nhau. (친하다)",
      answer: "동료들이 서로 친한 편이에요.",
      note: "친하다 là tính từ không có 받침 → + ㄴ 편이에요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: 9,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Quán ăn này rất nổi tiếng. Tại đồ ăn rẻ và ngon mà. (맛있다)",
      answer: "이 식당은 인기가 많아요. 음식이 싸고 맛있거든요.",
      note: "Gắn -거든요 giải thích lý do",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: 10,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Các đồng nghiệp công ty ai cũng thích Agung. Vì tính cách Agung tốt mà. (좋다)",
      answer: "회사 동료들이 모두 아궁 씨를 좋아해요. 아궁 씨가 성격이 좋거든요.",
      note: "Gắn -거든요 sau 좋다",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: 11,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Vâng, sáng nay tôi đã dọn dẹp rồi đấy. (청소하다)",
      answer: "네, 아침에 청소를 했거든요.",
      note: "Quá khứ -았/었- + -거든요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: 12,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Tôi thích công ty của mình. Vì bầu không khí tốt mà. (좋다)",
      answer: "저는 우리 회사가 좋아요. 분위기가 좋거든요.",
      note: "Gắn -거든요 sau 좋다",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: 13,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Tôi phải uống thuốc. Vì tôi bị cảm rồi mà. (감기에 걸리다)",
      answer: "약을 먹어야 해요. 감기에 걸렸거든요.",
      note: "Quá khứ 걸렸- + -거든요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: 14,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Vì tôi đã hiểu lầm Dara mà. (오해하다)",
      answer: "제가 다라 씨를 오해했거든요.",
      note: "Quá khứ 오해했- + -거든요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: 15,
      branch: "geodeunyo",
      branchLabel: "-거든요",
      prompt: "Vâng, tại Madhu rất chăm chỉ mà. (성실하다)",
      answer: "네, 마두 씨가 아주 성실하거든요.",
      note: "Gắn -거든요 sau 성실하다",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-는/(으)ㄴ 편이다' (14 câu — 3 nút chọn lớn)
  particles: [
    { id: 1, sentence: "저는 고향에 자주 가( ? )이에요.", hintVi: "가다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-는 편", explanation: "가다 là động từ → 가는 편." },
    { id: 2, sentence: "우리 회사는 분위기가 좋( ? )이에요.", hintVi: "좋다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-은 편", explanation: "좋다 là tính từ có 받침 → 좋은 편." },
    { id: 3, sentence: "이 커피숍은 커피 값이 싸( ? )이에요.", hintVi: "싸다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-ㄴ 편", explanation: "싸다 là tính từ không có 받침 → 싼 편." },
    { id: 4, sentence: "저는 책을 많이 읽( ? )이에요.", hintVi: "읽다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-는 편", explanation: "읽다 là động từ → 읽는 편." },
    { id: 5, sentence: "회사가 집에서 가깝( ? )이에요.", hintVi: "가깝다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-ㄴ 편", explanation: "가깝다 bất quy tắc ㅂ → 가까운 편." },
    { id: 6, sentence: "이 농구 선수는 키가 작( ? )이에요.", hintVi: "작다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-은 편", explanation: "작다 là tính từ có 받침 → 작은 편." },
    { id: 7, sentence: "우리 회사는 일이 힘들( ? )이에요.", hintVi: "힘들다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-ㄴ 편", explanation: "힘들다 bỏ ㄹ + ㄴ → 힘든 편." },
    { id: 8, sentence: "저는 요리를 잘하( ? )이에요.", hintVi: "잘하다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-는 편", explanation: "잘하다 là động từ → 잘하는 편." },
    { id: 9, sentence: "이 식당은 음식이 맛있( ? )이에요.", hintVi: "맛있다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-는 편", explanation: "맛있다 luôn cộng -는 편." },
    { id: 10, sentence: "동료들이 서로 친하( ? )이에요.", hintVi: "친하다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-ㄴ 편", explanation: "친하다 là tính từ không có 받침 → 친한 편." },
    { id: 11, sentence: "오늘은 손님이 많( ? )이에요.", hintVi: "많다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-은 편", explanation: "많다 là tính từ có 받침 → 많은 편." },
    { id: 12, sentence: "우리 회사는 분위기가 자유롭( ? )이에요.", hintVi: "자유롭다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-ㄴ 편", explanation: "자유롭다 bất quy tắc ㅂ → 자유로운 편." },
    { id: 13, sentence: "제 방은 조금 크( ? )이에요.", hintVi: "크다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-ㄴ 편", explanation: "크다 là tính từ không có 받침 → 큰 편." },
    { id: 14, sentence: "저는 일찍 자( ? )이에요.", hintVi: "자다", options: ["-는 편", "-은 편", "-ㄴ 편"], answer: "-는 편", explanation: "자다 là động từ → 자는 편." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn câu đúng từ vựng (Trang 44)",
      prompt: "다음 중 밑줄 친 부분이 맞는 것을 고르십시오.",
      passage: "",
      options: [
        "① 나는 동료들과 <u>사이가 좋아요</u>.",
        "② 기숙사에서는 <u>규칙을 나오세요</u>.",
        "③ 너무 더워서 <u>짜증이 질렀어요</u>.",
        "④ 작업복을 입을 때는 <u>지퍼를 매세요</u>."
      ],
      correctIndex: 0,
      explanation: "① 사이가 좋아요 (mối quan hệ tốt) dùng đúng. Sai: ② 규칙을 지키세요; ③ 짜증을 냈어요 / 소리를 질렀어요; ④ 지퍼를 올리세요."
    },
    {
      id: 2,
      type: "Điền vào chỗ trống (Trang 44)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "우리 회사는 티셔츠를 입고 출근해도 됩니다. 우리 회사는 분위기가 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 엄격합니다",
        "② 딱딱합니다",
        "③ 자유롭습니다",
        "④ 까다롭습니다"
      ],
      correctIndex: 2,
      explanation: "③ 자유롭습니다 (tự do, thoải mái) phù hợp với việc có thể mặc áo phông đi làm."
    },
    {
      id: 3,
      type: "Đọc hiểu tin nhắn (Trang 44)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "[아궁: 자하라 씨, 어제 화내서 미안해요.]<br/>[자하라: 아궁 씨, 나도 화내서 미안해요. 내일 내가 커피 살게요. 우리 같이 커피 마셔요.]",
      options: [
        "① 두 사람은 어제 싸웠습니다.",
        "② 여자가 먼저 사과를 했습니다.",
        "③ 남자는 아직도 화를 내고 있습니다.",
        "④ 두 사람은 오늘 커피숍에서 만날 겁니다."
      ],
      correctIndex: 0,
      explanation: "① đúng — cả hai đều xin lỗi vì hôm qua đã nổi giận với nhau."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 44)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "좋은 직장 분위기를 만들기 위해서는 모든 사람의 노력이 필요합니다. 서로 웃는 얼굴로 이야기하는 것이 좋습니다. 그리고 상대방을 배려하는 마음을 갖는다면 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 즐거울 일이 없어질 것입니다",
        "② 가깝게 지내지 않을 것입니다",
        "③ 화내는 일이 없어질 것입니다",
        "④ 분위기가 좋지 않을 것입니다"
      ],
      correctIndex: 2,
      explanation: "③ 화내는 일이 없어질 것입니다 (sẽ không còn chuyện nổi giận) đúng với ý tạo bầu không khí nơi làm việc tốt."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 44)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "회식은 보통 하루 업무가 끝난 저녁 시간에 진행됩니다. 회식 자리에서는 업무와 관련된 대화보다는 개인적인 이야기나 취미, 일상생활에 관한 대화를 나눕니다. 회식에서는 대개 식사와 함께 술이 제공되지만 술을 마시지 않는 경우에는 예의를 지켜 거절해도 됩니다. 요즘은 회식을 점심시간에 하기도 하며, 음주보다는 다양한 활동을 하는 것으로 변화하는 추세입니다.",
      options: [
        "① 회식에서 개인적인 이야기를 하면 안 됩니다.",
        "② 회식에서는 주로 업무와 관련된 대화를 나눕니다.",
        "③ 회식에서 반드시 술을 마셔야 하는 것은 아닙니다.",
        "④ 회식은 주로 점심시간에 하지만 요즘은 저녁에도 합니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng — trong bài nêu rõ: nếu không uống rượu thì có thể giữ phép lịch sự để từ chối (예의를 지켜 거절해도 됩니다).",
      translation: "Liên hoan công ty thường diễn ra vào buổi tối sau khi kết thúc công việc trong ngày. Ở buổi liên hoan, mọi người thường trò chuyện về câu chuyện cá nhân, sở thích, đời sống hàng ngày hơn là công việc. Rượu thường được phục vụ cùng bữa ăn, nhưng nếu không uống thì có thể lịch sự từ chối. Gần đây, liên hoan đôi khi cũng được tổ chức vào giờ trưa và có xu hướng chuyển sang nhiều hoạt động đa dạng hơn là uống rượu.",
      vocab: [
        { kr: "회식", vi: "liên hoan công ty" },
        { kr: "업무", vi: "công việc" },
        { kr: "제공되다", vi: "được cung cấp" },
        { kr: "예의를 지키다", vi: "giữ phép lịch sự" },
        { kr: "거절하다", vi: "từ chối" },
        { kr: "음주", vi: "việc uống rượu" },
        { kr: "추세", vi: "xu hướng" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (-거든요)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "공장장님이 마두 씨를 아끼시는 것 같아요. 마두 씨가 아주 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 성실하거든요",
        "② 성실한 편",
        "③ 성실하고",
        "④ 성실하면"
      ],
      correctIndex: 0,
      explanation: "① 성실하거든요 (vì rất chăm chỉ mà) dùng đúng để giải thích lý do ở cuối câu."
    },
    {
      id: 7,
      type: "Câu mở rộng (-는/(으)ㄴ 편이다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 회사가 집에서 가까운 편이에요.",
        "② 회사가 집에서 가깝은 편이에요.",
        "③ 저는 책을 많이 읽은 편이에요.",
        "④ 이 일은 좀 힘들은 편이에요."
      ],
      correctIndex: 0,
      explanation: "① 가깝다 bất quy tắc ㅂ đổi thành 우 → 가까운 편이에요. Sai: ② 가깝은 → 가까운; ③ 읽은 → 읽는 (động từ); ④ 힘들은 → 힘든 (bỏ ㄹ)."
    },
    {
      id: 8,
      type: "Câu mở rộng (Quan hệ đồng nghiệp)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "어제 동료와 오해해서 말다툼을 했습니다. 오늘 아침에 먼저 미안하다고 말하고 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 화해했습니다",
        "② 화를 냈습니다",
        "③ 짜증을 냈습니다",
        "④ 무시했습니다"
      ],
      correctIndex: 0,
      explanation: "① 화해했습니다 (đã làm hòa) đúng với ngữ cảnh nói lời xin lỗi trước sau khi cãi nhau."
    }
  ]
};
