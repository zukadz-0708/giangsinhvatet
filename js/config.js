/**
 * ============================================================================
 * CẤU HÌNH TRUNG TÂM - FESTIVE WISHES APP (GIÁNG SINH & TẾT NGUYÊN ĐÁN)
 * ============================================================================
 * Ghi chú cho chủ web:
 * - Đổi mật khẩu "Góc Chủ Web" tại hằng số ADMIN_PASSWORD ngay bên dưới.
 * - Cấu hình kết nối trực tuyến Firebase Firestore nằm ở file `firebase-config.js`.
 */

window.FestiveApp = window.FestiveApp || {};

window.FestiveApp.CONFIG = {
  // ==========================================================================
  // MẬT KHẨU GÓC CHỦ WEB (ADMIN MODE)
  // Mặc định: '123456' -> Bạn hãy thay đổi chuỗi này thành mật khẩu của riêng bạn!
  // ==========================================================================
  ADMIN_PASSWORD: '123456',

  // Khóa lưu tùy chọn giao diện & phiên đăng nhập Chủ Web trên trình duyệt
  THEME_STORAGE_KEY: 'festive_theme_v1',
  ADMIN_SESSION_KEY: 'festive_admin_auth_v1',

  // Giới hạn độ dài form
  MAX_SENDER_LENGTH: 40,
  MAX_MESSAGE_LENGTH: 320,

  THEMES: {
    christmas: {
      id: 'christmas',
      label: 'Giáng Sinh',
      badge: '🎄 Mùa Lễ Hội Đông Ấm',
      title: 'Giáng Sinh An Lành',
      subtitle: 'Gửi trao lời chúc ấm áp lên cây thông Noel diệu kỳ bên ánh lửa lò sưởi.',
      ctaText: 'Gửi lời chúc Noel',
      cardTitle: 'Thiệp Chúc Giáng Sinh',
      treeCaption: 'Bấm vào từng vật phẩm trên cây thông để mở thiệp chúc mừng',
      boardTitle: 'Bảng Lời Chúc Giáng Sinh',
      boardSubtitle: 'Những thông điệp yêu thương đang tỏa sáng trên cây thông Noel',
      sideDecorTitle: 'Lò sưởi ấm áp',
      suggestions: [
        'Chúc bạn một mùa Giáng Sinh an lành, ấm áp và tràn ngập tiếng cười bên người thân!',
        'Mong mọi ước nguyện đêm Noel của bạn đều hóa thành hiện thực diệu kỳ.',
        'Giáng Sinh vui vẻ! Chúc năm mới sắp tới thật nhiều sức khỏe, bình an và may mắn.'
      ],
      ornaments: [
        { id: 'bauble', name: 'Quả châu', color: '#dc2626' },
        { id: 'stocking', name: 'Tất đỏ', color: '#b91c1c' },
        { id: 'candycane', name: 'Cây kẹo gậy', color: '#ef4444' },
        { id: 'star', name: 'Ngôi sao', color: '#f59e0b' },
        { id: 'gift', name: 'Hộp quà', color: '#10b981' },
        { id: 'reindeer', name: 'Tuần lộc', color: '#b45309' },
        { id: 'snowman', name: 'Người tuyết', color: '#38bdf8' },
        { id: 'bell', name: 'Chuông vàng', color: '#eab308' }
      ]
    },
    tet: {
      id: 'tet',
      label: 'Tết Nguyên Đán',
      badge: '🏮 Xuân Đoàn Viên Sum Vầy',
      title: 'Tết Nguyên Đán Sum Vầy',
      subtitle: 'Treo ước nguyện đầu xuân lên cây mai vàng rực rỡ bên nồi bánh chưng đỏ lửa.',
      ctaText: 'Gửi lời chúc Tết',
      cardTitle: 'Thiệp Chúc Tết Nguyên Đán',
      treeCaption: 'Bấm vào từng vật phẩm trên cây mai để mở thiệp chúc xuân',
      boardTitle: 'Bảng Lời Chúc Đầu Xuân',
      boardSubtitle: 'Gửi gắm vạn sự bình an, tài lộc và sum vầy cho năm mới rạng rỡ',
      sideDecorTitle: 'Nồi bánh chưng đêm 30',
      suggestions: [
        'Chúc mừng năm mới! Kính chúc gia đình An Khang Thịnh Vượng, Vạn Sự Như Ý!',
        'Tết đến xuân về, chúc bạn sức khỏe dồi dào, công việc hanh thông, tiền vào như nước.',
        'Chúc một năm mới bình an, rực rỡ như hoa mai khoe sắc và đong đầy yêu thương.'
      ],
      ornaments: [
        { id: 'lixi', name: 'Bao lì xì', color: '#dc2626' },
        { id: 'banhchung', name: 'Bánh chưng', color: '#16a34a' },
        { id: 'banhtet', name: 'Bánh tét', color: '#15803d' },
        { id: 'caudoi', name: 'Câu đối đỏ', color: '#b91c1c' },
        { id: 'lantern', name: 'Đèn lồng', color: '#ef4444' },
        { id: 'watermelon', name: 'Dưa hấu đỏ', color: '#16a34a' },
        { id: 'goldbar', name: 'Thỏi vàng', color: '#eab308' },
        { id: 'blossom', name: 'Cành đào/mai', color: '#ec4899' }
      ]
    }
  },

  /**
   * Tọa độ phần trăm { x, y } được bố trí thẩm mỹ trong tán cây (tránh đỉnh sao và gốc cây).
   * Có sẵn 28 vị trí cho mỗi chế độ; nếu nhiều hơn sẽ tự sinh vị trí bổ sung an toàn.
   */
  TREE_SLOTS: {
    christmas: [
      { x: 50, y: 24 },
      { x: 43, y: 31 },
      { x: 57, y: 32 },
      { x: 37, y: 40 },
      { x: 50, y: 39 },
      { x: 63, y: 41 },
      { x: 32, y: 49 },
      { x: 44, y: 48 },
      { x: 56, y: 49 },
      { x: 68, y: 50 },
      { x: 27, y: 58 },
      { x: 39, y: 57 },
      { x: 51, y: 58 },
      { x: 62, y: 57 },
      { x: 73, y: 59 },
      { x: 24, y: 67 },
      { x: 35, y: 66 },
      { x: 46, y: 67 },
      { x: 57, y: 66 },
      { x: 67, y: 67 },
      { x: 76, y: 68 },
      { x: 29, y: 74 },
      { x: 41, y: 75 },
      { x: 52, y: 74 },
      { x: 63, y: 75 },
      { x: 72, y: 74 },
      { x: 47, y: 29 },
      { x: 53, y: 44 }
    ],
    tet: [
      { x: 48, y: 20 },
      { x: 35, y: 26 },
      { x: 61, y: 25 },
      { x: 24, y: 34 },
      { x: 44, y: 31 },
      { x: 56, y: 32 },
      { x: 74, y: 33 },
      { x: 31, y: 42 },
      { x: 49, y: 40 },
      { x: 65, y: 41 },
      { x: 20, y: 46 },
      { x: 79, y: 44 },
      { x: 39, y: 49 },
      { x: 58, y: 49 },
      { x: 26, y: 55 },
      { x: 71, y: 54 },
      { x: 45, y: 57 },
      { x: 62, y: 57 },
      { x: 34, y: 62 },
      { x: 54, y: 63 },
      { x: 68, y: 62 },
      { x: 22, y: 38 },
      { x: 75, y: 26 },
      { x: 40, y: 22 },
      { x: 55, y: 21 },
      { x: 30, y: 32 },
      { x: 68, y: 33 },
      { x: 49, y: 48 }
    ]
  },

  /**
   * Trả về tọa độ {x, y} cho vật phẩm thứ index trên cây.
   */
  getTreeSlot: function (theme, index) {
    const slots = this.TREE_SLOTS[theme] || this.TREE_SLOTS.christmas;
    if (index < slots.length) {
      return slots[index];
    }
    // Sinh tọa độ bổ sung ổn định nếu số lượng lời chúc vượt quá 28
    const extra = index - slots.length;
    const row = Math.floor(extra / 5);
    const col = extra % 5;
    if (theme === 'tet') {
      return {
        x: 25 + col * 12.5 + (row % 2 ? 3 : -2),
        y: 24 + ((row * 9) % 38)
      };
    }
    const y = 34 + ((row * 10) % 40);
    const spread = (y - 20) * 0.48;
    const x = 50 - spread + (col / 4) * spread * 2;
    return { x: Math.max(22, Math.min(78, x)), y: y };
  }
};
