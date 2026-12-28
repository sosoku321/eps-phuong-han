"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const DRY_RUN = process.argv.includes("--dry");

const SPEED_HTML =
  '      <div class="speed-controls" aria-label="Điều chỉnh tốc độ audio">\n' +
  '        <button class="btn btn-speed" data-speed="1.0" type="button" title="Tốc độ 1.0x">1.0x</button>\n' +
  '        <button class="btn btn-speed" data-speed="1.15" type="button" title="Tốc độ 1.15x">1.15x</button>\n' +
  '        <button class="btn btn-speed" data-speed="1.3" type="button" title="Tốc độ 1.3x">1.3x</button>\n' +
  "      </div>\n\n";

const SPEED_CSS = `
/* Audio Speed & Blind Listening Controls */
.speed-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  background: #f1f5f9;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  padding: 0.18rem;
}

.btn-speed {
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0.3rem 0.55rem;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: #475569;
  cursor: pointer;
}

.btn-speed:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.btn-speed.active {
  background: #1d4ed8;
  color: #ffffff;
}

.btn-blind {
  font-size: 0.86rem;
  padding: 0.38rem 0.78rem;
}

.btn-blind.active {
  background: #fff7ed;
  border-color: #ea580c;
  color: #c2410c;
}
`;

function replaceOnce(src, regex, replacer, label, notes) {
  if (!regex.test(src)) {
    notes.push("MISSING: " + label);
    return src;
  }
  return src.replace(regex, replacer);
}

