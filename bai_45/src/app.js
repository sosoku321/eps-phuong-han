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
    const raw = Number(localStorage.getItem("bai45_audio_speed"));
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
    let saved = localStorage.getItem("bai45_room_id");
    if (!saved) {
      saved = "lop-" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("bai45_room_id", saved);
    }
    return saved;
  }

  function getStudentDevice() {
    let saved = sessionStorage.getItem("bai45_student_device");
    if (saved) return JSON.parse(saved);
    const num = Math.floor(Math.random() * 50) + 1;
    const label = "Máy #" + String(num).padStart(2, "0");
    const dev = {
      id: "dev-" + Math.random().toString(36).slice(2, 9),
      label
    };
    sessionStorage.setItem("bai45_student_device", JSON.stringify(dev));
    return dev;
  }

  const state = {
    mode: initialMode,
    activeTab: "listening",
    fontSize: Number(localStorage.getItem("bai45_font_size")) || 18,
    audioSpeed: getSavedSpeed(),
    roomId: getRoomId(),
    studentDevice: getStudentDevice(),
    mqttClient: null,
    mqttConnected: false,
    offlineFallback: false,
    onlineDevices: new Map(),
    isSpinning: false,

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
    localStorage.setItem("bai45_font_size", String(state.fontSize));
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
      baseUrl = localStorage.getItem("bai45_online_url") || "https://sosoku321.github.io/eps-phuong-han/bai_45/";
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
      els.inputOnlineUrl.value = localStorage.getItem("bai45_online_url") || "";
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
    const clientId = "b45_" + Math.random().toString(36).slice(2, 10);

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
  // 6. SVG MINH HỌA 4 TRANH NÔNG NGHIỆP CHO TAB 5 CÂU 1 (TR. 164)
  // =========================================================
  function renderReadingSvg(svgType) {
    if (svgType === "mulch_film") {
      // ① Phủ bạt nilon đen trên luống đất (비닐을 덮고 있습니다)
      return `
        <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="hình 1">
          <rect x="4" y="4" width="232" height="152" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <!-- Soil ridge -->
          <path d="M 18 134 L 18 112 Q 40 94 110 92 L 222 92 L 222 134 Z" fill="#a16207" stroke="#713f12" stroke-width="2"/>
          <!-- Black plastic mulch sheet pulled across ridge -->
          <path d="M 28 118 L 118 96 L 210 118 L 210 132 L 28 132 Z" fill="#475569" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M 48 115 L 118 100 L 188 115" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
          <!-- Worker bending down -->
          <!-- Legs -->
          <path d="M 68 92 L 62 126" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
          <path d="M 80 92 L 88 124" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <!-- Torso leaning forward -->
          <path d="M 70 64 Q 88 54 110 66 L 104 92 L 68 90 Z" fill="#64748b" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
          <!-- Arm reaching down to film -->
          <path d="M 104 70 L 126 98" stroke="#fcd34d" stroke-width="7" stroke-linecap="round"/>
          <path d="M 104 70 L 120 88" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
          <circle cx="128" cy="100" r="5" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
          <!-- Head & cap -->
          <circle cx="114" cy="50" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
          <path d="M 101 48 Q 114 32 127 46 L 134 49 L 101 48 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>
          <circle cx="120" cy="51" r="1.6" fill="#0f172a"/>
          <!-- Roll of plastic film -->
          <ellipse cx="182" cy="102" rx="10" ry="14" fill="#334155" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="182" cy="102" rx="4" ry="6" fill="#cbd5e1"/>
        </svg>`;
    }

    if (svgType === "pick_chili") {
      // ② Đang hái ớt (고추를 따고 있습니다) — ĐÁP ÁN ĐÚNG
      return `
        <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="hình 2">
          <rect x="4" y="4" width="232" height="152" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <line x1="16" y1="136" x2="224" y2="136" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
          <!-- Basket of red chilies -->
          <path d="M 38 110 L 82 110 L 76 136 L 44 136 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M 44 110 Q 52 96 60 108 Q 68 96 76 110 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
          <circle cx="52" cy="106" r="3" fill="#dc2626"/>
          <circle cx="66" cy="105" r="3" fill="#dc2626"/>
          <!-- Worker crouching & picking chili -->
          <rect x="86" y="72" width="26" height="38" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
          <!-- Knees / pants -->
          <path d="M 88 106 L 78 128 L 106 128 L 112 108" fill="#1e293b" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Head & straw hat -->
          <circle cx="99" cy="54" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
          <ellipse cx="99" cy="43" rx="22" ry="6" fill="#facc15" stroke="#a16207" stroke-width="2"/>
          <path d="M 86 43 Q 99 28 112 43 Z" fill="#eab308" stroke="#a16207" stroke-width="1.8"/>
          <circle cx="105" cy="55" r="1.6" fill="#0f172a"/>
          <!-- Reaching arm -->
          <path d="M 108 78 L 146 68" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
          <circle cx="149" cy="67" r="5" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
          <!-- Chili plant with green leaves & bright red chili peppers -->
          <line x1="168" y1="136" x2="168" y2="42" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
          <line x1="168" y1="90" x2="146" y2="68" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="168" y1="84" x2="194" y2="66" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="168" y1="108" x2="192" y2="96" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Leaves -->
          <ellipse cx="168" cy="36" rx="16" ry="10" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>
          <ellipse cx="148" cy="58" rx="12" ry="7" fill="#22c55e" stroke="#14532d" stroke-width="1.6" transform="rotate(-25 148 58)"/>
          <ellipse cx="192" cy="58" rx="12" ry="7" fill="#22c55e" stroke="#14532d" stroke-width="1.6" transform="rotate(20 192 58)"/>
          <ellipse cx="190" cy="88" rx="11" ry="6" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
          <!-- Red chilies hanging -->
          <path d="M 152 68 Q 146 84 150 96 Q 156 88 156 68 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
          <path d="M 176 74 Q 178 90 174 102 Q 184 94 182 74 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
          <path d="M 192 66 Q 198 82 194 94 Q 188 86 188 66 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
          <path d="M 164 96 Q 158 112 162 124 Q 168 114 168 96 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1.8"/>
        </svg>`;
    }

    if (svgType === "pull_cabbage") {
      // ③ Đang nhổ cải thảo (배추를 뽑고 있습니다)
      return `
        <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="hình 3">
          <rect x="4" y="4" width="232" height="152" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <!-- Ground / field rows -->
          <rect x="16" y="122" width="208" height="22" rx="4" fill="#d6d3d1" stroke="#a8a29e" stroke-width="1.5"/>
          <line x1="16" y1="122" x2="224" y2="122" stroke="#78716c" stroke-width="2"/>
          <!-- Cabbage row on the right -->
          <g fill="#4ade80" stroke="#15803d" stroke-width="1.8">
            <ellipse cx="152" cy="118" rx="14" ry="12"/>
            <ellipse cx="182" cy="118" rx="14" ry="12"/>
            <ellipse cx="206" cy="120" rx="12" ry="10"/>
          </g>
          <!-- Worker standing & holding big napa cabbage -->
          <!-- Legs -->
          <rect x="78" y="96" width="12" height="32" rx="3" fill="#334155"/>
          <rect x="96" y="96" width="12" height="32" rx="3" fill="#334155"/>
          <!-- Body -->
          <rect x="72" y="60" width="42" height="40" rx="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>
          <!-- Head & cap -->
          <circle cx="93" cy="43" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
          <path d="M 80 39 Q 93 26 106 39 L 114 42 L 80 42 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.8"/>
          <circle cx="98" cy="44" r="1.6" fill="#0f172a"/>
          <!-- Arms holding cabbage -->
          <path d="M 76 70 L 66 90" stroke="#60a5fa" stroke-width="8" stroke-linecap="round"/>
          <path d="M 110 70 L 106 88" stroke="#60a5fa" stroke-width="8" stroke-linecap="round"/>
          <!-- Big napa cabbage (배추) pulled up -->
          <g transform="translate(86, 86)">
            <ellipse cx="0" cy="0" rx="22" ry="18" fill="#86efac" stroke="#14532d" stroke-width="2"/>
            <path d="M -12 -14 Q 0 -6 12 -14" fill="none" stroke="#dcfce7" stroke-width="3" stroke-linecap="round"/>
            <path d="M -8 -2 Q 0 10 8 -2" fill="none" stroke="#f0fdf4" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M -4 14 L -6 22 M 0 15 L 0 23 M 4 14 L 6 22" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
          </g>
        </svg>`;
    }

    if (svgType === "spray_pesticide") {
      // ④ Đang phun thuốc trừ sâu (농약을 뿌리고 있습니다)
      return `
        <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="hình 4">
          <rect x="4" y="4" width="232" height="152" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <!-- Field grass / crops -->
          <rect x="16" y="124" width="208" height="20" rx="4" fill="#a3e635" stroke="#4d7c0f" stroke-width="1.5"/>
          <!-- Worker with backpack sprayer -->
          <!-- Backpack tank -->
          <rect x="116" y="60" width="20" height="36" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <rect x="120" y="54" width="12" height="6" rx="2" fill="#ef4444"/>
          <!-- Legs -->
          <rect x="92" y="96" width="12" height="32" rx="3" fill="#334155"/>
          <rect x="110" y="96" width="12" height="32" rx="3" fill="#334155"/>
          <!-- Body -->
          <rect x="86" y="60" width="38" height="38" rx="8" fill="#a78bfa" stroke="#4c1d95" stroke-width="2"/>
          <!-- Head, hat & white mask -->
          <circle cx="105" cy="43" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
          <ellipse cx="105" cy="33" rx="20" ry="5" fill="#facc15" stroke="#a16207" stroke-width="2"/>
          <path d="M 93 33 Q 105 20 117 33 Z" fill="#eab308" stroke="#a16207" stroke-width="1.8"/>
          <rect x="94" y="45" width="18" height="9" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
          <!-- Arm holding sprayer wand -->
          <path d="M 90 74 L 68 88" stroke="#a78bfa" stroke-width="8" stroke-linecap="round"/>
          <!-- Sprayer hose & wand -->
          <path d="M 126 96 Q 116 112 92 102 L 66 88" fill="none" stroke="#1e293b" stroke-width="3"/>
          <line x1="68" y1="88" x2="36" y2="78" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Spray mist droplets -->
          <g fill="#38bdf8" opacity="0.85">
            <circle cx="30" cy="76" r="2.2"/>
            <circle cx="24" cy="70" r="2.5"/>
            <circle cx="22" cy="80" r="2.5"/>
            <circle cx="28" cy="86" r="2.2"/>
            <circle cx="18" cy="90" r="2"/>
            <circle cx="34" cy="94" r="2"/>
            <circle cx="24" cy="98" r="2.2"/>
            <circle cx="40" cy="100" r="1.8"/>
            <circle cx="30" cy="106" r="2"/>
          </g>
          <!-- Crop bushes -->
          <path d="M 20 124 Q 26 106 32 124 Q 40 104 48 124 Q 56 108 64 124" fill="none" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`;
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
        title: "Luyện Nghe Nông Cụ & Thao Tác Trồng Trọt",
        isCorrect: (item, val) => val === item.correctIndex,
        getCorrectLabel: (item) => `${item.answer} (${item.translation})`
      };
    }
    if (tabKey === "particles") {
      return {
        items: LESSON_DATA.particles,
        title: "Bẫy Chia Đuôi '-(으)ㄹ까 하다'",
        isCorrect: (item, val) => val === item.answer,
        getCorrectLabel: (item) => item.answer
      };
    }
    const numLabels = ["①", "②", "③", "④"];
    return {
      items: LESSON_DATA.reading,
      title: "Thi Thử Đọc Hiểu EPS-TOPIK",
      isCorrect: (item, val) => val === item.correctIndex,
      getCorrectLabel: (item) => `${numLabels[item.correctIndex]} ${item.options[item.correctIndex].replace(/<\/?u>/g, "")}`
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
        36347<div style="margin-bottom:0.75rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap"><span class="level-badge">${item.level}</span><button class="btn btn-outline btn-blind ${state.listening && state.listening.blindMode ? "active" : ""}" type="button" data-action="toggle-listening-blind">${state.listening && state.listening.blindMode ? "👁 Hiện chữ Hàn" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button></div>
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
              💡 <strong>Nhắc quy tắc:</strong> Động từ có <span class="kr"><strong>받침</strong></span> (trừ <span class="kr">ㄹ</span>) cộng <span class="kr"><strong>-을까 하다</strong></span> (<span class="kr">읽을까, 먹을까, 심을까, 뽑을까, 씻을까, 닫을까, 넣을까</span>) &nbsp;|&nbsp; Không có <span class="kr"><strong>받침</strong></span> hoặc <span class="kr"><strong>받침 ㄹ</strong></span> cộng <span class="kr"><strong>-ㄹ까 하다</strong></span> (<span class="kr">잘까, 열까, 딸까, 살까, 캘까, 벨까, 댈까</span>).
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

    // Tab 5: Reading
    if (item.optionSvgTypes && item.optionSvgTypes.length === 4) {
      const numLabels = ["①", "②", "③", "④"];
      const svgOptsHtml = item.optionSvgTypes.map((sType, idx) => {
        let cls = "svg-option-btn";
        if (showAnswer) {
          if (idx === item.correctIndex) cls += " correct";
          else if (chosenVal === idx) cls += " wrong";
        } else if (chosenVal === idx) {
          cls += " selected";
        }
        return `<button class="${cls}" type="button" ${onSelectAttr}="${idx}" ${disabledAttr}>
          <span class="svg-num-badge">${numLabels[idx]}</span>
          ${renderReadingSvg(sType)}
        </button>`;
      }).join("");

      return `
        <div class="reading-prompt kr">${item.prompt}</div>
        ${item.passage ? `<div class="reading-passage kr" style="text-align:center;font-size:1.35rem;font-weight:700">${item.passage}</div>` : ""}
        <div class="options-grid two-col">${svgOptsHtml}</div>
      `;
    }

    const numLabels = ["①", "②", "③", "④"];
    const optsHtml = item.options.map((opt, idx) => {
      let cls = "option-btn kr";
      if (showAnswer) {
        if (idx === item.correctIndex) cls += " correct";
        else if (chosenVal === idx) cls += " wrong";
      } else if (chosenVal === idx) {
        cls += " selected";
      }
      return `<button class="${cls}" type="button" ${onSelectAttr}="${idx}" ${disabledAttr}><span>${numLabels[idx]} ${opt}</span></button>`;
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
      { id: "blue", label: `🔵 Trồng trọt trên ruộng (${blueCount})` },
      { id: "green", label: `🟢 Trồng cây ăn quả (${greenCount})` },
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
      { id: "eulkkahada", label: "🔵 -(으)ㄹ까 하다 (8)" },
      { id: "jimalgo", label: "🟢 -지 말고 (7)" }
    ].map(f => `<button class="filter-btn ${st.branch === f.id ? "active" : ""}" type="button" data-action="gr-filter" data-branch="${f.id}">${f.label}</button>`).join("");

    const quickList = filtered.map((g, i) =>
      `<button class="quick-num-btn ${i === st.idx ? "current" : ""}" type="button" data-action="gr-jump" data-idx="${i}">Thẻ ${i + 1}</button>`
    ).join("");

    els.main.innerHTML = `
      <div class="grammar-rule-banner">
        💡 <strong>Phản xạ Bài 45:</strong> Dự định chưa chốt chắc <span class="kr"><strong>-(으)ㄹ까 하다</strong></span> &nbsp;|&nbsp; Đừng làm A mà hãy làm B <span class="kr"><strong>-지 말고</strong></span>. Mặt trước ẩn quy tắc để tự suy nghĩ, bấm thẻ để lật đáp án.
      </div>
      <div class="branch-filters">${filtersHtml}</div>
      <div class="tv-grid">
        <div class="card">
          <div class="progress-bar-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">
            <span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>
            <button class="btn btn-outline btn-blind ${st.blindMode ? "active" : ""}" type="button" data-action="toggle-grammar-blind">${st.blindMode ? "👁 Hiện chữ gợi ý" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button>
          </div>

          <div class="flashcard branch-${item.branch === "eulkkahada" ? "blue" : "green"}" data-action="gr-flip">
            <span class="branch-tag tag-${item.branch === "eulkkahada" ? "blue" : "green"}">${item.branchLabel}</span>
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
    const numLabels = ["①", "②", "③", "④"];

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
      <tr><td>${x.id}</td><td class="kr"><strong>${numLabels[x.correctIndex]} ${x.options[x.correctIndex].replace(/<\/?u>/g, "")}</strong></td><td>${x.explanation}</td></tr>
    `).join("");

    els.main.innerHTML = `
      <div class="card">
        <div class="summary-header">
          <div>
            <h2 style="margin:0">Bảng Tổng Hợp Đáp Án Bài 45: <span class="kr">농작물 재배</span></h2>
            <p class="muted-text" style="margin:0.25rem 0 0">Chiếu toàn màn hình TV để học viên chụp ảnh hoặc tải file PDF lưu về máy.</p>
          </div>
          <a class="btn btn-accent btn-large" href="${LESSON_DATA.meta.pdfPath}" download="Dap_an_Bai_45_EPS.pdf" target="_blank">
            📥 Tải Phiếu Đáp Án (PDF)
          </a>
        </div>

        <div class="summary-section">
          <h3>Phần 1: Luyện Nghe Nông Cụ &amp; Thao Tác Trồng Trọt (12 câu)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>Câu</th><th>Đáp án đúng</th><th>Giải thích</th></tr></thead>
              <tbody>${p1Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 2: Trồng Trọt, Vườn Quả &amp; Từ Vựng EPS (${LESSON_DATA.vocab.length} thẻ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>STT</th><th>Tiếng Hàn</th><th>Nghĩa tiếng Việt</th><th>Nhóm</th></tr></thead>
              <tbody>${p2Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 3: Phản Xạ '-(으)ㄹ까 하다' &amp; '-지 말고' (${LESSON_DATA.grammar.length} thẻ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>STT</th><th>Gợi ý tiếng Việt</th><th>Câu tiếng Hàn &amp; Giải thích</th></tr></thead>
              <tbody>${p3Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 4: Bẫy Chia Đuôi '-을까 하다' vs '-ㄹ까 하다' (14 câu)</h3>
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
      localStorage.setItem("bai45_online_url", val);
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
      localStorage.setItem("bai45_audio_speed", String(state.audioSpeed));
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
