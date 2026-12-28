const LESSON_DATA = {
  meta: {
    lessonNumber: 52,
    titleKr: "음식 조리",
    titleVi: "Chế biến món ăn",
    pdfPath: "./assets/pdf/Dap_an_Bai_52_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai52"
  },

  // TAB 1: LUYỆN NGHE BẢO QUẢN THỰC PHẨM & DỤNG CỤ BẾP (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Chế độ bảo quản",
      audio: "./assets/audio/q01.mp3",
      transcript: "냉장 보관",
      translation: "bảo quản lạnh (ngăn mát)",
      answer: "냉장 보관",
      options: ["냉장 보관", "냉동 보관", "실온 보관", "상온 보관"],
      correctIndex: 0,
      explanation: "냉장 보관 là bảo quản lạnh (ngăn mát), khác với 냉동 보관 (ngăn đá)."
    },
    {
      id: 2,
      level: "Cấp 1 — Chế độ bảo quản",
      audio: "./assets/audio/q02.mp3",
      transcript: "냉동 보관",
      translation: "bảo quản đông (ngăn đá)",
      answer: "냉동 보관",
      options: ["냉장 보관", "냉동 보관", "실온 보관", "소비기한"],
      correctIndex: 1,
      explanation: "냉동 보관 là bảo quản đông (ngăn đá, từ -18℃ trở xuống)."
    },
    {
      id: 3,
      level: "Cấp 1 — Nhóm thực phẩm",
      audio: "./assets/audio/q03.mp3",
      transcript: "곡류",
      translation: "ngũ cốc",
      answer: "곡류",
      options: ["해산물", "육류", "곡류", "유제품"],
      correctIndex: 2,
      explanation: "곡류 là nhóm ngũ cốc (gạo, đậu, lúa mạch...)."
    },
    {
      id: 4,
      level: "Cấp 1 — Nhóm thực phẩm",
      audio: "./assets/audio/q04.mp3",
      transcript: "해산물",
      translation: "hải sản",
      answer: "해산물",
      options: ["곡류", "육류", "유제품", "해산물"],
      correctIndex: 3,
      explanation: "해산물 là nhóm hải sản (cá, tôm, ngao, sò...)."
    },
    {
      id: 5,
      level: "Cấp 2 — Nhóm thực phẩm",
      audio: "./assets/audio/q05.mp3",
      transcript: "육류",
      translation: "thịt",
      answer: "육류",
      options: ["육류", "곡류", "해산물", "유제품"],
      correctIndex: 0,
      explanation: "육류 là nhóm thịt (thịt bò, thịt heo, thịt gà...)."
    },
    {
      id: 6,
      level: "Cấp 2 — Nhóm thực phẩm",
      audio: "./assets/audio/q06.mp3",
      transcript: "유제품",
      translation: "sản phẩm từ sữa",
      answer: "유제품",
      options: ["곡류", "유제품", "해산물", "육류"],
      correctIndex: 1,
      explanation: "유제품 là các sản phẩm làm từ sữa (sữa, phô mai, bơ...)."
    },
    {
      id: 7,
      level: "Cấp 2 — Vật dụng đóng gói thực phẩm",
      audio: "./assets/audio/q07.mp3",
      transcript: "밀폐용기",
      translation: "hộp kín khí",
      answer: "밀폐용기",
      options: ["지퍼백", "비닐랩", "밀폐용기", "쿠킹호일"],
      correctIndex: 2,
      explanation: "밀폐용기 là hộp kín khí dùng bảo quản thực phẩm tránh mùi và vi khuẩn."
    },
    {
      id: 8,
      level: "Cấp 2 — Vật dụng đóng gói thực phẩm",
      audio: "./assets/audio/q08.mp3",
      transcript: "지퍼백",
      translation: "túi zip",
      answer: "지퍼백",
      options: ["밀폐용기", "위생백", "망", "지퍼백"],
      correctIndex: 3,
      explanation: "지퍼백 là túi zip có khóa kéo miệng túi."
    },
    {
      id: 9,
      level: "Cấp 3 — Vật dụng đóng gói thực phẩm",
      audio: "./assets/audio/q09.mp3",
      transcript: "비닐랩",
      translation: "màng bọc thực phẩm",
      answer: "비닐랩",
      options: ["비닐랩", "쿠킹호일", "키친타월", "망"],
      correctIndex: 0,
      explanation: "비닐랩 là màng bọc thực phẩm, khác với 쿠킹호일 (giấy bạc nướng)."
    },
    {
      id: 10,
      level: "Cấp 3 — Dụng cụ bếp",
      audio: "./assets/audio/q10.mp3",
      transcript: "강판",
      translation: "bàn mài",
      answer: "강판",
      options: ["국자", "강판", "뒤집개", "주걱"],
      correctIndex: 1,
      explanation: "강판 là bàn mài dùng để mài nhỏ rau củ, trái cây."
    },
    {
      id: 11,
      level: "Cấp 3 — Dụng cụ bếp",
      audio: "./assets/audio/q11.mp3",
      transcript: "국자",
      translation: "vá múc canh",
      answer: "국자",
      options: ["강판", "뒤집개", "국자", "주걱"],
      correctIndex: 2,
      explanation: "국자 là vá / muôi sâu lòng dùng để múc canh."
    },
    {
      id: 12,
      level: "Cấp 3 — Dụng cụ bếp",
      audio: "./assets/audio/q12.mp3",
      transcript: "뒤집개",
      translation: "xẻng lật thức ăn",
      answer: "뒤집개",
      options: ["국자", "주걱", "강판", "뒤집개"],
      correctIndex: 3,
      explanation: "뒤집개 là xẻng lật dùng khi chiên rán, khác với 주걱 (vá xới cơm)."
    }
  ],

  // TAB 2: FLASHCARD NGUYÊN LIỆU, AN TOÀN THỰC PHẨM & K-FOOD (57 thẻ đơn lẻ, không phiên âm)
  vocab: [
    // Quản lý nguyên liệu (24 thẻ) — blue
    { id: "v01", kr: "주문서를 확인하다", vi: "kiểm tra đơn đặt hàng", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "검수하다", vi: "kiểm tra hàng nhập", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "냉장 보관", vi: "bảo quản lạnh (ngăn mát)", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "냉동 보관", vi: "bảo quản đông (ngăn đá)", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "밀폐용기", vi: "hộp kín khí", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "소분하다", vi: "chia nhỏ phần (từ Hán-Hàn)", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "나누다", vi: "chia ra (thuần Hàn)", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "대용량", vi: "dung tích / cỡ lớn", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "소스", vi: "nước xốt", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "소비기한", vi: "hạn sử dụng", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "개봉하다", vi: "mở nắp / mở bao bì", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "통조림", vi: "đồ hộp", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "식자재", vi: "nguyên liệu thực phẩm", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "키친타월", vi: "giấy ăn / khăn giấy bếp", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "지퍼백", vi: "túi zip", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "비닐랩", vi: "màng bọc thực phẩm", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "위생백", vi: "túi nilon vệ sinh thực phẩm", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "망", vi: "túi lưới", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "쿠킹호일", vi: "giấy bạc nướng", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "썩다", vi: "thối, úng", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "시들다", vi: "héo", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "녹다", vi: "tan chảy / rã đông", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "싹이 나다", vi: "nảy mầm", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "신문지", vi: "giấy báo", group: "Quản lý nguyên liệu", color: "blue", audio: "./assets/audio/v24.mp3" },

    // An toàn thực phẩm & Dụng cụ bếp (21 thẻ) — green
    { id: "v25", kr: "곡류", vi: "ngũ cốc", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "해산물", vi: "hải sản", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "육류", vi: "thịt", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "유제품", vi: "sản phẩm từ sữa", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "실온", vi: "nhiệt độ phòng", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "부패하다", vi: "ôi thiu, hư hỏng (trang trọng)", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "상하다", vi: "ôi thiu, hư hỏng (thông dụng)", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "핏물이 생기다", vi: "chảy nước máu", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "냄새가 나다", vi: "có mùi hôi", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "벌레가 생기다", vi: "có mọt / sâu", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "곰팡이가 피다", vi: "lên mốc", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "세균이 번식하다", vi: "vi khuẩn sinh sôi", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "식중독에 걸리다", vi: "bị ngộ độc thực phẩm", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "식칼", vi: "dao bếp", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "도마", vi: "thớt", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "국자", vi: "vá múc canh", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "강판", vi: "bàn mài", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "깎기", vi: "dụng cụ gọt vỏ (thuần Hàn)", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "필러", vi: "dụng cụ gọt vỏ (từ mượn tiếng Anh)", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "뒤집개", vi: "xẻng lật thức ăn", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "주걱", vi: "vá xới cơm", group: "An toàn thực phẩm & Dụng cụ bếp", color: "green", audio: "./assets/audio/v45.mp3" },

    // K-Food & EPS bổ sung (12 thẻ) — orange
    { id: "v46", kr: "해동하다", vi: "rã đông", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "손질하다", vi: "sơ chế (cắt tỉa, làm sạch)", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "밀봉하다", vi: "đóng kín, niêm phong kín", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "예방하다", vi: "phòng ngừa", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "수출액", vi: "kim ngạch xuất khẩu", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "돌파하다", vi: "vượt mốc, phá kỷ lục", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "인기", vi: "sự yêu thích, nổi tiếng", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "레토르트 식품", vi: "thực phẩm túi ăn liền", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", kr: "가정간편식", vi: "thực phẩm chế biến sẵn", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" },
    { id: "v55", kr: "건강식", vi: "thực phẩm tốt cho sức khỏe", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v55.mp3" },
    { id: "v56", kr: "상온 보관", vi: "bảo quản nhiệt độ thường", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v56.mp3" },
    { id: "v57", kr: "다듬다", vi: "nhặt, gọt, tỉa (rau củ)", group: "K-Food & EPS bổ sung", color: "orange", audio: "./assets/audio/v57.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-았어야/었어야 했는데' & '-(으)ㄴ 지' (15 thẻ)
  // Mặt trước tuyệt đối không ghi chú thích quy tắc ngữ pháp.
  grammar: [
    {
      id: "g01",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ tôi phải lau trước rồi nhưng không có thời gian. (미리 닦다)",
      answer: "미리 닦았어야 했는데 시간이 없었어요.",
      note: "닦다 nguyên âm ㅏ -> 닦았어야 했는데",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ tôi phải kiểm tra kỹ hàng nhập nhưng đã không thấy. (꼼꼼히 검수하다)",
      answer: "꼼꼼히 검수했어야 했는데 못 봤어요.",
      note: "하다 -> 했어야 했는데",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ tôi phải ghi ngày mở nắp nhưng đã quên mất. (쓰다)",
      answer: "개봉 날짜를 썼어야 했는데 잊어버렸어요.",
      note: "쓰다 -> 썼어야 했는데",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ phải bọc trong khăn giấy bếp nhưng tôi đã quên khuấy đi. (싸다)",
      answer: "키친타월에 쌌어야 했는데 깜빡했어요.",
      note: "싸다 nguyên âm ㅏ -> 쌌어야 했는데",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ phải để ở chỗ tối nhưng tôi xin lỗi. (두다)",
      answer: "어두운 곳에 뒀어야 했는데 죄송해요.",
      note: "두다 -> 뒀어야 했는데",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ phải đặt hàng trước nhưng... (주문하다)",
      answer: "미리 주문했어야 했는데...",
      note: "하다 -> 했어야 했는데",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ phải kiểm tra ngày hạn sử dụng trước nhưng... (확인하다)",
      answer: "미리 날짜를 확인했어야 했는데...",
      note: "하다 -> 했어야 했는데",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "atseoya",
      branchLabel: "-았어야/었어야 했는데 (Đáng lẽ phải...)",
      prompt: "Đáng lẽ phải đi buổi gặp mặt nhưng người không khỏe nên không đi được. (가다)",
      answer: "모임에 갔어야 했는데 몸이 안 좋아서 못 갔어요.",
      note: "가다 -> 갔어야 했는데",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Từ lúc ăn trưa đã qua 3 tiếng rồi. (먹다)",
      answer: "점심을 먹은 지 세 시간이 지났습니다.",
      note: "먹다 có 받침 -> 먹은 지",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Từ khi đến Hàn Quốc đã được 2 tháng rồi. (오다)",
      answer: "한국에 온 지 두 달이 됐습니다.",
      note: "오다 không 받침 -> 온 지",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Từ khi sống ở Busan đã hơn 2 năm rồi. (살다)",
      answer: "부산에 산 지 이 년이 넘었습니다.",
      note: "살다 lược ㄹ -> 산 지",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Từ khi khử trùng dao và thớt đã được 20 phút. (소독하다)",
      answer: "칼과 도마를 소독한 지 20분이 되었어요.",
      note: "소독하다 không 받침 -> 소독한 지",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Tôi bị ngộ độc thực phẩm phải nhập viện đã 2 ngày rồi. (입원하다)",
      answer: "식중독에 걸려 병원에 입원한 지 이틀이 되었어요.",
      note: "입원하다 không 받침 -> 입원한 지",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Bánh gạo làm xong quá 2~3 ngày là bắt đầu hỏng. (만들다)",
      answer: "떡은 만든 지 2~3일이 지나면 상하기 시작해요.",
      note: "만들다 lược ㄹ -> 만든 지",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "eunji",
      branchLabel: "-(으)ㄴ 지 (Từ khi... đã qua...)",
      prompt: "Sữa bảo quản lạnh cũng mở nắp quá 10 ngày là bị hỏng. (개봉하다)",
      answer: "냉장 보관한 우유도 개봉한 지 10일이 지나면 부패해요.",
      note: "개봉하다 không 받침 -> 개봉한 지",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-았어야 / -었어야 / -했어야 했는데' (14 câu, 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "모임에 ( ? ) 몸이 안 좋아서 못 갔어요.",
      hintVi: "가다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-았어야 했는데",
      explanation: "가다 nguyên âm ㅏ -> 갔어야 했는데"
    },
    {
      id: 2,
      sentence: "선반을 미리 ( ? ) 시간이 없었어요.",
      hintVi: "닦다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-았어야 했는데",
      explanation: "닦다 nguyên âm ㅏ -> 닦았어야 했는데"
    },
    {
      id: 3,
      sentence: "키친타월에 ( ? ) 깜빡했어요.",
      hintVi: "싸다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-았어야 했는데",
      explanation: "싸다 nguyên âm ㅏ -> 쌌어야 했는데"
    },
    {
      id: 4,
      sentence: "미리 약속을 ( ? ) 늦었어요.",
      hintVi: "잡다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-았어야 했는데",
      explanation: "잡다 nguyên âm ㅏ -> 잡았어야 했는데"
    },
    {
      id: 5,
      sentence: "물을 많이 ( ? ) 못 마셨어요.",
      hintVi: "마시다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-었어야 했는데",
      explanation: "마시다 nguyên âm ㅣ -> 마셨어야 했는데"
    },
    {
      id: 6,
      sentence: "개봉 날짜를 ( ? ) 잊어버렸어요.",
      hintVi: "쓰다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-었어야 했는데",
      explanation: "쓰다 nguyên âm ㅡ -> 썼어야 했는데"
    },
    {
      id: 7,
      sentence: "어두운 곳에 ( ? ) 죄송해요.",
      hintVi: "두다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-었어야 했는데",
      explanation: "두다 nguyên âm ㅜ -> 뒀어야 했는데"
    },
    {
      id: 8,
      sentence: "아침을 ( ? ) 바빠서 못 먹었어요.",
      hintVi: "먹다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-었어야 했는데",
      explanation: "먹다 nguyên âm ㅓ -> 먹었어야 했는데"
    },
    {
      id: 9,
      sentence: "냉장고에 ( ? ) 밖에 뒀어요.",
      hintVi: "넣다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-었어야 했는데",
      explanation: "넣다 nguyên âm ㅓ -> 넣었어야 했는데"
    },
    {
      id: 10,
      sentence: "채소를 깨끗이 ( ? ) 시간이 없었어요.",
      hintVi: "씻다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-었어야 했는데",
      explanation: "씻다 nguyên âm ㅣ -> 씻었어야 했는데"
    },
    {
      id: 11,
      sentence: "주방을 미리 ( ? ) 못 했어요.",
      hintVi: "청소하다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-했어야 했는데",
      explanation: "하다 -> 청소했어야 했는데"
    },
    {
      id: 12,
      sentence: "식재료를 미리 ( ? ) 잊어버렸어요.",
      hintVi: "주문하다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-했어야 했는데",
      explanation: "하다 -> 주문했어야 했는데"
    },
    {
      id: 13,
      sentence: "배달된 채소를 꼼꼼히 ( ? ) 못 봤어요.",
      hintVi: "검수하다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-했어야 했는데",
      explanation: "하다 -> 검수했어야 했는데"
    },
    {
      id: 14,
      sentence: "소비기한을 미리 ( ? ) 못 했어요.",
      hintVi: "확인하다",
      options: ["-았어야 했는데", "-었어야 했는데", "-했어야 했는데"],
      answer: "-했어야 했는데",
      explanation: "하다 -> 확인했어야 했는데"
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Nhận diện tranh dụng cụ bếp (Trang 234)",
      prompt: "다음 그림을 보고 맞는 것을 고르십시오.",
      svgType: "grater",
      passage: "",
      options: [
        "강판 - 채소를 갈아요.",
        "강판 - 국물을 담아요.",
        "국자 - 채소를 갈아요.",
        "국자 - 국물을 담아요."
      ],
      correctIndex: 0,
      explanation: "Hình minh họa là bàn mài (강판) dùng để mài nhỏ rau củ, trái cây -> ① 강판 - 채소를 갈아요. (국자 là vá múc canh)."
    },
    {
      id: 2,
      type: "Ngữ pháp -(으)ㄴ 지 (Trang 234)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "계약서를 쓰는 지 1주일이 지났어요.",
        "식당에서 일하는 지 1년이 되었어요.",
        "고기를 꺼내 놓은 지 10분이 지났어요.",
        "작업 지시를 듣은 지 한 시간이 되었어요."
      ],
      correctIndex: 2,
      explanation: "③ đúng (놓다 + -은 지 -> 놓은 지). ① và ② sai vì dùng thì hiện tại (-는 지 thay vì -(으)ㄴ 지); ④ sai bất quy tắc ㄷ (듣다 -> 들은 지)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 234)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 우유로 만든 ( ____ )은/는 무엇이든 잘 먹습니다. 특히 치즈와 버터를 좋아해서 매일 빵과 함께 먹습니다.",
      options: [
        "육류",
        "곡류",
        "해산물",
        "유제품"
      ],
      correctIndex: 3,
      explanation: "Phô mai và bơ làm từ sữa thuộc nhóm sản phẩm từ sữa -> ④ 유제품."
    },
    {
      id: 4,
      type: "Đọc hiểu định nghĩa bảo quản (Trang 234)",
      prompt: "다음은 어떤 보관 방법에 대한 설명입니까?",
      passage: "고기와 생선을 구매한 후 오랫동안 두고 신선하게 먹기 위해서 -18℃ 이하에서 보관해야 합니다.",
      options: [
        "냉동 보관",
        "냉장 보관",
        "실온 보관",
        "상온 보관"
      ],
      correctIndex: 0,
      explanation: "Bảo quản thịt và cá từ -18℃ trở xuống để giữ tươi lâu là bảo quản đông (ngăn đá) -> ① 냉동 보관."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Nguyên văn trang 234)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "한국의 라면, 김 등의 수출이 증가하면서 K-푸드 산업이 큰 주목을 받고 있습니다. 이 중 라면은 현지인의 입맛에 맞게 맛과 종류를 변화시켜 2024년 수출액이 처음으로 10억 달러를 돌파했습니다. 특히 '짜파구리'는 영화에 나온 후 인기를 얻으면서 상품으로 출시되었고, '불닭' 라면 시리즈는 SNS의 '불닭 챌린지'의 확산에 힘입어 해외 시장에서 더 많이 팔리고 있습니다.",
      vocab: [
        { kr: "수출이 증가하다", vi: "xuất khẩu tăng lên" },
        { kr: "주목을 받다", vi: "nhận được sự chú ý" },
        { kr: "현지인", vi: "người dân địa phương" },
        { kr: "입맛에 맞게", vi: "phù hợp với khẩu vị" },
        { kr: "수출액", vi: "kim ngạch xuất khẩu" },
        { kr: "돌파하다", vi: "vượt mốc, phá kỷ lục" },
        { kr: "인기를 얻다", vi: "nhận được sự yêu thích" },
        { kr: "출시되다", vi: "được ra mắt, tung ra thị trường" },
        { kr: "확산에 힘입어", vi: "nhờ vào sự lan rộng" },
        { kr: "해외 시장", vi: "thị trường nước ngoài" }
      ],
      translation: "Cùng với việc xuất khẩu mì gói, rong biển... của Hàn Quốc tăng lên, ngành công nghiệp K-Food đang nhận được sự chú ý lớn. Trong đó, mì gói đã thay đổi hương vị và chủng loại cho phù hợp với khẩu vị người dân địa phương nên kim ngạch xuất khẩu năm 2024 lần đầu tiên vượt mốc 1 tỷ USD. Đặc biệt, 'Jjapaguri' sau khi xuất hiện trong phim đã trở nên nổi tiếng và được tung ra thành sản phẩm, còn dòng mì 'Buldak' nhờ sức lan tỏa của 'Thử thách Buldak' trên mạng xã hội nên bán chạy hơn ở thị trường nước ngoài.",
      options: [
        "'불닭 챌린지'를 했지만 '불닭' 라면은 잘 팔리지 않습니다.",
        "'짜파구리'는 영화에 나오기 전부터 한국에서 판매되었습니다.",
        "해외에서 먹는 라면의 맛과 한국에서 먹는 라면의 맛은 같습니다.",
        "라면의 수출액은 2024년 전까지 10억 달러를 넘기지 못했습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn ghi năm 2024 kim ngạch xuất khẩu mì gói lần đầu tiên (처음으로) vượt mốc 1 tỷ USD -> ④ đúng (trước 2024 chưa vượt 1 tỷ USD)."
    },
    {
      id: 6,
      type: "Ngữ pháp -(으)ㄴ 지 (Mở rộng)",
      prompt: "다음 중 문법적으로 올바른 문장을 고르십시오.",
      passage: "",
      options: [
        "떡은 만든 지 2~3일이 지나면 상해요.",
        "떡은 만들은 지 2~3일이 지나면 상해요.",
        "고기를 꺼내 놓는 지 10분이 되었어요.",
        "작업 지시를 듣은 지 1시간이 되었어요."
      ],
      correctIndex: 0,
      explanation: "① đúng (만들다 lược ㄹ -> 만든 지). ② giữ nguyên ㄹ là sai; ③ dùng -는 지 là sai; ④ nghe bất quy tắc ㄷ phải là 들은 지."
    },
    {
      id: 7,
      type: "Ngữ pháp -았어야/었어야 했는데 (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "감자에 싹이 나서 사용할 수 없어요. 어두운 곳에 ( ____ ) 죄송해요.",
      options: [
        "뒀어야 했는데",
        "두는 덕분에",
        "두느라고",
        "두던"
      ],
      correctIndex: 0,
      explanation: "Khoai tây nảy mầm không dùng được nên nói lời hối tiếc đáng lẽ phải để ở chỗ tối -> ① 뒀어야 했는데."
    },
    {
      id: 8,
      type: "Từ vựng an toàn thực phẩm (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "고기는 냉장고에서 천천히 ( ____ ) 세균 번식을 막을 수 있습니다.",
      options: [
        "해동해야",
        "소분해야",
        "개봉해야",
        "검수해야"
      ],
      correctIndex: 0,
      explanation: "Thịt cần rã đông (해동하다) từ từ trong tủ lạnh để ngăn vi khuẩn sinh sôi -> ① 해동해야."
    }
  ]
};
