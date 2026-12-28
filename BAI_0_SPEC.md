# Đặc tả Tính năng & Thiết kế – Bài 0 (Hangeul)

Tài liệu này mô tả đầy đủ **giao diện, design tokens, tính năng tương tác, cấu trúc dữ liệu và thuật toán** của **Bài 0: Hệ thống chữ viết Hangeul** để có thể đưa trực tiếp cho AI khác dựng lại giống hệt trên một website mới.

---

## 1. Tổng quan & Công nghệ tham chiếu

- **Tên trang:** `Hệ thống chữ viết Hangeul (Buổi 1 – 3)` (`lesson_id: "hangeul"`)
- **Stack gốc:** React 18 + Vite 6 + CSS Variables + `lucide-react` (có thể chuyển sang bất kỳ framework frontend nào).
- **Icon sử dụng (`lucide-react`):**
  - `Volume2` (nút nghe phát âm)
  - `ChevronLeft`, `ChevronRight` (chuyển chữ cái trước/sau trong Tập viết)
  - `Eye`, `EyeOff` (ẩn/hiện chữ mẫu trong Tập viết)
  - `Eraser` (xóa viết lại)
  - `Bookmark`, `BookmarkCheck` (lưu/bỏ lưu từ vựng vào sổ tay)
  - `ArrowLeft` (quay lại danh sách bài học)

---

## 2. Hệ thống Thiết kế (Design System)

### 2.1. Fonts (Google Fonts)
```html
<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap"
  rel="stylesheet"
/>
```
- Tiếng Việt: `--font-vi: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;`
- Tiếng Hàn (`.kr`): `--font-kr: 'Noto Sans KR', 'Malgun Gothic', sans-serif; letter-spacing: -0.01em;`

### 2.2. Bảng màu & Tokens (`:root`)
Tông màu ấm, dịu mắt, dễ đọc trên điện thoại:
```css
:root {
  /* Nền */
  --bg-page: #faf8f5;
  --bg-surface: #ffffff;
  --bg-soft: #f4efe6;
  --bg-mint: #eaf2f4;

  /* Màu nhấn */
  --primary: #2b5b6c;
  --primary-dark: #1f4e5f;
  --accent-warm: #e09f3e;
  --accent-alert: #c84b31;
  --success: #2e7d5b;

  /* Chữ & viền */
  --text-main: #2d3142;
  --text-muted: #5c6378;
  --border-light: #e2dcd3;

  /* Khả năng tiếp cận (cho phép chỉnh cỡ chữ A- / A+) */
  --font-scale: 1;

  /* Bo góc & bóng */
  --radius-md: 14px;
  --radius-lg: 20px;
  --shadow-sm: 0 2px 10px rgba(45, 49, 66, 0.06);
}
```

### 2.3. Component CSS dùng chung
- **`.container`**: `max-width: 820px; margin: 0 auto; padding: 16px 16px 88px;` (mobile `<= 600px`: `padding: 12px 12px 84px;`)
- **`.card`**: nền `--bg-surface`, viền `1px solid var(--border-light)`, bo góc `20px` (mobile `16px`), `padding: 18px` (mobile `14px`), đổ bóng `--shadow-sm`.
- **`.btn`**: `inline-flex`, căn giữa, `gap: 8px`, `min-height: 46px` (mobile `42px`), `padding: 10px 18px` (mobile `8px 14px`), bo góc `14px`, `font-weight: 600`, hiệu ứng nhấn `active { transform: scale(0.98); }`.
  - **`.btn-primary`**: nền `--primary`, chữ `#faf8f5`, hover nền `--primary-dark`.
  - **`.btn-soft`**: nền `--bg-soft`, chữ `--text-main`, viền `1px solid var(--border-light)`.
- **Trợ năng cỡ chữ:** `html { font-size: calc(16px * var(--font-scale)); }` (tùy chọn nút `A-` / `A+` trên header từ `0.9` đến `1.3`, bước `0.1`).

---

## 3. Bố cục trang & Điều hướng

### 3.1. Điều hướng Hash Routing (hỗ trợ nút Back & mở tab mới)
- URL bài học: `#/lessons/hangeul`
- URL từng tab: `#/lessons/hangeul?tab=<tabId>` với `tabId` thuộc: `alphabet` | `combiner` | `write` | `batchim` | `vocab`.
- URL nút luyện tập: `#/practice?lesson=hangeul`
- Các thẻ chuyển tab và nút `Luyện tập & Quiz` dùng thẻ `<a>` có `href` thật: nếu click chuột trái bình thường (không giữ Ctrl/Meta/Shift/Alt) thì `e.preventDefault()` và điều hướng SPA; ngược lại để trình duyệt mở tab mới tự nhiên.

