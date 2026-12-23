const LESSON_DATA = {
  meta: {
    lessonNumber: 24,
    titleKr: "은행",
    titleVi: "Ngân hàng",
    pdfPath: "./assets/pdf/Dap_an_Bai_24_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai24"
  },

  // TAB 1: LUYỆN NGHE NGÂN HÀNG & GIAO DỊCH ATM (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Giao dịch ATM cơ bản",
      audio: "./assets/audio/q01.mp3",
      transcript: "입금",
      translation: "nạp / gửi tiền vào",
      answer: "입금",
      options: ["입금", "출금", "송금", "예금"],
      correctIndex: 0,
      explanation: "입금 nghĩa là nạp/gửi tiền vào (đồng nghĩa với 돈을 넣다), trái nghĩa với 출금 (rút tiền ra)."
    },
    {
      id: 2,
      level: "Cấp 1 — Giao dịch ATM cơ bản",
      audio: "./assets/audio/q02.mp3",
      transcript: "출금",
      translation: "rút tiền ra",
      answer: "출금",
      options: ["입금", "출금", "송금", "환전"],
      correctIndex: 1,
      explanation: "출금 nghĩa là rút tiền ra (đồng nghĩa với 돈을 찾다)."
    },
    {
      id: 3,
      level: "Cấp 1 — Giao dịch ATM cơ bản",
      audio: "./assets/audio/q03.mp3",
      transcript: "송금",
      translation: "chuyển tiền đi",
      answer: "송금",
      options: ["입금", "출금", "송금", "환율"],
      correctIndex: 2,
      explanation: "송금 nghĩa là chuyển tiền đi (đồng nghĩa với 돈을 보내다)."
    },
    {
      id: 4,
      level: "Cấp 2 — Nút chức năng máy ATM",
      audio: "./assets/audio/q04.mp3",
      transcript: "계좌 이체",
      translation: "chuyển khoản nội địa",
      answer: "계좌 이체",
      options: ["잔액 조회", "통장 정리", "번호표", "계좌 이체"],
      correctIndex: 3,
      explanation: "계좌 이체 là chuyển khoản giữa các tài khoản ngân hàng."
    },
    {
      id: 5,
      level: "Cấp 2 — Nút chức năng máy ATM",
      audio: "./assets/audio/q05.mp3",
      transcript: "잔액 조회",
      translation: "kiểm tra số dư",
      answer: "잔액 조회",
      options: ["잔액 조회", "계좌 이체", "통장 정리", "거래 내역"],
      correctIndex: 0,
      explanation: "잔액 조회 là kiểm tra số dư còn lại trong tài khoản."
    },
    {
      id: 6,
      level: "Cấp 2 — Nút chức năng máy ATM",
      audio: "./assets/audio/q06.mp3",
      transcript: "통장 정리",
      translation: "cập nhật sổ ngân hàng",
      answer: "통장 정리",
      options: ["잔액 조회", "통장 정리", "계좌 번호", "체크 카드"],
      correctIndex: 1,
      explanation: "통장 정리 là cập nhật lịch sử giao dịch vào sổ ngân hàng."
    },
    {
      id: 7,
      level: "Cấp 3 — Tỷ giá & Đổi tiền",
      audio: "./assets/audio/q07.mp3",
      transcript: "환율이 오르다",
      translation: "tỷ giá tăng lên",
      answer: "환율이 오르다",
      options: ["환율이 내리다", "환전하다", "환율이 오르다", "예금하다"],
      correctIndex: 2,
      explanation: "환율이 오르다 nghĩa là tỷ giá tăng lên, trái nghĩa với 환율이 내리다 (tỷ giá giảm xuống)."
    },
    {
      id: 8,
      level: "Cấp 3 — Tỷ giá & Đổi tiền",
      audio: "./assets/audio/q08.mp3",
      transcript: "환율이 내리다",
      translation: "tỷ giá giảm xuống",
      answer: "환율이 내리다",
      options: ["환율이 오르다", "입금하다", "송금하다", "환율이 내리다"],
      correctIndex: 3,
      explanation: "환율이 내리다 nghĩa là tỷ giá giảm xuống."
    },
    {
      id: 9,
      level: "Cấp 4 — Thông tin trên sổ ngân hàng",
      audio: "./assets/audio/q09.mp3",
      transcript: "예금주",
      translation: "chủ tài khoản",
      answer: "예금주",
      options: ["예금주", "계좌 번호", "신청서", "신분증"],
      correctIndex: 0,
      explanation: "예금주 nghĩa là tên chủ tài khoản ghi trên sổ ngân hàng."
    },
    {
      id: 10,
      level: "Cấp 4 — Thông tin trên sổ ngân hàng",
      audio: "./assets/audio/q10.mp3",
      transcript: "계좌 번호",
      translation: "số tài khoản",
      answer: "계좌 번호",
      options: ["예금주", "계좌 번호", "전화번호", "우편번호"],
      correctIndex: 1,
      explanation: "계좌 번호 nghĩa là số tài khoản ngân hàng."
    },
    {
      id: 11,
      level: "Cấp 4 — Thông tin trên sổ ngân hàng",
      audio: "./assets/audio/q11.mp3",
      transcript: "도장",
      translation: "con dấu",
      answer: "도장",
      options: ["서명", "통장", "도장", "창구"],
      correctIndex: 2,
      explanation: "도장 là con dấu cá nhân, khác với 서명 (chữ ký tay)."
    },
    {
      id: 12,
      level: "Cấp 4 — Thông tin trên sổ ngân hàng",
      audio: "./assets/audio/q12.mp3",
      transcript: "서명",
      translation: "chữ ký tay",
      answer: "서명",
      options: ["도장", "수수료", "명세표", "서명"],
      correctIndex: 3,
      explanation: "서명 là chữ ký tay dùng khi làm thủ tục ngân hàng."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG (52 thẻ đơn lẻ — 1 thẻ = 1 từ, không phiên âm [...])
  vocab: [
    // Tài khoản & Quầy giao dịch (22 thẻ — Xanh dương)
    { id: "v01", kr: "은행", vi: "ngân hàng", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "창구", vi: "quầy giao dịch", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "번호표를 뽑다", vi: "rút phiếu số thứ tự", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "신청서", vi: "đơn đăng ký", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "작성하다", vi: "điền vào", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "체크 카드", vi: "thẻ ghi nợ / thẻ thanh toán", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "거주지", vi: "nơi cư trú", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "증명", vi: "chứng minh", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "모바일 뱅킹", vi: "ngân hàng di động", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "서류", vi: "giấy tờ", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "신청하다", vi: "đăng ký", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "준비하다", vi: "chuẩn bị", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "이용하다", vi: "sử dụng", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "통장", vi: "sổ ngân hàng", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "예금주", vi: "chủ tài khoản", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "계좌 번호", vi: "số tài khoản", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "도장", vi: "con dấu", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "서명", vi: "chữ ký", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "거래 날짜", vi: "ngày giao dịch", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "찾으신 금액", vi: "số tiền đã rút", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "맡기신 금액", vi: "số tiền đã gửi vào", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "남은 금액", vi: "số tiền còn lại / số dư", group: "Tài khoản & Quầy giao dịch", color: "blue", audio: "./assets/audio/v22.mp3" },

    // ATM & Nghiệp vụ ngân hàng (18 thẻ — Xanh lá)
    { id: "v23", kr: "현금 인출기", vi: "máy rút tiền tự động (ATM)", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "버튼을 누르다", vi: "bấm nút", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "입금", vi: "nạp / gửi tiền vào", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "돈을 넣다", vi: "bỏ / nạp tiền vào", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "출금", vi: "rút tiền ra", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "돈을 찾다", vi: "rút tiền ra (cụm động từ)", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "계좌 이체", vi: "chuyển khoản nội địa", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "잔액 조회", vi: "kiểm tra số dư", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "송금", vi: "chuyển tiền", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "돈을 보내다", vi: "gửi tiền (cụm động từ)", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "통장 정리", vi: "cập nhật sổ ngân hàng", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "환전하다", vi: "đổi ngoại tệ", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "달러", vi: "đô la", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "환율이 오르다", vi: "tỷ giá tăng", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "환율이 내리다", vi: "tỷ giá giảm", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "거래 내역", vi: "lịch sử giao dịch", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "외국인 등록증", vi: "thẻ đăng ký người nước ngoài", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "예금하다", vi: "gửi tiết kiệm / gửi tiền", group: "ATM & Nghiệp vụ ngân hàng", color: "green", audio: "./assets/audio/v40.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — Vàng cam)
    { id: "v41", kr: "임금", vi: "tiền lương", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "외환 거래", vi: "giao dịch ngoại hối", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "금융 서비스", vi: "dịch vụ tài chính", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "임대 계약서", vi: "hợp đồng thuê nhà", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "공과금 청구서", vi: "hóa đơn tiền điện, nước, ga", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "영업점", vi: "phòng giao dịch / chi nhánh", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "고객센터", vi: "trung tâm chăm sóc khách hàng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "인터넷전문은행", vi: "ngân hàng thuần trực tuyến", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "영업하다", vi: "mở cửa hoạt động / kinh doanh", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "수수료", vi: "phí giao dịch", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "비밀번호를 누르다", vi: "bấm mật khẩu (PIN)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "명세표", vi: "hóa đơn / biên lai giao dịch ATM", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)려고' & '-(으)면 되다' (15 thẻ — mặt trước KHÔNG gợi ý quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi đến để làm sổ ngân hàng và thẻ thanh toán. (만들다)",
      answer: "통장하고 체크 카드를 만들려고 왔어요.",
      note: "만들다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi mua quần áo để mặc vào kỳ nghỉ. (입다)",
      answer: "휴가 때 입으려고 옷을 샀어요.",
      note: "입다 có 받침 ㅂ -> + 으려고",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi mở cửa sổ để dọn dẹp phòng. (청소를 하다)",
      answer: "방 청소를 하려고 창문을 열었어요.",
      note: "하다 không có 받침 -> + 려고",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi định đi trung tâm thành phố để chơi với bạn. (놀다)",
      answer: "친구와 놀려고 시내에 갈 거예요.",
      note: "놀다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi chụp ảnh để làm thẻ căn cước. (만들다)",
      answer: "신분증을 만들려고 사진을 찍었어요.",
      note: "만들다 giữ nguyên ㄹ + 려고",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi tải ứng dụng đó để đăng ký ngân hàng di động. (신청하다)",
      answer: "모바일 뱅킹을 신청하려고 그 앱을 다운로드했어요.",
      note: "신청하다 không có 받침 -> + 려고",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi đến để đổi tiền xu sang tiền giấy. (바꾸다)",
      answer: "동전을 지폐로 바꾸려고 왔어요.",
      note: "바꾸다 không có 받침 -> + 려고",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "ryeogo",
      branchLabel: "Mục đích -(으)려고",
      prompt: "Tôi mượn sách để đọc ở nhà. (읽다)",
      answer: "집에서 읽으려고 책을 빌렸어요.",
      note: "읽다 có 받침 ㄺ -> + 으려고",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Nếu canh nhạt thì cho muối vào là được. (넣다)",
      answer: "국이 싱거우면 소금을 넣으면 돼요.",
      note: "넣다 có 받침 ㅎ -> + 으면 돼요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Nếu muốn gặp Jaya thì đến văn phòng là được. (가다)",
      answer: "자야 씨를 만나고 싶으면 사무실로 가면 돼요.",
      note: "가다 không có 받침 -> + 면 돼요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Nếu không có thẻ thanh toán thì làm là được. (만들다)",
      answer: "체크 카드가 없으면 만들면 돼요.",
      note: "만들다 giữ nguyên ㄹ + 면 돼요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Nếu không có con dấu thì ký tên là được. (서명을 하다)",
      answer: "도장이 없으면 서명을 하면 돼요.",
      note: "하다 không có 받침 -> + 면 돼요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Nếu không có thẻ người nước ngoài thì xuất trình/cho xem hộ chiếu là được. (보여 주다)",
      answer: "외국인 등록증이 없으면 여권을 보여 주면 돼요.",
      note: "주다 không có 받침 -> + 면 돼요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Nếu muốn rút tiền thì dùng máy ATM là được. (이용하다)",
      answer: "돈을 찾고 싶으면 현금 인출기를 이용하면 돼요.",
      note: "이용하다 không có 받침 -> + 면 돼요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "myeondoeda",
      branchLabel: "Hướng dẫn -(으)면 되다",
      prompt: "Ngày mai chỉ cần đến muộn nhất là 8 giờ 30 phút là được. (오다)",
      answer: "내일은 8시 30분까지 오면 돼요.",
      note: "오다 không có 받침 -> + 면 돼요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI MỤC ĐÍCH '-(으)려고' (-으려고 vs -려고 — 14 câu, 2 nút lớn)
  particles: [
    {
      id: 1,
      sentence: "통장을 만들( ? ) 은행에 왔어요.",
      hintVi: "만들다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "만들다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고 -> 만들려고."
    },
    {
      id: 2,
      sentence: "책을 읽( ? ) 도서관에 갔어요.",
      hintVi: "읽다",
      options: ["-으려고", "-려고"],
      answer: "-으려고",
      explanation: "읽다 có 받침 ㄺ -> + 으려고 -> 읽으려고."
    },
    {
      id: 3,
      sentence: "커피를 마시( ? ) 카페에 갔어요.",
      hintVi: "마시다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "마시다 không có 받침 -> + 려고 -> 마시려고."
    },
    {
      id: 4,
      sentence: "휴가 때 입( ? ) 옷을 샀어요.",
      hintVi: "입다",
      options: ["-으려고", "-려고"],
      answer: "-으려고",
      explanation: "입다 có 받침 ㅂ -> + 으려고 -> 입으려고."
    },
    {
      id: 5,
      sentence: "친구와 놀( ? ) 시내에 갈 거예요.",
      hintVi: "놀다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "놀다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고 -> 놀려고."
    },
    {
      id: 6,
      sentence: "돈을 찾( ? ) 현금 인출기에 갔어요.",
      hintVi: "찾다",
      options: ["-으려고", "-려고"],
      answer: "-으려고",
      explanation: "찾다 có 받침 ㅈ -> + 으려고 -> 찾으려고."
    },
    {
      id: 7,
      sentence: "방 청소를 하( ? ) 창문을 열었어요.",
      hintVi: "하다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "하다 không có 받침 -> + 려고 -> 하려고."
    },
    {
      id: 8,
      sentence: "동전을 지폐로 바꾸( ? ) 왔어요.",
      hintVi: "바꾸다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "바꾸다 không có 받침 -> + 려고 -> 바꾸려고."
    },
    {
      id: 9,
      sentence: "점심을 먹( ? ) 식당에 갔어요.",
      hintVi: "먹다",
      options: ["-으려고", "-려고"],
      answer: "-으려고",
      explanation: "먹다 có 받침 ㄱ -> + 으려고 -> 먹으려고."
    },
    {
      id: 10,
      sentence: "모바일 뱅킹을 신청하( ? ) 앱을 깔았어요.",
      hintVi: "신청하다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "신청하다 không có 받침 -> + 려고 -> 신청하려고."
    },
    {
      id: 11,
      sentence: "친구한테 선물로 주( ? ) 케이크를 샀어요.",
      hintVi: "주다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "주다 không có 받침 -> + 려고 -> 주려고."
    },
    {
      id: 12,
      sentence: "음악을 ( ? ) 이어폰을 샀어요.",
      hintVi: "듣다",
      options: ["-으려고", "-려고"],
      answer: "-으려고",
      explanation: "듣다 bất quy tắc ㄷ (ㄷ -> ㄹ) -> + 으려고 -> 들으려고."
    },
    {
      id: 13,
      sentence: "한국에서 살( ? ) 한국어를 배워요.",
      hintVi: "살다",
      options: ["-으려고", "-려고"],
      answer: "-려고",
      explanation: "살다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고 -> 살려고."
    },
    {
      id: 14,
      sentence: "손을 씻( ? ) 화장실에 갔어요.",
      hintVi: "씻다",
      options: ["-으려고", "-려고"],
      answer: "-으려고",
      explanation: "씻다 có 받침 ㅅ -> + 으려고 -> 씻으려고."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — giữ nguyên thứ tự ①②③④)
  reading: [
    {
      id: 1,
      prompt: "다음 단어와 관계있는 것은 무엇입니까?",
      passage: "<div style=\"text-align:center;font-size:1.4rem;font-weight:700\">은행</div>",
      options: [
        "① 소포",
        "② 통장",
        "③ 메뉴판",
        "④ 처방전"
      ],
      correctIndex: 1,
      explanation: "Từ liên quan đến 은행 (ngân hàng) là ② 통장 (sổ ngân hàng). ① 소포 (bưu kiện), ③ 메뉴판 (thực đơn), ④ 처방전 (đơn thuốc)."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 돈을 찾거나 보낼 때 ( &nbsp;&nbsp;&nbsp;&nbsp; )를 이용합니다. 카드를 넣고 버튼만 누르면 되니까 편리합니다.",
      options: [
        "① 계산기",
        "② 세탁기",
        "③ 휴대 전화",
        "④ 현금 인출기"
      ],
      correctIndex: 3,
      explanation: "Khi rút tiền hoặc gửi tiền, cho thẻ vào và bấm nút là ④ 현금 인출기 (máy rút tiền tự động ATM)."
    },
    {
      id: 3,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "고향에서 바꿔 온 한국 돈을 다 썼습니다. 월급날까지 10일이나 남아서 우리 나라 돈을 한국 돈으로 ( &nbsp;&nbsp;&nbsp;&nbsp; )을 하려고 합니다.",
      options: [
        "① 송금",
        "② 입금",
        "③ 환전",
        "④ 예금"
      ],
      correctIndex: 2,
      explanation: "Đổi tiền nước mình sang tiền Hàn Quốc là ③ 환전 (đổi ngoại tệ). ① 송금 (chuyển tiền), ② 입금 (nạp tiền), ④ 예금 (gửi tiết kiệm)."
    },
    {
      id: 4,
      prompt: "다음 통장의 내용과 같은 것을 고르십시오.",
      svgType: "bankbook",
      passage: "",
      vocab: [
        { kr: "예금주", vi: "chủ tài khoản" },
        { kr: "도장", vi: "con dấu" },
        { kr: "서명", vi: "chữ ký tay" },
        { kr: "계좌번호", vi: "số tài khoản" },
        { kr: "맡기신 금액", vi: "số tiền đã gửi vào" },
        { kr: "찾으신 금액", vi: "số tiền đã rút ra" },
        { kr: "남은 금액", vi: "số tiền còn lại / số dư" }
      ],
      options: [
        "① 예금주는 민민아웅입니다.",
        "② 이 사람은 통장에 서명을 했습니다.",
        "③ 이 사람은 돈을 한 번도 찾지 않았습니다.",
        "④ 이 사람 연락처는 067-1236-4185입니다."
      ],
      correctIndex: 0,
      explanation: "① đúng vì trên sổ ghi rõ 예금주: 민민아웅 님. ② sai (trên sổ đóng con dấu đỏ 도장, không phải chữ ký 서명), ③ sai (ngày 20250926 có rút 50,000 won), ④ sai (067-1236-4185 là số tài khoản 계좌번호, không phải số điện thoại)."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국의 은행은 평일에는 오전 9시부터 오후 4시까지 영업하지만, 공휴일이나 주말에는 문을 열지 않습니다. 그래서 직장인들은 ATM이나 스마트폰을 이용해서 은행 업무를 보는 경우가 많습니다. 최근에는 영업점이 없이 인터넷이나 모바일 앱을 통해 은행 업무를 처리하는 인터넷전문은행도 생겨서 이를 이용하는 고객이 많아지고 있습니다.",
      vocab: [
        { kr: "평일", vi: "ngày thường (thứ 2–6)" },
        { kr: "영업하다", vi: "mở cửa hoạt động" },
        { kr: "공휴일", vi: "ngày lễ" },
        { kr: "직장인", vi: "người đi làm / nhân viên" },
        { kr: "은행 업무를 보다", vi: "giải quyết giao dịch ngân hàng" },
        { kr: "영업점", vi: "phòng giao dịch / chi nhánh" },
        { kr: "인터넷전문은행", vi: "ngân hàng thuần trực tuyến" },
        { kr: "고객", vi: "khách hàng" }
      ],
      translation: "Ngân hàng ở Hàn Quốc mở cửa từ 9 giờ sáng đến 4 giờ chiều vào các ngày thường, nhưng đóng cửa vào ngày lễ và cuối tuần. Vì vậy, người đi làm thường sử dụng máy ATM hoặc điện thoại thông minh để giao dịch ngân hàng. Gần đây, ngân hàng thuần trực tuyến không có chi nhánh mà xử lý giao dịch qua internet hoặc ứng dụng di động cũng ra đời và ngày càng có nhiều khách hàng sử dụng.",
      options: [
        "① 인터넷전문은행의 영업점이 많아지고 있습니다.",
        "② 주말에 은행 업무를 보려면 4시까지 가야 합니다.",
        "③ 인터넷전문은행을 이용하는 사람은 별로 없습니다.",
        "④ 스마트폰으로 은행 업무를 보는 직장인이 많습니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng theo câu 2 đoạn văn (người đi làm thường dùng ATM hoặc smartphone để giao dịch ngân hàng). ① sai (인터넷전문은행 không có 영업점), ② sai (cuối tuần ngân hàng đóng cửa), ③ sai (lượng khách hàng sử dụng ngày càng tăng)."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 도장이 없는데 어떻게 해요?<br/>나: 괜찮아요. 서명을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 하면 돼요",
        "② 하려고 해요",
        "③ 했어요",
        "④ 하세요면"
      ],
      correctIndex: 0,
      explanation: "① đúng: 하다 không có 받침 cộng -면 돼요 -> 하면 돼요 (chỉ cần ký tên là được)."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오. (Chọn câu ĐÚNG ngữ pháp)",
      passage: "",
      options: [
        "① 통장을 만들려고 은행에 갔어요.",
        "② 통장을 만들으려고 은행에 갔어요.",
        "③ 휴가 때 입려고 옷을 샀어요.",
        "④ 책을 읽려고 도서관에 갔어요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 만들다 có 받침 ㄹ nên giữ nguyên ㄹ + 려고 -> 만들려고. ② sai (không thêm 으 sau ㄹ), ③ sai (입다 -> 입으려고), ④ sai (읽다 -> 읽으려고)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "통장의 거래 내역을 확인하고 싶으면 현금 인출기에서 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 버튼을 누르면 됩니다.",
      options: [
        "① 통장 정리",
        "② 출금",
        "③ 환전",
        "④ 송금"
      ],
      correctIndex: 0,
      explanation: "Muốn kiểm tra và cập nhật lịch sử giao dịch vào sổ ngân hàng thì bấm nút ① 통장 정리. ② 출금 (rút tiền), ③ 환전 (đổi tiền), ④ 송금 (chuyển tiền)."
    }
  ]
};
