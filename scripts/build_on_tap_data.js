"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "src", "on-tap-data.js");

function cleanText(str) {
  return String(str || "").trim();
}

function normalizeAudioPath(lessonNum, audioPath) {
  const p = cleanText(audioPath);
  if (!p) return "";
  if (p.startsWith("./")) return `./bai_${lessonNum}/${p.slice(2)}`;
  if (p.startsWith("bai_")) return `./${p}`;
  return `./bai_${lessonNum}/${p}`;
}

function needsCustomVisual(r) {
  return Boolean(
    r.svgType ||
      r.svg ||
      r.image ||
      r.imageChoices ||
      r.optionSvgTypes ||
      r.optionSvgs ||
      r.idCard ||
      r.payslipBox ||
      r.noticeBox ||
      r.rulesBox ||
      r.quoteBox
  );
}

function main() {
  const lessons = [];
  const listening = [];
  const reading = [];
  const warnings = [];
  let skippedReading = 0;

  for (let i = 1; i <= 60; i++) {
    const dataPath = path.join(ROOT, `bai_${i}`, "src", "data.js");
    if (!fs.existsSync(dataPath)) {
      warnings.push(`Missing ${dataPath}`);
      continue;
    }

    const code = fs.readFileSync(dataPath, "utf8");
    const ctx = {};
    try {
      vm.runInNewContext(
        code + '\n;this.__DATA = typeof LESSON_DATA !== "undefined" ? LESSON_DATA : null;',
        ctx
      );
    } catch (err) {
      warnings.push(`Parse error in bai_${i}: ${err.message}`);
      continue;
    }

    const data = ctx.__DATA;
    if (!data) continue;

    const meta = data.meta || {};
    const book = i <= 30 ? 1 : 2;
    lessons.push({
      n: i,
      b: book,
      kr: cleanText(meta.titleKr || meta.title || ""),
      vi: cleanText(meta.titleVi || meta.subtitle || "")
    });

    // Listening
    const lList = Array.isArray(data.listening) ? data.listening : [];
    for (const l of lList) {
      const options = Array.isArray(l.options) ? l.options.map((x) => cleanText(x)) : [];
      const correctIndex = typeof l.correctIndex === "number" ? l.correctIndex : -1;
      if (options.length < 2 || correctIndex < 0 || correctIndex >= options.length) {
        warnings.push(`bai_${i} listening id=${l.id}: invalid options/correctIndex`);
        continue;
      }
      listening.push({
        l: i,
        b: book,
        a: normalizeAudioPath(i, l.audio),
        tr: cleanText(l.transcript),
        vi: cleanText(l.translation),
        o: options,
        ci: correctIndex,
        e: cleanText(l.explanation)
      });
    }

    // Reading (text-complete only, skip items needing per-lesson SVG/images/cards)
    const rList = Array.isArray(data.reading) ? data.reading : [];
    for (const r of rList) {
      if (needsCustomVisual(r)) {
        skippedReading++;
        continue;
      }
      const options = Array.isArray(r.options) ? r.options.map((x) => cleanText(x)) : [];
      const correctIndex = typeof r.correctIndex === "number" ? r.correctIndex : -1;
      if (options.length < 2 || correctIndex < 0 || correctIndex >= options.length) {
        warnings.push(`bai_${i} reading id=${r.id}: invalid options/correctIndex`);
        continue;
      }
      const prompt = cleanText(r.prompt).replace(/^\d+\.\s*/, "");
      reading.push({
        l: i,
        b: book,
        pr: prompt,
        bx: cleanText(r.box),
        ps: cleanText(r.passage),
        o: options,
        ci: correctIndex,
        e: cleanText(r.explanation),
        tr: cleanText(r.translation)
      });
    }
  }

  const outDir = path.dirname(OUT_FILE);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const payload = {
    generatedAt: new Date().toISOString().slice(0, 10),
    lessonCount: lessons.length,
    lessons,
    listening,
    reading
  };

  const jsContent =
    "// Tự động sinh bởi scripts/build_on_tap_data.js — KHÔNG sửa tay.\n" +
    "// Chạy lại: node scripts/build_on_tap_data.js\n" +
    "const ON_TAP_DATA = " +
    JSON.stringify(payload) +
    ";\n";

  fs.writeFileSync(OUT_FILE, jsContent, "utf8");

  const sizeKB = (Buffer.byteLength(jsContent, "utf8") / 1024).toFixed(1);
  console.log(`Done! Output: ${OUT_FILE} (${sizeKB} KB)`);
  console.log(`Lessons: ${lessons.length}`);
  console.log(`Listening: ${listening.length}`);
  console.log(`Reading: ${reading.length} (skipped visual-only: ${skippedReading})`);
  if (warnings.length) {
    console.log("Warnings:");
    warnings.forEach((w) => console.log("  -", w));
  }
}

main();