### 3.2. Khung đầu trang (Header row của Bài 0)
- Nút quay lại phía trên: `← Danh sách bài học` (`.btn.btn-soft`).
- Hàng tiêu đề (`flex`, `justify-content: space-between`, `align-items: center`, `flex-wrap: wrap`, `gap: 8px`, `margin-bottom: 12px`):
  - Trái: `<h2>` hiển thị `data.title`, cỡ `1.25rem`, màu `--primary-dark`.
  - Phải: Nút `Luyện tập & Quiz` (`.btn.btn-primary`) dẫn sang `#/practice?lesson=hangeul`.

### 3.3. Thanh Tab (`TabBar`)
- `display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px;`
- Mỗi tab có `minHeight: 40px`, `padding: 7px 12px`, `fontSize: 0.88rem`, active dùng `.btn-primary`, chưa chọn dùng `.btn-soft`.
- 5 tab theo đúng thứ tự:
  1. `alphabet` — **Bảng chữ cái**
  2. `combiner` — **Ghép âm**
  3. `write` — **Tập viết**
  4. `batchim` — **Batchim**
  5. `vocab` — **Từ vựng (N)** *(N = số lượng phần tử trong `data.vocabulary`)*

---

## 4. Chi tiết Tính năng từng Tab

### Tab 1: Bảng chữ cái (`alphabet`)
Hiển thị 3 card xếp dọc (`display: grid; gap: 14px`):

1. **Nguyên âm cơ bản (chạm để nghe)**
   - Grid responsive: `grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px;`
   - Mỗi ô là `.btn.btn-soft` dạng cột (`flexDirection: column`, `padding: 10px`, `height: auto`):
     - Chữ Hàn `.kr`, `fontSize: 1.8rem`, màu `--primary-dark`.
     - Phiên âm Latinh (`v.roman`), `fontSize: 0.82rem`, màu `--text-muted`.
   - Click → phát âm `v.syllable || v.char` (ví dụ `ㅏ` đọc âm tiết `아` để TTS/audio chuẩn).

2. **Nguyên âm ghép**
   - Grid giống trên (`minmax(92px, 1fr)`), chữ Hàn `1.7rem`, phiên âm `0.82rem`.
   - Click → phát âm `v.syllable || v.char`.

3. **Phụ âm (Thường – Bật hơi – Căng)**
   - Phần 1 — **Bộ ba phụ âm** (`consonant_triplets`): mỗi hàng là một khung nền `--bg-soft`, bo góc `12px`, `padding: 8px 10px`, `justifyContent: space-between`, `flexWrap: wrap`:
     - Trái: 3 nút trắng (`background: #fff`, `border: 1px solid var(--border-light)`, `minWidth: 52px`), chữ `.kr` cỡ `1.5rem`, màu `--primary-dark`, hiển thị `[plain, aspirated, tense]`. Click nút nào phát âm chữ đó.
     - Phải: mô tả cách đọc `t.sound` (ví dụ `k – kh – kk`), màu `--text-muted`, cỡ `0.9rem`.
   - Phần 2 — **Các phụ âm còn lại** (`other_consonants`): grid `repeat(auto-fill, minmax(110px, 1fr))`, nút `.btn.btn-soft` dạng cột, chữ Hàn `1.6rem`, mô tả `0.8rem`. Click → phát âm `c.char`.

---

### Tab 2: Ghép âm (`combiner`)
Cho phép người học tự chọn 1 phụ âm + 1 nguyên âm để xem âm tiết ghép và nghe ngay lập tức.

#### Thuật toán ghép âm Hangul Unicode
```js
const CONSONANT_CODE = {
  ㄱ: 0, ㄲ: 1, ㄴ: 2, ㄷ: 3, ㄸ: 4, ㄹ: 5, ㅁ: 6, ㅂ: 7, ㅃ: 8,
  ㅅ: 9, ㅆ: 10, ㅇ: 11, ㅈ: 12, ㅉ: 13, ㅊ: 14, ㅋ: 15, ㅌ: 16, ㅍ: 17, ㅎ: 18,
};

const VOWEL_CODE = {
  ㅏ: 0, ㅐ: 1, ㅑ: 2, ㅒ: 3, ㅓ: 4, ㅔ: 5, ㅕ: 6, ㅖ: 7, ㅗ: 8, ㅘ: 9,
  ㅙ: 10, ㅚ: 11, ㅛ: 12, ㅜ: 13, ㅝ: 14, ㅞ: 15, ㅟ: 16, ㅠ: 17, ㅡ: 18, ㅢ: 19, ㅣ: 20,
};

function combineHangul(c, v) {
  const ci = CONSONANT_CODE[c];
  const vi = VOWEL_CODE[v];
  if (ci === undefined || vi === undefined) return '';
  return String.fromCharCode(0xac00 + ci * 21 * 28 + vi * 28);
}
```

