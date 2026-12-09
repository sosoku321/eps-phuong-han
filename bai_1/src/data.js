const LESSON_DATA = {
  meta: {
    lessonNumber: 1,
    titleKr: "자기소개",
    titleVi: "Tự giới thiệu",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai1",
    pdfPath: "./assets/pdf/Dap_an_Bai_1_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE & BẮT ÂM TỪ VỰNG (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe bắt âm: Quốc gia",
      audio: "./assets/audio/q01.mp3",
      transcript: "태국",
      translation: "Thái Lan",
      answer: "태국",
      options: ["중국", "태국", "한국", "몽골"],
      correctIndex: 1,
      explanation: "태국 (Thái Lan) bật hơi âm đầu ㅌ, khác với 중국 (Trung Quốc) và 한국 (Hàn Quốc)."
    },
    {
      id: 2,
      level: "Nghe bắt âm: Quốc gia",
      audio: "./assets/audio/q02.mp3",
      transcript: "중국",
      translation: "Trung Quốc",
      answer: "중국",
      options: ["중국", "태국", "한국", "몽골"],
      correctIndex: 0,
      explanation: "중국 (Trung Quốc) bắt đầu bằng phụ âm ㅈ [중]."
    },
    {
      id: 3,
      level: "Nghe bắt âm: Nghề nghiệp",
      audio: "./assets/audio/q03.mp3",
      transcript: "농부",
      translation: "Nông dân",
      answer: "농부",
      options: ["어부", "목수", "농부", "주부"],
      correctIndex: 2,
      explanation: "농부 (nông dân) có âm mũi ㄴ ở đầu, khác với 어부 (ngư dân)."
    },
    {
      id: 4,
      level: "Nghe bắt âm: Nghề nghiệp",
      audio: "./assets/audio/q04.mp3",
      transcript: "어부",
      translation: "Ngư dân",
      answer: "어부",
      options: ["농부", "주부", "목수", "어부"],
      correctIndex: 3,
      explanation: "어부 (ngư dân) mở đầu bằng nguyên âm 어, không có phụ âm đầu."
    },
    {
      id: 5,
      level: "Nghe bắt âm: Quốc gia",
      audio: "./assets/audio/q05.mp3",
      transcript: "몽골",
      translation: "Mông Cổ",
      answer: "몽골",
      options: ["미얀마", "몽골", "네팔", "라오스"],
      correctIndex: 1,
      explanation: "몽골 (Mông Cổ) có hai âm tròn môi ㅗ và 받침 ㅇ, ㄹ."
    },
    {
      id: 6,
      level: "Nghe bắt âm: Quốc gia",
      audio: "./assets/audio/q06.mp3",
      transcript: "미얀마",
      translation: "Myanmar",
      answer: "미얀마",
      options: ["몽골", "필리핀", "미얀마", "베트남"],
      correctIndex: 2,
      explanation: "미얀마 (Myanmar) có 3 âm tiết rõ nét [미-얀-마]."
    },
    {
      id: 7,
      level: "Nghe bắt âm: Nghề nghiệp",
      audio: "./assets/audio/q07.mp3",
      transcript: "목수",
      translation: "Thợ mộc",
      answer: "목수",
      options: ["목수", "기술자", "운전기사", "요리사"],
      correctIndex: 0,
      explanation: "목수 (thợ mộc) đọc căng âm tiết thứ 2 thành [목쑤]."
    },
    {
      id: 8,
      level: "Nghe bắt âm: Nghề nghiệp",
      audio: "./assets/audio/q08.mp3",
      transcript: "기술자",
      translation: "Kỹ thuật viên",
      answer: "기술자",
      options: ["목수", "경찰관", "소방관", "기술자"],
      correctIndex: 3,
      explanation: "기술자 (kỹ thuật viên) đọc căng âm cuối thành [기술짜]."
    },
    {
      id: 9,
      level: "Nghe bắt âm: Quốc gia",
      audio: "./assets/audio/q09.mp3",
      transcript: "방글라데시",
      translation: "Bangladesh",
      answer: "방글라데시",
      options: ["우즈베키스탄", "방글라데시", "키르기스스탄", "타지키스탄"],
      correctIndex: 1,
      explanation: "방글라데시 (Bangladesh) kết thúc bằng 시, khác với nhóm nước đuôi 스탄."
    },
    {
      id: 10,
      level: "Nghe bắt âm: Quốc gia",
      audio: "./assets/audio/q10.mp3",
      transcript: "우즈베키스탄",
      translation: "Uzbekistan",
      answer: "우즈베키스탄",
      options: ["키르기스스탄", "타지키스탄", "우즈베키스탄", "파키스탄"],
      correctIndex: 2,
      explanation: "우즈베키스탄 (Uzbekistan) bắt đầu bằng 우즈베."
    },
    {
      id: 11,
      level: "Nghe bắt âm: Nghề nghiệp",
      audio: "./assets/audio/q11.mp3",
      transcript: "간호사",
      translation: "Y tá",
      answer: "간호사",
      options: ["간호사", "요리사", "운전기사", "의사"],
      correctIndex: 0,
      explanation: "간호사 (y tá) có âm ㅎ nhẹ ở giữa [간호사]."
    },
    {
      id: 12,
      level: "Nghe bắt âm: Nghề nghiệp",
      audio: "./assets/audio/q12.mp3",
      transcript: "회사원",
      translation: "Nhân viên công ty",
      answer: "회사원",
      options: ["공무원", "점원", "학생", "회사원"],
      correctIndex: 3,
      explanation: "회사원 (nhân viên công ty) có nguyên âm đôi 회 [훼/회]."
    }
  ],

  // TAB 2: FLASHCARD QUỐC GIA, NGHỀ NGHIỆP & TỪ VỰNG EPS (47 thẻ — 1 từ / 1 thẻ)
  vocab: [
    // Nhóm 1: Quốc gia (18 thẻ)
    { id: "v01", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Hàn Quốc", korean: "한국", phonetic: "[한국]", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Việt Nam", korean: "베트남", phonetic: "[베트남]", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Nepal", korean: "네팔", phonetic: "[네팔]", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Đông Timor", korean: "동티모르", phonetic: "[동티모르]", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Lào", korean: "라오스", phonetic: "[라오스]", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Mông Cổ", korean: "몽골", phonetic: "[몽골]", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Myanmar", korean: "미얀마", phonetic: "[미얀마]", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Bangladesh", korean: "방글라데시", phonetic: "[방글라데시]", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Sri Lanka", korean: "스리랑카", phonetic: "[스리랑카]", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Uzbekistan", korean: "우즈베키스탄", phonetic: "[우즈베키스탄]", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Indonesia", korean: "인도네시아", phonetic: "[인도네시아]", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Trung Quốc", korean: "중국", phonetic: "[중국]", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Campuchia", korean: "캄보디아", phonetic: "[캄보디아]", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Kyrgyzstan", korean: "키르기스스탄", phonetic: "[키르기스스탄]", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Tajikistan", korean: "타지키스탄", phonetic: "[타지키스탄]", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Thái Lan", korean: "태국", phonetic: "[태국]", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Pakistan", korean: "파키스탄", phonetic: "[파키스탄]", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "country", groupColor: "blue", groupLabel: "Quốc gia", meaning: "Philippines", korean: "필리핀", phonetic: "[필리핀]", audio: "./assets/audio/v18.mp3" },

    // Nhóm 2: Nghề nghiệp (18 thẻ)
    { id: "v19", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "học sinh, sinh viên", korean: "학생", phonetic: "[학쌩]", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "giáo viên", korean: "선생님", phonetic: "[선생님]", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "nhân viên công ty", korean: "회사원", phonetic: "[회사원]", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "người lao động", korean: "근로자", phonetic: "[글로자]", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "công chức nhà nước", korean: "공무원", phonetic: "[공무원]", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "nhân viên bán hàng", korean: "점원", phonetic: "[저뭔]", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "cảnh sát", korean: "경찰관", phonetic: "[경찰관]", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "lính cứu hỏa", korean: "소방관", phonetic: "[소방관]", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "bác sĩ", korean: "의사", phonetic: "[의사]", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "y tá", korean: "간호사", phonetic: "[간호사]", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "kỹ thuật viên", korean: "기술자", phonetic: "[기술짜]", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "thợ mộc", korean: "목수", phonetic: "[목쑤]", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "đầu bếp", korean: "요리사", phonetic: "[요리사]", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "tài xế, lái xe", korean: "운전기사", phonetic: "[운전기사]", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "nông dân", korean: "농부", phonetic: "[농부]", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "ngư dân", korean: "어부", phonetic: "[어부]", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "nội trợ", korean: "주부", phonetic: "[주부]", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "job", groupColor: "green", groupLabel: "Nghề nghiệp", meaning: "người kinh doanh tự do", korean: "자영업자", phonetic: "[자영업짜]", audio: "./assets/audio/v36.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (11 thẻ)
    { id: "v37", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Thẻ đăng ký người nước ngoài", korean: "외국인 등록증", phonetic: "[외구긴 등녹쯩]", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Họ và tên (trên giấy tờ)", korean: "성명", phonetic: "[성명]", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Quốc tịch", korean: "국적", phonetic: "[국쩍]", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Quốc gia (trên giấy tờ)", korean: "국가", phonetic: "[국까]", audio: "./assets/audio/v40.mp3" },
    { id: "v41", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Tư cách lưu trú", korean: "체류자격", phonetic: "[체류자격]", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Ngày cấp", korean: "발급일자", phonetic: "[발그빌짜]", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Giới tính", korean: "성별", phonetic: "[성별]", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Tuổi", korean: "나이", phonetic: "[나이]", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Quê hương", korean: "고향", phonetic: "[고향]", audio: "./assets/audio/v45.mp3" },
    { id: "v46", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Rất vui được gặp", korean: "반갑습니다", phonetic: "[반갑씀니다]", audio: "./assets/audio/v46.mp3" },
    { id: "v47", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Xin lỗi cho hỏi...", korean: "실례지만", phonetic: "[실례지만]", audio: "./assets/audio/v47.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '입니다 / 입니까?' (15 thẻ)
  grammar: [
    { id: "g01", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Tôi là người Việt Nam.", korean: "저는 베트남 사람입니다.", phonetic: "[저는 베트남 사라밈니다]", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "question", branchColor: "green", branchLabel: "Câu hỏi: 입니까? [임니까]", promptVi: "Bạn là người nước nào?", korean: "어느 나라 사람입니까?", phonetic: "[어느 나라 사라밈니까]", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Tôi là người Hàn Quốc.", korean: "저는 한국 사람입니다.", phonetic: "[저는 한국 사라밈니다]", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Tôi là người lao động.", korean: "저는 근로자입니다.", phonetic: "[저는 글로자임니다]", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "question", branchColor: "green", branchLabel: "Câu hỏi: 입니까? [임니까]", promptVi: "Bạn là nhân viên công ty phải không?", korean: "회사원입니까?", phonetic: "[회사워님니까]", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Không, tôi là kỹ thuật viên.", korean: "아니요. 저는 기술자입니다.", phonetic: "[아니요. 저는 기술짜임니다]", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "question", branchColor: "green", branchLabel: "Câu hỏi: 입니까? [임니까]", promptVi: "Bạn Riri có phải là học sinh không?", korean: "리리 씨는 학생입니까?", phonetic: "[리리 씨는 학쌩임니까]", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Vâng, tôi là học sinh.", korean: "네, 저는 학생입니다.", phonetic: "[네, 저는 학쌩임니다]", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "question", branchColor: "green", branchLabel: "Câu hỏi: 입니까? [임니까]", promptVi: "Ai vậy ạ?", korean: "누구입니까?", phonetic: "[누구임니까]", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Tôi là Tuan.", korean: "저는 투안입니다.", phonetic: "[저는 투아님니다]", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "question", branchColor: "green", branchLabel: "Câu hỏi: 입니까? [임니까]", promptVi: "Anh Carlo là thợ mộc phải không?", korean: "칼로 씨는 목수입니까?", phonetic: "[칼로 씨는 목쑤임니까]", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "statement", branchColor: "blue", branchLabel: "Câu trần thuật: 입니다 [임니다]", promptVi: "Không, anh ấy là nông dân.", korean: "아니요. 농부입니다.", phonetic: "[아니요. 농부임니다]", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "greeting", branchColor: "orange", branchLabel: "Chào hỏi & Giao tiếp", promptVi: "Rất hân hạnh được gặp lần đầu.", korean: "처음 뵙겠습니다.", phonetic: "[처음 뷥껟씀니다]", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "greeting", branchColor: "orange", branchLabel: "Chào hỏi & Giao tiếp", promptVi: "Mong được giúp đỡ ạ.", korean: "잘 부탁드립니다.", phonetic: "[잘 부탁뜨림니다]", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "question", branchColor: "green", branchLabel: "Câu hỏi: 입니까? [임니까]", promptVi: "Xin lỗi cho hỏi, bạn là người nước nào?", korean: "실례지만 어느 나라 사람입니까?", phonetic: "[실례지만 어느 나라 사라밈니까]", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ CHỦ NGỮ '은' vs '는' (14 câu)
  particles: [
    { id: 1, sentence: "저 ( ? ) 베트남 사람입니다.", answer: "는", explanation: "저 không có 받침 → dùng 는." },
    { id: 2, sentence: "푸캄 ( ? ) 네팔 사람입니다.", answer: "은", explanation: "푸캄 có 받침 ㅁ → dùng 은." },
    { id: 3, sentence: "리리 ( ? ) 농부입니다.", answer: "는", explanation: "리리 không có 받침 → dùng 는." },
    { id: 4, sentence: "닛차난 ( ? ) 태국 사람입니다.", answer: "은", explanation: "닛차난 có 받침 ㄴ → dùng 은." },
    { id: 5, sentence: "지수 씨 ( ? ) 학생입니다.", answer: "는", explanation: "씨 không có 받침 → dùng 는." },
    { id: 6, sentence: "아궁 ( ? ) 동티모르 사람입니다.", answer: "은", explanation: "아궁 có 받침 ㅇ → dùng 은." },
    { id: 7, sentence: "카림 ( ? ) 어부입니다.", answer: "은", explanation: "카림 có 받침 ㅁ → dùng 은." },
    { id: 8, sentence: "수피카 ( ? ) 간호사입니다.", answer: "는", explanation: "수피카 không có 받침 → dùng 는." },
    { id: 9, sentence: "선생님 ( ? ) 한국 사람입니다.", answer: "은", explanation: "선생님 có 받침 ㅁ → dùng 은." },
    { id: 10, sentence: "자야 ( ? ) 몽골 사람입니다.", answer: "는", explanation: "자야 không có 받침 → dùng 는." },
    { id: 11, sentence: "의사 ( ? ) 병원(bệnh viện)에 있습니다.", answer: "는", explanation: "의사 không có 받침 → dùng 는." },
    { id: 12, sentence: "이름 ( ? ) 무엇입니까?", answer: "은", explanation: "이름 có 받침 ㅁ → dùng 은." },
    { id: 13, sentence: "국적 ( ? ) 베트남입니다.", answer: "은", explanation: "국적 có 받침 ㄱ → dùng 은." },
    { id: 14, sentence: "주부 ( ? ) 집에서 일합니다.", answer: "는", explanation: "주부 không có 받침 → dùng 는." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 단어와 관계있는 것은 무엇입니까?",
      box: "나라",
      passage: "",
      options: [
        "① 네팔",
        "② 남자",
        "③ 30세",
        "④ 회사원"
      ],
      correctIndex: 0,
      explanation: "\"나라\" nghĩa là \"đất nước / quốc gia\" → Chọn ① 네팔 (Nepal)."
    },
    {
      id: 2,
      prompt: "2. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "직업 : ( ____ )",
      passage: "",
      options: [
        "① 여자",
        "② 25세",
        "③ 농부",
        "④ 대구시"
      ],
      correctIndex: 2,
      explanation: "\"직업\" là nghề nghiệp → Chọn ③ 농부 (nông dân)."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "국적 : ( ____ )",
      passage: "",
      options: [
        "① 어부",
        "② 남자",
        "③ 베트남",
        "④ 부산시"
      ],
      correctIndex: 2,
      explanation: "\"국적\" là quốc tịch → Chọn ③ 베트남 (Việt Nam)."
    },
    {
      id: 4,
      prompt: "4. 다음 외국인 등록증을 보고 내용과 같은 것을 고르십시오.",
      box: "",
      idCard: {
        title: "외국인 등록증",
        rows: [
          { label: "성명", val: "휘엔" },
          { label: "국가", val: "베트남" },
          { label: "체류자격", val: "비전문취업 (E-9)" },
          { label: "발급일자", val: "2024. 5. 10." }
        ]
      },
      passage: "",
      options: [
        "① 베트남 사람입니다.",
        "② 생일은 5월 10일입니다.",
        "③ 7월에 외국인 등록증을 받았습니다.",
        "④ 서울출입국·외국인청에서 일합니다."
      ],
      correctIndex: 0,
      explanation: "Trên thẻ ghi 국가: 베트남 (Quốc gia: Việt Nam) → ① \"베트남 사람입니다.\" là đúng. Lưu ý 2024. 5. 10. là ngày cấp (발급일자), không phải ngày sinh (생일)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "한국 사람들은 자신보다 나이가 많거나 지위가 높은 사람에게 인사할 때 허리를 굽혀 인사합니다. 그리고 친한 친구나 자신보다 나이가 어린 사람에게는 손을 흔들어 인사하기도 합니다. 공적인 상황에서 인사할 때는 악수를 하기도 하는데, 자신보다 나이가 많거나 지위가 높은 사람과 악수할 때는 오른손으로 악수하면서 왼손으로 오른팔을 받쳐 공손함을 나타냅니다.",
      vocab: [
        { kr: "나이가 많다", vi: "lớn tuổi hơn" },
        { kr: "지위가 높다", vi: "địa vị / chức vụ cao hơn" },
        { kr: "허리를 굽히다", vi: "cúi gập lưng / cúi chào" },
        { kr: "손을 흔들다", vi: "vẫy tay" },
        { kr: "공적인 상황", vi: "tình huống trang trọng / công việc" },
        { kr: "악수를 하다", vi: "bắt tay" },
        { kr: "왼손으로 오른팔을 받치다", vi: "dùng tay trái đỡ cánh tay phải" }
      ],
      translation: "Người Hàn Quốc khi chào người lớn tuổi hơn hoặc có địa vị cao hơn mình thì cúi gập người chào. Còn với bạn bè thân thiết hoặc người nhỏ tuổi hơn thì cũng có khi vẫy tay chào. Khi chào hỏi trong các tình huống trang trọng/công việc cũng có lúc bắt tay; khi bắt tay với người lớn tuổi hơn hoặc chức vụ cao hơn, họ bắt bằng tay phải đồng thời dùng tay trái đỡ cánh tay phải để thể hiện sự lễ phép.",
      options: [
        "① 친한 친구에게는 허리를 굽혀 인사해야 합니다.",
        "② 공적인 상황에서 인사할 때는 주로 손을 흔듭니다.",
        "③ 자신보다 나이가 많은 사람과는 악수를 하지 않습니다.",
        "④ 지위가 높은 사람과 악수할 때는 왼손으로 오른팔을 받칩니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ: khi bắt tay với người lớn tuổi hoặc chức vụ cao hơn thì dùng tay trái đỡ cánh tay phải (왼손으로 오른팔을 받칩니다) → Chọn ④."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 어느 나라 사람( ____ )?\n나: 베트남 사람입니다.",
      passage: "",
      options: [
        "① 입니다",
        "② 입니까",
        "③ 은",
        "④ 는"
      ],
      correctIndex: 1,
      explanation: "Đây là câu hỏi (có dấu ? ở cuối) nên dùng đuôi nghi vấn 입니까 → Chọn ②."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 저는 근로자입니다.",
        "② 저은 근로자입니다.",
        "③ 투안은 베트남 사람입니까.",
        "④ 푸캄는 학생입니다."
      ],
      correctIndex: 0,
      explanation: "저 không có 받침 dùng 는 và câu trần thuật kết thúc bằng 입니다 → ① \"저는 근로자입니다.\" là đúng. Các câu sai: ② 저은 → 저는, ③ dấu chấm nhưng dùng 입니까, ④ 푸캄는 → 푸캄은."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "( ____ ) : 응우옌 반 남 (Nguyễn Văn Nam)",
      passage: "",
      options: [
        "① 국적",
        "② 성명",
        "③ 직업",
        "④ 성별"
      ],
      correctIndex: 1,
      explanation: "Nguyễn Văn Nam là họ và tên → Trong hồ sơ là 성명 (Họ và tên) → Chọn ②."
    }
  ]
};
