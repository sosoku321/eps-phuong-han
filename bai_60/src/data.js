const LESSON_DATA = {
  meta: {
    lessonId: "bai_60",
    titleKr: "근로자 보험",
    titleVi: "Bảo hiểm người lao động",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai60",
    pdfPath: "./assets/pdf/Dap_an_Bai_60_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE 8 LOẠI BẢO HIỂM & THUẬT NGỮ BỒI THƯỜNG (12 câu)
  listening: [
    {
      id: 1,
      level: "4 bảo hiểm xã hội",
      audio: "./assets/audio/q01.mp3",
      transcript: "국민연금",
      answer: "국민연금",
      translation: "lương hưu quốc dân",
      options: ["국민연금", "건강보험", "고용보험", "산재보험"],
      correctIndex: 0,
      explanation: "국민연금 là lương hưu quốc dân (cả chủ và người lao động cùng đóng)."
    },
    {
      id: 2,
      level: "4 bảo hiểm xã hội",
      audio: "./assets/audio/q02.mp3",
      transcript: "건강보험",
      answer: "건강보험",
      translation: "bảo hiểm y tế",
      options: ["국민연금", "건강보험", "고용보험", "상해보험"],
      correctIndex: 1,
      explanation: "건강보험 là bảo hiểm y tế hỗ trợ chi phí khám chữa bệnh."
    },
    {
      id: 3,
      level: "4 bảo hiểm xã hội",
      audio: "./assets/audio/q03.mp3",
      transcript: "고용보험",
      answer: "고용보험",
      translation: "bảo hiểm việc làm",
      options: ["산재보험", "국민연금", "고용보험", "귀국비용보험"],
      correctIndex: 2,
      explanation: "고용보험 là bảo hiểm việc làm hỗ trợ khi thất nghiệp tạm thời."
    },
    {
      id: 4,
      level: "4 bảo hiểm xã hội",
      audio: "./assets/audio/q04.mp3",
      transcript: "산재보험",
      answer: "산재보험",
      translation: "bảo hiểm tai nạn lao động",
      options: ["고용보험", "건강보험", "상해보험", "산재보험"],
      correctIndex: 3,
      explanation: "산재보험 là bảo hiểm tai nạn lao động (chỉ chủ sử dụng lao động đóng)."
    },
    {
      id: 5,
      level: "4 bảo hiểm lao động nước ngoài",
      audio: "./assets/audio/q05.mp3",
      transcript: "출국만기보험",
      answer: "출국만기보험",
      translation: "bảo hiểm thôi việc khi hết hạn hợp đồng",
      options: ["출국만기보험", "귀국비용보험", "임금체불보증보험", "상해보험"],
      correctIndex: 0,
      explanation: "출국만기보험 là bảo hiểm thôi việc khi hết hạn hợp đồng (chủ đóng)."
    },
    {
      id: 6,
      level: "4 bảo hiểm lao động nước ngoài",
      audio: "./assets/audio/q06.mp3",
      transcript: "임금체불보증보험",
      answer: "임금체불보증보험",
      translation: "bảo hiểm bảo lãnh nợ lương",
      options: ["출국만기보험", "임금체불보증보험", "귀국비용보험", "산재보험"],
      correctIndex: 1,
      explanation: "임금체불보증보험 là bảo hiểm bảo lãnh nợ lương (chủ đóng)."
    },
    {
      id: 7,
      level: "4 bảo hiểm lao động nước ngoài",
      audio: "./assets/audio/q07.mp3",
      transcript: "귀국비용보험",
      answer: "귀국비용보험",
      translation: "bảo hiểm chi phí về nước",
      options: ["출국만기보험", "상해보험", "귀국비용보험", "임금체불보증보험"],
      correctIndex: 2,
      explanation: "귀국비용보험 là bảo hiểm chi phí về nước (người lao động nước ngoài tự đóng)."
    },
    {
      id: 8,
      level: "4 bảo hiểm lao động nước ngoài",
      audio: "./assets/audio/q08.mp3",
      transcript: "상해보험",
      answer: "상해보험",
      translation: "bảo hiểm thương tật ngoài giờ làm việc",
      options: ["산재보험", "건강보험", "귀국비용보험", "상해보험"],
      correctIndex: 3,
      explanation: "상해보험 là bảo hiểm thương tật ngoài giờ làm việc (người lao động nước ngoài tự đóng)."
    },
    {
      id: 9,
      level: "Trợ cấp & bồi thường",
      audio: "./assets/audio/q09.mp3",
      transcript: "휴업 급여",
      answer: "휴업 급여",
      translation: "trợ cấp nghỉ việc điều trị",
      options: ["휴업 급여", "장해 보상금", "퇴직금", "실업급여"],
      correctIndex: 0,
      explanation: "휴업 급여 là trợ cấp nghỉ việc điều trị khi bị tai nạn lao động."
    },
    {
      id: 10,
      level: "Trợ cấp & bồi thường",
      audio: "./assets/audio/q10.mp3",
      transcript: "장해 보상금",
      answer: "장해 보상금",
      translation: "tiền bồi thường thương tật/khuyết tật",
      options: ["휴업 급여", "장해 보상금", "퇴직금", "체불 임금"],
      correctIndex: 1,
      explanation: "장해 보상금 là tiền bồi thường thương tật/khuyết tật sau tai nạn."
    },
    {
      id: 11,
      level: "Trợ cấp & bồi thường",
      audio: "./assets/audio/q11.mp3",
      transcript: "퇴직금",
      answer: "퇴직금",
      translation: "tiền trợ cấp thôi việc",
      options: ["체불 임금", "휴업 급여", "퇴직금", "보험료"],
      correctIndex: 2,
      explanation: "퇴직금 là tiền trợ cấp thôi việc khi làm việc trên 1 năm."
    },
    {
      id: 12,
      level: "Trợ cấp & bồi thường",
      audio: "./assets/audio/q12.mp3",
      transcript: "체불 임금",
      answer: "체불 임금",
      translation: "tiền lương bị nợ / chưa thanh toán",
      options: ["퇴직금", "보상금", "보험료", "체불 임금"],
      correctIndex: 3,
      explanation: "체불 임금 là tiền lương bị công ty nợ / chưa thanh toán."
    }
  ],

  // TAB 2: FLASHCARD BẢO HIỂM, RỦI RO & TỪ VỰNG EPS (52 thẻ đơn lẻ)
  vocab: [
    // Bảo hiểm xã hội & Quy trình (21 thẻ - blue)
    { id: "v01", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "tham gia bảo hiểm", kr: "보험에 가입하다", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "đóng phí bảo hiểm", kr: "보험료를 내다", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "nộp phí bảo hiểm", kr: "보험료를 납입하다", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "yêu cầu chi trả bảo hiểm", kr: "보험금을 청구하다", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "thẩm định chi trả", kr: "지급 심사를 받다", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "nhận tiền bảo hiểm", kr: "보험금을 받다", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "lãnh tiền bảo hiểm", kr: "보험금을 타다", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "trợ cấp nghỉ việc điều trị", kr: "휴업 급여", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "tiền bồi thường thương tật", kr: "장해 보상금", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "lương hưu quốc dân", kr: "국민연금", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "bảo hiểm y tế", kr: "건강보험", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "bảo hiểm việc làm", kr: "고용보험", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "bảo hiểm tai nạn lao động", kr: "산재보험", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "sự chứng minh", kr: "입증", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "quyền lợi, ưu đãi", kr: "혜택", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "chi phí y tế", kr: "의료비", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "viện phí", kr: "병원비", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "bất cứ ai", kr: "누구나", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "chủ sử dụng lao động", kr: "사업주", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "bị đầy bụng, khó tiêu", kr: "체하다", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "Bảo hiểm xã hội & Quy trình", color: "blue", vi: "nhập viện", kr: "입원하다", audio: "./assets/audio/v21.mp3" },

    // Bảo hiểm lao động NN & Rủi ro (19 thẻ - green)
    { id: "v22", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "bệnh tật", kr: "질병", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "thương tích", kr: "상해", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "khuyết tật", kr: "장애", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "tử vong", kr: "사망", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "tai nạn, thảm họa", kr: "재해", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "tiền phạt", kr: "벌금", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "tiền lương bị nợ", kr: "체불 임금", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "tiền trợ cấp thôi việc", kr: "퇴직금", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "bảo hiểm thôi việc", kr: "출국만기보험", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "bảo hiểm bảo lãnh nợ lương", kr: "임금체불보증보험", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "bảo hiểm chi phí về nước", kr: "귀국비용보험", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "bảo hiểm thương tật ngoài giờ", kr: "상해보험", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "tiền trả một lần", kr: "일시금", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "giấy chẩn đoán y khoa", kr: "진단서", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "hợp đồng bảo hiểm", kr: "보험 약정", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "ký kết", kr: "체결하다", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "không bị áp lực, nhẹ gánh", kr: "부담없다", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "giấy tờ chứng minh tai nạn", kr: "사고 입증 서류", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "Bảo hiểm lao động NN & Rủi ro", color: "green", vi: "giấy xác nhận dự kiến xuất cảnh", kr: "출국예정사실 확인서", audio: "./assets/audio/v40.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v41", group: "Từ vựng EPS bổ sung", color: "orange", vi: "4 loại bảo hiểm xã hội bắt buộc", kr: "4대 사회보험", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "Từ vựng EPS bổ sung", color: "orange", vi: "phí bảo hiểm (đóng định kỳ)", kr: "보험료", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tiền bảo hiểm (nhận chi trả)", kr: "보험금", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tiền bồi thường", kr: "보상금", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "Từ vựng EPS bổ sung", color: "orange", vi: "trợ cấp thất nghiệp", kr: "실업급여", audio: "./assets/audio/v45.mp3" },
    { id: "v46", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tiền lương bị nợ / trả chậm", kr: "밀린 월급", audio: "./assets/audio/v46.mp3" },
    { id: "v47", group: "Từ vựng EPS bổ sung", color: "orange", vi: "bản sao sổ tài khoản ngân hàng", kr: "통장 사본", audio: "./assets/audio/v47.mp3" },
    { id: "v48", group: "Từ vựng EPS bổ sung", color: "orange", vi: "khai báo dự kiến xuất cảnh", kr: "출국예정신고", audio: "./assets/audio/v48.mp3" },
    { id: "v49", group: "Từ vựng EPS bổ sung", color: "orange", vi: "trung tâm tư vấn lao động nước ngoài", kr: "외국인력상담센터", audio: "./assets/audio/v49.mp3" },
    { id: "v50", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tai nạn trong khi làm việc", kr: "업무상 재해", audio: "./assets/audio/v50.mp3" },
    { id: "v51", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tuổi già", kr: "노령", audio: "./assets/audio/v51.mp3" },
    { id: "v52", group: "Từ vựng EPS bổ sung", color: "orange", vi: "mất việc, thất nghiệp", kr: "실직", audio: "./assets/audio/v52.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는 바람에' & '-(으)려면' (15 thẻ)
  grammar: [
    {
      id: "g01",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì không mang giày bảo hộ nên tôi bị trượt chân trên sàn. (안 신다)",
      answer: "안전화를 안 신는 바람에 바닥에 미끄러졌어요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì trời mưa to quá nên không làm được việc buổi chiều. (많이 오다)",
      answer: "비가 너무 많이 오는 바람에 오후 작업을 못 했어요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì bị cảm nên tôi không đi du lịch được. (걸리다)",
      answer: "감기에 걸리는 바람에 여행을 못 갔어요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì ăn cơm nhanh quá nên hình như bị đầy bụng rồi. (먹다)",
      answer: "밥을 너무 빨리 먹는 바람에 체한 것 같아요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì bị ngã ở cầu thang nên tôi bị thương ở chân. (넘어지다)",
      answer: "계단에서 넘어지는 바람에 다리를 다쳤어요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì để quên thẻ cư trú ở ký túc xá nên không đăng ký bảo hiểm được. (놓고 가다)",
      answer: "외국인 등록증을 기숙사에 놓고 가는 바람에 보험 가입을 못 했어요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      tag: "-는 바람에 (Nguyên nhân xấu)",
      prompt: "Vì máy bất ngờ bị hỏng nên hôm qua tôi tan làm muộn. (고장이 나다)",
      answer: "기계가 갑자기 고장이 나는 바람에 늦게 퇴근했어요.",
      note: "Nguyên nhân xấu -> -는 바람에",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn ăn trưa thì đến nhà ăn công ty là được. (먹다)",
      answer: "점심을 먹으려면 구내식당으로 가면 돼요.",
      note: "Có 받침 -> -으려면",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn đăng ký tiền bảo hiểm thương tật thì cần giấy chẩn đoán bệnh viện. (신청하다)",
      answer: "보험금을 신청하려면 병원 진단서가 필요합니다.",
      note: "Không 받침 -> -려면",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn giỏi tiếng Hàn thì luyện tập mỗi ngày là được. (잘하다)",
      answer: "한국어를 잘하려면 매일 연습하면 돼요.",
      note: "Không 받침 -> -려면",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn sử dụng dịch vụ thông dịch thì gọi trung tâm tư vấn lao động nước ngoài. (이용하다)",
      answer: "통역 서비스를 이용하려면 외국인력상담센터에 전화하면 돼요.",
      note: "Không 받침 -> -려면",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn yêu cầu chi trả bảo hiểm thương tật thì cần giấy chứng minh tai nạn. (청구하다)",
      answer: "상해보험을 청구하려면 사고를 입증할 수 있는 서류가 필요해요.",
      note: "Không 받침 -> -려면",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn nhận tiền bảo hiểm chi phí về nước thì phải nộp giấy xác nhận dự kiến xuất cảnh. (받다)",
      answer: "귀국비용보험금을 받으려면 출국예정사실 확인서를 제출해야 돼요.",
      note: "Có 받침 -> -으려면",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn làm việc ở Hàn Quốc bằng visa E-9 thì phải đỗ kỳ thi EPS-TOPIK. (취업하다)",
      answer: "E-9 비자로 한국에서 취업하려면 한국어능력시험에 합격해야 돼요.",
      note: "Không 받침 -> -려면",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      tag: "-(으)려면 (Điều kiện mục đích)",
      prompt: "Nếu muốn chuyển xưởng thì phải tìm công ty mới cùng ngành nghề. (옮기다)",
      answer: "작업장을 옮기려면 같은 업종에서 새 회사를 찾아야 돼요.",
      note: "Không 받침 -> -려면",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-는 바람에' vs '-(으)려면' (14 câu, 2 nút chọn lớn)
  // Phương án A: Trước khi trả lời chỉ hiện từ gốc (안 신다)/(먹다)/(청구하다); nhãn loại ngữ pháp đưa vào giải thích.
  particles: [
    {
      id: 1,
      sentence: "안전화를 안 신( ? ) 바닥에 미끄러졌어요. (안 신다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[안 신다 — nguyên nhân xấu] Vì không mang -> 신는 바람에."
    },
    {
      id: 2,
      sentence: "점심을 먹( ? ) 구내식당으로 가면 돼요. (먹다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[먹다 — điều kiện mục đích] Nếu muốn ăn -> 먹으려면."
    },
    {
      id: 3,
      sentence: "비가 너무 많이 오( ? ) 오후 작업을 못 했어요. (오다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[오다 — nguyên nhân xấu] Vì mưa to -> 오는 바람에."
    },
    {
      id: 4,
      sentence: "보험금을 받( ? ) 통장 사본을 주셔야 해요. (받다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[받다 — điều kiện mục đích] Nếu muốn nhận -> 받으려면."
    },
    {
      id: 5,
      sentence: "밥을 너무 빨리 먹( ? ) 체한 것 같아요. (먹다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[먹다 — nguyên nhân xấu] Vì ăn nhanh -> 먹는 바람에."
    },
    {
      id: 6,
      sentence: "상해보험을 청구하( ? ) 진단서가 필요해요. (청구하다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[청구하다 — điều kiện mục đích] Nếu muốn yêu cầu -> 청구하려면."
    },
    {
      id: 7,
      sentence: "계단에서 넘어지( ? ) 다리를 다쳤어요. (넘어지다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[넘어지다 — nguyên nhân xấu] Vì bị ngã -> 넘어지는 바람에."
    },
    {
      id: 8,
      sentence: "한국어를 잘하( ? ) 매일 연습해야 돼요. (잘하다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[잘하다 — điều kiện mục đích] Nếu muốn giỏi -> 잘하려면."
    },
    {
      id: 9,
      sentence: "기계가 갑자기 고장이 나( ? ) 늦게 퇴근했어요. (고장이 나다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[고장이 나다 — nguyên nhân xấu] Vì máy hỏng -> 나는 바람에."
    },
    {
      id: 10,
      sentence: "작업장을 옮기( ? ) 같은 업종에서 찾아야 돼요. (옮기다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[옮기다 — điều kiện mục đích] Nếu muốn chuyển -> 옮기려면."
    },
    {
      id: 11,
      sentence: "사다리에서 떨어지( ? ) 허리를 다쳤어요. (떨어지다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[떨어지다 — nguyên nhân xấu] Vì rơi từ thang -> 떨어지는 바람에."
    },
    {
      id: 12,
      sentence: "벼를 베( ? ) 낫이 있어야 돼요. (베다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[베다 — điều kiện mục đích] Nếu muốn cắt lúa -> 베려면."
    },
    {
      id: 13,
      sentence: "외국인 등록증을 놓고 가( ? ) 가입을 못 했어요. (놓고 가다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-는 바람에",
      explanation: "[놓고 가다 — nguyên nhân xấu] Vì để quên -> 놓고 가는 바람에."
    },
    {
      id: 14,
      sentence: "체류 기간을 연장하( ? ) 신청서를 내야 돼요. (연장하다)",
      options: ["-는 바람에", "-(으)려면"],
      answer: "-(으)려면",
      explanation: "[연장하다 — điều kiện mục đích] Nếu muốn gia hạn -> 연장하려면."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "벼를 베으려면 낫이 있어야 돼요.",
        "철사를 펴으려면 플라이어가 필요해요.",
        "체류 기간을 연장해려면 신청서를 내야 돼요.",
        "보험금을 받으려면 통장 사본을 주셔야 해요."
      ],
      correctIndex: 3,
      explanation: "④ đúng: 받다 có 받침 (trừ ㄹ) nên gắn -으려면 -> 받으려면. (① 베려면; ② 펴려면; ③ 연장하려면)."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "일을 하다가 허리를 다쳐서 지난달부터 회사에 나가지 못하고 있습니다. 일을 못 하고 있지만 산재보험에 가입돼 있어서 ( ________ )을/를 받을 수 있다고 합니다.",
      options: [
        "퇴직금",
        "휴업급여",
        "실업급여",
        "체불 임금"
      ],
      correctIndex: 1,
      vocab: [
        { kr: "허리를 다치다", vi: "bị đau/chấn thương lưng" },
        { kr: "산재보험", vi: "bảo hiểm tai nạn lao động" },
        { kr: "휴업급여", vi: "trợ cấp nghỉ việc điều trị" },
        { kr: "실업급여", vi: "trợ cấp thất nghiệp" }
      ],
      translation: "Vì bị chấn thương lưng khi làm việc nên từ tháng trước tôi không thể đi làm được. Tuy không đi làm nhưng vì đã tham gia bảo hiểm tai nạn lao động nên nghe nói có thể nhận được (trợ cấp nghỉ việc điều trị).",
      explanation: "② 휴업급여 (trợ cấp nghỉ việc điều trị khi bị tai nạn lao động)."
    },
    {
      id: 3,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      quoteBox: "<strong>자야:</strong> 귀국하기 전에 보험금 신청을 해야 한다면서? 내일 나랑 보험사에 같이 가자.<br/><br/><strong>아궁:</strong> 어제 출국예정신고를 했다고 했지? 그럼 내일 출국예정사실 확인서하고 보험금 신청서 꼭 가지고 와.",
      options: [
        "자야 씨는 지금 고향에 있습니다.",
        "아궁 씨는 출국예정신고를 해야 합니다.",
        "자야 씨는 보험금 신청서를 준비해야 합니다.",
        "아궁 씨는 출국예정사실 확인서를 가지고 올 겁니다."
      ],
      correctIndex: 2,
      vocab: [
        { kr: "귀국하다", vi: "về nước" },
        { kr: "출국예정신고", vi: "khai báo dự kiến xuất cảnh" },
        { kr: "출국예정사실 확인서", vi: "giấy xác nhận dự kiến xuất cảnh" },
        { kr: "보험금 신청서", vi: "đơn yêu cầu nhận tiền bảo hiểm" }
      ],
      translation: "Jaya: Nghe nói trước khi về nước phải nộp đơn xin tiền bảo hiểm nhỉ? Ngày mai đi công ty bảo hiểm cùng tớ nhé.\nAgung: Hôm qua cậu nói đã khai báo dự kiến xuất cảnh rồi phải không? Vậy ngày mai nhớ mang theo giấy xác nhận dự kiến xuất cảnh và đơn xin tiền bảo hiểm nhé.",
      explanation: "③ đúng: 자야 씨는 보험금 신청서를 준비해야 합니다. (Jaya phải chuẩn bị đơn xin tiền bảo hiểm)."
    },
    {
      id: 4,
      prompt: "다음 설명에 알맞은 것을 고르십시오.",
      passage: "사고가 나거나 질병에 걸렸을 때를 대비해 매달 보험사에 내는 돈입니다.",
      options: [
        "보상금",
        "보험료",
        "의료비",
        "퇴직금"
      ],
      correctIndex: 1,
      vocab: [
        { kr: "질병에 걸리다", vi: "mắc bệnh" },
        { kr: "대비하다", vi: "dự phòng, chuẩn bị trước" },
        { kr: "보험료", vi: "phí bảo hiểm (đóng định kỳ)" },
        { kr: "보상금", vi: "tiền bồi thường" }
      ],
      translation: "Là số tiền đóng hàng tháng cho công ty bảo hiểm để dự phòng khi xảy ra tai nạn hoặc mắc bệnh.",
      explanation: "② đúng: 보험료 (phí bảo hiểm đóng hàng tháng)."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "고용허가제로 입국하는 모든 외국인 근로자는 4대 사회보험과 외국인 근로자 전용 보험에 가입해야 합니다. 4대 사회보험 중 산재보험은 사업주만 가입하면 되지만 국민연금, 건강보험, 고용보험은 사업주와 근로자가 같이 가입해야 합니다. 그리고 외국인 근로자 전용 보험 중 귀국비용보험과 상해보험은 외국인 근로자만 가입할 수 있습니다.",
      options: [
        "산재보험은 근로자도 가입할 수 있습니다.",
        "사업주는 4대 사회보험 모두 가입해야 합니다.",
        "근로자는 외국인 근로자 전용 보험만 가입하면 됩니다.",
        "고용보험과 상해보험은 외국인 근로자 전용 보험입니다."
      ],
      correctIndex: 1,
      vocab: [
        { kr: "4대 사회보험", vi: "4 loại bảo hiểm xã hội bắt buộc" },
        { kr: "전용 보험", vi: "bảo hiểm chuyên biệt / riêng" },
        { kr: "사업주", vi: "chủ sử dụng lao động" },
        { kr: "가입하다", vi: "tham gia" }
      ],
      translation: "Mọi người lao động nước ngoài nhập cảnh theo chế độ EPS đều phải tham gia 4 loại bảo hiểm xã hội và bảo hiểm riêng cho lao động nước ngoài. Trong 4 bảo hiểm xã hội, bảo hiểm tai nạn lao động chỉ cần chủ sử dụng tham gia, còn lương hưu quốc dân, bảo hiểm y tế và bảo hiểm việc làm thì cả chủ và người lao động cùng tham gia. Trong nhóm bảo hiểm riêng, bảo hiểm chi phí về nước và bảo hiểm thương tật ngoài giờ chỉ người lao động nước ngoài mới có thể tham gia.",
      explanation: "② đúng: 사업주는 4대 사회보험 모두 가입해야 합니다. (Chủ sử dụng phải tham gia cả 4 loại bảo hiểm xã hội)."
    },
    {
      id: 6,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "비가 많이 오는 바람에 작업을 못 했어요.",
        "비가 많이 왔는 바람에 작업을 못 했어요.",
        "날씨가 더우는 바람에 힘들었어요.",
        "귀국비용보험을 받으라면 확인서가 필요해요."
      ],
      correctIndex: 0,
      explanation: "① đúng: -는 바람에 chỉ gắn vào gốc động từ không chia thì quá khứ -> 오는 바람에. (② không dùng 왔는; ③ tính từ 덥다 không dùng -는 바람에; ④ phải dùng 받으려면)."
    },
    {
      id: 7,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "외국인 근로자 전용 보험 중 ( ________ )은/는 퇴직금 지급을 위해 사업주가 가입하는 보험입니다.",
      options: [
        "출국만기보험",
        "귀국비용보험",
        "상해보험",
        "건강보험"
      ],
      correctIndex: 0,
      translation: "Trong các loại bảo hiểm riêng cho lao động nước ngoài, (bảo hiểm thôi việc) là bảo hiểm chủ sử dụng tham gia để chi trả tiền trợ cấp thôi việc.",
      explanation: "① 출국만기보험 là bảo hiểm thôi việc khi hết hạn hợp đồng do chủ sử dụng lao động đóng."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "회사가 문을 닫아서 월급을 못 받을 때는 ( ________ )을/를 통해 밀린 월급을 보장받을 수 있습니다.",
      options: [
        "임금체불보증보험",
        "귀국비용보험",
        "상해보험",
        "국민연금"
      ],
      correctIndex: 0,
      translation: "Khi công ty đóng cửa nên không nhận được lương, người lao động có thể được bảo đảm khoản lương bị nợ thông qua (bảo hiểm bảo lãnh nợ lương).",
      explanation: "① 임금체불보증보험 là bảo hiểm bảo lãnh nợ lương do chủ đóng."
    }
  ]
};
