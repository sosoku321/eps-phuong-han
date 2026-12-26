const LESSON_DATA = {
  meta: {
    lessonNumber: 48,
    titleKr: "선체 건조",
    titleVi: "Đóng thân tàu",
    pdfPath: "./assets/pdf/Dap_an_Bai_48_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai48"
  },

  // TAB 1: LUYỆN NGHE SƠN THÂN TÀU & GIÀN GIÁO ỐNG THÉP (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Bộ phận tàu thủy",
      audio: "./assets/audio/q01.mp3",
      transcript: "선수부",
      translation: "mũi tàu",
      answer: "선수부",
      options: ["선수부", "중앙부", "선미부", "갑판"],
      correctIndex: 0,
      explanation: "선수부 là mũi tàu, khác với 중앙부 (giữa thân tàu) và 선미부 (đuôi tàu)."
    },
    {
      id: 2,
      level: "Cấp 1 — Bộ phận tàu thủy",
      audio: "./assets/audio/q02.mp3",
      transcript: "선미부",
      translation: "đuôi tàu",
      answer: "선미부",
      options: ["선수부", "선미부", "중앙부", "조타실"],
      correctIndex: 1,
      explanation: "선미부 là đuôi tàu (khu vực có chân vịt 프로펠러)."
    },
    {
      id: 3,
      level: "Cấp 1 — Bộ phận tàu thủy",
      audio: "./assets/audio/q03.mp3",
      transcript: "조타실",
      translation: "buồng lái",
      answer: "조타실",
      options: ["선원실", "갑판", "조타실", "선체"],
      correctIndex: 2,
      explanation: "조타실 là buồng lái, khác với 선원실 (phòng nghỉ của thuyền viên)."
    },
    {
      id: 4,
      level: "Cấp 1 — Bộ phận tàu thủy",
      audio: "./assets/audio/q04.mp3",
      transcript: "선원실",
      translation: "phòng thuyền viên",
      answer: "선원실",
      options: ["조타실", "갑판", "선미부", "선원실"],
      correctIndex: 3,
      explanation: "선원실 là phòng thuyền viên trên tàu."
    },
    {
      id: 5,
      level: "Cấp 2 — Lỗi bề mặt",
      audio: "./assets/audio/q05.mp3",
      transcript: "부식",
      translation: "ăn mòn",
      answer: "부식",
      options: ["부식", "균열", "변색", "물기"],
      correctIndex: 0,
      explanation: "부식 là sự ăn mòn (kim loại bị gỉ), khác với 균열 (vết nứt) và 변색 (biến màu)."
    },
    {
      id: 6,
      level: "Cấp 2 — Lỗi bề mặt",
      audio: "./assets/audio/q06.mp3",
      transcript: "균열",
      translation: "vết nứt",
      answer: "균열",
      options: ["녹", "균열", "부식", "변색"],
      correctIndex: 1,
      explanation: "균열 là vết nứt trên bề mặt (금이 가다)."
    },
    {
      id: 7,
      level: "Cấp 2 — Thiết bị sơn",
      audio: "./assets/audio/q07.mp3",
      transcript: "에어리스 스프레이 건",
      translation: "súng phun sơn áp lực cao",
      answer: "에어리스 스프레이 건",
      options: ["에어 스프레이 건", "도료 호스", "에어리스 스프레이 건", "에어리스 스프레이 펌프"],
      correctIndex: 2,
      explanation: "에어리스 스프레이 건 là súng phun sơn không khí (áp lực cao) dùng để sơn diện tích rộng trong thời gian ngắn."
    },
    {
      id: 8,
      level: "Cấp 2 — Thiết bị sơn",
      audio: "./assets/audio/q08.mp3",
      transcript: "에어 스프레이 건",
      translation: "súng phun sơn khí",
      answer: "에어 스프레이 건",
      options: ["에어리스 스프레이 건", "도료 호스", "고압 분사기", "에어 스프레이 건"],
      correctIndex: 3,
      explanation: "에어 스프레이 건 là súng phun sơn dùng khí nén."
    },
    {
      id: 9,
      level: "Cấp 3 — Cấu tạo giàn giáo",
      audio: "./assets/audio/q09.mp3",
      transcript: "띠장",
      translation: "thanh giằng ngang",
      answer: "띠장",
      options: ["띠장", "가새", "비계기둥", "밑둥잡이"],
      correctIndex: 0,
      explanation: "띠장 là thanh giằng ngang (수평) gắn vào cột giàn giáo để đỡ sàn thao tác."
    },
    {
      id: 10,
      level: "Cấp 3 — Cấu tạo giàn giáo",
      audio: "./assets/audio/q10.mp3",
      transcript: "가새",
      translation: "thanh giằng chéo",
      answer: "가새",
      options: ["띠장", "가새", "비계기둥", "장선"],
      correctIndex: 1,
      explanation: "가새 là thanh giằng chéo (대각선) giúp tăng độ ổn định cho giàn giáo."
    },
    {
      id: 11,
      level: "Cấp 3 — Cấu tạo giàn giáo",
      audio: "./assets/audio/q11.mp3",
      transcript: "비계기둥",
      translation: "cột giàn giáo",
      answer: "비계기둥",
      options: ["띠장", "가새", "비계기둥", "작업발판"],
      correctIndex: 2,
      explanation: "비계기둥 là cột giàn giáo dựng thẳng đứng (수직)."
    },
    {
      id: 12,
      level: "Cấp 3 — Cấu tạo giàn giáo",
      audio: "./assets/audio/q12.mp3",
      transcript: "밑둥잡이",
      translation: "thanh giằng chân đáy",
      answer: "밑둥잡이",
      options: ["밑받침 철물", "깔판", "안전난간", "밑둥잡이"],
      correctIndex: 3,
      explanation: "밑둥잡이 là thanh giằng chân đáy, giữ cho cột giàn giáo không bị rung lắc."
    }
  ],

  // TAB 2: FLASHCARD ĐÓNG TÀU, GIÀN GIÁO & TỪ VỰNG EPS (59 thẻ đơn lẻ; 1 thẻ = 1 từ; không phiên âm ngoặc vuông)
  vocab: [
    // Nhóm 1: Sơn thân tàu (24 thẻ - blue)
    { id: "v01", group: "Sơn thân tàu", color: "blue", vi: "thân tàu", kr: "선체", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "Sơn thân tàu", color: "blue", vi: "boong tàu", kr: "갑판", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "Sơn thân tàu", color: "blue", vi: "buồng lái", kr: "조타실", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "Sơn thân tàu", color: "blue", vi: "phòng thuyền viên", kr: "선원실", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "Sơn thân tàu", color: "blue", vi: "chân vịt", kr: "프로펠러", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "Sơn thân tàu", color: "blue", vi: "mũi tàu", kr: "선수부", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "Sơn thân tàu", color: "blue", vi: "giữa thân tàu", kr: "중앙부", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "Sơn thân tàu", color: "blue", vi: "đuôi tàu", kr: "선미부", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "Sơn thân tàu", color: "blue", vi: "biến màu, phai màu", kr: "변색", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "Sơn thân tàu", color: "blue", vi: "vết nứt", kr: "균열", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "Sơn thân tàu", color: "blue", vi: "bị nứt", kr: "금이 가다", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "Sơn thân tàu", color: "blue", vi: "gỉ sắt", kr: "녹", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "Sơn thân tàu", color: "blue", vi: "súng phun sơn khí", kr: "에어 스프레이 건", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "Sơn thân tàu", color: "blue", vi: "súng phun sơn áp lực cao", kr: "에어리스 스프레이 건", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "Sơn thân tàu", color: "blue", vi: "ống dẫn sơn (paint hose)", kr: "페인트 호스", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "Sơn thân tàu", color: "blue", vi: "ống dẫn sơn (doryo hose)", kr: "도료 호스", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "Sơn thân tàu", color: "blue", vi: "máy bơm phun sơn không khí", kr: "에어리스 스프레이 펌프", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "Sơn thân tàu", color: "blue", vi: "phun, xịt sơn", kr: "분사하다", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "Sơn thân tàu", color: "blue", vi: "hơi ẩm, nước đọng", kr: "물기", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "Sơn thân tàu", color: "blue", vi: "ăn mòn", kr: "부식", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "Sơn thân tàu", color: "blue", vi: "diện tích", kr: "면적", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "Sơn thân tàu", color: "blue", vi: "trơn nhẵn", kr: "매끄럽다", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "Sơn thân tàu", color: "blue", vi: "hoàn thiện", kr: "마무리하다", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "Sơn thân tàu", color: "blue", vi: "đều đặn", kr: "골고루", audio: "./assets/audio/v24.mp3" },

    // Nhóm 2: Giàn giáo ống thép (23 thẻ - green)
    { id: "v25", group: "Giàn giáo ống thép", color: "green", vi: "dây an toàn", kr: "안전 로프", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "Giàn giáo ống thép", color: "green", vi: "lan can an toàn", kr: "안전난간", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "Giàn giáo ống thép", color: "green", vi: "sàn thao tác", kr: "작업발판", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "Giàn giáo ống thép", color: "green", vi: "ván lót chân", kr: "깔판", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "Giàn giáo ống thép", color: "green", vi: "cột giàn giáo", kr: "비계기둥", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "Giàn giáo ống thép", color: "green", vi: "dầm ngang đỡ sàn", kr: "장선", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "Giàn giáo ống thép", color: "green", vi: "thanh giằng ngang", kr: "띠장", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "Giàn giáo ống thép", color: "green", vi: "thanh giằng chéo", kr: "가새", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "Giàn giáo ống thép", color: "green", vi: "thanh giằng chân đáy", kr: "밑둥잡이", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "Giàn giáo ống thép", color: "green", vi: "đế sắt chân giàn giáo", kr: "밑받침 철물", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "Giàn giáo ống thép", color: "green", vi: "nằm ngang", kr: "수평", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "Giàn giáo ống thép", color: "green", vi: "thẳng đứng", kr: "수직", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "Giàn giáo ống thép", color: "green", vi: "đường chéo", kr: "대각선", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "Giàn giáo ống thép", color: "green", vi: "tính ổn định", kr: "안정성", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "Giàn giáo ống thép", color: "green", vi: "thanh chống đỡ", kr: "지지대", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "Giàn giáo ống thép", color: "green", vi: "dựng lên", kr: "세우다", audio: "./assets/audio/v40.mp3" },
    { id: "v41", group: "Giàn giáo ống thép", color: "green", vi: "tạm thời", kr: "임시로", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "Giàn giáo ống thép", color: "green", vi: "kết cấu", kr: "구조물", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "Giàn giáo ống thép", color: "green", vi: "hiệu suất", kr: "능률", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "Giàn giáo ống thép", color: "green", vi: "khách hàng", kr: "고객", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "Giàn giáo ống thép", color: "green", vi: "chất lượng", kr: "품질", audio: "./assets/audio/v45.mp3" },
    { id: "v46", group: "Giàn giáo ống thép", color: "green", vi: "định kỳ", kr: "정기적", audio: "./assets/audio/v46.mp3" },
    { id: "v47", group: "Giàn giáo ống thép", color: "green", vi: "hỏng hóc", kr: "고장", audio: "./assets/audio/v47.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v48", group: "Từ vựng EPS bổ sung", color: "orange", vi: "ngành đóng tàu", kr: "조선업", audio: "./assets/audio/v48.mp3" },
    { id: "v49", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tàu thủy, tàu lớn", kr: "선박", audio: "./assets/audio/v49.mp3" },
    { id: "v50", group: "Từ vựng EPS bổ sung", color: "orange", vi: "đóng (tàu) / xây dựng", kr: "건조하다", audio: "./assets/audio/v50.mp3" },
    { id: "v51", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tàu chuyên dụng", kr: "특수 선박", audio: "./assets/audio/v51.mp3" },
    { id: "v52", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tàu chở khí đốt (gas)", kr: "가스운반선", audio: "./assets/audio/v52.mp3" },
    { id: "v53", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tàu chở dầu", kr: "유조선", audio: "./assets/audio/v53.mp3" },
    { id: "v54", group: "Từ vựng EPS bổ sung", color: "orange", vi: "tàu chở container", kr: "컨테이너선", audio: "./assets/audio/v54.mp3" },
    { id: "v55", group: "Từ vựng EPS bổ sung", color: "orange", vi: "năng lực cạnh tranh", kr: "경쟁력", audio: "./assets/audio/v55.mp3" },
    { id: "v56", group: "Từ vựng EPS bổ sung", color: "orange", vi: "suy thoái kinh tế", kr: "경기 침체", audio: "./assets/audio/v56.mp3" },
    { id: "v57", group: "Từ vựng EPS bổ sung", color: "orange", vi: "đổi mới công nghệ", kr: "기술 혁신", audio: "./assets/audio/v57.mp3" },
    { id: "v58", group: "Từ vựng EPS bổ sung", color: "orange", vi: "kế hoạch làm việc", kr: "작업 계획서", audio: "./assets/audio/v58.mp3" },
    { id: "v59", group: "Từ vựng EPS bổ sung", color: "orange", vi: "công việc ngoài trời", kr: "야외 작업", audio: "./assets/audio/v59.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-아지다/어지다' & '-는/(으)ㄴ 덕분에' (15 thẻ)
  // Mặt trước chỉ ghi tình huống tiếng Việt + từ gốc trong ngoặc (KHÔNG ghi chú thích quy tắc ngữ pháp)
  grammar: [
    {
      id: "g01",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Đơn hàng máy tiện tăng nên việc làm ca đêm nhiều lên rồi. (많다)",
      answer: "선반 주문이 늘어서 야간 작업이 많아졌어요.",
      note: "많다 nguyên âm ㅏ -> 많아졌어요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Nhờ sơn xong nên thân tàu đã trở nên sạch sẽ. (깨끗하다)",
      answer: "도장 작업을 해서 선체가 깨끗해졌습니다.",
      note: "하다 -> 해지다",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Máy mới về nên tốc độ làm việc nhanh hơn rồi. (빠르다)",
      answer: "새 기계가 들어와서 작업 속도가 빨라졌어요.",
      note: "빠르다 bất quy tắc ㅡ -> 빨라졌어요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Vì loại bỏ gỉ sắt trên thân tàu nên bề mặt đã trơn nhẵn hơn. (매끄럽다)",
      answer: "선체의 녹을 제거해서 표면이 매끄러워졌어요.",
      note: "매끄럽다 bất quy tắc ㅂ -> 매끄러워졌어요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Làm việc sơn lâu nên không khí trong xưởng xấu đi rồi. (나쁘다)",
      answer: "도장 작업을 오래 해서 작업장 공기가 나빠졌어요.",
      note: "나쁘다 bất quy tắc ㅡ -> 나빠졌어요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Bây giờ tôi đã trở nên quen thuộc với cuộc sống Hàn Quốc. (익숙하다)",
      answer: "이제 한국 생활에 익숙해졌어요.",
      note: "하다 -> 해지다",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Vì bề mặt sạch sẽ nên sơn được quét bám rất tốt. (칠하다)",
      answer: "표면이 깨끗해서 페인트가 잘 칠해져요.",
      note: "Động từ + -어지다 -> 칠해져요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "ajida",
      branchLabel: "-아지다/어지다",
      prompt: "Thân tàu được làm bằng thép tấm chống ăn mòn. (만들다)",
      answer: "선체는 부식에 강한 철판으로 만들어져요.",
      note: "만들다 -> 만들어져요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ giỏi tiếng Hàn nên cuộc sống ở Hàn thoải mái. (잘하다)",
      answer: "한국어를 잘하는 덕분에 한국 생활이 편해요.",
      note: "Hiện tại động từ + -는 덕분에",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ lắp đặt giàn giáo chắc chắn nên có thể làm việc an toàn. (설치하다)",
      answer: "비계를 튼튼하게 설치한 덕분에 안전하게 작업할 수 있습니다.",
      note: "Quá khứ không 받침 -> -ㄴ 덕분에",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ căn bằng phẳng tốt nên sàn thao tác được lắp chắc chắn. (맞추다)",
      answer: "수평을 잘 맞춘 덕분에 발판이 튼튼하게 설치되었습니다.",
      note: "Quá khứ không 받침 -> -ㄴ 덕분에",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ sử dụng thiết bị mới nhất nên tốc độ làm việc nhanh lên. (사용하다)",
      answer: "최신 장비를 사용한 덕분에 작업 속도가 빨라졌어요.",
      note: "Quá khứ không 받침 -> -ㄴ 덕분에",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ quản lý chất lượng tốt nên độ hài lòng khách hàng tăng lên. (잘하다)",
      answer: "품질 관리를 잘한 덕분에 고객 만족도가 높아졌습니다.",
      note: "Quá khứ không 받침 -> -ㄴ 덕분에",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ lắp đặt dây an toàn nên đã phòng ngừa được tai nạn. (설치하다)",
      answer: "안전 로프를 설치한 덕분에 사고를 예방할 수 있었습니다.",
      note: "Quá khứ không 받침 -> -ㄴ 덕분에",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "deokbune",
      branchLabel: "-는/(으)ㄴ 덕분에",
      prompt: "Nhờ các công nhân giàu kinh nghiệm nên công việc xong sớm. (작업자들)",
      answer: "경험이 많은 작업자들 덕분에 일이 빨리 끝났습니다.",
      note: "Danh từ + 덕분에",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아지다 / -어지다 / -해지다' (14 câu, 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "야간 작업이 ( ? )어요.",
      hintVi: "많다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-아지다",
      explanation: "많다 nguyên âm ㅏ -> 많아졌어요."
    },
    {
      id: 2,
      sentence: "작업 속도가 ( ? )어요.",
      hintVi: "빠르다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-아지다",
      explanation: "빠르다 bất quy tắc ㅡ -> 빨라졌어요."
    },
    {
      id: 3,
      sentence: "작업장 공기가 ( ? )어요.",
      hintVi: "나쁘다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-아지다",
      explanation: "나쁘다 bất quy tắc ㅡ -> 나빠졌어요."
    },
    {
      id: 4,
      sentence: "작업 환경이 ( ? )어요.",
      hintVi: "좋다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-아지다",
      explanation: "좋다 nguyên âm ㅗ -> 좋아졌어요."
    },
    {
      id: 5,
      sentence: "여름이라서 낮이 ( ? )어요.",
      hintVi: "길다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-어지다",
      explanation: "길다 nguyên âm ㅣ -> 길어졌어요."
    },
    {
      id: 6,
      sentence: "표면이 ( ? )어요.",
      hintVi: "매끄럽다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-어지다",
      explanation: "매끄럽다 bất quy tắc ㅂ -> 매끄러워졌어요."
    },
    {
      id: 7,
      sentence: "페인트가 잘 ( ? ).",
      hintVi: "칠하다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-해지다",
      explanation: "하다 -> 해지다 (칠하다 + -아/어지다 rút gọn thành 칠해져요 — động từ diễn tả hành động tự xảy ra/bị động)."
    },
    {
      id: 8,
      sentence: "선체가 철판으로 ( ? ).",
      hintVi: "만들다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-어지다",
      explanation: "만들다 nguyên âm ㅡ -> 만들어져요."
    },
    {
      id: 9,
      sentence: "상자가 창고로 ( ? ).",
      hintVi: "옮기다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-어지다",
      explanation: "옮기다 nguyên âm ㅣ -> 옮겨져요."
    },
    {
      id: 10,
      sentence: "선체 표면이 ( ? )어요.",
      hintVi: "깨끗하다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-해지다",
      explanation: "하다 -> 깨끗해졌어요."
    },
    {
      id: 11,
      sentence: "균열 때문에 선체가 ( ? )어요.",
      hintVi: "약하다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-해지다",
      explanation: "하다 -> 약해졌어요."
    },
    {
      id: 12,
      sentence: "도장을 해서 부식에 ( ? ).",
      hintVi: "강하다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-해지다",
      explanation: "하다 -> 강해져요."
    },
    {
      id: 13,
      sentence: "한국 생활에 ( ? )어요.",
      hintVi: "익숙하다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-해지다",
      explanation: "하다 -> 익숙해졌어요."
    },
    {
      id: 14,
      sentence: "한국어가 늘어서 생활이 ( ? )어요.",
      hintVi: "편하다",
      options: ["-아지다", "-어지다", "-해지다"],
      answer: "-해지다",
      explanation: "하다 -> 편해졌어요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Từ vựng liên quan (Trang 194)",
      prompt: "다음 단어와 관계있는 것은 무엇입니까?",
      passage: "도료 호스",
      options: [
        "재료",
        "원료",
        "기계",
        "도구"
      ],
      correctIndex: 3,
      explanation: "도료 호스 (ống dẫn sơn) thuộc nhóm dụng cụ -> ④ 도구. (재료: vật liệu, 원료: nguyên liệu, 기계: máy móc)."
    },
    {
      id: 2,
      type: "Cách dùng từ vựng (Trang 194)",
      prompt: "다음 중 단어의 쓰임이 맞는 것을 고르십시오.",
      passage: "",
      options: [
        "표면의 물기를 주웠어요.",
        "선체 표면의 녹을 제거했어요.",
        "선체 내부의 온도를 처리했어요.",
        "오늘 사용할 도료를 조립했어요."
      ],
      correctIndex: 1,
      explanation: "Câu đúng là ② '선체 표면의 녹을 제거했어요.' (Đã loại bỏ gỉ sắt trên bề mặt thân tàu)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 194)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "도장 작업을 할 때는 작업장을 환기시켜야 합니다. 그래서 도장 작업을 하기 전에 ( ____ )을/를 열어야 합니다.",
      options: [
        "창문",
        "줄자",
        "송풍기",
        "사다리"
      ],
      correctIndex: 0,
      explanation: "Để thông gió (환기시키다) cho xưởng trước khi sơn thì cần mở cửa sổ -> ① 창문 (열다 = mở)."
    },
    {
      id: 4,
      type: "Nhận diện công việc (Trang 194)",
      prompt: "다음 설명이 나타내는 작업은 무엇입니까?",
      passage: "에어리스 스프레이 건으로 페인트를 분사한 후 붓으로 페인트칠을 마무리합니다.",
      options: [
        "포장 작업",
        "도장 작업",
        "연마 작업",
        "재단 작업"
      ],
      correctIndex: 1,
      explanation: "Phun sơn bằng súng phun áp lực cao rồi hoàn thiện bằng cọ là công việc sơn phủ -> ② 도장 작업."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Nguyên văn trang 194)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국은 세계적으로 경쟁력 있는 조선업 국가로, 대형 선박 및 특수 선박 건조에서 높은 기술력을 갖추고 있습니다. 특히 가스운반선, 유조선, 컨테이너선 분야에서 강점을 보입니다. 최근 경기 침체로 어려움을 겪고 있지만, 기술 혁신과 구조 개선을 통해 경쟁력을 강화하고 있습니다.",
      vocabHelp: [
        "경쟁력: năng lực cạnh tranh",
        "조선업: ngành đóng tàu",
        "특수 선박: tàu chuyên dụng",
        "가스운반선: tàu chở khí đốt (gas)",
        "유조선: tàu chở dầu",
        "컨테이너선: tàu chở container",
        "경기 침체: suy thoái kinh tế",
        "기술 혁신: đổi mới công nghệ",
        "구조 개선: cải tiến cơ cấu"
      ],
      translation: "Hàn Quốc là quốc gia có ngành đóng tàu có năng lực cạnh tranh trên thế giới, sở hữu trình độ kỹ thuật cao trong đóng tàu cỡ lớn và tàu chuyên dụng. Đặc biệt có thế mạnh trong các lĩnh vực tàu chở khí đốt, tàu chở dầu và tàu chở container. Gần đây tuy đang gặp khó khăn do suy thoái kinh tế, nhưng vẫn đang tăng cường năng lực cạnh tranh thông qua đổi mới công nghệ và cải tiến cơ cấu.",
      options: [
        "한국의 조선업체들은 주로 소형 선박을 만듭니다.",
        "한국의 조선업은 유조선 분야에서는 기술력이 약합니다.",
        "한국 조선업은 경기 침체에도 불구하고 큰 어려움 없이 성장하고 있습니다.",
        "한국은 세계적으로 특수 선박 건조 분야에서 높은 기술력을 보유하고 있습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ '대형 선박 및 특수 선박 건조에서 높은 기술력을 갖추고 있습니다' -> đáp án đúng là ④."
    },
    {
      id: 6,
      type: "Ngữ pháp -아지다/어지다 (Mở rộng)",
      prompt: "다음 중 문법적으로 올바른 문장을 고르십시오.",
      passage: "",
      options: [
        "선체의 녹을 제거해서 표면이 매끄러워졌어요.",
        "선체의 녹을 제거해서 표면이 매끄럽어졌어요.",
        "새 기계가 들어와서 작업 속도가 빠르아졌어요.",
        "도장 작업을 오래 해서 공기가 나쁘아졌어요."
      ],
      correctIndex: 0,
      explanation: "매끄럽다 bất quy tắc ㅂ -> 매끄러워졌어요 (đúng ①). 빠르다 -> 빨라졌어요, 나쁘다 -> 나빠졌어요."
    },
    {
      id: 7,
      type: "Ngữ pháp -는/(으)ㄴ 덕분에 (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "비계를 튼튼하게 ( ____ ) 안전하게 작업할 수 있습니다.",
      options: [
        "설치한 덕분에",
        "설치하는 동안에",
        "설치하지 말고",
        "설치할 텐데"
      ],
      correctIndex: 0,
      explanation: "Kết quả tích cực 'có thể làm việc an toàn' nhờ lắp đặt giàn giáo chắc chắn -> ① 설치한 덕분에."
    },
    {
      id: 8,
      type: "Từ vựng giàn giáo (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "비계의 안정성을 높이기 위해 대각선으로 설치하는 파이프는 ( ____ )입니다.",
      options: [
        "가새",
        "띠장",
        "밑받침 철물",
        "깔판"
      ],
      correctIndex: 0,
      explanation: "Ống lắp theo đường chéo (대각선) để tăng độ ổn định cho giàn giáo là thanh giằng chéo -> ① 가새."
    }
  ]
};
