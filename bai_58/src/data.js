const LESSON_DATA = {
  meta: {
    lessonId: "bai_58",
    titleKr: "근로기준법",
    titleVi: "Luật Tiêu chuẩn Lao động",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai58",
    pdfPath: "./assets/pdf/Dap_an_Bai_58_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE HỢP ĐỒNG & PHIẾU LƯƠNG (12 câu)
  listening: [
    {
      id: 1,
      level: "Hợp đồng lao động",
      audio: "./assets/audio/q01.mp3",
      transcript: "수습 기간",
      answer: "수습 기간",
      translation: "thời gian thử việc",
      options: ["수습 기간", "근로 계약 기간", "휴게 시간", "임금 지급일"],
      correctIndex: 0,
      explanation: "수습 기간 là thời gian thử việc, học việc (nhận 90% lương theo giáo trình)."
    },
    {
      id: 2,
      level: "Hợp đồng lao động",
      audio: "./assets/audio/q02.mp3",
      transcript: "근로 계약 기간",
      answer: "근로 계약 기간",
      translation: "thời hạn hợp đồng lao động",
      options: ["수습 기간", "근로 계약 기간", "근로 시간", "휴게 시간"],
      correctIndex: 1,
      explanation: "근로 계약 기간 là thời hạn hợp đồng lao động."
    },
    {
      id: 3,
      level: "Hợp đồng lao động",
      audio: "./assets/audio/q03.mp3",
      transcript: "휴게 시간",
      answer: "휴게 시간",
      translation: "giờ nghỉ giải lao",
      options: ["근로 시간", "수습 기간", "휴게 시간", "야간"],
      correctIndex: 2,
      explanation: "휴게 시간 là giờ nghỉ giải lao trong ngày làm việc."
    },
    {
      id: 4,
      level: "Hợp đồng lao động",
      audio: "./assets/audio/q04.mp3",
      transcript: "임금 지급일",
      answer: "임금 지급일",
      translation: "ngày trả lương",
      options: ["지급 방법", "근로 계약 기간", "업무 내용", "임금 지급일"],
      correctIndex: 3,
      explanation: "임금 지급일 là ngày trả lương hàng tháng."
    },
    {
      id: 5,
      level: "Phiếu lương",
      audio: "./assets/audio/q05.mp3",
      transcript: "기본급",
      answer: "기본급",
      translation: "lương cơ bản",
      options: ["기본급", "상여금", "식대", "실수령액"],
      correctIndex: 0,
      explanation: "기본급 là mức lương cơ bản chưa tính phụ cấp và tiền thưởng."
    },
    {
      id: 6,
      level: "Phiếu lương",
      audio: "./assets/audio/q06.mp3",
      transcript: "상여금",
      answer: "상여금",
      translation: "tiền thưởng",
      options: ["기본급", "상여금", "식대", "공제액 합계"],
      correctIndex: 1,
      explanation: "상여금 là tiền thưởng (ví dụ thưởng dịp Tết, Trung thu)."
    },
    {
      id: 7,
      level: "Phiếu lương",
      audio: "./assets/audio/q07.mp3",
      transcript: "식대",
      answer: "식대",
      translation: "tiền ăn",
      options: ["기본급", "상여금", "식대", "소득세"],
      correctIndex: 2,
      explanation: "식대 là tiền hỗ trợ ăn uống hàng tháng."
    },
    {
      id: 8,
      level: "Phiếu lương",
      audio: "./assets/audio/q08.mp3",
      transcript: "실수령액",
      answer: "실수령액",
      translation: "tiền thực nhận",
      options: ["지급액 합계", "공제액 합계", "기본급", "실수령액"],
      correctIndex: 3,
      explanation: "실수령액 là số tiền thực nhận về tay sau khi đã trừ thuế và bảo hiểm."
    },
    {
      id: 9,
      level: "Thuế & Bảo hiểm",
      audio: "./assets/audio/q09.mp3",
      transcript: "소득세",
      answer: "소득세",
      translation: "thuế thu nhập",
      options: ["소득세", "주민세", "국민연금", "건강보험"],
      correctIndex: 0,
      explanation: "소득세 là thuế thu nhập đánh trên tiền lương."
    },
    {
      id: 10,
      level: "Thuế & Bảo hiểm",
      audio: "./assets/audio/q10.mp3",
      transcript: "국민연금",
      answer: "국민연금",
      translation: "lương hưu quốc dân",
      options: ["건강보험", "국민연금", "고용보험", "소득세"],
      correctIndex: 1,
      explanation: "국민연금 là lương hưu quốc dân (trích đóng hàng tháng)."
    },
    {
      id: 11,
      level: "Thuế & Bảo hiểm",
      audio: "./assets/audio/q11.mp3",
      transcript: "건강보험",
      answer: "건강보험",
      translation: "bảo hiểm y tế",
      options: ["국민연금", "고용보험", "건강보험", "주민세"],
      correctIndex: 2,
      explanation: "건강보험 là bảo hiểm y tế."
    },
    {
      id: 12,
      level: "Thuế & Bảo hiểm",
      audio: "./assets/audio/q12.mp3",
      transcript: "고용보험",
      answer: "고용보험",
      translation: "bảo hiểm việc làm",
      options: ["건강보험", "국민연금", "소득세", "고용보험"],
      correctIndex: 3,
      explanation: "고용보험 là bảo hiểm việc làm."
    }
  ],

  // TAB 2: FLASHCARD ĐIỀU KIỆN LAO ĐỘNG, PHIẾU LƯƠNG & HỢP ĐỒNG (45 thẻ đơn lẻ)
  vocab: [
    // Điều kiện lao động (18 thẻ - blue)
    { id: "v01", group: "Điều kiện lao động", color: "blue", vi: "điều kiện lao động", kr: "근로 조건", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "Điều kiện lao động", color: "blue", vi: "thời hạn hợp đồng lao động", kr: "근로 계약 기간", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "Điều kiện lao động", color: "blue", vi: "thời gian thử việc", kr: "수습 기간", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "Điều kiện lao động", color: "blue", vi: "giờ làm việc", kr: "근로 시간", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "Điều kiện lao động", color: "blue", vi: "giờ nghỉ giải lao", kr: "휴게 시간", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "Điều kiện lao động", color: "blue", vi: "tiền lương", kr: "임금", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "Điều kiện lao động", color: "blue", vi: "ngày trả lương", kr: "임금 지급일", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "Điều kiện lao động", color: "blue", vi: "phương thức trả lương", kr: "지급 방법", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "Điều kiện lao động", color: "blue", vi: "nội dung công việc", kr: "업무 내용", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "Điều kiện lao động", color: "blue", vi: "ăn ở (chỗ ở và bữa ăn)", kr: "숙식", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "Điều kiện lao động", color: "blue", vi: "cung cấp", kr: "제공하다", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "Điều kiện lao động", color: "blue", vi: "gánh chịu, chi trả", kr: "부담하다", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "Điều kiện lao động", color: "blue", vi: "nhận được lương tháng", kr: "월급이 들어오다", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "Điều kiện lao động", color: "blue", vi: "ban đêm", kr: "야간", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "Điều kiện lao động", color: "blue", vi: "ngày nghỉ", kr: "휴일", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "Điều kiện lao động", color: "blue", vi: "tò mò, thắc mắc", kr: "궁금하다", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "Điều kiện lao động", color: "blue", vi: "cơ bản", kr: "기본", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "Điều kiện lao động", color: "blue", vi: "phụ cấp", kr: "수당", audio: "./assets/audio/v18.mp3" },

    // Phiếu lương (15 thẻ - green)
    { id: "v19", group: "Phiếu lương", color: "green", vi: "lương cơ bản", kr: "기본급", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "Phiếu lương", color: "green", vi: "phụ cấp làm thêm giờ", kr: "연장 근로 수당", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "Phiếu lương", color: "green", vi: "phụ cấp làm đêm", kr: "야간 근로 수당", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "Phiếu lương", color: "green", vi: "phụ cấp làm ngày nghỉ", kr: "휴일 근로 수당", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "Phiếu lương", color: "green", vi: "tiền ăn", kr: "식대", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "Phiếu lương", color: "green", vi: "tiền thưởng", kr: "상여금", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "Phiếu lương", color: "green", vi: "tổng số tiền được trả", kr: "지급액 합계", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "Phiếu lương", color: "green", vi: "thuế thu nhập", kr: "소득세", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "Phiếu lương", color: "green", vi: "thuế cư trú", kr: "주민세", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "Phiếu lương", color: "green", vi: "lương hưu quốc dân", kr: "국민연금", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "Phiếu lương", color: "green", vi: "bảo hiểm y tế", kr: "건강보험", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "Phiếu lương", color: "green", vi: "bảo hiểm việc làm", kr: "고용보험", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "Phiếu lương", color: "green", vi: "hoàn thuế cuối năm", kr: "연말정산 환급", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "Phiếu lương", color: "green", vi: "tổng tiền khấu trừ", kr: "공제액 합계", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "Phiếu lương", color: "green", vi: "tiền thực nhận", kr: "실수령액", audio: "./assets/audio/v33.mp3" },

    // Hợp đồng & Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v34", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "Luật Tiêu chuẩn Lao động", kr: "근로기준법", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "hợp đồng lao động tiêu chuẩn", kr: "표준근로계약서", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "giờ làm việc theo luật định", kr: "법정 근로 시간", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "làm việc ngoài giờ (tăng ca)", kr: "시간 외 근로", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "tiền lương thông thường", kr: "통상 임금", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "khoản tiền tự chi trả", kr: "부담액", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "gia hạn hợp đồng", kr: "계약을 연장하다", audio: "./assets/audio/v40.mp3" },
    { id: "v41", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "phụ cấp cố định", kr: "고정적 수당", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "tiền hoàn thuế cuối năm", kr: "연말정산 환급금", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "ngày lễ quốc gia", kr: "공휴일", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "ký tên", kr: "서명하다", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "Hợp đồng & Từ vựng EPS bổ sung", color: "orange", vi: "tiền phạt", kr: "벌금", audio: "./assets/audio/v45.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '뿐만 아니라' & '-(으)면 좋겠다' (15 thẻ)
  grammar: [
    {
      id: "g01",
      tag: "뿐만 아니라",
      prompt: "Khi viết hợp đồng lao động chuẩn cần kiểm tra kỹ không chỉ tiền lương mà cả nội dung công việc. (임금)",
      answer: "표준근로계약서를 쓸 때 임금뿐만 아니라 업무 내용도 잘 확인해야 돼요.",
      note: "Danh từ + 뿐만 아니라",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      tag: "-(으)ㄹ 뿐만 아니라",
      prompt: "Ký túc xá công ty tôi không chỉ cơ sở vật chất tốt mà còn sạch sẽ. (좋다)",
      answer: "우리 회사 기숙사는 시설이 좋을 뿐만 아니라 깨끗해요.",
      note: "Tính từ có 받침 -> 좋을 뿐만 아니라",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      tag: "뿐만 아니라",
      prompt: "Khi nhiều việc thì không chỉ giờ làm cơ bản mà có thể làm cả ban đêm hay ngày nghỉ. (근로 시간)",
      answer: "일이 많을 때는 기본 근로 시간뿐만 아니라 야간이나 휴일에도 일할 수 있어요.",
      note: "Danh từ + 뿐만 아니라",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      tag: "뿐만 아니라",
      prompt: "Công ty cung cấp cho nhân viên không chỉ ký túc xá mà cả bữa trưa. (기숙사)",
      answer: "회사에서 직원들에게 기숙사뿐만 아니라 점심 식사도 제공해 준다고 해요.",
      note: "Danh từ + 뿐만 아니라",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      tag: "뿐만 아니라",
      prompt: "Trong khóa đào tạo trước xuất cảnh, chúng tôi học không chỉ tiếng Hàn mà cả an toàn lao động. (한국어 교육)",
      answer: "사전 취업 교육에서 한국어 교육뿐만 아니라 산업안전 교육도 받아요.",
      note: "Danh từ + 뿐만 아니라",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      tag: "뿐만 아니라",
      prompt: "Không chỉ đồng nghiệp mà cả cấp trên cũng quý anh Agung. (동료들)",
      answer: "동료들뿐만 아니라 상사들도 아궁 씨를 좋아해요.",
      note: "Danh từ + 뿐만 아니라",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      tag: "뿐만 아니라",
      prompt: "Để làm việc theo chế độ EPS cần thi không chỉ tiếng Hàn mà cả bài thi tay nghề. (한국어능력시험)",
      answer: "고용허가제로 취업하기 위해서는 한국어능력시험뿐만 아니라 기능 시험도 봐야 돼요.",
      note: "Danh từ + 뿐만 아니라",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      tag: "-(으)면 좋겠다",
      prompt: "Mong rằng cuối tuần này không phải làm việc ngày nghỉ. (없다)",
      answer: "이번 주말에는 휴일 근무가 없으면 좋겠어요.",
      note: "Có 받침 -> -으면 좋겠어요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      tag: "-(으)면 좋겠다",
      prompt: "Ước gì tôi được xin vào làm công ty Hàn Quốc. (취업하다)",
      answer: "한국 회사에 취업하면 좋겠어요.",
      note: "Không 받침 -> -면 좋겠어요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      tag: "-(으)면 좋겠다",
      prompt: "Tôi mong kiếm được thật nhiều tiền. (벌다)",
      answer: "저는 돈을 많이 벌면 좋겠어요.",
      note: "받침 ㄹ -> 벌면 좋겠어요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      tag: "-(으)면 좋겠다",
      prompt: "Tiền sinh hoạt hết rồi, mong ngày lãnh lương đến nhanh. (오다)",
      answer: "생활비가 떨어졌어요. 월급날이 빨리 오면 좋겠어요.",
      note: "Không 받침 -> 오면 좋겠어요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      tag: "-(으)면 좋겠다",
      prompt: "Tháng sau có kỳ thi EPS-TOPIK, mong là sẽ thi đậu. (합격하다)",
      answer: "다음 달에 한국어능력시험이 있어요. 시험에 합격하면 좋겠어요.",
      note: "Không 받침 -> 합격하면 좋겠어요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      tag: "-(으)면 좋겠다",
      prompt: "Nhà xa công ty bất tiện quá, ước gì nhà gần công ty hơn. (가깝다)",
      answer: "집이 회사에서 멀어서 불편해요. 집이 회사에서 가까우면 좋겠어요.",
      note: "Bất quy tắc ㅂ -> 가까우면 좋겠어요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      tag: "-(으)면 좋겠다",
      prompt: "Tuần này phải đổ bê tông, mong trời quang đãng. (맑다)",
      answer: "이번 주에 콘크리트 타설 작업을 해야 돼요. 날씨가 맑으면 좋겠어요.",
      note: "Có 받침 -> 맑으면 좋겠어요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      tag: "-(으)면 좋겠다",
      prompt: "Giám đốc bị ốm, mong giám đốc mau khỏe lại. (건강해지다)",
      answer: "사장님이 편찮으세요. 사장님이 건강해지시면 좋겠어요.",
      note: "Không 받침 -> -면 좋겠어요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '뿐만 아니라' vs '-(으)ㄹ 뿐만 아니라' vs '-(으)면 좋겠다' (14 câu, 3 nút lớn)
  particles: [
    {
      id: 1,
      sentence: "임금( ? ) 업무 내용도 잘 확인해야 돼요. [임금]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "뿐만 아니라",
      explanation: "[임금 - danh từ] Danh từ -> 임금뿐만 아니라."
    },
    {
      id: 2,
      sentence: "우리 회사 기숙사는 시설이 좋( ? ) 깨끗해요. [좋다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)ㄹ 뿐만 아니라",
      explanation: "[좋다 - tính từ] Tính từ -> 좋을 뿐만 아니라."
    },
    {
      id: 3,
      sentence: "이번 주말에는 휴일 근무가 없( ? ). [없다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)면 좋겠다",
      explanation: "[없다 - mong ước] Mong ước -> 없으면 좋겠어요."
    },
    {
      id: 4,
      sentence: "일이 많아서 야간 근무( ? ) 휴일 근무도 해야 돼요. [야간 근무]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "뿐만 아니라",
      explanation: "[야간 근무 - danh từ] Danh từ -> 야간 근무뿐만 아니라."
    },
    {
      id: 5,
      sentence: "월급날이 빨리 오( ? ). [오다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)면 좋겠다",
      explanation: "[오다 - mong ước] Mong ước -> 오면 좋겠어요."
    },
    {
      id: 6,
      sentence: "작업장이 냄새가 심하( ? ) 시끄러워요. [심하다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)ㄹ 뿐만 아니라",
      explanation: "[심하다 - tính từ] Tính từ -> 심할 뿐만 아니라."
    },
    {
      id: 7,
      sentence: "회사에서 기숙사( ? ) 점심 식사도 제공해 줘요. [기숙사]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "뿐만 아니라",
      explanation: "[기숙사 - danh từ] Danh từ -> 기숙사뿐만 아니라."
    },
    {
      id: 8,
      sentence: "다음 달 시험에 꼭 합격하( ? ). [합격하다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)면 좋겠다",
      explanation: "[합격하다 - mong ước] Mong ước -> 합격하면 좋겠어요."
    },
    {
      id: 9,
      sentence: "동료들( ? ) 상사들도 아궁 씨를 좋아해요. [동료들]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "뿐만 아니라",
      explanation: "[동료들 - danh từ] Danh từ -> 동료들뿐만 아니라."
    },
    {
      id: 10,
      sentence: "한국어가 어렵( ? ) 재미있어요. [어렵다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)ㄹ 뿐만 아니라",
      explanation: "[어렵다 - tính từ] Bất quy tắc ㅂ -> 어려울 뿐만 아니라."
    },
    {
      id: 11,
      sentence: "집이 회사에서 가깝( ? ). [가깝다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)면 좋겠다",
      explanation: "[가깝다 - mong ước] Bất quy tắc ㅂ -> 가까우면 좋겠어요."
    },
    {
      id: 12,
      sentence: "사전 취업 교육에서 한국어 교육( ? ) 산업안전 교육도 받아요. [한국어 교육]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "뿐만 아니라",
      explanation: "[한국어 교육 - danh từ] Danh từ -> 한국어 교육뿐만 아니라."
    },
    {
      id: 13,
      sentence: "항상 월급이 많이 들어오( ? ). [들어오다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)면 좋겠다",
      explanation: "[들어오다 - mong ước] Mong ước -> 들어오면 좋겠어요."
    },
    {
      id: 14,
      sentence: "마두 씨는 일을 잘하( ? ) 성격도 좋아요. [잘하다]",
      options: ["뿐만 아니라", "-(으)ㄹ 뿐만 아니라", "-(으)면 좋겠다"],
      answer: "-(으)ㄹ 뿐만 아니라",
      explanation: "[잘하다 - động từ] Động từ -> 잘할 뿐만 아니라."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "수당과 상여금이 공제돼요.",
        "고향으로 돈을 더 받았어요.",
        "오늘 회사와 계약을 설치해요.",
        "이번 달에 월급이 더 들어왔어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng: 이번 달에 월급이 더 들어왔어요 (tháng này nhận được nhiều lương hơn). (① phụ cấp và tiền thưởng là khoản cộng, không phải khấu trừ; ② phải dùng gửi tiền 보내다; ③ ký hợp đồng dùng 체결하다/쓰다)."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "세 달 동안 (          )을 갖기로 했습니다. 그동안 일을 배우면서 회사에 적응할 수 있을 것 같습니다.",
      options: [
        "모집 기간",
        "수습 기간",
        "휴게 시간",
        "근로 시간"
      ],
      correctIndex: 1,
      explanation: "Trong 3 tháng vừa học việc vừa thích nghi với công ty (일을 배우면서 회사에 적응하다) -> ② 수습 기간 (thời gian thử việc)."
    },
    {
      id: 3,
      prompt: "다음 급여 명세서에 대한 설명으로 맞는 것을 고르십시오.",
      payslipBox:
        "<div class='payslip-title'>급여 명세서</div>" +
        "<table class='payslip-table'>" +
        "<tr><th>성명</th><td>마두</td><th>부서</th><td>생산부</td></tr>" +
        "<tr><th>은행</th><td>한국은행</td><th>계좌 번호</th><td>123-4567-89890</td></tr>" +
        "</table>" +
        "<div class='payslip-grid'>" +
        "<table class='payslip-table'>" +
        "<thead><tr><th colspan='2' class='payslip-sec'>지급 내역</th></tr></thead>" +
        "<tbody>" +
        "<tr><td>기본급</td><td class='num'>2,060,740</td></tr>" +
        "<tr><td>휴일 근로 수당</td><td class='num'>179,640</td></tr>" +
        "<tr><td>야간 근로 수당</td><td class='num'>266,220</td></tr>" +
        "<tr><td>상여금</td><td class='num'>100,000</td></tr>" +
        "<tr><td>식비</td><td class='num'>&nbsp;</td></tr>" +
        "<tr class='payslip-total'><td>지급액 합계</td><td class='num'>2,606,600</td></tr>" +
        "</tbody></table>" +
        "<table class='payslip-table'>" +
        "<thead><tr><th colspan='2' class='payslip-sec'>공제 내역</th></tr></thead>" +
        "<tbody>" +
        "<tr><td>소득세</td><td class='num'>21,450</td></tr>" +
        "<tr><td>주민세</td><td class='num'>2,140</td></tr>" +
        "<tr><td>국민연금</td><td class='num'>92,730</td></tr>" +
        "<tr><td>건강보험</td><td class='num'>73,050</td></tr>" +
        "<tr><td>고용보험</td><td class='num'>18,540</td></tr>" +
        "<tr class='payslip-total'><td>공제액 합계</td><td class='num'>207,910</td></tr>" +
        "</tbody></table>" +
        "</div>",
      options: [
        "마두 씨의 표준근로계약서입니다.",
        "마두 씨는 고용보험에 가입하지 않았습니다.",
        "마두 씨의 이번 달 월급은 207,910원입니다.",
        "마두 씨는 법정 근로 시간 외에 일을 했습니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng: trong bảng lương có 휴일 근로 수당 (179,640) và 야간 근로 수당 (266,220) nên anh Madu đã làm ngoài giờ quy định. (① đây là 급여 명세서, không phải hợp đồng; ② có khấu trừ 고용보험 18,540; ③ 207,910 là tổng tiền khấu trừ 공제액 합계).",
      vocab: [
        { kr: "급여 명세서", vi: "phiếu lương" },
        { kr: "지급 내역", vi: "chi tiết khoản chi trả" },
        { kr: "공제 내역", vi: "chi tiết khoản khấu trừ" },
        { kr: "법정 근로 시간", vi: "giờ làm việc theo luật định" }
      ],
      translation: "Phiếu lương\n• Họ tên: Madu | Bộ phận: Sản xuất | Ngân hàng: Hanguk | Số TK: 123-4567-89890\n• Khoản chi trả: Lương cơ bản 2,060,740 | Phụ cấp ngày nghỉ 179,640 | Phụ cấp làm đêm 266,220 | Tiền thưởng 100,000 | Tiền ăn: (để trống) | Tổng chi trả: 2,606,600\n• Khoản khấu trừ: Thuế thu nhập 21,450 | Thuế cư trú 2,140 | Lương hưu quốc dân 92,730 | Bảo hiểm y tế 73,050 | Bảo hiểm việc làm 18,540 | Tổng khấu trừ: 207,910"
    },
    {
      id: 4,
      prompt: "다음 설명에 해당하는 것은 무엇입니까?",
      quoteBox: "기본급이나 수당과 같이 근로자들이 일을 하거나 서비스를 제공한 대가로 받는 돈입니다.",
      options: [
        "벌금",
        "임금",
        "세금",
        "연금"
      ],
      correctIndex: 1,
      explanation: "Tiền mà người lao động nhận được do làm việc hoặc cung cấp dịch vụ (lương cơ bản, phụ cấp...) -> ② 임금 (tiền lương)."
    },
    {
      id: 5,
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "표준근로계약서의 근로 시간은 1일 평균 근로 시간과 평균 시간 외 근로 시간으로 나누어 표시합니다. 그러나 농업, 축산업, 어업 분야의 경우에는 월 근로 시간으로 표시할 수 있습니다. 임금은 월 통상 임금을 적되 기본급, 고정적 수당, 상여금의 세부 내역을 포함해야 합니다. 임금 지급일을 적어야 하고, 임금을 직접 지급할지 통장으로 입금할지도 적어야 합니다.",
      options: [
        "1일 평균 근로 시간을 적지 않습니다.",
        "임금의 지급 방법은 포함되지 않습니다.",
        "업종과 상관없이 월 평균 근로 시간을 적습니다.",
        "기본급, 수당, 상여금의 세부 금액이 명시되어 있습니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng: phải ghi rõ chi tiết 기본급, 고정적 수당, 상여금. (① có ghi 1일 평균 근로 시간; ② có ghi trả trực tiếp hay chuyển khoản; ③ chỉ ngành nông nghiệp, chăn nuôi, ngư nghiệp mới có thể ghi theo giờ làm tháng).",
      vocab: [
        { kr: "표준근로계약서", vi: "hợp đồng lao động tiêu chuẩn" },
        { kr: "시간 외 근로", vi: "làm việc ngoài giờ" },
        { kr: "통상 임금", vi: "tiền lương thông thường" },
        { kr: "고정적 수당", vi: "phụ cấp cố định" },
        { kr: "세부 내역", vi: "chi tiết từng mục" }
      ],
      translation: "Giờ làm việc trong hợp đồng lao động tiêu chuẩn được chia thành giờ làm trung bình mỗi ngày và giờ làm thêm trung bình. Tuy nhiên, đối với lĩnh vực nông nghiệp, chăn nuôi và ngư nghiệp thì có thể ghi theo giờ làm hàng tháng. Tiền lương ghi mức lương thông thường hàng tháng nhưng phải bao gồm chi tiết lương cơ bản, phụ cấp cố định và tiền thưởng. Phải ghi ngày trả lương và cả việc trả trực tiếp hay chuyển khoản vào tài khoản ngân hàng."
    },
    {
      id: 6,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "근로 조건뿐만 아니라 업무 내용도 중요해요.",
        "근로 조건을 뿐만 아니라 업무 내용도 중요해요.",
        "주말에 날씨가 맑으면 싶다.",
        "기숙사 시설이 좋뿐만 아니라 깨끗해요."
      ],
      correctIndex: 0,
      explanation: "① đúng: danh từ 근로 조건 gắn trực tiếp 뿐만 아니라. (② thừa 을; ③ phải là 맑으면 좋겠다; ④ tính từ 좋다 phải là 좋을 뿐만 아니라)."
    },
    {
      id: 7,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "지급액 합계에서 세금과 보험 등 (          )을/를 빼면 실수령액이 됩니다.",
      options: [
        "공제액",
        "상여금",
        "기본급",
        "식대"
      ],
      correctIndex: 0,
      explanation: "Tổng tiền chi trả trừ đi thuế, bảo hiểm... tức là khoản khấu trừ -> ① 공제액."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "이번 설날에는 고향에 돌아가서 가족을 만나(          ).",
      options: [
        "면 좋겠어요",
        "뿐만 아니라",
        "는 줄 몰랐어요",
        "자마자"
      ],
      correctIndex: 0,
      explanation: "Diễn tả mong ước dịp Tết này được về quê gặp gia đình -> ① 면 좋겠어요."
    }
  ]
};
