(function () {
  "use strict";

  // =========================================================
  // 1. BỘ SINH MÃ QR THUẦN JAVASCRIPT (KHÔNG CẦN CDN)
  // =========================================================
  const QRGen = (function () {
    const EXP = new Array(512);
    const LOG = new Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return EXP[LOG[a] + LOG[b]];
    }

    function rsGenPoly(ecLen) {
      let poly = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      return poly;
    }

    function rsEncode(data, ecLen) {
      const gen = rsGenPoly(ecLen);
      const res = new Array(ecLen).fill(0);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ res[0];
        res.shift();
        res.push(0);
        if (factor !== 0) {
          for (let j = 0; j < ecLen; j++) {
            res[j] ^= gfMul(gen[j + 1], factor);
          }
        }
      }
      return res;
    }

    const VER_INFO = [
      null,
      { cap: 17, total: 19, ec: 7, blocks: [19], align: [] },
      { cap: 32, total: 34, ec: 10, blocks: [34], align: [6, 18] },
      { cap: 53, total: 55, ec: 15, blocks: [55], align: [6, 22] },
      { cap: 78, total: 80, ec: 20, blocks: [80], align: [6, 26] },
      { cap: 106, total: 108, ec: 26, blocks: [108], align: [6, 30] },
      { cap: 134, total: 136, ec: 18, blocks: [68, 68], align: [6, 34] },
      { cap: 154, total: 156, ec: 20, blocks: [78, 78], align: [6, 22, 38] },
      { cap: 192, total: 194, ec: 24, blocks: [97, 97], align: [6, 24, 42] },
      { cap: 230, total: 232, ec: 30, blocks: [116, 116], align: [6, 26, 46] },
      { cap: 271, total: 274, ec: 18, blocks: [68, 68, 69, 69], align: [6, 28, 50] }
    ];

    function buildMatrix(text) {
      const bytes = Array.from(new TextEncoder().encode(text));
      let ver = 1;
      while (ver < VER_INFO.length && bytes.length > VER_INFO[ver].cap) ver++;
      if (ver >= VER_INFO.length) ver = VER_INFO.length - 1;

      const info = VER_INFO[ver];
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };

      pushBits(0b0100, 4);
      pushBits(bytes.length, ver >= 10 ? 16 : 8);
      for (const b of bytes.slice(0, info.cap)) pushBits(b, 8);
      pushBits(0, Math.min(4, info.total * 8 - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);

      const data = [];
      for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
        data.push(byte);
      }
      const padBytes = [0xec, 0x11];
      let pIdx = 0;
      while (data.length < info.total) {
        data.push(padBytes[pIdx % 2]);
        pIdx++;
      }

      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (const bLen of info.blocks) {
        const chunk = data.slice(offset, offset + bLen);
        offset += bLen;
        dataBlocks.push(chunk);
        ecBlocks.push(rsEncode(chunk, info.ec));
      }

      const codewords = [];
      const maxDataLen = Math.max(...info.blocks);
      for (let i = 0; i < maxDataLen; i++) {
        for (const blk of dataBlocks) if (i < blk.length) codewords.push(blk[i]);
      }
      for (let i = 0; i < info.ec; i++) {
        for (const blk of ecBlocks) codewords.push(blk[i]);
      }

      const size = ver * 4 + 17;
      const mat = Array.from({ length: size }, () => new Array(size).fill(null));
      const reserved = Array.from({ length: size }, () => new Array(size).fill(false));

      const setMod = (r, c, val, isRes = true) => {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          mat[r][c] = val;
          if (isRes) reserved[r][c] = true;
        }
      };

      const drawFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
            const inCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            setMod(r0 + r, c0 + c, inBox && (onBorder || inCenter) ? 1 : 0);
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      for (let i = 8; i < size - 8; i++) {
        setMod(6, i, i % 2 === 0 ? 1 : 0);
        setMod(i, 6, i % 2 === 0 ? 1 : 0);
      }
      setMod(size - 8, 8, 1);

      if (info.align.length > 0) {
        for (const r of info.align) {
          for (const c of info.align) {
            if (reserved[r][c]) continue;
            for (let dr = -2; dr <= 2; dr++) {
              for (let dc = -2; dc <= 2; dc++) {
                const edge = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
                setMod(r + dr, c + dc, edge ? 1 : 0);
              }
            }
          }
        }
      }

      for (let i = 0; i < 15; i++) {
        if (i < 6) {
          reserved[8][i] = true;
          reserved[i][8] = true;
        } else if (i === 6) {
          reserved[8][7] = true;
          reserved[7][8] = true;
        } else if (i === 7) {
          reserved[8][8] = true;
        }
        if (i < 8) {
          reserved[8][size - 1 - i] = true;
          if (i < 7) reserved[size - 1 - i][8] = true;
        }
      }

      const dataBits = [];
      for (const cw of codewords) {
        for (let b = 7; b >= 0; b--) dataBits.push((cw >> b) & 1);
      }
      let bitIdx = 0;
      let dir = -1;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let i = 0; i < size; i++) {
          const r = dir === -1 ? size - 1 - i : i;
          for (let cOffset = 0; cOffset < 2; cOffset++) {
            const c = col - cOffset;
            if (!reserved[r][c]) {
              const bit = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
              const masked = (r + c) % 2 === 0 ? bit ^ 1 : bit;
              mat[r][c] = masked;
            }
          }
        }
        dir *= -1;
      }

      const fmtBits = 0b111011111000100;
      const getFmt = (i) => (fmtBits >> (14 - i)) & 1;
      for (let i = 0; i < 6; i++) {
        mat[8][i] = getFmt(i);
        mat[size - 1 - i][8] = getFmt(i);
      }
      mat[8][7] = getFmt(6);
      mat[size - 7][8] = getFmt(6);
      mat[8][8] = getFmt(7);
      mat[8][size - 8] = getFmt(7);
      mat[7][8] = getFmt(8);
      mat[8][size - 7] = getFmt(8);
      for (let i = 9; i < 15; i++) {
        mat[14 - i][8] = getFmt(i);
        mat[8][size - 15 + i] = getFmt(i);
      }

      return mat;
    }

    function drawToCanvas(canvas, text) {
      const mat = buildMatrix(text);
      const n = mat.length;
      const quiet = 2;
      const scale = Math.floor(canvas.width / (n + quiet * 2));
      const size = (n + quiet * 2) * scale;
      const offset = Math.floor((canvas.width - size) / 2);

      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0f172a";
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (mat[r][c]) {
            ctx.fillRect(offset + (c + quiet) * scale, offset + (r + quiet) * scale, scale, scale);
          }
        }
      }
    }

    return { drawToCanvas };
  })();

  // =========================================================
  // 2. MINI MQTT 3.1.1 CLIENT QUA WEBSOCKET (KHÔNG CẦN CDN)
  // =========================================================
  class MiniMqttClient {
    constructor(url, clientId) {
      this.url = url;
      this.clientId = clientId;
      this.ws = null;
      this.connected = false;
      this.packetId = 1;
      this.pingTimer = null;
      this.onConnect = null;
      this.onMessage = null;
      this.onClose = null;
    }

    encodeStr(str) {
      const bytes = new TextEncoder().encode(str);
      return [bytes.length >> 8, bytes.length & 0xff, ...bytes];
    }

    encodeRemLen(len) {
      const out = [];
      do {
        let b = len % 128;
        len = Math.floor(len / 128);
        if (len > 0) b |= 128;
        out.push(b);
      } while (len > 0);
      return out;
    }

    connect() {
      try {
        this.ws = new WebSocket(this.url, "mqtt");
        this.ws.binaryType = "arraybuffer";
      } catch (_err) {
        if (this.onClose) this.onClose();
        return;
      }

      this.ws.onopen = () => {
        const vh = [0, 4, 77, 81, 84, 84, 4, 2, 0, 60];
        const payload = this.encodeStr(this.clientId);
        const rem = this.encodeRemLen(vh.length + payload.length);
        this.ws.send(new Uint8Array([0x10, ...rem, ...vh, ...payload]));
      };

      this.ws.onmessage = (evt) => {
        const buf = new Uint8Array(evt.data);
        let idx = 0;
        while (idx < buf.length) {
          const type = buf[idx] >> 4;
          let mult = 1;
          let remLen = 0;
          let p = idx + 1;
          let b = 0;
          do {
            b = buf[p++];
            remLen += (b & 127) * mult;
            mult *= 128;
          } while ((b & 128) !== 0 && p < buf.length);

          const bodyStart = p;
          const bodyEnd = bodyStart + remLen;

          if (type === 2) {
            this.connected = true;
            this.pingTimer = setInterval(() => {
              if (this.ws && this.ws.readyState === 1) {
                this.ws.send(new Uint8Array([0xc0, 0x00]));
              }
            }, 25000);
            if (this.onConnect) this.onConnect();
          } else if (type === 3) {
            const qos = (buf[idx] >> 1) & 0x03;
            const topicLen = (buf[bodyStart] << 8) | buf[bodyStart + 1];
            const topicBytes = buf.slice(bodyStart + 2, bodyStart + 2 + topicLen);
            const topic = new TextDecoder().decode(topicBytes);
            let msgStart = bodyStart + 2 + topicLen;
            if (qos > 0) msgStart += 2;
            const msg = new TextDecoder().decode(buf.slice(msgStart, bodyEnd));
            if (this.onMessage) this.onMessage(topic, msg);
          }
          idx = bodyEnd;
        }
      };

      this.ws.onerror = () => this.cleanup();
      this.ws.onclose = () => this.cleanup();
    }

    cleanup() {
      this.connected = false;
      if (this.pingTimer) {
        clearInterval(this.pingTimer);
        this.pingTimer = null;
      }
      if (this.onClose) this.onClose();
    }

    subscribe(topic) {
      if (!this.connected || !this.ws || this.ws.readyState !== 1) return;
      const pid = this.packetId++;
      const tBytes = this.encodeStr(topic);
      const payload = [pid >> 8, pid & 0xff, ...tBytes, 0];
      const rem = this.encodeRemLen(payload.length);
      this.ws.send(new Uint8Array([0x82, ...rem, ...payload]));
    }

    publish(topic, msg) {
      if (!this.connected || !this.ws || this.ws.readyState !== 1) return;
      const tBytes = this.encodeStr(topic);
      const mBytes = new TextEncoder().encode(msg);
      const rem = this.encodeRemLen(tBytes.length + mBytes.length);
      this.ws.send(new Uint8Array([0x30, ...rem, ...tBytes, ...mBytes]));
    }
  }

  // =========================================================
  // 3. HANGEUL UNICODE COMBINER & AUDIO TOÀN CỤC
  // =========================================================
  const CONSONANT_CODE = {
    "ㄱ": 0, "ㄲ": 1, "ㄴ": 2, "ㄷ": 3, "ㄸ": 4, "ㄹ": 5, "ㅁ": 6, "ㅂ": 7, "ㅃ": 8,
    "ㅅ": 9, "ㅆ": 10, "ㅇ": 11, "ㅈ": 12, "ㅉ": 13, "ㅊ": 14, "ㅋ": 15, "ㅌ": 16, "ㅍ": 17, "ㅎ": 18
  };

  const VOWEL_CODE = {
    "ㅏ": 0, "ㅐ": 1, "ㅑ": 2, "ㅒ": 3, "ㅓ": 4, "ㅔ": 5, "ㅕ": 6, "ㅖ": 7, "ㅗ": 8, "ㅘ": 9,
    "ㅙ": 10, "ㅚ": 11, "ㅛ": 12, "ㅜ": 13, "ㅝ": 14, "ㅞ": 15, "ㅟ": 16, "ㅠ": 17, "ㅡ": 18, "ㅢ": 19, "ㅣ": 20
  };

  const BASIC_VOWEL_CHARS = new Set(LESSON_DATA.alphabet.basic_vowels.map(v => v.char));

  function combineHangul(c, v) {
    const ci = CONSONANT_CODE[c];
    const vi = VOWEL_CODE[v];
    if (ci === undefined || vi === undefined) return "";
    return String.fromCharCode(0xac00 + ci * 21 * 28 + vi * 28);
  }

  function hexCode(ch) {
    return ch.codePointAt(0).toString(16).toUpperCase();
  }

  // Danh sách 29 ký tự tập viết (10 nguyên âm cơ bản + 12 phụ âm bộ ba + 7 phụ âm khác)
  const TRACE_CHARS = [];
  LESSON_DATA.alphabet.basic_vowels.forEach(v => {
    TRACE_CHARS.push({ char: v.char, label: v.roman, audioText: v.syllable || v.char, isVowel: true });
  });
  LESSON_DATA.alphabet.consonant_triplets.forEach(t => {
    const parts = t.sound.split("–").map(s => s.trim());
    TRACE_CHARS.push({ char: t.plain, label: parts[0] || t.sound, audioText: t.plain, isVowel: false });
    TRACE_CHARS.push({ char: t.aspirated, label: parts[1] || t.sound, audioText: t.aspirated, isVowel: false });
    TRACE_CHARS.push({ char: t.tense, label: parts[2] || t.sound, audioText: t.tense, isVowel: false });
  });
  LESSON_DATA.alphabet.other_consonants.forEach(c => {
    TRACE_CHARS.push({ char: c.char, label: c.sound, audioText: c.char, isVowel: false });
  });

  const GROUP_LABELS = {};
  LESSON_DATA.vocab_groups.forEach(g => {
    GROUP_LABELS[g.key] = g.label;
  });

  // 1 đối tượng Audio toàn cục duy nhất
  const globalAudio = new Audio();

  function stopAudio() {
    globalAudio.pause();
    globalAudio.currentTime = 0;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function speakFallback(text, rate) {
    if (!window.speechSynthesis || !text) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ko-KR";
    utter.rate = rate || 1.0;
    window.speechSynthesis.speak(utter);
  }

  function playAudio(src, rate = 1.0, fallbackText = "") {
    stopAudio();
    if (!src) {
      if (fallbackText) speakFallback(fallbackText, rate);
      return;
    }
    globalAudio.src = src;
    globalAudio.playbackRate = rate;
    const p = globalAudio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (fallbackText) speakFallback(fallbackText, rate);
      });
    }
  }

  function playSyllable(syl, rate = 1.0, preferMp3 = true) {
    if (!syl) return;
    if (preferMp3) {
      playAudio(`./assets/audio/syl_${hexCode(syl)}.mp3`, rate, syl);
    } else {
      stopAudio();
      speakFallback(syl, rate);
    }
  }

  function playConsonant(ch) {
    const file = LESSON_DATA.consonant_audio[ch];
    if (file) {
      playAudio(`./assets/audio/${file}`, 1.0, ch);
    } else {
      stopAudio();
      speakFallback(ch, 1.0);
    }
  }

  function playLetter(ch, isVowel) {
    if (isVowel) {
      playSyllable(ch, 1.0, true);
    } else {
      playConsonant(ch);
    }
  }

  // =========================================================
  // 4. TRẠNG THÁI ỨNG DỤNG, HASH TAB & STORAGE PREFIX bai0_
  // =========================================================
  const VALID_TABS = ["alphabet", "combiner", "write", "batchim", "vocab", "summary"];
  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get("mode") === "student" ? "student" : "teacher";

  function readInitialTab() {
    const hash = window.location.hash.replace(/^#/, "");
    return VALID_TABS.includes(hash) ? hash : "alphabet";
  }

  function getRoomId() {
    const urlRoom = params.get("room");
    if (urlRoom) return urlRoom;
    let saved = localStorage.getItem("bai0_room_id");
    if (!saved) {
      saved = "lop-" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("bai0_room_id", saved);
    }
    return saved;
  }

  function getStudentDevice() {
    let saved = sessionStorage.getItem("bai0_student_device");
    if (saved) return JSON.parse(saved);
    const num = Math.floor(Math.random() * 50) + 1;
    const label = "Máy #" + String(num).padStart(2, "0");
    const dev = {
      id: "dev-" + Math.random().toString(36).slice(2, 9),
      label
    };
    sessionStorage.setItem("bai0_student_device", JSON.stringify(dev));
    return dev;
  }

  const state = {
    mode: initialMode,
    activeTab: readInitialTab(),
    fontSize: Number(localStorage.getItem("bai0_font_size")) || 18,
    roomId: getRoomId(),
    studentDevice: getStudentDevice(),
    mqttClient: null,
    mqttConnected: false,
    offlineFallback: false,
    onlineDevices: new Map(),
    isSpinning: false,

    combiner: {
      c: "ㄱ",
      v: "ㅏ",
      showCompound: false
    },
    write: {
      idx: 0,
      showGuide: true
    },
    vocab: {
      group: "all"
    },
    quiz: {
      tvIdx: 0,
      tvRevealed: false,
      queue: LESSON_DATA.quizzes.map((_, i) => i),
      pos: 0,
      answers: {},
      finished: false
    }
  };

  // =========================================================
  // 5. DOM ELEMENTS, FONT, MODE, QR
  // =========================================================
  const els = {
    main: document.getElementById("app-main"),
    tabBtns: document.querySelectorAll(".tab-btn"),
    btnToggleMode: document.getElementById("btn-toggle-mode"),
    btnFontDec: document.getElementById("btn-font-dec"),
    btnFontInc: document.getElementById("btn-font-inc"),
    studentBadge: document.getElementById("student-device-badge"),
    mqttBadge: document.getElementById("mqtt-status-badge"),
    btnOpenQr: document.getElementById("btn-open-qr"),
    qrModal: document.getElementById("qr-modal"),
    qrBackdrop: document.getElementById("qr-modal-backdrop"),
    btnCloseQr: document.getElementById("btn-close-qr"),
    qrCanvas: document.getElementById("qr-canvas"),
    qrUrlPreview: document.getElementById("qr-url-preview"),
    fileUrlConfig: document.getElementById("file-url-config"),
    inputOnlineUrl: document.getElementById("input-online-url"),
    btnSaveUrl: document.getElementById("btn-save-url"),
    onlineCountLabel: document.getElementById("online-count-label"),
    onlineDevicesList: document.getElementById("online-devices-list"),
    rouletteResult: document.getElementById("roulette-result"),
    btnSpinRoulette: document.getElementById("btn-spin-roulette"),
    callOverlay: document.getElementById("student-call-overlay"),
    callOverlayDevice: document.getElementById("call-overlay-device"),
    btnDismissCall: document.getElementById("btn-dismiss-call")
  };

  function applyFontSize() {
    state.fontSize = Math.max(16, Math.min(22, state.fontSize));
    document.documentElement.style.fontSize = state.fontSize + "px";
    localStorage.setItem("bai0_font_size", String(state.fontSize));
  }

  function applyMode() {
    if (state.mode === "student") {
      document.body.classList.add("mode-student");
      els.btnToggleMode.textContent = "📺 Chế độ TV";
      els.studentBadge.classList.remove("hidden");
      els.studentBadge.textContent = state.studentDevice.label;
    } else {
      document.body.classList.remove("mode-student");
      els.btnToggleMode.textContent = "📱 Chế độ Học viên";
      els.studentBadge.classList.add("hidden");
    }
    render();
  }

  function getStudentShareUrl() {
    let baseUrl = "";
    if (window.location.protocol === "file:") {
      baseUrl = localStorage.getItem("bai0_online_url") || "https://sosoku321.github.io/eps-phuong-han/bai_0/";
    } else {
      baseUrl = window.location.origin + window.location.pathname;
    }
    const sep = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${sep}mode=student&room=${encodeURIComponent(state.roomId)}`;
  }

  function openQrModal() {
    const isFile = window.location.protocol === "file:";
    if (isFile) {
      els.fileUrlConfig.classList.remove("hidden");
      els.inputOnlineUrl.value = localStorage.getItem("bai0_online_url") || "";
    } else {
      els.fileUrlConfig.classList.add("hidden");
    }
    const url = getStudentShareUrl();
    els.qrUrlPreview.textContent = url;
    QRGen.drawToCanvas(els.qrCanvas, url);
    els.qrModal.classList.remove("hidden");
  }

  // =========================================================
  // 6. MQTT PRESENCE & QUAY SỐ GỌI TRẢ LỜI
  // =========================================================
  function initMqtt() {
    const topicPresence = `${LESSON_DATA.meta.mqttTopicBase}/${state.roomId}/presence`;
    const topicCall = `${LESSON_DATA.meta.mqttTopicBase}/${state.roomId}/call`;
    const clientId = "agy0_" + Math.random().toString(36).slice(2, 10);

    const client = new MiniMqttClient(LESSON_DATA.meta.mqttBroker, clientId);
    state.mqttClient = client;

    const offlineTimer = setTimeout(() => {
      if (!state.mqttConnected) {
        state.offlineFallback = true;
        updateMqttBadge();
        renderOnlineDevices();
      }
    }, 3000);

    client.onConnect = () => {
      clearTimeout(offlineTimer);
      state.mqttConnected = true;
      state.offlineFallback = false;
      updateMqttBadge();
      client.subscribe(topicPresence);
      client.subscribe(topicCall);

      if (state.mode === "student") {
        sendHeartbeat();
      }
      setInterval(() => {
        if (state.mode === "student" && state.mqttConnected) {
          sendHeartbeat();
        }
        pruneOfflineDevices();
      }, 10000);
    };

    client.onMessage = (topic, msg) => {
      try {
        const data = JSON.parse(msg);
        if (topic === topicPresence && data.id && data.label) {
          state.onlineDevices.set(data.id, {
            id: data.id,
            label: data.label,
            lastSeen: Date.now()
          });
          renderOnlineDevices();
        } else if (topic === topicCall && data.targetId === state.studentDevice.id) {
          triggerStudentCalled();
        }
      } catch (_e) {
        // Bỏ qua bản tin không hợp lệ
      }
    };

    client.onClose = () => {
      state.mqttConnected = false;
      state.offlineFallback = true;
      updateMqttBadge();
      renderOnlineDevices();
    };

    client.connect();
  }

  function sendHeartbeat() {
    if (!state.mqttClient || !state.mqttConnected) return;
    const topicPresence = `${LESSON_DATA.meta.mqttTopicBase}/${state.roomId}/presence`;
    state.mqttClient.publish(topicPresence, JSON.stringify({
      id: state.studentDevice.id,
      label: state.studentDevice.label
    }));
  }

  function pruneOfflineDevices() {
    const now = Date.now();
    let changed = false;
    for (const [id, dev] of state.onlineDevices.entries()) {
      if (now - dev.lastSeen > 35000) {
        state.onlineDevices.delete(id);
        changed = true;
      }
    }
    if (changed) renderOnlineDevices();
  }

  function updateMqttBadge() {
    if (state.mqttConnected) {
      els.mqttBadge.className = "status-badge status-online";
      els.mqttBadge.textContent = "🟢 Trực tuyến";
    } else if (state.offlineFallback) {
      els.mqttBadge.className = "status-badge status-offline";
      els.mqttBadge.textContent = "⚪ Offline (Dãy/Bàn)";
    } else {
      els.mqttBadge.className = "status-badge status-connecting";
      els.mqttBadge.textContent = "🟡 Đang kết nối...";
    }
  }

  function renderOnlineDevices(pickedId = null) {
    const devices = Array.from(state.onlineDevices.values());
    if (state.offlineFallback && devices.length === 0) {
      els.onlineCountLabel.textContent = "Chế độ Offline";
      els.onlineDevicesList.innerHTML = `<span class="muted-text">Tự động quay theo Vị trí ngồi (Dãy 1–4 / Bàn 1–6)</span>`;
      return;
    }
    els.onlineCountLabel.textContent = `${devices.length} máy đang online`;
    if (devices.length === 0) {
      els.onlineDevicesList.innerHTML = `<span class="muted-text">Chờ học viên quét mã QR vào lớp...</span>`;
      return;
    }
    els.onlineDevicesList.innerHTML = devices
      .map(d => `<span class="device-pill ${d.id === pickedId ? "picked" : ""}">${d.label}</span>`)
      .join("");
  }

  function spinRoulette() {
    if (state.isSpinning) return;
    state.isSpinning = true;
    els.btnSpinRoulette.disabled = true;

    const devices = Array.from(state.onlineDevices.values());
    const useOnline = state.mqttConnected && devices.length > 0;

    const pickRandomSeat = () => {
      const day = Math.floor(Math.random() * 4) + 1;
      const ban = Math.floor(Math.random() * 6) + 1;
      return `Dãy ${day} - Bàn ${ban}`;
    };

    const startTime = Date.now();
    const timer = setInterval(() => {
      if (useOnline) {
        const tmp = devices[Math.floor(Math.random() * devices.length)];
        els.rouletteResult.textContent = tmp.label;
      } else {
        els.rouletteResult.textContent = pickRandomSeat();
      }

      if (Date.now() - startTime >= 2000) {
        clearInterval(timer);
        state.isSpinning = false;
        els.btnSpinRoulette.disabled = false;

        if (useOnline) {
          const winner = devices[Math.floor(Math.random() * devices.length)];
          els.rouletteResult.textContent = "🎯 " + winner.label;
          renderOnlineDevices(winner.id);
          const topicCall = `${LESSON_DATA.meta.mqttTopicBase}/${state.roomId}/call`;
          state.mqttClient.publish(topicCall, JSON.stringify({ targetId: winner.id }));
        } else {
          els.rouletteResult.textContent = "🎯 " + pickRandomSeat();
        }
      }
    }, 90);
  }

  function triggerStudentCalled() {
    if (state.mode !== "student") return;
    els.callOverlayDevice.textContent = state.studentDevice.label;
    els.callOverlay.classList.remove("hidden");
    if (navigator.vibrate) {
      navigator.vibrate([250, 120, 250, 120, 300]);
    }
  }

  // =========================================================
  // 7. RENDER 6 TAB CHỨC NĂNG
  // =========================================================
  function switchTab(tab) {
    if (!VALID_TABS.includes(tab)) return;
    stopAudio();
    state.activeTab = tab;
    if (window.location.hash !== "#" + tab) {
      history.replaceState(null, "", window.location.pathname + window.location.search + "#" + tab);
    }
    render();
  }

  function render() {
    els.tabBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });

    if (state.activeTab === "alphabet") renderAlphabetTab();
    else if (state.activeTab === "combiner") renderCombinerTab();
    else if (state.activeTab === "write") renderWriteTab();
    else if (state.activeTab === "batchim") renderBatchimTab();
    else if (state.activeTab === "vocab") renderVocabTab();
    else if (state.activeTab === "summary") renderSummaryTab();
  }

  // ----- TAB 1: BẢNG CHỮ CÁI -----
  function renderAlphabetTab() {
    const a = LESSON_DATA.alphabet;

    const basicHtml = a.basic_vowels.map(v => `
      <button class="alpha-tile" type="button" data-action="play-vowel" data-syl="${v.syllable}">
        <span class="alpha-char kr">${v.char}</span>
        <span class="alpha-roman">${v.roman}</span>
      </button>
    `).join("");

    const compoundHtml = a.compound_vowels.map(v => `
      <button class="alpha-tile" type="button" data-action="play-vowel" data-syl="${v.syllable}">
        <span class="alpha-char kr">${v.char}</span>
        <span class="alpha-roman">${v.roman}</span>
      </button>
    `).join("");

    const tripletsHtml = a.consonant_triplets.map(t => `
      <div class="triplet-row">
        <div class="triplet-btns">
          <button class="triplet-btn kr" type="button" data-action="play-consonant" data-ch="${t.plain}" title="Âm thường">${t.plain}</button>
          <button class="triplet-btn kr" type="button" data-action="play-consonant" data-ch="${t.aspirated}" title="Âm bật hơi">${t.aspirated}</button>
          <button class="triplet-btn kr" type="button" data-action="play-consonant" data-ch="${t.tense}" title="Âm căng">${t.tense}</button>
        </div>
        <div class="triplet-sound">${t.sound}</div>
      </div>
    `).join("");

    const otherHtml = a.other_consonants.map(c => `
      <button class="alpha-tile" type="button" data-action="play-consonant" data-ch="${c.char}">
        <span class="alpha-char kr">${c.char}</span>
        <span class="alpha-roman">${c.sound}</span>
      </button>
    `).join("");

    els.main.innerHTML = `
      <div class="stack">
        <div class="card">
          <h2 class="card-title">Nguyên âm cơ bản (10 chữ) <span class="sub-title">Chạm vào từng chữ để nghe phát âm</span></h2>
          <div class="alpha-grid">${basicHtml}</div>
        </div>

        <div class="card">
          <h2 class="card-title">Nguyên âm ghép (11 chữ) <span class="sub-title">Chạm vào từng chữ để nghe phát âm</span></h2>
          <div class="alpha-grid">${compoundHtml}</div>
        </div>

        <div class="card">
          <h2 class="card-title">Phụ âm (19 chữ — Thường · Bật hơi · Căng)</h2>
          <p class="card-subtitle">Mỗi hàng gồm: <strong>Âm thường</strong> – <strong>Âm bật hơi</strong> – <strong>Âm căng</strong>. Chạm từng ô để nghe tên chữ cái.</p>
          <div class="triplet-list">${tripletsHtml}</div>
          <h3 style="margin: 1rem 0 0.65rem; font-size: 1rem; color: var(--text);">Các phụ âm còn lại (7 chữ)</h3>
          <div class="alpha-grid other-grid">${otherHtml}</div>
        </div>
      </div>
    `;
  }

  // ----- TAB 2: GHÉP ÂM -----
  function renderCombinerTab() {
    const { c, v, showCompound } = state.combiner;
    const combined = combineHangul(c, v);
    const isBasicVowel = BASIC_VOWEL_CHARS.has(v);

    const consonantChips = Object.keys(CONSONANT_CODE).map(ch => `
      <button class="chip-btn kr ${ch === c ? "active" : ""}" type="button" data-action="comb-c" data-ch="${ch}">${ch}</button>
    `).join("");

    const basicVowelChips = LESSON_DATA.alphabet.basic_vowels.map(vw => `
      <button class="chip-btn kr ${vw.char === v ? "active" : ""}" type="button" data-action="comb-v" data-ch="${vw.char}">
        <span>${vw.char}</span>
        <small>${vw.roman}</small>
      </button>
    `).join("");

    const compoundVowelChips = LESSON_DATA.alphabet.compound_vowels.map(vw => `
      <button class="chip-btn kr ${vw.char === v ? "active" : ""}" type="button" data-action="comb-v" data-ch="${vw.char}">
        <span>${vw.char}</span>
        <small>${vw.roman}</small>
      </button>
    `).join("");

    els.main.innerHTML = `
      <div class="card">
        <div class="grammar-rule-banner">
          💡 <strong>Mẹo ghép âm:</strong> Chọn 1 phụ âm + 1 nguyên âm để xem chữ ghép và nghe phát âm ngay lập tức.
          ${!isBasicVowel ? `<br/><em>(Nguyên âm ghép dùng giọng đọc trình duyệt nếu máy hỗ trợ tiếng Hàn)</em>` : ""}
        </div>

        <div class="combiner-stage">
          <div class="combiner-formula kr">${c} + ${v} =</div>
          <div class="combiner-result kr">${combined}</div>
          <button class="btn btn-audio btn-large" type="button" data-action="comb-play">🔊 Đọc</button>
        </div>

        <div class="combiner-section">
          <div class="combiner-section-head">
            <h3>1. Chọn Phụ âm (19 chữ)</h3>
          </div>
          <div class="chip-grid">${consonantChips}</div>
        </div>

        <div class="combiner-section">
          <div class="combiner-section-head">
            <h3>2. Chọn Nguyên âm cơ bản (10 chữ)</h3>
            <button class="btn ${showCompound ? "btn-primary" : "btn-outline"} btn-sm" type="button" data-action="comb-toggle-compound">
              ${showCompound ? "Ẩn 11 nguyên âm ghép" : "+ 11 nguyên âm ghép"}
            </button>
          </div>
          <div class="chip-grid">${basicVowelChips}</div>

          ${showCompound ? `
            <div class="compound-toggle-wrap">
              <div class="combiner-section-head">
                <h3>3. Mở rộng: Nguyên âm ghép (11 chữ)</h3>
              </div>
              <div class="chip-grid">${compoundVowelChips}</div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  // ----- TAB 3: TẬP VIẾT (CANVAS) -----
  function renderWriteTab() {
    const idx = state.write.idx;
    const cur = TRACE_CHARS[idx];

    const stripHtml = TRACE_CHARS.map((item, i) => `
      <button class="write-chip kr ${i === idx ? "active" : ""}" type="button" data-action="write-pick" data-idx="${i}">${item.char}</button>
    `).join("");

    els.main.innerHTML = `
      <div class="card write-card">
        <div class="write-quick-strip">${stripHtml}</div>

        <div class="write-nav-row">
          <button class="btn btn-outline" type="button" data-action="write-prev">← Trước</button>
          <div class="write-current-label kr">
            ${cur.char}
            <span>(${cur.label}) — ${idx + 1}/${TRACE_CHARS.length}</span>
          </div>
          <button class="btn btn-outline" type="button" data-action="write-next">Sau →</button>
        </div>

        <div class="canvas-frame">
          ${state.write.showGuide ? `<div class="canvas-guide-char kr">${cur.char}</div>` : ""}
          <canvas id="write-canvas" width="340" height="340"></canvas>
        </div>

        <div class="write-tools">
          <button class="btn btn-audio" type="button" data-action="write-play">🔊 Nghe âm</button>
          <button class="btn btn-outline" type="button" data-action="write-toggle-guide">
            ${state.write.showGuide ? "🙈 Ẩn chữ mẫu" : "👁️ Hiện chữ mẫu"}
          </button>
          <button class="btn btn-outline" type="button" data-action="write-clear">🧹 Xóa viết lại</button>
        </div>
      </div>
    `;

    setupWriteCanvas();
  }

  function setupWriteCanvas() {
    const canvas = document.getElementById("write-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = "#1e40af";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let drawing = false;

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function start(e) {
      if (e.cancelable) e.preventDefault();
      drawing = true;
      const pt = getPoint(e);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
      ctx.stroke();
    }

    function move(e) {
      if (!drawing) return;
      if (e.cancelable) e.preventDefault();
      const pt = getPoint(e);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }

    function end() {
      drawing = false;
      ctx.closePath();
    }

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("mouseleave", end);

    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", end);
    canvas.addEventListener("touchcancel", end);
  }

  // ----- TAB 4: BATCHIM -----
  function renderBatchimTab() {
    const cardsHtml = LESSON_DATA.batchim_rules.map(rule => {
      const exampleKr = rule.example.split("(")[0].trim();
      return `
        <div class="batchim-card">
          <div>
            <div class="batchim-rule-line kr">
              ${rule.letters.join(" · ")} → <span class="batchim-pron">${rule.pronunciation}</span>
            </div>
            <div class="batchim-example">Ví dụ: <strong class="kr">${rule.example}</strong></div>
          </div>
          <button class="btn btn-audio" type="button" data-action="play-audio" data-src="${rule.audio}" data-fallback="${exampleKr}">
            🔊 Nghe "${exampleKr}"
          </button>
        </div>
      `;
    }).join("");

    els.main.innerHTML = `
      <div class="stack">
        <div class="grammar-rule-banner" style="margin-bottom:0">
          💡 <strong>Quy tắc 7 âm cuối (Batchim):</strong> Trong tiếng Hàn, mọi phụ âm cuối khi đọc đứng một mình hoặc trước phụ âm khác đều quy về <strong>7 âm chuẩn</strong>: <strong>[k], [n], [t], [l], [m], [p], [ng]</strong>.
        </div>
        <div class="batchim-list">${cardsHtml}</div>
      </div>
    `;
  }

  // ----- TAB 5: TỪ VỰNG (49 TỪ, LỌC 6 NHÓM, KHÔNG BOOKMARK) -----
  function renderVocabTab() {
    const activeGroup = state.vocab.group;
    const filtered = activeGroup === "all"
      ? LESSON_DATA.vocabulary
      : LESSON_DATA.vocabulary.filter(item => item.group === activeGroup);

    const filterBtns = LESSON_DATA.vocab_groups.map(g => {
      const count = g.key === "all"
        ? LESSON_DATA.vocabulary.length
        : LESSON_DATA.vocabulary.filter(item => item.group === g.key).length;
      return `
        <button class="filter-btn ${activeGroup === g.key ? "active" : ""}" type="button" data-action="vocab-filter" data-group="${g.key}">
          ${g.label} (${count})
        </button>
      `;
    }).join("");

    const listHtml = filtered.map(item => `
      <div class="vocab-card">
        <div>
          <div class="vocab-kr kr">${item.korean}</div>
          <div class="vocab-vi">${item.meaning}</div>
          <span class="vocab-group-badge">${GROUP_LABELS[item.group] || item.group}</span>
        </div>
        <div class="vocab-actions">
          <button class="btn btn-audio btn-sm" type="button" data-action="play-audio" data-src="${item.audio}" data-rate="1" data-fallback="${item.korean}">
            🔊 Nghe
          </button>
          <button class="btn btn-audio-slow btn-sm" type="button" data-action="play-audio" data-src="${item.audio}" data-rate="0.75" data-fallback="${item.korean}">
            🐢 0.75x
          </button>
        </div>
      </div>
    `).join("");

    els.main.innerHTML = `
      <div class="card">
        <h2 class="card-title">Từ vựng luyện đọc Hangeul <span class="sub-title">(${filtered.length}/${LESSON_DATA.vocabulary.length} từ)</span></h2>
        <div class="branch-filters">${filterBtns}</div>
        <div class="vocab-list">${listHtml}</div>
      </div>
    `;
  }

  // ----- TAB 6: LUYỆN TẬP (QUIZ) & PDF -----
  function renderQuizSection() {
    const items = LESSON_DATA.quizzes;
    const st = state.quiz;

    if (state.mode === "teacher") {
      const idx = st.tvIdx;
      const item = items[idx];
      const optsHtml = item.options.map(opt => {
        let cls = "option-btn";
        if (st.tvRevealed && opt === item.answer) cls += " correct";
        return `<button class="${cls}" type="button" disabled>${opt}</button>`;
      }).join("");

      return `
        <div class="card" style="margin-bottom:1.25rem;">
          <div class="progress-bar-wrap">
            <h2 class="card-title" style="margin:0;">Trắc nghiệm kiểm tra nhanh</h2>
            <span class="progress-pill">Câu ${idx + 1} / ${items.length}</span>
          </div>
          <div class="question-box">${item.question}</div>
          <div class="options-grid two-col">${optsHtml}</div>
          ${st.tvRevealed ? `
            <div class="feedback-box ok">
              <strong>✅ Đáp án đúng: ${item.answer}</strong>
              <p style="margin:0.35rem 0 0;">${item.explanation}</p>
            </div>
          ` : ""}
          <div class="nav-row">
            <button class="btn btn-outline" type="button" data-action="quiz-tv-prev" ${idx === 0 ? "disabled" : ""}>← Câu trước</button>
            <button class="btn btn-primary" type="button" data-action="quiz-tv-reveal">
              ${st.tvRevealed ? "🙈 Ẩn đáp án" : "👁️ Hiện đáp án"}
            </button>
            <button class="btn btn-outline" type="button" data-action="quiz-tv-next" ${idx === items.length - 1 ? "disabled" : ""}>Câu sau →</button>
          </div>
        </div>
      `;
    }

    // Student Mode
    if (st.finished) {
      let correctCount = 0;
      const wrongIndices = [];
      st.queue.forEach(qi => {
        const chosen = st.answers[qi];
        if (chosen === items[qi].answer) correctCount++;
        else wrongIndices.push(qi);
      });
      return `
        <div class="card" style="margin-bottom:1.25rem;">
          <div class="score-card">
            <h2 style="margin:0;">Kết quả luyện tập Hangeul</h2>
            <div class="score-big">${correctCount} / ${st.queue.length} câu đúng</div>
            <p class="muted-text">${wrongIndices.length === 0 ? "Xuất sắc! Bạn đã trả lời đúng tất cả." : `Còn ${wrongIndices.length} câu chưa chính xác, hãy làm lại để nhớ chắc hơn nhé.`}</p>
            <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap; margin-top:1rem;">
              ${wrongIndices.length > 0 ? `<button class="btn btn-accent" type="button" data-action="quiz-retry-wrong">🔁 Chỉ làm lại các câu sai (${wrongIndices.length})</button>` : ""}
              <button class="btn btn-primary" type="button" data-action="quiz-restart">Làm lại từ đầu</button>
            </div>
          </div>
        </div>
      `;
    }

    const qIdx = st.queue[st.pos];
    const item = items[qIdx];
    const chosen = st.answers[qIdx];
    const answered = chosen !== undefined;
    const isCorrect = answered && chosen === item.answer;

    const optsHtml = item.options.map((opt, oi) => {
      let cls = "option-btn";
      if (answered) {
        if (opt === item.answer) cls += " correct";
        else if (opt === chosen) cls += " wrong";
      }
      return `<button class="${cls}" type="button" data-action="quiz-answer" data-oi="${oi}" ${answered ? "disabled" : ""}>${opt}</button>`;
    }).join("");

    return `
      <div class="card" style="margin-bottom:1.25rem;">
        <div class="progress-bar-wrap">
          <h2 class="card-title" style="margin:0;">Trắc nghiệm kiểm tra nhanh</h2>
          <span class="progress-pill">Câu ${st.pos + 1} / ${st.queue.length}</span>
        </div>
        <div class="question-box">${item.question}</div>
        <div class="options-grid two-col">${optsHtml}</div>
        ${answered ? `
          <div class="feedback-box ${isCorrect ? "ok" : "err"}">
            <strong>${isCorrect ? "✅ Chính xác!" : "❌ Chưa đúng!"} Đáp án: ${item.answer}</strong>
            <p style="margin:0.35rem 0 0;">${item.explanation}</p>
          </div>
        ` : ""}
        <div class="nav-row">
          <button class="btn btn-outline" type="button" data-action="quiz-st-prev" ${st.pos === 0 ? "disabled" : ""}>← Câu trước</button>
          <button class="btn btn-primary" type="button" data-action="quiz-st-next" ${!answered ? "disabled" : ""}>
            ${st.pos === st.queue.length - 1 ? "Xem điểm →" : "Câu tiếp theo →"}
          </button>
        </div>
      </div>
    `;
  }

  function renderSummaryTab() {
    const a = LESSON_DATA.alphabet;

    const batchimRows = LESSON_DATA.batchim_rules.map(r => `
      <tr>
        <td class="kr"><strong>${r.letters.join(" · ")}</strong></td>
        <td style="color:var(--danger); font-weight:700;">${r.pronunciation}</td>
        <td class="kr">${r.example}</td>
      </tr>
    `).join("");

    const vocabRows = LESSON_DATA.vocabulary.map((v, i) => `
      <tr>
        <td style="text-align:center;">${i + 1}</td>
        <td class="kr"><strong>${v.korean}</strong></td>
        <td>${v.meaning}</td>
        <td>${GROUP_LABELS[v.group] || v.group}</td>
      </tr>
    `).join("");

    const quizRows = LESSON_DATA.quizzes.map((q, i) => `
      <tr>
        <td style="text-align:center;">${i + 1}</td>
        <td>${q.question}</td>
        <td><strong>${q.answer}</strong></td>
        <td>${q.explanation}</td>
      </tr>
    `).join("");

    els.main.innerHTML = `
      ${renderQuizSection()}

      <div class="card">
        <div class="summary-header">
          <div>
            <h2 style="margin:0;">Bảng Tổng Hợp &amp; Đáp Án Bài 0 (Hangeul)</h2>
            <p class="muted-text" style="margin:0.25rem 0 0;">Dùng chiếu TV cuối buổi hoặc in phát cho học viên mới.</p>
          </div>
          <a class="btn btn-primary btn-large" href="${LESSON_DATA.meta.pdfUrl}" download="Dap_an_Bai_0_EPS.pdf">
            📄 Tải PDF Tổng Hợp &amp; Đáp Án
          </a>
        </div>

        <div class="summary-section">
          <h3>1. Bảng chữ cái Hangeul (40 chữ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead>
                <tr><th style="width:28%;">Nhóm chữ</th><th>Danh sách chữ cái</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Nguyên âm cơ bản (10)</strong></td>
                  <td class="kr">${a.basic_vowels.map(v => `${v.char} (${v.roman})`).join("  ·  ")}</td>
                </tr>
                <tr>
                  <td><strong>Nguyên âm ghép (11)</strong></td>
                  <td class="kr">${a.compound_vowels.map(v => `${v.char} (${v.roman})`).join("  ·  ")}</td>
                </tr>
                <tr>
                  <td><strong>Bộ ba phụ âm (12)</strong></td>
                  <td class="kr">${a.consonant_triplets.map(t => `${t.plain}/${t.aspirated}/${t.tense} (${t.sound})`).join("  ·  ")}</td>
                </tr>
                <tr>
                  <td><strong>Phụ âm còn lại (7)</strong></td>
                  <td class="kr">${a.other_consonants.map(c => `${c.char} (${c.sound})`).join("  ·  ")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>2. Quy tắc phát âm 7 nhóm Batchim</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead>
                <tr><th style="width:40%;">Nhóm phụ âm cuối</th><th style="width:18%;">Âm đọc</th><th>Ví dụ</th></tr>
              </thead>
              <tbody>${batchimRows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>3. Từ vựng luyện đọc (${LESSON_DATA.vocabulary.length} từ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead>
                <tr><th style="width:56px;">STT</th><th>Tiếng Hàn</th><th>Nghĩa tiếng Việt</th><th>Nhóm</th></tr>
              </thead>
              <tbody>${vocabRows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section" style="margin-bottom:0;">
          <h3>4. Đáp án trắc nghiệm (5 câu)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead>
                <tr><th style="width:56px;">Câu</th><th>Câu hỏi</th><th style="width:20%;">Đáp án</th><th>Giải thích</th></tr>
              </thead>
              <tbody>${quizRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================
  // 8. SỰ KIỆN CLICK & PHÍM TẮT TV
  // =========================================================
  els.main.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const act = btn.dataset.action;

    if (act === "play-vowel") {
      playSyllable(btn.dataset.syl, 1.0, true);
    } else if (act === "play-consonant") {
      playConsonant(btn.dataset.ch);
    } else if (act === "play-audio") {
      const rate = Number(btn.dataset.rate) || 1.0;
      playAudio(btn.dataset.src, rate, btn.dataset.fallback || "");
    } else if (act === "comb-c") {
      state.combiner.c = btn.dataset.ch;
      const syl = combineHangul(state.combiner.c, state.combiner.v);
      playSyllable(syl, 1.0, BASIC_VOWEL_CHARS.has(state.combiner.v));
      renderCombinerTab();
    } else if (act === "comb-v") {
      state.combiner.v = btn.dataset.ch;
      const syl = combineHangul(state.combiner.c, state.combiner.v);
      playSyllable(syl, 1.0, BASIC_VOWEL_CHARS.has(state.combiner.v));
      renderCombinerTab();
    } else if (act === "comb-play") {
      const syl = combineHangul(state.combiner.c, state.combiner.v);
      playSyllable(syl, 1.0, BASIC_VOWEL_CHARS.has(state.combiner.v));
    } else if (act === "comb-toggle-compound") {
      state.combiner.showCompound = !state.combiner.showCompound;
      if (!state.combiner.showCompound && !BASIC_VOWEL_CHARS.has(state.combiner.v)) {
        state.combiner.v = "ㅏ";
      }
      renderCombinerTab();
    } else if (act === "write-pick") {
      state.write.idx = Number(btn.dataset.idx);
      renderWriteTab();
    } else if (act === "write-prev") {
      state.write.idx = (state.write.idx - 1 + TRACE_CHARS.length) % TRACE_CHARS.length;
      renderWriteTab();
    } else if (act === "write-next") {
      state.write.idx = (state.write.idx + 1) % TRACE_CHARS.length;
      renderWriteTab();
    } else if (act === "write-play") {
      const cur = TRACE_CHARS[state.write.idx];
      playLetter(cur.audioText, cur.isVowel);
    } else if (act === "write-toggle-guide") {
      state.write.showGuide = !state.write.showGuide;
      renderWriteTab();
    } else if (act === "write-clear") {
      const canvas = document.getElementById("write-canvas");
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    } else if (act === "vocab-filter") {
      state.vocab.group = btn.dataset.group;
      renderVocabTab();
    } else if (act === "quiz-tv-prev") {
      if (state.quiz.tvIdx > 0) {
        state.quiz.tvIdx--;
        state.quiz.tvRevealed = false;
        renderSummaryTab();
      }
    } else if (act === "quiz-tv-next") {
      if (state.quiz.tvIdx < LESSON_DATA.quizzes.length - 1) {
        state.quiz.tvIdx++;
        state.quiz.tvRevealed = false;
        renderSummaryTab();
      }
    } else if (act === "quiz-tv-reveal") {
      state.quiz.tvRevealed = !state.quiz.tvRevealed;
      renderSummaryTab();
    } else if (act === "quiz-answer") {
      const qIdx = state.quiz.queue[state.quiz.pos];
      const oi = Number(btn.dataset.oi);
      state.quiz.answers[qIdx] = LESSON_DATA.quizzes[qIdx].options[oi];
      renderSummaryTab();
    } else if (act === "quiz-st-prev") {
      if (state.quiz.pos > 0) {
        state.quiz.pos--;
        renderSummaryTab();
      }
    } else if (act === "quiz-st-next") {
      if (state.quiz.pos < state.quiz.queue.length - 1) {
        state.quiz.pos++;
      } else {
        state.quiz.finished = true;
      }
      renderSummaryTab();
    } else if (act === "quiz-retry-wrong") {
      const wrong = state.quiz.queue.filter(qi => state.quiz.answers[qi] !== LESSON_DATA.quizzes[qi].answer);
      wrong.forEach(qi => delete state.quiz.answers[qi]);
      state.quiz.queue = wrong;
      state.quiz.pos = 0;
      state.quiz.finished = false;
      renderSummaryTab();
    } else if (act === "quiz-restart") {
      state.quiz.queue = LESSON_DATA.quizzes.map((_, i) => i);
      state.quiz.pos = 0;
      state.quiz.answers = {};
      state.quiz.finished = false;
      renderSummaryTab();
    }
  });

  els.tabBtns.forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace(/^#/, "");
    if (VALID_TABS.includes(hash) && hash !== state.activeTab) {
      stopAudio();
      state.activeTab = hash;
      render();
    }
  });

  els.btnToggleMode.addEventListener("click", () => {
    state.mode = state.mode === "teacher" ? "student" : "teacher";
    if (state.mode === "student") sendHeartbeat();
    applyMode();
  });

  els.btnFontDec.addEventListener("click", () => {
    state.fontSize -= 2;
    applyFontSize();
  });

  els.btnFontInc.addEventListener("click", () => {
    state.fontSize += 2;
    applyFontSize();
  });

  els.btnOpenQr.addEventListener("click", openQrModal);
  els.btnCloseQr.addEventListener("click", () => els.qrModal.classList.add("hidden"));
  els.qrBackdrop.addEventListener("click", () => els.qrModal.classList.add("hidden"));
  els.btnSaveUrl.addEventListener("click", () => {
    const val = els.inputOnlineUrl.value.trim();
    if (val) {
      localStorage.setItem("bai0_online_url", val);
      const url = getStudentShareUrl();
      els.qrUrlPreview.textContent = url;
      QRGen.drawToCanvas(els.qrCanvas, url);
    }
  });

  els.btnSpinRoulette.addEventListener("click", spinRoulette);
  els.btnDismissCall.addEventListener("click", () => els.callOverlay.classList.add("hidden"));

  // Phím tắt TV Giáo viên
  document.addEventListener("keydown", (e) => {
    if (state.mode !== "teacher") return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.code === "Space") {
      if (state.activeTab === "combiner") {
        e.preventDefault();
        const syl = combineHangul(state.combiner.c, state.combiner.v);
        playSyllable(syl, 1.0, BASIC_VOWEL_CHARS.has(state.combiner.v));
      } else if (state.activeTab === "write") {
        e.preventDefault();
        const cur = TRACE_CHARS[state.write.idx];
        playLetter(cur.audioText, cur.isVowel);
      } else if (state.activeTab === "summary") {
        e.preventDefault();
        state.quiz.tvRevealed = !state.quiz.tvRevealed;
        renderSummaryTab();
      }
    } else if (e.code === "ArrowLeft") {
      if (state.activeTab === "write") {
        e.preventDefault();
        state.write.idx = (state.write.idx - 1 + TRACE_CHARS.length) % TRACE_CHARS.length;
        renderWriteTab();
      } else if (state.activeTab === "summary" && state.quiz.tvIdx > 0) {
        e.preventDefault();
        state.quiz.tvIdx--;
        state.quiz.tvRevealed = false;
        renderSummaryTab();
      }
    } else if (e.code === "ArrowRight") {
      if (state.activeTab === "write") {
        e.preventDefault();
        state.write.idx = (state.write.idx + 1) % TRACE_CHARS.length;
        renderWriteTab();
      } else if (state.activeTab === "summary" && state.quiz.tvIdx < LESSON_DATA.quizzes.length - 1) {
        e.preventDefault();
        state.quiz.tvIdx++;
        state.quiz.tvRevealed = false;
        renderSummaryTab();
      }
    }
  });

  // Khởi chạy
  applyFontSize();
  applyMode();
  initMqtt();
})();
