const LESSON_DATA = {
  meta: {
    lessonNumber: 49,
    titleKr: "광물 자원 개발 생산",
    titleVi: "Khai thác & Sản xuất tài nguyên khoáng sản",
    pdfPath: "./assets/pdf/Dap_an_Bai_49_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai49"
  },

  // TAB 1: LUYỆN NGHE HẦM LÒ & KHAI THÁC KHOÁNG SẢN (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Khu vực hầm lò",
      audio: "./assets/audio/q01.mp3",
      transcript: "갱구",
      translation: "cửa hầm",
      answer: "갱구",
      options: ["갱구", "갱도", "막장", "선탄장"],
      correctIndex: 0,
      explanation: "갱구 là cửa hầm (lối ra vào đường hầm), khác với 갱도 (đường hầm)."
    },
    {
      id: 2,
      level: "Cấp 1 — Khu vực hầm lò",
      audio: "./assets/audio/q02.mp3",
      transcript: "막장",
      translation: "gương lò",
      answer: "막장",
      options: ["갱구", "막장", "선탄장", "티플링실"],
      correctIndex: 1,
      explanation: "막장 (채광장) là gương lò / khu vực khai thác sâu nhất trong hầm."
    },
    {
      id: 3,
      level: "Cấp 1 — Phân loại hầm",
      audio: "./assets/audio/q03.mp3",
      transcript: "수갱",
      translation: "hầm / giếng đứng",
      answer: "수갱",
      options: ["사갱", "수평갱", "수갱", "갱구"],
      correctIndex: 2,
      explanation: "수갱 là hầm / giếng đứng trong mỏ."
    },
    {
      id: 4,
      level: "Cấp 1 — Phân loại hầm",
      audio: "./assets/audio/q04.mp3",
      transcript: "사갱",
      translation: "hầm nghiêng",
      answer: "사갱",
      options: ["수갱", "수평갱", "갱도", "사갱"],
      correctIndex: 3,
      explanation: "사갱 là hầm nghiêng dẫn xuống các tầng khai thác."
    },
    {
      id: 5,
      level: "Cấp 2 — Phân loại hầm",
      audio: "./assets/audio/q05.mp3",
      transcript: "수평갱",
      translation: "hầm ngang",
      answer: "수평갱",
      options: ["수평갱", "수갱", "사갱", "막장"],
      correctIndex: 0,
      explanation: "수평갱 là đường hầm nằm ngang trong lòng đất."
    },
    {
      id: 6,
      level: "Cấp 2 — Phương tiện trong mỏ",
      audio: "./assets/audio/q06.mp3",
      transcript: "권양기",
      translation: "tời nâng / hạ",
      answer: "권양기",
      options: ["인차", "권양기", "광차", "컨베이어"],
      correctIndex: 1,
      explanation: "권양기 là tời nâng / hạ dùng để di chuyển trong giếng đứng (수갱)."
    },
    {
      id: 7,
      level: "Cấp 2 — Phương tiện trong mỏ",
      audio: "./assets/audio/q07.mp3",
      transcript: "인차",
      translation: "xe chở công nhân trong hầm",
      answer: "인차",
      options: ["광차", "권양기", "인차", "스크레이퍼"],
      correctIndex: 2,
      explanation: "인차 là xe chở công nhân đi vào hầm làm việc."
    },
    {
      id: 8,
      level: "Cấp 2 — Phương tiện trong mỏ",
      audio: "./assets/audio/q08.mp3",
      transcript: "광차",
      translation: "xe goòng chở quặng",
      answer: "광차",
      options: ["인차", "권양기", "착암기", "광차"],
      correctIndex: 3,
      explanation: "광차 là xe goòng dùng để chở quặng, than đá."
    },
    {
      id: 9,
      level: "Cấp 3 — Khu vực xử lý quặng",
      audio: "./assets/audio/q09.mp3",
      transcript: "선탄장",
      translation: "xưởng tuyển rửa than",
      answer: "선탄장",
      options: ["선탄장", "티플링실", "막장", "갱구"],
      correctIndex: 0,
      explanation: "선탄장 là xưởng tuyển rửa than (đập nhỏ, lọc tạp chất, rửa than)."
    },
    {
      id: 10,
      level: "Cấp 3 — Khu vực xử lý quặng",
      audio: "./assets/audio/q10.mp3",
      transcript: "티플링실",
      translation: "buồng đổ / lật quặng",
      answer: "티플링실",
      options: ["선탄장", "티플링실", "막장", "갱도"],
      correctIndex: 1,
      explanation: "티플링실 là buồng đổ / lật quặng trong hầm mỏ."
    },
    {
      id: 11,
      level: "Cấp 3 — Thiết bị khai thác",
      audio: "./assets/audio/q11.mp3",
      transcript: "착암기",
      translation: "máy khoan đá",
      answer: "착암기",
      options: ["함마", "컨베이어", "착암기", "스크레이퍼"],
      correctIndex: 2,
      explanation: "착암기 là máy khoan đá dùng để khoan lỗ vào vách đá trước khi đặt thuốc nổ."
    },
    {
      id: 12,
      level: "Cấp 3 — Thiết bị khai thác",
      audio: "./assets/audio/q12.mp3",
      transcript: "스크레이퍼",
      translation: "gầu cạo / xúc quặng",
      answer: "스크레이퍼",
      options: ["착암기", "컨베이어", "함마", "스크레이퍼"],
      correctIndex: 3,
      explanation: "스크레이퍼 là gầu cạo / xúc quặng."
    }
  ],

  // TAB 2: 47 THẺ TỪ VỰNG ĐƠN LẺ (1 thẻ = 1 từ; tuyệt đối không phiên âm)
  vocab: [
    // Công trình hầm lò (17 thẻ - Xanh dương)
    { id: "v01", kr: "막장", vi: "gương lò", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "채광장", vi: "nơi khai thác", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "광부", vi: "thợ mỏ", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "갱도", vi: "đường hầm", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "갱구", vi: "cửa hầm", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "선탄장", vi: "xưởng tuyển rửa than", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "수갱", vi: "hầm / giếng đứng", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "사갱", vi: "hầm nghiêng", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "수평갱", vi: "hầm ngang", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "권양기", vi: "tời nâng / hạ", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "인차", vi: "xe chở công nhân trong hầm", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "광차", vi: "xe goòng chở quặng", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "티플링실", vi: "buồng đổ / lật quặng", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "일손", vi: "nhân công, tay làm", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "탄광", vi: "mỏ than", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "석탄", vi: "than đá", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "석회석", vi: "đá vôi", group: "Công trình hầm lò", color: "blue", audio: "./assets/audio/v17.mp3" },

    // Khai thác & Vận chuyển quặng (18 thẻ - Xanh lá)
    { id: "v18", kr: "바위에 구멍을 뚫다", vi: "khoan lỗ vào đá", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "폭약을 설치하다", vi: "đặt thuốc nổ", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "발파하다", vi: "nổ mìn phá đá", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "폭파하다", vi: "nổ mìn phá đá", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "버력을 골라내다", vi: "nhặt bỏ đá thải", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "지주를 세우다", vi: "dựng cột chống lò", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "레일을 깔다", vi: "lắp đặt đường ray", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "석탄을 부수다", vi: "đập vỡ than đá", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "석탄을 깨다", vi: "đập vỡ than đá", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "석탄을 퍼 올리다", vi: "xúc / múc than lên", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "착암기", vi: "máy khoan đá", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "함마", vi: "búa tạ", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "해머", vi: "búa tạ", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "컨베이어", vi: "băng tải", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "스크레이퍼", vi: "gầu cạo", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "덩어리", vi: "cục, khối", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "채탄", vi: "khai thác than", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "간격", vi: "khoảng cách", group: "Khai thác & Vận chuyển quặng", color: "green", audio: "./assets/audio/v35.mp3" },

    // Đấu nối điện & EPS bổ sung (12 thẻ - Vàng cam)
    { id: "v36", kr: "전선", vi: "dây điện", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "안전장갑", vi: "găng tay bảo hộ", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "롱노즈 플라이어", vi: "kìm mũi nhọn", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "전원", vi: "nguồn điện", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "감전 사고", vi: "tai nạn điện giật", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "피복을 벗기다", vi: "tuốt vỏ cách điện", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "구리선", vi: "dây đồng", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "트위스트 방식", vi: "kiểu xoắn (nối dây)", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "촘촘하게", vi: "sát nhau, khít nhau", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "전선 접속", vi: "đấu nối dây điện", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "전선 절단", vi: "cắt dây điện", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "불순물", vi: "tạp chất", group: "Đấu nối điện & EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-던' & '-느라고' (15 thẻ — mặt trước ẩn quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Cái kìm lúc nãy ở trên bàn làm việc không thấy nữa. (있다)",
      answer: "작업대 위에 있던 플라이어가 안 보여요.",
      note: "있다 + -던 -> 있던",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Máy mới hoạt động tốt hơn cái trước đây từng dùng. (쓰다)",
      answer: "새 기계는 전에 쓰던 것보다 작동이 잘 돼요.",
      note: "쓰다 + -던 -> 쓰던",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Giám đốc gọi nên tôi dừng việc đang làm rồi đi đến văn phòng. (하다)",
      answer: "사장님이 부르셔서 하던 일을 멈추고 사무실로 갔어요.",
      note: "하다 + -던 -> 하던",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Người lúc nãy đang chất than lên xe goòng ở gương lò là tổ trưởng. (싣다)",
      answer: "막장에서 광차에 석탄을 싣던 분이 반장님이에요.",
      note: "싣다 + -던 -> 싣던",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Kia là mỏ than mà tôi từng làm việc. (일하다)",
      answer: "저기가 제가 일하던 탄광이에요.",
      note: "일하다 + -던 -> 일하던",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Quạt điện lúc trước để ở phòng nghỉ mang đi đâu rồi? (있다)",
      answer: "휴게실에 있던 선풍기는 어디로 가져갔어요?",
      note: "있다 + -던 -> 있던",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Máy tính này là cái trước đây anh Agung từng dùng. (사용하다)",
      answer: "이 컴퓨터는 아궁 씨가 사용하던 거예요.",
      note: "사용하다 + -던 -> 사용하던",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "deon",
      branchLabel: "-던 (Hồi tưởng / đang dở)",
      prompt: "Người lúc nãy đang đi tời nâng xuống là tổ trưởng. (내려가다)",
      answer: "권양기를 타고 내려가던 사람이 반장님이에요.",
      note: "내려가다 + -던 -> 내려가던",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Vì mải dọn xưởng nên tôi tan làm hơi muộn. (정리하다)",
      answer: "작업장을 정리하느라고 조금 늦게 퇴근했어요.",
      note: "Lý do tiêu cực -> -느라고",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Sáng nay mải sửa thiết bị nên tôi không làm được việc khác. (고치다)",
      answer: "오전에는 장비를 고치느라고 다른 일을 못 했어요.",
      note: "Lý do tiêu cực -> -느라고",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Chị Aziza chắc đang bận nhổ cỏ ngoài ruộng. (뽑다)",
      answer: "아지자 씨는 밭에서 잡초를 뽑느라고 바쁜 것 같아요.",
      note: "Lý do tiêu cực -> -느라고",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Hôm qua mải giúp chị Phương nên tôi tan làm muộn. (도와주다)",
      answer: "어제는 프엉 씨를 도와주느라고 늦게 퇴근했어요.",
      note: "Lý do tiêu cực -> -느라고",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Mải đập tảng than lớn nên không nghe thấy anh Wangmin gọi. (깨다)",
      answer: "큰 석탄을 깨느라고 왕민 씨가 부르는 걸 못 들었어요.",
      note: "Lý do tiêu cực -> -느라고",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Sáng nay mải học an toàn nên tôi không làm việc được. (받다)",
      answer: "오전에는 안전 교육을 받느라고 일을 못 했어요.",
      note: "Lý do tiêu cực -> -느라고",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "neurago",
      branchLabel: "-느라고 (Mải làm... nên bị...)",
      prompt: "Anh Wangmin chắc đang bận lắp đặt đường ray. (깔다)",
      answer: "왕민 씨는 지금 레일을 까느라고 바쁜 것 같아요.",
      note: "깔다 lược ㄹ -> 까느라고",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-느라고' vs '-는 덕분에' vs '-던' (14 câu)
  particles: [
    {
      id: 1,
      sentence: "작업장을 정리하( ? ) 조금 늦게 퇴근했어요.",
      hintVi: "정리하다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-느라고",
      explanation: "Kết quả tiêu cực (tan làm muộn) -> -느라고."
    },
    {
      id: 2,
      sentence: "작업대 위에 있( ? ) 플라이어가 안 보여요.",
      hintVi: "있다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-던",
      explanation: "Hồi tưởng vật từng ở trên bàn -> -던."
    },
    {
      id: 3,
      sentence: "한국어를 잘하( ? ) 한국 생활이 편해요.",
      hintVi: "잘하다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-는 덕분에",
      explanation: "Kết quả tích cực (sống thoải mái) -> -는 덕분에."
    },
    {
      id: 4,
      sentence: "오전에는 안전 교육을 받( ? ) 일을 못 했어요.",
      hintVi: "받다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-느라고",
      explanation: "Kết quả tiêu cực (không làm việc được) -> -느라고."
    },
    {
      id: 5,
      sentence: "새 기계는 전에 쓰( ? ) 것보다 작동이 잘 돼요.",
      hintVi: "쓰다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-던",
      explanation: "Hồi tưởng cái máy từng dùng trước đây -> -던."
    },
    {
      id: 6,
      sentence: "왕민 씨는 레일을 까( ? ) 바쁜 것 같아요.",
      hintVi: "깔다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-느라고",
      explanation: "깔다 lược ㄹ -> 까느라고 (bận lắp đường ray)."
    },
    {
      id: 7,
      sentence: "반장님이 잘 가르쳐 주시( ? ) 빨리 배웠어요.",
      hintVi: "가르쳐 주시다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-는 덕분에",
      explanation: "Kết quả tích cực (học nhanh) -> -는 덕분에."
    },
    {
      id: 8,
      sentence: "사장님이 부르셔서 하( ? ) 일을 멈추고 갔어요.",
      hintVi: "하다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-던",
      explanation: "Việc đang làm dở thì dừng lại -> -던."
    },
    {
      id: 9,
      sentence: "큰 석탄을 깨( ? ) 부르는 소리를 못 들었어요.",
      hintVi: "깨다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-느라고",
      explanation: "Kết quả tiêu cực (không nghe thấy) -> -느라고."
    },
    {
      id: 10,
      sentence: "저기가 제가 일하( ? ) 탄광이에요.",
      hintVi: "일하다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-던",
      explanation: "Hồi tưởng mỏ than từng làm -> -던."
    },
    {
      id: 11,
      sentence: "최신 장비를 사용하( ? ) 속도가 빨라졌어요.",
      hintVi: "사용하다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-는 덕분에",
      explanation: "Kết quả tích cực (tốc độ nhanh lên) -> -는 덕분에."
    },
    {
      id: 12,
      sentence: "지주를 다시 설치하( ? ) 점심을 못 드셨대요.",
      hintVi: "설치하다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-느라고",
      explanation: "Kết quả tiêu cực (không ăn trưa được) -> -느라고."
    },
    {
      id: 13,
      sentence: "휴게실에 있( ? ) 선풍기는 어디로 갔어요?",
      hintVi: "있다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-던",
      explanation: "Hồi tưởng vật lúc trước ở phòng nghỉ -> -던."
    },
    {
      id: 14,
      sentence: "매일 열심히 연습하시( ? ) 합격할 수 있을 거예요.",
      hintVi: "연습하시다",
      options: ["-느라고", "-는 덕분에", "-던"],
      answer: "-는 덕분에",
      explanation: "Kết quả tích cực (có thể thi đậu) -> -는 덕분에."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Nhận diện hình ảnh thiết bị (Trang 204)",
      prompt: "다음 그림을 보고 맞는 단어를 고르십시오.",
      svgType: "scraper",
      passage: "",
      options: [
        "함마",
        "스트리퍼",
        "스크레이퍼",
        "자"
      ],
      correctIndex: 2,
      explanation: "Hình minh họa là gầu cạo / xúc quặng -> ③ 스크레이퍼. (함마: búa tạ, 스트리퍼: kìm tuốt dây, 자: thước kẻ)."
    },
    {
      id: 2,
      type: "Nhận diện máy khoan đá (Trang 204)",
      prompt: "다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "chagamgi",
      passage: "",
      options: [
        "착암기 - 바위를 뚫어요.",
        "착암기 - 광석을 운반해요.",
        "컨베이어 - 바위를 뚫어요.",
        "컨베이어 - 광석을 운반해요."
      ],
      correctIndex: 0,
      explanation: "Hình minh họa là máy khoan đá (착암기), dùng để khoan lỗ vào đá (바위를 뚫어요) -> ①."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 204)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "발파 작업 후에는 먼저 석탄으로 사용할 수 없는 ( ____ )을/를 골라내야 합니다.",
      options: [
        "버력",
        "폭약",
        "전선",
        "레일"
      ],
      correctIndex: 0,
      explanation: "Sau khi nổ mìn (발파 작업), trước hết phải nhặt bỏ đá thải/tạp chất không dùng làm than được -> ① 버력. (폭약: thuốc nổ, 전선: dây điện, 레일: đường ray)."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 204)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "컨베이어에 퍼 올릴 수 없을 정도로 큰 석탄은 함마를 이용해서 ( ____ ) 됩니다.",
      options: [
        "붙이면",
        "부수면",
        "고르면",
        "박으면"
      ],
      correctIndex: 1,
      explanation: "Tảng than lớn không xúc lên băng tải được thì dùng búa tạ để đập vỡ -> ② 부수면 (부수다 = đập vỡ)."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Nguyên văn trang 204)",
      prompt: "다음 글은 무엇에 대한 설명입니까?",
      passage: "롱노즈 플라이어를 사용하여 피복을 벗겨낸 두 개의 구리선을 트위스트 방식으로 묶습니다. 두 구리선은 간격이 생기지 않도록 촘촘하게 묶어야 하고, 다 묶은 뒤에 구리선의 끝부분은 롱노즈 플라이어를 사용하여 깔끔하게 고정시켜야 합니다.",
      vocab: [
        { kr: "롱노즈 플라이어", vi: "kìm mũi nhọn" },
        { kr: "피복을 벗기다", vi: "tuốt vỏ cách điện" },
        { kr: "구리선", vi: "dây đồng" },
        { kr: "트위스트 방식", vi: "kiểu xoắn" },
        { kr: "간격", vi: "khoảng cách, khe hở" },
        { kr: "촘촘하게", vi: "sát nhau, khít nhau" },
        { kr: "고정시키다", vi: "cố định lại" },
        { kr: "전선 접속", vi: "đấu nối dây điện" }
      ],
      translation: "Dùng kìm mũi nhọn để buộc xoắn (kiểu twist) hai sợi dây đồng đã tuốt bỏ vỏ cách điện lại với nhau. Hai sợi dây đồng phải được buộc thật sát khít để không tạo ra khe hở, và sau khi buộc xong thì dùng kìm mũi nhọn cố định phần đầu dây đồng lại cho gọn gàng.",
      options: [
        "전선 접속 방법",
        "전선 절단 방법",
        "전선 교체 방법",
        "전선 운반 방법"
      ],
      correctIndex: 0,
      explanation: "Đoạn văn hướng dẫn cách buộc nối 2 lõi dây đồng bằng kìm mũi nhọn -> ① 전선 접속 방법 (cách đấu nối dây điện)."
    },
    {
      id: 6,
      type: "Ngữ pháp -던 & -느라고 (Mở rộng)",
      prompt: "다음 중 문법적으로 올바른 문장을 고르십시오.",
      passage: "",
      options: [
        "왕민 씨는 레일을 까느라고 바빠요.",
        "왕민 씨는 레일을 깔느라고 바빠요.",
        "작업대 위에 있은 플라이어가 안 보여요.",
        "큰 석탄을 깨는 덕분에 소리를 못 들었어요."
      ],
      correctIndex: 0,
      explanation: "깔다 gặp -느라고 phải lược ㄹ thành 까느라고 -> ① đúng. Câu ③ phải dùng 있던, câu ④ kết quả tiêu cực phải dùng 깨느라고."
    },
    {
      id: 7,
      type: "Ngữ pháp -던 (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "사장님이 부르셔서 ( ____ ) 일을 멈추고 사무실로 갔어요.",
      options: [
        "하던",
        "하느라고",
        "하는 덕분에",
        "할 텐데"
      ],
      correctIndex: 0,
      explanation: "Việc đang làm dở thì dừng lại để vào văn phòng -> ① 하던."
    },
    {
      id: 8,
      type: "Từ vựng công trình hầm lò (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "수갱을 이동할 때 타는 기구는 ( ____ )입니다.",
      options: [
        "권양기",
        "광차",
        "선탄장",
        "갱구"
      ],
      correctIndex: 0,
      explanation: "Thiết bị dùng để di chuyển trong giếng đứng (수갱) là tời nâng / hạ -> ① 권양기."
    }
  ]
};