#### Giao diện & Tương tác
- State mặc định: `selectedC = 'ㄱ'`, `selectedV = 'ㅏ'` → hiển thị `ㄱ + ㅏ = 가`.
- **Khung kết quả ở trên:** nền `--bg-mint`, bo góc `16px`, `padding: 18px`, căn giữa, `gap: 16px`:
  - Công thức `{selectedC} + {selectedV} =` (`.kr`, `2rem`, `--text-muted`).
  - Âm tiết kết quả `{combinedChar}` (`.kr`, `3.2rem`, đậm `700`, `--primary-dark`).
  - Nút `AudioButton` nhãn `"Đọc"` để phát âm `combinedChar`.
- **1. Chọn Phụ âm:** danh sách 19 phụ âm (`Object.keys(CONSONANT_CODE)`), dạng chip `flex-wrap`, `minWidth: 46px`, `padding: 6px 10px`. Đang chọn dùng `.btn-primary`, chưa chọn dùng `.btn-soft`. Click → cập nhật `selectedC` **và phát âm ngay** `combineHangul(c, selectedV)`.
- **2. Chọn Nguyên âm cơ bản:** danh sách `alpha.basic_vowels`, giao diện giống trên. Click → cập nhật `selectedV` **và phát âm ngay** `combineHangul(selectedC, v)`.

> Ghi chú mở rộng (nếu muốn): `VOWEL_CODE` đã hỗ trợ cả 21 nguyên âm nên có thể thêm lựa chọn nguyên âm ghép nếu website mới cần.

---

### Tab 3: Tập viết (`write` — Component `HangeulCanvas`)

#### Danh sách ký tự tập viết (`traceChars`)
Ghép theo thứ tự:
1. Tất cả `basic_vowels`: `{ char: v.char, label: v.roman, audioText: v.syllable || v.char }`
2. Tất cả `consonant_triplets`: lần lượt `plain`, `aspirated`, `tense` với `label: t.sound`
3. Tất cả `other_consonants`: `{ char: c.char, label: c.sound }`

#### Giao diện & Chức năng
Nằm trong 1 `.card` căn giữa (`text-align: center`):
1. **Dải nút chọn nhanh ký tự:** `flex-wrap`, căn giữa, `gap: 5px`. Mỗi chip `minWidth: 36px`, `minHeight: 34px`, `padding: 2px 6px`, `fontSize: 0.95rem`. Chữ đang chọn `.btn-primary`, còn lại `.btn-soft`.
2. **Hàng điều hướng Trước / Sau:**
   - Trái: nút `Trước` (icon `ChevronLeft`) — quay vòng `(index - 1 + length) % length`.
   - Giữa: chữ hiện tại `.kr` (`1.6rem`, đậm `700`, `--primary`) + phiên âm `({current.label})` màu `--text-muted`.
   - Phải: nút `Sau` (icon `ChevronRight`) — quay vòng `(index + 1) % length`.
3. **Khung vẽ Canvas vuông 1:1:**
   - Container: `width: 100%; max-width: 300px; aspect-ratio: 1 / 1; background: #FAF8F5; border: 2px dashed var(--border-light); border-radius: 16px; overflow: hidden; touch-action: none;`
   - **Đường kẻ chữ thập căn ô** (CSS `linear-gradient` ở 49.5%–50.5%, màu `#e6dfd5`, `pointer-events: none`) để người viết dễ canh tâm.
   - **Chữ mẫu mờ** (khi `showGuide === true`): chữ `.kr`, `fontSize: 160px`, đậm `700`, màu `rgba(43, 91, 108, 0.14)`, `pointer-events: none; user-select: none;`.
   - **Canvas HTML5:** kích thước nội bộ `width={320} height={320}`, style `width: 100%; height: 100%;`.
     - Quy đổi tọa độ chính xác cả khi co giãn responsive:
       ```js
       x = ((clientX - rect.left) / rect.width) * canvas.width;
       y = ((clientY - rect.top) / rect.height) * canvas.height;
       ```
     - Hỗ trợ cả **chuột** (`onMouseDown/Move/Up/Leave`) lẫn **cảm ứng** (`onTouchStart/Move/End`, có `e.preventDefault()` để không bị cuộn trang khi vẽ).
     - Kiểu nét: `strokeStyle = '#1F4E5F'`, `lineWidth = 10`, `lineCap = 'round'`, `lineJoin = 'round'`.
     - Tự động xóa canvas mỗi khi đổi `index` (chuyển sang chữ khác).
