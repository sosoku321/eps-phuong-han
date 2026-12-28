"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "src", "ngu-phap-data.js");

function cleanText(str) {
  return String(str || "").trim();
}

function makePairLabel(options) {
  if (!Array.isArray(options) || options.length < 2) return "";
  return options.map((x) => cleanText(x)).join(" vs ");
}

function main() {
  const lessons = [];
  const items = [];
  const warnings = [];
  let badAnswerCount = 0;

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
    if (!data) {
      warnings.push(`No LESSON_DATA in bai_${i}`);
      continue;
    }

    const meta = data.meta || {};
    const titleKr = cleanText(meta.titleKr || meta.title || "");
    const titleVi = cleanText(meta.titleVi || meta.subtitle || "");
    const book = i <= 30 ? 1 : 2;
    const rawList = Array.isArray(data.particles) ? data.particles : [];

    // Fallback binary pair inferred from unique answers in this lesson
    const inferredPair = [...new Set(rawList.map((x) => cleanText(x.answer)).filter(Boolean))];
    const lessonPairCounts = {};

    for (const p of rawList) {
      const sentence = cleanText(p.sentence);
      const answer = cleanText(p.answer);
      const explanation = cleanText(p.explanation);
      const hintVi = cleanText(p.hintVi);

      let options = Array.isArray(p.options) && p.options.length >= 2
        ? p.options.map((x) => cleanText(x)).filter(Boolean)
        : inferredPair.slice(0, 2);

      if (options.length >= 2 && options.indexOf(answer) === -1) {
        badAnswerCount++;
        warnings.push(`bai_${i} id=${p.id}: answer "${answer}" not in options ${JSON.stringify(options)}`);
      }

      const pairKey = makePairLabel(options);
      lessonPairCounts[pairKey] = (lessonPairCounts[pairKey] || 0) + 1;

      items.push({
        l: i,
        b: book,
        p: pairKey,
        s: sentence,
        o: options,
        a: answer,
        e: explanation,
        h: hintVi
      });
    }

    const topPairs = Object.entries(lessonPairCounts).sort((a, b) => b[1] - a[1]);
    const mainPair = topPairs.length ? topPairs[0][0] : "";

    lessons.push({
      n: i,
      b: book,
      kr: titleKr,
      vi: titleVi,
      pair: mainPair,
      count: rawList.length
    });
  }

  const outDir = path.dirname(OUT_FILE);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const payload = {
    generatedAt: new Date().toISOString().slice(0, 10),
    lessonCount: lessons.length,
    totalItems: items.length,
    lessons,
    items
  };

  const jsContent =
    "// Tự động sinh bởi scripts/build_ngu_phap_data.js — KHÔNG sửa tay.\n" +
    "// Chạy lại: node scripts/build_ngu_phap_data.js\n" +
    "const NGU_PHAP_DATA = " +
    JSON.stringify(payload) +
    ";\n";

  fs.writeFileSync(OUT_FILE, jsContent, "utf8");

  const sizeKB = (Buffer.byteLength(jsContent, "utf8") / 1024).toFixed(1);
  console.log(`Done! Output: ${OUT_FILE} (${sizeKB} KB)`);
  console.log(`Lessons: ${lessons.length}`);
  console.log(`Items: ${items.length} (bad answers: ${badAnswerCount})`);
  if (warnings.length) {
    console.log("Warnings:");
    warnings.forEach((w) => console.log("  -", w));
  }
}

main();
