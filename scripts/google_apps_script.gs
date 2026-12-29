/**
 * EPS-TOPIK Phương Hàn — Google Apps Script Backend
 * ------------------------------------------------------------------
 * Cách dùng:
 * 1. Tạo 1 file Google Sheets mới.
 * 2. Vào Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code mặc định, dán toàn bộ file này vào và bấm Lưu (Ctrl+S).
 * 4. Đổi TEACHER_PIN bên dưới thành mã riêng của bạn (mặc định: eps2026).
 * 5. Chọn hàm setupSheets ở thanh trên cùng -> bấm Chạy (Run) để tạo các tab.
 * 6. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web (Web app):
 *    - Thực thi dưới dạng: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 7. Copy đường link Web App URL dán vào trang kiem-tra.html trên website.
 */

const TEACHER_PIN = "eps2026"; // Đổi mã giáo viên tại đây

const SHEETS = {
  STUDENTS: "Hoc_Vien",
  SUBMISSIONS: "Lich_Su_Nop",
  EXAMS: "De_Hang_Ngay",
  SUMMARY: "Bang_Diem_Lop",
  ARCHIVE: "Luu_Tru_Cu"
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🎓 EPS-TOPIK")
    .addItem("1. Khởi tạo / Kiểm tra các tab", "setupSheets")
    .addItem("2. Làm mới Bảng điểm lớp", "rebuildSummarySheet")
    .addItem("3. Lưu trữ học viên đã nghỉ (chuyển sang Luu_Tru_Cu)", "archiveInactiveStudents")
    .addToUi();
}

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  ensureSheet(ss, SHEETS.STUDENTS, [
    "User_ID",
    "Username",
    "Mat_Khau",
    "Ho_Ten",
    "Khoa",
    "Lop_Hien_Tai",
    "Bai_Bat_Dau",
    "Trang_Thai",
    "Ngay_Dang_Ky"
  ]);

  ensureSheet(ss, SHEETS.SUBMISSIONS, [
    "Submission_ID",
    "Thoi_Gian",
    "User_ID",
    "Username",
    "Ho_Ten",
    "Lop",
    "Ma_De",
    "Diem",
    "Tong_Cau",
    "Ty_Le_PT",
    "Wrong_Ids",
    "Chi_Tiet_JSON"
  ]);

  ensureSheet(ss, SHEETS.EXAMS, [
    "Ma_De",
    "Ngay",
    "Tieu_De",
    "Trang_Thai",
    "Noi_Dung_JSON",
    "Ngay_Tao"
  ]);

  ensureSheet(ss, SHEETS.SUMMARY, [
    "User_ID",
    "Ho_Ten",
    "Username",
    "Khoa",
    "Lop_Hien_Tai",
    "Bai_Bat_Dau",
    "So_Bai_Da_Nop",
    "Diem_TB_PT",
    "Lan_Nop_Gan_Nhat",
    "Danh_Gia"
  ]);

  ensureSheet(ss, SHEETS.ARCHIVE, [
    "Loai_Du_Lieu",
    "Ngay_Luu_Tru",
    "Cot_1",
    "Cot_2",
    "Cot_3",
    "Cot_4",
    "Cot_5",
    "Cot_6",
    "Cot_7",
    "Cot_8",
    "Cot_9",
    "Cot_10",
    "Cot_11",
    "Cot_12"
  ]);

  rebuildSummarySheet();
}

function ensureSheet(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#dbeafe");
    sh.setFrozenRows(1);
  } else if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#dbeafe");
    sh.setFrozenRows(1);
  }
  return sh;
}

function rebuildSummarySheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shStudents = ss.getSheetByName(SHEETS.STUDENTS);
  const shSubs = ss.getSheetByName(SHEETS.SUBMISSIONS);
  const shSummary = ss.getSheetByName(SHEETS.SUMMARY);
  if (!shStudents || !shSubs || !shSummary) return;

  const studentRows = getRows(shStudents);
  const subRows = getRows(shSubs);

  // Group submissions by User_ID
  const statsByUser = {};
  subRows.forEach(function (r) {
    const uid = String(r[2] || "").trim();
    if (!uid) return;
    if (!statsByUser[uid]) {
      statsByUser[uid] = { exams: {}, sumPct: 0, count: 0, lastTime: "" };
    }
    const maDe = String(r[6] || "").trim();
    const pct = Number(r[9]) || 0;
    const ts = String(r[1] || "");
    statsByUser[uid].exams[maDe] = true;
    statsByUser[uid].sumPct += pct;
    statsByUser[uid].count += 1;
    if (ts > statsByUser[uid].lastTime) statsByUser[uid].lastTime = ts;
  });

  // Clear old rows except header
  if (shSummary.getLastRow() > 1) {
    shSummary.getRange(2, 1, shSummary.getLastRow() - 1, 10).clearContent();
  }

  // Only include active students ("Đang học") so table never gets cluttered
  const out = [];
  studentRows.forEach(function (r) {
    const status = String(r[7] || "Đang học").trim();
    if (status !== "Đang học") return;

    const uid = String(r[0] || "").trim();
    const username = String(r[1] || "").trim();
    const hoTen = String(r[3] || "").trim();
    const khoa = String(r[4] || "").trim();
    const lop = String(r[5] || "").trim();
    const baiBatDau = Number(r[6]) || 1;
    const st = statsByUser[uid];
    const uniqueExams = st ? Object.keys(st.exams).length : 0;
    const avgPct = st && st.count > 0 ? Math.round(st.sumPct / st.count) : "";
    const lastTime = st ? st.lastTime : "";

    let danhGia = "Chưa làm bài";
    if (avgPct !== "") {
      if (avgPct >= 80) danhGia = "Ổn (Tốt)";
      else if (avgPct >= 60) danhGia = "Cần ôn thêm";
      else danhGia = "Yếu (Cần kèm)";
    }

    out.push([uid, hoTen, username, khoa, lop, baiBatDau, uniqueExams, avgPct, lastTime, danhGia]);
  });

  if (out.length > 0) {
    shSummary.getRange(2, 1, out.length, 10).setValues(out);
  }
}

function archiveInactiveStudents() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shStudents = ss.getSheetByName(SHEETS.STUDENTS);
  const shSubs = ss.getSheetByName(SHEETS.SUBMISSIONS);
  const shArchive = ss.getSheetByName(SHEETS.ARCHIVE);
  if (!shStudents || !shSubs || !shArchive) return;

  const nowStr = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss");
  const sValues = shStudents.getDataRange().getValues();
  const keepStudents = [sValues[0]];
  const archivedUserIds = {};

  for (let i = 1; i < sValues.length; i++) {
    const row = sValues[i];
    const status = String(row[7] || "Đang học").trim();
    if (status !== "Đang học") {
      archivedUserIds[String(row[0] || "").trim()] = true;
      shArchive.appendRow(["HOC_VIEN", nowStr].concat(row));
    } else {
      keepStudents.push(row);
    }
  }

  const archivedCount = Object.keys(archivedUserIds).length;
  if (archivedCount === 0) {
    SpreadsheetApp.getUi().alert("Không có học viên nào ở trạng thái khác 'Đang học'.");
    return;
  }

  shStudents.clearContents();
  shStudents.getRange(1, 1, keepStudents.length, keepStudents[0].length).setValues(keepStudents);

  const subValues = shSubs.getDataRange().getValues();
  const keepSubs = [subValues[0]];
  for (let j = 1; j < subValues.length; j++) {
    const sRow = subValues[j];
    const uid = String(sRow[2] || "").trim();
    if (archivedUserIds[uid]) {
      shArchive.appendRow(["NOP_BAI", nowStr].concat(sRow));
    } else {
      keepSubs.push(sRow);
    }
  }

  shSubs.clearContents();
  shSubs.getRange(1, 1, keepSubs.length, keepSubs[0].length).setValues(keepSubs);

  rebuildSummarySheet();
  SpreadsheetApp.getUi().alert("Đã chuyển " + archivedCount + " học viên đã nghỉ sang tab Luu_Tru_Cu.");
}

