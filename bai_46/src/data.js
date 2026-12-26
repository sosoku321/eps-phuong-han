const LESSON_DATA = {
  meta: {
    lessonNumber: 46,
    titleKr: "사육 관리",
    titleVi: "Quản lý chăn nuôi",
    pdfPath: "./assets/pdf/Dap_an_Bai_46_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai46"
  },

  // TAB 1: LUYỆN NGHE CHĂN NUÔI, THỨC ĂN & VỆ SINH CHUỒNG (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Ngành chăn nuôi",
      audio: "./assets/audio/q01.mp3",
      transcript: "양우",
      translation: "chăn nuôi bò",
      answer: "양우",
      options: ["양우", "양돈", "양계", "양식"],
      correctIndex: 0,
      explanation: "양우 là ngành chăn nuôi bò (소)."
    },
    {
      id: 2,
      level: "Cấp 1 — Ngành chăn nuôi",
      audio: "./assets/audio/q02.mp3",
      transcript: "양돈",
      translation: "chăn nuôi heo",
      answer: "양돈",
      options: ["양우", "양돈", "양계", "양식"],
      correctIndex: 1,
      explanation: "양돈 là ngành chăn nuôi heo (돼지)."
    },
    {
      id: 3,
      level: "Cấp 1 — Ngành chăn nuôi",
      audio: "./assets/audio/q03.mp3",
      transcript: "양계",
      translation: "chăn nuôi gia cầm / gà",
      answer: "양계",
      options: ["양우", "양돈", "양계", "양식"],
      correctIndex: 2,
      explanation: "양계 là ngành chăn nuôi gia cầm / gà (닭)."
    },
    {
      id: 4,
      level: "Cấp 1 — Ngành chăn nuôi",
      audio: "./assets/audio/q04.mp3",
      transcript: "양식",
      translation: "nuôi trồng thủy sản",
      answer: "양식",
      options: ["양우", "양돈", "양계", "양식"],
      correctIndex: 3,
      explanation: "양식 là ngành nuôi trồng thủy sản."
    },
    {
      id: 5,
      level: "Cấp 2 — Dụng cụ cho ăn / uống",
      audio: "./assets/audio/q05.mp3",
      transcript: "급이기",
      translation: "máng ăn / máy cho ăn",
      answer: "급이기",
      options: ["급이기", "급수기", "사료조", "계량컵"],
      correctIndex: 0,
      explanation: "급이기 là máng ăn / máy cho ăn, khác với 급수기 (máng/máy uống nước)."
    },
    {
      id: 6,
      level: "Cấp 2 — Dụng cụ cho ăn / uống",
      audio: "./assets/audio/q06.mp3",
      transcript: "급수기",
      translation: "máng nước / máy uống nước",
      answer: "급수기",
      options: ["급이기", "급수기", "사료조", "바가지"],
      correctIndex: 1,
      explanation: "급수기 là máng nước / máy uống nước cho gia súc."
    },
    {
      id: 7,
      level: "Cấp 2 — Loại thức ăn",
      audio: "./assets/audio/q07.mp3",
      transcript: "배합 사료",
      translation: "thức ăn hỗn hợp",
      answer: "배합 사료",
      options: ["조사료", "짚", "배합 사료", "건초"],
      correctIndex: 2,
      explanation: "배합 사료 là thức ăn hỗn hợp (cám công nghiệp), khác với 조사료 (thức ăn thô)."
    },
    {
      id: 8,
      level: "Cấp 2 — Loại thức ăn",
      audio: "./assets/audio/q08.mp3",
      transcript: "조사료",
      translation: "thức ăn thô",
      answer: "조사료",
      options: ["배합 사료", "사료조", "분뇨", "조사료"],
      correctIndex: 3,
      explanation: "조사료 là thức ăn thô (như rơm 짚, cỏ khô 건초)."
    },
    {
      id: 9,
      level: "Cấp 3 — Vệ sinh chuồng trại",
      audio: "./assets/audio/q09.mp3",
      transcript: "분뇨",
      translation: "phân và nước tiểu gia súc",
      answer: "분뇨",
      options: ["분뇨", "톱밥", "사료", "소독약"],
      correctIndex: 0,
      explanation: "분뇨 là phân và nước tiểu gia súc cần dọn khi vệ sinh chuồng."
    },
    {
      id: 10,
      level: "Cấp 3 — Vệ sinh chuồng trại",
      audio: "./assets/audio/q10.mp3",
      transcript: "톱밥",
      translation: "mùn cưa lót chuồng",
      answer: "톱밥",
      options: ["분뇨", "톱밥", "건초", "우방"],
      correctIndex: 1,
      explanation: "톱밥 là mùn cưa rải lót sàn chuồng sau khi đã làm khô."
    },
    {
      id: 11,
      level: "Cấp 3 — Vệ sinh chuồng trại",
      audio: "./assets/audio/q11.mp3",
      transcript: "우방",
      translation: "ô chuồng bò",
      answer: "우방",
      options: ["양계장", "사료조", "우방", "분뇨 탱크"],
      correctIndex: 2,
      explanation: "우방 là ô chuồng bò (khi dọn chuồng cần chuyển bò sang ô khác)."
    },
    {
      id: 12,
      level: "Cấp 3 — Vệ sinh chuồng trại",
      audio: "./assets/audio/q12.mp3",
      transcript: "소독약",
      translation: "thuốc khử trùng",
      answer: "소독약",
      options: ["배합 사료", "톱밥", "분뇨", "소독약"],
      correctIndex: 3,
      explanation: "소독약 là thuốc khử trùng phun bằng bình xịt để phòng bệnh cho gia súc."
    }
  ],

  // TAB 2: FLASHCARD CHĂN NUÔI, CHUỒNG TRẠI & TỪ VỰNG EPS (51 thẻ đơn lẻ — không gộp `/`, không phiên âm ngoặc vuông)
  vocab: [
    // Cho gia súc ăn (22 thẻ — blue)
    { id: "v01", kr: "소", vi: "bò", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "양우", vi: "chăn nuôi bò", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "돼지", vi: "heo", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "양돈", vi: "chăn nuôi heo", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "닭", vi: "gà", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "양계", vi: "chăn nuôi gia cầm", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "양", vi: "cừu", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "오리", vi: "vịt", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "말", vi: "ngựa", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "토끼", vi: "thỏ", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "키우다", vi: "nuôi dưỡng", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "농장", vi: "trang trại", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "사료", vi: "thức ăn chăn nuôi", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "먹이", vi: "thức ăn (vật nuôi)", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "짚", vi: "rơm rạ", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "바가지", vi: "gáo / ca xúc có cán", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "급이기", vi: "máng ăn / máy cho ăn", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "사료조", vi: "thùng / máng chứa thức ăn", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "급수기", vi: "máng nước / máy uống nước", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "배합 사료", vi: "thức ăn hỗn hợp", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "조사료", vi: "thức ăn thô", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "계량컵", vi: "cốc đong", group: "Cho gia súc ăn", color: "blue", audio: "./assets/audio/v22.mp3" },

    // Vệ sinh chuồng trại (17 thẻ — green)
    { id: "v23", kr: "소 농장", vi: "trang trại bò", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "소 축사", vi: "chuồng bò", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "돼지 농장", vi: "trang trại heo", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "돼지 축사", vi: "chuồng heo", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "닭 농장", vi: "trang trại gà", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "양계장", vi: "chuồng gà", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "분뇨", vi: "phân và nước tiểu gia súc", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "분뇨 탱크", vi: "bể chứa phân", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "건초", vi: "cỏ khô", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "트랙터", vi: "máy kéo", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "톱밥", vi: "mùn cưa lót chuồng", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "우방", vi: "ô chuồng bò", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "이동시키다", vi: "di chuyển sang chỗ khác", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "물청소를 하다", vi: "dội nước rửa chuồng", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "분무기로 소독약을 뿌리다", vi: "phun thuốc khử trùng bằng bình xịt", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "바닥을 말리다", vi: "làm khô sàn chuồng", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "톱밥을 깔다", vi: "rải mùn cưa mới", group: "Vệ sinh chuồng trại", color: "green", audio: "./assets/audio/v39.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — orange)
    { id: "v40", kr: "축산업", vi: "ngành chăn nuôi", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "가축", vi: "gia súc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "양식", vi: "nuôi trồng thủy sản", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "소독하다", vi: "khử trùng, sát khuẩn", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "육류", vi: "thịt (nói chung)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "소비량", vi: "lượng tiêu thụ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "삼겹살", vi: "thịt ba chỉ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "한우", vi: "bò Hàn Quốc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "식재료", vi: "nguyên liệu thực phẩm", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "채식주의자", vi: "người ăn chay", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "식물성 고기", vi: "thịt thực vật", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "작업 현황", vi: "tình hình công việc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄴ 적이 있다/없다' & '-게 하다' (15 thẻ — mặt trước ẩn gợi ý quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Tôi chưa từng ăn thử bánh gạo cay. (먹어 보다)",
      answer: "떡볶이를 먹어 본 적이 없어요.",
      note: "보다 không 받침 -> 본 적이 없어요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Ở quê tôi từng nuôi gà. (키우다)",
      answer: "고향에서 닭을 키운 적이 있어요.",
      note: "키우다 không 받침 -> 키운 적이 있어요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Tôi từng làm thử ở trang trại nuôi bò. (일해 보다)",
      answer: "양우 농가에서 일해 본 적이 있어요.",
      note: "보다 không 받침 -> 본 적이 있어요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Tôi đã từng cấy lúa thử. (해 보다)",
      answer: "모내기를 해 본 적이 있어요.",
      note: "보다 không 받침 -> 본 적이 있어요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Tôi chưa từng sử dụng máy hàn điện. (사용하다)",
      answer: "전기 용접기를 사용한 적이 없어요.",
      note: "사용하다 không 받침 -> 사용한 적이 없어요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Tôi từng làm việc ở trại gà. (일하다)",
      answer: "양계장에서 일한 적이 있어요.",
      note: "일하다 không 받침 -> 일한 적이 있어요",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Bạn đã từng học cách vận hành máy cho ăn chưa? (배우다)",
      answer: "급이기 작동 방법을 배운 적이 있어요?",
      note: "배우다 không 받침 -> 배운 적이 있어요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "jeok",
      branchLabel: "-(으)ㄴ 적이 있다/없다",
      prompt: "Không, tôi chưa từng thử vệ sinh máy. (해 보다)",
      answer: "아니요, 세척은 해 본 적이 없어요.",
      note: "보다 không 받침 -> 본 적이 없어요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Hãy cho bò uống nước mát thường xuyên. (마시다)",
      answer: "소가 시원한 물을 자주 마시게 하세요.",
      note: "Động từ + -게 하세요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Chị Aziza đã bảo anh Dalindu chuyển thùng. (옮기다)",
      answer: "아지자 씨가 다린두 씨에게 상자를 옮기게 했어요.",
      note: "Động từ + -게 했어요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Anh Agung đã bảo anh Madu mang dụng cụ tới. (가져오다)",
      answer: "아궁 씨가 마두 씨에게 공구를 가져오게 했어요.",
      note: "Động từ + -게 했어요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Chị Phương đã bảo anh Dara bật quạt thông gió chuồng trại. (켜다)",
      answer: "프엉 씨가 다라 씨에게 축사 송풍기를 켜게 했어요.",
      note: "Động từ + -게 했어요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Chị Zahara đã bảo anh Madu phân loại thùng theo kích cỡ. (분류하다)",
      answer: "자하라 씨가 마두 씨에게 상자를 크기별로 분류하게 했어요.",
      note: "Động từ + -게 했어요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Chị Phương đã bảo anh Dara lấy thuốc khử trùng về. (가져오다)",
      answer: "프엉 씨가 다라 씨에게 소독약을 가져오게 했어요.",
      note: "Động từ + -게 했어요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "gehada",
      branchLabel: "-게 하다",
      prompt: "Anh Agung đã bảo chị Zahara dán nhãn lên hộp. (붙이다)",
      answer: "아궁 씨가 자하라 씨에게 박스에 라벨을 붙이게 했어요.",
      note: "Động từ + -게 했어요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)ㄴ 적이 있다/없다' ([-은 적이] vs [-ㄴ 적이]) — 14 câu
  particles: [
    {
      id: 1,
      sentence: "한국에서 삼겹살을 먹( ? ) 있어요.",
      hintVi: "먹다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "먹다 có 받침 ㄱ -> 먹은 적이 있어요."
    },
    {
      id: 2,
      sentence: "이 책을 읽( ? ) 없어요.",
      hintVi: "읽다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "읽다 có 받침 ㄺ -> 읽은 적이 없어요."
    },
    {
      id: 3,
      sentence: "소독 전에 장화를 씻( ? ) 있어요.",
      hintVi: "씻다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "씻다 có 받침 ㅅ -> 씻은 적이 있어요."
    },
    {
      id: 4,
      sentence: "잃어버린 공구를 찾( ? ) 없어요.",
      hintVi: "찾다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "찾다 có 받침 ㅈ -> 찾은 적이 없어요."
    },
    {
      id: 5,
      sentence: "방제복을 입( ? ) 있어요.",
      hintVi: "입다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "입다 có 받침 ㅂ -> 입은 적이 있어요."
    },
    {
      id: 6,
      sentence: "낚시로 큰 물고기를 잡( ? ) 없어요.",
      hintVi: "잡다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "잡다 có 받침 ㅂ -> 잡은 적이 없어요."
    },
    {
      id: 7,
      sentence: "농장에서 사진을 찍( ? ) 있어요.",
      hintVi: "찍다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-은 적이",
      explanation: "찍다 có 받침 ㄱ -> 찍은 적이 있어요."
    },
    {
      id: 8,
      sentence: "대구 치맥 페스티벌에 가( ? ) 있어요.",
      hintVi: "가다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "가다 không 받침 -> 간 적이 있어요."
    },
    {
      id: 9,
      sentence: "배합 사료를 직접 만들( ? ) 없어요.",
      hintVi: "만들다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "만들다 lược ㄹ -> 만든 적이 없어요."
    },
    {
      id: 10,
      sentence: "고향에서 소를 키우( ? ) 있어요.",
      hintVi: "키우다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "키우다 không 받침 -> 키운 적이 있어요."
    },
    {
      id: 11,
      sentence: "급이기 작동 방법을 배우( ? ) 있어요.",
      hintVi: "배우다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "배우다 không 받침 -> 배운 적이 있어요."
    },
    {
      id: 12,
      sentence: "양계장에서 일하( ? ) 있어요.",
      hintVi: "일하다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "일하다 không 받침 -> 일한 적이 있어요."
    },
    {
      id: 13,
      sentence: "전기 용접기를 사용하( ? ) 없어요.",
      hintVi: "사용하다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "사용하다 không 받침 -> 사용한 적이 없어요."
    },
    {
      id: 14,
      sentence: "소에게 조사료를 줘 보( ? ) 없어요.",
      hintVi: "줘 보다",
      options: ["-은 적이", "-ㄴ 적이"],
      answer: "-ㄴ 적이",
      explanation: "보다 không 받침 -> 줘 본 적이 없어요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "그림을 보고 맞는 문장 고르기 (Trang 174)",
      prompt: "다음 그림을 보고 맞는 단어나 문장을 고르십시오.",
      svgType: "cow",
      options: ["소입니다.", "닭입니다.", "돼지입니다.", "오리입니다."],
      correctIndex: 0,
      explanation: "Hình vẽ là con bò (소) -> ① 소입니다. Các đáp án khác: ② 닭 (con gà), ③ 돼지 (con heo), ④ 오리 (con vịt)."
    },
    {
      id: 2,
      type: "맞는 표현 고르기 (Trang 174)",
      prompt: "다음 중 단어의 쓰임이 맞는 문장을 고르십시오.",
      options: [
        "저울로 무게를 켰어요.",
        "박스에 라벨을 치웠어요.",
        "바가지로 사료를 발랐어요.",
        "분무기로 소독약을 뿌렸어요."
      ],
      correctIndex: 3,
      explanation: "④ 분무기로 소독약을 뿌렸어요 (phun thuốc khử trùng bằng bình xịt) là cách dùng từ đúng."
    },
    {
      id: 3,
      type: "빈칸에 들어갈 말 고르기 (Trang 174)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "축사는 일주일에 한 번씩 ( ____ )을/를 해야 합니다. 그렇지 않으면 가축들이 병이 날 수 있기 때문입니다.",
      options: ["소독", "교체", "조립", "이동"],
      correctIndex: 0,
      explanation: "Chuồng trại cần phải khử trùng (소독) mỗi tuần một lần để gia súc không bị bệnh."
    },
    {
      id: 4,
      type: "설명에 맞는 단어 고르기 (Trang 174)",
      prompt: "다음 설명에 알맞은 것을 고르십시오.",
      passage: "축산업의 한 종류로 닭고기 또는 계란을 얻기 위해 닭을 키우는 것입니다.",
      options: ["양우", "양계", "양돈", "양식"],
      correctIndex: 1,
      explanation: "Nuôi gà để lấy thịt hoặc trứng là ngành chăn nuôi gia cầm (양계). Khác với 양우 (bò), 양돈 (heo), 양식 (thủy sản)."
    },
    {
      id: 5,
      type: "내용과 같은 것 고르기 (Trang 174 — Nguyên văn)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국인은 다양한 육류를 즐기며 돼지고기, 닭고기, 소고기 순으로 육류를 소비합니다. 한국인의 육류 소비량은 예전에 비해 크게 늘었습니다. 2023년에 처음으로 1인당 60kg을 넘어섰는데, 이는 1인당 쌀 소비량인 56.4kg보다 많습니다. 그러나 최근에는 건강과 환경 문제에 대한 관심이 증가하면서 채식을 하거나 육류 소비를 줄이는 사람들이 늘고 있습니다.",
      vocab: [
        { kr: "육류", vi: "thịt (nói chung)" },
        { kr: "소비량", vi: "lượng tiêu thụ" },
        { kr: "1인당", vi: "trên mỗi người" },
        { kr: "넘어서다", vi: "vượt quá" },
        { kr: "채식", vi: "ăn chay" },
        { kr: "줄이다", vi: "giảm bớt" }
      ],
      translation: "Người Hàn Quốc thích nhiều loại thịt khác nhau và tiêu thụ thịt theo thứ tự: thịt heo, thịt gà, thịt bò. Lượng tiêu thụ thịt của người Hàn Quốc đã tăng mạnh so với trước đây. Năm 2023, lần đầu tiên mức tiêu thụ vượt quá 60kg/người, nhiều hơn mức tiêu thụ gạo 56,4kg/người. Tuy nhiên, gần đây khi sự quan tâm đến sức khỏe và môi trường tăng lên, số người ăn chay hoặc giảm tiêu thụ thịt đang tăng dần.",
      options: [
        "채식을 하는 한국인이 줄고 있습니다.",
        "한국인은 소고기를 가장 많이 먹습니다.",
        "한국인은 예전보다 고기를 많이 먹습니다.",
        "한국인의 1인당 쌀 소비량은 육류 소비량보다 많습니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nêu rõ '한국인의 육류 소비량은 예전에 비해 크게 늘었습니다' (lượng tiêu thụ thịt tăng mạnh so với trước đây) -> đáp án đúng là ③."
    },
    {
      id: 6,
      type: "문법 확인: -(으)ㄴ 적이 있다/없다 (Mở rộng)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "배합 사료를 직접 만든 적이 없어요.",
        "배합 사료를 직접 만들은 적이 없어요.",
        "전기 용접기를 사용은 적이 없어요.",
        "양계장에서 일은 적이 있어요."
      ],
      correctIndex: 0,
      explanation: "만들다 lược ㄹ rồi cộng -ㄴ 적이 -> 만든 적이 없어요 (① đúng). Các câu sai phải sửa thành 사용한 적이, 일한 적이."
    },
    {
      id: 7,
      type: "빈칸에 들어갈 말 고르기: -게 하다 (Mở rộng)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "소가 시원한 물을 자주 ( ____ ).",
      options: ["마시게 하세요", "마신 적이 있어요", "마시지 말고", "마실 텐데"],
      correctIndex: 0,
      explanation: "Cấu trúc sai bảo / cho phép -게 하세요 -> 'Hãy cho bò uống nước mát thường xuyên'."
    },
    {
      id: 8,
      type: "빈칸에 들어갈 말 고르기: 어휘 (Mở rộng)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "축사 청소를 할 때 바닥이 마른 후에 새로운 ( ____ )을/를 깔았어요.",
      options: ["톱밥", "분뇨", "급수기", "계량컵"],
      correctIndex: 0,
      explanation: "Sau khi dọn chuồng và làm khô sàn, người ta rải mùn cưa mới (톱밥을 깔다)."
    }
  ]
};
