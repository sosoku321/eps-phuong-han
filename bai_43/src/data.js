const LESSON_DATA = {
  meta: {
    lessonNumber: 43,
    titleKr: "건축 시공",
    titleVi: "Thi công xây dựng",
    pdfPath: "./assets/pdf/Dap_an_Bai_43_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai43"
  },

  // TAB 1: LUYỆN NGHE CỐT THÉP, CỐP PHA & MÁY CÔNG TRÌNH (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Cốt thép & Bê tông",
      audio: "./assets/audio/q01.mp3",
      transcript: "배근하다",
      translation: "đan / bố trí cốt thép",
      answer: "배근하다",
      options: ["배근하다", "결속하다", "타설하다", "체결하다"],
      correctIndex: 0,
      explanation: "배근하다 là đan / bố trí cốt thép, trước bước buộc thép (결속하다)."
    },
    {
      id: 2,
      level: "Cấp 1 — Cốt thép & Bê tông",
      audio: "./assets/audio/q02.mp3",
      transcript: "결속하다",
      translation: "buộc cốt thép",
      answer: "결속하다",
      options: ["배근하다", "결속하다", "타설하다", "철거하다"],
      correctIndex: 1,
      explanation: "결속하다 là buộc cốt thép tại các giao điểm (교차점)."
    },
    {
      id: 3,
      level: "Cấp 1 — Cốt thép & Bê tông",
      audio: "./assets/audio/q03.mp3",
      transcript: "타설하다",
      translation: "đổ bê tông",
      answer: "타설하다",
      options: ["배근하다", "결속하다", "타설하다", "체결하다"],
      correctIndex: 2,
      explanation: "타설하다 là đổ bê tông vào khuôn cốp pha đã lắp."
    },
    {
      id: 4,
      level: "Cấp 1 — Dụng cụ buộc thép",
      audio: "./assets/audio/q04.mp3",
      transcript: "결속선",
      translation: "dây buộc thép",
      answer: "결속선",
      options: ["결속 핸들", "플랫 타이", "웨지핀", "결속선"],
      correctIndex: 3,
      explanation: "결속선 là dây buộc thép, dùng cùng 결속 핸들 (tay buộc thép)."
    },
    {
      id: 5,
      level: "Cấp 2 — Dụng cụ buộc thép",
      audio: "./assets/audio/q05.mp3",
      transcript: "결속 핸들",
      translation: "tay buộc thép / móc buộc dây thép",
      answer: "결속 핸들",
      options: ["결속 핸들", "결속선", "거푸집", "시멘트"],
      correctIndex: 0,
      explanation: "결속 핸들 là tay buộc thép / móc buộc dây thép."
    },
    {
      id: 6,
      level: "Cấp 2 — Lắp đặt cốp pha",
      audio: "./assets/audio/q06.mp3",
      transcript: "거푸집",
      translation: "cốp pha",
      answer: "거푸집",
      options: ["철근", "거푸집", "기둥", "교차점"],
      correctIndex: 1,
      explanation: "거푸집 là cốp pha (khuôn đổ bê tông)."
    },
    {
      id: 7,
      level: "Cấp 2 — Phụ kiện cốp pha",
      audio: "./assets/audio/q07.mp3",
      transcript: "플랫 타이",
      translation: "thanh giằng phẳng",
      answer: "플랫 타이",
      options: ["웨지핀", "결속선", "플랫 타이", "결속 핸들"],
      correctIndex: 2,
      explanation: "플랫 타이 là thanh giằng phẳng dùng cố định hai tấm cốp pha đối diện."
    },
    {
      id: 8,
      level: "Cấp 2 — Phụ kiện cốp pha",
      audio: "./assets/audio/q08.mp3",
      transcript: "웨지핀",
      translation: "chốt nêm",
      answer: "웨지핀",
      options: ["플랫 타이", "철근", "자갈", "웨지핀"],
      correctIndex: 3,
      explanation: "웨지핀 là chốt nêm dùng khóa chặt cốp pha ở hai bên."
    },
    {
      id: 9,
      level: "Cấp 3 — Thiết bị cơ giới",
      audio: "./assets/audio/q09.mp3",
      transcript: "굴착기",
      translation: "máy xúc / máy đào đất",
      answer: "굴착기",
      options: ["굴착기", "불도저", "로더", "그레이더"],
      correctIndex: 0,
      explanation: "굴착기 là máy xúc / máy đào đất, khác với 불도저 (xe ủi)."
    },
    {
      id: 10,
      level: "Cấp 3 — Thiết bị cơ giới",
      audio: "./assets/audio/q10.mp3",
      transcript: "불도저",
      translation: "xe ủi",
      answer: "불도저",
      options: ["굴착기", "불도저", "크레인", "롤러"],
      correctIndex: 1,
      explanation: "불도저 là xe ủi dùng để gạt hoặc san phẳng đất."
    },
    {
      id: 11,
      level: "Cấp 3 — Xe vận chuyển",
      audio: "./assets/audio/q11.mp3",
      transcript: "덤프트럭",
      translation: "xe ben",
      answer: "덤프트럭",
      options: ["콘크리트 믹서 트럭", "콘크리트 펌프 트럭", "덤프트럭", "트랙터"],
      correctIndex: 2,
      explanation: "덤프트럭 là xe ben chuyên chở đất, sỏi, đá."
    },
    {
      id: 12,
      level: "Cấp 3 — Xe vận chuyển",
      audio: "./assets/audio/q12.mp3",
      transcript: "콘크리트 믹서 트럭",
      translation: "xe bồn trộn bê tông",
      answer: "콘크리트 믹서 트럭",
      options: ["덤프트럭", "콘크리트 펌프 트럭", "지게차", "콘크리트 믹서 트럭"],
      correctIndex: 3,
      explanation: "콘크리트 믹서 트럭 là xe bồn trộn và vận chuyển bê tông."
    }
  ],

  // TAB 2: FLASHCARD THI CÔNG XÂY DỰNG & THIẾT BỊ CƠ GIỚI (48 thẻ đơn lẻ — không phiên âm ngoặc vuông)
  vocab: [
    // Nhóm 1: Buộc cốt thép & Bê tông (23 thẻ - Xanh dương)
    { id: 1, audio: "./assets/audio/v01.mp3", kr: "철근", vi: "cốt thép", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 2, audio: "./assets/audio/v02.mp3", kr: "배근하다", vi: "đan / bố trí cốt thép", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 3, audio: "./assets/audio/v03.mp3", kr: "물", vi: "nước", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 4, audio: "./assets/audio/v04.mp3", kr: "모래", vi: "cát", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 5, audio: "./assets/audio/v05.mp3", kr: "결속선", vi: "dây buộc thép", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 6, audio: "./assets/audio/v06.mp3", kr: "결속하다", vi: "buộc thép", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 7, audio: "./assets/audio/v07.mp3", kr: "시멘트", vi: "xi măng", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 8, audio: "./assets/audio/v08.mp3", kr: "자갈", vi: "đá dăm, sỏi", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 9, audio: "./assets/audio/v09.mp3", kr: "결속 핸들", vi: "tay buộc thép (móc buộc)", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 10, audio: "./assets/audio/v10.mp3", kr: "콘크리트", vi: "bê tông", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 11, audio: "./assets/audio/v11.mp3", kr: "콘크리트 믹서 트럭", vi: "xe trộn bê tông", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 12, audio: "./assets/audio/v12.mp3", kr: "타설하다", vi: "đổ bê tông", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 13, audio: "./assets/audio/v13.mp3", kr: "필요하다", vi: "cần thiết", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 14, audio: "./assets/audio/v14.mp3", kr: "완료하다", vi: "hoàn thành", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 15, audio: "./assets/audio/v15.mp3", kr: "가져가다", vi: "mang đi", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 16, audio: "./assets/audio/v16.mp3", kr: "손전등", vi: "đèn pin", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 17, audio: "./assets/audio/v17.mp3", kr: "움직이다", vi: "di chuyển, dịch chuyển", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 18, audio: "./assets/audio/v18.mp3", kr: "교차점", vi: "giao điểm (chỗ thép giao nhau)", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 19, audio: "./assets/audio/v19.mp3", kr: "꽉", vi: "chặt, khít", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 20, audio: "./assets/audio/v20.mp3", kr: "부탁하다", vi: "nhờ vả", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 21, audio: "./assets/audio/v21.mp3", kr: "복잡하다", vi: "lộn xộn, phức tạp", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 22, audio: "./assets/audio/v22.mp3", kr: "다녀오다", vi: "đi rồi quay lại", group: "Buộc cốt thép & Bê tông", color: "blue" },
    { id: 23, audio: "./assets/audio/v23.mp3", kr: "충분히", vi: "đầy đủ", group: "Buộc cốt thép & Bê tông", color: "blue" },

    // Nhóm 2: Lắp đặt cốp pha (13 thẻ - Xanh lá)
    { id: 24, audio: "./assets/audio/v24.mp3", kr: "건물을 짓다", vi: "xây dựng tòa nhà", group: "Lắp đặt cốp pha", color: "green" },
    { id: 25, audio: "./assets/audio/v25.mp3", kr: "공사장", vi: "công trường xây dựng", group: "Lắp đặt cốp pha", color: "green" },
    { id: 26, audio: "./assets/audio/v26.mp3", kr: "거푸집", vi: "cốp pha (khuôn đổ bê tông)", group: "Lắp đặt cốp pha", color: "green" },
    { id: 27, audio: "./assets/audio/v27.mp3", kr: "거푸집을 설치하다", vi: "lắp đặt cốp pha", group: "Lắp đặt cốp pha", color: "green" },
    { id: 28, audio: "./assets/audio/v28.mp3", kr: "플랫 타이", vi: "thanh giằng phẳng", group: "Lắp đặt cốp pha", color: "green" },
    { id: 29, audio: "./assets/audio/v29.mp3", kr: "웨지핀", vi: "chốt nêm", group: "Lắp đặt cốp pha", color: "green" },
    { id: 30, audio: "./assets/audio/v30.mp3", kr: "체결하다", vi: "chốt chặt, kẹp chặt", group: "Lắp đặt cốp pha", color: "green" },
    { id: 31, audio: "./assets/audio/v31.mp3", kr: "하중을 받다", vi: "chịu tải trọng / áp lực", group: "Lắp đặt cốp pha", color: "green" },
    { id: 32, audio: "./assets/audio/v32.mp3", kr: "기둥", vi: "cột", group: "Lắp đặt cốp pha", color: "green" },
    { id: 33, audio: "./assets/audio/v33.mp3", kr: "사라지다", vi: "biến mất", group: "Lắp đặt cốp pha", color: "green" },
    { id: 34, audio: "./assets/audio/v34.mp3", kr: "철거하다", vi: "tháo dỡ", group: "Lắp đặt cốp pha", color: "green" },
    { id: 35, audio: "./assets/audio/v35.mp3", kr: "마주", vi: "đối diện", group: "Lắp đặt cốp pha", color: "green" },
    { id: 36, audio: "./assets/audio/v36.mp3", kr: "양", vi: "hai phía / cả hai", group: "Lắp đặt cốp pha", color: "green" },

    // Nhóm 3: Thiết bị cơ giới EPS bổ sung (12 thẻ - Vàng cam)
    { id: 37, audio: "./assets/audio/v37.mp3", kr: "중장비", vi: "thiết bị cơ giới hạng nặng", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 38, audio: "./assets/audio/v38.mp3", kr: "불도저", vi: "xe ủi", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 39, audio: "./assets/audio/v39.mp3", kr: "크레인", vi: "cần cẩu", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 40, audio: "./assets/audio/v40.mp3", kr: "굴착기", vi: "máy xúc, máy đào", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 41, audio: "./assets/audio/v41.mp3", kr: "스크레이퍼", vi: "máy cạo / san đường", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 42, audio: "./assets/audio/v42.mp3", kr: "로더", vi: "máy xúc lật", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 43, audio: "./assets/audio/v43.mp3", kr: "덤프트럭", vi: "xe ben", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 44, audio: "./assets/audio/v44.mp3", kr: "트랙터", vi: "xe đầu kéo", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 45, audio: "./assets/audio/v45.mp3", kr: "그레이더", vi: "máy san đất", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 46, audio: "./assets/audio/v46.mp3", kr: "롤러", vi: "xe lu", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 47, audio: "./assets/audio/v47.mp3", kr: "콘크리트 펌프 트럭", vi: "xe bơm bê tông", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" },
    { id: 48, audio: "./assets/audio/v48.mp3", kr: "아스팔트 살포기", vi: "máy rải nhựa đường", group: "Thiết bị cơ giới EPS bổ sung", color: "orange" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄹ 텐데' & '-(으)ㄹ걸요' (15 thẻ)
  // Mặt trước chỉ ghi tình huống tiếng Việt + từ gốc trong ngoặc (KHÔNG gợi ý quy tắc).
  grammar: [
    {
      id: 1,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g01.mp3",
      prompt: "Ngày mai chắc nhiều việc đổ bê tông lắm, kiểm tra trước tình trạng đan thép nhé. (많다)",
      answer: "내일은 타설 작업이 많을 텐데 미리 배근 상태를 확인해 봅시다.",
      note: "많다 có 받침 ㄶ → -을 텐데"
    },
    {
      id: 2,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g02.mp3",
      prompt: "Chỗ để dây buộc thép chắc Amina biết đấy, thử hỏi cô ấy xem. (알다)",
      answer: "결속선을 두는 곳은 아미나 씨가 알 텐데 한번 물어보세요.",
      note: "알다 giữ nguyên ㄹ → -ㄹ 텐데"
    },
    {
      id: 3,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g03.mp3",
      prompt: "Thời tiết chắc lạnh lắm nên hãy mặc ấm rồi đi. (춥다)",
      answer: "날씨가 추울 텐데 옷을 따뜻하게 입고 가세요.",
      note: "춥다 bất quy tắc ㅂ → 추울 텐데"
    },
    {
      id: 4,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g04.mp3",
      prompt: "Sau khi sơn chắc mùi nồng lắm, nhớ thông gió xưởng nhé. (심하다)",
      answer: "도장 작업 후에는 냄새가 심할 텐데 꼭 작업장을 환기시키세요.",
      note: "심하다 không 받침 → -ㄹ 텐데"
    },
    {
      id: 5,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g05.mp3",
      prompt: "Hôm nay làm nhiều việc chắc mệt lắm, tan làm sớm nghỉ ngơi đi. (힘들다)",
      answer: "오늘 작업을 많이 해서 힘들 텐데 일찍 퇴근해서 쉬세요.",
      note: "힘들다 giữ nguyên ㄹ → -ㄹ 텐데"
    },
    {
      id: 6,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g06.mp3",
      prompt: "Kho chắc tối lắm nên hãy mang đèn pin theo. (어둡다)",
      answer: "창고가 어두울 텐데 손전등을 가져가세요.",
      note: "어둡다 bất quy tắc ㅂ → 어두울 텐데"
    },
    {
      id: 7,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g07.mp3",
      prompt: "Buổi chiều chắc có việc buộc cốt thép, hãy mang đủ dây buộc thép đi. (하다)",
      answer: "오후에 철근 결속 작업을 할 텐데 결속선을 충분히 가져가세요.",
      note: "하다 không 받침 → -ㄹ 텐데"
    },
    {
      id: 8,
      branch: "tende",
      branchLabel: "Phỏng đoán làm nền -(으)ㄹ 텐데",
      audio: "./assets/audio/g08.mp3",
      prompt: "Trong kho lộn xộn chắc khó tìm lắm, để tôi đi lấy cho. (힘들다)",
      answer: "창고 안이 복잡해서 찾기 힘들 텐데 내가 다녀올게요.",
      note: "힘들다 giữ nguyên ㄹ → -ㄹ 텐데"
    },
    {
      id: 9,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g09.mp3",
      prompt: "Hàng làm hôm nay chắc sáng mai sẽ xuất kho đấy. (출고하다)",
      answer: "오늘 작업한 상품은 내일 오전에 출고할걸요.",
      note: "출고하다 không 받침 → -ㄹ걸요"
    },
    {
      id: 10,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g10.mp3",
      prompt: "Vừa nhuộm xong nên xưởng chắc là bẩn đấy. (더럽다)",
      answer: "방금 염색 작업이 끝나서 작업장이 더러울걸요.",
      note: "더럽다 bất quy tắc ㅂ → 더러울걸요"
    },
    {
      id: 11,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g11.mp3",
      prompt: "Chắc là còn thừa trong kho đấy, để tôi ra kiểm tra xem. (있다)",
      answer: "아마 남은 게 있을걸요. 창고에 가서 확인해 볼게요.",
      note: "있다 có 받침 ㅆ → -을걸요"
    },
    {
      id: 12,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g12.mp3",
      prompt: "Xuất phát từ sáng chắc sắp tới nơi rồi đấy. (도착하다)",
      answer: "오전에 출발했으니까 곧 도착할걸요.",
      note: "도착하다 không 받침 → -ㄹ걸요"
    },
    {
      id: 13,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g13.mp3",
      prompt: "Làm một mình chắc mất lâu lắm đấy, làm cùng Yusuf đi. (걸리다)",
      answer: "혼자 하면 오래 걸릴걸요. 유수프 씨하고 같이 하세요.",
      note: "걸리다 không 받침 → -ㄹ걸요"
    },
    {
      id: 14,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g14.mp3",
      prompt: "Chắc phải chờ khoảng một hai ngày đấy. (기다리다)",
      answer: "하루 이틀 정도는 기다려야 할걸요.",
      note: "하다 không 받침 → -ㄹ걸요"
    },
    {
      id: 15,
      branch: "geolyo",
      branchLabel: "Phỏng đoán cuối câu -(으)ㄹ걸요",
      audio: "./assets/audio/g15.mp3",
      prompt: "Biết thế đi làm sớm hơn một chút. (출근하다)",
      answer: "조금 더 일찍 출근할걸.",
      note: "Không có 요: sắc thái tiếc nuối nhẹ"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)ㄹ 텐데' (-을 텐데 vs -ㄹ 텐데) (14 câu)
  particles: [
    {
      id: 1,
      sentence: "공구함에 공구를 넣( ? ) 확인해 보세요.",
      hintVi: "넣다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "넣다 có 받침 ㅎ → 넣을 텐데."
    },
    {
      id: 2,
      sentence: "내일은 타설 작업이 많( ? ) 미리 준비합시다.",
      hintVi: "많다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "많다 có 받침 ㄶ → 많을 텐데."
    },
    {
      id: 3,
      sentence: "창고에 결속선이 있( ? ) 제가 확인해 볼게요.",
      hintVi: "있다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "있다 có 받침 ㅆ → 있을 텐데."
    },
    {
      id: 4,
      sentence: "냉동 창고에 들어가면 춥( ? ) 옷을 따뜻하게 입으세요.",
      hintVi: "춥다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "춥다 bất quy tắc ㅂ → 추울 텐데."
    },
    {
      id: 5,
      sentence: "창고가 어둡( ? ) 손전등을 가져가세요.",
      hintVi: "어둡다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "어둡다 bất quy tắc ㅂ → 어두울 텐데."
    },
    {
      id: 6,
      sentence: "바닥을 깨끗하게 닦( ? ) 조심해서 걸어가세요.",
      hintVi: "닦다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "닦다 có 받침 ㄲ → 닦을 텐데."
    },
    {
      id: 7,
      sentence: "점심을 많이 먹( ? ) 좀 쉬었다가 일하세요.",
      hintVi: "먹다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-을 텐데",
      explanation: "먹다 có 받침 ㄱ → 먹을 텐데."
    },
    {
      id: 8,
      sentence: "작업대를 미리 치우( ? ) 정리하고 가세요.",
      hintVi: "치우다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "치우다 không 받침 → 치울 텐데."
    },
    {
      id: 9,
      sentence: "거푸집을 만들( ? ) 자재를 준비해 두세요.",
      hintVi: "만들다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "만들다 giữ nguyên ㄹ → 만들 텐데."
    },
    {
      id: 10,
      sentence: "결속선을 두는 곳은 아미나 씨가 알( ? ) 물어보세요.",
      hintVi: "알다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "알다 giữ nguyên ㄹ → 알 텐데."
    },
    {
      id: 11,
      sentence: "오늘 작업을 많이 해서 힘들( ? ) 일찍 퇴근하세요.",
      hintVi: "힘들다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "힘들다 giữ nguyên ㄹ → 힘들 텐데."
    },
    {
      id: 12,
      sentence: "저녁에 비가 오( ? ) 시멘트를 창고로 옮깁시다.",
      hintVi: "오다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "오다 không 받침 → 올 텐데."
    },
    {
      id: 13,
      sentence: "도장 작업 후에는 냄새가 심하( ? ) 환기시키세요.",
      hintVi: "심하다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "심하다 không 받침 → 심할 텐데."
    },
    {
      id: 14,
      sentence: "웨지핀이 더 필요하( ? ) 창고에서 가져오세요.",
      hintVi: "필요하다",
      options: ["-을 텐데", "-ㄹ 텐데"],
      answer: "-ㄹ 텐데",
      explanation: "필요하다 không 받침 → 필요할 텐데."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "그림 보고 맞는 문장 고르기 (Trang 144)",
      prompt: "다음 그림을 보고 맞는 것을 고르십시오.",
      svgType: "concrete_mixer",
      options: [
        "굴착기 - 땅을 파요.",
        "굴착기 - 흙을 깎아요.",
        "콘크리트 믹서 - 콘크리트를 다져요.",
        "콘크리트 믹서 - 콘크리트를 운반해요."
      ],
      correctIndex: 3,
      explanation: "Hình vẽ là xe bồn trộn bê tông (콘크리트 믹서 트럭), dùng để vận chuyển bê tông (콘크리트를 운반해요)."
    },
    {
      id: 2,
      type: "빈칸에 들어갈 말 고르기 (Trang 144)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "이제 ( ____ )을/를 설치해야 합니다. 이 작업에는 플랫타이와 웨지핀이 필요합니다.",
      options: [
        "철근",
        "건물",
        "시멘트",
        "거푸집"
      ],
      correctIndex: 3,
      explanation: "플랫 타이 (thanh giằng phẳng) và 웨지핀 (chốt nêm) là phụ kiện dùng để lắp đặt cốp pha (거푸집을 설치하다)."
    },
    {
      id: 3,
      type: "빈칸에 들어갈 말 고르기 (Trang 144)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "오늘은 콘크리트를 ( ____ ) 날입니다. 곧 공사장에 콘크리트 믹서 트럭이 도착할 겁니다.",
      options: [
        "타설하는",
        "해체하는",
        "검사하는",
        "체결하는"
      ],
      correctIndex: 0,
      explanation: "Xe bồn trộn bê tông sắp tới công trường vì hôm nay là ngày đổ bê tông (콘크리트를 타설하는 날)."
    },
    {
      id: 4,
      type: "빈칸에 들어갈 말 고르기 (Trang 144)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "철근을 튼튼하게 고정하면 콘크리트를 부어도 철근이 움직이지 않습니다. 철근을 고정할 때에는 결속선과 결속 핸들로 잘 ( ____ ).",
      options: [
        "묶어야 고정할 수 있습니다",
        "갈아야 고정할 수 있습니다",
        "구부려야 고정할 수 있습니다",
        "도려내야 고정할 수 있습니다"
      ],
      correctIndex: 0,
      explanation: "Để cố định cốt thép, phải dùng dây buộc thép (결속선) và tay buộc thép (결속 핸들) buộc chặt lại (잘 묶어야)."
    },
    {
      id: 5,
      type: "글을 읽고 내용과 같은 것 고르기 (Trang 144)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "교량이나 도로, 큰 건물을 짓는 대규모의 공사 현장에서는 다양한 중장비가 사용됩니다. 건설 중장비는 사용 목적에 따라 분류됩니다. 크게 토목 장비, 운반 장비, 포장 장비로 나누는데 무엇보다 안전하게 사용하는 것이 중요합니다.",
      vocabNotes: [
        { kr: "교량", vi: "cầu đường" },
        { kr: "대규모", vi: "quy mô lớn" },
        { kr: "중장비", vi: "thiết bị cơ giới hạng nặng" },
        { kr: "분류되다", vi: "được phân loại" },
        { kr: "토목 장비", vi: "thiết bị dân dụng" },
        { kr: "포장 장비", vi: "thiết bị trải đường" }
      ],
      translation: "Tại các công trường xây dựng quy mô lớn như xây cầu, đường sá hay tòa nhà lớn, nhiều loại thiết bị cơ giới hạng nặng khác nhau được sử dụng. Thiết bị cơ giới xây dựng được phân loại theo mục đích sử dụng. Về cơ bản chia thành thiết bị dân dụng, thiết bị vận chuyển và thiết bị trải đường, nhưng trên hết việc sử dụng an toàn là điều quan trọng nhất.",
      options: [
        "큰 공사 현장에서는 다양한 중장비를 사용합니다.",
        "건설 중장비는 크게 두 종류로 분류할 수 있습니다.",
        "공사 규모에 따라 건설 중장비를 분류할 수 있습니다.",
        "건설 중장비는 고장 없이 사용하는 것이 가장 중요합니다."
      ],
      correctIndex: 0,
      explanation: "Câu đầu tiên nêu rõ: tại công trường quy mô lớn (대규모의 공사 현장), người ta sử dụng nhiều loại thiết bị cơ giới hạng nặng (다양한 중장비가 사용됩니다)."
    },
    {
      id: 6,
      type: "문법 확인 — '-(으)ㄹ 텐데' (Câu mở rộng)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "창고가 어두울 텐데 손전등을 가져가세요.",
        "창고가 어둡을 텐데 손전등을 가져가세요.",
        "냉동 창고가 춥을 텐데 따뜻하게 입으세요.",
        "오늘 많이 해서 힘들을 텐데 쉬세요."
      ],
      correctIndex: 0,
      explanation: "어둡다 bất quy tắc ㅂ → 어두울 텐데 (đúng). Các câu còn lại chia sai: 춥다 → 추울 텐데, 힘들다 → 힘들 텐데."
    },
    {
      id: 7,
      type: "빈칸 채우기 — '-(으)ㄹ걸요' (Câu mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "콘크리트 믹서는 오전에 출발했으니까 곧 ( ____ ).",
      options: [
        "도착할걸요",
        "도착할 텐데",
        "도착하자고",
        "도착하라고"
      ],
      correctIndex: 0,
      explanation: "Câu phỏng đoán kết thúc câu dùng -(으)ㄹ걸요 → 도착할걸요."
    },
    {
      id: 8,
      type: "어휘 확인 — Thiết bị cơ giới (Câu mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "땅을 깎거나 평평하게 하는 장비는 ( ____ )입니다.",
      options: [
        "불도저",
        "크레인",
        "덤프트럭",
        "지게차"
      ],
      correctIndex: 0,
      explanation: "Thiết bị dùng để gạt hoặc san phẳng đất (땅을 깎거나 평평하게 하는 장비) là xe ủi (불도저)."
    }
  ]
};
