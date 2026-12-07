/**
 * ============================================================================
 * BỘ PHÁT NHẠC NỀN LỄ HỘI & HIỆU ỨNG ÂM THANH (WEB AUDIO API)
 * ============================================================================
 * Không phụ thuộc file MP3 bên ngoài (tránh lỗi 404/CORS khi mở offline).
 * Mặc định tắt tiếng khi tải trang và chỉ phát khi người dùng nhấn bật nhạc.
 */

window.FestiveApp = window.FestiveApp || {};

(function () {
  // Bảng tần số nốt nhạc (Hz)
  const NOTE = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0
  };

  // Giai điệu hộp nhạc Giáng Sinh (Jingle Bells motif)
  const CHRISTMAS_MELODY = [
    [NOTE.E5, 0.32], [NOTE.E5, 0.32], [NOTE.E5, 0.62],
    [NOTE.E5, 0.32], [NOTE.E5, 0.32], [NOTE.E5, 0.62],
    [NOTE.E5, 0.32], [NOTE.G5, 0.32], [NOTE.C5, 0.44], [NOTE.D5, 0.24], [NOTE.E5, 0.9],
    [NOTE.F5, 0.32], [NOTE.F5, 0.32], [NOTE.F5, 0.42], [NOTE.F5, 0.24],
    [NOTE.F5, 0.32], [NOTE.E5, 0.32], [NOTE.E5, 0.32], [NOTE.E5, 0.24],
    [NOTE.E5, 0.32], [NOTE.D5, 0.32], [NOTE.D5, 0.32], [NOTE.E5, 0.32], [NOTE.D5, 0.52], [NOTE.G5, 0.68]
  ];

  // Giai điệu ngũ cung mùa xuân rộn ràng cho Tết Nguyên Đán
  const TET_MELODY = [
    [NOTE.G4, 0.28], [NOTE.A4, 0.28], [NOTE.C5, 0.42], [NOTE.D5, 0.28], [NOTE.E5, 0.52],
    [NOTE.D5, 0.28], [NOTE.C5, 0.28], [NOTE.A4, 0.38], [NOTE.G4, 0.48],
    [NOTE.C5, 0.28], [NOTE.D5, 0.28], [NOTE.E5, 0.42], [NOTE.G5, 0.42], [NOTE.E5, 0.56],
    [NOTE.D5, 0.28], [NOTE.E5, 0.28], [NOTE.C5, 0.38], [NOTE.A4, 0.28], [NOTE.G4, 0.62],
    [NOTE.A4, 0.28], [NOTE.C5, 0.28], [NOTE.D5, 0.38], [NOTE.E5, 0.28], [NOTE.G5, 0.56],
    [NOTE.E5, 0.28], [NOTE.D5, 0.28], [NOTE.C5, 0.72]
  ];

  let ctx = null;
  let masterGain = null;
  let enabled = false;
  let currentTheme = 'christmas';
  let stepIndex = 0;
  let timerId = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.14;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playNote(freq, duration) {
    if (!enabled || !ctx || !masterGain || !freq) return;
    const now = ctx.currentTime;

    // Âm sắc celesta / hộp nhạc êm dịu
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.65, now + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 1.45, 0.35));

    osc1.connect(noteGain);
    osc2.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration * 1.6);
    osc2.stop(now + duration * 1.6);
  }

  function scheduleNext() {
    if (!enabled) return;
    const melody = currentTheme === 'tet' ? TET_MELODY : CHRISTMAS_MELODY;
    const pair = melody[stepIndex % melody.length];
    stepIndex = (stepIndex + 1) % melody.length;

    playNote(pair[0], pair[1]);
    timerId = window.setTimeout(scheduleNext, pair[1] * 1000);
  }

  function startLoop() {
    stopLoop();
    if (!ensureContext()) return;
    stepIndex = 0;
    scheduleNext();
  }

  function stopLoop() {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) {
      startLoop();
    } else {
      stopLoop();
    }
    return enabled;
  }

  function setTheme(theme) {
    const next = theme === 'tet' ? 'tet' : 'christmas';
    if (currentTheme === next) return;
    currentTheme = next;
    if (enabled) {
      startLoop();
    }
  }

  function playChime(type) {
    if (!enabled) return;
    if (!ensureContext()) return;
    const presets = {
      open: [NOTE.C5, NOTE.E5, NOTE.G5],
      hang: [NOTE.E5, NOTE.G5, NOTE.C5 * 2],
      unlock: [NOTE.G4, NOTE.B4, NOTE.D5, NOTE.G5],
      switch: [NOTE.D5, NOTE.A5]
    };
    const seq = presets[type] || presets.open;
    seq.forEach(function (f, i) {
      window.setTimeout(function () {
        playNote(f, 0.22);
      }, i * 70);
    });
  }

  function isEnabled() {
    return enabled;
  }

  window.FestiveApp.Audio = {
    toggle: toggle,
    setTheme: setTheme,
    playChime: playChime,
    isEnabled: isEnabled
  };
})();
