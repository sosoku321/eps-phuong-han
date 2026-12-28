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
    const raw = Number(localStorage.getItem("bai14_audio_speed"));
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
    let saved = localStorage.getItem("bai14_room_id");
    if (!saved) {
      saved = "lop-" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("bai14_room_id", saved);
    }
    return saved;
  }

  function getStudentDevice() {
    let saved = sessionStorage.getItem("bai14_student_device");
    if (saved) return JSON.parse(saved);
    const num = Math.floor(Math.random() * 50) + 1;
    const label = "Máy #" + String(num).padStart(2, "0");
    const dev = {
      id: "dev-" + Math.random().toString(36).slice(2, 9),
      label
    };
    sessionStorage.setItem("bai14_student_device", JSON.stringify(dev));
    return dev;
  }

  const state = {
    mode: initialMode,
    activeTab: "listening",
    fontSize: Number(localStorage.getItem("bai14_font_size")) || 18,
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
    particles: { tvIdx: 0, tvRevealed: false, queue: null, pos: 0, answers: {}, finished: false },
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
    localStorage.setItem("bai14_font_size", String(state.fontSize));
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
      baseUrl = localStorage.getItem("bai14_online_url") || "https://sosoku321.github.io/eps-phuong-han/bai_14/";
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
      els.inputOnlineUrl.value = localStorage.getItem("bai14_online_url") || "";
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
    const clientId = "agy2_" + Math.random().toString(36).slice(2, 10);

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
  // 6. RENDER 6 TAB CHỨC NĂNG
  // =========================================================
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
        title: "Luyện Nghe Vị Trí, Phương Hướng & Di Chuyển",
        isCorrect: (item, val) => val === item.correctIndex,
        getCorrectLabel: (item) => `${item.answer} (${item.translation})`
      };
    }
    if (tabKey === "particles") {
      return {
        items: LESSON_DATA.particles,
        title: "Bẫy Tiểu Từ Chỉ Hướng '으로' vs '로'",
        isCorrect: (item, val) => val === item.answer,
        getCorrectLabel: (item) => item.answer
      };
    }
    return {
      items: LESSON_DATA.reading,
      title: "Thi Thử Đọc Hiểu EPS-TOPIK",
      isCorrect: (item, val) => val === item.correctIndex,
      getCorrectLabel: (item) => item.options[item.correctIndex]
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
        24919<div style="margin-bottom:0.75rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap"><span class="level-badge">${item.level}</span><button class="btn btn-outline btn-blind ${state.listening && state.listening.blindMode ? "active" : ""}" type="button" data-action="toggle-listening-blind">${state.listening && state.listening.blindMode ? "👁 Hiện chữ Hàn" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button></div>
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
        }
        return `<button class="${cls}" type="button" ${onSelectAttr}="${opt}" ${disabledAttr}>${opt}</button>`;
      }).join("");

      return `
        <div class="grammar-rule-banner" style="margin-bottom:0.85rem">
          💡 <strong>Quy tắc <span class="kr">으로</span> vs <span class="kr">로</span> (chỉ hướng):</strong> Danh từ có <span class="kr">받침</span> (trừ <span class="kr">ㄹ</span>) dùng <strong><span class="kr">으로</span></strong> (<span class="kr">오른쪽으로</span>, <span class="kr">5층으로</span>) &nbsp;|&nbsp; Không có <span class="kr">받침</span> hoặc có <span class="kr">받침 ㄹ</span> dùng <strong><span class="kr">로</span></strong> (<span class="kr">사무실로</span>, <span class="kr">서울로</span>, <span class="kr">교실로</span>, <span class="kr">아래로</span>).
        </div>
        <div class="question-box">
          <div class="kr">${item.sentence}</div>
          ${item.hintVi ? `<div class="muted-text" style="font-size:0.95rem;margin-top:0.35rem;font-weight:400">(${item.hintVi})</div>` : ""}
        </div>
        <div class="options-grid two-col">${optsHtml}</div>
      `;
    }

    // Reading CBT — Cách A cho câu 1 (lưới 2×2 ô tranh lớn bấm trực tiếp)
    if (item.svgType === "directions_q1") {
      const cards = [
        { num: "①", caption: "S ở trong nhà · đi vào" },
        { num: "②", caption: "S ở dưới · đi xuống" },
        { num: "③", caption: "S ở trên · đi lên" },
        { num: "④", caption: "S ngoài nhà · đi vào" }
      ];
      const imgOptsHtml = cards.map((c, idx) => {
        let cls = "img-option-btn";
        if (showAnswer) {
          if (idx === item.correctIndex) cls += " correct";
          else if (chosenVal === idx) cls += " wrong";
        }
        return `
          <button class="${cls}" type="button" ${onSelectAttr}="${idx}" ${disabledAttr} aria-label="${c.num} ${c.caption}">
            <span class="img-option-num">${c.num}</span>
            ${renderDirectionsQ1Svg(idx)}
            <span class="img-option-caption">${c.caption}</span>
          </button>
        `;
      }).join("");

      return `
        <div class="reading-prompt kr">${item.prompt}</div>
        ${item.box ? `<div class="question-box kr" style="white-space:pre-line;text-align:center;font-size:1.55rem;font-weight:800">${item.box}</div>` : ""}
        <div class="img-options-grid">${imgOptsHtml}</div>
      `;
    }

    const optsHtml = item.options.map((opt, idx) => {
      let cls = "option-btn kr";
      if (showAnswer) {
        if (idx === item.correctIndex) cls += " correct";
        else if (chosenVal === idx) cls += " wrong";
      }
      return `<button class="${cls}" type="button" ${onSelectAttr}="${idx}" ${disabledAttr}>${opt}</button>`;
    }).join("");

    const helperHtml = (item.vocab || item.translation) ? `
      <div class="reading-helper">
        <button class="btn btn-outline" type="button" data-action="toggle-reading-helper">
          ${state.reading.showHelper ? "🙈 Ẩn từ vựng &amp; dịch nghĩa" : "📖 Xem từ vựng &amp; dịch nghĩa đoạn văn"}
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
                <strong>📝 Dịch nghĩa đoạn văn:</strong><br/>${item.translation}
              </div>
            ` : ""}
          </div>
        ` : ""}
      </div>
    ` : "";

    return `
      <div class="reading-prompt kr">${item.prompt}</div>
      ${item.svgType ? renderReadingSvg(item.svgType) : ""}
      ${item.box ? `<div class="question-box kr" style="white-space:pre-line">${item.box}</div>` : ""}
      ${item.passage ? `<div class="reading-passage kr">${item.passage}</div>` : ""}
      ${helperHtml}
      <div class="options-grid">${optsHtml}</div>
    `;
  }

  function renderDirectionsQ1Svg(idx) {
    const markerId = `arrQ1_${idx}`;
    const defs = `
      <defs>
        <marker id="${markerId}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/>
        </marker>
      </defs>`;
    if (idx === 0) {
      // ① S trong nhà, người đi vào trong
      return `
        <svg viewBox="0 0 180 118" style="width:100%;max-width:210px;height:auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <path d="M22 46 L72 12 L122 46 L122 108 L22 108 Z" fill="#dbeafe" stroke="#475569" stroke-width="2.5"/>
          <rect x="112" y="56" width="14" height="52" fill="#94a3b8"/>
          <text x="38" y="64" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#1e40af">S</text>
          <circle cx="44" cy="79" r="7" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.2"/>
          <line x1="44" y1="86" x2="44" y2="105" stroke="#1e40af" stroke-width="3.8" stroke-linecap="round"/>
          <circle cx="154" cy="68" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>
          <line x1="154" y1="75" x2="154" y2="100" stroke="#dc2626" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="143" y1="82" x2="92" y2="82" stroke="#dc2626" stroke-width="4" marker-end="url(#${markerId})"/>
        </svg>`;
    }
    if (idx === 1) {
      // ② S dưới cầu thang, người đi xuống về phía S
      return `
        <svg viewBox="0 0 180 118" style="width:100%;max-width:210px;height:auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <path d="M16 108 L54 108 L54 90 L80 90 L80 72 L106 72 L106 54 L132 54 L132 36 L166 36 L166 108 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.2"/>
          <text x="24" y="62" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#1e40af">S</text>
          <circle cx="30" cy="77" r="7" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.2"/>
          <line x1="30" y1="84" x2="30" y2="104" stroke="#1e40af" stroke-width="3.8" stroke-linecap="round"/>
          <circle cx="144" cy="20" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>
          <line x1="144" y1="27" x2="144" y2="44" stroke="#dc2626" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="128" y1="34" x2="66" y2="80" stroke="#dc2626" stroke-width="4.2" marker-end="url(#${markerId})"/>
        </svg>`;
    }
    if (idx === 2) {
      // ③ S trên cầu thang, người đi lên về phía S
      return `
        <svg viewBox="0 0 180 118" style="width:100%;max-width:210px;height:auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <path d="M16 108 L54 108 L54 90 L80 90 L80 72 L106 72 L106 54 L132 54 L132 36 L166 36 L166 108 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.2"/>
          <text x="150" y="20" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#1e40af">S</text>
          <circle cx="136" cy="20" r="7" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.2"/>
          <line x1="136" y1="27" x2="136" y2="42" stroke="#1e40af" stroke-width="3.8" stroke-linecap="round"/>
          <circle cx="42" cy="70" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>
          <line x1="42" y1="77" x2="42" y2="96" stroke="#dc2626" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="56" y1="78" x2="118" y2="34" stroke="#dc2626" stroke-width="4.2" marker-end="url(#${markerId})"/>
        </svg>`;
    }
    // ④ S ngoài nhà, người đi vào nhà
    return `
      <svg viewBox="0 0 180 118" style="width:100%;max-width:210px;height:auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${defs}
        <path d="M14 46 L60 12 L106 46 L106 108 L14 108 Z" fill="#dbeafe" stroke="#475569" stroke-width="2.5"/>
        <rect x="96" y="56" width="14" height="52" fill="#94a3b8"/>
        <text x="152" y="58" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#1e40af">S</text>
        <circle cx="158" cy="73" r="7" fill="#bfdbfe" stroke="#1e40af" stroke-width="2.2"/>
        <line x1="158" y1="80" x2="158" y2="103" stroke="#1e40af" stroke-width="3.8" stroke-linecap="round"/>
        <circle cx="128" cy="73" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="128" y1="80" x2="128" y2="103" stroke="#dc2626" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="120" y1="82" x2="72" y2="82" stroke="#dc2626" stroke-width="4" marker-end="url(#${markerId})"/>
      </svg>`;
  }

  function renderReadingSvg(svgType) {
    if (svgType === "directions_q2") {
      return `
        <div class="question-box" style="display:flex;justify-content:center;align-items:center;padding:0.9rem">
          <svg width="100%" viewBox="0 0 640 165" style="max-width:640px;height:auto" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4 biển chỉ hướng: 1 Lên, 2 Trái, 3 Phải, 4 Xuống">
            <!-- Khung 1: ↑ -->
            <rect x="8" y="8" width="146" height="149" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="18" y="29" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e293b">①</text>
            <circle cx="81" cy="78" r="42" fill="#1d4ed8"/>
            <path d="M81 104 L81 56 M81 56 L64 73 M81 56 L98 73" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="81" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#475569">Đi lên (↑)</text>

            <!-- Khung 2: ← -->
            <rect x="167" y="8" width="146" height="149" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="177" y="29" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e293b">②</text>
            <circle cx="240" cy="78" r="42" fill="#1d4ed8"/>
            <path d="M266 78 L218 78 M218 78 L235 61 M218 78 L235 95" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="240" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#475569">Sang trái (←)</text>

            <!-- Khung 3: → -->
            <rect x="326" y="8" width="146" height="149" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="336" y="29" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e293b">③</text>
            <circle cx="399" cy="78" r="42" fill="#1d4ed8"/>
            <path d="M373 78 L421 78 M421 78 L404 61 M421 78 L404 95" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="399" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#475569">Sang phải (→)</text>

            <!-- Khung 4: ↓ -->
            <rect x="485" y="8" width="146" height="149" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="495" y="29" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e293b">④</text>
            <circle cx="558" cy="78" r="42" fill="#1d4ed8"/>
            <path d="M558 52 L558 100 M558 100 L541 83 M558 100 L575 83" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="558" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#475569">Đi xuống (↓)</text>
          </svg>
        </div>
      `;
    }
    return "";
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
      : LESSON_DATA.vocab.filter(v => v.group === st.group);

    if (st.idx >= filtered.length) st.idx = 0;
    const item = filtered[st.idx];

    const blueCount = LESSON_DATA.vocab.filter(v => v.group === "blue").length;
    const greenCount = LESSON_DATA.vocab.filter(v => v.group === "green").length;
    const orangeCount = LESSON_DATA.vocab.filter(v => v.group === "orange").length;

    const filtersHtml = [
      { id: "all", label: `Tất cả (${LESSON_DATA.vocab.length})` },
      { id: "blue", label: `🔵 Vị trí & Phương hướng (${blueCount})` },
      { id: "green", label: `🟢 Di chuyển & Đường phố (${greenCount})` },
      { id: "orange", label: `🟠 Từ vựng EPS bổ sung (${orangeCount})` }
    ].map(f => `<button class="filter-btn ${st.group === f.id ? "active" : ""}" type="button" data-action="vc-filter" data-group="${f.id}">${f.label}</button>`).join("");

    const quickList = filtered.map((v, i) =>
      `<button class="quick-num-btn ${i === st.idx ? "current" : ""}" type="button" data-action="vc-jump" data-idx="${i}">${i + 1}. ${v.korean}</button>`
    ).join("");

    els.main.innerHTML = `
      <div class="branch-filters">${filtersHtml}</div>
      <div class="tv-grid">
        <div class="card">
          <div class="progress-bar-wrap">
            <span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>
          </div>

          <div class="flashcard branch-${item.group}" data-action="vc-flip">
            <span class="branch-tag tag-${item.group}">${item.groupLabel}</span>
            <div>
              ${st.flipped
                ? `<div class="fc-word-main kr">${item.korean}</div>
                   <div class="fc-meaning" style="margin-top:0.5rem">${item.meaning}</div>`
                : `<div class="fc-word-main">${item.meaning}</div>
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
      { id: "direction", label: "🔵 Chỉ hướng (으)로" },
      { id: "command", label: "🟢 Chỉ dẫn -(으)세요" },
      { id: "polite", label: "🟠 Hỏi đường lịch sự" }
    ].map(f => `<button class="filter-btn ${st.branch === f.id ? "active" : ""}" type="button" data-action="gr-filter" data-branch="${f.id}">${f.label}</button>`).join("");

    const quickList = filtered.map((g, i) =>
      `<button class="quick-num-btn ${i === st.idx ? "current" : ""}" type="button" data-action="gr-jump" data-idx="${i}">Thẻ ${i + 1}</button>`
    ).join("");

    els.main.innerHTML = `
      <div class="grammar-rule-banner">
        💡 <strong>Phản xạ Bài 14:</strong> Chỉ hướng <span class="kr"><strong>(으)로</strong></span> (lưu ý <span class="kr">받침 ㄹ → 로</span>) &nbsp;|&nbsp; Chỉ dẫn lịch sự <span class="kr"><strong>-(으)세요</strong></span> (lưu ý gốc <span class="kr">ㄹ</span> bỏ <span class="kr">ㄹ</span>)
      </div>
      <div class="branch-filters">${filtersHtml}</div>
      <div class="tv-grid">
        <div class="card">
          <div class="progress-bar-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">
            <span class="progress-pill">Thẻ ${st.idx + 1} / ${filtered.length}</span>
            <button class="btn btn-outline btn-blind ${st.blindMode ? "active" : ""}" type="button" data-action="toggle-grammar-blind">${st.blindMode ? "👁 Hiện chữ gợi ý" : "🙈 Ẩn mặt chữ, chỉ nghe"}</button>
          </div>

          <div class="flashcard branch-${item.branchColor}" data-action="gr-flip">
            <span class="branch-tag tag-${item.branchColor}">${item.branchLabel}</span>
            <div>
              ${st.flipped
                ? `<div class="fc-word-main kr">${item.korean}</div>
                   <div class="fc-phonetic">${item.note}</div>
                   <div class="fc-meaning" style="margin-top:0.45rem">${item.promptVi}</div>`
                : st.blindMode ? `<div class="fc-word-main">🎧 Chỉ nghe audio</div><div class="fc-tap-hint">👆 Nghe rồi nói lại câu hoàn chỉnh, chạm thẻ (hoặc Space) để xem đáp án</div>` : `<div class="fc-word-main">${item.promptVi}</div>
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
      <tr><td>${idx + 1}</td><td class="kr"><strong>${x.korean}</strong></td><td>${x.meaning}</td><td>${x.groupLabel}</td></tr>
    `).join("");

    const p3Rows = LESSON_DATA.grammar.map((x, idx) => `
      <tr><td>${idx + 1}</td><td class="kr">${x.promptVi}</td><td class="kr"><strong>${x.korean}</strong><br/><span class="muted-text">${x.note}</span></td></tr>
    `).join("");

    const p4Rows = LESSON_DATA.particles.map(x => `
      <tr><td>${x.id}</td><td class="kr">${x.sentence} ${x.hintVi ? `<span class="muted-text" style="font-family:Arial,sans-serif">(${x.hintVi})</span>` : ""}</td><td class="kr"><strong>${x.answer}</strong></td><td>${x.explanation}</td></tr>
    `).join("");

    const p5Rows = LESSON_DATA.reading.map(x => `
      <tr><td>${x.id}</td><td class="kr"><strong>${x.options[x.correctIndex]}</strong></td><td>${x.explanation}</td></tr>
    `).join("");

    els.main.innerHTML = `
      <div class="card">
        <div class="summary-header">
          <div>
            <h2 style="margin:0">Bảng Tổng Hợp Đáp Án Bài 14: <span class="kr">길 찾기</span></h2>
            <p class="muted-text" style="margin:0.25rem 0 0">Chiếu toàn màn hình TV để học viên chụp ảnh hoặc tải file PDF lưu về máy.</p>
          </div>
          <a class="btn btn-accent btn-large" href="${LESSON_DATA.meta.pdfPath}" download="Dap_an_Bai_14_EPS.pdf" target="_blank">
            📥 Tải Phiếu Đáp Án (PDF)
          </a>
        </div>

        <div class="summary-section">
          <h3>Phần 1: Luyện Nghe Vị Trí, Phương Hướng &amp; Di Chuyển (12 câu)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>Câu</th><th>Đáp án đúng</th><th>Giải thích</th></tr></thead>
              <tbody>${p1Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 2: Từ Vựng Vị Trí, Di Chuyển &amp; EPS (${LESSON_DATA.vocab.length} thẻ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>STT</th><th>Tiếng Hàn</th><th>Nghĩa tiếng Việt</th><th>Nhóm</th></tr></thead>
              <tbody>${p2Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 3: Phản Xạ '(으)로' &amp; '-(으)세요' (${LESSON_DATA.grammar.length} thẻ)</h3>
          <div class="table-wrap">
            <table class="ans-table">
              <thead><tr><th>STT</th><th>Gợi ý tiếng Việt</th><th>Câu tiếng Hàn &amp; Giải thích</th></tr></thead>
              <tbody>${p3Rows}</tbody>
            </table>
          </div>
        </div>

        <div class="summary-section">
          <h3>Phần 4: Bẫy Tiểu Từ Chỉ Hướng '으로' vs '로' (14 câu)</h3>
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
  // 7. XỬ LÝ SỰ KIỆN & PHÍM TẮT TV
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
      localStorage.setItem("bai14_online_url", val);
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
        : LESSON_DATA.vocab.filter(v => v.group === st.group);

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
    else if (action === "tv-prev") { st.tvIdx = (st.tvIdx - 1 + items.length) % items.length; st.tvRevealed = false; }
    else if (action === "tv-next") { st.tvIdx = (st.tvIdx + 1) % items.length; st.tvRevealed = false; }
    else if (action === "tv-jump") { st.tvIdx = Number(actionEl.dataset.idx); st.tvRevealed = false; }
    else if (action === "tv-reveal") { st.tvRevealed = !st.tvRevealed; }
    else if (action === "st-prev" && st.pos > 0) { st.pos--; }
    else if (action === "st-next" && st.pos < st.queue.length - 1) { st.pos++; }
    else if (action === "st-finish") { st.finished = true; }
    else if (action === "retry-all") {
      st.queue = items.map((_, i) => i);
      st.answers = {};
      st.pos = 0;
      st.finished = false;
    } else if (action === "retry-wrong") {
      const cfg = getQuizConfig(tab);
      const wrong = st.queue.filter(qIdx => !cfg.isCorrect(items[qIdx], st.answers[qIdx]));
      wrong.forEach(qIdx => delete st.answers[qIdx]);
      st.queue = wrong;
      st.pos = 0;
      st.finished = false;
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
          : LESSON_DATA.vocab.filter(v => v.group === state.vocab.group);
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
        render();
      }
    } else if (e.code === "ArrowLeft") {
      if (state.activeTab === "vocab") {
        const filtered = state.vocab.group === "all"
          ? LESSON_DATA.vocab
          : LESSON_DATA.vocab.filter(v => v.group === state.vocab.group);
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
      localStorage.setItem("bai14_audio_speed", String(state.audioSpeed));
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