function getRows(sheet) {
  const last = sheet.getLastRow();
  if (last <= 1) return [];
  return sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).getValues();
}

function nowVN() {
  return Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss");
}

function todayVN() {
  return Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyy-MM-dd");
}

function formatDateVN(val) {
  if (!val) return "";
  if (val instanceof Date) {
    return Utilities.formatDate(val, "Asia/Ho_Chi_Minh", "dd/MM/yyyy");
  }
  const s = String(val).trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return iso[3] + "/" + iso[2] + "/" + iso[1];
  return s;
}

function formatDateTimeVN(val) {
  if (!val) return "";
  if (val instanceof Date) {
    return Utilities.formatDate(val, "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm");
  }
  const s = String(val).trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  if (iso) return iso[3] + "/" + iso[2] + "/" + iso[1] + " " + iso[4] + ":" + iso[5];
  return s;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "ping";
  try {
    if (action === "ping") {
      return jsonOut({ ok: true, message: "EPS-TOPIK Backend Ready", time: nowVN() });
    }
    if (action === "getActiveExams") {
      return jsonOut(handleGetActiveExams());
    }
    if (action === "getExamStatus") {
      return jsonOut(handleGetExamStatus(e.parameter.maDe || ""));
    }
    if (action === "listExams") {
      return jsonOut(handleListExams(e.parameter.pin || ""));
    }
    if (action === "getExamResults") {
      return jsonOut(handleGetExamResults(e.parameter.pin || "", e.parameter.maDe || ""));
    }
    return jsonOut({ ok: false, error: "Action không hợp lệ: " + action });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err.message || err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const body = JSON.parse((e.postData && e.postData.contents) || "{}");
    const action = body.action || "";

    if (action === "register") return jsonOut(handleRegister(body));
    if (action === "login") return jsonOut(handleLogin(body));
    if (action === "publishExam") return jsonOut(handlePublishExam(body));
    if (action === "setExamStatus") return jsonOut(handleSetExamStatus(body));
    if (action === "submitExam") return jsonOut(handleSubmitExam(body));
    if (action === "listExams") return jsonOut(handleListExams(body.pin || ""));
    if (action === "getExamResults") return jsonOut(handleGetExamResults(body.pin || "", body.maDe || ""));
    if (action === "getActiveExams") return jsonOut(handleGetActiveExams());

    return jsonOut({ ok: false, error: "Action không hợp lệ: " + action });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function checkTeacherPin(pin) {
  return String(pin || "").trim() === String(TEACHER_PIN);
}

function generateNextUserId(studentRows) {
  let maxNum = 0;
  studentRows.forEach(function (r) {
    const m = String(r[0] || "").match(/^HV(\d+)$/i);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });
  const next = String(maxNum + 1).padStart(4, "0");
  return "HV" + next;
}

function handleRegister(body) {
  const username = String(body.username || "").trim().toLowerCase().replace(/\s+/g, "");
  const password = String(body.password || "").trim();
  const hoTen = String(body.hoTen || "").trim();
  const khoa = String(body.khoa || "").trim();
  const lop = String(body.lop || khoa || "").trim();
  const baiBatDau = Number(body.baiBatDau) || 1;

  if (!username || username.length < 3) {
    return { ok: false, error: "Tên đăng nhập cần ít nhất 3 ký tự (viết liền không dấu)." };
  }
  if (!password || password.length < 3) {
    return { ok: false, error: "Mật khẩu cần ít nhất 3 ký tự." };
  }
  if (!hoTen) {
    return { ok: false, error: "Vui lòng nhập họ và tên." };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.STUDENTS);
  const rows = getRows(sh);

  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][1] || "").trim().toLowerCase() === username) {
      return { ok: false, error: "Tên đăng nhập '" + username + "' đã có người dùng. Hãy thêm số vào sau (vd: " + username + "01)." };
    }
  }

  const userId = generateNextUserId(rows);
  sh.appendRow([userId, username, password, hoTen, khoa, lop, baiBatDau, "Đang học", nowVN()]);
  rebuildSummarySheet();

  return {
    ok: true,
    user: { userId, username, hoTen, khoa, lop, baiBatDau, trangThai: "Đang học" }
  };
}

