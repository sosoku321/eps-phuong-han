const LESSON_DATA = {
  meta: {
    lessonNumber: 21,
    titleKr: "병원",
    titleVi: "Bệnh viện",
    pdfPath: "./assets/pdf/Dap_an_Bai_21_EPS.pdf",
    mqttTopicBase: "eps-phuong-han/bai21"
  },

  // TAB 1: LUYỆN NGHE BỆNH VIỆN & BỘ PHẬN CƠ THỂ (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Khám chữa bệnh",
      audio: "./assets/audio/q01.mp3",
      transcript: "진료를 받다",
      translation: "được bác sĩ khám bệnh",
      answer: "진료를 받다",
      options: ["진료를 받다", "치료를 받다", "수술을 받다", "처방을 받다"],
      correctIndex: 0,
      explanation: "진료를 받다 nghĩa là được bác sĩ khám bệnh, khác với 치료를 받다 (được điều trị)."
    },
    {
      id: 2,
      level: "Cấp 1 — Khám chữa bệnh",
      audio: "./assets/audio/q02.mp3",
      transcript: "치료를 받다",
      translation: "được điều trị",
      answer: "치료를 받다",
      options: ["진료를 받다", "치료를 받다", "주사를 맞다", "처방을 받다"],
      correctIndex: 1,
      explanation: "치료를 받다 nghĩa là được điều trị vết thương/bệnh."
    },
    {
      id: 3,
      level: "Cấp 1 — Khám chữa bệnh",
      audio: "./assets/audio/q03.mp3",
      transcript: "주사를 맞다",
      translation: "được/bị tiêm thuốc",
      answer: "주사를 맞다",
      options: ["주사를 놓다", "수술을 받다", "주사를 맞다", "체온을 재다"],
      correctIndex: 2,
      explanation: "주사를 맞다 nghĩa là được/bị tiêm thuốc (phía bệnh nhân)."
    },
    {
      id: 4,
      level: "Cấp 1 — Khám chữa bệnh",
      audio: "./assets/audio/q04.mp3",
      transcript: "수술을 받다",
      translation: "được phẫu thuật/mổ",
      answer: "수술을 받다",
      options: ["진료를 받다", "주사를 맞다", "엑스레이를 찍다", "수술을 받다"],
      correctIndex: 3,
      explanation: "수술을 받다 là được phẫu thuật/mổ."
    },
    {
      id: 5,
      level: "Cấp 2 — Giấy tờ bệnh viện",
      audio: "./assets/audio/q05.mp3",
      transcript: "처방전",
      translation: "đơn thuốc",
      answer: "처방전",
      options: ["처방전", "신분증", "건강보험증", "진료 의뢰서"],
      correctIndex: 0,
      explanation: "처방전 là đơn thuốc do bác sĩ kê để ra hiệu thuốc mua thuốc."
    },
    {
      id: 6,
      level: "Cấp 2 — Giấy tờ bệnh viện",
      audio: "./assets/audio/q06.mp3",
      transcript: "신분증",
      translation: "giấy tờ tùy thân / thẻ căn cước",
      answer: "신분증",
      options: ["처방전", "신분증", "전화번호", "보호자"],
      correctIndex: 1,
      explanation: "신분증 là giấy tờ tùy thân / thẻ căn cước."
    },
    {
      id: 7,
      level: "Cấp 3 — Bộ phận cơ thể",
      audio: "./assets/audio/q07.mp3",
      transcript: "손목",
      translation: "cổ tay",
      answer: "손목",
      options: ["발목", "손가락", "손목", "무릎"],
      correctIndex: 2,
      explanation: "손목 nghĩa là cổ tay (손 = tay, 목 = cổ), khác với 발목 (cổ chân)."
    },
    {
      id: 8,
      level: "Cấp 3 — Bộ phận cơ thể",
      audio: "./assets/audio/q08.mp3",
      transcript: "발목",
      translation: "cổ chân",
      answer: "발목",
      options: ["손목", "다리", "발", "발목"],
      correctIndex: 3,
      explanation: "발목 nghĩa là cổ chân (발 = chân, 목 = cổ)."
    },
    {
      id: 9,
      level: "Cấp 3 — Bộ phận cơ thể",
      audio: "./assets/audio/q09.mp3",
      transcript: "허리",
      translation: "thắt lưng",
      answer: "허리",
      options: ["허리", "다리", "머리", "어깨"],
      correctIndex: 0,
      explanation: "허리 nghĩa là thắt lưng, khác với 다리 (chân) và 머리 (đầu)."
    },
    {
      id: 10,
      level: "Cấp 3 — Bộ phận cơ thể",
      audio: "./assets/audio/q10.mp3",
      transcript: "다리",
      translation: "cẳng chân",
      answer: "다리",
      options: ["허리", "다리", "머리", "팔"],
      correctIndex: 1,
      explanation: "다리 nghĩa là cẳng chân."
    },
    {
      id: 11,
      level: "Cấp 3 — Bộ phận cơ thể",
      audio: "./assets/audio/q11.mp3",
      transcript: "이",
      translation: "răng",
      answer: "이",
      options: ["귀", "눈", "이", "입"],
      correctIndex: 2,
      explanation: "이 nghĩa là răng, khác với 귀 (tai)."
    },
    {
      id: 12,
      level: "Cấp 3 — Bộ phận cơ thể",
      audio: "./assets/audio/q12.mp3",
      transcript: "귀",
      translation: "tai",
      answer: "귀",
      options: ["이", "코", "눈", "귀"],
      correctIndex: 3,
      explanation: "귀 nghĩa là tai."
    }
  ],

  // TAB 2: FLASHCARD BỆNH VIỆN, CƠ THỂ, TRIỆU CHỨNG & TỪ VỰNG EPS (63 thẻ: 1 thẻ = 1 từ)
  vocab: [
    // Đăng ký & Khám chữa bệnh (23 thẻ) — Xanh dương
    { id: "v01", korean: "접수를 하다", meaning: "làm thủ tục đăng ký", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "기다리다", meaning: "chờ đợi", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "체온을 재다", meaning: "đo thân nhiệt", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "엑스레이를 찍다", meaning: "chụp X-quang", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "약", meaning: "thuốc", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "처방전", meaning: "đơn thuốc", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "신분증", meaning: "giấy tờ tùy thân / thẻ căn cước", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "진료를 하다", meaning: "khám bệnh (bác sĩ)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "진료를 받다", meaning: "được khám bệnh (bệnh nhân)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "치료를 하다", meaning: "điều trị (bác sĩ)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "치료를 받다", meaning: "được điều trị (bệnh nhân)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "주사를 놓다", meaning: "tiêm thuốc (bác sĩ/y tá)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v12.mp3" },
    { id: "v13", korean: "주사를 맞다", meaning: "được/bị tiêm thuốc (bệnh nhân)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "수술을 하다", meaning: "phẫu thuật (bác sĩ)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v14.mp3" },
    { id: "v15", korean: "수술을 받다", meaning: "được phẫu thuật (bệnh nhân)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "처방을 하다", meaning: "kê đơn thuốc (bác sĩ)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "처방을 받다", meaning: "nhận đơn thuốc (bệnh nhân)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v17.mp3" },
    { id: "v18", korean: "저희", meaning: "chúng tôi (khiêm nhường)", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v18.mp3" },
    { id: "v19", korean: "처음", meaning: "lần đầu", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v19.mp3" },
    { id: "v20", korean: "전화번호", meaning: "số điện thoại", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "보호자", meaning: "người bảo hộ", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "진료실", meaning: "phòng khám", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "부르다", meaning: "gọi", group: "blue", groupLabel: "Đăng ký & Khám chữa bệnh", audio: "./assets/audio/v23.mp3" },

    // Cơ thể & Triệu chứng (28 thẻ) — Xanh lá
    { id: "v24", korean: "머리", meaning: "đầu", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v24.mp3" },
    { id: "v25", korean: "얼굴", meaning: "mặt", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "눈", meaning: "mắt", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "귀", meaning: "tai", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "코", meaning: "mũi", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "입", meaning: "miệng", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "이", meaning: "răng", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "가슴", meaning: "ngực", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "어깨", meaning: "vai", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "팔", meaning: "cánh tay", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v33.mp3" },
    { id: "v34", korean: "손", meaning: "bàn tay", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "손목", meaning: "cổ tay", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v35.mp3" },
    { id: "v36", korean: "손가락", meaning: "ngón tay", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v36.mp3" },
    { id: "v37", korean: "허리", meaning: "thắt lưng", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v37.mp3" },
    { id: "v38", korean: "배", meaning: "bụng", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v38.mp3" },
    { id: "v39", korean: "몸", meaning: "cơ thể", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v39.mp3" },
    { id: "v40", korean: "다리", meaning: "chân", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v40.mp3" },
    { id: "v41", korean: "무릎", meaning: "đầu gối", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v41.mp3" },
    { id: "v42", korean: "발목", meaning: "cổ chân", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v42.mp3" },
    { id: "v43", korean: "발", meaning: "bàn chân", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v43.mp3" },
    { id: "v44", korean: "감기에 걸리다", meaning: "bị cảm lạnh", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v44.mp3" },
    { id: "v45", korean: "머리가 아프다", meaning: "đau đầu", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v45.mp3" },
    { id: "v46", korean: "배가 아프다", meaning: "đau bụng", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v46.mp3" },
    { id: "v47", korean: "다리를 다치다", meaning: "bị thương ở chân", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v47.mp3" },
    { id: "v48", korean: "눈병이 나다", meaning: "bị đau mắt", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v48.mp3" },
    { id: "v49", korean: "환자", meaning: "bệnh nhân", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v49.mp3" },
    { id: "v50", korean: "운전하다", meaning: "lái xe", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v50.mp3" },
    { id: "v51", korean: "차다", meaning: "lạnh (đồ uống, nước...)", group: "green", groupLabel: "Cơ thể & Triệu chứng", audio: "./assets/audio/v51.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ) — Vàng cam
    { id: "v52", korean: "내과", meaning: "khoa nội", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v52.mp3" },
    { id: "v53", korean: "정형외과", meaning: "khoa chỉnh hình / xương khớp", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v53.mp3" },
    { id: "v54", korean: "치과", meaning: "khoa răng / nha khoa", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v54.mp3" },
    { id: "v55", korean: "안과", meaning: "khoa mắt", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v55.mp3" },
    { id: "v56", korean: "이비인후과", meaning: "khoa tai mũi họng", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v56.mp3" },
    { id: "v57", korean: "피부과", meaning: "khoa da liễu", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v57.mp3" },
    { id: "v58", korean: "산부인과", meaning: "khoa sản phụ khoa", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v58.mp3" },
    { id: "v59", korean: "소아청소년과", meaning: "khoa nhi", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v59.mp3" },
    { id: "v60", korean: "한의원", meaning: "phòng khám Đông y", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v60.mp3" },
    { id: "v61", korean: "진료 의뢰서", meaning: "giấy chuyển viện", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v61.mp3" },
    { id: "v62", korean: "건강보험증", meaning: "thẻ bảo hiểm y tế", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v62.mp3" },
    { id: "v63", korean: "보건소", meaning: "trạm y tế địa phương", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v63.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)면' & '-지 마세요' (15 thẻ)
  // Mặt trước tuyệt đối KHÔNG ghi chú thích quy tắc ngữ pháp
  grammar: [
    { id: "g01", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu có thời gian thì đá bóng ở công viên. (있다)", korean: "시간이 있으면 공원에서 축구해요.", note: "있다 có 받침 -> + 으면", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu nhận lương thì tôi sẽ khao bữa tối. (받다)", korean: "월급을 받으면 제가 저녁을 살게요.", note: "받다 có 받침 ㄷ -> + 으면", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu đến văn phòng thì hãy gọi điện cho tôi. (도착하다)", korean: "사무실에 도착하면 전화해 주세요.", note: "도착하다 không có 받침 -> + 면", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu gió thổi nhiều thì hãy đóng cửa lại. (불다)", korean: "바람이 많이 불면 문을 닫으세요.", note: "불다 có 받침 ㄹ -> giữ nguyên ㄹ + 면", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu biết số điện thoại Aziza thì cho tôi biết nhé. (알다)", korean: "아지자 씨 전화번호를 알면 가르쳐 주세요.", note: "알다 có 받침 ㄹ -> giữ nguyên ㄹ + 면", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu sống ở ký túc xá thì tiện lợi. (살다)", korean: "기숙사에 살면 편해요.", note: "살다 có 받침 ㄹ -> giữ nguyên ㄹ + 면", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu trời nóng thì hãy mở cửa sổ. (덥다)", korean: "더우면 창문을 여세요.", note: "덥다 bất quy tắc ㅂ đổi thành 우 -> 더우면", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "myeon", branchColor: "blue", branchLabel: "Điều kiện -(으)면", promptVi: "Nếu mệt nhiều thì hãy nghỉ ngơi một chút. (피곤하다)", korean: "많이 피곤하면 좀 쉬세요.", note: "피곤하다 không có 받침 -> + 면", audio: "./assets/audio/g08.mp3" },

    { id: "g09", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Đừng ngồi ở đây. (앉다)", korean: "여기에 앉지 마세요.", note: "Gắn -지 마세요 trực tiếp sau gốc động từ", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Đừng đi giày vào trong phòng. (들어가다)", korean: "신발을 신고 방에 들어가지 마세요.", note: "Gắn -지 마세요 trực tiếp sau gốc động từ", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Nếu tuyết rơi nhiều thì đừng đi leo núi. (등산하다)", korean: "눈이 많이 오면 등산하지 마세요.", note: "Kết hợp -(으)면 với -지 마세요", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Nếu đau họng thì đừng nói nhiều. (말을 많이 하다)", korean: "목이 아프면 말을 많이 하지 마세요.", note: "Kết hợp -(으)면 với -지 마세요", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Nếu đau bụng thì đừng ăn đồ cay. (먹다)", korean: "배가 아프면 매운 음식을 먹지 마세요.", note: "Gắn -지 마세요 sau gốc 먹다", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Nếu đau mắt thì đừng xem tivi. (보다)", korean: "눈이 아프면 텔레비전을 보지 마세요.", note: "Gắn -지 마세요 sau gốc 보다", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "jimaseyo", branchColor: "green", branchLabel: "Cấm đoán -지 마세요", promptVi: "Nếu hôm nay đã uống rượu rồi thì đừng lái xe. (운전하다)", korean: "오늘 술을 마셨으면 운전하지 마세요.", note: "Quá khứ 마셨- + -으면 -> 마셨으면; gắn -지 마세요 sau gốc 운전하다", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)면' (-으면 vs -면) (14 câu)
  particles: [
    { id: 1, sentence: "시간이 있( ? ) 공원에서 축구해요.", hintVi: "있다", options: ["-으면", "-면"], answer: "-으면", explanation: "있다 có 받침 ㅆ -> 있으면" },
    { id: 2, sentence: "월급을 받( ? ) 제가 저녁을 살게요.", hintVi: "받다", options: ["-으면", "-면"], answer: "-으면", explanation: "받다 có 받침 ㄷ -> 받으면" },
    { id: 3, sentence: "기숙사에 살( ? ) 편해요.", hintVi: "살다", options: ["-으면", "-면"], answer: "-면", explanation: "살다 có 받침 ㄹ -> 살면" },
    { id: 4, sentence: "많이 아프( ? ) 병원에 가세요.", hintVi: "아프다", options: ["-으면", "-면"], answer: "-면", explanation: "아프다 không có 받침 -> 아프면" },
    { id: 5, sentence: "바람이 많이 불( ? ) 문을 닫으세요.", hintVi: "불다", options: ["-으면", "-면"], answer: "-면", explanation: "불다 có 받침 ㄹ -> 불면" },
    { id: 6, sentence: "사무실에 도착하( ? ) 전화해 주세요.", hintVi: "도착하다", options: ["-으면", "-면"], answer: "-면", explanation: "도착하다 không có 받침 -> 도착하면" },
    { id: 7, sentence: "밥을 먹( ? ) 약을 드세요.", hintVi: "먹다", options: ["-으면", "-면"], answer: "-으면", explanation: "먹다 có 받침 ㄱ -> 먹으면" },
    { id: 8, sentence: "전화번호를 알( ? ) 가르쳐 주세요.", hintVi: "알다", options: ["-으면", "-면"], answer: "-면", explanation: "알다 có 받침 ㄹ -> 알면" },
    { id: 9, sentence: "신분증이 없( ? ) 접수를 못 해요.", hintVi: "없다", options: ["-으면", "-면"], answer: "-으면", explanation: "없다 có 받침 ㅄ -> 없으면" },
    { id: 10, sentence: "비가 오( ? ) 우산을 쓰세요.", hintVi: "오다", options: ["-으면", "-면"], answer: "-면", explanation: "오다 không có 받침 -> 오면" },
    { id: 11, sentence: "책을 읽( ? ) 안경을 쓰세요.", hintVi: "읽다", options: ["-으면", "-면"], answer: "-으면", explanation: "읽다 có 받침 ㄺ -> 읽으면" },
    { id: 12, sentence: "기분이 좋( ? ) 노래를 불러요.", hintVi: "좋다", options: ["-으면", "-면"], answer: "-으면", explanation: "좋다 có 받침 ㅎ -> 좋으면" },
    { id: 13, sentence: "한국에 가( ? ) 일하고 싶어요.", hintVi: "가다", options: ["-으면", "-면"], answer: "-면", explanation: "가다 không có 받침 -> 가면" },
    { id: 14, sentence: "손을 씻( ? ) 밥을 먹어요.", hintVi: "씻다", options: ["-으면", "-면"], answer: "-으면", explanation: "씻다 có 받침 ㅅ -> 씻으면" }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "[1] 다음 단어와 관계있는 것은 무엇입니까?",
      box: "신체",
      options: [
        "① 딸기",
        "② 가슴",
        "③ 지폐",
        "④ 시장"
      ],
      correctIndex: 1,
      explanation: "신체 (cơ thể) liên quan đến ② 가슴 (ngực, bộ phận cơ thể)."
    },
    {
      id: 2,
      prompt: "[2] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 기숙사에 살으면 편해요.",
        "② 많이 아프면 병원에 가세요.",
        "③ 방이 덥으면 창문을 여세요.",
        "④ 시간이 있면 영화를 볼 거예요."
      ],
      correctIndex: 1,
      explanation: "② đúng vì 아프다 không có 받침 cộng -면 -> 아프면. ① sai (살다 có 받침 ㄹ -> 살면), ③ sai (덥다 bất quy tắc ㅂ -> 더우면), ④ sai (있다 có 받침 ㅆ -> 있으면)."
    },
    {
      id: 3,
      prompt: "[3] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "어제 다리를 다쳤습니다. 걸으면 다리가 너무 아픕니다. 그래서 병원에 가서 치료를 (          ).",
      options: [
        "① 보내려고 합니다",
        "② 시키려고 합니다",
        "③ 받으려고 합니다",
        "④ 만들려고 합니다"
      ],
      correctIndex: 2,
      explanation: "Chân bị thương và đau nên đến bệnh viện để được điều trị: 치료를 ③ 받으려고 합니다."
    },
    {
      id: 4,
      prompt: "[4] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한국에서 처음 병원에 가면 신분증을 (          ). 신분증이 없으면 접수를 할 수 없습니다.",
      options: [
        "① 알아봐야 합니다",
        "② 기다려야 합니다",
        "③ 신청해야 합니다",
        "④ 보여 줘야 합니다"
      ],
      correctIndex: 3,
      explanation: "Lần đầu đến bệnh viện ở Hàn Quốc phải xuất trình giấy tờ tùy thân: 신분증을 ④ 보여 줘야 합니다."
    },
    {
      id: 5,
      prompt: "[5] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국의 병원은 1차, 2차, 3차 의료기관으로 나뉩니다. 1차 병원은 주로 외래 환자를 진료하는 동네 의원이나 보건소를 말합니다. 1차 병원은 예약하지 않고 가도 됩니다. 하지만 병상이 30개 이상이 있는 2차 병원부터는 예약을 한 후에 진료를 받을 수 있습니다. 그리고 의료비도 1차 병원보다 비쌉니다.",
      options: [
        "① 동네 의원은 3차 의료기관입니다.",
        "② 2차 의료기관의 병상 수는 30개보다 적습니다.",
        "③ 한국에서는 보건소에 갈 때 예약을 해야 합니다.",
        "④ 3차 의료기관의 의료비는 의원보다 더 비쌉니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ bệnh viện tuyến 1 gồm phòng khám khu phố (동네 의원) và trạm y tế (보건소), từ tuyến 2 trở lên chi phí y tế đắt hơn tuyến 1 -> ④ đúng. ① sai (동네 의원 là tuyến 1); ② sai (tuyến 2 có từ 30 giường bệnh trở lên); ③ sai (đến trạm y tế tuyến 1 không cần đặt lịch trước).",
      vocab: [
        { kr: "의료기관", vi: "cơ sở y tế" },
        { kr: "나뉘다", vi: "được chia thành" },
        { kr: "외래 환자", vi: "bệnh nhân ngoại trú" },
        { kr: "진료하다", vi: "khám chữa bệnh" },
        { kr: "동네 의원", vi: "phòng khám khu phố" },
        { kr: "보건소", vi: "trạm y tế địa phương" },
        { kr: "예약하다", vi: "đặt lịch trước" },
        { kr: "병상", vi: "giường bệnh" },
        { kr: "이상", vi: "trở lên" },
        { kr: "의료비", vi: "chi phí y tế" }
      ],
      translation: "Bệnh viện ở Hàn Quốc được chia thành cơ sở y tế tuyến 1, tuyến 2 và tuyến 3. Bệnh viện tuyến 1 chủ yếu chỉ các phòng khám khu phố hoặc trạm y tế địa phương chuyên khám cho bệnh nhân ngoại trú. Đến bệnh viện tuyến 1 có thể đi mà không cần đặt lịch trước. Tuy nhiên, từ bệnh viện tuyến 2 có từ 30 giường bệnh trở lên thì phải đặt lịch trước rồi mới có thể được khám bệnh. Và chi phí y tế cũng đắt hơn bệnh viện tuyến 1."
    },
    {
      id: 6,
      prompt: "[6] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 목이 많이 아파요.\n나: 목이 아프면 말을 많이 (          ).",
      options: [
        "① 하지 마세요",
        "② 하세요",
        "③ 하고 있어요",
        "④ 할래요"
      ],
      correctIndex: 0,
      explanation: "Đối phương nói đau họng nhiều nên khuyên đừng nói nhiều: 말을 많이 ① 하지 마세요."
    },
    {
      id: 7,
      prompt: "[7] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 방이 더우면 창문을 여세요.",
        "② 방이 덥으면 창문을 여세요.",
        "③ 기숙사에 살으면 편해요.",
        "④ 눈이 아프면 텔레비전을 보 마세요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 덥다 bất quy tắc ㅂ đổi thành 우 -> 더우면. ② sai (덥으면), ③ sai (살다 có 받침 ㄹ -> 살면), ④ sai (phải là 보지 마세요)."
    },
    {
      id: 8,
      prompt: "[8] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "갑자기 이가 너무 아파서 (          )에 가려고 합니다.",
      options: [
        "① 치과",
        "② 안과",
        "③ 피부과",
        "④ 내과"
      ],
      correctIndex: 0,
      explanation: "Đột nhiên đau răng nhiều thì đi ① 치과 (nha khoa / khoa răng). 안과 = khoa mắt, 피부과 = khoa da liễu, 내과 = khoa nội."
    }
  ]
};
