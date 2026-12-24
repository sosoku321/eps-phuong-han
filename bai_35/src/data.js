const LESSON_DATA = {
  meta: {
    lessonNumber: 35,
    titleKr: "작업장 관리",
    titleVi: "Quản lý nơi làm việc",
    pdfPath: "./assets/pdf/Dap_an_Bai_35_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai35"
  },

  // TAB 1: LUYỆN NGHE VỆ SINH XƯỞNG & QUẢN LÝ KHO (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Tình trạng xưởng (Bẩn)",
      audio: "./assets/audio/q01.mp3",
      transcript: "더럽다",
      translation: "bẩn",
      answer: "더럽다",
      options: ["더럽다", "깨끗하다", "엉망이다", "쾌적하다"],
      correctIndex: 0,
      explanation: "더럽다 là bẩn, trái nghĩa với 깨끗하다 (sạch sẽ)."
    },
    {
      id: 2,
      level: "Cấp 1 — Tình trạng xưởng (Sạch sẽ)",
      audio: "./assets/audio/q02.mp3",
      transcript: "깨끗하다",
      translation: "sạch sẽ",
      answer: "깨끗하다",
      options: ["더럽다", "깨끗하다", "엉망이다", "오염되다"],
      correctIndex: 1,
      explanation: "깨끗하다 là sạch sẽ."
    },
    {
      id: 3,
      level: "Cấp 1 — Tình trạng xưởng (Bừa bộn)",
      audio: "./assets/audio/q03.mp3",
      transcript: "엉망이다",
      translation: "bừa bộn, lộn xộn",
      answer: "엉망이다",
      options: ["쾌적하다", "깨끗하다", "엉망이다", "정리하다"],
      correctIndex: 2,
      explanation: "엉망이다 là bừa bộn, lộn xộn; trái nghĩa với 쾌적하다 (thoáng mát, dễ chịu)."
    },
    {
      id: 4,
      level: "Cấp 1 — Tình trạng xưởng (Thoáng mát)",
      audio: "./assets/audio/q04.mp3",
      transcript: "쾌적하다",
      translation: "thoáng mát, dễ chịu",
      answer: "쾌적하다",
      options: ["엉망이다", "냄새가 심하다", "소음이 심하다", "쾌적하다"],
      correctIndex: 3,
      explanation: "쾌적하다 là thoáng mát, dễ chịu."
    },
    {
      id: 5,
      level: "Cấp 2 — Hành động dọn dẹp (Quét)",
      audio: "./assets/audio/q05.mp3",
      transcript: "쓸다",
      translation: "quét (bằng chổi)",
      answer: "쓸다",
      options: ["쓸다", "닦다", "버리다", "치우다"],
      correctIndex: 0,
      explanation: "쓸다 là quét (bằng chổi 빗자루), khác với 닦다 (lau bằng giẻ 걸레)."
    },
    {
      id: 6,
      level: "Cấp 2 — Hành động dọn dẹp (Lau)",
      audio: "./assets/audio/q06.mp3",
      transcript: "닦다",
      translation: "lau, chùi (bằng giẻ)",
      answer: "닦다",
      options: ["쓸다", "닦다", "열다", "덮다"],
      correctIndex: 1,
      explanation: "닦다 là lau, chùi (bằng giẻ lau)."
    },
    {
      id: 7,
      level: "Cấp 2 — Hành động dọn dẹp (Sắp xếp)",
      audio: "./assets/audio/q07.mp3",
      transcript: "정리하다",
      translation: "sắp xếp, thu dọn gọn gàng",
      answer: "정리하다",
      options: ["치우다", "버리다", "정리하다", "분류하다"],
      correctIndex: 2,
      explanation: "정리하다 là sắp xếp, thu dọn gọn gàng."
    },
    {
      id: 8,
      level: "Cấp 2 — Hành động dọn dẹp (Cất dọn)",
      audio: "./assets/audio/q08.mp3",
      transcript: "치우다",
      translation: "dọn dẹp, cất dọn đi",
      answer: "치우다",
      options: ["정리하다", "두다", "옮기다", "치우다"],
      correctIndex: 3,
      explanation: "치우다 là dọn dẹp, cất dọn đồ đạc đi chỗ khác."
    },
    {
      id: 9,
      level: "Cấp 3 — Kho vật tư (Kho mát)",
      audio: "./assets/audio/q09.mp3",
      transcript: "냉장 창고",
      translation: "kho mát / kho lạnh",
      answer: "냉장 창고",
      options: ["냉장 창고", "냉동 창고", "물류 창고", "컨테이너"],
      correctIndex: 0,
      explanation: "냉장 창고 là kho mát / kho lạnh bảo quản thực phẩm."
    },
    {
      id: 10,
      level: "Cấp 3 — Kho vật tư (Kho đông lạnh)",
      audio: "./assets/audio/q10.mp3",
      transcript: "냉동 창고",
      translation: "kho đông lạnh",
      answer: "냉동 창고",
      options: ["냉장 창고", "냉동 창고", "물류 창고", "창고"],
      correctIndex: 1,
      explanation: "냉동 창고 là kho đông lạnh (nhiệt độ âm sâu như -30℃)."
    },
    {
      id: 11,
      level: "Cấp 3 — Quản lý kho (Kiểm kê)",
      audio: "./assets/audio/q11.mp3",
      transcript: "재고를 파악하다",
      translation: "kiểm kê hàng tồn kho",
      answer: "재고를 파악하다",
      options: ["온도를 유지하다", "덮개를 덮다", "재고를 파악하다", "점검하다"],
      correctIndex: 2,
      explanation: "재고를 파악하다 là kiểm kê số lượng hàng tồn kho."
    },
    {
      id: 12,
      level: "Cấp 3 — Quản lý kho (Duy trì nhiệt độ)",
      audio: "./assets/audio/q12.mp3",
      transcript: "온도를 유지하다",
      translation: "duy trì nhiệt độ",
      answer: "온도를 유지하다",
      options: ["재고를 파악하다", "보관하다", "환기하다", "온도를 유지하다"],
      correctIndex: 3,
      explanation: "온도를 유지하다 là duy trì nhiệt độ ổn định."
    }
  ],

  // TAB 2: 49 THẺ TỪ VỰNG ĐƠN LẺ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
  vocab: [
    // Môi trường làm việc (17 thẻ - blue)
    { id: "v01", kr: "더럽다", vi: "bẩn", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "엉망이다", vi: "bừa bộn, lộn xộn", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "깨끗하다", vi: "sạch sẽ", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "쾌적하다", vi: "thoáng mát, dễ chịu", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "냄새가 심하다", vi: "mùi hôi nặng / nồng nặc", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "소음이 심하다", vi: "tiếng ồn lớn", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "정리하다", vi: "sắp xếp, thu dọn gọn gàng", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "치우다", vi: "dọn dẹp, cất dọn đi", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "쓸다", vi: "quét (bằng chổi)", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "닦다", vi: "lau, chùi (bằng giẻ)", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "환기하다", vi: "thông gió", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "버리다", vi: "vứt bỏ", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "작업장", vi: "nơi làm việc", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "작업대", vi: "bàn làm việc", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "열다", vi: "mở", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "먼저", vi: "trước tiên", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "도구", vi: "dụng cụ", group: "Môi trường làm việc", color: "blue", audio: "./assets/audio/v17.mp3" },

    // Quản lý kho vật tư (20 thẻ - green)
    { id: "v18", kr: "창고", vi: "nhà kho", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "물류 창고", vi: "kho logistics / kho hàng hóa", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "냉장 창고", vi: "kho mát / kho lạnh", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "냉동 창고", vi: "kho đông lạnh", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "컨테이너", vi: "công-te-nơ", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "창고 관리", vi: "quản lý kho", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "자재", vi: "vật tư, nguyên vật liệu", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "관리하다", vi: "quản lý", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "재고를 파악하다", vi: "kiểm kê hàng tồn kho", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "보관하다", vi: "bảo quản", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "저장하다", vi: "lưu trữ", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "온도를 유지하다", vi: "duy trì nhiệt độ", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "덮개를 덮다", vi: "phủ tấm bạt / nắp che", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "중요하다", vi: "quan trọng", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "두다", vi: "đặt, để", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "담당자", vi: "người phụ trách", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "옮기다", vi: "di chuyển, dời đi", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "특히", vi: "đặc biệt", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "적정 온도", vi: "nhiệt độ thích hợp", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "곧", vi: "sắp, ngay", group: "Quản lý kho vật tư", color: "green", audio: "./assets/audio/v37.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v38", kr: "걸레", vi: "giẻ lau", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "빗자루", vi: "chổi quét", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "쓰레받기", vi: "đồ hót rác", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "환풍기", vi: "quạt thông gió", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "오염되다", vi: "bị ô nhiễm", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "점검하다", vi: "kiểm tra, bảo dưỡng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "산업 구조", vi: "cơ cấu ngành công nghiệp", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "제조업", vi: "ngành chế tạo / sản xuất", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "서비스업", vi: "ngành dịch vụ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "경쟁력", vi: "năng lực cạnh tranh", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "조선", vi: "đóng tàu", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "분류하다", vi: "phân loại", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㅂ시다' & '-(으)ㄹ' (15 thẻ)
  // Mặt trước tuyệt đối không ghi chú thích quy tắc ngữ pháp
  grammar: [
    { id: "g01", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Khi làm xong thì hãy cùng sắp xếp gọn gàng nơi làm việc nhé. (정리하다)", answer: "작업이 끝나면 작업장을 정리합시다.", note: "정리하다 không 받침 → + ㅂ시다", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Khi làm việc nhất định hãy cùng mặc đồ bảo hộ nhé. (입다)", answer: "작업할 때는 반드시 작업복을 입읍시다.", note: "입다 có 받침 ㅂ → + 읍시다", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Cuối tuần mọi người cùng làm món ăn quê hương ăn nhé. (먹다)", answer: "주말에 다 같이 고향 음식을 만들어 먹읍시다.", note: "먹다 có 받침 ㄱ → + 읍시다", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Mùi nặng quá. Hãy cùng mở cửa sổ và thông gió nhé. (환기하다)", answer: "냄새가 심해요. 창문을 열고 환기합시다.", note: "환기하다 không 받침 → + ㅂ시다", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Sàn bẩn quá. Hãy cùng quét sàn đi. (쓸다)", answer: "바닥이 더러워요. 바닥을 씁시다.", note: "쓸다 bỏ ㄹ + ㅂ시다 → 씁시다", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Hôm nay hãy cùng lau sạch bàn làm việc nhé. (닦다)", answer: "오늘 작업대를 깨끗하게 닦읍시다.", note: "닦다 có 받침 ㄱ → + 읍시다", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Ký túc xá là nơi sinh hoạt chung nên hãy cùng giữ nội quy nhé. (지키다)", answer: "기숙사는 함께 생활하는 곳이니까 규칙을 지킵시다.", note: "지키다 không 받침 → + ㅂ시다", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "psida", branchLabel: "Đề nghị cùng làm -(으)ㅂ시다", prompt: "Vâng, bây giờ chúng ta nghỉ tay tan làm thôi. (퇴근하다)", answer: "네, 이제 그만 퇴근합시다.", note: "Đáp lại câu hỏi -(으)ㄹ까요?", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Tôi cần thùng để đựng sản phẩm. (담다)", answer: "제품을 담을 상자가 필요해요.", note: "담다 có 받침 ㅁ → + 을 상자", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Hãy mang dụng cụ sẽ dùng trong công việc tới. (사용하다)", answer: "작업에 사용할 공구를 가져오세요.", note: "사용하다 không 받침 → + ㄹ 공구", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Tôi đang tìm nhà để ở cùng em. (살다)", answer: "동생과 같이 살 집을 찾고 있어요.", note: "살다 giữ nguyên ㄹ → 살 집", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Madhu là người phụ trách sẽ quản lý kho từ ngày mai. (관리하다)", answer: "내일부터 창고를 관리할 담당자는 마두 씨예요.", note: "관리하다 không 받침 → + ㄹ 담당자", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Nitchanan là người sẽ sắp xếp dụng cụ làm việc. (정리하다)", answer: "작업 도구를 정리할 사람은 닛차난 씨예요.", note: "정리하다 không 받침 → + ㄹ 사람", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Agung là người sẽ lau cửa kính. (닦다)", answer: "유리창을 닦을 사람은 아궁 씨예요.", note: "닦다 có 받침 ㄱ → + 을 사람", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "eul", branchLabel: "Định ngữ tương lai -(으)ㄹ", prompt: "Amina là người sẽ vứt rác. (버리다)", answer: "쓰레기를 버릴 사람은 아미나 씨예요.", note: "버리다 không 받침 → + ㄹ 사람", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI ĐỊNH NGỮ TƯƠNG LAI '-(으)ㄹ' (-을 vs -ㄹ) (14 câu)
  particles: [
    { id: 1, sentence: "제품을 담( ? ) 상자가 필요해요.", hintVi: "담다", options: ["-을", "-ㄹ"], answer: "-을", explanation: "담다 có 받침 ㅁ → 담을." },
    { id: 2, sentence: "작업에 사용하( ? ) 공구를 가져오세요.", hintVi: "사용하다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "사용하다 không 받침 → 사용할." },
    { id: 3, sentence: "유리창을 닦( ? ) 사람은 아궁 씨예요.", hintVi: "닦다", options: ["-을", "-ㄹ"], answer: "-을", explanation: "닦다 có 받침 ㄱ → 닦을." },
    { id: 4, sentence: "작업 도구를 정리하( ? ) 사람은 닛차난 씨예요.", hintVi: "정리하다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "정리하다 không 받침 → 정리할." },
    { id: 5, sentence: "자재를 덮( ? ) 덮개를 가져옵시다.", hintVi: "덮다", options: ["-을", "-ㄹ"], answer: "-을", explanation: "덮다 có 받침 ㅍ → 덮을." },
    { id: 6, sentence: "동생과 같이 살( ? ) 집을 찾고 있어요.", hintVi: "살다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "살다 giữ nguyên ㄹ → 살." },
    { id: 7, sentence: "내일부터 창고를 관리하( ? ) 담당자는 마두 씨예요.", hintVi: "관리하다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "관리하다 không 받침 → 관리할." },
    { id: 8, sentence: "바닥을 쓸( ? ) 사람은 마두 씨예요.", hintVi: "쓸다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "쓸다 giữ nguyên ㄹ → 쓸." },
    { id: 9, sentence: "쓰레기를 버리( ? ) 사람은 아미나 씨예요.", hintVi: "버리다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "버리다 không 받침 → 버릴." },
    { id: 10, sentence: "점심에 먹( ? ) 도시락을 준비했어요.", hintVi: "먹다", options: ["-을", "-ㄹ"], answer: "-을", explanation: "먹다 có 받침 ㄱ → 먹을." },
    { id: 11, sentence: "친구에게 주( ? ) 선물을 샀어요.", hintVi: "주다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "주다 không 받침 → 줄." },
    { id: 12, sentence: "주말에 만들( ? ) 음식을 정했어요.", hintVi: "만들다", options: ["-을", "-ㄹ"], answer: "-ㄹ", explanation: "만들다 giữ nguyên ㄹ → 만들." },
    { id: 13, sentence: "출근 전에 읽( ? ) 메모를 놓았어요.", hintVi: "읽다", options: ["-을", "-ㄹ"], answer: "-을", explanation: "읽다 có 받침 ㄺ → 읽을." },
    { id: 14, sentence: "창고 문을 닫( ? ) 시간이에요.", hintVi: "닫다", options: ["-을", "-ㄹ"], answer: "-을", explanation: "닫다 có 받침 ㄷ → 닫을." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Nhìn tranh chọn câu đúng (Trang 64)",
      prompt: "다음 그림을 보고 맞는 문장을 고르십시오.",
      image: "./assets/images/q1_tarp.jpg",
      imageAlt: "Nhân công đang phủ tấm bạt che hàng vật tư trong kho",
      passage: "",
      options: [
        "① 책상에서 서류를 정리하고 있습니다.",
        "② 상자를 옮기면서 정리하고 있습니다.",
        "③ 창고에서 재고를 파악하고 있습니다.",
        "④ 덮개를 덮고 있습니다."
      ],
      correctIndex: 3,
      explanation: "④ 덮개를 덮고 있습니다 (đang phủ tấm bạt che hàng)."
    },
    {
      id: 2,
      type: "Điền vào chỗ trống (Trang 64)",
      prompt: "빈칸에 들어갈 알맞은 단어를 고르십시오.",
      passage: "작업장이 엉망입니다. ( &nbsp;&nbsp;&nbsp;&nbsp; )로 바닥을 쓸어야겠습니다.",
      options: [
        "① 걸레",
        "② 빗자루",
        "③ 쓰레기",
        "④ 쓰레받기"
      ],
      correctIndex: 1,
      explanation: "② 빗자루 (chổi quét) — dùng để quét sàn (바닥을 쓸다)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 64)",
      prompt: "빈칸에 들어갈 알맞은 단어를 고르십시오.",
      passage: "작업장에 냄새가 심합니다. 창문을 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 환기를 합시다.",
      options: [
        "① 열고",
        "② 닦고",
        "③ 잠그고",
        "④ 두드리고"
      ],
      correctIndex: 0,
      explanation: "① 열고 (mở cửa sổ) — mở cửa sổ để thông gió khi xưởng có mùi nặng."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 64)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "자재 창고에는 많은 물품이 들어오고 나갑니다. 그래서 매일 물품을 세어서 맞는지 확인해야 합니다. 자재 창고 관리에서 가장 중요한 일은 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 물품을 판매하는 것입니다",
        "② 온도를 유지하는 것입니다",
        "③ 재고를 파악하는 것입니다",
        "④ 자재를 운반하는 것입니다"
      ],
      correctIndex: 2,
      explanation: "③ 재고를 파악하는 것입니다 (kiểm kê hàng tồn kho) — mỗi ngày phải đếm và kiểm tra hàng ra vào."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 64)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국의 산업 구조는 과거에는 농업과 경공업 중심이었지만 현재는 전자, 자동차, 조선 등에서 세계적인 경쟁력을 가지고 있습니다. 또한 IT와 소프트웨어 산업의 발전을 바탕으로 금융, 교육, 의료, 관광 등의 서비스 산업이 한국의 디지털 경제 발전을 이끌고 있습니다. 그리고 한국의 K-pop, 드라마, 영화 등의 세계적 인기에 힘입어 문화 콘텐츠 산업도 큰 주목을 받고 있습니다.",
      options: [
        "① 과거 한국의 산업 구조는 금융, 교육, 의료 중심이었습니다.",
        "② 한국의 금융, 교육, 의료 산업은 아직 발전하지 못하였습니다.",
        "③ 한국의 농업과 경공업은 세계적인 경쟁력을 가지고 있습니다.",
        "④ 한국의 K-pop과 드라마는 세계적으로 인기를 얻고 있습니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng — đoạn văn nêu rõ: 한국의 K-pop, 드라마, 영화 등의 세계적 인기에 힘입어 문화 콘텐츠 산업도 큰 주목을 받고 있습니다.",
      translation: "Cơ cấu ngành công nghiệp Hàn Quốc trước đây tập trung vào nông nghiệp và công nghiệp nhẹ, nhưng hiện nay có năng lực cạnh tranh đẳng cấp thế giới trong các lĩnh vực điện tử, ô tô, đóng tàu... Ngoài ra, dựa trên sự phát triển của ngành IT và phần mềm, các ngành dịch vụ như tài chính, giáo dục, y tế, du lịch... đang dẫn dắt sự phát triển kinh tế số của Hàn Quốc. Và nhờ sự yêu thích toàn cầu đối với K-pop, phim truyền hình, điện ảnh Hàn Quốc, ngành công nghiệp nội dung văn hóa cũng đang nhận được sự chú ý lớn.",
      vocab: [
        { kr: "산업 구조", vi: "cơ cấu ngành công nghiệp" },
        { kr: "경공업", vi: "công nghiệp nhẹ" },
        { kr: "조선", vi: "đóng tàu" },
        { kr: "경쟁력", vi: "năng lực cạnh tranh" },
        { kr: "바탕으로", vi: "dựa trên, trên nền tảng" },
        { kr: "이끌다", vi: "dẫn dắt" },
        { kr: "문화 콘텐츠", vi: "nội dung văn hóa" },
        { kr: "주목을 받다", vi: "nhận được sự chú ý" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (-(으)ㅂ시다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 바닥이 더러워요. 바닥을 씁시다.",
        "② 바닥이 더러워요. 바닥을 쓸읍시다.",
        "③ 작업복을 입ㅂ시다.",
        "④ 음식을 먹ㅂ시다."
      ],
      correctIndex: 0,
      explanation: "① 쓸다 bỏ ㄹ + ㅂ시다 → 씁시다. Sai: ② 쓸읍시다 → 씁시다; ③ 입ㅂ시다 → 입읍시다; ④ 먹ㅂ시다 → 먹읍시다."
    },
    {
      id: 7,
      type: "Câu mở rộng (Quản lý kho)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "냉동 창고는 ( &nbsp;&nbsp;&nbsp;&nbsp; )이/가 아주 중요합니다.",
      options: [
        "① 온도 유지",
        "② 쓰레기통",
        "③ 청소 도구",
        "④ 덮개"
      ],
      correctIndex: 0,
      explanation: "① 온도 유지 (duy trì nhiệt độ) — kho đông lạnh cần giữ nhiệt độ âm ổn định."
    },
    {
      id: 8,
      type: "Câu mở rộng (Định ngữ -(으)ㄹ)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "이 물건들은 곧 창고로 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 자재입니다.",
      options: [
        "① 옮길",
        "② 옮기는",
        "③ 옮긴",
        "④ 옮기면"
      ],
      correctIndex: 0,
      explanation: "① 옮길 — 곧 (sắp) chỉ việc sắp xảy ra nên dùng định ngữ tương lai -(으)ㄹ. 옮기다 không 받침 → 옮길 + 자재."
    }
  ]
};
