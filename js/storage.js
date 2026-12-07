/**
 * ============================================================================
 * TẦNG LƯU TRỮ DỮ LIỆU THỜI GIAN THỰC (FIREBASE FIRESTORE + CHẾ ĐỘ DEMO)
 * ============================================================================
 * - Khi `firebase-config.js` đã điền mã hợp lệ: tự động nạp Firebase Web SDK
 *   v11+ (modular ESM qua CDN chính thức) và đồng bộ thời gian thực `onSnapshot`.
 * - Khi chưa cấu hình Firebase (hoặc mất kết nối): tự động chuyển sang
 *   `DemoFallbackAdapter` với 16 lời chúc mẫu để trang web luôn hiển thị đẹp mắt.
 */

window.FestiveApp = window.FestiveApp || {};

(function () {
  // Dữ liệu mẫu phong phú (8 lời chúc Giáng Sinh + 8 lời chúc Tết)
  // Mỗi chế độ gồm 6 lời chúc Công khai và 2 lời chúc Riêng tư để trải nghiệm ngay.
  const SEED_WISHES = [
    // --- GIÁNG SINH (8 mẫu) ---
    {
      id: 'seed_xmas_1',
      theme: 'christmas',
      sender: 'Minh Anh',
      message:
        'Chúc gia đình nhỏ của chúng ta một mùa Giáng Sinh thật ấm áp, quây quần bên ánh đèn lấp lánh và ngập tràn tiếng cười hạnh phúc!',
      ornamentId: 'bauble',
      isPrivate: false,
      createdAt: '2026-12-20T09:15:00.000Z'
    },
    {
      id: 'seed_xmas_2',
      theme: 'christmas',
      sender: 'Tuấn Kiệt',
      message:
        'Noel an lành nhé cả nhà ơi! Mong năm mới sắp tới ai cũng thật nhiều sức khỏe, công việc thuận buồm xuôi gió.',
      ornamentId: 'star',
      isPrivate: false,
      createdAt: '2026-12-20T11:30:00.000Z'
    },
    {
      id: 'seed_xmas_3',
      theme: 'christmas',
      sender: 'Thảo Vy',
      message:
        'Gửi chiếc tất đỏ may mắn lên cây thông: chúc cho những dự định ấp ủ suốt cả năm qua sẽ nở hoa thật rực rỡ!',
      ornamentId: 'stocking',
      isPrivate: false,
      createdAt: '2026-12-21T08:45:00.000Z'
    },
    {
      id: 'seed_xmas_4',
      theme: 'christmas',
      sender: 'Gia Bảo',
      message:
        'Chúc team mình mùa lễ hội thật chill, deadline bay biến hết để đón năm mới bùng nổ năng lượng tích cực!',
      ornamentId: 'gift',
      isPrivate: false,
      createdAt: '2026-12-21T14:20:00.000Z'
    },
    {
      id: 'seed_xmas_5',
      theme: 'christmas',
      sender: 'Lan Phương',
      message:
        'Ngọt ngào như cây kẹo gậy mùa đông: chúc mọi người luôn giữ được sự lạc quan và niềm vui nhỏ bé mỗi ngày.',
      ornamentId: 'candycane',
      isPrivate: false,
      createdAt: '2026-12-22T10:10:00.000Z'
    },
    {
      id: 'seed_xmas_6',
      theme: 'christmas',
      sender: 'Hoàng Nam',
      message:
        'Chuông vàng ngân vang báo hiệu mùa an lành! Chúc bạn đọc được lời chúc này sẽ gặp một bất ngờ siêu dễ thương trong tuần này.',
      ornamentId: 'bell',
      isPrivate: false,
      createdAt: '2026-12-22T16:05:00.000Z'
    },
    {
      id: 'seed_xmas_7',
      theme: 'christmas',
      sender: 'Người Thầm Lặng',
      message:
        'Cảm ơn chủ nhân trang web vì đã luôn đồng hành và lắng nghe mình suốt một năm đầy biến động. Chúc cậu Giáng Sinh thật bình yên!',
      ornamentId: 'reindeer',
      isPrivate: true,
      createdAt: '2026-12-23T19:40:00.000Z'
    },
    {
      id: 'seed_xmas_8',
      theme: 'christmas',
      sender: 'Bí Mật Mùa Đông',
      message:
        'Điều ước bí mật năm nay: mong tụi mình sẽ có một chuyến đi thật xa cùng nhau vào đầu xuân tới. Đọc xong nhớ mỉm cười nhé!',
      ornamentId: 'snowman',
      isPrivate: true,
      createdAt: '2026-12-24T20:00:00.000Z'
    },

    // --- TẾT NGUYÊN ĐÁN (8 mẫu) ---
    {
      id: 'seed_tet_1',
      theme: 'tet',
      sender: 'Khánh Linh',
      message:
        'Chúc Mừng Năm Mới! Kính chúc ông bà, cha mẹ và toàn thể gia đình An Khang Thịnh Vượng, Sức Khỏe Dồi Dào, Vạn Sự Như Ý!',
      ornamentId: 'lixi',
      isPrivate: false,
      createdAt: '2026-01-25T08:00:00.000Z'
    },
    {
      id: 'seed_tet_2',
      theme: 'tet',
      sender: 'Quốc Hưng',
      message:
        'Xuân về bên nồi bánh chưng đỏ lửa, chúc mọi người một năm mới bình an, sum vầy và ngập tràn tài lộc!',
      ornamentId: 'banhchung',
      isPrivate: false,
      createdAt: '2026-01-25T10:15:00.000Z'
    },
    {
      id: 'seed_tet_3',
      theme: 'tet',
      sender: 'Ngọc Hân',
      message:
        'Gửi câu đối đỏ thắm cầu chúc một năm mới học tập tấn tới, sự nghiệp thăng hoa, đi đâu cũng gặp quý nhân phù trợ.',
      ornamentId: 'caudoi',
      isPrivate: false,
      createdAt: '2026-01-26T09:30:00.000Z'
    },
    {
      id: 'seed_tet_4',
      theme: 'tet',
      sender: 'Đức Minh',
      message:
        'Tấn tài tấn lộc, mã đáo thành công! Treo thỏi vàng lên cây mai cầu cho năm mới làm ăn phát đạt, rủng rỉnh cả năm.',
      ornamentId: 'goldbar',
      isPrivate: false,
      createdAt: '2026-01-26T13:45:00.000Z'
    },
    {
      id: 'seed_tet_5',
      theme: 'tet',
      sender: 'Mai Chi',
      message:
        'Ánh đèn lồng rực rỡ thắp sáng niềm tin năm mới. Chúc cho tất cả chúng ta luôn mạnh mẽ, hạnh phúc và rạng rỡ như hoa đào ngày xuân.',
      ornamentId: 'lantern',
      isPrivate: false,
      createdAt: '2026-01-27T11:00:00.000Z'
    },
    {
      id: 'seed_tet_6',
      theme: 'tet',
      sender: 'Thành Đạt',
      message:
        'Bánh tét thơm lừng, dưa hấu đỏ thắm! Chúc năm mới trong ấm ngoài êm, mọi khó khăn đều hóa nhẹ tựa mây bay.',
      ornamentId: 'banhtet',
      isPrivate: false,
      createdAt: '2026-01-27T17:20:00.000Z'
    },
    {
      id: 'seed_tet_7',
      theme: 'tet',
      sender: 'Cháu Gái Nhỏ',
      message:
        'Năm mới con chúc riêng chủ nhà luôn giữ vững ngọn lửa đam mê, bớt thức khuya và có thật nhiều khoảnh khắc thảnh thơi bên gia đình.',
      ornamentId: 'blossom',
      isPrivate: true,
      createdAt: '2026-01-28T15:10:00.000Z'
    },
    {
      id: 'seed_tet_8',
      theme: 'tet',
      sender: 'Tri Kỷ Đầu Xuân',
      message:
        'Lời chúc riêng tư dành tặng bạn: cảm ơn vì năm qua đã luôn chân thành. Mong năm mới hai đứa mình vẫn mãi giữ tình bạn đẹp này!',
      ornamentId: 'watermelon',
      isPrivate: true,
      createdAt: '2026-01-28T21:00:00.000Z'
    }
  ];

  function cloneSeed() {
    return JSON.parse(JSON.stringify(SEED_WISHES));
  }

  function generateId() {
    return (
      'wish_' +
      Date.now().toString(36) +
      '_' +
      Math.random().toString(36).slice(2, 7)
    );
  }

  function normalizeCreatedAt(value) {
    if (!value) return new Date().toISOString();
    if (typeof value === 'string') return value;
    if (typeof value.toDate === 'function') {
      return value.toDate().toISOString();
    }
    return new Date().toISOString();
  }

  function normalizeWishRecord(id, data) {
    const raw = data || {};
    return {
      id: String(id || raw.id || generateId()),
      theme: raw.theme === 'tet' ? 'tet' : 'christmas',
      sender: String(raw.sender || '').trim(),
      message: String(raw.message || '').trim(),
      ornamentId: String(raw.ornamentId || (raw.theme === 'tet' ? 'lixi' : 'bauble')),
      isPrivate: Boolean(raw.isPrivate),
      createdAt: normalizeCreatedAt(raw.createdAt)
    };
  }

  /**
   * ==========================================================================
   * 1. CHẾ ĐỘ DỰ PHÒNG TRONG BỘ NHỚ (DEMO FALLBACK - KHÔNG DÙNG localStorage)
   * ==========================================================================
   * Tự động kích hoạt nếu người dùng chưa điền cấu hình trong `firebase-config.js`
   * hoặc khi Firebase tạm thời không khả dụng.
   */
  class DemoFallbackAdapter {
    constructor() {
      this._items = cloneSeed();
      this._listeners = new Set();
    }

    async init() {
      return true;
    }

    _notify() {
      const snapshot = this._items.slice();
      this._listeners.forEach(function (cb) {
        try {
          cb(snapshot);
        } catch (err) {
          console.error('[DemoFallback] Lỗi callback:', err);
        }
      });
    }

    async getAll() {
      return this._items.slice();
    }

    subscribe(onUpdate) {
      this._listeners.add(onUpdate);
      onUpdate(this._items.slice());
      const self = this;
      return function () {
        self._listeners.delete(onUpdate);
      };
    }

    async create(wishData) {
      const newWish = normalizeWishRecord(generateId(), {
        theme: wishData.theme,
        sender: wishData.sender,
        message: wishData.message,
        ornamentId: wishData.ornamentId,
        isPrivate: wishData.isPrivate,
        createdAt: new Date().toISOString()
      });
      this._items.push(newWish);
      this._notify();
      return newWish;
    }

    async update(id, patch) {
      const idx = this._items.findIndex(function (w) {
        return w.id === id;
      });
      if (idx === -1) return null;
      this._items[idx] = Object.assign({}, this._items[idx], patch);
      this._notify();
      return this._items[idx];
    }

    async delete(id) {
      const prevLen = this._items.length;
      this._items = this._items.filter(function (w) {
        return w.id !== id;
      });
      if (this._items.length !== prevLen) {
        this._notify();
        return true;
      }
      return false;
    }

    async seedSampleData() {
      this._items = cloneSeed();
      this._notify();
      return this._items.slice();
    }
  }

  /**
   * ==========================================================================
   * 2. ADAPTER FIREBASE FIRESTORE THỜI GIAN THỰC (FIREBASE WEB SDK V11 MODULAR)
   * ==========================================================================
   */
  class FirestoreWishAdapter {
    constructor(firebaseConfig, collectionName, sdkVersion) {
      this.config = firebaseConfig;
      this.collectionName = collectionName || 'wishes';
      this.sdkVersion = sdkVersion || '11.1.0';
      this.db = null;
      this.fs = null;
    }

    async init() {
      const baseUrl = 'https://www.gstatic.com/firebasejs/' + this.sdkVersion;
      const appMod = await import(baseUrl + '/firebase-app.js');
      const fsMod = await import(baseUrl + '/firebase-firestore.js');

      const app =
        appMod.getApps().length > 0
          ? appMod.getApp()
          : appMod.initializeApp(this.config);

      this.db = fsMod.getFirestore(app);
      this.fs = fsMod;

      // Kiểm tra kết nối & quyền đọc Firestore ngay lúc khởi tạo
      // Nếu sai projectId/apiKey hoặc bị chặn Rules sẽ văng lỗi để rơi về Demo Fallback
      const q = fsMod.query(
        fsMod.collection(this.db, this.collectionName),
        fsMod.orderBy('createdAt', 'asc')
      );
      await fsMod.getDocs(q);
      return true;
    }

    _buildQuery() {
      return this.fs.query(
        this.fs.collection(this.db, this.collectionName),
        this.fs.orderBy('createdAt', 'asc')
      );
    }

    async getAll() {
      const snap = await this.fs.getDocs(this._buildQuery());
      return snap.docs.map(function (d) {
        return normalizeWishRecord(d.id, d.data());
      });
    }

    subscribe(onUpdate, onError) {
      return this.fs.onSnapshot(
        this._buildQuery(),
        function (snap) {
          const items = snap.docs.map(function (d) {
            return normalizeWishRecord(d.id, d.data());
          });
          onUpdate(items);
        },
        function (err) {
          console.error('[Firestore] Lỗi đồng bộ thời gian thực:', err);
          if (typeof onError === 'function') {
            onError(err);
          }
        }
      );
    }

    async create(wishData) {
      const payload = {
        theme: wishData.theme === 'tet' ? 'tet' : 'christmas',
        sender: String(wishData.sender || '').trim(),
        message: String(wishData.message || '').trim(),
        ornamentId: String(wishData.ornamentId || 'bauble'),
        isPrivate: Boolean(wishData.isPrivate),
        createdAt: new Date().toISOString(),
        createdAtServer: this.fs.serverTimestamp()
      };
      const ref = await this.fs.addDoc(
        this.fs.collection(this.db, this.collectionName),
        payload
      );
      return normalizeWishRecord(ref.id, payload);
    }

    async update(id, patch) {
      const docRef = this.fs.doc(this.db, this.collectionName, id);
      await this.fs.updateDoc(docRef, patch);
      return Object.assign({ id: id }, patch);
    }

    async delete(id) {
      const docRef = this.fs.doc(this.db, this.collectionName, id);
      await this.fs.deleteDoc(docRef);
      return true;
    }

    /**
     * Nạp 16 lời chúc mẫu lên Firestore theo ID cố định (an toàn, không ghi đè lời chúc thật).
     */
    async seedSampleData() {
      const batch = this.fs.writeBatch(this.db);
      const self = this;
      SEED_WISHES.forEach(function (item) {
        const ref = self.fs.doc(self.db, self.collectionName, item.id);
        batch.set(
          ref,
          {
            theme: item.theme,
            sender: item.sender,
            message: item.message,
            ornamentId: item.ornamentId,
            isPrivate: item.isPrivate,
            createdAt: item.createdAt
          },
          { merge: true }
        );
      });
      await batch.commit();
      return this.getAll();
    }
  }

  /**
   * ==========================================================================
   * 3. FACADE DỊCH VỤ QUẢN LÝ LỜI CHÚC (WISH SERVICE)
   * ==========================================================================
   */
  const WishService = {
    _adapter: null,
    _mode: 'demo',
    _reason: 'unconfigured',
    _errorMessage: '',
    _unsubscribeInner: null,
    _activeOnUpdate: null,
    _activeOnError: null,

    async init() {
      const isConfigured =
        typeof window.FestiveApp.isFirebaseConfigured === 'function' &&
        window.FestiveApp.isFirebaseConfigured();

      if (isConfigured) {
        try {
          const adapter = new FirestoreWishAdapter(
            window.FestiveApp.FIREBASE_CONFIG,
            window.FestiveApp.FIRESTORE_COLLECTION,
            window.FestiveApp.FIREBASE_SDK_VERSION
          );
          await adapter.init();
          this._adapter = adapter;
          this._mode = 'firebase';
          this._reason = 'connected';
          this._errorMessage = '';
          return this.getStatusInfo();
        } catch (err) {
          console.warn(
            '[WishService] Không thể kết nối Firebase Firestore, chuyển sang Chế độ Demo dự phòng:',
            err
          );
          this._errorMessage = err && err.message ? err.message : 'Lỗi kết nối Firestore';
          this._reason = 'error';
        }
      } else {
        this._reason = 'unconfigured';
        this._errorMessage = '';
      }

      const fallback = new DemoFallbackAdapter();
      await fallback.init();
      this._adapter = fallback;
      this._mode = 'demo';
      return this.getStatusInfo();
    },

    async switchToDemoFallback(errorMessage) {
      if (this._unsubscribeInner) {
        this._unsubscribeInner();
        this._unsubscribeInner = null;
      }
      const fallback = new DemoFallbackAdapter();
      await fallback.init();
      this._adapter = fallback;
      this._mode = 'demo';
      this._reason = 'error';
      this._errorMessage = errorMessage || 'Mất kết nối Firestore';
      if (this._activeOnUpdate) {
        this._unsubscribeInner = this._adapter.subscribe(
          this._activeOnUpdate,
          this._activeOnError
        );
      }
      return this.getStatusInfo();
    },

    getMode() {
      return this._mode;
    },

    getStatusInfo() {
      if (this._mode === 'firebase') {
        return {
          mode: 'firebase',
          reason: 'connected',
          label: 'Trực tuyến (Firebase)',
          detail: 'Dữ liệu đồng bộ thời gian thực qua Firebase Firestore'
        };
      }
      if (this._reason === 'error') {
        return {
          mode: 'demo',
          reason: 'error',
          label: 'Chế độ Demo (Dự phòng)',
          detail:
            'Không kết nối được Firebase (' +
            this._errorMessage +
            '). Đang dùng dữ liệu mẫu tạm thời.'
        };
      }
      return {
        mode: 'demo',
        reason: 'unconfigured',
        label: 'Chế độ Demo (Chưa gắn Firebase)',
        detail:
          'Điền mã cấu hình vào file firebase-config.js để lưu lời chúc trực tuyến thời gian thực.'
      };
    },

    subscribe(onUpdate, onError) {
      if (this._unsubscribeInner) {
        this._unsubscribeInner();
        this._unsubscribeInner = null;
      }
      this._activeOnUpdate = onUpdate;
      this._activeOnError = onError;
      this._unsubscribeInner = this._adapter.subscribe(onUpdate, onError);
      const self = this;
      return function () {
        if (self._unsubscribeInner) {
          self._unsubscribeInner();
          self._unsubscribeInner = null;
        }
      };
    },

    getAll() {
      return this._adapter.getAll();
    },

    create(wishData) {
      return this._adapter.create(wishData);
    },

    async togglePrivacy(id, currentIsPrivate) {
      if (typeof currentIsPrivate === 'boolean') {
        return this._adapter.update(id, { isPrivate: !currentIsPrivate });
      }
      const all = await this._adapter.getAll();
      const target = all.find(function (w) {
        return w.id === id;
      });
      if (!target) return null;
      return this._adapter.update(id, { isPrivate: !target.isPrivate });
    },

    delete(id) {
      return this._adapter.delete(id);
    },

    seedSampleData() {
      if (typeof this._adapter.seedSampleData === 'function') {
        return this._adapter.seedSampleData();
      }
      return this._adapter.getAll();
    }
  };

  window.FestiveApp.Storage = {
    SEED_WISHES: SEED_WISHES,
    DemoFallbackAdapter: DemoFallbackAdapter,
    FirestoreWishAdapter: FirestoreWishAdapter,
    WishService: WishService
  };
})();