function handleLogin(body) {
  const username = String(body.username || "").trim().toLowerCase();
  const password = String(body.password || "").trim();
  if (!username || !password) {
    return { ok: false, error: "Vui lòng nhập tên đăng nhập và mật khẩu." };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.STUDENTS);
  const rows = getRows(sh);

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    if (String(r[1] || "").trim().toLowerCase() === username && String(r[2] || "").trim() === password) {
      return {
        ok: true,
        user: {
          userId: String(r[0]),
          username: String(r[1]),
          hoTen: String(r[3]),
          khoa: String(r[4]),
          lop: String(r[5]),
          baiBatDau: Number(r[6]) || 1,
          trangThai: String(r[7] || "Đang học")
        }
      };
    }
  }
  return { ok: false, error: "Sai tên đăng nhập hoặc mật khẩu. Quên mật khẩu hãy hỏi giáo viên tra giúp." };
}

function handlePublishExam(body) {
  if (!checkTeacherPin(body.pin)) {
    return { ok: false, error: "Mã PIN giáo viên không đúng." };
  }

  const maDe = String(body.maDe || "").trim().replace(/\s+/g, "_");
  const tieuDe = String(body.tieuDe || "").trim();
  const jsonText = String(body.examJson || "").trim();
  if (!maDe) return { ok: false, error: "Vui lòng nhập Mã đề (vd: B05_2812)." };
  if (!jsonText) return { ok: false, error: "Chưa có nội dung JSON đề thi." };

  const parsed = JSON.parse(jsonText);
  if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    return { ok: false, error: "JSON đề thi không có danh sách câu hỏi hợp lệ." };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.EXAMS);
  const rows = getRows(sh);

  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0] || "").trim() === maDe) {
      return { ok: false, error: "Mã đề '" + maDe + "' đã tồn tại. Hãy đổi mã khác (vd: " + maDe + "_v2)." };
    }
  }

  const status = body.status === "Đóng" ? "Đóng" : "Mở";
  sh.appendRow([maDe, todayVN(), tieuDe || parsed.title || maDe, status, jsonText, nowVN()]);

  return { ok: true, maDe, status, questionCount: parsed.questions.length };
}

function handleSetExamStatus(body) {
  if (!checkTeacherPin(body.pin)) {
    return { ok: false, error: "Mã PIN giáo viên không đúng." };
  }
  const maDe = String(body.maDe || "").trim();
  const status = body.status === "Mở" ? "Mở" : "Đóng";
  const forceCollect = Boolean(body.forceCollect);

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.EXAMS);
  const rows = getRows(sh);

  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0] || "").trim() === maDe) {
      sh.getRange(i + 2, 4).setValue(status);
      // When collecting papers from the whole class, grant a 90s grace window so auto-submissions succeed
      let graceUntil = 0;
      try {
        const parsed = JSON.parse(String(rows[i][4] || "{}"));
        if (status === "Đóng" && forceCollect) {
          graceUntil = Date.now() + 90 * 1000;
          parsed.graceUntil = graceUntil;
          parsed.forceClosedAt = Date.now();
        } else if (status === "Mở") {
          delete parsed.graceUntil;
          delete parsed.forceClosedAt;
        }
        sh.getRange(i + 2, 5).setValue(JSON.stringify(parsed));
      } catch (_) {}
      return { ok: true, maDe, status, graceUntil };
    }
  }
  return { ok: false, error: "Không tìm thấy mã đề: " + maDe };
}

function handleGetExamStatus(maDe) {
  const code = String(maDe || "").trim();
  if (!code) return { ok: false, error: "Thiếu mã đề." };
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.EXAMS);
  const rows = getRows(sh);
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0] || "").trim() === code) {
      const status = String(rows[i][3] || "").trim();
      let forceClosed = false;
      try {
        const parsed = JSON.parse(String(rows[i][4] || "{}"));
        forceClosed = Boolean(parsed.forceClosedAt);
      } catch (_) {}
      return { ok: true, maDe: code, status, forceClosed };
    }
  }
  return { ok: false, error: "Không tìm thấy mã đề: " + code };
}