4. **Hàng nút công cụ bên dưới** (`flex-wrap`, căn giữa, `gap: 8px`):
   - `AudioButton` nhãn `"Nghe âm"` (phát `current.audioText || current.char`).
   - Nút `Ẩn chữ mẫu` / `Hiện chữ mẫu` (icon `EyeOff` / `Eye`).
   - Nút `Xóa viết lại` (icon `Eraser`).

---

### Tab 4: Batchim (`batchim`)
Hiển thị danh sách `.card` (`display: grid; gap: 10px`), mỗi card xếp ngang (`justify-content: space-between; align-items: center; gap: 12px`):
- Trái:
  - Dòng quy tắc (`.kr`, `1.25rem`, đậm `700`, `--primary-dark`): `{letters.join(' · ')} → ` + `<span style={{ color: 'var(--accent-alert)' }}>{pronunciation}</span>`
  - Dòng ví dụ (`margin-top: 4px`, `--text-muted`): `Ví dụ: {rule.example}` (ví dụ `부엌 (nhà bếp)`).
- Phải: `AudioButton` đọc phần tiếng Hàn của ví dụ bằng `rule.example.split('(')[0].trim()`.

---

### Tab 5: Từ vựng (`vocab` — Component `VocabCard`)
Hiển thị danh sách `.card` (`display: grid; gap: 10px`). Mỗi thẻ `VocabCard` (`padding: 14px 16px`, `flex`, `justify-content: space-between`, `align-items: center`, `gap: 12px`):
- **Trái:**
  - Từ tiếng Hàn `.kr` (`1.35rem`, đậm `700`, `--primary-dark`).
  - Nếu `item.extra || item.source === 'ai_supplement'` thì hiện nhãn badge nhỏ `"Mở rộng"` (nền `--bg-soft`, chữ `--text-muted`, bo tròn `99px`).
  - Nghĩa tiếng Việt bên dưới (`--text-main`, `margin-top: 4px`).
- **Phải** (3 nút nằm ngang, `gap: 6px`, `flexShrink: 0`):
  - `AudioButton` tốc độ chuẩn (`rate = 1.0`).
  - `AudioButton` tốc độ chậm (`rate = 0.75`, nhãn `"0.75x"`, icon `15px`).
  - Nút Bookmark lưu vào **Sổ tay từ hay quên**:
    - Chưa lưu: icon `Bookmark` màu `--text-muted`, nền `--bg-soft`, viền `--border-light`.
    - Đã lưu: icon `BookmarkCheck` màu `--accent-warm`, nền `#FFF6E5`, viền `--accent-warm`.

---

## 5. Dịch vụ Phát âm (`audioPlayer.js`)

Cơ chế **ưu tiên file audio thu sẵn → fallback Web Speech API (TTS của trình duyệt)**:
1. Khi gọi `playKorean(text, rate = 1.0)`:
   - Dừng audio / TTS đang phát trước đó (`stopAudio()`).
   - Tải một lần `./audio/manifest.json` (map `{ "가": "xxx.mp3", ... }`).
   - Nếu tìm thấy file trong manifest → tạo `new Audio('./audio/' + filename)`, gán `audio.playbackRate = rate`, gọi `audio.play()`.
   - Nếu không có file hoặc phát lỗi → fallback `window.speechSynthesis` với `SpeechSynthesisUtterance(clean)`, `utter.lang = 'ko-KR'`, `utter.rate = rate`.
2. Trên nút `AudioButton`, luôn gọi `e.stopPropagation()` để không kích hoạt nhầm click của thẻ cha.

---

## 6. Cấu trúc Dữ liệu JSON (`data_00_hangeul.json`)

