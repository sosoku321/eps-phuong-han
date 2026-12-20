const LESSON_DATA = {
  meta: {
    lessonNumber: 14,
    titleKr: "길 찾기",
    titleVi: "Tìm đường",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai14",
    pdfPath: "./assets/pdf/Dap_an_Bai_14_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE VỊ TRÍ, PHƯƠNG HƯỚNG & DI CHUYỂN (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Phương hướng",
      audio: "./assets/audio/q01.mp3",
      transcript: "왼쪽",
      translation: "bên trái",
      answer: "왼쪽",
      options: ["왼쪽", "오른쪽", "이쪽", "저쪽"],
      correctIndex: 0,
      explanation: "왼쪽 nghĩa là bên trái, trái nghĩa với 오른쪽 (bên phải)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Phương hướng",
      audio: "./assets/audio/q02.mp3",
      transcript: "오른쪽",
      translation: "bên phải",
      answer: "오른쪽",
      options: ["왼쪽", "오른쪽", "건너편", "맞은편"],
      correctIndex: 1,
      explanation: "오른쪽 nghĩa là bên phải, mở đầu bằng 오."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Vị trí",
      audio: "./assets/audio/q03.mp3",
      transcript: "건너편",
      translation: "phía đối diện",
      answer: "건너편",
      options: ["사이", "옆", "건너편", "뒤"],
      correctIndex: 2,
      explanation: "건너편 nghĩa là phía đối diện (tương đương 맞은편)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Động từ di chuyển",
      audio: "./assets/audio/q04.mp3",
      transcript: "올라가다",
      translation: "đi lên",
      answer: "올라가다",
      options: ["올라오다", "내려가다", "내려오다", "올라가다"],
      correctIndex: 3,
      explanation: "올라가다 nghĩa là đi lên (hướng ra xa người nói)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Động từ di chuyển",
      audio: "./assets/audio/q05.mp3",
      transcript: "올라오다",
      translation: "lên đây",
      answer: "올라오다",
      options: ["올라오다", "올라가다", "내려오다", "들어오다"],
      correctIndex: 0,
      explanation: "올라오다 nghĩa là lên đây (hướng về phía người nói)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Động từ di chuyển",
      audio: "./assets/audio/q06.mp3",
      transcript: "내려가다",
      translation: "đi xuống",
      answer: "내려가다",
      options: ["내려오다", "내려가다", "올라가다", "나가다"],
      correctIndex: 1,
      explanation: "내려가다 nghĩa là đi xuống (hướng ra xa người nói)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Động từ di chuyển",
      audio: "./assets/audio/q07.mp3",
      transcript: "내려오다",
      translation: "xuống đây",
      answer: "내려오다",
      options: ["내려가다", "올라오다", "내려오다", "나오다"],
      correctIndex: 2,
      explanation: "내려오다 nghĩa là xuống đây (hướng về phía người nói)."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Động từ di chuyển",
      audio: "./assets/audio/q08.mp3",
      transcript: "들어가다",
      translation: "đi vào",
      answer: "들어가다",
      options: ["들어오다", "나가다", "나오다", "들어가다"],
      correctIndex: 3,
      explanation: "들어가다 nghĩa là đi vào (hướng ra xa người nói)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Động từ di chuyển",
      audio: "./assets/audio/q09.mp3",
      transcript: "나가다",
      translation: "đi ra ngoài",
      answer: "나가다",
      options: ["나가다", "나오다", "들어가다", "건너가다"],
      correctIndex: 0,
      explanation: "나가다 nghĩa là đi ra ngoài (hướng ra xa người nói)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Đường phố",
      audio: "./assets/audio/q10.mp3",
      transcript: "횡단보도",
      translation: "vạch kẻ sang đường",
      answer: "횡단보도",
      options: ["육교", "횡단보도", "사거리", "지하"],
      correctIndex: 1,
      explanation: "횡단보도 là vạch kẻ đường dành cho người đi bộ băng qua."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Đường phố",
      audio: "./assets/audio/q11.mp3",
      transcript: "육교",
      translation: "cầu vượt đi bộ",
      answer: "육교",
      options: ["횡단보도", "옥상", "육교", "주차장"],
      correctIndex: 2,
      explanation: "육교 là cầu vượt dành cho người đi bộ."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Đường phố",
      audio: "./assets/audio/q12.mp3",
      transcript: "사거리",
      translation: "ngã tư",
      answer: "사거리",
      options: ["근처", "지하", "마트", "사거리"],
      correctIndex: 3,
      explanation: "사거리 nghĩa là ngã tư."
    }
  ],

  // TAB 2: FLASHCARD VỊ TRÍ, DI CHUYỂN & TỪ VỰNG EPS (36 thẻ đơn lẻ)
  vocab: [
    // Nhóm Xanh dương: Vị trí & Phương hướng (12 thẻ)
    { id: 1, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "ở trên", korean: "위", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "ở dưới", korean: "아래", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "phía trước", korean: "앞", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "phía sau", korean: "뒤", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "bên trong", korean: "안", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "bên ngoài", korean: "밖", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "bên cạnh", korean: "옆", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "ở giữa", korean: "사이", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "bên trái", korean: "왼쪽", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "bên phải", korean: "오른쪽", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "phía đối diện", korean: "건너편", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "blue", groupLabel: "Vị trí & Phương hướng", meaning: "tầng lầu", korean: "층", audio: "./assets/audio/v12.mp3" },

    // Nhóm Xanh lá: Di chuyển & Đường phố (12 thẻ)
    { id: 13, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "đi lên (xa người nói)", korean: "올라가다", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "lên đây (về phía người nói)", korean: "올라오다", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "đi xuống (xa người nói)", korean: "내려가다", audio: "./assets/audio/v15.mp3" },
    { id: 16, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "xuống đây (về phía người nói)", korean: "내려오다", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "đi vào (xa người nói)", korean: "들어가다", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "vào đây (về phía người nói)", korean: "들어오다", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "đi ra (xa người nói)", korean: "나가다", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "ra đây (về phía người nói)", korean: "나오다", audio: "./assets/audio/v20.mp3" },
    { id: 21, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "băng qua, sang đường", korean: "건너가다", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "vạch kẻ sang đường", korean: "횡단보도", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "cầu vượt đi bộ", korean: "육교", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "green", groupLabel: "Di chuyển & Đường phố", meaning: "ngã tư", korean: "사거리", audio: "./assets/audio/v24.mp3" },

    // Nhóm Vàng cam: Từ vựng EPS bổ sung (12 thẻ)
    { id: 25, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "địa chỉ tên đường", korean: "도로명 주소", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "số tòa nhà / số nhà", korean: "건물 번호", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đại lộ (từ 8 làn xe trở lên)", korean: "대로", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "số lẻ", korean: "홀수", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "số chẵn", korean: "짝수", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tầng hầm", korean: "지하", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bãi đỗ xe", korean: "주차장", audio: "./assets/audio/v31.mp3" },
    { id: 32, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "rạp chiếu phim", korean: "영화관", audio: "./assets/audio/v32.mp3" },
    { id: 33, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cửa hàng tiện lợi", korean: "편의점", audio: "./assets/audio/v33.mp3" },
    { id: 34, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đổi tiền", korean: "환전하다", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giấy tờ tùy thân", korean: "신분증", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đóng cửa", korean: "문을 닫다", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ CHỈ ĐƯỜNG '(으)로' & '-(으)세요' (15 thẻ)
  grammar: [
    { id: 1, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Hãy đi về phía bên phải ở ngã tư.", korean: "사거리에서 오른쪽으로 가세요.", note: "오른쪽 có 받침 ㄱ -> 오른쪽으로", audio: "./assets/audio/g01.mp3" },
    { id: 2, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Hãy đi về phía bên trái.", korean: "왼쪽으로 가세요.", note: "왼쪽 có 받침 ㄱ -> 왼쪽으로", audio: "./assets/audio/g02.mp3" },
    { id: 3, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Bây giờ phải đi về phía văn phòng. (사무실)", korean: "지금 사무실로 가야 돼요.", note: "사무실 có 받침 ㄹ -> dùng 로 thành 사무실로", audio: "./assets/audio/g03.mp3" },
    { id: 4, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Chuyến tàu này đi đến Seoul. (서울)", korean: "이 기차는 서울로 가요.", note: "서울 có 받침 ㄹ -> dùng 로 thành 서울로", audio: "./assets/audio/g04.mp3" },
    { id: 5, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Hãy đi xuống phía dưới. (아래)", korean: "아래로 내려가세요.", note: "아래 không có 받침 -> 아래로", audio: "./assets/audio/g05.mp3" },
    { id: 6, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Hãy đi vào trong tòa nhà.", korean: "건물 안으로 들어가세요.", note: "안 có 받침 ㄴ -> 안으로", audio: "./assets/audio/g06.mp3" },
    { id: 7, branch: "command", branchColor: "green", branchLabel: "Chỉ dẫn -(으)세요", promptVi: "Hãy băng qua vạch kẻ sang đường.", korean: "횡단보도를 건너가세요.", note: "건너가다 không có 받침 -> 건너가세요", audio: "./assets/audio/g07.mp3" },
    { id: 8, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Hãy đi lên tầng 3.", korean: "3층으로 올라가세요.", note: "3층 có 받침 ㅇ -> 3층으로", audio: "./assets/audio/g08.mp3" },
    { id: 9, branch: "direction", branchColor: "blue", branchLabel: "Chỉ hướng (으)로", promptVi: "Hãy đi xuống tầng 2.", korean: "2층으로 내려가세요.", note: "2층 có 받침 ㅇ -> 2층으로", audio: "./assets/audio/g09.mp3" },
    { id: 10, branch: "command", branchColor: "green", branchLabel: "Chỉ dẫn -(으)세요", promptVi: "Hãy đẩy cửa ra. (밀다)", korean: "문을 미세요.", note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요", audio: "./assets/audio/g10.mp3" },
    { id: 11, branch: "command", branchColor: "green", branchLabel: "Chỉ dẫn -(으)세요", promptVi: "Hãy mở cửa sổ ra. (열다)", korean: "창문을 여세요.", note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요", audio: "./assets/audio/g11.mp3" },
    { id: 12, branch: "command", branchColor: "green", branchLabel: "Chỉ dẫn -(으)세요", promptVi: "Hãy lau cửa sổ. (닦다)", korean: "창문을 닦으세요.", note: "닦다 có 받침 ㄲ -> + 으세요", audio: "./assets/audio/g12.mp3" },
    { id: 13, branch: "command", branchColor: "green", branchLabel: "Chỉ dẫn -(으)세요", promptVi: "Hãy ngồi vào ghế này. (앉다)", korean: "이 의자에 앉으세요.", note: "앉다 có 받침 -> + 으세요", audio: "./assets/audio/g13.mp3" },
    { id: 14, branch: "command", branchColor: "green", branchLabel: "Chỉ dẫn -(으)세요", promptVi: "Ngày mai hãy đi làm sớm. (출근하다)", korean: "내일은 일찍 출근하세요.", note: "하다 không có 받침 -> + 세요", audio: "./assets/audio/g14.mp3" },
    { id: 15, branch: "polite", branchColor: "orange", branchLabel: "Hỏi đường lịch sự", promptVi: "Xin phép cho tôi hỏi một chút ạ.", korean: "말씀 좀 여쭙겠습니다.", note: "Câu mở lời lịch sự khi hỏi đường", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ CHỈ HƯỚNG '으로' vs '로' (14 câu)
  particles: [
    { id: 1, sentence: "지금 사무실 ( ? ) 가야 돼요.", options: ["으로", "로"], answer: "로", explanation: "사무실 có 받침 ㄹ -> dùng 로 thành 사무실로." },
    { id: 2, sentence: "사거리에서 오른쪽 ( ? ) 가세요.", options: ["으로", "로"], answer: "으로", explanation: "오른쪽 có 받침 ㄱ -> dùng 으로 thành 오른쪽으로." },
    { id: 3, sentence: "닛차난 씨는 어느 쪽 ( ? ) 갔어요?", options: ["으로", "로"], answer: "으로", explanation: "쪽 có 받침 ㄱ -> dùng 으로 thành 어느 쪽으로." },
    { id: 4, sentence: "마두 씨는 5층 ( ? ) 갔어요.", options: ["으로", "로"], answer: "으로", explanation: "5층 có 받침 ㅇ -> dùng 으로 thành 5층으로." },
    { id: 5, sentence: "칼로 씨는 아래 ( ? ) 갔어요.", options: ["으로", "로"], answer: "로", explanation: "아래 không có 받침 -> dùng 로 thành 아래로." },
    { id: 6, sentence: "기숙사 안 ( ? ) 들어가세요.", options: ["으로", "로"], answer: "으로", explanation: "안 có 받침 ㄴ -> dùng 으로 thành 안으로." },
    { id: 7, sentence: "이 기차는 서울 ( ? ) 가요.", options: ["으로", "로"], answer: "로", explanation: "서울 có 받침 ㄹ -> dùng 로 thành 서울로." },
    { id: 8, sentence: "프엉 씨 방은 왼쪽 ( ? ) 가야 돼요.", options: ["으로", "로"], answer: "으로", explanation: "왼쪽 có 받침 ㄱ -> dùng 으로 thành 왼쪽으로." },
    { id: 9, sentence: "휴게실 밖 ( ? ) 나가세요.", options: ["으로", "로"], answer: "으로", explanation: "밖 có 받침 ㄲ -> dùng 으로 thành 밖으로." },
    { id: 10, sentence: "병원 옆 ( ? ) 가세요.", options: ["으로", "로"], answer: "으로", explanation: "옆 có 받침 ㅍ -> dùng 으로 thành 옆으로." },
    { id: 11, sentence: "학생들은 교실 ( ? ) 올라갔어요.", options: ["으로", "로"], answer: "로", explanation: "교실 có 받침 ㄹ -> dùng 로 thành 교실로." },
    { id: 12, sentence: "지하 주차장 ( ? ) 내려가세요.", options: ["으로", "로"], answer: "으로", explanation: "주차장 có 받침 ㅇ -> dùng 으로 thành 주차장으로." },
    { id: 13, sentence: "위 ( ? ) 올라오세요.", options: ["으로", "로"], answer: "로", explanation: "위 không có 받침 -> dùng 로 thành 위로." },
    { id: 14, sentence: "엘리베이터가 지하 ( ? ) 내려가요.", options: ["으로", "로"], answer: "로", explanation: "지하 không có 받침 -> dùng 로 thành 지하로." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "내려와요.",
      svgType: "directions_q1",
      options: [
        "① Người nói S ở trong nhà, có người đi vào trong",
        "② Người nói S ở dưới cầu thang, có người đi xuống về phía S",
        "③ Người nói S ở trên cầu thang, có người đi lên về phía S",
        "④ Người nói S ở ngoài nhà, có người đi vào nhà"
      ],
      correctIndex: 1,
      explanation: "내려와요 (내려오다) nghĩa là đi xuống về phía người nói S → ② đúng."
    },
    {
      id: 2,
      prompt: "2. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "왼쪽으로 가요.",
      svgType: "directions_q2",
      options: [
        "① Mũi tên đi lên (↑)",
        "② Mũi tên đi sang trái (←)",
        "③ Mũi tên đi sang phải (→)",
        "④ Mũi tên đi xuống (↓)"
      ],
      correctIndex: 1,
      explanation: "왼쪽으로 가요 nghĩa là đi về phía bên trái → ② mũi tên sang trái (←) đúng."
    },
    {
      id: 3,
      prompt: "3. 다음 단어와 관계있는 것을 고르십시오.",
      box: "아래",
      options: [
        "① 위치",
        "② 국적",
        "③ 취미",
        "④ 가족"
      ],
      correctIndex: 0,
      explanation: "아래 (ở dưới) là từ chỉ vị trí → ① 위치. ② 국적 (quốc tịch), ③ 취미 (sở thích), ④ 가족 (gia đình)."
    },
    {
      id: 4,
      prompt: "4. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "① 여기에 이름이 쓰세요.",
        "② 이 층으로 올라가세요.",
        "③ 여기에서 손에 씻으세요.",
        "④ 사무실 안에서 들어오세요."
      ],
      correctIndex: 1,
      explanation: "② 이 층으로 올라가세요 (đi lên tầng 2) đúng ngữ pháp. ① phải là 이름을; ③ phải là 손을; ④ phải là 안으로."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 ‘도로명 주소’를 사용합니다. 도로의 이름을 기준으로 주소를 표기하기 때문에 쉽게 위치를 파악할 수 있습니다. 한국의 도로명 주소는 영어 주소 표기 방식과 달리 ‘도시명, 구, 도로명, 건물 번호’와 같이 큰 단위에서 작은 단위의 순서로 표기합니다.",
      vocab: [
        { kr: "도로명 주소", vi: "địa chỉ tên đường" },
        { kr: "기준", vi: "tiêu chuẩn, mốc" },
        { kr: "표기하다", vi: "ghi, biểu thị" },
        { kr: "쉽게", vi: "một cách dễ dàng" },
        { kr: "파악하다", vi: "nắm bắt, xác định" },
        { kr: "방식", vi: "phương thức, cách thức" },
        { kr: "단위", vi: "đơn vị" },
        { kr: "순서", vi: "thứ tự" }
      ],
      translation: "Ở Hàn Quốc sử dụng 'địa chỉ tên đường'. Vì địa chỉ được ghi dựa theo tên đường nên có thể dễ dàng xác định vị trí. Khác với cách ghi địa chỉ tiếng Anh, địa chỉ tên đường của Hàn Quốc được ghi theo thứ tự từ đơn vị lớn đến đơn vị nhỏ như 'tên thành phố, quận, tên đường, số tòa nhà'.",
      options: [
        "① 한국의 도로명 주소를 쓰는 순서는 영어와 같습니다.",
        "② 한국의 도로명 주소를 보고 길을 찾는 것은 쉽지 않습니다.",
        "③ 한국의 도로명 주소에서는 도시의 이름을 표기하지 않습니다.",
        "④ 한국의 도로명 주소에는 건물의 번호가 가장 나중에 나옵니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu thứ tự '도시명, 구, 도로명, 건물 번호' nên số tòa nhà (건물 번호) xuất hiện sau cùng → ④ đúng. ① sai (khác tiếng Anh); ② sai (dễ xác định vị trí); ③ sai (có ghi tên thành phố)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 이 근처에 약국이 있어요?\n나: 네, 사거리에서 오른쪽으로 ( ____ ).",
      options: [
        "① 가세요",
        "② 가으세요",
        "③ 간세요",
        "④ 가아세요"
      ],
      correctIndex: 0,
      explanation: "가다 không có 받침 nên gắn -세요 thành ① 가세요 (hãy đi)."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 문이 안 열려요. 문을 미세요.",
        "② 문이 안 열려요. 문을 밀으세요.",
        "③ 지금 사무실으로 가야 돼요.",
        "④ 아래으로 내려가세요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 밀다 kết thúc bằng ㄹ -> lược bỏ ㄹ rồi gắn -세요 thành 미세요. ② sai (không dùng 밀으세요); ③ sai (phải là 사무실로); ④ sai (phải là 아래로)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "은행은 마트 ( ____ )에 있어요. 횡단보도를 건너가세요.",
      options: [
        "① 건너편",
        "② 안",
        "③ 위",
        "④ 사이"
      ],
      correctIndex: 0,
      explanation: "Phải băng qua vạch kẻ đường (횡단보도를 건너가세요) nghĩa là ngân hàng ở phía đối diện siêu thị → ① 건너편."
    }
  ]
};
