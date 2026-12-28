const LESSON_DATA = {
  meta: {
    id: "bai0",
    lesson_id: "hangeul",
    title: "Hệ thống chữ viết Hangeul (Buổi 1 – 3)",
    sessions: [1, 2, 3],
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai0",
    pdfUrl: "./assets/pdf/Dap_an_Bai_0_EPS.pdf"
  },
  alphabet: {
    basic_vowels: [
      { char: "ㅏ", syllable: "아", roman: "a", type: "vertical" },
      { char: "ㅑ", syllable: "야", roman: "ya", type: "vertical" },
      { char: "ㅓ", syllable: "어", roman: "o", type: "vertical" },
      { char: "ㅕ", syllable: "여", roman: "yo", type: "vertical" },
      { char: "ㅣ", syllable: "이", roman: "i", type: "vertical" },
      { char: "ㅗ", syllable: "오", roman: "ô", type: "horizontal" },
      { char: "ㅛ", syllable: "요", roman: "yô", type: "horizontal" },
      { char: "ㅜ", syllable: "우", roman: "u", type: "horizontal" },
      { char: "ㅠ", syllable: "유", roman: "yu", type: "horizontal" },
      { char: "ㅡ", syllable: "으", roman: "ư", type: "horizontal" }
    ],
    compound_vowels: [
      { char: "ㅐ", syllable: "애", roman: "ae" },
      { char: "ㅒ", syllable: "얘", roman: "yae" },
      { char: "ㅔ", syllable: "에", roman: "ê" },
      { char: "ㅖ", syllable: "예", roman: "yê" },
      { char: "ㅘ", syllable: "와", roman: "ua" },
      { char: "ㅙ", syllable: "왜", roman: "uae" },
      { char: "ㅚ", syllable: "외", roman: "uê" },
      { char: "ㅝ", syllable: "워", roman: "uo" },
      { char: "ㅞ", syllable: "웨", roman: "uê" },
      { char: "ㅟ", syllable: "위", roman: "uy" },
      { char: "ㅢ", syllable: "의", roman: "ưi" }
    ],
    consonant_triplets: [
      { plain: "ㄱ", aspirated: "ㅋ", tense: "ㄲ", sound: "k – kh – kk" },
      { plain: "ㄷ", aspirated: "ㅌ", tense: "ㄸ", sound: "t – th – tt" },
      { plain: "ㅂ", aspirated: "ㅍ", tense: "ㅃ", sound: "p – ph – pp" },
      { plain: "ㅈ", aspirated: "ㅊ", tense: "ㅉ", sound: "ch – chh – chch" }
    ],
    other_consonants: [
      { char: "ㄴ", sound: "n" },
      { char: "ㄹ", sound: "r / l" },
      { char: "ㅁ", sound: "m" },
      { char: "ㅅ", sound: "s" },
      { char: "ㅆ", sound: "ss" },
      { char: "ㅇ", sound: "âm câm (đầu) / ng (cuối)" },
      { char: "ㅎ", sound: "h" }
    ]
  },
  consonant_audio: {
    "ㄱ": "con_3131.mp3",
    "ㄲ": "con_3132.mp3",
    "ㄴ": "con_3134.mp3",
    "ㄷ": "con_3137.mp3",
    "ㄸ": "con_3138.mp3",
    "ㄹ": "con_3139.mp3",
    "ㅁ": "con_3141.mp3",
    "ㅂ": "con_3142.mp3",
    "ㅃ": "con_3143.mp3",
    "ㅅ": "con_3145.mp3",
    "ㅆ": "con_3146.mp3",
    "ㅇ": "con_3147.mp3",
    "ㅈ": "con_3148.mp3",
    "ㅉ": "con_3149.mp3",
    "ㅊ": "con_314A.mp3",
    "ㅋ": "con_314B.mp3",
    "ㅌ": "con_314C.mp3",
    "ㅍ": "con_314D.mp3",
    "ㅎ": "con_314E.mp3"
  },
  batchim_rules: [
    { id: 1, letters: ["ㄱ", "ㅋ", "ㄲ"], pronunciation: "[k]", example: "부엌 (nhà bếp)", audio: "./assets/audio/bat_01.mp3" },
    { id: 2, letters: ["ㄴ"], pronunciation: "[n]", example: "눈 (con mắt)", audio: "./assets/audio/bat_02.mp3" },
    { id: 3, letters: ["ㄷ", "ㅅ", "ㅆ", "ㅈ", "ㅊ", "ㅌ", "ㅎ"], pronunciation: "[t]", example: "꽃 (hoa)", audio: "./assets/audio/bat_03.mp3" },
    { id: 4, letters: ["ㄹ"], pronunciation: "[l]", example: "물 (nước)", audio: "./assets/audio/bat_04.mp3" },
    { id: 5, letters: ["ㅁ"], pronunciation: "[m]", example: "밤 (ban đêm)", audio: "./assets/audio/bat_05.mp3" },
    { id: 6, letters: ["ㅂ", "ㅍ"], pronunciation: "[p]", example: "밥 (cơm)", audio: "./assets/audio/bat_06.mp3" },
    { id: 7, letters: ["ㅇ"], pronunciation: "[ng]", example: "공 (quả bóng)", audio: "./assets/audio/bat_07.mp3" }
  ],
  vocab_groups: [
    { key: "all", label: "Tất cả" },
    { key: "basic_vowel", label: "Nguyên âm cơ bản" },
    { key: "consonant", label: "Phụ âm" },
    { key: "compound_vowel", label: "Nguyên âm ghép" },
    { key: "tense_consonant", label: "Phụ âm căng" },
    { key: "batchim", label: "Batchim" },
    { key: "double_batchim", label: "Batchim kép" }
  ],
  vocabulary: [
    { id: 1, korean: "아우", meaning: "em trai", group: "basic_vowel", audio: "./assets/audio/voc_01.mp3" },
    { id: 2, korean: "아이", meaning: "đứa trẻ", group: "basic_vowel", audio: "./assets/audio/voc_02.mp3" },
    { id: 3, korean: "여우", meaning: "con cáo", group: "basic_vowel", audio: "./assets/audio/voc_03.mp3" },
    { id: 4, korean: "오이", meaning: "quả dưa chuột", group: "basic_vowel", audio: "./assets/audio/voc_04.mp3" },
    { id: 5, korean: "오", meaning: "số năm", group: "basic_vowel", audio: "./assets/audio/voc_05.mp3" },
    { id: 6, korean: "우유", meaning: "sữa", group: "basic_vowel", audio: "./assets/audio/voc_06.mp3" },
    { id: 7, korean: "이", meaning: "số hai", group: "basic_vowel", audio: "./assets/audio/voc_07.mp3" },
    { id: 8, korean: "가구", meaning: "đồ nội thất", group: "consonant", audio: "./assets/audio/voc_08.mp3" },
    { id: 9, korean: "나라", meaning: "đất nước", group: "consonant", audio: "./assets/audio/voc_09.mp3" },
    { id: 10, korean: "다리", meaning: "chân", group: "consonant", audio: "./assets/audio/voc_10.mp3" },
    { id: 11, korean: "라디오", meaning: "radio", group: "consonant", audio: "./assets/audio/voc_11.mp3" },
    { id: 12, korean: "어머니", meaning: "mẹ", group: "consonant", audio: "./assets/audio/voc_12.mp3" },
    { id: 13, korean: "바나나", meaning: "quả chuối", group: "consonant", audio: "./assets/audio/voc_13.mp3" },
    { id: 14, korean: "사과", meaning: "quả táo", group: "consonant", audio: "./assets/audio/voc_14.mp3" },
    { id: 15, korean: "아버지", meaning: "cha, bố", group: "consonant", audio: "./assets/audio/voc_15.mp3" },
    { id: 16, korean: "자두", meaning: "quả mận", group: "consonant", audio: "./assets/audio/voc_16.mp3" },
    { id: 17, korean: "차", meaning: "xe hơi", group: "consonant", audio: "./assets/audio/voc_17.mp3" },
    { id: 18, korean: "카메라", meaning: "máy ảnh", group: "consonant", audio: "./assets/audio/voc_18.mp3" },
    { id: 19, korean: "타조", meaning: "con đà điểu", group: "consonant", audio: "./assets/audio/voc_19.mp3" },
    { id: 20, korean: "파도", meaning: "sóng", group: "consonant", audio: "./assets/audio/voc_20.mp3" },
    { id: 21, korean: "하마", meaning: "con hà mã", group: "consonant", audio: "./assets/audio/voc_21.mp3" },
    { id: 22, korean: "새", meaning: "con chim", group: "compound_vowel", audio: "./assets/audio/voc_22.mp3" },
    { id: 23, korean: "얘기하다", meaning: "nói chuyện", group: "compound_vowel", audio: "./assets/audio/voc_23.mp3" },
    { id: 24, korean: "예의", meaning: "lễ nghĩa", group: "compound_vowel", audio: "./assets/audio/voc_24.mp3" },
    { id: 25, korean: "과자", meaning: "bánh ngọt, bánh quy", group: "compound_vowel", audio: "./assets/audio/voc_25.mp3" },
    { id: 26, korean: "돼지", meaning: "con lợn", group: "compound_vowel", audio: "./assets/audio/voc_26.mp3" },
    { id: 27, korean: "덥다", meaning: "nóng", group: "batchim", audio: "./assets/audio/voc_27.mp3" },
    { id: 28, korean: "웨이터", meaning: "người phục vụ", group: "compound_vowel", audio: "./assets/audio/voc_28.mp3" },
    { id: 29, korean: "가위", meaning: "cây kéo", group: "compound_vowel", audio: "./assets/audio/voc_29.mp3" },
    { id: 30, korean: "의사", meaning: "bác sĩ", group: "compound_vowel", audio: "./assets/audio/voc_30.mp3" },
    { id: 31, korean: "까치", meaning: "chim ác là", group: "tense_consonant", audio: "./assets/audio/voc_31.mp3" },
    { id: 32, korean: "머리띠", meaning: "cài tóc", group: "tense_consonant", audio: "./assets/audio/voc_32.mp3" },
    { id: 33, korean: "아빠", meaning: "bố", group: "tense_consonant", audio: "./assets/audio/voc_33.mp3" },
    { id: 34, korean: "싸다", meaning: "rẻ", group: "tense_consonant", audio: "./assets/audio/voc_34.mp3" },
    { id: 35, korean: "짜다", meaning: "mặn", group: "tense_consonant", audio: "./assets/audio/voc_35.mp3" },
    { id: 36, korean: "눈", meaning: "con mắt", group: "batchim", audio: "./assets/audio/voc_36.mp3" },
    { id: 37, korean: "숟가락", meaning: "cái thìa", group: "batchim", audio: "./assets/audio/voc_37.mp3" },
    { id: 38, korean: "젓가락", meaning: "đôi đũa", group: "batchim", audio: "./assets/audio/voc_38.mp3" },
    { id: 39, korean: "물", meaning: "nước", group: "batchim", audio: "./assets/audio/voc_39.mp3" },
    { id: 40, korean: "부엌", meaning: "nhà bếp", group: "batchim", audio: "./assets/audio/voc_40.mp3" },
    { id: 41, korean: "밥", meaning: "cơm", group: "batchim", audio: "./assets/audio/voc_41.mp3" },
    { id: 42, korean: "낮잠", meaning: "ngủ trưa", group: "batchim", audio: "./assets/audio/voc_42.mp3" },
    { id: 43, korean: "꽃", meaning: "hoa", group: "batchim", audio: "./assets/audio/voc_43.mp3" },
    { id: 44, korean: "낚시", meaning: "câu cá", group: "batchim", audio: "./assets/audio/voc_44.mp3" },
    { id: 45, korean: "많다", meaning: "nhiều", group: "double_batchim", audio: "./assets/audio/voc_45.mp3" },
    { id: 46, korean: "앉다", meaning: "ngồi", group: "double_batchim", audio: "./assets/audio/voc_46.mp3" },
    { id: 47, korean: "값", meaning: "giá", group: "double_batchim", audio: "./assets/audio/voc_47.mp3" },
    { id: 48, korean: "닭", meaning: "con gà", group: "double_batchim", audio: "./assets/audio/voc_48.mp3" },
    { id: 49, korean: "여덟", meaning: "số tám", group: "double_batchim", audio: "./assets/audio/voc_49.mp3" }
  ],
  quizzes: [
    {
      id: 1,
      question: "Phụ âm cuối của chữ '꽃' (hoa) được phát âm giống phụ âm nào?",
      options: ["[k]", "[t]", "[p]", "[l]"],
      answer: "[t]",
      explanation: "Nhóm batchim ㄷ, ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ đều quy về âm đọc [t]."
    },
    {
      id: 2,
      question: "Từ '부엌에' (ở nhà bếp) khi đọc nối âm sẽ phát âm như thế nào?",
      options: ["[부어게]", "[부어케]", "[부억에]", "[부어헤]"],
      answer: "[부어케]",
      explanation: "Phụ âm cuối ㅋ nối thẳng lên vị trí âm câm ㅇ phía sau thành 케."
    },
    {
      id: 3,
      question: "Từ '값이' (giá cả) khi đọc nối âm sẽ phát âm như thế nào?",
      options: ["[가비]", "[갑시]", "[가피]", "[갑이]"],
      answer: "[갑시]",
      explanation: "Batchim kép ㅄ giữ lại ㅂ ở âm trước và đá ㅅ sang thay chỗ cho ㅇ thành [갑시]."
    },
    {
      id: 4,
      question: "Từ '여덟' (số tám) được đọc là gì?",
      options: ["[여덥]", "[여덜]", "[여덟]", "[여떨]"],
      answer: "[여덜]",
      explanation: "Trong từ 여덟, batchim kép ㄼ chỉ phát âm âm ㄹ nên đọc là [여덜]."
    },
    {
      id: 5,
      question: "Trật tự câu chuẩn trong tiếng Hàn là gì?",
      options: [
        "Chủ ngữ + Động từ + Tân ngữ",
        "Chủ ngữ + Tân ngữ + Động từ",
        "Động từ + Chủ ngữ + Tân ngữ",
        "Tân ngữ + Động từ + Chủ ngữ"
      ],
      answer: "Chủ ngữ + Tân ngữ + Động từ",
      explanation: "Ví dụ: 메이가 (Chủ ngữ) 밥을 (Tân ngữ) 먹습니다 (Động từ)."
    }
  ]
};
