const LESSON_DATA = {
  meta: {
    lessonNumber: 13,
    titleKr: "주말 활동",
    titleVi: "Hoạt động cuối tuần",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai13",
    pdfPath: "./assets/pdf/Dap_an_Bai_13_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE HOẠT ĐỘNG CUỐI TUẦN & TÂM TRẠNG (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Thể thao",
      audio: "./assets/audio/q01.mp3",
      transcript: "탁구를 치다",
      translation: "chơi bóng bàn",
      answer: "탁구를 치다",
      options: ["탁구를 치다", "축구를 하다", "헬스를 하다", "농구를 하다"],
      correctIndex: 0,
      explanation: "탁구를 치다 nghĩa là chơi bóng bàn, mở đầu bằng phụ âm bật hơi ㅌ."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Thể thao",
      audio: "./assets/audio/q02.mp3",
      transcript: "헬스를 하다",
      translation: "tập thể hình (gym)",
      answer: "헬스를 하다",
      options: ["축구를 하다", "헬스를 하다", "청소를 하다", "빨래를 하다"],
      correctIndex: 1,
      explanation: "헬스를 하다 nghĩa là tập thể hình (gym), mở đầu bằng 헬스."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Nghỉ ngơi",
      audio: "./assets/audio/q03.mp3",
      transcript: "낮잠을 자다",
      translation: "ngủ trưa",
      answer: "낮잠을 자다",
      options: ["밤에 자다", "산책하다", "낮잠을 자다", "쉬다"],
      correctIndex: 2,
      explanation: "낮잠을 자다 nghĩa là ngủ trưa (낮잠 = giấc ngủ trưa)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Tôn giáo",
      audio: "./assets/audio/q04.mp3",
      transcript: "예불을 드리다",
      translation: "lễ Phật (ở chùa)",
      answer: "예불을 드리다",
      options: ["기도를 하다", "예배를 드리다", "미사를 드리다", "예불을 드리다"],
      correctIndex: 3,
      explanation: "예불을 드리다 nghĩa là lễ Phật (ở chùa 절), khác với 예배를 드리다 (làm lễ ở nhà thờ Tin Lành)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Tôn giáo",
      audio: "./assets/audio/q05.mp3",
      transcript: "미사를 드리다",
      translation: "dự thánh lễ (nhà thờ Công giáo)",
      answer: "미사를 드리다",
      options: ["미사를 드리다", "예배를 드리다", "예불을 드리다", "기도를 하다"],
      correctIndex: 0,
      explanation: "미사를 드리다 nghĩa là dự thánh lễ (ở nhà thờ Công giáo 성당)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Địa điểm giải trí",
      audio: "./assets/audio/q06.mp3",
      transcript: "노래방",
      translation: "quán hát karaoke",
      answer: "노래방",
      options: ["피시방", "노래방", "탁구장", "헬스장"],
      correctIndex: 1,
      explanation: "노래방 là quán hát karaoke (노래 = bài hát), khác với 피시방 (quán nét)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Địa điểm giải trí",
      audio: "./assets/audio/q07.mp3",
      transcript: "피시방",
      translation: "quán internet / phòng máy tính",
      answer: "피시방",
      options: ["노래방", "운동장", "피시방", "휴게실"],
      correctIndex: 2,
      explanation: "피시방 là quán internet / phòng máy tính chơi game."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Trạng thái",
      audio: "./assets/audio/q08.mp3",
      transcript: "한가하다",
      translation: "rảnh rỗi",
      answer: "한가하다",
      options: ["바쁘다", "피곤하다", "심심하다", "한가하다"],
      correctIndex: 3,
      explanation: "한가하다 nghĩa là rảnh rỗi, trái nghĩa với 바쁘다 (bận rộn)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Trạng thái & Tâm trạng",
      audio: "./assets/audio/q09.mp3",
      transcript: "바쁘다",
      translation: "bận rộn",
      answer: "바쁘다",
      options: ["바쁘다", "한가하다", "기쁘다", "슬프다"],
      correctIndex: 0,
      explanation: "바쁘다 nghĩa là bận rộn, mở đầu bằng phụ âm ㅂ, khác với 기쁘다 (vui mừng)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Tâm trạng",
      audio: "./assets/audio/q10.mp3",
      transcript: "기쁘다",
      translation: "vui mừng",
      answer: "기쁘다",
      options: ["바쁘다", "기쁘다", "슬프다", "피곤하다"],
      correctIndex: 1,
      explanation: "기쁘다 nghĩa là vui mừng, mở đầu bằng phụ âm ㄱ."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Tâm trạng",
      audio: "./assets/audio/q11.mp3",
      transcript: "슬프다",
      translation: "buồn bã",
      answer: "슬프다",
      options: ["기쁘다", "즐겁다", "슬프다", "심심하다"],
      correctIndex: 2,
      explanation: "슬프다 nghĩa là buồn bã, mở đầu bằng phụ âm ㅅ."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Tâm trạng",
      audio: "./assets/audio/q12.mp3",
      transcript: "심심하다",
      translation: "buồn chán, nhạt nhẽo",
      answer: "심심하다",
      options: ["즐겁다", "재미있다", "싱싱하다", "심심하다"],
      correctIndex: 3,
      explanation: "심심하다 nghĩa là buồn chán, nhạt nhẽo (do không có việc gì làm), khác với 싱싱하다 (tươi ngon)."
    }
  ],

  // TAB 2: FLASHCARD HOẠT ĐỘNG CUỐI TUẦN, TÂM TRẠNG & TỪ VỰNG EPS (36 thẻ đơn lẻ)
  vocab: [
    // Nhóm 1: Hoạt động cuối tuần (12 thẻ - blue)
    { id: 1, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "đá bóng", korean: "축구하다", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "tập thể hình (gym)", korean: "헬스를 하다", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "chơi bóng bàn", korean: "탁구를 치다", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "gặp người đồng hương", korean: "고향 사람을 만나다", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "ăn món ăn quê hương", korean: "고향 음식을 먹다", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "đến thăm nhà bạn", korean: "친구 집을 방문하다", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "đi nhà thờ Tin Lành", korean: "교회에 가다", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "đi chùa", korean: "절에 가다", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "đi thánh đường Hồi giáo", korean: "사원에 가다", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "cầu nguyện", korean: "기도를 하다", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "ngủ trưa", korean: "낮잠을 자다", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "blue", groupLabel: "Hoạt động cuối tuần", meaning: "hát karaoke ở quán hát", korean: "노래방에서 노래를 부르다", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Trạng thái & Tâm trạng (12 thẻ - green)
    { id: 13, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "có thời gian", korean: "시간이 있다", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "không có thời gian", korean: "시간이 없다", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "nhiều việc", korean: "일이 많다", audio: "./assets/audio/v15.mp3" },
    { id: 16, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "ít việc", korean: "일이 적다", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "có hẹn", korean: "약속이 있다", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "không có hẹn", korean: "약속이 없다", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "bận rộn", korean: "바쁘다", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "rảnh rỗi", korean: "한가하다", audio: "./assets/audio/v20.mp3" },
    { id: 21, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "vui mừng", korean: "기쁘다", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "buồn bã", korean: "슬프다", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "vui tươi, thích thú", korean: "즐겁다", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "green", groupLabel: "Trạng thái & Tâm trạng", meaning: "buồn chán", korean: "심심하다", audio: "./assets/audio/v24.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: 25, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đạo Tin Lành", korean: "개신교", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đạo Phật / Phật giáo", korean: "불교", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đạo Thiên Chúa / Công giáo", korean: "천주교", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đạo Hồi / Hồi giáo", korean: "이슬람교", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "nhà thờ Công giáo", korean: "성당", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "làm lễ (nhà thờ Tin Lành)", korean: "예배를 드리다", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "dự thánh lễ (nhà thờ Công giáo)", korean: "미사를 드리다", audio: "./assets/audio/v31.mp3" },
    { id: 32, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tín đồ, người theo đạo", korean: "신자", audio: "./assets/audio/v32.mp3" },
    { id: 33, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Lễ Phật Đản", korean: "부처님 오신 날", audio: "./assets/audio/v33.mp3" },
    { id: 34, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bị hỏng, hư hỏng", korean: "고장이 나다", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đi dạo", korean: "산책하다", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "sở thích", korean: "취미", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄹ 거예요' & '못' (15 thẻ)
  grammar: [
    { id: 1, branch: "future", branchColor: "blue", branchLabel: "Tương lai -(으)ㄹ 거예요", promptVi: "Tôi sẽ chơi bóng bàn cùng bạn. (치다)", korean: "친구하고 탁구를 칠 거예요.", note: "치다 không có 받침 → gắn ㄹ 거예요.", audio: "./assets/audio/g01.mp3" },
    { id: 2, branch: "future", branchColor: "blue", branchLabel: "Tương lai -(으)ㄹ 거예요", promptVi: "Tôi sẽ ăn món ăn quê hương. (먹다)", korean: "고향 음식을 먹을 거예요.", note: "먹다 có 받침 ㄱ → gắn 을 거예요.", audio: "./assets/audio/g02.mp3" },
    { id: 3, branch: "future", branchColor: "blue", branchLabel: "Tương lai -(으)ㄹ 거예요", promptVi: "Tôi sẽ nấu món ăn quê hương. (만들다)", korean: "고향 음식을 만들 거예요.", note: "만들다 có gốc ㄹ → giữ nguyên ㄹ rồi gắn 거예요.", audio: "./assets/audio/g03.mp3" },
    { id: 4, branch: "future", branchColor: "blue", branchLabel: "Tương lai -(으)ㄹ 거예요", promptVi: "Tôi sẽ nghe nhạc ở ký túc xá. (듣다)", korean: "기숙사에서 음악을 들을 거예요.", note: "듣다 chia bất quy tắc ㄷ → đổi ㄷ thành ㄹ rồi gắn 을 거예요.", audio: "./assets/audio/g04.mp3" },
    { id: 5, branch: "future", branchColor: "blue", branchLabel: "Tương lai -(으)ㄹ 거예요", promptVi: "Tôi sẽ đi bộ ở công viên. (걷다)", korean: "공원에서 걸을 거예요.", note: "걷다 chia bất quy tắc ㄷ → đổi ㄷ thành ㄹ rồi gắn 을 거예요.", audio: "./assets/audio/g05.mp3" },
    { id: 6, branch: "future", branchColor: "blue", branchLabel: "Tương lai -(으)ㄹ 거예요", promptVi: "Phương chắc là đang ở công ty. (있다)", korean: "프엉은 지금 회사에 있을 거예요.", note: "Chủ ngữ ngôi 3: -(으)ㄹ 거예요 diễn tả sự phỏng đoán.", audio: "./assets/audio/g06.mp3" },
    { id: 7, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Tôi không uống được rượu. (마시다)", korean: "저는 술을 못 마셔요.", note: "마시다 là động từ thường → đặt 못 phía trước.", audio: "./assets/audio/g07.mp3" },
    { id: 8, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Vì bận nên tôi không gặp bạn được. (만나다)", korean: "바빠서 친구를 못 만나요.", note: "만나다 là động từ thường → đặt 못 phía trước.", audio: "./assets/audio/g08.mp3" },
    { id: 9, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Em tôi không đọc được tiếng Hàn. (읽다)", korean: "동생은 한국어를 못 읽어요.", note: "읽다 là động từ thường → đặt 못 phía trước.", audio: "./assets/audio/g09.mp3" },
    { id: 10, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Anh trai tôi không ăn được thịt lợn. (먹다)", korean: "형은 돼지고기를 못 먹어요.", note: "먹다 là động từ thường → đặt 못 phía trước.", audio: "./assets/audio/g10.mp3" },
    { id: 11, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Bàn ủi bị hỏng nên không ủi quần áo được. (다리다)", korean: "다리미가 고장이 나서 옷을 못 다려요.", note: "다리다 là động từ thường → đặt 못 phía trước.", audio: "./assets/audio/g11.mp3" },
    { id: 12, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Vì không có thời gian nên không học bài được. (공부하다)", korean: "시간이 없어서 공부 못 해요.", note: "공부하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa.", audio: "./assets/audio/g12.mp3" },
    { id: 13, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Vì ốm nên tôi đã không đi làm được. (출근하다)", korean: "아파서 회사에 출근 못 했어요.", note: "출근하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa.", audio: "./assets/audio/g13.mp3" },
    { id: 14, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Vì trời mưa nên đã không đi dạo được. (산책하다)", korean: "비가 와서 산책 못 했어요.", note: "산책하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa.", audio: "./assets/audio/g14.mp3" },
    { id: 15, branch: "mot", branchColor: "green", branchLabel: "Phủ định khả năng 못", promptVi: "Vì ngủ muộn nên tôi đã không dậy sớm được. (일어나다)", korean: "늦게 자서 일찍 일어나지 못했어요.", note: "Dùng -지 못하다 gắn sau gốc động từ (dạng trang trọng hơn 못).", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY VỊ TRÍ PHỦ ĐỊNH '못' (14 câu - chọn cụm tiếng Hàn đúng, không hiện gợi ý tiếng Việt)
  particles: [
    {
      id: 1,
      sentence: "저는 ( _______ ).",
      options: ["술을 못 마셔요", "못 술을 마셔요"],
      answer: "술을 못 마셔요",
      explanation: "마시다 là động từ thường → đặt 못 ngay trước động từ: 술을 못 마셔요."
    },
    {
      id: 2,
      sentence: "시간이 없어서 ( _______ ).",
      options: ["못 공부해요", "공부 못 해요"],
      answer: "공부 못 해요",
      explanation: "공부하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 공부 못 해요."
    },
    {
      id: 3,
      sentence: "바빠서 ( _______ ).",
      options: ["친구를 못 만나요", "못 친구를 만나요"],
      answer: "친구를 못 만나요",
      explanation: "만나다 là động từ thường → đặt 못 ngay trước động từ: 친구를 못 만나요."
    },
    {
      id: 4,
      sentence: "아파서 회사에 ( _______ ).",
      options: ["못 출근했어요", "출근 못 했어요"],
      answer: "출근 못 했어요",
      explanation: "출근하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 출근 못 했어요."
    },
    {
      id: 5,
      sentence: "형은 ( _______ ).",
      options: ["못 돼지고기를 먹어요", "돼지고기를 못 먹어요"],
      answer: "돼지고기를 못 먹어요",
      explanation: "먹다 là động từ thường → đặt 못 ngay trước động từ: 돼지고기를 못 먹어요."
    },
    {
      id: 6,
      sentence: "비가 와서 ( _______ ).",
      options: ["산책 못 했어요", "못 산책했어요"],
      answer: "산책 못 했어요",
      explanation: "산책하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 산책 못 했어요."
    },
    {
      id: 7,
      sentence: "다리미가 고장이 나서 ( _______ ).",
      options: ["옷을 못 다려요", "못 옷을 다려요"],
      answer: "옷을 못 다려요",
      explanation: "다리다 là động từ thường → đặt 못 ngay trước động từ: 옷을 못 다려요."
    },
    {
      id: 8,
      sentence: "일이 많아서 ( _______ ).",
      options: ["못 운동해요", "운동 못 해요"],
      answer: "운동 못 해요",
      explanation: "운동하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 운동 못 해요."
    },
    {
      id: 9,
      sentence: "동생은 ( _______ ).",
      options: ["못 한국어를 읽어요", "한국어를 못 읽어요"],
      answer: "한국어를 못 읽어요",
      explanation: "읽다 là động từ thường → đặt 못 ngay trước động từ: 한국어를 못 읽어요."
    },
    {
      id: 10,
      sentence: "청소기가 고장이 나서 ( _______ ).",
      options: ["청소 못 했어요", "못 청소했어요"],
      answer: "청소 못 했어요",
      explanation: "청소하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 청소 못 했어요."
    },
    {
      id: 11,
      sentence: "표가 없어서 ( _______ ).",
      options: ["영화를 못 봤어요", "못 영화를 봤어요"],
      answer: "영화를 못 봤어요",
      explanation: "보다 là động từ thường → đặt 못 ngay trước động từ: 영화를 못 봤어요."
    },
    {
      id: 12,
      sentence: "너무 바빠서 ( _______ ).",
      options: ["못 전화했어요", "전화 못 했어요"],
      answer: "전화 못 했어요",
      explanation: "전화하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 전화 못 했어요."
    },
    {
      id: 13,
      sentence: "돈이 없어서 ( _______ ).",
      options: ["쇼핑 못 했어요", "못 쇼핑했어요"],
      answer: "쇼핑 못 했어요",
      explanation: "쇼핑하다 là Danh từ + 하다 → tách đôi chèn 못 vào giữa: 쇼핑 못 했어요."
    },
    {
      id: 14,
      sentence: "기숙사가 시끄러워서 ( _______ ).",
      options: ["못 잠을 잤어요", "잠을 못 잤어요"],
      answer: "잠을 못 잤어요",
      explanation: "자다 là động từ thường → đặt 못 ngay trước động từ: 잠을 못 잤어요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "기도를 하고 있습니다.",
      svgType: "weekend_q1",
      options: [
        "① Tranh đang đá bóng",
        "② Tranh đang chắp tay cầu nguyện",
        "③ Tranh đang ngủ trưa",
        "④ Tranh đang hát karaoke"
      ],
      correctIndex: 1,
      explanation: "기도를 하고 있습니다 nghĩa là 'Đang cầu nguyện', tương ứng với tranh ②. ① 축구하다 (đá bóng), ③ 낮잠을 자다 (ngủ trưa), ④ 노래를 부르다 (hát karaoke)."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 관계있는 것은 무엇입니까?",
      box: "슬프다",
      options: [
        "① 재료",
        "② 치료",
        "③ 활동",
        "④ 기분"
      ],
      correctIndex: 3,
      explanation: "슬프다 (buồn bã) là từ chỉ tâm trạng, cảm xúc → liên quan đến ④ 기분 (tâm trạng). ① 재료 (nguyên liệu), ② 치료 (điều trị), ③ 활동 (hoạt động)."
    },
    {
      id: 3,
      prompt: "3. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "① 오늘은 날씨가 정말 추우네요.",
        "② 어머니께서 음식을 만들십니다.",
        "③ 기숙사에서 음악을 들을 거예요.",
        "④ 제가 이따가 휴게실을 청소핼게요."
      ],
      correctIndex: 2,
      explanation: "듣다 chia bất quy tắc ㄷ thành 들을 거예요 → ③ đúng. ① sai (phải là 춥네요); ② sai (만들다 bỏ ㄹ trước -시- thành 만드십니다); ④ sai chính tả (phải là 청소할게요)."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "요즘 일이 많아서 너무 ( ____ ). 쉴 시간이 별로 없어서 너무 피곤합니다.",
      options: [
        "① 바쁩니다",
        "② 편합니다",
        "③ 심심합니다",
        "④ 한가합니다"
      ],
      correctIndex: 0,
      explanation: "Dạo này nhiều việc, hầu như không có thời gian nghỉ nên rất mệt → ① 바쁩니다 (bận rộn). ② 편합니다 (thoải mái), ③ 심심합니다 (buồn chán), ④ 한가합니다 (rảnh rỗi)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에는 개신교를 믿는 사람이 가장 많고, 다음으로 불교, 천주교의 순입니다. 이슬람교 등 기타 종교를 믿는 사람은 아주 적습니다. 신자 중에는 남성보다 여성이 많고, 나이가 적은 사람보다는 나이가 많은 사람의 비율이 더 높습니다. 그런데 종교를 가진 사람보다는 종교가 없는 사람이 더 많습니다.",
      vocab: [
        { kr: "개신교", vi: "đạo Tin Lành" },
        { kr: "불교", vi: "đạo Phật / Phật giáo" },
        { kr: "천주교", vi: "đạo Thiên Chúa / Công giáo" },
        { kr: "이슬람교", vi: "đạo Hồi" },
        { kr: "기타", vi: "khác, ngoài ra" },
        { kr: "신자", vi: "tín đồ, người theo đạo" },
        { kr: "비율", vi: "tỉ lệ" },
        { kr: "종교가 없다", vi: "không có tôn giáo" }
      ],
      translation: "Ở Hàn Quốc, người theo đạo Tin Lành nhiều nhất, tiếp theo là thứ tự đạo Phật, đạo Công giáo. Người theo các tôn giáo khác như đạo Hồi rất ít. Trong số các tín đồ, nữ giới nhiều hơn nam giới, và tỉ lệ người lớn tuổi cao hơn người ít tuổi. Tuy nhiên, số người không theo tôn giáo nhiều hơn số người có tôn giáo.",
      options: [
        "① 남성 신자의 수가 여성 신자보다 훨씬 더 많습니다.",
        "② 한국에서 가장 많은 신자를 가진 종교는 불교입니다.",
        "③ 종교가 없는 사람이 종교를 가진 사람보다 많습니다.",
        "④ 나이가 적은 사람이 신앙을 가진 경우가 더 많습니다."
      ],
      correctIndex: 2,
      explanation: "Câu cuối đoạn văn nêu rõ '종교를 가진 사람보다는 종교가 없는 사람이 더 많습니다' → ③ đúng. ① sai (nữ nhiều hơn nam); ② sai (đạo Tin Lành nhiều nhất); ④ sai (người lớn tuổi tỉ lệ cao hơn)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 일요일에 뭐 할 거예요?\n나: 친구하고 탁구를 ( ____ ).",
      options: [
        "① 칠 거예요",
        "② 치을 거예요",
        "③ 칠 게요",
        "④ 쳤을 거예요"
      ],
      correctIndex: 0,
      explanation: "치다 không có 받침 nên gắn ㄹ 거예요 → ① 칠 거예요 (sẽ chơi). Câu hỏi hỏi về kế hoạch Chủ nhật nên dùng thì tương lai."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 시간이 없어서 숙제를 못 했어요.",
        "② 시간이 없어서 못 숙제했어요.",
        "③ 내일 친구하고 공원에서 걷을 거예요.",
        "④ 동생은 술을 안 못 마셔요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 숙제하다 (Danh từ + 하다) chèn 못 vào giữa thành 숙제를 못 했어요. ② sai vị trí 못; ③ sai (걷다 bất quy tắc ㄷ phải là 걸을 거예요); ④ sai (không dùng cả 안 và 못 cùng lúc)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "불교 신자들은 주말에 ( ____ )에 가서 예불을 드립니다.",
      options: [
        "① 절",
        "② 교회",
        "③ 성당",
        "④ 사원"
      ],
      correctIndex: 0,
      explanation: "Tín đồ Phật giáo (불교 신자) đi chùa (① 절) để lễ Phật (예불을 드리다). ② 교회 (nhà thờ Tin Lành), ③ 성당 (nhà thờ Công giáo), ④ 사원 (thánh đường Hồi giáo)."
    }
  ]
};
