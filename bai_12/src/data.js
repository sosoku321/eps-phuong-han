const LESSON_DATA = {
  meta: {
    lessonNumber: 12,
    titleKr: "대중교통",
    titleVi: "Giao thông công cộng",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai12",
    pdfPath: "./assets/pdf/Dap_an_Bai_12_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE PHƯƠNG TIỆN & DI CHUYỂN (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Phương tiện",
      audio: "./assets/audio/q01.mp3",
      transcript: "마을버스",
      translation: "xe buýt nội khu / xóm",
      answer: "마을버스",
      options: ["마을버스", "시내버스", "시외버스", "고속버스"],
      correctIndex: 0,
      explanation: "마을버스 là xe buýt nội khu / xóm, mở đầu bằng 마을."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Phương tiện",
      audio: "./assets/audio/q02.mp3",
      transcript: "시내버스",
      translation: "xe buýt nội thành",
      answer: "시내버스",
      options: ["시외버스", "시내버스", "마을버스", "고속버스"],
      correctIndex: 1,
      explanation: "시내버스 là xe buýt chạy trong nội thành (시내 = nội thành)."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Phương tiện",
      audio: "./assets/audio/q03.mp3",
      transcript: "고속 열차",
      translation: "tàu hỏa cao tốc",
      answer: "고속 열차",
      options: ["일반 열차", "지하철", "고속 열차", "고속버스"],
      correctIndex: 2,
      explanation: "고속 열차 là tàu hỏa cao tốc (như KTX, SRT), khác với 일반 열차 (tàu thường)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Bến bãi & Nhà ga",
      audio: "./assets/audio/q04.mp3",
      transcript: "지하철역",
      translation: "ga tàu điện ngầm",
      answer: "지하철역",
      options: ["기차역", "버스 정류장", "버스 터미널", "지하철역"],
      correctIndex: 3,
      explanation: "지하철역 là ga tàu điện ngầm, kết thúc bằng 역 (nhà ga)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Bến bãi & Nhà ga",
      audio: "./assets/audio/q05.mp3",
      transcript: "버스 정류장",
      translation: "trạm dừng xe buýt",
      answer: "버스 정류장",
      options: ["버스 정류장", "버스 터미널", "지하철역", "공항"],
      correctIndex: 0,
      explanation: "버스 정류장 là trạm dừng xe buýt, khác với 버스 터미널 (bến xe khách liên tỉnh)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Di chuyển",
      audio: "./assets/audio/q06.mp3",
      transcript: "갈아타다",
      translation: "đổi tuyến, chuyển xe",
      answer: "갈아타다",
      options: ["내리다", "갈아타다", "지나다", "출발하다"],
      correctIndex: 1,
      explanation: "갈아타다 nghĩa là đổi tuyến, chuyển xe (tương đương 환승하다)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Di chuyển",
      audio: "./assets/audio/q07.mp3",
      transcript: "내리다",
      translation: "xuống xe",
      answer: "내리다",
      options: ["타다", "지나다", "내리다", "도착하다"],
      correctIndex: 2,
      explanation: "내리다 nghĩa là xuống xe, trái nghĩa với 타다 (lên xe)."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Di chuyển",
      audio: "./assets/audio/q08.mp3",
      transcript: "걸어가다",
      translation: "đi bộ (hướng đi)",
      answer: "걸어가다",
      options: ["타고 가다", "걸어오다", "돌아가다", "걸어가다"],
      correctIndex: 3,
      explanation: "걸어가다 nghĩa là đi bộ (hướng đi xa người nói)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Giờ cao điểm",
      audio: "./assets/audio/q09.mp3",
      transcript: "출근 시간",
      translation: "giờ đi làm",
      answer: "출근 시간",
      options: ["출근 시간", "퇴근 시간", "심야 시간", "점심시간"],
      correctIndex: 0,
      explanation: "출근 시간 là giờ đi làm buổi sáng, khác với 퇴근 시간 (giờ tan tầm)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Giờ cao điểm",
      audio: "./assets/audio/q10.mp3",
      transcript: "퇴근 시간",
      translation: "giờ tan tầm",
      answer: "퇴근 시간",
      options: ["출근 시간", "퇴근 시간", "출퇴근 시간", "휴게 시간"],
      correctIndex: 1,
      explanation: "퇴근 시간 là giờ tan làm buổi chiều tối."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Giao thông",
      audio: "./assets/audio/q11.mp3",
      transcript: "차가 막히다",
      translation: "kẹt xe, tắc đường",
      answer: "차가 막히다",
      options: ["길이 가깝다", "시간이 걸리다", "차가 막히다", "표를 예매하다"],
      correctIndex: 2,
      explanation: "차가 막히다 nghĩa là kẹt xe, tắc đường."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Vé tàu xe",
      audio: "./assets/audio/q12.mp3",
      transcript: "열차 승차권",
      translation: "vé tàu hỏa",
      answer: "열차 승차권",
      options: ["승차 요금", "좌석 번호", "고속 열차", "열차 승차권"],
      correctIndex: 3,
      explanation: "열차 승차권 nghĩa là vé tàu hỏa."
    }
  ],

  // TAB 2: 36 THẺ FLASHCARD ĐƠN LẺ (1 TỪ / 1 THẺ, KHÔNG PHIÊN ÂM)
  vocab: [
    // Nhóm 1: Phương tiện & Bến bãi (Xanh dương - 12 thẻ)
    { id: 1, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "xe buýt nội khu / xóm", korean: "마을버스", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "xe buýt nội thành", korean: "시내버스", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "xe buýt liên tỉnh", korean: "시외버스", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "xe buýt cao tốc", korean: "고속버스", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "tàu hỏa (thường)", korean: "기차", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "tàu điện ngầm", korean: "지하철", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "máy bay", korean: "비행기", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "tàu thủy, thuyền", korean: "배", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "xe đạp", korean: "자전거", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "xe máy", korean: "오토바이", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "trạm xe buýt", korean: "버스 정류장", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "blue", groupLabel: "Phương tiện & Bến bãi", meaning: "bến xe khách", korean: "버스 터미널", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Di chuyển & Giờ cao điểm (Xanh lá - 12 thẻ)
    { id: 13, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "đi bằng (xe...)", korean: "타고 가다", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "đến bằng (xe...)", korean: "타고 오다", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "đi bộ (đi)", korean: "걸어가다", audio: "./assets/audio/v15.mp3" },
    { id: 16, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "đi bộ (đến)", korean: "걸어오다", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "xuống xe", korean: "내리다", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "đổi tuyến, chuyển xe", korean: "갈아타다", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "chuyển tuyến (từ Hán Hàn)", korean: "환승하다", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "đi qua, trôi qua", korean: "지나다", audio: "./assets/audio/v20.mp3" },
    { id: 21, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "giờ đi làm", korean: "출근 시간", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "giờ tan tầm", korean: "퇴근 시간", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "kẹt xe, tắc đường", korean: "차가 막히다", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "green", groupLabel: "Di chuyển & Giờ cao điểm", meaning: "mất (thời gian)", korean: "걸리다", audio: "./assets/audio/v24.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (Vàng cam - 12 thẻ)
    { id: 25, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "vé tàu hỏa", korean: "열차 승차권", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giá vé, cước phí lên tàu xe", korean: "승차 요금", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đặt vé trước", korean: "예매하다", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tuyến đường xe chạy", korean: "노선", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tuyến tàu điện ngầm số...", korean: "호선", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giờ đêm khuya", korean: "심야 시간", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tàu cao tốc", korean: "고속 열차", audio: "./assets/audio/v31.mp3" },
    { id: 32, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tàu thường", korean: "일반 열차", audio: "./assets/audio/v32.mp3" },
    { id: 33, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "xuất phát, khởi hành", korean: "출발하다", audio: "./assets/audio/v33.mp3" },
    { id: 34, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đến nơi", korean: "도착하다", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "toa tàu", korean: "호차", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "số ghế ngồi", korean: "좌석 번호", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: 15 THẺ PHẢN XẠ '(으)로' & LÝ DO '-아서/어서'
  grammar: [
    { id: 1, branch: "euro", branchColor: "blue", branchLabel: "Phương tiện (으)로", promptVi: "Tôi đi đến công ty bằng tàu điện ngầm. (지하철)", korean: "회사에 지하철로 가요.", note: "지하철 có 받침 ㄹ nên dùng 로 -> 지하철로", audio: "./assets/audio/g01.mp3" },
    { id: 2, branch: "euro", branchColor: "blue", branchLabel: "Phương tiện (으)로", promptVi: "Tôi đi đến thị trấn bằng xe buýt. (버스)", korean: "시내에 버스로 가요.", note: "버스 không có 받침 -> 버스로", audio: "./assets/audio/g02.mp3" },
    { id: 3, branch: "euro", branchColor: "blue", branchLabel: "Phương tiện (으)로", promptVi: "Tôi đã đến Hàn Quốc bằng máy bay. (비행기)", korean: "한국에 비행기로 왔어요.", note: "비행기 không có 받침 -> 비행기로", audio: "./assets/audio/g03.mp3" },
    { id: 4, branch: "euro", branchColor: "blue", branchLabel: "Phương tiện (으)로", promptVi: "Tôi chở đồ bằng xe tải. (트럭)", korean: "트럭으로 물건을 옮겨요.", note: "트럭 có 받침 ㄱ -> 트럭으로", audio: "./assets/audio/g04.mp3" },
    { id: 5, branch: "euro", branchColor: "blue", branchLabel: "Phương tiện (으)로", promptVi: "Từ Seoul đến Busan đi KTX mất 2 tiếng 40 phút.", korean: "서울에서 부산까지 KTX로 2시간 40분 걸려요.", note: "Cấu trúc ~에서 ~까지 + Phương tiện(으)로", audio: "./assets/audio/g05.mp3" },
    { id: 6, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì nhà gần nên tôi đã đi bộ đến. (가깝다)", korean: "집이 가까워서 걸어왔어요.", note: "가깝다 chia bất quy tắc ㅂ thành 가까워서", audio: "./assets/audio/g06.mp3" },
    { id: 7, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì nhà xa nên phải đi bằng xe. (멀다)", korean: "집이 멀어서 차를 타고 가야 돼요.", note: "멀다 có nguyên âm ㅓ -> 멀어서", audio: "./assets/audio/g07.mp3" },
    { id: 8, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì tắc đường nên tôi đã đến công ty muộn. (막히다)", korean: "차가 막혀서 회사에 늦었어요.", note: "막히다: ㅣ + 어 gộp thành 막혀서", audio: "./assets/audio/g08.mp3" },
    { id: 9, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì trời mưa nên tôi đã mua ô. (비가 오다)", korean: "비가 와서 우산을 샀어요.", note: "오다: ㅗ + 아 gộp thành 와서", audio: "./assets/audio/g09.mp3" },
    { id: 10, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì gặp bạn nên tôi rất vui. (만나다)", korean: "친구를 만나서 즐거웠어요.", note: "만나다 trùng ㅏ rút gọn thành 만나서", audio: "./assets/audio/g10.mp3" },
    { id: 11, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì hôm nay mệt nên tôi đã ngủ sớm. (피곤하다)", korean: "오늘 피곤해서 일찍 잤어요.", note: "하다 đổi thành 해서 -> 피곤해서", audio: "./assets/audio/g11.mp3" },
    { id: 12, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì thích cà phê nên tôi uống mỗi ngày. (좋아하다)", korean: "커피를 좋아해서 매일 마셔요.", note: "하다 đổi thành 해서 -> 좋아해서", audio: "./assets/audio/g12.mp3" },
    { id: 13, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì thời tiết tốt nên tôi đi xe đạp. (날씨가 좋다)", korean: "날씨가 좋아서 자전거를 타고 가요.", note: "좋다 có nguyên âm ㅗ -> 좋아서", audio: "./assets/audio/g13.mp3" },
    { id: 14, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Vì dưa hấu đắt quá nên tôi đã không mua. (비싸다)", korean: "수박이 너무 비싸서 안 샀어요.", note: "비싸다 trùng ㅏ rút gọn thành 비싸서", audio: "./assets/audio/g14.mp3" },
    { id: 15, branch: "aseo", branchColor: "green", branchLabel: "Lý do -아서/어서", promptVi: "Xin lỗi vì tôi đã đến muộn. (늦다)", korean: "늦어서 미안해요.", note: "늦다 có nguyên âm ㅡ -> 늦어서", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ PHƯƠNG TIỆN '으로' vs '로' (14 câu, 2 nút chọn lớn)
  particles: [
    { id: 1, sentence: "회사에 지하철 ( ? ) 가요.", hintVi: "Tôi đi đến công ty bằng tàu điện ngầm", options: ["으로", "로"], answer: "로", explanation: "지하철 có 받침 ㄹ → dùng 로 thành 지하철로." },
    { id: 2, sentence: "물건을 트럭 ( ? ) 옮겨요.", hintVi: "Tôi chở đồ bằng xe tải", options: ["으로", "로"], answer: "으로", explanation: "트럭 có 받침 ㄱ → dùng 으로 thành 트럭으로." },
    { id: 3, sentence: "공항까지 버스 ( ? ) 갔어요.", hintVi: "Tôi đã đi đến sân bay bằng xe buýt", options: ["으로", "로"], answer: "로", explanation: "버스 không có 받침 → dùng 로 thành 버스로." },
    { id: 4, sentence: "부산까지 기차 ( ? ) 얼마나 걸려요?", hintVi: "Đi tàu hỏa đến Busan mất bao lâu?", options: ["으로", "로"], answer: "로", explanation: "기차 không có 받침 → dùng 로 thành 기차로." },
    { id: 5, sentence: "제주도에 비행기 ( ? ) 갔어요.", hintVi: "Tôi đã đi đảo Jeju bằng máy bay", options: ["으로", "로"], answer: "로", explanation: "비행기 không có 받침 → dùng 로 thành 비행기로." },
    { id: 6, sentence: "시장에 오토바이 ( ? ) 와요.", hintVi: "Tôi đến chợ bằng xe máy", options: ["으로", "로"], answer: "로", explanation: "오토바이 không có 받침 → dùng 로 thành 오토바이로." },
    { id: 7, sentence: "공원에 자전거 ( ? ) 가요.", hintVi: "Tôi đi công viên bằng xe đạp", options: ["으로", "로"], answer: "로", explanation: "자전거 không có 받침 → dùng 로 thành 자전거로." },
    { id: 8, sentence: "한국에서 중국까지 배 ( ? ) 갔어요.", hintVi: "Từ Hàn Quốc đến Trung Quốc tôi đã đi bằng tàu thủy", options: ["으로", "로"], answer: "로", explanation: "배 không có 받침 → dùng 로 thành 배로." },
    { id: 9, sentence: "집에 택시 ( ? ) 돌아왔어요.", hintVi: "Tôi đã về nhà bằng taxi", options: ["으로", "로"], answer: "로", explanation: "택시 không có 받침 → dùng 로 thành 택시로." },
    { id: 10, sentence: "서울에서 대전까지 고속버스 ( ? ) 가요.", hintVi: "Từ Seoul đến Daejeon đi bằng xe buýt cao tốc", options: ["으로", "로"], answer: "로", explanation: "고속버스 không có 받침 → dùng 로 thành 고속버스로." },
    { id: 11, sentence: "기숙사에서 회사까지 마을버스 ( ? ) 와요.", hintVi: "Từ ký túc xá đến công ty đi bằng xe buýt nội khu", options: ["으로", "로"], answer: "로", explanation: "마을버스 không có 받침 → dùng 로 thành 마을버스로." },
    { id: 12, sentence: "부산까지 KTX ( ? ) 2시간 반 걸려요.", hintVi: "Đến Busan bằng KTX mất 2 tiếng rưỡi", options: ["으로", "로"], answer: "로", explanation: "KTX đọc là 케이티엑스, kết thúc bằng nguyên âm ㅡ → dùng 로." },
    { id: 13, sentence: "한국 음식을 젓가락 ( ? ) 먹어요.", hintVi: "Tôi ăn đồ ăn Hàn Quốc bằng đũa", options: ["으로", "로"], answer: "으로", explanation: "젓가락 có 받침 ㄱ → dùng 으로 thành 젓가락으로." },
    { id: 14, sentence: "이름을 볼펜 ( ? ) 쓰세요.", hintVi: "Hãy viết tên bằng bút bi", options: ["으로", "로"], answer: "으로", explanation: "볼펜 có 받침 ㄴ → dùng 으로 thành 볼펜으로." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "버스입니다.",
      svgType: "trans_q1",
      options: [
        "① Tranh xe đạp",
        "② Tranh tàu thủy",
        "③ Tranh xe buýt",
        "④ Tranh máy bay"
      ],
      correctIndex: 2,
      explanation: "버스입니다 nghĩa là 'Đây là xe buýt', tương ứng với tranh ③. ① 자전거 (xe đạp), ② 배 (tàu thủy), ④ 비행기 (máy bay)."
    },
    {
      id: 2,
      prompt: "2. 다음 중 밑줄 친 부분이 맞는 것을 고르십시오.",
      options: [
        "① 집이 가깝어서 걸어왔어요.",
        "② 오늘 피곤하서 일찍 잤어요.",
        "③ 친구를 만나아서 즐거웠어요.",
        "④ 눈이 많이 와서 차가 막혔어요."
      ],
      correctIndex: 3,
      explanation: "오다 + -아서 → 와서 (④ đúng: Tuyết rơi nhiều nên bị tắc đường). ① sai (phải là 가까워서); ② sai (phải là 피곤해서); ③ sai (phải là 만나서)."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "회사가 집에서 아주 ( ____ ). 그래서 저는 매일 걸어서 출근합니다.",
      options: [
        "① 바쁩니다",
        "② 가깝습니다",
        "③ 멋있습니다",
        "④ 괜찮습니다"
      ],
      correctIndex: 1,
      explanation: "Vì mỗi ngày đều đi bộ đi làm (걸어서 출근합니다) nên công ty rất gần nhà → 가깝습니다 (② đúng)."
    },
    {
      id: 4,
      prompt: "4. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "━━━━━━━━ 열차 승차권 ━━━━━━━━\n• 승차 일자: 2025년 7월 8일(화)\n• 구간: 서울 (11:50)  →  부산 (14:30)\n• 열차 정보: KTX 123\n• 호차 번호: 5호차   |   좌석 번호: 7A\n• 타는 곳 번호는 역에서 확인하시기 바랍니다.\n• 승차 요금: 59,800원",
      options: [
        "① 기차 타는 곳은 5번입니다.",
        "② 화요일에 부산으로 가는 기차입니다.",
        "③ 기차는 오후 2시 30분에 출발합니다.",
        "④ 기차표의 가격은 육만 원이 넘습니다."
      ],
      correctIndex: 1,
      explanation: "Vé ghi ngày 8/7/2025 (화 - thứ Ba), đi từ Seoul đến Busan → ② đúng. ① sai vì 5호차 là toa số 5, còn cửa lên tàu xem tại ga; ③ sai vì 14:30 là giờ đến (11:50 xuất phát); ④ sai vì giá vé 59,800 won (chưa tới 60,000 won)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에는 KTX, SRT와 같은 고속 열차와 새마을호, 무궁화호 등과 같은 일반 열차가 있습니다. 고속 열차는 요금이 좀 비싸지만 일반 열차보다 빠르고 편리합니다. 서울에서부터 한국의 최남단 도시인 부산까지 2시간 반쯤 걸립니다. 기차를 이용할 때는 인터넷이나 모바일 앱을 통해 표를 예매할 수 있습니다.",
      vocab: [
        { kr: "고속 열차", vi: "tàu cao tốc" },
        { kr: "일반 열차", vi: "tàu thường" },
        { kr: "요금", vi: "cước phí, giá vé" },
        { kr: "최남단", vi: "cực nam" },
        { kr: "인터넷", vi: "internet" },
        { kr: "모바일 앱", vi: "ứng dụng di động" },
        { kr: "예매하다", vi: "đặt mua vé trước" }
      ],
      translation: "Ở Hàn Quốc có tàu cao tốc như KTX, SRT và tàu thường như Saemaeul-ho, Mugunghwa-ho. Tàu cao tốc giá vé hơi đắt một chút nhưng nhanh và tiện lợi hơn tàu thường. Từ Seoul đến thành phố cực nam của Hàn Quốc là Busan mất khoảng 2 tiếng rưỡi. Khi đi tàu hỏa, bạn có thể đặt mua vé trước qua internet hoặc ứng dụng di động.",
      options: [
        "① 새마을호의 요금은 KTX보다 비쌉니다.",
        "② 새마을호와 무궁화호는 고속 열차입니다.",
        "③ 모바일 앱을 이용해서 기차표를 살 수 있습니다.",
        "④ 서울에서 일반 열차를 타면 3시간 안에 부산에 도착합니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nói có thể đặt mua vé tàu qua internet hoặc ứng dụng di động (③ đúng). ① sai vì tàu cao tốc KTX đắt hơn; ② sai vì Saemaeul-ho và Mugunghwa-ho là tàu thường (일반 열차); ④ sai vì 2 tiếng rưỡi là thời gian đi bằng tàu cao tốc."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 회사에 어떻게 와요?\n나: 저는 ( ____ ) 와요.",
      options: [
        "① 지하철로",
        "② 지하철으로",
        "③ 걸으로",
        "④ 비행기으로"
      ],
      correctIndex: 0,
      explanation: "지하철 kết thúc bằng 받침 ㄹ nên gắn 로 → 지하철로 (① đúng, ② sai). Đi bộ phải dùng 걸어서 (③ sai); 비행기 không có 받침 dùng 비행기로 (④ sai)."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 퇴근 시간이라서 차가 많이 막혔어요.",
        "② 퇴근 시간이라서 차가 많이 막히었어요.",
        "③ 집이 가깝아서 걸어왔어요.",
        "④ 어제 피곤했어서 일찍 잤어요."
      ],
      correctIndex: 0,
      explanation: "① đúng ngữ pháp. ② sai (막히다 + 어서 → 막혀서); ③ sai (가깝다 bất quy tắc ㅂ → 가까워서); ④ sai (không chia thì quá khứ -었- trước -아서/어서, phải là 피곤해서)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "버스를 타고 가다가 중간에 다른 버스로 ( ____ ).",
      options: [
        "① 갈아탔습니다",
        "② 출발했습니다",
        "③ 예매했습니다",
        "④ 걸렸습니다"
      ],
      correctIndex: 0,
      explanation: "Đang đi xe buýt rồi giữa đường chuyển sang xe buýt khác dùng 갈아타다 (đổi tuyến / chuyển xe) → 갈아탔습니다 (① đúng)."
    }
  ]
};
