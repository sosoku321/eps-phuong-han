const LESSON_DATA = {
  meta: {
    lessonNumber: 36,
    titleKr: "출하 관리",
    titleVi: "Quản lý xuất hàng",
    pdfPath: "./assets/pdf/Dap_an_Bai_36_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai36"
  },

  // TAB 1: LUYỆN NGHE ĐÓNG GÓI, BỐC XẾP & XUẤT HÀNG (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Nhập / Xuất kho (Nhập kho)",
      audio: "./assets/audio/q01.mp3",
      transcript: "입고하다",
      translation: "nhập kho",
      answer: "입고하다",
      options: ["입고하다", "출고하다", "출하하다", "납품하다"],
      correctIndex: 0,
      explanation: "입고하다 là nhập hàng vào kho, trái nghĩa với 출고하다 (xuất hàng ra khỏi kho)."
    },
    {
      id: 2,
      level: "Cấp 1 — Nhập / Xuất kho (Xuất kho)",
      audio: "./assets/audio/q02.mp3",
      transcript: "출고하다",
      translation: "xuất kho",
      answer: "출고하다",
      options: ["입고하다", "출고하다", "보관하다", "검수하다"],
      correctIndex: 1,
      explanation: "출고하다 là xuất hàng ra khỏi kho."
    },
    {
      id: 3,
      level: "Cấp 1 — Bốc xếp hàng (Chất lên)",
      audio: "./assets/audio/q03.mp3",
      transcript: "싣다",
      translation: "chất hàng lên xe",
      answer: "싣다",
      options: ["내리다", "나르다", "싣다", "쌓다"],
      correctIndex: 2,
      explanation: "싣다 là chất hàng lên xe, trái nghĩa với 내리다 (dỡ hàng xuống)."
    },
    {
      id: 4,
      level: "Cấp 1 — Bốc xếp hàng (Dỡ xuống)",
      audio: "./assets/audio/q04.mp3",
      transcript: "내리다",
      translation: "dỡ hàng xuống",
      answer: "내리다",
      options: ["싣다", "적재하다", "운반하다", "내리다"],
      correctIndex: 3,
      explanation: "내리다 là dỡ hàng xuống khỏi xe."
    },
    {
      id: 5,
      level: "Cấp 2 — Thiết bị nâng hạ (Xe nâng)",
      audio: "./assets/audio/q05.mp3",
      transcript: "지게차",
      translation: "xe nâng",
      answer: "지게차",
      options: ["지게차", "핸드 파렛트", "핸드 카트", "대차"],
      correctIndex: 0,
      explanation: "지게차 là xe nâng có động cơ dùng để nâng và vận chuyển hàng nặng."
    },
    {
      id: 6,
      level: "Cấp 2 — Thiết bị nâng hạ (Xe nâng tay)",
      audio: "./assets/audio/q06.mp3",
      transcript: "핸드 파렛트",
      translation: "xe nâng tay kéo pallet",
      answer: "핸드 파렛트",
      options: ["지게차", "핸드 파렛트", "핸드 카트", "파렛트"],
      correctIndex: 1,
      explanation: "핸드 파렛트 là xe nâng tay kéo pallet."
    },
    {
      id: 7,
      level: "Cấp 2 — Thiết bị nâng hạ (Xe đẩy 2 bánh)",
      audio: "./assets/audio/q07.mp3",
      transcript: "핸드 카트",
      translation: "xe đẩy hàng 2 bánh",
      answer: "핸드 카트",
      options: ["대차", "지게차", "핸드 카트", "핸드 파렛트"],
      correctIndex: 2,
      explanation: "핸드 카트 là xe đẩy hàng 2 bánh, khác với 대차 (xe đẩy sàn 4 bánh)."
    },
    {
      id: 8,
      level: "Cấp 2 — Thiết bị nâng hạ (Xe đẩy sàn 4 bánh)",
      audio: "./assets/audio/q08.mp3",
      transcript: "대차",
      translation: "xe đẩy sàn 4 bánh",
      answer: "대차",
      options: ["핸드 카트", "지게차", "컨테이너", "대차"],
      correctIndex: 3,
      explanation: "대차 là xe đẩy sàn 4 bánh."
    },
    {
      id: 9,
      level: "Cấp 3 — Vật liệu đóng gói (Chống sốc)",
      audio: "./assets/audio/q09.mp3",
      transcript: "완충재",
      translation: "vật liệu chống sốc / xốp hơi",
      answer: "완충재",
      options: ["완충재", "방청지", "파렛트", "포장 기준서"],
      correctIndex: 0,
      explanation: "완충재 là vật liệu chống sốc / xốp hơi bảo vệ hàng khỏi hư hỏng."
    },
    {
      id: 10,
      level: "Cấp 3 — Vật liệu đóng gói (Chống gỉ sét)",
      audio: "./assets/audio/q10.mp3",
      transcript: "방청지",
      translation: "giấy chống gỉ sét",
      answer: "방청지",
      options: ["완충재", "방청지", "파렛트", "밧줄"],
      correctIndex: 1,
      explanation: "방청지 là giấy chống gỉ sét dùng để bọc các sản phẩm kim loại."
    },
    {
      id: 11,
      level: "Cấp 3 — Thao tác đóng gói (Buộc, cột)",
      audio: "./assets/audio/q11.mp3",
      transcript: "묶다",
      translation: "buộc, cột",
      answer: "묶다",
      options: ["밀봉하다", "분류하다", "묶다", "담다"],
      correctIndex: 2,
      explanation: "묶다 là buộc/cột (bằng dây 밧줄), khác với 밀봉하다 (dán kín/niêm phong)."
    },
    {
      id: 12,
      level: "Cấp 3 — Xuất hàng & Bàn giao (Xuất hàng)",
      audio: "./assets/audio/q12.mp3",
      transcript: "출하하다",
      translation: "xuất hàng",
      answer: "출하하다",
      options: ["납품하다", "입고하다", "검수하다", "출하하다"],
      correctIndex: 3,
      explanation: "출하하다 là xuất hàng (đưa hàng đi giao), còn 납품하다 là bàn giao hàng tận nơi cho đối tác."
    }
  ],

  // TAB 2: FLASHCARD ĐÓNG GÓI, XUẤT HÀNG & TỪ VỰNG EPS (59 thẻ đơn lẻ; không phiên âm ngoặc vuông)
  vocab: [
    // Nhóm 1: Đóng gói & Bốc xếp (blue — 25 thẻ)
    { id: "v01", vi: "bọc, gói", kr: "싸다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "đóng gói", kr: "포장하다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "đựng, cho vào", kr: "담다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "bỏ vào", kr: "넣다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "phân loại", kr: "분류하다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "buộc, cột", kr: "묶다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "dán kín, niêm phong", kr: "밀봉하다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "dán nhãn", kr: "라벨을 붙이다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "khuân vác, vận chuyển", kr: "나르다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "chất, xếp chồng lên nhau", kr: "쌓다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "bảng tiêu chuẩn đóng gói", kr: "포장 기준서", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "vật liệu chống sốc / xốp hơi", kr: "완충재", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "giấy chống gỉ sét", kr: "방청지", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "tấm kê hàng (pallet)", kr: "파렛트", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", vi: "bị vỡ", kr: "깨지다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "bị gỉ sét", kr: "녹슬다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", vi: "công ty đối tác", kr: "업체", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "chỉ thị", kr: "지시하다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", vi: "mang để vào", kr: "갖다 놓다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "tỉ mỉ", kr: "꼼꼼하다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", vi: "vận chuyển", kr: "운송하다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "bị hư hỏng", kr: "손상되다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "chú ý, để tâm", kr: "신경을 쓰다", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "kích thước", kr: "크기", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v24.mp3" },
    { id: "v59", vi: "theo từng loại", kr: "-별", group: "Đóng gói & Bốc xếp", color: "blue", audio: "./assets/audio/v59.mp3" },

    // Nhóm 2: Quản lý xuất hàng (green — 22 thẻ)
    { id: "v25", vi: "nhập kho", kr: "입고하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "xuất kho", kr: "출고하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "kiểm hàng, kiểm nhận", kr: "검수하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "vận chuyển, di chuyển", kr: "운반하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "chất lên xe", kr: "싣다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "chất xếp hàng", kr: "적재하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", vi: "dỡ hàng xuống", kr: "내리다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "xuất hàng", kr: "출하하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "giao hàng (cho đối tác)", kr: "납품하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", vi: "xe nâng", kr: "지게차", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "xe nâng tay kéo pallet", kr: "핸드 파렛트", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "xe đẩy hàng 2 bánh", kr: "핸드 카트", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", vi: "xe đẩy sàn 4 bánh", kr: "대차", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "lượng hàng xuất", kr: "출하량", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", vi: "số lượng", kr: "수량", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "không thiếu sót", kr: "빠짐없이", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "vất vả, nỗ lực", kr: "수고하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", vi: "điều chỉnh cho khớp", kr: "맞추다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: "v43", vi: "rơi xuống", kr: "떨어지다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: "v44", vi: "dây thừng", kr: "밧줄", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: "v45", vi: "trọng lượng", kr: "중량", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v45.mp3" },
    { id: "v46", vi: "chú ý, cẩn thận", kr: "주의하다", group: "Quản lý xuất hàng", color: "green", audio: "./assets/audio/v46.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (orange — 12 thẻ)
    { id: "v47", vi: "dị vật, tạp chất lạ", kr: "이물질", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", vi: "tải trọng chất xếp", kr: "적재 중량", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", vi: "thương mại, ngoại thương", kr: "무역", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", vi: "xuất khẩu", kr: "수출", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", vi: "nhập khẩu", kr: "수입", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", vi: "tài nguyên thiên nhiên", kr: "천연자원", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", vi: "thị trường nội địa", kr: "내수 시장", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", vi: "nguyên vật liệu thô", kr: "원자재", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" },
    { id: "v55", vi: "chất bán dẫn", kr: "반도체", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v55.mp3" },
    { id: "v56", vi: "hiệp định thương mại tự do (FTA)", kr: "자유무역협정", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v56.mp3" },
    { id: "v57", vi: "rào cản thương mại", kr: "무역 장벽", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v57.mp3" },
    { id: "v58", vi: "thâm nhập / mở rộng thị trường", kr: "시장 진출", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v58.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄴ' & '-겠-' (15 thẻ — mặt trước chỉ tiếng Việt + từ gốc trong ngoặc)
  grammar: [
    { id: "g01", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Hãy đưa cho tôi sản phẩm đã bọc bằng vật liệu chống sốc. (싸다)", answer: "완충재로 싼 제품은 저한테 주세요.", note: "싸다 không 받침 → + ㄴ 제품", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Bạn có thấy bảng tiêu chuẩn đóng gói tôi đã để ở đây không? (두다)", answer: "제가 여기에 둔 포장 기준서 못 봤어요?", note: "두다 không 받침 → + ㄴ", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Hãy chuyển hàng đã xếp sẵn trên pallet vào kho. (쌓아 놓다)", answer: "파렛트에 쌓아 놓은 물건을 창고로 옮기세요.", note: "놓다 có 받침 → + 은 물건", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Những thùng đã dán nhãn hãy xếp chồng ở đây giúp tôi. (붙이다)", answer: "라벨을 붙인 상자는 여기에 쌓아 주세요.", note: "붙이다 không 받침 → + ㄴ 상자", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Trước buổi chiều phải đóng gói những món hàng đã nhận đơn. (받다)", answer: "오후까지 주문을 받은 물건을 포장해야 돼요.", note: "받다 có 받침 → + 은 물건", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Buổi sáng tôi đã gửi sản phẩm đã làm ở nhà máy cho công ty đặt hàng. (만들다)", answer: "오전에 공장에서 만든 제품을 주문 업체에 보냈어요.", note: "만들다 bỏ ㄹ + ㄴ → 만든", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Hãy mang vật tư vừa mới đến để vào nơi làm việc. (도착하다)", answer: "방금 도착한 자재를 작업장에 갖다 놓으세요.", note: "도착하다 không 받침 → + ㄴ 자재", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "eun", branchLabel: "Định ngữ quá khứ -(으)ㄴ", prompt: "Tôi đã chất hàng tồn kho đã cho vào thùng lên xe. (담다)", answer: "상자에 담은 재고 상품을 차에 실었어요.", note: "담다 có 받침 → + 은 재고 상품", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Từ lần sau tôi sẽ đến công ty sớm. (오다)", answer: "다음부터 회사에 일찍 오겠습니다.", note: "Ý chí ngôi thứ 1 + -겠습니다", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Tôi sẽ phân loại thùng hàng theo kích thước. (분류하다)", answer: "상자를 크기별로 분류하겠습니다.", note: "Ý chí ngôi thứ 1 + -겠습니다", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Tôi sẽ ra ngoài phủ sẵn bằng tấm bạt ngay. (덮어 놓다)", answer: "바로 나가서 덮개로 덮어 놓겠습니다.", note: "Ý chí ngôi thứ 1 + -겠습니다", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Tôi sẽ mang vật liệu chống sốc tới. (가지고 오다)", answer: "제가 완충재를 가지고 오겠습니다.", note: "Ý chí ngôi thứ 1 + -겠습니다", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Tôi sẽ chất hàng lên xe tải. (싣다)", answer: "물건을 트럭에 싣겠습니다.", note: "Ý chí ngôi thứ 1 + -겠습니다", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Nhờ sắp xếp hàng tồn kho tốt nên việc kiểm kê chắc sẽ dễ dàng. (쉽다)", answer: "재고 정리를 잘해서 재고 파악이 쉽겠어요.", note: "Phỏng đoán ngôi thứ 3 + -겠어요", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "get", branchLabel: "Ý chí, suy đoán & lịch sự -겠-", prompt: "Anh/chị Agung ơi, giúp tôi một chút được không ạ? (도와주다)", answer: "아궁 씨, 좀 도와주시겠습니까?", note: "Cách hỏi lịch sự, nhã nhặn + -겠습니까?", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI ĐỊNH NGỮ QUÁ KHỨ '-(으)ㄴ' (-은 vs -ㄴ) (14 câu)
  particles: [
    { id: 1, sentence: "완충재로 싸( ? ) 제품은 저한테 주세요.", hintVi: "싸다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "싸다 không 받침 → 싼." },
    { id: 2, sentence: "제가 여기에 두( ? ) 포장 기준서 못 봤어요?", hintVi: "두다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "두다 không 받침 → 둔." },
    { id: 3, sentence: "파렛트에 쌓아 놓( ? ) 물건을 창고로 옮기세요.", hintVi: "쌓아 놓다", options: ["-은", "-ㄴ"], answer: "-은", explanation: "놓다 có 받침 ㅎ → 쌓아 놓은." },
    { id: 4, sentence: "라벨을 붙이( ? ) 상자는 여기에 쌓아 주세요.", hintVi: "붙이다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "붙이다 không 받침 → 붙인." },
    { id: 5, sentence: "오후까지 주문을 받( ? ) 물건을 포장해야 돼요.", hintVi: "받다", options: ["-은", "-ㄴ"], answer: "-은", explanation: "받다 có 받침 ㄷ → 받은." },
    { id: 6, sentence: "오전에 공장에서 만들( ? ) 제품을 보냈어요.", hintVi: "만들다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "만들다 bỏ ㄹ + ㄴ → 만든." },
    { id: 7, sentence: "어제 작업장을 정리하( ? ) 사람은 닛차난 씨예요.", hintVi: "정리하다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "정리하다 không 받침 → 정리한." },
    { id: 8, sentence: "상자에 담( ? ) 재고 상품을 차에 실었어요.", hintVi: "담다", options: ["-은", "-ㄴ"], answer: "-은", explanation: "담다 có 받침 ㅁ → 담은." },
    { id: 9, sentence: "문을 닫( ? ) 사람은 먼저 퇴근했어요.", hintVi: "닫다", options: ["-은", "-ㄴ"], answer: "-은", explanation: "닫다 có 받침 ㄷ → 닫은." },
    { id: 10, sentence: "포장이 끝나( ? ) 상자는 크기별로 분류하세요.", hintVi: "끝나다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "끝나다 không 받침 → 끝난." },
    { id: 11, sentence: "어제 먹( ? ) 음식이 아주 맛있었어요.", hintVi: "먹다", options: ["-은", "-ㄴ"], answer: "-은", explanation: "먹다 có 받침 ㄱ → 먹은." },
    { id: 12, sentence: "제가 어제 읽( ? ) 책을 책상에 놓았어요.", hintVi: "읽다", options: ["-은", "-ㄴ"], answer: "-은", explanation: "읽다 có 받침 ㄺ → 읽은." },
    { id: 13, sentence: "거래처에 보내( ? ) 물건을 다시 확인하세요.", hintVi: "보내다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "보내다 không 받침 → 보낸." },
    { id: 14, sentence: "반장님이 지시하시( ? ) 작업을 아직 못 했어요.", hintVi: "지시하시다", options: ["-은", "-ㄴ"], answer: "-ㄴ", explanation: "지시하시다 không 받침 → 지시하신." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn hình minh họa (Trang 74)",
      prompt: "다음 내용과 관계있는 그림을 고르십시오.",
      passage: "지게차입니다.",
      imageChoices: [
        "./assets/images/q1_1_dolly.jpg",
        "./assets/images/q1_2_hand_cart.jpg",
        "./assets/images/q1_3_hand_pallet.svg",
        "./assets/images/q1_4_forklift.svg"
      ],
      options: ["①", "②", "③", "④"],
      correctIndex: 3,
      explanation: "④ 지게차 (xe nâng có động cơ). ① 대차 (xe đẩy sàn 4 bánh), ② 핸드 카트 (xe đẩy hàng 2 bánh), ③ 핸드 파렛트 (xe nâng tay kéo pallet)."
    },
    {
      id: 2,
      type: "Chọn câu đúng từ vựng (Trang 74)",
      prompt: "다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 냉장 창고의 온도를 덮어요.",
        "② 포장한 상자에 라벨을 붙여요.",
        "③ 드릴을 사용해서 구멍을 박아요.",
        "④ 날씨가 좋으면 콘크리트를 조립해요."
      ],
      correctIndex: 1,
      explanation: "② 포장한 상자에 라벨을 붙여요 (dán nhãn lên thùng đã đóng gói)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 74)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "제품 포장이 끝나면 크기별로 ( &nbsp;&nbsp;&nbsp;&nbsp; )를 합니다. 큰 것은 큰 것끼리, 작은 것은 작은 것끼리 나눠서 쌓습니다.",
      options: [
        "① 검수",
        "② 연마",
        "③ 분류",
        "④ 중지"
      ],
      correctIndex: 2,
      explanation: "③ 분류 (phân loại theo kích thước) — cái lớn để riêng với cái lớn, cái nhỏ để riêng với cái nhỏ."
    },
    {
      id: 4,
      type: "Định nghĩa vật liệu (Trang 74)",
      prompt: "다음은 무엇에 대한 설명입니까?",
      passage: "제품이 운송 중에 손상되지 않도록 보호하는 데 사용하는 재료입니다.",
      options: [
        "① 바이스",
        "② 첨가제",
        "③ 파렛트",
        "④ 완충재"
      ],
      correctIndex: 3,
      explanation: "④ 완충재 (vật liệu chống sốc / xốp hơi) — dùng để bảo vệ sản phẩm không bị hư hỏng trong lúc vận chuyển."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 74)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국은 천연자원이 부족하고 내수 시장이 작아 정부에서 지속적으로 수출 주도 정책을 펴 왔습니다. 주요 수출 품목은 반도체, 스마트폰 등이고 원유, 천연가스 등을 주로 수입합니다. 한국의 무역 상대국 1위는 중국이며, 미국, 일본 등이 그 뒤를 잇고 있습니다. 한국은 다양한 국가와 자유무역협정을 체결하여 무역의 장벽을 줄이고, 새로운 시장으로 진출하고자 노력하고 있습니다.",
      options: [
        "① 한국은 주로 원유, 천연가스 등을 수출합니다.",
        "② 한국은 미국과 무역 거래를 가장 많이 합니다.",
        "③ 한국은 무역 시장을 넓히기 위해 노력하고 있습니다.",
        "④ 한국은 자유무역협정으로 인해 무역에 어려움이 있습니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng — đoạn văn nêu rõ Hàn Quốc ký FTA để giảm rào cản thương mại và nỗ lực tiến vào thị trường mới (새로운 시장으로 진출하고자 노력하고 있습니다).",
      translation: "Hàn Quốc thiếu tài nguyên thiên nhiên và thị trường nội địa nhỏ nên chính phủ đã liên tục thực hiện chính sách lấy xuất khẩu làm chủ đạo. Các mặt hàng xuất khẩu chủ yếu là chất bán dẫn, điện thoại thông minh..., và chủ yếu nhập khẩu dầu thô, khí tự nhiên... Đối tác thương mại số 1 của Hàn Quốc là Trung Quốc, tiếp theo là Mỹ, Nhật Bản... Hàn Quốc ký kết các hiệp định thương mại tự do với nhiều quốc gia để giảm rào cản thương mại và nỗ lực mở rộng sang các thị trường mới.",
      vocab: [
        { kr: "천연자원", vi: "tài nguyên thiên nhiên" },
        { kr: "내수 시장", vi: "thị trường nội địa" },
        { kr: "지속적으로", vi: "liên tục, bền bỉ" },
        { kr: "수출 주도 정책", vi: "chính sách định hướng xuất khẩu" },
        { kr: "반도체", vi: "chất bán dẫn" },
        { kr: "원유", vi: "dầu thô" },
        { kr: "자유무역협정", vi: "hiệp định thương mại tự do (FTA)" },
        { kr: "무역 장벽", vi: "rào cản thương mại" },
        { kr: "시장 진출", vi: "thâm nhập / mở rộng thị trường" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Định ngữ -(으)ㄴ)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 오전에 공장에서 만든 제품을 보냈어요.",
        "② 오전에 공장에서 만들은 제품을 보냈어요.",
        "③ 상자에 담ㄴ 재고 상품을 실었어요.",
        "④ 라벨을 붙이은 상자를 쌓았어요."
      ],
      correctIndex: 0,
      explanation: "① 만들다 bỏ ㄹ + ㄴ → 만든. Sai: ② 만들은 → 만든; ③ 담ㄴ → 담은; ④ 붙이은 → 붙인."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ý chí -겠-)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "그럼 출하 시간에 맞춰서 상자를 차에 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 실어 놓겠습니다",
        "② 실어 놓던데요",
        "③ 실어 놓은 편이에요",
        "④ 실어 놓거든요"
      ],
      correctIndex: 0,
      explanation: "① 실어 놓겠습니다 — diễn tả ý chí chủ động của người nói sẽ chất thùng hàng lên xe kịp giờ xuất hàng."
    },
    {
      id: 8,
      type: "Câu mở rộng (Quy trình đóng gói)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "녹슬 수 있으니까 제품을 ( &nbsp;&nbsp;&nbsp;&nbsp; )(으)로 잘 싸서 보관하세요.",
      options: [
        "① 방청지",
        "② 밧줄",
        "③ 중량",
        "④ 출하량"
      ],
      correctIndex: 0,
      explanation: "① 방청지 (giấy chống gỉ sét) — dùng để bọc sản phẩm tránh bị gỉ sét (녹슬다)."
    }
  ]
};
