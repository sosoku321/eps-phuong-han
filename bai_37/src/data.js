const LESSON_DATA = {
  meta: {
    lessonNumber: 37,
    titleKr: "기계 가공",
    titleVi: "Gia công máy móc",
    pdfPath: "./assets/pdf/Dap_an_Bai_37_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai37"
  },

  // TAB 1: LUYỆN NGHE VẬN HÀNH MÁY & GIA CÔNG (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Thao tác nguồn điện (Bật nguồn)",
      audio: "./assets/audio/q01.mp3",
      transcript: "전원을 켜다",
      translation: "bật nguồn điện",
      answer: "전원을 켜다",
      options: ["전원을 켜다", "전원을 끄다", "스위치를 올리다", "버튼을 누르다"],
      correctIndex: 0,
      explanation: "전원을 켜다 là bật nguồn điện, trái nghĩa với 전원을 끄다 (tắt nguồn)."
    },
    {
      id: 2,
      level: "Cấp 1 — Thao tác nguồn điện (Tắt nguồn)",
      audio: "./assets/audio/q02.mp3",
      transcript: "전원을 끄다",
      translation: "tắt nguồn điện",
      answer: "전원을 끄다",
      options: ["전원을 켜다", "전원을 끄다", "스위치를 내리다", "멈추다"],
      correctIndex: 1,
      explanation: "전원을 끄다 là tắt nguồn điện."
    },
    {
      id: 3,
      level: "Cấp 1 — Công tắc (Bật lên)",
      audio: "./assets/audio/q03.mp3",
      transcript: "스위치를 올리다",
      translation: "bật công tắc lên",
      answer: "스위치를 올리다",
      options: ["스위치를 내리다", "레버를 당기다", "스위치를 올리다", "핸들을 돌리다"],
      correctIndex: 2,
      explanation: "스위치를 올리다 là bật công tắc lên, trái nghĩa với 스위치를 내리다 (tắt công tắc xuống)."
    },
    {
      id: 4,
      level: "Cấp 1 — Công tắc (Tắt xuống)",
      audio: "./assets/audio/q04.mp3",
      transcript: "스위치를 내리다",
      translation: "tắt công tắc xuống",
      answer: "스위치를 내리다",
      options: ["스위치를 올리다", "레버를 밀다", "전원을 끄다", "스위치를 내리다"],
      correctIndex: 3,
      explanation: "스위치를 내리다 là tắt công tắc xuống."
    },
    {
      id: 5,
      level: "Cấp 2 — Cần gạt (Kéo)",
      audio: "./assets/audio/q05.mp3",
      transcript: "레버를 당기다",
      translation: "kéo cần gạt",
      answer: "레버를 당기다",
      options: ["레버를 당기다", "레버를 밀다", "버튼을 누르다", "핸들을 돌리다"],
      correctIndex: 0,
      explanation: "레버를 당기다 là kéo cần gạt, trái nghĩa với 레버를 밀다 (đẩy cần gạt)."
    },
    {
      id: 6,
      level: "Cấp 2 — Cần gạt (Đẩy)",
      audio: "./assets/audio/q06.mp3",
      transcript: "레버를 밀다",
      translation: "đẩy cần gạt",
      answer: "레버를 밀다",
      options: ["레버를 당기다", "레버를 밀다", "부품을 끼우다", "부품을 빼다"],
      correctIndex: 1,
      explanation: "레버를 밀다 là đẩy cần gạt."
    },
    {
      id: 7,
      level: "Cấp 2 — Linh kiện (Lắp vào)",
      audio: "./assets/audio/q07.mp3",
      transcript: "부품을 끼우다",
      translation: "lắp/gắn linh kiện vào",
      answer: "부품을 끼우다",
      options: ["부품을 빼다", "레버를 당기다", "부품을 끼우다", "점검하다"],
      correctIndex: 2,
      explanation: "부품을 끼우다 là lắp/gắn linh kiện vào, trái nghĩa với 부품을 빼다 (tháo/rút linh kiện ra)."
    },
    {
      id: 8,
      level: "Cấp 2 — Linh kiện (Tháo ra)",
      audio: "./assets/audio/q08.mp3",
      transcript: "부품을 빼다",
      translation: "tháo/rút linh kiện ra",
      answer: "부품을 빼다",
      options: ["부품을 끼우다", "부품을 장착하다", "멈추다", "부품을 빼다"],
      correctIndex: 3,
      explanation: "부품을 빼다 là tháo/rút linh kiện ra."
    },
    {
      id: 9,
      level: "Cấp 3 — Máy gia công (Máy phay)",
      audio: "./assets/audio/q09.mp3",
      transcript: "밀링 머신",
      translation: "máy phay",
      answer: "밀링 머신",
      options: ["밀링 머신", "선반 기계", "프레스 기계", "드릴링머신"],
      correctIndex: 0,
      explanation: "밀링 머신 là máy phay dùng để gia công chính xác chi tiết."
    },
    {
      id: 10,
      level: "Cấp 3 — Máy gia công (Máy tiện)",
      audio: "./assets/audio/q10.mp3",
      transcript: "선반 기계",
      translation: "máy tiện",
      answer: "선반 기계",
      options: ["밀링 머신", "선반 기계", "프레스 기계", "에어컴프레서"],
      correctIndex: 1,
      explanation: "선반 기계 là máy tiện dùng để mài/tiện phôi gia công (공작물을 갈다)."
    },
    {
      id: 11,
      level: "Cấp 3 — Máy gia công (Máy dập/ép)",
      audio: "./assets/audio/q11.mp3",
      transcript: "프레스 기계",
      translation: "máy dập/ép",
      answer: "프레스 기계",
      options: ["선반 기계", "드릴링머신", "프레스 기계", "전동커터기"],
      correctIndex: 2,
      explanation: "프레스 기계 là máy dập/ép dùng để uốn hoặc dập tấm thép."
    },
    {
      id: 12,
      level: "Cấp 3 — Máy gia công (Máy khoan)",
      audio: "./assets/audio/q12.mp3",
      transcript: "드릴링머신",
      translation: "máy khoan",
      answer: "드릴링머신",
      options: ["전동커터기", "에어컴프레서", "밀링 머신", "드릴링머신"],
      correctIndex: 3,
      explanation: "드릴링머신 là máy khoan dùng để khoan lỗ (구멍을 뚫다)."
    }
  ],

  // TAB 2: 60 THẺ TỪ VỰNG ĐƠN LẺ (1 thẻ = 1 từ, không phiên âm ngoặc vuông)
  vocab: [
    // Vận hành máy móc (27 thẻ — blue)
    { id: "v01", kr: "작동하다", vi: "vận hành", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "멈추다", vi: "dừng lại", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "전원을 켜다", vi: "bật nguồn", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "전원을 끄다", vi: "tắt nguồn", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "스위치를 올리다", vi: "bật công tắc", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "스위치를 내리다", vi: "tắt công tắc", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "레버를 당기다", vi: "kéo cần gạt", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "레버를 밀다", vi: "đẩy cần gạt", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "부품을 장착하다", vi: "lắp linh kiện (trang bị)", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "부품을 끼우다", vi: "lắp/gắn linh kiện vào", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "부품을 해체하다", vi: "tháo rời linh kiện", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "부품을 빼다", vi: "rút/tháo linh kiện ra", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "버튼을 누르다", vi: "bấm nút", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "핸들을 돌리다", vi: "xoay tay quay", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "좌", vi: "trái", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "우", vi: "phải", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "상", vi: "trên / lên", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "하", vi: "dưới / xuống", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "회전", vi: "quay, xoay tròn", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "밀리다", vi: "bị dồn / bị trễ", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "우선", vi: "trước hết, đầu tiên", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "이물질", vi: "dị vật", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "끼다", vi: "bị kẹt", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "제대로", vi: "đúng cách, cẩn thận", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "점검하다", vi: "kiểm tra", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "아무리", vi: "dù thế nào", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "환풍기", vi: "quạt thông gió", group: "Vận hành máy móc", color: "blue", audio: "./assets/audio/v27.mp3" },

    // Dụng cụ & Công dụng (21 thẻ — green)
    { id: "v28", kr: "밀링 머신", vi: "máy phay", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "선반 기계", vi: "máy tiện", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "프레스 기계", vi: "máy dập / ép", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "드릴링머신", vi: "máy khoan", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "전동커터기", vi: "máy cắt điện cầm tay", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "에어컴프레서", vi: "máy nén khí", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "공작물을 갈다", vi: "mài phôi gia công", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "도려내다", vi: "khoét, cắt khoét", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "철판을 구부리다", vi: "uốn tấm thép", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "철판을 찍어 내다", vi: "dập tấm thép", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "깎다", vi: "gọt, bào", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "압축하다", vi: "nén, ép", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "자르다", vi: "cắt", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "먼지를 떨다", vi: "thổi / phủi bụi", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "구멍을 내다", vi: "tạo lỗ", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "구멍을 뚫다", vi: "khoan lỗ", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "칩", vi: "mạt kim loại", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "도면", vi: "bản vẽ", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "정확하다", vi: "chính xác", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "양", vi: "số lượng", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "낫다", vi: "tốt hơn, khá hơn", group: "Dụng cụ & Công dụng", color: "green", audio: "./assets/audio/v48.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — orange)
    { id: "v49", kr: "수리하다", vi: "sửa chữa", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "설명서", vi: "sách hướng dẫn sử dụng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "전기 절단기", vi: "máy cắt điện", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "교체하다", vi: "thay thế", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "방심하다", vi: "lơ là, mất cảnh giác", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", kr: "다칠 뻔하다", vi: "suýt bị thương", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" },
    { id: "v55", kr: "가전제품", vi: "thiết bị điện gia dụng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v55.mp3" },
    { id: "v56", kr: "시장 점유율", vi: "thị phần", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v56.mp3" },
    { id: "v57", kr: "사물인터넷", vi: "Internet vạn vật (IoT)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v57.mp3" },
    { id: "v58", kr: "원격 제어", vi: "điều khiển từ xa", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v58.mp3" },
    { id: "v59", kr: "유통 기한", vi: "hạn sử dụng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v59.mp3" },
    { id: "v60", kr: "최신 기능", vi: "chức năng mới nhất", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v60.mp3" }
  ],

  // TAB 3: 15 THẺ PHẢN XẠ '-아도/어도' & '-자고 하다' (Mặt trước ẩn quy tắc ngữ pháp)
  grammar: [
    {
      id: "g01",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù bật nguồn thì máy vẫn không chạy. (켜다)",
      answer: "전원을 켜도 기계가 작동하지 않아요.",
      note: "켜다 → 켜도",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù bấm nút thì máy vẫn không hoạt động. (누르다)",
      answer: "버튼을 눌러도 작동하지 않아요.",
      note: "누르다 bất quy tắc 르 → 눌러도",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù tắt nguồn thì máy vẫn không dừng lại. (끄다)",
      answer: "전원을 꺼도 기계가 멈추지 않아요.",
      note: "끄다 lược ㅡ → 꺼도",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù bật công tắc lên thì vẫn không chạy. (올리다)",
      answer: "스위치를 올려도 작동이 안 돼요.",
      note: "올리다 → 올려도",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù mở cửa sổ thì mùi vẫn còn. (열다)",
      answer: "창문을 열어도 냄새가 나요.",
      note: "열다 → 열어도",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Sau khi tăng ca, dù ngủ nướng vẫn thấy mệt. (자다)",
      answer: "잔업 후에는 늦잠을 자도 피곤해요.",
      note: "자다 có nguyên âm ㅏ → 자도",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù có bận đến mấy cũng phải kiểm tra máy kỹ. (바쁘다)",
      answer: "아무리 바빠도 기계를 꼼꼼하게 점검해야 돼요.",
      note: "바쁘다 lược ㅡ → 바빠도",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "ado",
      branchLabel: "Nhượng bộ -아도/어도/해도",
      prompt: "Dù đọc sách hướng dẫn nhiều lần vẫn không hiểu. (읽다)",
      answer: "설명서를 여러 번 읽어도 이해하지 못했어요.",
      note: "읽다 → 읽어도",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Minmin Aung rủ tối nay cùng tan làm. (퇴근하다)",
      answer: "민민아웅 씨가 오늘 저녁에 같이 퇴근하자고 했어요.",
      note: "Thuật lại lời rủ rê → -자고 했어요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Phương rủ xong việc buổi sáng thì cùng đi ăn trưa. (먹다)",
      answer: "프엉 씨가 오전에 작업이 끝나면 같이 점심을 먹자고 했어요.",
      note: "Gắn trực tiếp -자고 했어요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Tổ trưởng bảo tuần sau cùng liên hoan. (회식을 하다)",
      answer: "반장님께서 다음 주에 회식을 하자고 하셨어요.",
      note: "Kính ngữ → -자고 하셨어요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Carlo rủ cùng kiểm tra máy trước khi làm. (점검하다)",
      answer: "칼로 씨가 작업 전에 기계를 점검하자고 했어요.",
      note: "Gắn trực tiếp -자고 했어요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Agung rủ cùng nghe buổi đào tạo an toàn. (듣다)",
      answer: "아궁 씨가 안전 교육을 같이 듣자고 했어요.",
      note: "Gắn trực tiếp -자고 했어요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Dara rủ dùng xong dụng cụ thì để về chỗ cũ. (두다)",
      answer: "다라 씨가 공구를 사용한 후에 제자리에 두자고 했어요.",
      note: "Gắn trực tiếp -자고 했어요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "jago",
      branchLabel: "Thuật lại lời rủ rê -자고 하다",
      prompt: "Yujin rủ dọn sạch mạt kim loại quanh máy. (정리하다)",
      answer: "유진 씨가 기계 주변에 있는 칩을 정리하자고 했어요.",
      note: "Gắn trực tiếp -자고 했어요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아도 / -어도 / -해도' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "잔업 후에는 늦잠을 ( ? ) 피곤해요.",
      hintVi: "자다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "자다 có nguyên âm ㅏ → 자도."
    },
    {
      id: 2,
      sentence: "전원 버튼을 ( ? ) 기계가 작동하지 않아요.",
      hintVi: "누르다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "누르다 bất quy tắc 르 → 눌러도."
    },
    {
      id: 3,
      sentence: "전원을 ( ? ) 기계가 멈추지 않아요.",
      hintVi: "끄다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "끄다 lược ㅡ → 꺼도."
    },
    {
      id: 4,
      sentence: "스위치를 ( ? ) 작동이 안 돼요.",
      hintVi: "올리다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "올리다 → 올려도."
    },
    {
      id: 5,
      sentence: "창문을 ( ? ) 냄새가 계속 나요.",
      hintVi: "열다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "열다 → 열어도."
    },
    {
      id: 6,
      sentence: "작업이 끝나면 ( ? ) 작업장 정리를 해야 해요.",
      hintVi: "피곤하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "피곤하다 → 피곤해도."
    },
    {
      id: 7,
      sentence: "비가 안 ( ? ) 덮개를 덮으세요.",
      hintVi: "오다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "오다 có nguyên âm ㅗ → 와도."
    },
    {
      id: 8,
      sentence: "설명서를 여러 번 ( ? ) 이해하지 못했어요.",
      hintVi: "읽다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "읽다 → 읽어도."
    },
    {
      id: 9,
      sentence: "아무리 ( ? ) 작업 전에 점검해야 돼요.",
      hintVi: "바쁘다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "바쁘다 lược ㅡ → 바빠도."
    },
    {
      id: 10,
      sentence: "늦은 밤이라서 계속 ( ? ) 받지 않아요.",
      hintVi: "전화하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "전화하다 → 전화해도."
    },
    {
      id: 11,
      sentence: "오랫동안 ( ? ) 냄새가 없어지지 않아요.",
      hintVi: "환기하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "환기하다 → 환기해도."
    },
    {
      id: 12,
      sentence: "조금 ( ? ) 계속 피곤해요.",
      hintVi: "쉬다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "쉬다 → 쉬어도."
    },
    {
      id: 13,
      sentence: "전원을 ( ? ) 기계가 작동되지 않아요.",
      hintVi: "켜다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "켜다 → 켜도."
    },
    {
      id: 14,
      sentence: "열심히 ( ? ) 시간이 모자라요.",
      hintVi: "일하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "일하다 → 일해도."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT + SVG minh họa)
  reading: [
    {
      id: 1,
      type: "Chọn cặp máy và công dụng đúng (Trang 84)",
      prompt: "다음 중 기계와 그 용도가 맞게 연결된 것을 고르십시오.",
      svgType: "machines_compare",
      passage: "",
      options: [
        "① 밀링 머신 - 철판을 구부려요.",
        "② 밀링 머신 - 공작물을 갈아요.",
        "③ 프레스 기계 - 철판을 구부려요.",
        "④ 프레스 기계 - 공작물을 갈아요."
      ],
      correctIndex: 2,
      explanation: "③ 프레스 기계 (máy dập/ép) dùng để uốn hoặc dập tấm thép (철판을 구부리다/찍어 내다). Còn mài phôi gia công (공작물을 갈다) là công dụng của 선반 기계 (máy tiện)."
    },
    {
      id: 2,
      type: "Lĩnh vực liên quan (Trang 84)",
      prompt: "다음 단어와 관계있는 것은 무엇입니까?",
      passage: "선반 기계",
      options: [
        "① 기계 가공",
        "② 상품 포장",
        "③ 제품 운반",
        "④ 자재 관리"
      ],
      correctIndex: 0,
      explanation: "① 기계 가공 (gia công máy móc) — 선반 기계 (máy tiện) là thiết bị dùng trong gia công máy móc."
    },
    {
      id: 3,
      type: "Chọn câu đúng ngữ pháp (Trang 84)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 전원을 끄도 멈추지 않아요.",
        "② 비가 안 와도 덮개를 덮으세요.",
        "③ 창문을 열도 냄새가 계속 나요.",
        "④ 스위치를 올리도 작동이 안 돼요."
      ],
      correctIndex: 1,
      explanation: "② đúng — 오다 + -아도 → 와도. Các câu sai: ① 끄도 → 꺼도; ③ 열도 → 열어도; ④ 올리도 → 올려도."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 84)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      svgType: "lathe_height",
      passage: "선반 기계의 높이가 좀 낮아요. 그래서 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 돌려 높이를 맞췄어요.",
      options: [
        "① 핸들",
        "② 커터",
        "③ 스위치",
        "④ 환풍기"
      ],
      correctIndex: 0,
      explanation: "① 핸들 (tay quay) — xoay tay quay (핸들을 돌리다) để điều chỉnh độ cao máy."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 84)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국의 가전제품은 최신 기능과 세련된 디자인으로 세계인들의 사랑을 받고 있습니다. 텔레비전, 냉장고, 세탁기, 에어컨 등과 같은 다양한 가전제품이 전 세계 가전제품 시장을 휩쓸고 있습니다. 2023년 미국 가전제품 시장에서 한국 상품의 시장 점유율이 40%를 차지할 정도로 인기가 많습니다.",
      options: [
        "① 한국의 가전제품은 세계 여러 나라에서 인기가 있습니다.",
        "② 한국의 기업은 아직 미국 시장으로는 진출하지 않았습니다.",
        "③ 한국의 가전제품은 디자인보다는 기능에 집중하고 있습니다.",
        "④ 한국의 기업들은 소형 가전제품 개발에 중점을 두고 있습니다."
      ],
      correctIndex: 0,
      explanation: "① đúng — đoạn văn nêu rõ thiết bị điện gia dụng Hàn Quốc được người dân thế giới yêu thích và chiếm tới 40% thị phần tại thị trường Mỹ năm 2023.",
      translation: "Thiết bị điện gia dụng của Hàn Quốc đang nhận được sự yêu thích từ người dân trên thế giới nhờ chức năng mới nhất và thiết kế tinh tế. Nhiều loại thiết bị gia dụng như tivi, tủ lạnh, máy giặt, máy điều hòa... đang càn quét thị trường gia dụng toàn cầu. Sản phẩm Hàn Quốc được ưa chuộng đến mức thị phần tại thị trường gia dụng Mỹ năm 2023 chiếm tới 40%.",
      vocab: [
        { kr: "가전제품", vi: "thiết bị điện gia dụng" },
        { kr: "최신 기능", vi: "chức năng mới nhất" },
        { kr: "세련되다", vi: "tinh tế, sang trọng" },
        { kr: "디자인", vi: "thiết kế" },
        { kr: "세계인", vi: "người dân thế giới" },
        { kr: "휩쓸다", vi: "càn quét, thống lĩnh" },
        { kr: "시장 점유율", vi: "thị phần" },
        { kr: "차지하다", vi: "chiếm (tỷ lệ/vị trí)" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Ngữ pháp -아도/어도)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 버튼을 눌러도 작동하지 않아요.",
        "② 버튼을 누르도 작동하지 않아요.",
        "③ 스위치를 올리도 작동이 안 돼요.",
        "④ 창문을 열도 냄새가 나요."
      ],
      correctIndex: 0,
      explanation: "① đúng — 누르다 (bất quy tắc 르) + -어도 → 눌러도. Sai: ② 누르도 → 눌러도; ③ 올리도 → 올려도; ④ 열도 → 열어도."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ngữ pháp -자고 하다)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "반장님이 오후에 철판에 구멍을 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 하셨어요.",
      options: [
        "① 뚫자고",
        "② 뚫는다고",
        "③ 뚫어도",
        "④ 뚫고"
      ],
      correctIndex: 0,
      explanation: "① 뚫자고 — thuật lại lời rủ rê/đề nghị cùng làm (-자고 하다)."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 37)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "기계에 ( &nbsp;&nbsp;&nbsp;&nbsp; )이/가 끼어서 작동이 잘 안 됩니다.",
      options: [
        "① 이물질",
        "② 설명서",
        "③ 도면",
        "④ 회전"
      ],
      correctIndex: 0,
      explanation: "① 이물질 (dị vật) — dị vật bị kẹt trong máy nên máy không chạy tốt."
    }
  ]
};
