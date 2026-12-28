"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

const OLD_WRAPPED =
  '<div class="progress-bar-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">';
const CLEAN_WRAP = '<div class="progress-bar-wrap">';
const BTN_INLINE_RE =
  /\r?\n[ \t]*<button class="btn btn-outline btn-blind \$\{st\.blindMode \? "active" : ""\}" type="button" data-action="toggle-grammar-blind">[\s\S]*?<\/button>/;

function main() {
  let fixed = 0;
  const errors = [];

  for (let i = 1; i <= 60; i++) {
    if (i === 2) continue; // bai_2 was edited manually and already verified

    const jsPath = path.join(ROOT, `bai_${i}`, "src", "app.js");
    let js = fs.readFileSync(jsPath, "utf8");

    const grIdx = js.indexOf("function renderGrammarTab");
    if (grIdx === -1) {
      errors.push(`bai_${i}: no renderGrammarTab`);
      continue;
    }

    // 1. Split cleanly at renderGrammarTab
    let beforeGr = js.slice(0, grIdx);
    let insideGr = js.slice(grIdx);

    // 2. Remove misplaced button & flex inline style from renderVocabTab (beforeGr)
    if (beforeGr.includes('data-action="toggle-grammar-blind"')) {
      beforeGr = beforeGr.replace(OLD_WRAPPED, CLEAN_WRAP);
      beforeGr = beforeGr.replace(BTN_INLINE_RE, "");
    }

    // 3. Inject button cleanly into renderGrammarTab's progress-bar-wrap (if not already present)
    if (!insideGr.includes('data-action="toggle-grammar-blind"')) {
      const targetWrap =
        /(<div class="progress-bar-wrap">\s*<span class="progress-pill">Thẻ \$\{st\.idx \+ 1\} \/ \$\{filtered\.length\}<\/span>)/;
      if (!targetWrap.test(insideGr)) {
        errors.push(`bai_${i}: could not find progress-bar-wrap inside renderGrammarTab`);
        continue;
      }
      insideGr = insideGr.replace(
        targetWrap,
        `<div class="progress-bar-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">\n            <span class="progress-pill">Thẻ \${st.idx + 1} / \${filtered.length}</span>\n            <button class="btn btn-outline btn-blind \${st.blindMode ? "active" : ""}" type="button" data-action="toggle-grammar-blind">\${st.blindMode ? "👁 Hiện chữ gợi ý" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button>`
      );
    }

    js = beforeGr + insideGr;
    fs.writeFileSync(jsPath, js, "utf8");
    fixed++;
  }

  console.log(`Fixed: ${fixed}/59 lessons`);
  if (errors.length) {
    console.error("Errors:", errors);
    process.exit(1);
  }

  // Strict verification across ALL 60 lessons!
  let badCheck = 0;
  for (let i = 1; i <= 60; i++) {
    const jsPath = path.join(ROOT, `bai_${i}`, "src", "app.js");
    const htmlPath = path.join(ROOT, `bai_${i}`, "index.html");
    const js = fs.readFileSync(jsPath, "utf8");
    const html = fs.readFileSync(htmlPath, "utf8");

    const vcIdx = js.indexOf("function renderVocabTab");
    const grIdx = js.indexOf("function renderGrammarTab");
    const grBtnIdx = js.indexOf('data-action="toggle-grammar-blind"');
    const grBlindCondIdx = js.indexOf("st.blindMode ?");
    const listBtnIdx = js.indexOf('data-action="toggle-listening-blind"');

    const okSpeed = html.includes('class="speed-controls"');
    const okList = listBtnIdx !== -1;
    const okGrBtn = grBtnIdx > grIdx;
    const okGrCond = grBlindCondIdx > grIdx;
    const okNoLeakVocab =
      vcIdx === -1 || !js.slice(vcIdx, grIdx).includes("toggle-grammar-blind");

    if (!okSpeed || !okList || !okGrBtn || !okGrCond || !okNoLeakVocab) {
      badCheck++;
      console.error(`FAIL bai_${i}:`, { okSpeed, okList, okGrBtn, okGrCond, okNoLeakVocab });
    }

    try {
      execFileSync(process.execPath, ["--check", jsPath], { stdio: "pipe" });
    } catch (err) {
      badCheck++;
      console.error(`SYNTAX ERROR bai_${i}:`, err.stderr.toString());
    }
  }

  console.log(`Strict verification ALL 60 lessons: ${60 - badCheck}/60 PASS (${badCheck} failed)`);
  if (badCheck > 0) process.exit(1);
}

main();