function handleGetActiveExams() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.EXAMS);
  const rows = getRows(sh);
  const exams = [];
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i];
    if (String(r[3] || "").trim() === "Mở") {
      try {
        exams.push({
          maDe: String(r[0]),
          ngay: formatDateVN(r[1]),
          tieuDe: String(r[2]),
          status: String(r[3]),
          data: JSON.parse(String(r[4]))
        });
      } catch (_) {}
    }
  }
  return { ok: true, exams };
}

function handleListExams(pin) {
  if (!checkTeacherPin(pin)) {
    return { ok: false, error: "Mã PIN giáo viên không đúng." };
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEETS.EXAMS);
  const rows = getRows(sh);
  const exams = [];
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i];
    let qCount = 0;
    try {
      const p = JSON.parse(String(r[4]));
      qCount = Array.isArray(p.questions) ? p.questions.length : 0;
    } catch (_) {}
    exams.push({
      maDe: String(r[0]),
      ngay: formatDateVN(r[1]),
      tieuDe: String(r[2]),
      status: String(r[3]),
      questionCount: qCount,
      createdAt: formatDateTimeVN(r[5] || "")
    });
  }
  return { ok: true, exams };
}

function handleSubmitExam(body) {
  const maDe = String(body.maDe || "").trim();
  const userId = String(body.userId || "").trim();
  const username = String(body.username || "").trim();
  const hoTen = String(body.hoTen || "").trim();
  const lop = String(body.lop || "").trim();
  const reqId = String(body.submissionId || ("SUB_" + new Date().getTime() + "_" + Math.floor(Math.random() * 1000)));
  const answers = body.answers || {};

  if (!maDe || !userId) return { ok: false, error: "Thiếu thông tin mã đề hoặc học viên." };

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shExams = ss.getSheetByName(SHEETS.EXAMS);
  const shSubs = ss.getSheetByName(SHEETS.SUBMISSIONS);

  // Check duplicate submissionId (idempotency against double click / retry)
  const subRows = getRows(shSubs);
  for (let i = 0; i < subRows.length; i++) {
    if (String(subRows[i][0] || "") === reqId) {
      return {
        ok: true,
        duplicate: true,
        score: Number(subRows[i][7]) || 0,
        total: Number(subRows[i][8]) || 0,
        percent: Number(subRows[i][9]) || 0
      };
    }
  }

  // Load exam definition
  const examRows = getRows(shExams);
  let examRow = null;
  for (let j = 0; j < examRows.length; j++) {
    if (String(examRows[j][0] || "").trim() === maDe) {
      examRow = examRows[j];
      break;
    }
  }
  if (!examRow) return { ok: false, error: "Không tìm thấy đề thi: " + maDe };
  const examData = JSON.parse(String(examRow[4]));
  const examStatus = String(examRow[3] || "").trim();
  const inGraceWindow = Boolean(examData.graceUntil && Date.now() <= Number(examData.graceUntil));
  if (examStatus !== "Mở" && !inGraceWindow) {
    return { ok: false, error: "Đề thi này đã được giáo viên đóng lại." };
  }

  // Optional single-attempt rule: block duplicate submission for same User_ID + Ma_De
  if (examData.singleAttempt) {
    for (let k = 0; k < subRows.length; k++) {
      const existingUid = String(subRows[k][2] || "").trim();
      const existingMaDe = String(subRows[k][6] || "").trim();
      if (existingUid === userId && existingMaDe === maDe) {
        return {
          ok: false,
          alreadySubmitted: true,
          score: Number(subRows[k][7]) || 0,
          total: Number(subRows[k][8]) || 0,
          percent: Number(subRows[k][9]) || 0,
          error:
            "Bạn đã nộp đề này rồi (Điểm lần đầu: " +
            (Number(subRows[k][7]) || 0) +
            "/" +
            (Number(subRows[k][8]) || 0) +
            " — " +
            (Number(subRows[k][9]) || 0) +
            "%). Giáo viên chỉ cho phép nộp 1 lần/đề."
        };
      }
    }
  }

  const questions = Array.isArray(examData.questions) ? examData.questions : [];
  let score = 0;
  const wrongIds = [];
  questions.forEach(function (q, idx) {
    const chosen = answers[String(idx)];
    if (Number(chosen) === Number(q.correctIndex)) {
      score++;
    } else {
      wrongIds.push(q.id !== undefined ? q.id : idx + 1);
    }
  });

  const total = questions.length;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  // Prefix with leading apostrophe so Google Sheets stores text (never auto-parses "2,3,4" into a Date!)
  const wrongIdsText = wrongIds.length ? "'" + wrongIds.join(", ") : "";

  shSubs.appendRow([
    reqId,
    nowVN(),
    userId,
    username,
    hoTen,
    lop,
    maDe,
    score,
    total,
    pct,
    wrongIdsText,
    JSON.stringify(answers)
  ]);

  rebuildSummarySheet();

  return { ok: true, submissionId: reqId, score, total, percent: pct, wrongIds };
}

