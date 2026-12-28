"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "src", "tra-cuu-data.js");

function cleanText(str) {
  return String(str || "").trim();
}

function stripBrackets(str) {
  // Remove Hangul pronunciation brackets like [열쐬] while keeping normal text
  return cleanText(str).replace(/\s*\[[^\]]*\]\s*/g, " ").replace(/\s{2,}/g, " ").trim();
}

function isPurePhonetic(str) {
  const s = cleanText(str);
  if (!s) return true;
  if (/^\[[^\]]+\]$/.test(s)) return true;
  return false;
}

function hasVietnameseHint(str) {
  const s = cleanText(str);
  if (!s) return false;
  return /[a-zA-ZÀ-ỹ]/.test(s);
}

function extractCandidates(korean) {
  const raw = cleanText(korean);
  if (!raw) return [];
  const results = [];
  raw.split("/").forEach((part) => {
    const cleaned = part.replace(/\([^)]*\)/g, "").trim();
    if (cleaned.length >= 1 && /[가-힣]/.test(cleaned)) {
      results.push(cleaned);
    }
  });
  return results;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wordMatchesSentence(word, sentence) {
  if (!word || !sentence) return false;
  const s = cleanText(sentence);
  if (s === word || s === word + ".") return false;
  if (s.length < word.length + 2) return false;
  if (word.length === 1) {
    const re = new RegExp(
      `(?:^|[\\s,.?!'"(])${escapeRegExp(word)}(?:[이가은는을를에도의과와로만까지요예요]\\b|[\\s,.?!'")이다에]|$)`
    );
    return re.test(s);
  }
  const re = new RegExp(`(?:^|[\\s,.?!'"(])${escapeRegExp(word)}`);
  return re.test(s);
}

function getGrammarKr(g) {
  return cleanText(g.korean || g.answer || g.statement || g.question || "");
}

function getGrammarVi(g) {
  return stripBrackets(g.promptVi || g.prompt || g.meaning || g.base || "");
}

function getGrammarNote(g) {
  const raw = cleanText(g.note || g.phonetic || "");
  if (!raw || isPurePhonetic(raw)) return "";
  return stripBrackets(raw);
}

function getGrammarGroup(g) {
  return cleanText(g.branchLabel || g.tag || g.branch || "");
}

function findExample(candidates, lessonData) {
  const grammar = Array.isArray(lessonData.grammar) ? lessonData.grammar : [];
  const listening = Array.isArray(lessonData.listening) ? lessonData.listening : [];

  // 1. Prefer grammar reflex sentences with Vietnamese translation
  for (const g of grammar) {
    const kr = getGrammarKr(g);
    if (!kr) continue;
    for (const w of candidates) {
      if (wordMatchesSentence(w, kr)) {
        const promptVi = getGrammarVi(g);
        const note = getGrammarNote(g);
        const vi = hasVietnameseHint(promptVi) ? promptVi : note;
        // Prefer promptVi when it's a real sentence translation (longer than a bare cue)
        const bestVi =
          g.prompt && hasVietnameseHint(g.prompt)
            ? stripBrackets(g.prompt).replace(/\s*\([가-힣\s/]+\)\s*$/, "").trim()
            : note && hasVietnameseHint(note) && note.length >= 6 && !note.includes("->")
            ? note
            : vi;
        return { exampleKr: kr, exampleVi: bestVi };
      }
    }
  }

  // 2. Fallback to listening transcripts that are full sentences (have space)
  for (const l of listening) {
    const kr = cleanText(l.transcript || "");
    if (!kr || !kr.includes(" ")) continue;
    for (const w of candidates) {
      if (wordMatchesSentence(w, kr)) {
        return { exampleKr: kr, exampleVi: stripBrackets(l.translation || "") };
      }
    }
  }

  return { exampleKr: "", exampleVi: "" };
}

function normalizeAudioPath(lessonNum, audioPath) {
  const p = cleanText(audioPath);
  if (!p) return "";
  if (p.startsWith("./")) return `./bai_${lessonNum}/${p.slice(2)}`;
  if (p.startsWith("bai_")) return `./${p}`;
  return `./bai_${lessonNum}/${p}`;
}

function main() {
  const lessons = [];
  const vocab = [];
  const grammar = [];
  const warnings = [];
  let vocabWithExample = 0;
  let emptyGrammarKr = 0;
  let emptyVocabKr = 0;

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

    lessons.push({
      n: i,
      b: book,
      kr: titleKr,
      vi: titleVi
    });

    const vList = Array.isArray(data.vocab) ? data.vocab : [];
    const gList = Array.isArray(data.grammar) ? data.grammar : [];

    for (const v of vList) {
      const kr = cleanText(v.korean || v.kr || "");
      const vi = stripBrackets(v.meaning || v.vi || "");
      if (!kr) emptyVocabKr++;
      if (!kr && !vi) continue;
      const group = cleanText(v.groupLabel || v.group || "");
      const color = cleanText(v.groupColor || v.color || "blue");
      const audio = normalizeAudioPath(i, v.audio);

      let exK = cleanText(v.exampleKr || "");
      let exV = stripBrackets(v.exampleVi || "");
      if (!exK) {
        const matched = findExample(extractCandidates(kr), data);
        exK = matched.exampleKr;
        exV = matched.exampleVi;
      }
      if (exK) vocabWithExample++;

      vocab.push({
        l: i,
        b: book,
        kr,
        vi,
        g: group,
        c: color,
        a: audio,
        exK,
        exV
      });
    }

    for (const g of gList) {
      const kr = getGrammarKr(g);
      const vi = getGrammarVi(g);
      const note = getGrammarNote(g);
      if (!kr) emptyGrammarKr++;
      if (!kr && !vi) continue;
      const branch = getGrammarGroup(g);
      const color = cleanText(g.branchColor || "blue");
      const audio = normalizeAudioPath(i, g.audio);

      grammar.push({
        l: i,
        b: book,
        kr,
        vi,
        nt: note === vi ? "" : note,
        g: branch,
        c: color,
        a: audio
      });
    }
  }

  const outDir = path.dirname(OUT_FILE);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const payload = {
    generatedAt: new Date().toISOString().slice(0, 10),
    lessonCount: lessons.length,
    lessons,
    vocab,
    grammar
  };

  const jsContent =
    "// Tự động sinh bởi scripts/build_tra_cuu_data.js — KHÔNG sửa tay.\n" +
    "// Chạy lại: node scripts/build_tra_cuu_data.js\n" +
    "const TRA_CUU_DATA = " +
    JSON.stringify(payload) +
    ";\n";

  fs.writeFileSync(OUT_FILE, jsContent, "utf8");

  const sizeKB = (Buffer.byteLength(jsContent, "utf8") / 1024).toFixed(1);
  console.log(`Done! Output: ${OUT_FILE} (${sizeKB} KB)`);
  console.log(`Lessons: ${lessons.length}`);
  console.log(`Vocab: ${vocab.length} (with example: ${vocabWithExample}, empty kr: ${emptyVocabKr})`);
  console.log(`Grammar: ${grammar.length} (empty kr: ${emptyGrammarKr})`);
  if (warnings.length) {
    console.log("Warnings:");
    warnings.forEach((w) => console.log("  -", w));
  }
}

main();
