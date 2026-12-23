const LESSON_DATA = {
  meta: {
    lessonNumber: 23,
    titleKr: "우체국",
    titleVi: "Bưu điện",
    pdfPath: "./assets/pdf/Dap_an_Bai_23_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai23"
  },

  // TAB 1: LUYỆN NGHE BƯU ĐIỆN & GỬI HÀNG (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Người gửi & Người nhận",
      audio: "./assets/audio/q01.mp3",
      transcript: "보내는 사람",
      translation: "người gửi",
      answer: "보내는 사람",
      options: ["보내는 사람", "받는 사람", "발신인", "우체통"],
      correctIndex: 0,
      explanation: "보내는 사람 nghĩa là người gửi (đồng nghĩa với 발신인), trái nghĩa với 받는 사람 (người nhận)."
    },
    {
      id: 2,
      level: "Cấp 1 — Người gửi & Người nhận",
      audio: "./assets/audio/q02.mp3",
      transcript: "받는 사람",
      translation: "người nhận",
      answer: "받는 사람",
      options: ["보내는 사람", "받는 사람", "우편번호", "수취인"],
      correctIndex: 1,
      explanation: "받는 사람 nghĩa là người nhận (đồng nghĩa với 수취인)."
    },
    {
      id: 3,
      level: "Cấp 2 — Loại hình gửi thư",
      audio: "./assets/audio/q03.mp3",
      transcript: "일반 우편",
      translation: "thư thường",
      answer: "일반 우편",
      options: ["등기 우편", "항공 우편", "일반 우편", "선박 우편"],
      correctIndex: 2,
      explanation: "일반 우편 là thư thường, khác với 등기 우편 (thư bảo đảm có ký nhận)."
    },
    {
      id: 4,
      level: "Cấp 2 — Loại hình gửi thư",
      audio: "./assets/audio/q04.mp3",
      transcript: "등기 우편",
      translation: "thư bảo đảm",
      answer: "등기 우편",
      options: ["일반 우편", "국내 소포", "국제 우편", "등기 우편"],
      correctIndex: 3,
      explanation: "등기 우편 là thư bảo đảm, có xác nhận chữ ký khi nhận."
    },
    {
      id: 5,
      level: "Cấp 2 — Đường gửi bưu phẩm",
      audio: "./assets/audio/q05.mp3",
      transcript: "항공 우편",
      translation: "đường hàng không",
      answer: "항공 우편",
      options: ["항공 우편", "선박 우편", "일반 우편", "등기 소포"],
      correctIndex: 0,
      explanation: "항공 우편 là gửi bằng đường hàng không (máy bay), nhanh hơn 선박 우편 (đường biển)."
    },
    {
      id: 6,
      level: "Cấp 2 — Đường gửi bưu phẩm",
      audio: "./assets/audio/q06.mp3",
      transcript: "선박 우편",
      translation: "đường biển",
      answer: "선박 우편",
      options: ["항공 우편", "선박 우편", "익일 특급", "택배"],
      correctIndex: 1,
      explanation: "선박 우편 là gửi bằng đường biển (tàu thủy), cước rẻ hơn đường hàng không."
    },
    {
      id: 7,
      level: "Cấp 3 — Số ngày thuần Hàn",
      audio: "./assets/audio/q07.mp3",
      transcript: "이틀",
      translation: "hai ngày",
      answer: "이틀",
      options: ["하루", "사흘", "이틀", "나흘"],
      correctIndex: 2,
      explanation: "이틀 nghĩa là 2 ngày (하루 = 1 ngày, 사흘 = 3 ngày, 나흘 = 4 ngày)."
    },
    {
      id: 8,
      level: "Cấp 3 — Số ngày thuần Hàn",
      audio: "./assets/audio/q08.mp3",
      transcript: "사흘",
      translation: "ba ngày",
      answer: "사흘",
      options: ["하루", "이틀", "나흘", "사흘"],
      correctIndex: 3,
      explanation: "사흘 nghĩa là 3 ngày."
    },
    {
      id: 9,
      level: "Cấp 4 — Thao tác tại bưu điện",
      audio: "./assets/audio/q09.mp3",
      transcript: "포장하다",
      translation: "đóng gói",
      answer: "포장하다",
      options: ["포장하다", "배송하다", "부치다", "서명하다"],
      correctIndex: 0,
      explanation: "포장하다 là đóng gói hộp/kiện hàng trước khi gửi."
    },
    {
      id: 10,
      level: "Cấp 4 — Thao tác tại bưu điện",
      audio: "./assets/audio/q10.mp3",
      transcript: "배송하다",
      translation: "giao hàng, vận chuyển",
      answer: "배송하다",
      options: ["포장하다", "배송하다", "받다", "재다"],
      correctIndex: 1,
      explanation: "배송하다 là giao hàng, vận chuyển hàng tới người nhận."
    },
    {
      id: 11,
      level: "Cấp 4 — Thao tác tại bưu điện",
      audio: "./assets/audio/q11.mp3",
      transcript: "무게를 재다",
      translation: "cân trọng lượng",
      answer: "무게를 재다",
      options: ["요금을 내다", "주소를 쓰다", "무게를 재다", "저울에 올리다"],
      correctIndex: 2,
      explanation: "무게를 재다 là cân trọng lượng kiện hàng."
    },
    {
      id: 12,
      level: "Cấp 4 — Thao tác tại bưu điện",
      audio: "./assets/audio/q12.mp3",
      transcript: "요금을 내다",
      translation: "thanh toán cước phí",
      answer: "요금을 내다",
      options: ["무게를 재다", "편지를 부치다", "계좌를 개설하다", "요금을 내다"],
      correctIndex: 3,
      explanation: "요금을 내다 là thanh toán cước phí vận chuyển."
    }
  ],

  // TAB 2: FLASHCARD BƯU PHẨM, THAO TÁC & TỪ VỰNG EPS (46 thẻ đơn lẻ)
  vocab: [
    // Nhóm 1: Bưu phẩm & Loại hình gửi (25 thẻ - Xanh dương)
    { id: "v01", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "người gửi (thuần Hàn)", kr: "보내는 사람", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "người gửi (Hán Hàn)", kr: "발신인", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "người nhận (thuần Hàn)", kr: "받는 사람", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "người nhận (Hán Hàn)", kr: "수취인", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "địa chỉ", kr: "주소", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "mã bưu chính", kr: "우편번호", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "tem thư", kr: "우표", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "bưu phẩm", kr: "우편물", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "phong bì thư", kr: "편지 봉투", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "hòm thư", kr: "우체통", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "thư thường", kr: "일반 우편", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "thư bảo đảm", kr: "등기 우편", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "bưu kiện nội địa", kr: "국내 소포", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "bưu phẩm quốc tế", kr: "국제 우편", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "dịch vụ chuyển phát nhanh", kr: "택배", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "bưu kiện thường", kr: "일반 소포", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "bưu kiện bảo đảm", kr: "등기 소포", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "giao nhanh ngày hôm sau", kr: "익일 특급", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "đường hàng không", kr: "항공 우편", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "đường biển", kr: "선박 우편", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "chuyển phát nhanh quốc tế (EMS)", kr: "국제 특급 우편(EMS)", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "một ngày", kr: "하루", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "hai ngày", kr: "이틀", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "ba ngày", kr: "사흘", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "Bưu phẩm & Loại hình gửi", color: "blue", vi: "bốn ngày", kr: "나흘", audio: "./assets/audio/v25.mp3" },

    // Nhóm 2: Thao tác tại bưu điện (9 thẻ - Xanh lá)
    { id: "v26", group: "Thao tác tại bưu điện", color: "green", vi: "viết địa chỉ", kr: "주소를 쓰다", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "Thao tác tại bưu điện", color: "green", vi: "đóng gói", kr: "포장하다", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "Thao tác tại bưu điện", color: "green", vi: "đặt lên bàn cân", kr: "저울에 올리다", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "Thao tác tại bưu điện", color: "green", vi: "cân trọng lượng", kr: "무게를 재다", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "Thao tác tại bưu điện", color: "green", vi: "ki-lô-gam", kr: "킬로그램(kg)", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "Thao tác tại bưu điện", color: "green", vi: "thanh toán cước phí", kr: "요금을 내다", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "Thao tác tại bưu điện", color: "green", vi: "gửi (thư, bưu phẩm)", kr: "부치다", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "Thao tác tại bưu điện", color: "green", vi: "giao hàng, vận chuyển", kr: "배송하다", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "Thao tác tại bưu điện", color: "green", vi: "nhận (thư, bưu phẩm)", kr: "받다", audio: "./assets/audio/v34.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - Vàng cam)
    { id: "v35", group: "Từ vựng EPS bổ sung", color: "orange", vi: "xác nhận đã nhận hàng", kr: "수령 확인", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "Từ vựng EPS bổ sung", color: "orange", vi: "ký tên", kr: "서명하다", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "Từ vựng EPS bổ sung", color: "orange", vi: "thời gian thực", kr: "실시간", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tra cứu hành trình giao hàng", kr: "배송 조회", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tiền mặt", kr: "현금", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "Từ vựng EPS bổ sung", color: "orange", vi: "chất dễ cháy", kr: "인화성 물질", audio: "./assets/audio/v40.mp3" },
    { id: "v41", group: "Từ vựng EPS bổ sung", color: "orange", vi: "chất nổ", kr: "폭발물", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "Từ vựng EPS bổ sung", color: "orange", vi: "hàng hóa giá trị cao", kr: "고가의 물품", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "Từ vựng EPS bổ sung", color: "orange", vi: "mở tài khoản ngân hàng", kr: "계좌를 개설하다", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tham gia bảo hiểm", kr: "보험에 가입하다", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "Từ vựng EPS bổ sung", color: "orange", vi: "mở sổ tiết kiệm gửi góp", kr: "적금에 가입하다", audio: "./assets/audio/v45.mp3" },
    { id: "v46", group: "Từ vựng EPS bổ sung", color: "orange", vi: "đóng hóa đơn công ích", kr: "공과금을 납부하다", audio: "./assets/audio/v46.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는데/(으)ㄴ데' & '-지요?' (15 thẻ)
  grammar: [
    {
      id: "g01",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Hôm nay tôi bận nên ngày mai gặp nhau nhé? (바쁘다)",
      answer: "오늘은 바쁜데 내일 만날까요?",
      note: "바쁘다 là tính từ không có 받침 -> + ㄴ데",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Bây giờ tôi đang chuẩn bị bữa tối, ăn cùng nhé? (준비하다)",
      answer: "지금 저녁을 준비하는데 같이 먹을래요?",
      note: "준비하다 là động từ -> + 는데",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Tôi muốn gửi chuyển phát nhanh thì phải làm sao? (보내고 싶다)",
      answer: "택배를 보내고 싶은데 어떻게 해야 돼요?",
      note: "-고 싶다 kết hợp dạng tính từ có 받침 -> + 은데",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Tôi tan làm thì trời mưa. (퇴근하다)",
      answer: "퇴근하는데 비가 왔어요.",
      note: "퇴근하다 là động từ -> + 는데",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Tôi đau bụng, có thuốc không? (아프다)",
      answer: "배가 아픈데 약이 있어요?",
      note: "아프다 là tính từ không có 받침 -> + ㄴ데",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Hôm nay nóng nên ngày mai gặp nhé? (덥다)",
      answer: "오늘은 더운데 내일 만날까요?",
      note: "덥다 là tính từ bất quy tắc ㅂ -> 더운데",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Tôi không biết địa chỉ thì phải làm sao? (모르다)",
      answer: "주소를 모르는데 어떻게 해요?",
      note: "모르다 là động từ -> + 는데",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Hàng hóa nhiều quá nên không thể gửi hết. (많다)",
      answer: "물건이 많은데 다 못 보내요.",
      note: "많다 là tính từ có 받침 -> + 은데",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "neunde",
      branchLabel: "-는데 / -(으)ㄴ데 (Bối cảnh)",
      prompt: "Thứ hai mà không đi làm à? (월요일)",
      answer: "월요일인데 회사에 안 가요?",
      note: "Danh từ + 인데",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "jiyo",
      branchLabel: "-지요? / -죠? (Xác nhận)",
      prompt: "Bạn thích đồ ăn cay phải không? (좋아하다)",
      answer: "매운 음식을 좋아하지요?",
      note: "Gắn -지요? trực tiếp sau gốc động từ",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "jiyo",
      branchLabel: "-지요? / -죠? (Xác nhận)",
      prompt: "Mùa đông Hàn Quốc lạnh đúng không? (춥다)",
      answer: "한국은 겨울에 춥지요?",
      note: "Gắn -지요? trực tiếp sau gốc tính từ",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "jiyo",
      branchLabel: "-지요? / -죠? (Xác nhận)",
      prompt: "Tháng sau bạn về quê phải không? (가다)",
      answer: "다음 달에 고향에 가지요?",
      note: "Gắn -지요? hỏi xác nhận thông tin",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "jiyo",
      branchLabel: "-지요? / -죠? (Xác nhận)",
      prompt: "Trên phong bì cũng phải viết số điện thoại phải không? (써야 하다)",
      answer: "봉투에 전화번호도 써야 하지요?",
      note: "Gắn -지요? sau gốc 하다",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "jiyo",
      branchLabel: "-지요? / -죠? (Xác nhận)",
      prompt: "Gửi bưu kiện bằng đường biển thì rẻ đúng không? (싸다)",
      answer: "소포를 배로 보내면 싸지요?",
      note: "Gắn -지요? sau tính từ 싸다",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "jiyo",
      branchLabel: "-지요? / -죠? (Xác nhận)",
      prompt: "Gửi bằng thư bảo đảm thì ngày mai đến nơi nhỉ? (도착하다)",
      answer: "등기 우편으로 보내면 내일 도착하죠?",
      note: "-죠? là dạng rút gọn trong văn nói của -지요?",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-는데 / -(으)ㄴ데' (14 câu — 3 nút chọn lớn, chỉ hiện từ gốc)
  particles: [
    {
      id: 1,
      sentence: "퇴근하( ? ) 비가 왔어요.",
      hintVi: "퇴근하다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "퇴근하다 là động từ nên luôn đi với -는데 -> 퇴근하는데."
    },
    {
      id: 2,
      sentence: "배가 아프( ? ) 약이 있어요?",
      hintVi: "아프다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-ㄴ데",
      explanation: "아프다 là tính từ không có 받침 -> 아픈데."
    },
    {
      id: 3,
      sentence: "주소를 모르( ? ) 어떻게 해요?",
      hintVi: "모르다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "모르다 là động từ nên luôn đi với -는데 -> 모르는데."
    },
    {
      id: 4,
      sentence: "사람이 많( ? ) 좀 기다리세요.",
      hintVi: "많다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-은데",
      explanation: "많다 là tính từ có 받침 -> 많은데."
    },
    {
      id: 5,
      sentence: "시간이 있( ? ) 같이 갈래요?",
      hintVi: "있다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "있다 / 없다 luôn đi với -는데 -> 있는데."
    },
    {
      id: 6,
      sentence: "오늘은 바쁘( ? ) 내일 만날까요?",
      hintVi: "바쁘다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-ㄴ데",
      explanation: "바쁘다 là tính từ không có 받침 -> 바쁜데."
    },
    {
      id: 7,
      sentence: "상자가 크( ? ) 잘 포장하세요.",
      hintVi: "크다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-ㄴ데",
      explanation: "크다 là tính từ không có 받침 -> 큰데."
    },
    {
      id: 8,
      sentence: "밥을 먹( ? ) 전화가 왔어요.",
      hintVi: "먹다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "먹다 là động từ nên luôn đi với -는데 -> 먹는데."
    },
    {
      id: 9,
      sentence: "설명이 길( ? ) 잘 들어 보세요.",
      hintVi: "길다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-ㄴ데",
      explanation: "길다 là tính từ có 받침 ㄹ: bỏ ㄹ + ㄴ데 -> 긴데."
    },
    {
      id: 10,
      sentence: "우체국에 가( ? ) 소포를 부칠 거예요.",
      hintVi: "가다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "가다 là động từ nên luôn đi với -는데 -> 가는데."
    },
    {
      id: 11,
      sentence: "소포가 작( ? ) 요금이 싸요.",
      hintVi: "작다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-은데",
      explanation: "작다 là tính từ có 받침 -> 작은데."
    },
    {
      id: 12,
      sentence: "돈이 없( ? ) 못 샀어요.",
      hintVi: "없다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "있다 / 없다 luôn đi với -는데 -> 없는데."
    },
    {
      id: 13,
      sentence: "기분이 좋( ? ) 노래를 불러요.",
      hintVi: "좋다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-은데",
      explanation: "좋다 là tính từ có 받침 -> 좋은데."
    },
    {
      id: 14,
      sentence: "저녁을 준비하( ? ) 같이 먹을래요?",
      hintVi: "준비하다",
      options: ["-는데", "-은데", "-ㄴ데"],
      answer: "-는데",
      explanation: "준비하다 là động từ nên luôn đi với -는데 -> 준비하는데."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu — đáp án đúng phân bổ đều ①/②/③/④)
  reading: [
    {
      id: 1,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오. (Chọn câu ĐÚNG ngữ pháp)",
      passage: "",
      options: [
        "① 배가 아프는데 약이 있어요?",
        "② 주소를 모르는데 어떻게 해요?",
        "③ 기숙사에 가은데 같이 갈까요?",
        "④ 오늘은 덥은데 내일 만날까요?"
      ],
      correctIndex: 1,
      explanation: "② đúng vì 모르다 là động từ cộng -는데 -> 모르는데. ① sai (아프다 -> 아픈데), ③ sai (가다 -> 가는데), ④ sai (덥다 bất quy tắc ㅂ -> 더운데)."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 고향에 물건을 보낼 때 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 우편을 이용합니다. 비행기로 보내기 때문에 배보다 비싸지만 빨리 도착하니까 좋습니다.",
      options: [
        "① 항공",
        "② 선박",
        "③ 일반",
        "④ 등기"
      ],
      correctIndex: 0,
      explanation: "Vì gửi bằng máy bay (비행기로 보내기 때문에) nên đáp án đúng là ① 항공 (항공 우편 = đường hàng không)."
    },
    {
      id: 3,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "어제 우체국에 가서 친구에게 선물을 보냈습니다. 일반 소포로 보냈으니까 친구가 사흘 후에 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 보낼 겁니다",
        "② 부칠 겁니다",
        "③ 받을 겁니다",
        "④ 바꿀 겁니다"
      ],
      correctIndex: 2,
      explanation: "Hôm qua tôi đã gửi quà qua bưu kiện thường, nên 3 ngày sau bạn tôi sẽ nhận được: ③ 받을 겁니다."
    },
    {
      id: 4,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "택배를 보낼 때에는 먼저 상자를 잘 ( &nbsp;&nbsp;&nbsp;&nbsp; ). 그렇지 않으면 배송 중에 상자 안에 들어 있는 물건이 깨질 수도 있습니다.",
      options: [
        "① 배송해야 합니다",
        "② 가지고 와야 합니다",
        "③ 저울에 올려야 합니다",
        "④ 포장해야 합니다"
      ],
      correctIndex: 3,
      explanation: "Trước khi gửi hàng phải đóng gói hộp cẩn thận để đồ bên trong không bị vỡ: ④ 포장해야 합니다."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "국제 특급 우편(EMS)을 이용하면 빠르고 안전하게 외국으로 물건을 보낼 수 있고 온라인에서 실시간 배송 조회가 가능합니다. EMS로 편지, 책, 옷 등은 보낼 수 있지만 음식, 약, 현금 등은 보낼 수 없습니다. 국내에서는 중요한 문서나 고가의 물품을 보낼 때 수령 확인 서비스를 제공하는 등기로 보내면 안전합니다.",
      vocab: [
        { kr: "국제 특급 우편(EMS)", vi: "chuyển phát nhanh quốc tế" },
        { kr: "실시간", vi: "thời gian thực" },
        { kr: "배송 조회", vi: "tra cứu hành trình giao hàng" },
        { kr: "현금", vi: "tiền mặt" },
        { kr: "중요한 문서", vi: "tài liệu quan trọng" },
        { kr: "고가의 물품", vi: "hàng hóa giá trị cao" },
        { kr: "수령 확인 서비스", vi: "dịch vụ xác nhận đã nhận hàng" },
        { kr: "등기", vi: "thư / bưu phẩm bảo đảm" }
      ],
      translation: "Nếu sử dụng dịch vụ chuyển phát nhanh quốc tế (EMS), bạn có thể gửi hàng ra nước ngoài nhanh chóng, an toàn và có thể tra cứu hành trình giao hàng theo thời gian thực trên mạng. Có thể gửi thư, sách, quần áo... bằng EMS nhưng không thể gửi thức ăn, thuốc, tiền mặt...\nTrong nước, khi gửi tài liệu quan trọng hoặc hàng hóa giá trị cao thì gửi bằng thư bảo đảm (등기) có cung cấp dịch vụ xác nhận đã nhận hàng sẽ rất an toàn.",
      options: [
        "① 등기로 물건을 보내면 수령 확인이 불가능합니다.",
        "② 등기는 국내 우편물을 안전하게 보낼 수 있는 방법입니다.",
        "③ 국제 특급 우편으로 외국에 음식이나 약을 보낼 수 있습니다.",
        "④ 국제 특급 우편은 온라인으로 배달 상황을 확인하기 어렵습니다."
      ],
      correctIndex: 1,
      explanation: "② đúng theo câu cuối đoạn văn: trong nước gửi bằng 등기 (bảo đảm) sẽ an toàn và có dịch vụ xác nhận người nhận. ① sai (등기 có cung cấp 수령 확인), ③ sai (EMS không gửi được 음식, 약, 현금), ④ sai (EMS có thể tra cứu online theo thời gian thực)."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 이 소포를 부산으로 보내고 싶은데 언제 도착해요?<br/>나: 익일 특급으로 보내면 내일 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 도착은데",
        "② 도착는데",
        "③ 도착하지요",
        "④ 도착한데"
      ],
      correctIndex: 2,
      explanation: "③ đúng: 도착하다 + -지요? -> 도착하지요 (giao nhanh ngày hôm sau thì mai sẽ đến đúng không / nhé)."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오. (Chọn câu ĐÚNG ngữ pháp)",
      passage: "",
      options: [
        "① 오늘은 바쁜데 내일 만날까요?",
        "② 오늘은 바쁘는데 내일 만날까요?",
        "③ 오늘은 덥은데 내일 만날까요?",
        "④ 우체국에 가은데 같이 갈까요?"
      ],
      correctIndex: 0,
      explanation: "① đúng vì 바쁘다 là tính từ không có 받침 -> 바쁜데. ② sai (바쁘다 là tính từ nên không dùng -는데), ③ sai (덥다 bất quy tắc ㅂ -> 더운데), ④ sai (가다 là động từ -> 가는데)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "EMS로 외국에 물건을 보낼 때는 ( &nbsp;&nbsp;&nbsp;&nbsp; )이나 현금, 인화성 물질 등은 보낼 수 없습니다.",
      options: [
        "① 편지",
        "② 옷",
        "③ 책",
        "④ 음식"
      ],
      correctIndex: 3,
      explanation: "Theo quy định EMS, thư (편지), quần áo (옷), sách (책) gửi được; còn thức ăn (음식), tiền mặt, chất dễ cháy không được gửi -> ④ 음식."
    }
  ]
};