function patchLesson(n) {
  const dir = path.join(ROOT, `bai_${n}`);
  const htmlPath = path.join(dir, "index.html");
  const cssPath = path.join(dir, "src", "styles.css");
  const jsPath = path.join(dir, "src", "app.js");

  const notes = [];
  let html = fs.readFileSync(htmlPath, "utf8");
  let css = fs.readFileSync(cssPath, "utf8");
  let js = fs.readFileSync(jsPath, "utf8");

  // 1. HTML speed buttons (idempotent)
  if (!html.includes('class="speed-controls"')) {
    html = replaceOnce(
      html,
      /([ \t]*<div class="font-controls")/,
      SPEED_HTML + "$1",
      "html.font-controls",
      notes
    );
  }

  // 2. CSS (idempotent)
  if (!css.includes(".speed-controls")) {
    css = css.trimEnd() + "\n" + SPEED_CSS;
  }

  // 3. JS (idempotent)
  if (!js.includes("audioSpeed")) {
    const key = `bai${n}_audio_speed`;

    // 3a. playAudio playbackRate
    js = replaceOnce(
      js,
      /(function playAudio\(src\)\s*\{[\s\S]*?globalAudio\.src = src;)/,
      `function getSavedSpeed() {\n    const raw = Number(localStorage.getItem("${key}"));\n    return [1.0, 1.15, 1.3].includes(raw) ? raw : 1.15;\n  }\n\n  $1\n    globalAudio.playbackRate = state.audioSpeed || 1.15;`,
      "js.playAudio",
      notes
    );

    // 3b. state.audioSpeed
    js = replaceOnce(
      js,
      /(fontSize:\s*Number\(localStorage\.getItem\([^)]+\)\)\s*\|\|\s*\d+,)/,
      `$1\n    audioSpeed: getSavedSpeed(),`,
      "js.state.fontSize",
      notes
    );

    // 3c. state.listening.blindMode (if lesson has listening tab)
    if (/listening:\s*\{[^}]*\}/.test(js) && !/listening:\s*\{[^}]*blindMode/.test(js)) {
      js = js.replace(
        /(listening:\s*\{[^}]*finished:\s*false)(\s*\})/,
        `$1, blindMode: false$2`
      );
    }

    // 3d. state.grammar.blindMode
    if (/grammar:\s*\{[^}]*\}/.test(js) && !/grammar:\s*\{[^}]*blindMode/.test(js)) {
      js = js.replace(
        /(grammar:\s*\{[^}]*flipped:\s*false)(\s*\})/,
        `$1, blindMode: false$2`
      );
    }

    // 3e. Tab 1 listening blind toggle (only if listening branch exists)
    if (/if \(tabKey === "listening"\)/.test(js)) {
      const listeningBlockRe =
        /(if \(tabKey === "listening"\)\s*\{\s*const numLabels = \["①", "②", "③", "④"\];\s*const optsHtml = item\.options\.map\(\(opt, idx\) => \{[\s\S]*?)(return `<button class="\$\{cls\}" type="button" \$\{onSelectAttr\}="\$\{idx\}" \$\{disabledAttr\}>[\s\S]*?<span>)(\$\{numLabels\[idx\]\} \$\{opt\})(<\/span>[\s\S]*?<\/button>`;\s*\}\)\.join\(""\);[\s\S]*?return `\s*)<div style="margin-bottom:0\.75rem"><span class="level-badge">\$\{item\.level\}<\/span><\/div>/;
      if (listeningBlockRe.test(js)) {
        js = js.replace(
          listeningBlockRe,
          (m, p1, p2, p3, p4, p5) => {
            const p1WithBlind = p1.replace(
              'const numLabels = ["①", "②", "③", "④"];',
              'const numLabels = ["①", "②", "③", "④"];\n      const blind = Boolean(state.listening && state.listening.blindMode && !showAnswer);'
            );
            const toggleHeader =
              `<div style="margin-bottom:0.75rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">` +
              `<span class="level-badge">\${item.level}</span>` +
              `<button class="btn btn-outline btn-blind \${state.listening && state.listening.blindMode ? "active" : ""}" type="button" data-action="toggle-listening-blind">` +
              `\${state.listening && state.listening.blindMode ? "👁 Hiện chữ Hàn" : "🙈 Ẩn mặt chữ, chỉ nghe"}` +
              `</button></div>`;
            return p1WithBlind + p2 + `\${blind ? numLabels[idx] + " •••" : numLabels[idx] + " " + opt}` + p4 + p5 + toggleHeader;
          }
        );
      } else {
        notes.push("CUSTOM_LISTENING_UI");
      }
    }

    // 3f. Tab 3 grammar blind toggle (handles dynamic branch class and promptVi/prompt/meaning)
    const grCardRe =
      /(<div class="progress-bar-wrap">\s*<span class="progress-pill">Thẻ \$\{st\.idx \+ 1\} \/ \$\{filtered\.length\}<\/span>\s*<\/div>\s*<div class="flashcard [\s\S]*?data-action="gr-flip">[\s\S]*?)(:\s*`<div class="fc-word-main(?:\s+kr)?">\$\{item\.[a-zA-Z0-9_]+\}<\/div>)/;
    if (grCardRe.test(js)) {
      js = js.replace(grCardRe, (m, p1, p2) => {
        const p1New = p1.replace(
          '<div class="progress-bar-wrap">',
          '<div class="progress-bar-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">'
        ).replace(
          '<span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>',
          '<span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>\n            <button class="btn btn-outline btn-blind ${st.blindMode ? "active" : ""}" type="button" data-action="toggle-grammar-blind">${st.blindMode ? "👁 Hiện chữ gợi ý" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button>'
        );
        return (
          p1New +
          ': st.blindMode ? `<div class="fc-word-main">🎧 Chỉ nghe audio</div><div class="fc-tap-hint">👆 Nghe rồi nói lại câu hoàn chỉnh, chạm thẻ (hoặc Space) để xem đáp án</div>` ' +
          p2
        );
      });
    } else if (/function renderGrammarTab\(\)/.test(js)) {
      notes.push("CUSTOM_GRAMMAR_UI");
    }

    // 3g. Action handlers for grammar & listening blind toggles
    if (/if \(action === "gr-filter"\)/.test(js)) {
      js = js.replace(
        /(if \(action === "gr-filter"\) \{[^}]*\})/,
        `$1\n      else if (action === "toggle-grammar-blind") { st.blindMode = !st.blindMode; }`
      );
    }
    if (/if \(action === "toggle-reading-helper"\)/.test(js)) {
      js = js.replace(
        /(if \(action === "toggle-reading-helper"\) \{[^}]*\})/,
        `$1\n    else if (action === "toggle-listening-blind" && state.listening) { state.listening.blindMode = !state.listening.blindMode; }`
      );
    } else if (/if \(action === "tv-prev"\)/.test(js)) {
      js = js.replace(
        /(if \(action === "tv-prev"\))/,
        `if (action === "toggle-listening-blind" && state.listening) { state.listening.blindMode = !state.listening.blindMode; }\n    else $1`
      );
    }

    // 3h. Wire speed buttons before init
    js = replaceOnce(
      js,
      /(applyFontSize\(\);\s*applyMode\(\);)/,
      `const speedBtns = document.querySelectorAll(".btn-speed");\n` +
        `  function syncSpeedButtons() {\n` +
        `    speedBtns.forEach(btn => btn.classList.toggle("active", Number(btn.dataset.speed) === state.audioSpeed));\n` +
        `  }\n` +
        `  speedBtns.forEach(btn => {\n` +
        `    btn.addEventListener("click", () => {\n` +
        `      state.audioSpeed = Number(btn.dataset.speed) || 1.15;\n` +
        `      localStorage.setItem("${key}", String(state.audioSpeed));\n` +
        `      if (!globalAudio.paused) globalAudio.playbackRate = state.audioSpeed;\n` +
        `      syncSpeedButtons();\n` +
        `      render();\n` +
        `    });\n` +
        `  });\n` +
        `  syncSpeedButtons();\n  $1`,
      "js.init",
      notes
    );
  }

  if (!DRY_RUN) {
    fs.writeFileSync(htmlPath, html, "utf8");
    fs.writeFileSync(cssPath, css, "utf8");
    fs.writeFileSync(jsPath, js, "utf8");
  }

  return notes;
}

function main() {
  const report = {};
  let cleanCount = 0;
  for (let i = 1; i <= 60; i++) {
    if (i === 2) continue;
    const notes = patchLesson(i);
    if (notes.length) report[`bai_${i}`] = notes;
    else cleanCount++;
  }

  console.log(`${DRY_RUN ? "[DRY RUN] " : ""}Cleanly patched: ${cleanCount}/59 lessons`);
  const customKeys = Object.keys(report);
  console.log(`Lessons with notes (${customKeys.length}):`);
  customKeys.forEach((k) => console.log(" ", k, "=>", report[k].join(", ")));

  if (!DRY_RUN) {
    let syntaxErrors = 0;
    for (let i = 1; i <= 60; i++) {
      const jsPath = path.join(ROOT, `bai_${i}`, "src", "app.js");
      try {
        execFileSync(process.execPath, ["--check", jsPath], { stdio: "pipe" });
      } catch (err) {
        syntaxErrors++;
        console.error(`SYNTAX ERROR in bai_${i}/src/app.js:`, err.stderr.toString());
      }
    }
    console.log(`node --check on ALL 60 lessons: ${60 - syntaxErrors}/60 OK (${syntaxErrors} errors)`);
    if (syntaxErrors > 0) process.exit(1);
  }
}

main();
