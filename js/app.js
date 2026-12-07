/**
 * ============================================================================
 * BỘ ĐIỀU KHIỂN CHÍNH CỦA ỨNG DỤNG (STATE & INTERACTIONS)
 * ============================================================================
 */

window.FestiveApp = window.FestiveApp || {};

(function () {
  const CONFIG = window.FestiveApp.CONFIG;
  const Ornaments = window.FestiveApp.Ornaments;
  const WishService = window.FestiveApp.Storage.WishService;
  const Audio = window.FestiveApp.Audio;
  const Effects = window.FestiveApp.Effects;
  const Tree = window.FestiveApp.Tree;

  const state = {
    currentTheme: 'christmas',
    wishes: [],
    hasInitialSnapshot: false,
    isAdmin: false,
    selectedOrnamentId: null,
    highlightWishId: null,
    boardFilter: 'all',
    adminThemeFilter: 'all',
    adminPrivacyFilter: 'all',
    adminSearch: '',
    pendingDeleteId: null,
    pendingResetConfirm: false
  };

  // ==========================================================================
  // TIỆN ÍCH BẢO MẬT & ĐỊNH DẠNG
  // ==========================================================================
  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMultiline(text) {
    return escapeHtml(text).replace(/\r?\n/g, '<br>');
  }

  function formatDateVi(isoStr) {
    try {
      const d = new Date(isoStr);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (_) {
      return '';
    }
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    container.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      window.setTimeout(function () {
        el.remove();
      }, 260);
    }, 3200);
  }

  // ==========================================================================
  // QUẢN LÝ TRẠNG THÁI CHỦ ĐỀ & DỮ LIỆU
  // ==========================================================================
  function loadInitialPreferences() {
    try {
      const savedTheme = window.localStorage.getItem(CONFIG.THEME_STORAGE_KEY);
      if (savedTheme === 'tet' || savedTheme === 'christmas') {
        state.currentTheme = savedTheme;
      }
      state.isAdmin = window.sessionStorage.getItem(CONFIG.ADMIN_SESSION_KEY) === 'true';
    } catch (_) {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  }

  function renderStorageStatus(statusInfo) {
    const info = statusInfo || WishService.getStatusInfo();
    const badge = document.getElementById('storage-status-badge');
    const dot = document.getElementById('storage-status-dot');
    const textEl = document.getElementById('storage-status-text');
    const footerEl = document.getElementById('footer-storage-status');
    const seedBtn = document.getElementById('btn-reset-seed');

    if (badge && dot && textEl) {
      badge.title = info.detail;
      if (info.mode === 'firebase') {
        dot.className = 'status-dot-live';
        textEl.textContent = info.label;
      } else {
        dot.className = 'status-dot-demo';
        textEl.textContent = info.label;
      }
    }

    if (footerEl) {
      footerEl.textContent =
        info.mode === 'firebase'
          ? 'Cây Lời Chúc Lễ Hội • Đồng bộ trực tuyến thời gian thực qua Firebase Firestore'
          : 'Cây Lời Chúc Lễ Hội • ' + info.detail;
    }

    if (seedBtn && !state.pendingResetConfirm) {
      seedBtn.textContent =
        info.mode === 'firebase' ? '🌱 Nạp dữ liệu mẫu' : '↺ Khôi phục mẫu';
    }
  }

  function getCurrentThemeWishes() {
    return state.wishes.filter(function (w) {
      return w.theme === state.currentTheme;
    });
  }

  // ==========================================================================
  // RENDER GIAO DIỆN CHÍNH
  // ==========================================================================
  function renderThemeMeta() {
    const themeData = CONFIG.THEMES[state.currentTheme];
    document.body.setAttribute('data-theme', state.currentTheme);

    // Theme switcher pills
    document.querySelectorAll('[data-switch-theme]').forEach(function (btn) {
      const isMatch = btn.getAttribute('data-switch-theme') === state.currentTheme;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    document.getElementById('brand-icon').textContent = state.currentTheme === 'tet' ? '🏮' : '🎄';
    document.getElementById('brand-subtitle').textContent = themeData.title;
    document.getElementById('hero-badge').textContent = themeData.badge;
    document.getElementById('hero-title').textContent = themeData.title;
    document.getElementById('hero-subtitle').textContent = themeData.subtitle;
    document.getElementById('tree-caption').textContent = themeData.treeCaption;
    document.getElementById('side-decor-badge').textContent =
      (state.currentTheme === 'tet' ? '🍲 ' : '🔥 ') + themeData.sideDecorTitle;
    document.getElementById('board-title').textContent = themeData.boardTitle;
    document.getElementById('board-subtitle').textContent = themeData.boardSubtitle;

    renderAdminButtonState();
  }

  function renderAdminButtonState() {
    const btn = document.getElementById('btn-open-admin');
    const label = document.getElementById('admin-btn-label');
    if (!btn || !label) return;
    if (state.isAdmin) {
      label.textContent = 'Chủ Web (Đã mở)';
      btn.classList.add('border-emerald-300/60', 'bg-emerald-900/40', 'text-emerald-200');
    } else {
      label.textContent = 'Góc Chủ Web';
      btn.classList.remove('border-emerald-300/60', 'bg-emerald-900/40', 'text-emerald-200');
    }
  }

  function renderStats() {
    const themeWishes = getCurrentThemeWishes();
    const privateCount = themeWishes.filter(function (w) {
      return w.isPrivate;
    }).length;
    const publicCount = themeWishes.length - privateCount;

    document.getElementById('stats-total-count').textContent = String(themeWishes.length);
    document.getElementById('stats-public-count').textContent = String(publicCount);
    document.getElementById('stats-private-count').textContent = String(privateCount);
  }

  function renderTreeStage() {
    const visualEl = document.getElementById('tree-stage-visual');
    const ornamentsEl = document.getElementById('ornaments-layer');
    const themeWishes = getCurrentThemeWishes();

    Tree.renderScene(visualEl, state.currentTheme);
    Tree.renderOrnaments(ornamentsEl, themeWishes, {
      theme: state.currentTheme,
      isAdmin: state.isAdmin,
      highlightWishId: state.highlightWishId,
      onSelectWish: function (wish) {
        openReadModal(wish);
      }
    });

    // Bấm vào ngôi sao đỉnh cây (Giáng Sinh) để tạo hiệu ứng ánh sao
    const topper = visualEl.querySelector('[data-topper="true"]');
    if (topper) {
      topper.addEventListener('click', function (ev) {
        Effects.spawnSparkleBurst(ev.clientX, ev.clientY);
        Audio.playChime('open');
      });
    }
  }

  function renderWishesBoard() {
    const grid = document.getElementById('wishes-board-grid');
    if (!grid) return;

    // Cập nhật style nút filter
    document.querySelectorAll('.board-filter-btn').forEach(function (btn) {
      const active = btn.getAttribute('data-board-filter') === state.boardFilter;
      btn.classList.toggle('bg-yellow-400', active);
      btn.classList.toggle('text-slate-900', active);
      btn.classList.toggle('text-white/80', !active);
    });

    const filtered = getCurrentThemeWishes()
      .slice()
      .reverse()
      .filter(function (w) {
        if (state.boardFilter === 'public') return !w.isPrivate;
        if (state.boardFilter === 'private') return w.isPrivate;
        return true;
      });

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="col-span-full text-center py-10 text-white/70 text-sm">' +
        'Chưa có lời chúc nào trong mục này. Hãy là người đầu tiên gửi lời chúc lên cây nhé!' +
        '</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(function (wish) {
        const ornamentInfo = Ornaments.getInfo(wish.theme, wish.ornamentId);
        const lockedForVisitor = wish.isPrivate && !state.isAdmin;

        const badgeHtml = wish.isPrivate
          ? state.isAdmin
            ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35">🔓 Riêng tư (Đã mở)</span>'
            : '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/35">🔒 Riêng tư</span>'
          : '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-white/80">🌐 Công khai</span>';

        const previewHtml = lockedForVisitor
          ? '<p class="text-xs sm:text-sm italic text-amber-200/90 mt-2">🔒 Lời chúc bí mật dành riêng cho chủ nhân</p>'
          : '<p class="text-xs sm:text-sm text-white/85 mt-2 line-clamp-3 leading-relaxed">' +
            escapeHtml(wish.message) +
            '</p>';

        return (
          '<button type="button" class="wish-board-card" data-board-wish-id="' +
          escapeHtml(wish.id) +
          '">' +
          '<div class="flex items-start justify-between gap-2">' +
          '<div class="flex items-center gap-2.5 min-w-0">' +
          '<span class="w-10 h-10 shrink-0 rounded-xl bg-white/10 p-1 flex items-center justify-center">' +
          Ornaments.getSvg(wish.ornamentId, 'w-full h-full') +
          '</span>' +
          '<div class="min-w-0">' +
          '<div class="font-bold text-sm text-yellow-200 truncate">' +
          escapeHtml(wish.sender) +
          '</div>' +
          '<div class="text-[11px] text-white/60">' +
          escapeHtml(ornamentInfo.name) +
          (wish.createdAt ? ' • ' + formatDateVi(wish.createdAt) : '') +
          '</div>' +
          '</div>' +
          '</div>' +
          badgeHtml +
          '</div>' +
          previewHtml +
          '</button>'
        );
      })
      .join('');

    grid.querySelectorAll('[data-board-wish-id]').forEach(function (card) {
      card.addEventListener('click', function () {
        const id = card.getAttribute('data-board-wish-id');
        const target = state.wishes.find(function (w) {
          return w.id === id;
        });
        if (target) openReadModal(target);
      });
    });
  }

  function renderAll() {
    renderThemeMeta();
    renderStats();
    renderTreeStage();
    renderWishesBoard();
    if (!document.getElementById('modal-admin-panel').classList.contains('hidden')) {
      renderAdminPanel();
    }
  }

  // ==========================================================================
  // CHUYỂN ĐỔI CHẾ ĐỘ (GIÁNG SINH <-> TẾT)
  // ==========================================================================
  function switchTheme(nextTheme) {
    const normalized = nextTheme === 'tet' ? 'tet' : 'christmas';
    if (state.currentTheme === normalized) return;
    state.currentTheme = normalized;
    state.highlightWishId = null;
    try {
      window.localStorage.setItem(CONFIG.THEME_STORAGE_KEY, normalized);
    } catch (_) {}
    Effects.setTheme(normalized);
    Audio.setTheme(normalized);
    Audio.playChime('switch');
    renderAll();
  }

  // ==========================================================================
  // MODAL 1: TẠO LỜI CHÚC MỚI
  // ==========================================================================
  function renderCreateModalOptions() {
    const themeData = CONFIG.THEMES[state.currentTheme];
    document.getElementById('modal-create-title').textContent =
      '✨ ' + themeData.ctaText;
    document.getElementById('modal-create-subtitle').textContent =
      'Chọn một vật phẩm ' + themeData.label + ' để treo thông điệp của bạn lên cây';

    if (
      !state.selectedOrnamentId ||
      !themeData.ornaments.some(function (o) {
        return o.id === state.selectedOrnamentId;
      })
    ) {
      state.selectedOrnamentId = themeData.ornaments[0].id;
    }

    const picker = document.getElementById('ornament-picker-grid');
    picker.innerHTML = themeData.ornaments
      .map(function (item) {
        const selected = item.id === state.selectedOrnamentId;
        return (
          '<button type="button" class="ornament-picker-item' +
          (selected ? ' is-selected' : '') +
          '" data-pick-ornament="' +
          item.id +
          '" aria-pressed="' +
          (selected ? 'true' : 'false') +
          '">' +
          '<span class="w-10 h-10 flex items-center justify-center">' +
          Ornaments.getSvg(item.id, 'w-full h-full') +
          '</span>' +
          '<span class="text-[11px] font-semibold text-white/90 text-center leading-tight">' +
          escapeHtml(item.name) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    picker.querySelectorAll('[data-pick-ornament]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedOrnamentId = btn.getAttribute('data-pick-ornament');
        renderCreateModalOptions();
      });
    });

    // Gợi ý lời chúc nhanh
    const suggestionsEl = document.getElementById('quick-suggestions');
    suggestionsEl.innerHTML = themeData.suggestions
      .map(function (text, idx) {
        return (
          '<button type="button" data-suggestion-idx="' +
          idx +
          '" class="px-2.5 py-1 rounded-full bg-white/10 hover:bg-yellow-400/20 border border-white/15 text-[11px] text-yellow-100/90 transition">' +
          '💡 Gợi ý ' +
          (idx + 1) +
          '</button>'
        );
      })
      .join('');

    suggestionsEl.querySelectorAll('[data-suggestion-idx]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const idx = Number(chip.getAttribute('data-suggestion-idx'));
        const msgInput = document.getElementById('input-message');
        msgInput.value = themeData.suggestions[idx] || '';
        updateCharCount();
        msgInput.focus();
      });
    });
  }

  function updateCharCount() {
    const msgInput = document.getElementById('input-message');
    const counter = document.getElementById('message-char-count');
    if (msgInput && counter) {
      counter.textContent = msgInput.value.length + '/' + CONFIG.MAX_MESSAGE_LENGTH;
    }
  }

  function openCreateModal() {
    const modal = document.getElementById('modal-create');
    const form = document.getElementById('form-create-wish');
    const errorBox = document.getElementById('create-form-error');
    form.reset();
    errorBox.classList.add('hidden');
    errorBox.textContent = '';
    state.selectedOrnamentId = CONFIG.THEMES[state.currentTheme].ornaments[0].id;
    renderCreateModalOptions();
    updateCharCount();
    modal.classList.remove('hidden');
    window.setTimeout(function () {
      document.getElementById('input-sender').focus();
    }, 50);
  }

  function closeCreateModal() {
    document.getElementById('modal-create').classList.add('hidden');
  }

  async function handleCreateSubmit(ev) {
    ev.preventDefault();
    const senderInput = document.getElementById('input-sender');
    const messageInput = document.getElementById('input-message');
    const errorBox = document.getElementById('create-form-error');
    const submitBtn = document.getElementById('btn-submit-create');
    const privacyRadio = document.querySelector('input[name="wish-privacy"]:checked');

    const sender = senderInput.value.trim();
    const message = messageInput.value.trim();
    const isPrivate = privacyRadio ? privacyRadio.value === 'private' : false;

    if (!sender) {
      errorBox.textContent = 'Vui lòng nhập tên của bạn.';
      errorBox.classList.remove('hidden');
      senderInput.focus();
      return;
    }
    if (!message) {
      errorBox.textContent = 'Vui lòng nhập nội dung lời chúc.';
      errorBox.classList.remove('hidden');
      messageInput.focus();
      return;
    }

    errorBox.classList.add('hidden');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Đang treo lên cây...';
    }

    try {
      const created = await WishService.create({
        theme: state.currentTheme,
        sender: sender,
        message: message,
        ornamentId: state.selectedOrnamentId,
        isPrivate: isPrivate
      });

      state.highlightWishId = created.id;
      closeCreateModal();
      renderAll();

      // Hiệu ứng ăn mừng khi treo lời chúc mới
      const stageEl = document.getElementById('tree-stage');
      if (stageEl) {
        const rect = stageEl.getBoundingClientRect();
        Effects.spawnSparkleBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.42);
        stageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      Audio.playChime('hang');
      showToast(
        isPrivate
          ? '🔒 Đã treo lời chúc bí mật của "' + sender + '" lên cây!'
          : '✨ Đã treo lời chúc của "' + sender + '" lên cây!'
      );
    } catch (err) {
      console.error('[CreateWish] Lỗi lưu lời chúc:', err);
      errorBox.textContent =
        'Không thể gửi lời chúc lên máy chủ lúc này. Vui lòng kiểm tra kết nối hoặc Firestore Rules.';
      errorBox.classList.remove('hidden');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '🎀 Treo lên cây ngay';
      }
    }
  }

  // ==========================================================================
  // MODAL 2: ĐỌC THIỆP CHÚC MỪNG (CHẶN NỘI DUNG NẾU RIÊNG TƯ & CHƯA ĐĂNG NHẬP)
  // ==========================================================================
  function openReadModal(wish) {
    const modal = document.getElementById('modal-read');
    const container = document.getElementById('read-card-container');
    const themeData = CONFIG.THEMES[wish.theme] || CONFIG.THEMES.christmas;
    const ornamentInfo = Ornaments.getInfo(wish.theme, wish.ornamentId);

    Audio.playChime('open');

    // Nếu là lời chúc riêng tư và chưa đăng nhập Chủ Web: TUYỆT ĐỐI không render nội dung
    if (wish.isPrivate && !state.isAdmin) {
      container.innerHTML =
        '<div class="secret-card-sealed">' +
        '<div class="w-20 h-20 mx-auto mb-3 rounded-2xl bg-white/10 border border-yellow-300/40 p-2.5 flex items-center justify-center relative">' +
        Ornaments.getSvg(wish.ornamentId, 'w-full h-full') +
        '<span class="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center text-sm shadow">🔒</span>' +
        '</div>' +
        '<div class="text-xs uppercase tracking-widest text-amber-300/90 font-bold mb-2">' +
        escapeHtml(ornamentInfo.name) +
        ' • Gửi từ ' +
        escapeHtml(wish.sender) +
        '</div>' +
        '<h3 class="font-display text-2xl font-bold text-yellow-200 leading-snug">' +
        'Lời chúc bí mật dành riêng cho chủ nhân' +
        '</h3>' +
        '<p class="text-xs sm:text-sm text-white/75 mt-3 leading-relaxed">' +
        'Nội dung thông điệp này được khóa riêng tư. Chỉ chủ trang web sau khi đăng nhập mới có thể mở đọc.' +
        '</p>' +
        '<div class="mt-5 pt-4 border-t border-white/15 flex items-center justify-center gap-2.5">' +
        '<button type="button" id="btn-secret-to-admin" class="px-4 py-2 rounded-full text-xs font-bold bg-yellow-400 hover:bg-yellow-300 text-slate-900 transition">' +
        '🔑 Đăng nhập Chủ Web để mở' +
        '</button>' +
        '</div>' +
        '</div>';

      const jumpAdminBtn = document.getElementById('btn-secret-to-admin');
      if (jumpAdminBtn) {
        jumpAdminBtn.addEventListener('click', function () {
          closeReadModal();
          openAdminArea();
        });
      }
      modal.classList.remove('hidden');
      return;
    }

    // Hiển thị thiệp đầy đủ (Công khai hoặc Chủ Web đã mở khóa)
    const statusTag = wish.isPrivate
      ? '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">🔓 Riêng tư (Chủ Web đang xem)</span>'
      : '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">🌐 Công khai</span>';

    const adminQuickActions = state.isAdmin
      ? '<div class="mt-4 pt-3 border-t border-amber-900/15 flex flex-wrap items-center justify-center gap-2">' +
        '<button type="button" id="btn-card-toggle-privacy" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-900/10 hover:bg-amber-900/20 text-amber-950">' +
        (wish.isPrivate ? '🌐 Chuyển thành Công khai' : '🔒 Chuyển thành Riêng tư') +
        '</button>' +
        '<button type="button" id="btn-card-delete" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600/15 hover:bg-red-600/25 text-red-800">' +
        '🗑️ Xóa lời chúc' +
        '</button>' +
        '</div>'
      : '';

    container.innerHTML =
      '<div class="greeting-card-paper">' +
      '<div class="greeting-card-inner-frame text-center">' +
      '<div class="flex justify-center mb-2">' +
      statusTag +
      '</div>' +
      '<div class="w-16 h-16 mx-auto my-2">' +
      Ornaments.getSvg(wish.ornamentId, 'w-full h-full drop-shadow') +
      '</div>' +
      '<div class="text-xs font-semibold uppercase tracking-widest text-red-700/80">' +
      escapeHtml(themeData.cardTitle) +
      ' • ' +
      escapeHtml(ornamentInfo.name) +
      '</div>' +
      '<blockquote class="mt-4 mb-5 text-base sm:text-lg font-medium leading-relaxed text-slate-800 italic">' +
      '“' +
      formatMultiline(wish.message) +
      '”' +
      '</blockquote>' +
      '<div class="font-script text-2xl font-bold text-red-700">' +
      '— ' +
      escapeHtml(wish.sender) +
      ' —' +
      '</div>' +
      (wish.createdAt
        ? '<div class="text-[11px] text-slate-500 mt-1">' +
          formatDateVi(wish.createdAt) +
          '</div>'
        : '') +
      adminQuickActions +
      '</div>' +
      '</div>';

    if (state.isAdmin) {
      const toggleBtn = document.getElementById('btn-card-toggle-privacy');
      const deleteBtn = document.getElementById('btn-card-delete');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', async function () {
          toggleBtn.disabled = true;
          try {
            const updated = await WishService.togglePrivacy(wish.id, wish.isPrivate);
            if (updated) {
              const latest = Object.assign({}, wish, { isPrivate: updated.isPrivate });
              openReadModal(latest);
              showToast(
                updated.isPrivate
                  ? '🔒 Đã chuyển lời chúc sang Riêng tư.'
                  : '🌐 Đã chuyển lời chúc sang Công khai.'
              );
            }
          } catch (err) {
            console.error('[TogglePrivacy] Lỗi:', err);
            showToast('⚠️ Không thể cập nhật trạng thái trên máy chủ.');
            toggleBtn.disabled = false;
          }
        });
      }
      if (deleteBtn) {
        deleteBtn.addEventListener('click', async function () {
          if (deleteBtn.getAttribute('data-confirm') !== 'true') {
            deleteBtn.setAttribute('data-confirm', 'true');
            deleteBtn.textContent = '⚠️ Bấm lần nữa để xác nhận xóa';
            deleteBtn.classList.add('bg-red-600', 'text-white');
            return;
          }
          deleteBtn.disabled = true;
          try {
            await WishService.delete(wish.id);
            closeReadModal();
            showToast('🗑️ Đã xóa lời chúc.');
          } catch (err) {
            console.error('[DeleteWish] Lỗi:', err);
            showToast('⚠️ Không thể xóa lời chúc trên máy chủ.');
            deleteBtn.disabled = false;
          }
        });
      }
    }

    modal.classList.remove('hidden');
  }

  function closeReadModal() {
    document.getElementById('modal-read').classList.add('hidden');
  }

  // ==========================================================================
  // MODAL 3 & 4: GÓC CHỦ WEB (ĐĂNG NHẬP & QUẢN LÝ)
  // ==========================================================================
  function openAdminArea() {
    if (state.isAdmin) {
      openAdminPanel();
    } else {
      openAdminLoginModal();
    }
  }

  function openAdminLoginModal() {
    const modal = document.getElementById('modal-admin-login');
    const pwInput = document.getElementById('input-admin-password');
    const errBox = document.getElementById('admin-login-error');
    pwInput.value = '';
    pwInput.type = 'password';
    errBox.classList.add('hidden');
    errBox.textContent = '';
    modal.classList.remove('hidden');
    window.setTimeout(function () {
      pwInput.focus();
    }, 50);
  }

  function closeAdminLoginModal() {
    document.getElementById('modal-admin-login').classList.add('hidden');
  }

  function handleAdminLoginSubmit(ev) {
    ev.preventDefault();
    const pwInput = document.getElementById('input-admin-password');
    const errBox = document.getElementById('admin-login-error');
    const entered = pwInput.value;

    if (entered === CONFIG.ADMIN_PASSWORD) {
      state.isAdmin = true;
      try {
        window.sessionStorage.setItem(CONFIG.ADMIN_SESSION_KEY, 'true');
      } catch (_) {}
      Audio.playChime('unlock');
      closeAdminLoginModal();
      renderAll();
      openAdminPanel();
      showToast('🔓 Chào mừng Chủ Web! Toàn bộ lời chúc riêng tư đã được mở khóa.');
    } else {
      errBox.textContent = 'Mật khẩu chưa đúng! Vui lòng kiểm tra lại (mặc định: 123456).';
      errBox.classList.remove('hidden');
      pwInput.classList.remove('shake-error');
      void pwInput.offsetWidth;
      pwInput.classList.add('shake-error');
      pwInput.select();
    }
  }

  function openAdminPanel() {
    state.pendingDeleteId = null;
    state.pendingResetConfirm = false;
    const resetBtn = document.getElementById('btn-reset-seed');
    if (resetBtn) {
      resetBtn.textContent =
        WishService.getMode() === 'firebase' ? '🌱 Nạp dữ liệu mẫu' : '↺ Khôi phục mẫu';
    }
    renderAdminPanel();
    document.getElementById('modal-admin-panel').classList.remove('hidden');
  }

  function closeAdminPanel() {
    document.getElementById('modal-admin-panel').classList.add('hidden');
  }

  function logoutAdmin() {
    state.isAdmin = false;
    state.pendingDeleteId = null;
    try {
      window.sessionStorage.removeItem(CONFIG.ADMIN_SESSION_KEY);
    } catch (_) {}
    closeAdminPanel();
    renderAll();
    showToast('Đã đăng xuất Góc Chủ Web. Lời chúc riêng tư đã được khóa lại.');
  }

  function renderAdminPanel() {
    const all = state.wishes;
    const privateCount = all.filter(function (w) {
      return w.isPrivate;
    }).length;
    document.getElementById('admin-stat-total').textContent = String(all.length);
    document.getElementById('admin-stat-public').textContent = String(all.length - privateCount);
    document.getElementById('admin-stat-private').textContent = String(privateCount);

    const query = state.adminSearch.trim().toLowerCase();
    const list = all
      .slice()
      .reverse()
      .filter(function (w) {
        if (state.adminThemeFilter !== 'all' && w.theme !== state.adminThemeFilter) {
          return false;
        }
        if (state.adminPrivacyFilter === 'private' && !w.isPrivate) return false;
        if (state.adminPrivacyFilter === 'public' && w.isPrivate) return false;
        if (query) {
          const hay = (w.sender + ' ' + w.message).toLowerCase();
          if (hay.indexOf(query) === -1) return false;
        }
        return true;
      });

    const container = document.getElementById('admin-wishes-list');
    if (list.length === 0) {
      container.innerHTML =
        '<div class="text-center py-8 text-sm text-white/65">Không tìm thấy lời chúc nào phù hợp bộ lọc.</div>';
      return;
    }

    container.innerHTML = list
      .map(function (w) {
        const themeLabel = w.theme === 'tet' ? '🏮 Tết' : '🎄 Noel';
        const ornamentInfo = Ornaments.getInfo(w.theme, w.ornamentId);
        const isConfirmingDelete = state.pendingDeleteId === w.id;

        const statusBadge = w.isPrivate
          ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/40">🔒 Riêng tư</span>'
          : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">🌐 Công khai</span>';

        const deleteControlHtml = isConfirmingDelete
          ? '<div class="flex items-center gap-1.5">' +
            '<button type="button" data-admin-confirm-delete="' +
            escapeHtml(w.id) +
            '" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-500 text-white">Xác nhận xóa</button>' +
            '<button type="button" data-admin-cancel-delete="' +
            escapeHtml(w.id) +
            '" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white">Hủy</button>' +
            '</div>'
          : '<button type="button" data-admin-delete="' +
            escapeHtml(w.id) +
            '" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/35 text-rose-200">🗑️ Xóa</button>';

        return (
          '<div class="rounded-2xl bg-black/30 border border-white/15 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">' +
          '<div class="flex items-start gap-3 min-w-0 flex-1">' +
          '<span class="w-11 h-11 rounded-xl bg-white/10 p-1.5 shrink-0 flex items-center justify-center">' +
          Ornaments.getSvg(w.ornamentId, 'w-full h-full') +
          '</span>' +
          '<div class="min-w-0 flex-1">' +
          '<div class="flex flex-wrap items-center gap-2">' +
          '<strong class="text-sm text-yellow-200">' +
          escapeHtml(w.sender) +
          '</strong>' +
          '<span class="px-2 py-0.5 rounded-full text-[11px] bg-white/10 text-white/80">' +
          themeLabel +
          ' • ' +
          escapeHtml(ornamentInfo.name) +
          '</span>' +
          statusBadge +
          '</div>' +
          '<p class="text-xs sm:text-sm text-white/90 mt-2 leading-relaxed break-words">' +
          formatMultiline(w.message) +
          '</p>' +
          '</div>' +
          '</div>' +
          '<div class="flex flex-wrap sm:flex-col items-end gap-2 shrink-0">' +
          '<button type="button" data-admin-toggle="' +
          escapeHtml(w.id) +
          '" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-yellow-400/15 hover:bg-yellow-400/25 border border-yellow-300/35 text-yellow-200">' +
          (w.isPrivate ? '🌐 Chuyển Công khai' : '🔒 Đặt Riêng tư') +
          '</button>' +
          deleteControlHtml +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    // Gắn sự kiện cho các nút trong danh sách quản trị
    container.querySelectorAll('[data-admin-toggle]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const id = btn.getAttribute('data-admin-toggle');
        const target = state.wishes.find(function (item) {
          return item.id === id;
        });
        btn.disabled = true;
        try {
          const updated = await WishService.togglePrivacy(
            id,
            target ? target.isPrivate : undefined
          );
          if (updated) {
            const senderName = target ? target.sender : '';
            showToast(
              updated.isPrivate
                ? '🔒 Đã chuyển lời chúc của "' + senderName + '" sang Riêng tư.'
                : '🌐 Đã chuyển lời chúc của "' + senderName + '" sang Công khai.'
            );
          }
        } catch (err) {
          console.error('[AdminToggle] Lỗi:', err);
          showToast('⚠️ Không thể cập nhật trạng thái lời chúc.');
          btn.disabled = false;
        }
      });
    });

    container.querySelectorAll('[data-admin-delete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pendingDeleteId = btn.getAttribute('data-admin-delete');
        renderAdminPanel();
      });
    });

    container.querySelectorAll('[data-admin-cancel-delete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pendingDeleteId = null;
        renderAdminPanel();
      });
    });

    container.querySelectorAll('[data-admin-confirm-delete]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const id = btn.getAttribute('data-admin-confirm-delete');
        btn.disabled = true;
        try {
          await WishService.delete(id);
          state.pendingDeleteId = null;
          showToast('🗑️ Đã xóa lời chúc khỏi hệ thống.');
        } catch (err) {
          console.error('[AdminDelete] Lỗi:', err);
          showToast('⚠️ Không thể xóa lời chúc trên máy chủ.');
          btn.disabled = false;
        }
      });
    });
  }

  // ==========================================================================
  // ĐĂNG KÝ SỰ KIỆN & KHỞI TẠO
  // ==========================================================================
  function bindEvents() {
    // Chuyển đổi theme
    document.querySelectorAll('[data-switch-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTheme(btn.getAttribute('data-switch-theme'));
      });
    });

    // Bật / tắt nhạc nền
    const musicBtn = document.getElementById('btn-music');
    musicBtn.addEventListener('click', function () {
      const isOn = Audio.toggle();
      musicBtn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      document.getElementById('music-icon').textContent = isOn ? '🔊' : '🔇';
      document.getElementById('music-label').textContent = isOn ? 'Nhạc: Bật' : 'Nhạc: Tắt';
      showToast(isOn ? '🎵 Đã bật nhạc nền lễ hội.' : '🔇 Đã tắt nhạc nền.');
    });

    // Mở / đóng Modal tạo lời chúc
    document.getElementById('btn-open-create').addEventListener('click', openCreateModal);
    document.getElementById('btn-hero-create').addEventListener('click', openCreateModal);
    document.getElementById('btn-close-create').addEventListener('click', closeCreateModal);
    document.getElementById('btn-cancel-create').addEventListener('click', closeCreateModal);
    document.getElementById('input-message').addEventListener('input', updateCharCount);
    document.getElementById('form-create-wish').addEventListener('submit', handleCreateSubmit);

    // Bộ lọc bảng lời chúc
    document.querySelectorAll('.board-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.boardFilter = btn.getAttribute('data-board-filter');
        renderWishesBoard();
      });
    });

    // Modal đọc thiệp
    document.getElementById('btn-close-read').addEventListener('click', closeReadModal);

    // Góc Chủ Web
    document.getElementById('btn-open-admin').addEventListener('click', openAdminArea);
    document.getElementById('btn-close-admin-login').addEventListener('click', closeAdminLoginModal);
    document.getElementById('form-admin-login').addEventListener('submit', handleAdminLoginSubmit);
    document.getElementById('btn-toggle-password').addEventListener('click', function () {
      const pw = document.getElementById('input-admin-password');
      pw.type = pw.type === 'password' ? 'text' : 'password';
    });

    // Bảng điều khiển Admin
    document.getElementById('btn-close-admin-panel').addEventListener('click', closeAdminPanel);
    document.getElementById('btn-admin-logout').addEventListener('click', logoutAdmin);
    document.getElementById('btn-reset-seed').addEventListener('click', async function () {
      const btn = document.getElementById('btn-reset-seed');
      if (!state.pendingResetConfirm) {
        state.pendingResetConfirm = true;
        btn.textContent = '⚠️ Bấm lại để xác nhận';
        return;
      }
      state.pendingResetConfirm = false;
      btn.disabled = true;
      try {
        await WishService.seedSampleData();
        showToast(
          WishService.getMode() === 'firebase'
            ? '🌱 Đã nạp 16 lời chúc mẫu lên Firebase Firestore.'
            : '↺ Đã khôi phục danh sách lời chúc mẫu ban đầu.'
        );
      } catch (err) {
        console.error('[SeedSample] Lỗi:', err);
        showToast('⚠️ Không thể nạp dữ liệu mẫu lên Firestore.');
      } finally {
        btn.disabled = false;
        btn.textContent =
          WishService.getMode() === 'firebase' ? '🌱 Nạp dữ liệu mẫu' : '↺ Khôi phục mẫu';
      }
    });

    document.getElementById('admin-filter-theme').addEventListener('change', function (e) {
      state.adminThemeFilter = e.target.value;
      renderAdminPanel();
    });
    document.getElementById('admin-filter-privacy').addEventListener('change', function (e) {
      state.adminPrivacyFilter = e.target.value;
      renderAdminPanel();
    });
    document.getElementById('admin-search-input').addEventListener('input', function (e) {
      state.adminSearch = e.target.value;
      renderAdminPanel();
    });

    // Đóng modal khi bấm ra nền tối hoặc bấm ESC
    ['modal-create', 'modal-read', 'modal-admin-login', 'modal-admin-panel'].forEach(function (id) {
      const el = document.getElementById(id);
      el.addEventListener('click', function (ev) {
        if (ev.target === el) {
          el.classList.add('hidden');
        }
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        closeCreateModal();
        closeReadModal();
        closeAdminLoginModal();
        closeAdminPanel();
      }
    });

    // Bấm vào khoảng trời trống để bắn pháo hoa / ánh sao nhẹ
    document.getElementById('festive-stage').addEventListener('click', function (ev) {
      if (
        ev.target.closest('button') ||
        ev.target.closest('a') ||
        ev.target.closest('.tree-topper-star')
      ) {
        return;
      }
      if (state.currentTheme === 'tet') {
        Effects.spawnFireworkAt(ev.clientX, ev.clientY);
      } else {
        Effects.spawnSparkleBurst(ev.clientX, ev.clientY);
      }
    });
  }

  async function init() {
    loadInitialPreferences();
    Effects.init(document.getElementById('effects-canvas'), state.currentTheme);
    Audio.setTheme(state.currentTheme);
    bindEvents();
    renderThemeMeta();

    const status = await WishService.init();
    renderStorageStatus(status);

    WishService.subscribe(
      function (items) {
        const previousCount = state.wishes.length;
        state.wishes = items;
        renderAll();

        // Khi đang dùng Firebase trực tuyến, thông báo nhẹ nếu có người khác vừa gửi lời chúc mới
        if (
          state.hasInitialSnapshot &&
          WishService.getMode() === 'firebase' &&
          items.length > previousCount &&
          !state.highlightWishId
        ) {
          showToast('✨ Có lời chúc mới vừa được treo lên cây!');
        }
        state.hasInitialSnapshot = true;
      },
      async function (err) {
        const fallbackStatus = await WishService.switchToDemoFallback(
          err && err.message ? err.message : 'Mất kết nối'
        );
        renderStorageStatus(fallbackStatus);
        showToast('⚠️ Mất kết nối Firebase, đã chuyển sang Chế độ Demo tạm thời.');
      }
    );
  }

  document.addEventListener('DOMContentLoaded', init);
})();