function handleGetExamResults(pin, maDe) {
  if (!checkTeacherPin(pin)) {
    return { ok: false, error: "Mã PIN giáo viên không đúng." };
  }
  if (!maDe) return { ok: false, error: "Thiếu mã đề." };

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shExams = ss.getSheetByName(SHEETS.EXAMS);
  const shSubs = ss.getSheetByName(SHEETS.SUBMISSIONS);

  const examRows = getRows(shExams);
  let examData = null;
  let examTitle = maDe;
  let status = "";
  for (let i = 0; i < examRows.length; i++) {
    if (String(examRows[i][0] || "").trim() === maDe) {
      examTitle = String(examRows[i][2]);
      status = String(examRows[i][3]);
      examData = JSON.parse(String(examRows[i][4]));
      break;
    }
  }
  if (!examData) return { ok: false, error: "Không tìm thấy mã đề: " + maDe };

  const subRows = getRows(shSubs).filter(function (r) {
    return String(r[6] || "").trim() === maDe;
  });

  const questions = Array.isArray(examData.questions) ? examData.questions : [];
  const students = subRows.map(function (r) {
    let ansObj = {};
    try { ansObj = JSON.parse(String(r[11] || "{}")); } catch (_) {}
    // Recompute wrong IDs cleanly from answers JSON so even legacy Date-corrupted cells display properly
    const computedWrong = [];
    questions.forEach(function (q, idx) {
      if (Number(ansObj[String(idx)]) !== Number(q.correctIndex)) {
        computedWrong.push(q.id !== undefined ? q.id : idx + 1);
      }
    });
    return {
      time: formatDateTimeVN(r[1]),
      userId: String(r[2]),
      username: String(r[3]),
      hoTen: String(r[4]),
      lop: String(r[5]),
      score: Number(r[7]) || 0,
      total: Number(r[8]) || 0,
      percent: Number(r[9]) || 0,
      wrongIds: computedWrong.join(", "),
      answers: ansObj
    };
  });

  // Count how many students got each question wrong
  const wrongCounts = questions.map(function (q, idx) {
    return {
      idx,
      id: q.id !== undefined ? q.id : idx + 1,
      wrongCount: 0,
      totalSubs: students.length
    };
  });

  subRows.forEach(function (r) {
    let ansObj = {};
    try { ansObj = JSON.parse(String(r[11] || "{}")); } catch (_) {}
    questions.forEach(function (q, idx) {
      if (Number(ansObj[String(idx)]) !== Number(q.correctIndex)) {
        wrongCounts[idx].wrongCount++;
      }
    });
  });

  return {
    ok: true,
    maDe,
    tieuDe: examTitle,
    status,
    examData,
    submissionCount: students.length,
    students,
    wrongCounts
  };
}