```json
{
  "lesson_id": "hangeul",
  "title": "Hệ thống chữ viết Hangeul (Buổi 1 – 3)",
  "sessions": [1, 2, 3],
  "alphabet": {
    "basic_vowels": [
      { "char": "ㅏ", "syllable": "아", "roman": "a", "type": "vertical" }
    ],
    "compound_vowels": [
      { "char": "ㅐ", "syllable": "애", "roman": "ae" }
    ],
    "consonant_triplets": [
      { "plain": "ㄱ", "aspirated": "ㅋ", "tense": "ㄲ", "sound": "k – kh – kk" }
    ],
    "other_consonants": [
      { "char": "ㄴ", "sound": "n" }
    ]
  },
  "batchim_rules": [
    { "letters": ["ㄱ", "ㅋ", "ㄲ"], "pronunciation": "[k]", "example": "부엌 (nhà bếp)" }
  ],
  "vocabulary": [
    { "korean": "아우", "meaning": "em trai", "group": "basic_vowel" }
  ],
  "quizzes": [
    {
      "question": "Phụ âm cuối của chữ '꽃' (hoa) được phát âm giống phụ âm nào?",
      "options": ["[k]", "[t]", "[p]", "[l]"],
      "answer": "[t]",
      "explanation": "Nhóm batchim ㄷ, ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ đều quy về âm đọc [t]."
    }
  ]
}
```
> Dữ liệu thực tế trong dự án gồm: 10 nguyên âm cơ bản, 11 nguyên âm ghép, 4 bộ ba phụ âm (12 chữ), 7 phụ âm khác, 7 quy tắc batchim, 49 từ vựng (các nhóm `basic_vowel`, `consonant`, `compound_vowel`, `tense_consonant`, `batchim`, `double_batchim`) và 5 câu quiz trắc nghiệm.

---

## 7. Liên kết sang Trang Luyện tập & Quiz

Nút **Luyện tập & Quiz** ở góc phải tiêu đề Bài 0 mở `#/practice?lesson=hangeul`, dùng chung dữ liệu `vocabulary` và `quizzes` của Bài 0 với các chế độ:
- `flashcard` — Flashcard
- `matching` — Ghép đôi
- `quiz` — Trắc nghiệm & Nộp bài
- `listening` — Nghe & Chọn
- `sentence` — Ghép câu (khi bài có câu mẫu/hội thoại)

*(Nếu website mới chỉ cần Bài 0 độc lập, có thể giữ lại nút `Luyện tập & Quiz` hoặc bỏ đi nếu chưa có trang Practice Hub.)*

---

## 8. Prompt mẫu để giao cho AI khác dựng lại

> Dựa trên đặc tả trong file này, hãy xây dựng trang **Bài 0 (Bảng chữ cái Hangeul)** với đầy đủ:
> 1. Design tokens ấm dịu mắt (`#faf8f5`, `#2b5b6c`, `#e09f3e`, `#c84b31`), font `Be Vietnam Pro` + `Noto Sans KR`, responsive mobile `<= 600px`.
> 2. 5 tab có đồng bộ URL hash: **Bảng chữ cái**, **Ghép âm** (dùng công thức Unicode `0xAC00 + ci * 21 * 28 + vi * 28`), **Tập viết** (HTML5 Canvas vuông 1:1 hỗ trợ cả chuột và cảm ứng, kẻ ô chữ thập, chữ mẫu mờ có nút ẩn/hiện, chọn nhanh ký tự, Trước/Sau, Xóa), **Batchim**, **Từ vựng** (có nút nghe 1.0x, 0.75x và nút lưu Bookmark).
> 3. Dịch vụ phát âm `playKorean(text, rate)` ưu tiên file từ `manifest.json` và tự fallback sang `speechSynthesis` (`ko-KR`).
> 4. Tách dữ liệu ra JSON theo schema mục 6.

### Checklist nghiệm thu
- [ ] Giao diện đọc tốt trên cả desktop (`max-width: 820px`) và điện thoại (`<= 600px`).
- [ ] Click vào mọi nguyên âm/phụ âm trong tab **Bảng chữ cái** đều phát âm đúng.
- [ ] Tab **Ghép âm** ghép đúng mọi tổ hợp 19 phụ âm × 10 nguyên âm cơ bản và tự đọc ngay khi chọn.
- [ ] Tab **Tập viết** vẽ mượt bằng cả chuột và tay trên màn hình cảm ứng (không cuộn trang khi vẽ), tự xóa canvas khi đổi chữ, ẩn/hiện được chữ mẫu.
- [ ] Tab **Batchim** hiển thị rõ nhóm chữ → âm đọc màu nhấn `#c84b31`, nút nghe chỉ đọc phần tiếng Hàn trước dấu `(`.
- [ ] Tab **Từ vựng** nghe được tốc độ `1.0x` & `0.75x`, toggle được Bookmark lưu từ hay quên.
- [ ] Reload trang ở bất kỳ tab nào cũng giữ đúng tab hiện tại qua URL hash.
