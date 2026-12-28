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
  // 3. TRẠNG THÁI ỨNG DỤNG & AUDIO TOÀN CỤC
  // =========================================================
  const globalAudio = new Audio();

  function getSavedSpeed() {
    const raw = Number(localStorage.getItem("bai42_audio_speed"));
    return [1.0, 1.15, 1.3].includes(raw) ? raw : 1.15;
  }

  function playAudio(src) {
    if (!src) return;
    globalAudio.pause();
    globalAudio.currentTime = 0;
    globalAudio.src = src;
    globalAudio.playbackRate = state.audioSpeed || 1.15;
    globalAudio.play().catch(() => {
      // Bỏ qua lỗi autoplay nếu trình duyệt chặn
    });
  }

  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get("mode") === "student" ? "student" : "teacher";

  function getRoomId() {
    const urlRoom = params.get("room");
    if (urlRoom) return urlRoom;
    let saved = localStorage.getItem("bai42_room_id");
    if (!saved) {
      saved = "lop-" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("bai42_room_id", saved);
    }
    return saved;
  }

  function getStudentDevice() {
    let saved = sessionStorage.getItem("bai42_student_device");
    if (saved) return JSON.parse(saved);
    const num = Math.floor(Math.random() * 50) + 1;
    const label = "Máy #" + String(num).padStart(2, "0");
    const dev = {
      id: "dev-" + Math.random().toString(36).slice(2, 9),
      label
    };
    sessionStorage.setItem("bai42_student_device", JSON.stringify(dev));
    return dev;
  }

  const state = {
    mode: initialMode,
    activeTab: "listening",
    fontSize: Number(localStorage.getItem("bai42_font_size")) || 18,
    audioSpeed: getSavedSpeed(),
    roomId: getRoomId(),
    studentDevice: getStudentDevice(),
    mqttClient: null,
    mqttConnected: false,
    offlineFallback: false,
    onlineDevices: new Map(),
    isSpinning: false,

    // Trạng thái từng tab
    listening: { tvIdx: 0, tvRevealed: false, queue: null, pos: 0, answers: {}, finished: false },
    vocab: { group: "all", idx: 0, flipped: false },
    grammar: { branch: "all", idx: 0, flipped: false, blindMode: false },
    particles: { tvIdx: 0, tvRevealed: false, queue: null, pos: 0, answers: {}, finished: false, showRule: false },
    reading: { tvIdx: 0, tvRevealed: false, queue: null, pos: 0, answers: {}, finished: false, showHelper: false }
  };

  state.listening.queue = LESSON_DATA.listening.map((_, i) => i);
  state.particles.queue = LESSON_DATA.particles.map((_, i) => i);
  state.reading.queue = LESSON_DATA.reading.map((_, i) => i);

  // =========================================================
  // 4. DOM ELEMENTS & FONT / MODE / QR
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
    localStorage.setItem("bai42_font_size", String(state.fontSize));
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
      baseUrl = localStorage.getItem("bai42_online_url") || "https://sosoku321.github.io/eps-phuong-han/bai_42/";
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
      els.inputOnlineUrl.value = localStorage.getItem("bai42_online_url") || "";
    } else {
      els.fileUrlConfig.classList.add("hidden");
    }
    const url = getStudentShareUrl();
    els.qrUrlPreview.textContent = url;
    QRGen.drawToCanvas(els.qrCanvas, url);
    els.qrModal.classList.remove("hidden");
  }

  // =========================================================
  // 5. MQTT PRESENCE & QUAY SỐ GỌI TRẢ LỜI
  // =========================================================
  function initMqtt() {
    const topicPresence = `${LESSON_DATA.meta.mqttTopicBase}/${state.roomId}/presence`;
    const topicCall = `${LESSON_DATA.meta.mqttTopicBase}/${state.roomId}/call`;
    const clientId = "b42_" + Math.random().toString(36).slice(2, 10);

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
  // 6. SVG MINH HỌA CHO TAB 5 (KHÔNG PHỤ THUỘC ẢNH NGOÀI)
  // =========================================================
  function renderReadingSvg(svgType) {
    if (svgType === "table_saw") {
      return `
        <div class="svg-envelope-wrap">
          <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="그림">
            <!-- Soft workshop backdrop -->
            <rect x="8" y="8" width="584" height="264" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <line x1="24" y1="234" x2="576" y2="234" stroke="#cbd5e1" stroke-width="2"/>
            <!-- Floor shadow -->
            <ellipse cx="305" cy="240" rx="195" ry="11" fill="#cbd5e1" opacity="0.65"/>

            <!-- Table saw stand & cabinet -->
            <rect x="178" y="162" width="254" height="72" rx="6" fill="#475569" stroke="#1e293b" stroke-width="3"/>
            <rect x="196" y="176" width="118" height="46" rx="4" fill="#334155" stroke="#1e293b" stroke-width="2"/>
            <!-- Cabinet vent lines -->
            <line x1="210" y1="190" x2="298" y2="190" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="210" y1="200" x2="298" y2="200" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="210" y1="210" x2="298" y2="210" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
            <!-- Power switch panel -->
            <rect x="336" y="178" width="74" height="32" rx="5" fill="#1e293b"/>
            <rect x="346" y="185" width="24" height="18" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/>
            <rect x="376" y="185" width="24" height="18" rx="3" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
            <!-- Height crank wheel -->
            <circle cx="372" cy="220" r="10" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
            <circle cx="372" cy="220" r="3" fill="#1e293b"/>
            <!-- Feet -->
            <rect x="184" y="232" width="18" height="10" rx="2" fill="#1e293b"/>
            <rect x="408" y="232" width="18" height="10" rx="2" fill="#1e293b"/>

            <!-- Sawdust pile under cabinet -->
            <ellipse cx="268" cy="242" rx="24" ry="5" fill="#fde68a"/>
            <circle cx="256" cy="239" r="2.2" fill="#f59e0b"/>
            <circle cx="274" cy="238" r="2" fill="#d97706"/>

            <!-- Metal table top -->
            <polygon points="105,160 505,160 462,108 148,108" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
            <!-- Miter slot groove -->
            <line x1="250" y1="108" x2="230" y2="160" stroke="#64748b" stroke-width="3"/>
            <!-- Front table rail -->
            <rect x="105" y="154" width="400" height="12" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
            <!-- Blue guide fence -->
            <polygon points="365,108 380,108 408,154 391,154" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
            <rect x="391" y="140" width="17" height="16" rx="2" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>

            <!-- Back half of serrated circular saw blade -->
            <g transform="translate(310, 128)">
              <circle cx="0" cy="0" r="46" fill="#e2e8f0" stroke="#334155" stroke-width="3" stroke-dasharray="10 5"/>
              <circle cx="0" cy="0" r="35" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
              <circle cx="0" cy="0" r="10" fill="#475569" stroke="#1e293b" stroke-width="2"/>
              <circle cx="0" cy="0" r="4" fill="#e2e8f0"/>
              <!-- Mask bottom half below table surface -->
              <rect x="-54" y="18" width="108" height="36" fill="#cbd5e1"/>
            </g>

            <!-- Wooden plank: LEFT (still uncut, approaching blade) -->
            <polygon points="118,128 308,128 308,144 118,144" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
            <polygon points="118,128 144,104 308,104 308,128" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
            <!-- Wood grain lines on left piece -->
            <line x1="152" y1="112" x2="296" y2="112" stroke="#b45309" stroke-width="1.8" opacity="0.65"/>
            <line x1="142" y1="120" x2="288" y2="120" stroke="#b45309" stroke-width="1.8" opacity="0.65"/>

            <!-- Wooden plank: RIGHT CUT PIECE (clearly separated by kerf gap) -->
            <g transform="translate(18, -4)">
              <polygon points="310,128 450,128 450,144 310,144" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
              <polygon points="310,128 326,108 430,108 450,128" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/>
              <line x1="336" y1="116" x2="424" y2="116" stroke="#b45309" stroke-width="1.8" opacity="0.65"/>
            </g>

            <!-- Saw kerf dark gap line & blade teeth peeking through -->
            <g transform="translate(310, 128)">
              <path d="M -8 -44 L 0 -52 L 8 -44 L 18 -46 L 22 -36 L 32 -34 L 30 -24 L 40 -18 L 36 -8" fill="none" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="-2" y="-36" width="4" height="54" fill="#1e293b"/>
              <!-- Spinning motion arc -->
              <path d="M -26 -44 A 48 48 0 0 1 20 -46" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
              <polygon points="26,-45 16,-51 17,-40" fill="#ea580c"/>
            </g>

            <!-- Flying wood chips & sawdust sparks -->
            <polygon points="282,92 292,88 286,98" fill="#f59e0b"/>
            <polygon points="334,76 344,72 340,82" fill="#fbbf24"/>
            <polygon points="292,68 300,62 298,74" fill="#d97706"/>
            <circle cx="272" cy="84" r="3" fill="#d97706"/>
            <circle cx="348" cy="92" r="3" fill="#f59e0b"/>
            <circle cx="322" cy="64" r="2.5" fill="#b45309"/>
            <circle cx="264" cy="100" r="2" fill="#fbbf24"/>
            <circle cx="356" cy="104" r="2.2" fill="#d97706"/>

            <!-- Clear blue push direction arrow on left -->
            <g transform="translate(76, 134)">
              <line x1="-26" y1="0" x2="18" y2="0" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>
              <polygon points="30,0 14,-9 14,9" fill="#1d4ed8"/>
            </g>

            <!-- Dashed cut line preview on the wood -->
            <line x1="308" y1="54" x2="308" y2="104" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 4" opacity="0.8"/>

            <!-- Separation arrow on the right cut piece -->
            <g transform="translate(476, 122)">
              <line x1="0" y1="0" x2="28" y2="0" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
              <polygon points="38,0 24,-7 24,7" fill="#16a34a"/>
            </g>
          </svg>
        </div>`;
    }

    return "";
  }

  function render() {
    els.tabBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });

    if (state.activeTab === "listening") renderQuizTab("listening");
    else if (state.activeTab === "vocab") renderVocabTab();
    else if (state.activeTab === "grammar") renderGrammarTab();
    else if (state.activeTab === "particles") renderQuizTab("particles");
    else if (state.activeTab === "reading") renderQuizTab("reading");
    else if (state.activeTab === "summary") renderSummaryTab();
  }

  function getQuizConfig(tabKey) {
    if (tabKey === "listening") {
      return {
        items: LESSON_DATA.listening,
        title: "Luyện Nghe Dụng Cụ Mộc & Quy Trình Sơn",
        isCorrect: (item, val) => val === item.correctIndex,
        getCorrectLabel: (item) => `${item.answer} (${item.translation})`
      };
    }
    if (tabKey === "particles") {
      return {
        items: LESSON_DATA.particles,
        title: "Bẫy Chia Đuôi '-을까 봐 / -ㄹ까 봐'",
        isCorrect: (item, val) => val === item.answer,
        getCorrectLabel: (item) => item.answer
      };
    }
    return {
      items: LESSON_DATA.reading,
      title: "Thi Thử Đọc Hiểu EPS-TOPIK",
      isCorrect: (item, val) => val === item.correctIndex,
      getCorrectLabel: (item) => item.options[item.correctIndex].replace(/<\/?u>/g, "")
    };
  }

  function renderQuizTab(tabKey) {
    const cfg = getQuizConfig(tabKey);
    const st = state[tabKey];

    if (state.mode === "teacher") {
      renderTeacherQuiz(tabKey, cfg, st);
    } else {
      renderStudentQuiz(tabKey, cfg, st);
    }
  }

  function renderQuestionBody(tabKey, item, chosenVal, showAnswer, onSelectAttr, lockChoice = false) {
    const disabledAttr = lockChoice ? "disabled" : "";

    if (tabKey === "listening") {
      const numLabels = ["①", "②", "③", "④"];
      const blind = Boolean(state.listening && state.listening.blindMode && !showAnswer);
      const optsHtml = item.options.map((opt, idx) => {
        let cls = "option-btn kr";
        if (showAnswer) {
          if (idx === item.correctIndex) cls += " correct";
          else if (chosenVal === idx) cls += " wrong";
        } else if (chosenVal === idx) {
          cls += " selected";
        }
        return `<button class="${cls}" type="button" ${onSelectAttr}="${idx}" ${disabledAttr}>
          <span>${blind ? numLabels[idx] + " •••" : numLabels[idx] + " " + opt}</span>
        </button>`;
      }).join("");

      return `
        32489<div style="margin-bottom:0.75rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap"><span class="level-badge">${item.level}</span><button class="btn btn-outline btn-blind ${state.listening && state.listening.blindMode ? "active" : ""}" type="button" data-action="toggle-listening-blind">${state.listening && state.listening.blindMode ? "👁 Hiện chữ Hàn" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button></div>
        <button class="audio-btn" type="button" data-action="play-audio" data-src="${item.audio}">
          🔊 Nghe câu ${item.id} (Chọn đáp án đúng)
        </button>
        <div class="options-grid two-col">${optsHtml}</div>
      `;
    }

    if (tabKey === "particles") {
      const optsHtml = item.options.map(opt => {
        let cls = "option-btn particle-big kr";
        if (showAnswer) {
          if (opt === item.answer) cls += " correct";
          else if (chosenVal === opt) cls += " wrong";
        } else if (chosenVal === opt) {
          cls += " selected";
        }
        return `<button class="${cls}" type="button" ${onSelectAttr}="${opt}" ${disabledAttr}>${opt}</button>`;
      }).join("");

      return `
        <div class="rule-toggle-wrap">
          <button class="btn btn-outline rule-toggle-btn" type="button" data-action="toggle-particle-rule" aria-expanded="${state.particles.showRule ? "true" : "false"}">
            ${state.particles.showRule ? "🙈 Ẩn ghi chú quy tắc" : "💡 Xem ghi chú quy tắc (bấm để mở)"}
          </button>
          ${state.particles.showRule ? `
            <div class="grammar-rule-banner" style="margin-top:0.6rem;margin-bottom:0">
              💡 <strong>Nhắc quy tắc:</strong> Động từ/tính từ có <span class="kr"><strong>받침</strong></span> (trừ <span class="kr"><strong>ㄹ</strong></span>) cộng <span class="kr"><strong>-을까 봐</strong></span> (<span class="kr">먹을까 봐, 젖을까 봐, 들을까 봐, 잊을까 봐, 닫을까 봐, 늦을까 봐</span>) &nbsp;|&nbsp; Không có <span class="kr"><strong>받침</strong></span> hoặc <span class="kr"><strong>받침 ㄹ</strong></span> cộng <span class="kr"><strong>-ㄹ까 봐</strong></span> (<span class="kr">돌까 봐, 다칠까 봐, 부러질까 봐, 흔들릴까 봐, 실수할까 봐, 지각할까 봐</span>).
            </div>
          ` : ""}
        </div>
        <div class="question-box">
          <div class="kr">${item.sentence}</div>
          <div class="muted-text" style="margin-top:0.35rem;font-size:0.95rem">Từ gốc: <span class="badge-stem kr">${item.hintVi}</span></div>
        </div>
        <div class="options-grid two-col">${optsHtml}</div>
      `;
    }

    const optsHtml = item.options.map((opt, idx) => {
      let cls = "option-btn kr";
      if (showAnswer) {
        if (idx === item.correctIndex) cls += " correct";
        else if (chosenVal === idx) cls += " wrong";
      } else if (chosenVal === idx) {
        cls += " selected";
      }
      return `<button class="${cls}" type="button" ${onSelectAttr}="${idx}" ${disabledAttr}><span>${opt}</span></button>`;
    }).join("");

    const helperHtml = (item.vocab || item.translation) ? `
      <div class="reading-helper">
        <button class="btn btn-outline" type="button" data-action="toggle-reading-helper">
          ${state.reading.showHelper ? "🙈 Ẩn từ vựng mới &amp; dịch nghĩa" : "📖 Xem từ vựng mới &amp; dịch nghĩa tiếng Việt"}
        </button>
        ${state.reading.showHelper ? `
          <div class="reading-helper-box">
            ${item.vocab ? `
              <div><strong>📌 Từ vựng mới trong đoạn:</strong></div>
              <div class="vocab-grid">
                ${item.vocab.map(v => `<div class="vocab-item"><strong class="kr">${v.kr}</strong>: ${v.vi}</div>`).join("")}
              </div>
            ` : ""}
            ${item.translation ? `
              <div class="translation-box">
                <strong>📝 Dịch nghĩa tiếng Việt:</strong><br/>${item.translation.replace(/\n/g, "<br/>")}
              </div>
            ` : ""}
          </div>
        ` : ""}
      </div>
    ` : "";

    return `
      <div class="reading-prompt kr">${item.prompt}</div>
      ${item.svgType ? renderReadingSvg(item.svgType) : ""}
      ${item.passage ? `<div class="reading-passage kr">${item.passage}</div>` : ""}
      ${helperHtml}
      <div class="options-grid">${optsHtml}</div>
    `;
  }

  function renderTeacherQuiz(tabKey, cfg, st) {
    const item = cfg.items[st.tvIdx];
    const quickNums = cfg.items.map((_, i) =>
      `<button class="quick-num-btn ${i === st.tvIdx ? "current" : ""}" type="button" data-action="tv-jump" data-idx="${i}">${i + 1}</button>`
    ).join("");

    els.main.innerHTML = `
      <div class="tv-grid">
        <div class="card">
          <div class="progress-bar-wrap">
            <span class="progress-pill">${cfg.title} — Câu ${st.tvIdx + 1}/${cfg.items.length}</span>
          </div>
          ${renderQuestionBody(tabKey, item, null, st.tvRevealed, "data-noop")}
          <div class="nav-row">
            <button class="btn btn-outline btn-large" type="button" data-action="tv-prev">← Câu trước</button>
            <button class="btn btn-primary btn-large" type="button" data-action="tv-reveal">
              ${st.tvRevealed ? "🙈 Ẩn đáp án" : "👁️ Lật đáp án (Space)"}
            </button>
            <button class="btn btn-outline btn-large" type="button" data-action="tv-next">Câu sau →</button>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">Giải thích &amp; Chọn nhanh</h3>
          ${st.tvRevealed ? `
            <div class="feedback-box ok">
              <div><strong>Đáp án đúng:</strong> <span class="kr">${cfg.getCorrectLabel(item)}</span></div>
              ${item.transcript ? `
                <div class="transcript-box">
                  <div class="kr"><strong>🎧 Từ đọc:</strong> ${item.transcript}</div>
                  ${item.translation ? `<div class="muted-text">Nghĩa: ${item.translation}</div>` : ""}
                </div>
              ` : ""}
              <div style="margin-top:0.4rem">${item.explanation}</div>
            </div>
          ` : `<div class="feedback-box">Bấm <strong>Lật đáp án</strong> hoặc nhấn phím <kbd>Space</kbd> để hiện đáp án và giải thích.</div>`}
          <div class="quick-grid">${quickNums}</div>
        </div>
      </div>
    `;
  }

  function renderStudentQuiz(tabKey, cfg, st) {
    if (st.finished) {
      const total = st.queue.length;
      let correctCount = 0;
      const wrongIndices = [];
      st.queue.forEach(qIdx => {
        const item = cfg.items[qIdx];
        if (cfg.isCorrect(item, st.answers[qIdx])) correctCount++;
        else wrongIndices.push(qIdx);
      });

      els.main.innerHTML = `
        <div class="card">
          <div class="score-card">
            <h2>Kết quả: ${cfg.title}</h2>
            <div class="score-big">${correctCount} / ${total} câu đúng</div>
            <p>${wrongIndices.length === 0 ? "🎉 Xuất sắc! Bạn đã trả lời đúng tất cả." : `Còn ${wrongIndices.length} câu chưa đúng, hãy bấm nút bên dưới để ôn lại nhé.`}</p>
            <div class="nav-row" style="justify-content:center">
              ${wrongIndices.length > 0 ? `<button class="btn btn-accent btn-large" type="button" data-action="retry-wrong">🔁 Chỉ làm lại các câu sai (${wrongIndices.length})</button>` : ""}
              <button class="btn btn-outline btn-large" type="button" data-action="retry-all">🔄 Làm lại tất cả</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const qIdx = st.queue[st.pos];
    const item = cfg.items[qIdx];
    const chosen = st.answers[qIdx];
    const hasChosen = chosen !== undefined;
    const isOk = hasChosen && cfg.isCorrect(item, chosen);

    els.main.innerHTML = `
      <div class="card">
        <div class="progress-bar-wrap">
          <span class="progress-pill">Câu ${st.pos + 1} / ${st.queue.length}</span>
          <span class="muted-text">${cfg.title}</span>
        </div>

        ${renderQuestionBody(tabKey, item, chosen, hasChosen, "data-student-choose", hasChosen)}

        ${hasChosen ? `
          <div class="feedback-box ${isOk ? "ok" : "err"}">
            <div><strong>${isOk ? "✅ Chính xác!" : "❌ Chưa đúng."}</strong> Đáp án: <span class="kr">${cfg.getCorrectLabel(item)}</span></div>
            ${item.transcript ? `
              <div class="transcript-box">
                <div class="kr"><strong>🎧 Từ đọc:</strong> ${item.transcript}</div>
                ${item.translation ? `<div class="muted-text">Nghĩa: ${item.translation}</div>` : ""}
              </div>
            ` : ""}
            <div style="margin-top:0.35rem">${item.explanation}</div>
          </div>
        ` : ""}

        <div class="nav-row">
          <button class="btn btn-outline btn-large" type="button" data-action="st-prev" ${st.pos === 0 ? "disabled" : ""}>← Trước</button>
          ${st.pos < st.queue.length - 1
            ? `<button class="btn btn-primary btn-large" type="button" data-action="st-next">Câu tiếp theo →</button>`
            : `<button class="btn btn-accent btn-large" type="button" data-action="st-finish">📊 Xem điểm tạm</button>`}
        </div>
      </div>
    `;
  }

  function renderVocabTab() {
    const st = state.vocab;
    const filtered = st.group === "all"
      ? LESSON_DATA.vocab
      : LESSON_DATA.vocab.filter(v => v.color === st.group);

    if (st.idx >= filtered.length) st.idx = 0;
    const item = filtered[st.idx];

    const blueCount = LESSON_DATA.vocab.filter(v => v.color === "blue").length;
    const greenCount = LESSON_DATA.vocab.filter(v => v.color === "green").length;
    const orangeCount = LESSON_DATA.vocab.filter(v => v.color === "orange").length;

    const filtersHtml = [
      { id: "all", label: `Tất cả (${LESSON_DATA.vocab.length})` },
      { id: "blue", label: `🔵 Chuẩn bị làm đồ gỗ (${blueCount})` },
      { id: "green", label: `🟢 Chà nhám & Sơn phủ (${greenCount})` },
      { id: "orange", label: `🟠 Từ vựng EPS bổ sung (${orangeCount})` }
    ].map(f => `<button class="filter-btn ${st.group === f.id ? "active" : ""}" type="button" data-action="vc-filter" data-group="${f.id}">${f.label}</button>`).join("");

    const quickList = filtered.map((v, i) =>
      `<button class="quick-num-btn ${i === st.idx ? "current" : ""}" type="button" data-action="vc-jump" data-idx="${i}">${i + 1}. ${v.kr}</button>`
    ).join("");

    els.main.innerHTML = `
      <div class="branch-filters">${filtersHtml}</div>
      <div class="tv-grid">
        <div class="card">
          <div class="progress-bar-wrap">
            <span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>
          </div>

          <div class="flashcard branch-${item.color}" data-action="vc-flip">
            <span class="branch-tag tag-${item.color}">${item.group}</span>
            <div>
              ${st.flipped
                ? `<div class="fc-word-main kr">${item.kr}</div>
                   <div class="fc-meaning" style="margin-top:0.5rem">${item.vi}</div>`
                : `<div class="fc-word-main">${item.vi}</div>
                   <div class="fc-tap-hint">👆 Chạm vào thẻ (hoặc Space) để xem tiếng Hàn &amp; phát âm</div>`
              }
            </div>
            <button class="btn btn-primary btn-large" type="button" data-action="play-audio-stop" data-src="${item.audio}">
              🔊 Nghe phát âm
            </button>
          </div>

          <div class="nav-row">
            <button class="btn btn-outline btn-large" type="button" data-action="vc-prev">← Thẻ trước</button>
            <button class="btn btn-primary btn-large" type="button" data-action="vc-flip">🔄 Lật thẻ</button>
            <button class="btn btn-outline btn-large" type="button" data-action="vc-next">Thẻ sau →</button>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">Danh sách từ vựng</h3>
          <div class="quick-grid" style="grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));">
            ${quickList}
          </div>
        </div>
      </div>
    `;
  }

  function renderGrammarTab() {
    const st = state.grammar;
    const filtered = st.branch === "all"
      ? LESSON_DATA.grammar
      : LESSON_DATA.grammar.filter(g => g.branch === st.branch);

    if (st.idx >= filtered.length) st.idx = 0;
    const item = filtered[st.idx];

    const filtersHtml = [
      { id: "all", label: `Tất cả (${LESSON_DATA.grammar.length})` },
      { id: "kkabwa", label: "🔵 Lo sợ / đề phòng -(으)ㄹ까 봐 (8)" },
      { id: "nyago", label: "🟢 Trích dẫn câu hỏi -느냐고/(으)냐고 하다 (7)" }
    ].map(f => `<button class="filter-btn ${st.branch === f.id ? "active" : ""}" type="button" data-action="gr-filter" data-branch="${f.id}">${f.label}</button>`).join("");

    const quickList = filtered.map((g, i) =>
      `<button class="quick-num-btn ${i === st.idx ? "current" : ""}" type="button" data-action="gr-jump" data-idx="${i}">Thẻ ${i + 1}</button>`
    ).join("");

    els.main.innerHTML = `
      <div class="grammar-rule-banner">
        💡 <strong>Phản xạ Bài 42:</strong> Lo sợ / đề phòng <span class="kr"><strong>-(으)ㄹ까 봐</strong></span> &nbsp;|&nbsp; Trích dẫn câu hỏi <span class="kr"><strong>-느냐고/(으)냐고 하다</strong></span>. Mặt trước ẩn quy tắc để tự suy nghĩ, bấm thẻ để lật đáp án.
      </div>
      <div class="branch-filters">${filtersHtml}</div>
      <div class="tv-grid">
        <div class="card">
          <div class="progress-bar-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">
            <span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>
            <button class="btn btn-outline btn-blind ${st.blindMode ? "active" : ""}" type="button" data-action="toggle-grammar-blind">${st.blindMode ? "👁 Hiện chữ gợi ý" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button>
          </div>

          <div class="flashcard branch-${item.branch === "kkabwa" ? "blue" : "green"}" data-action="gr-flip">
            <span class="branch-tag tag-${item.branch === "kkabwa" ? "blue" : "green"}">${item.branchLabel}</span>
            <div>
              ${st.flipped
                ? `<div class="fc-word-main kr">${item.answer}</div>
                   <div class="fc-phonetic">${item.note}</div>
                   <div class="fc-meaning" style="margin-top:0.45rem">${item.prompt}</div>`
                : st.blindMode ? `<div class="fc-word-main">🎧 Chỉ nghe audio</div><div class="fc-tap-hint">👆 Nghe rồi nói lại câu hoàn chỉnh, chạm thẻ (hoặc Space) để xem đáp án</div>` : `<div class="fc-word-main">${item.prompt}</div>
                   <div class="fc-tap-hint">👆 Chạm vào thẻ (hoặc Space) để xem câu tiếng Hàn</div>`
              }
            </div>
            <button class="btn btn-primary btn-large" type="button" data-action="play-audio-stop" data-src="${item.audio}">
              🔊 Nghe phát âm
            </button>
          </div>

          <div class="nav-row">
            <button class="btn btn-outline btn-large" type="button" data-action="gr-prev">← Thẻ trước</button>
            <button class="btn btn-primary btn-large" type="button" data-action="gr-flip">🔄 Lật thẻ</button>
            <button class="btn btn-outline btn-large" type="button" data-action="gr-next">Thẻ sau →</button>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">Danh sách câu phản xạ</h3>
          <div class="quick-grid">
            ${quickList}
          </div>
        </div>
      </div>
    `;
  }

  function renderSummaryTab() {
    const p1Rows = LESSON_DATA.listening.map(x => `
      <tr><td>${x.id}</td><td class="kr"><strong>${x.answer}</strong> (${x.translation})</td><td>${x.explanation}</td></tr>
    `).join("");

    const p2Rows = LESSON_DATA.vocab.map((x, idx) => `
      <tr><td>${idx + 1}</td><td class="kr"><strong>${x.kr}</strong></td><td>${x.vi}</td><td>${x.group}</td></tr>
    `).join("");

    const p3Rows = LESSON_DATA.grammar.map((x, idx) => `
      <tr><td>${idx + 1}</td><td class="kr">${x.prompt}</td><td class="kr"><strong>${x.answer}</strong><br/><span class="muted-text">${x.note}</span></td></tr>
    `).join("");

    const p4Rows = LESSON_DATA.particles.map(x => `
      <tr><td>${x.id}</td><td class="kr">${x.sentence} ${x.hintVi ? `<span class="badge-stem">${x.hintVi}</span>` : ""}</td><td class="kr"><strong>${x.answer}</strong></td><td>${x.explanation}</td></tr>
    `).join("");

    const p5Rows = LESSON_DATA.reading.map(x => `
      <tr><td>${x.id}</td><td class="kr"><strong>${x.options[x.correctIndex].replace(/<\/?u>/g, "")}</strong></td><td>${x.explanation}</td></tr>
    `).join("");

    els.main.innerHTML = `
      <div class="card">
        <div class="summary-header">
          <div>
            <h2 style="margin:0">Bảng Tổng Hợp Đáp Án Bài 42: <span class="kr">가구 제작</span></h2>
            <p class="muted-text" style="margin:0.25rem 0 0">Chiếu toàn màn hình TV để học viên chụp ảnh hoặc tải file PDF lưu về máy.</p>
          </div>
          <a class="btn btn-accent btn-large" href="${LESSON_DATA.meta.pdfPath}" download="Dap_an_Bai_42_EPS.pdf" target="_blank">
            📥 Tải Phiếu Đáp Án (PDF)
          </a>
        </div>

        <div class="summary-section">
          <h3>Phần 1: Luyện Nghe Dụng Cụ Mộc &amp; Quy Trình Sơn (12 câu)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>Câu</th><th>Đáp án đúng</th><th>Giải thích</th></tr></thead>
              <tbody>${p1Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 2: Đồ Gỗ, Sơn Phủ &amp; Từ Vựng EPS (${LESSON_DATA.vocab.length} thẻ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>STT</th><th>Tiếng Hàn</th><th>Nghĩa tiếng Việt</th><th>Nhóm</th></tr></thead>
              <tbody>${p2Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 3: Phản Xạ '-(으)ㄹ까 봐' &amp; '-느냐고/(으)냐고 하다' (${LESSON_DATA.grammar.length} thẻ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>STT</th><th>Gợi ý tiếng Việt</th><th>Câu tiếng Hàn &amp; Giải thích</th></tr></thead>
              <tbody>${p3Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 4: Bẫy Chia Đuôi '-을까 봐' vs '-ㄹ까 봐' (14 câu)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>Câu</th><th>Câu hỏi</th><th>Đáp án</th><th>Giải thích</th></tr></thead>
              <tbody>${p4Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 5: Thi Thử Đọc Hiểu EPS-TOPIK (8 câu)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>Câu</th><th>Đáp án đúng</th><th>Giải thích</th></tr></thead>
              <tbody>${p5Rows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================
  // 8. XỬ LÝ SỰ KIỆN & PHÍM TẮT TV
  // =========================================================
  els.tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      globalAudio.pause();
      globalAudio.currentTime = 0;
      state.activeTab = btn.dataset.tab;
      render();
    });
  });

  els.btnToggleMode.addEventListener("click", () => {
    state.mode = state.mode === "teacher" ? "student" : "teacher";
    applyMode();
    if (state.mode === "student" && state.mqttConnected) sendHeartbeat();
  });

  els.btnFontDec.addEventListener("click", () => { state.fontSize -= 1; applyFontSize(); });
  els.btnFontInc.addEventListener("click", () => { state.fontSize += 1; applyFontSize(); });

  els.btnOpenQr.addEventListener("click", openQrModal);
  els.btnCloseQr.addEventListener("click", () => els.qrModal.classList.add("hidden"));
  els.qrBackdrop.addEventListener("click", () => els.qrModal.classList.add("hidden"));
  els.btnSaveUrl.addEventListener("click", () => {
    const val = els.inputOnlineUrl.value.trim();
    if (val) {
      localStorage.setItem("bai42_online_url", val);
      const url = getStudentShareUrl();
      els.qrUrlPreview.textContent = url;
      QRGen.drawToCanvas(els.qrCanvas, url);
    }
  });

  els.btnSpinRoulette.addEventListener("click", spinRoulette);
  els.btnDismissCall.addEventListener("click", () => els.callOverlay.classList.add("hidden"));

  els.main.addEventListener("click", (e) => {
    const audioBtn = e.target.closest("[data-action='play-audio']");
    if (audioBtn) {
      playAudio(audioBtn.dataset.src);
      return;
    }

    const audioStopBtn = e.target.closest("[data-action='play-audio-stop']");
    if (audioStopBtn) {
      e.stopPropagation();
      playAudio(audioStopBtn.dataset.src);
      return;
    }

    // Học viên chọn đáp án
    const chooseBtn = e.target.closest("[data-student-choose]");
    if (chooseBtn && state.mode === "student") {
      const st = state[state.activeTab];
      const qIdx = st.queue[st.pos];
      const raw = chooseBtn.getAttribute("data-student-choose");
      st.answers[qIdx] = state.activeTab === "particles" ? raw : Number(raw);
      render();
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const tab = state.activeTab;

    if (tab === "vocab") {
      const st = state.vocab;
      const filtered = st.group === "all"
        ? LESSON_DATA.vocab
        : LESSON_DATA.vocab.filter(v => v.color === st.group);

      if (action === "vc-filter") { st.group = actionEl.dataset.group; st.idx = 0; st.flipped = false; }
      else if (action === "vc-jump") { st.idx = Number(actionEl.dataset.idx); st.flipped = false; }
      else if (action === "vc-flip") { st.flipped = !st.flipped; }
      else if (action === "vc-prev") { st.idx = (st.idx - 1 + filtered.length) % filtered.length; st.flipped = false; }
      else if (action === "vc-next") { st.idx = (st.idx + 1) % filtered.length; st.flipped = false; }
      render();
      return;
    }

    if (tab === "grammar") {
      const st = state.grammar;
      const filtered = st.branch === "all"
        ? LESSON_DATA.grammar
        : LESSON_DATA.grammar.filter(g => g.branch === st.branch);

      if (action === "gr-filter") { st.branch = actionEl.dataset.branch; st.idx = 0; st.flipped = false; }
      else if (action === "toggle-grammar-blind") { st.blindMode = !st.blindMode; }
      else if (action === "gr-jump") { st.idx = Number(actionEl.dataset.idx); st.flipped = false; }
      else if (action === "gr-flip") { st.flipped = !st.flipped; }
      else if (action === "gr-prev") { st.idx = (st.idx - 1 + filtered.length) % filtered.length; st.flipped = false; }
      else if (action === "gr-next") { st.idx = (st.idx + 1) % filtered.length; st.flipped = false; }
      render();
      return;
    }

    if (!["listening", "particles", "reading"].includes(tab)) return;
    const st = state[tab];
    const items = getQuizConfig(tab).items;

    if (action === "toggle-reading-helper") { state.reading.showHelper = !state.reading.showHelper; }
    else if (action === "toggle-listening-blind" && state.listening) { state.listening.blindMode = !state.listening.blindMode; }
    else if (action === "toggle-particle-rule") { state.particles.showRule = !state.particles.showRule; }
    else if (action === "tv-prev") { st.tvIdx = (st.tvIdx - 1 + items.length) % items.length; st.tvRevealed = false; state.reading.showHelper = false; }
    else if (action === "tv-next") { st.tvIdx = (st.tvIdx + 1) % items.length; st.tvRevealed = false; state.reading.showHelper = false; }
    else if (action === "tv-jump") { st.tvIdx = Number(actionEl.dataset.idx); st.tvRevealed = false; state.reading.showHelper = false; }
    else if (action === "tv-reveal") { st.tvRevealed = !st.tvRevealed; }
    else if (action === "st-prev" && st.pos > 0) { st.pos--; state.reading.showHelper = false; }
    else if (action === "st-next" && st.pos < st.queue.length - 1) { st.pos++; state.reading.showHelper = false; }
    else if (action === "st-finish") { st.finished = true; }
    else if (action === "retry-all") {
      st.queue = items.map((_, i) => i);
      st.answers = {};
      st.pos = 0;
      st.finished = false;
      state.reading.showHelper = false;
    } else if (action === "retry-wrong") {
      const cfg = getQuizConfig(tab);
      const wrong = st.queue.filter(qIdx => !cfg.isCorrect(items[qIdx], st.answers[qIdx]));
      wrong.forEach(qIdx => delete st.answers[qIdx]);
      st.queue = wrong;
      st.pos = 0;
      st.finished = false;
      state.reading.showHelper = false;
    }
    render();
  });

  // Phím tắt cho Giáo viên trên TV
  document.addEventListener("keydown", (e) => {
    if (state.mode !== "teacher") return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

    if (e.code === "Space") {
      e.preventDefault();
      if (state.activeTab === "vocab") {
        state.vocab.flipped = !state.vocab.flipped;
        render();
      } else if (state.activeTab === "grammar") {
        state.grammar.flipped = !state.grammar.flipped;
        render();
      } else if (["listening", "particles", "reading"].includes(state.activeTab)) {
        const st = state[state.activeTab];
        if (state.activeTab === "listening" && !st.tvRevealed) {
          playAudio(LESSON_DATA.listening[st.tvIdx].audio);
        }
        st.tvRevealed = !st.tvRevealed;
        render();
      }
    } else if (e.code === "ArrowRight") {
      if (state.activeTab === "vocab") {
        const filtered = state.vocab.group === "all"
          ? LESSON_DATA.vocab
          : LESSON_DATA.vocab.filter(v => v.color === state.vocab.group);
        state.vocab.idx = (state.vocab.idx + 1) % filtered.length;
        state.vocab.flipped = false;
        render();
      } else if (state.activeTab === "grammar") {
        const filtered = state.grammar.branch === "all"
          ? LESSON_DATA.grammar
          : LESSON_DATA.grammar.filter(g => g.branch === state.grammar.branch);
        state.grammar.idx = (state.grammar.idx + 1) % filtered.length;
        state.grammar.flipped = false;
        render();
      } else if (["listening", "particles", "reading"].includes(state.activeTab)) {
        const items = getQuizConfig(state.activeTab).items;
        const st = state[state.activeTab];
        st.tvIdx = (st.tvIdx + 1) % items.length;
        st.tvRevealed = false;
        state.reading.showHelper = false;
        render();
      }
    } else if (e.code === "ArrowLeft") {
      if (state.activeTab === "vocab") {
        const filtered = state.vocab.group === "all"
          ? LESSON_DATA.vocab
          : LESSON_DATA.vocab.filter(v => v.color === state.vocab.group);
        state.vocab.idx = (state.vocab.idx - 1 + filtered.length) % filtered.length;
        state.vocab.flipped = false;
        render();
      } else if (state.activeTab === "grammar") {
        const filtered = state.grammar.branch === "all"
          ? LESSON_DATA.grammar
          : LESSON_DATA.grammar.filter(g => g.branch === state.grammar.branch);
        state.grammar.idx = (state.grammar.idx - 1 + filtered.length) % filtered.length;
        state.grammar.flipped = false;
        render();
      } else if (["listening", "particles", "reading"].includes(state.activeTab)) {
        const items = getQuizConfig(state.activeTab).items;
        const st = state[state.activeTab];
        st.tvIdx = (st.tvIdx - 1 + items.length) % items.length;
        st.tvRevealed = false;
        state.reading.showHelper = false;
        render();
      }
    }
  });

  // Khởi chạy
  const speedBtns = document.querySelectorAll(".btn-speed");
  function syncSpeedButtons() {
    speedBtns.forEach(btn => btn.classList.toggle("active", Number(btn.dataset.speed) === state.audioSpeed));
  }
  speedBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.audioSpeed = Number(btn.dataset.speed) || 1.15;
      localStorage.setItem("bai42_audio_speed", String(state.audioSpeed));
      if (!globalAudio.paused) globalAudio.playbackRate = state.audioSpeed;
      syncSpeedButtons();
      render();
    });
  });
  syncSpeedButtons();
  applyFontSize();
  applyMode();
  initMqtt();
})();
