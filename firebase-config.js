/**
 * ============================================================================
 * CẤU HÌNH FIREBASE FIRESTORE (LƯU TRỮ TRỰC TUYẾN THỜI GIAN THỰC)
 * ============================================================================
 *
 * HƯỚNG DẪN LẤY MÃ CẤU HÌNH MIỄN PHÍ (CHỈ MẤT ~2 PHÚT):
 * 1. Truy cập https://console.firebase.google.com/ và đăng nhập tài khoản Google.
 * 2. Bấm "Create a project" (hoặc "Add project") -> đặt tên bất kỳ -> Tạo dự án.
 * 3. Ở menu bên trái, vào Build -> Firestore Database -> bấm "Create database"
 *    -> Chọn vị trí gần Việt Nam (ví dụ: asia-southeast1 Singapore)
 *    -> Chọn "Start in test mode" (sau đó dán nội dung file firestore.rules vào tab Rules).
 * 4. Quay lại Project Overview -> bấm biểu tượng Web (</>) để đăng ký ứng dụng Web.
 * 5. Sao chép các giá trị trong `firebaseConfig` và dán vào bên dưới thay cho các dòng "PASTE_YOUR_...".
 *
 * LƯU Ý:
 * - Nếu bạn CHƯA điền thông tin bên dưới, trang web sẽ tự động chạy ở "Chế độ Demo"
 *   với dữ liệu mẫu sẵn có (không bị lỗi trắng trang).
 * - Để đổi mật khẩu Góc Chủ Web (mặc định: 123456), hãy mở file `js/config.js`
 *   và sửa giá trị ADMIN_PASSWORD.
 */

window.FestiveApp = window.FestiveApp || {};

window.FestiveApp.FIREBASE_CONFIG = {
  apiKey: 'PASTE_YOUR_API_KEY_HERE',
  authDomain: 'PASTE_YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'PASTE_YOUR_PROJECT_ID',
  storageBucket: 'PASTE_YOUR_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'PASTE_YOUR_MESSAGING_SENDER_ID',
  appId: 'PASTE_YOUR_APP_ID'
};

// Tên collection lưu lời chúc trong Firestore
window.FestiveApp.FIRESTORE_COLLECTION = 'wishes';

// Phiên bản Firebase Web SDK modular qua Google CDN
window.FestiveApp.FIREBASE_SDK_VERSION = '11.1.0';

/**
 * Kiểm tra xem chủ web đã điền cấu hình Firebase hợp lệ hay chưa.
 */
window.FestiveApp.isFirebaseConfigured = function () {
  const cfg = window.FestiveApp.FIREBASE_CONFIG;
  if (!cfg || typeof cfg !== 'object') return false;
  const requiredKeys = ['apiKey', 'authDomain', 'projectId', 'appId'];
  return requiredKeys.every(function (key) {
    const val = String(cfg[key] || '').trim();
    return (
      val.length > 0 &&
      val.indexOf('PASTE_YOUR_') === -1 &&
      val.indexOf('YOUR_') === -1
    );
  });
};
