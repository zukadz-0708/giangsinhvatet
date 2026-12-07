# Hướng Dẫn Kết Nối Firebase Firestore & Đưa Web Lên Mạng Miễn Phí

Ứng dụng tại `d:\webtet` đã được tối ưu thuần tĩnh (HTML5 + CSS3 + JS + Firebase Web SDK v11 CDN), **không cần build**, tương thích hoàn hảo với **Vercel** và **Netlify**.

---

## Phần 1: Tạo Firebase Firestore miễn phí & gắn vào web (3 phút)

1. Mở [Firebase Console](https://console.firebase.google.com/) và đăng nhập tài khoản Google.
2. Nhấn **Create a project** (hoặc **Add project**) → đặt tên (ví dụ `cay-loi-chuc-tet`) → nhấn **Continue** → **Create project**.
3. Trong menu bên trái, chọn **Build** → **Firestore Database** → nhấn **Create database**:
   - Chọn **Location**: `asia-southeast1` (Singapore, tốc độ nhanh tại Việt Nam).
   - Chọn **Start in test mode** → **Create**.
4. Mở tab **Rules** trong Firestore Database, copy toàn bộ nội dung trong file `firestore.rules` của dự án dán vào rồi bấm **Publish**.
5. Quay lại **Project Overview** (biểu tượng ngôi nhà góc trên trái) → bấm biểu tượng **Web (`</>`)** → nhập tên app (ví dụ `webtet`) → nhấn **Register app**.
6. Copy đoạn `firebaseConfig` mà Firebase cung cấp và dán đè vào file `firebase-config.js` (thay các dòng `PASTE_YOUR_...`).
7. *(Khuyến nghị)* Mở file `js/config.js` và sửa `ADMIN_PASSWORD: '123456'` thành mật khẩu riêng của bạn trước khi đưa lên mạng.
8. *(Tùy chọn)* Sau khi mở web ở chế độ Firebase lần đầu, bạn có thể đăng nhập **Góc Chủ Web** và bấm **🌱 Nạp dữ liệu mẫu** để đẩy sẵn 16 lời chúc mẫu lên Firestore nếu muốn.

> **Lưu ý:** Nếu bạn chưa điền `firebase-config.js`, web vẫn tự động chạy ở **Chế độ Demo** với dữ liệu mẫu sẵn có, không bị lỗi trắng trang.

---

## Phần 2: Đưa trang web lên mạng miễn phí (Lấy link `https://...`)

### Cách 1: Nhanh nhất không cần cài phần mềm — Netlify Drop (30 giây)
1. Truy cập [https://app.netlify.com/drop](https://app.netlify.com/drop) (đăng ký miễn phí bằng Email hoặc GitHub).
2. Kéo và thả **cả thư mục `d:\webtet`** (đảm bảo bên trong có `index.html`, `firebase-config.js`, `css/`, `js/`, `netlify.toml`) vào khung upload trên trình duyệt.
3. Chờ vài giây — Netlify sẽ cấp ngay cho bạn đường link công khai dạng `https://ten-ngau-nhien.netlify.app` (bạn có thể đổi tên subdomain trong **Site configuration → Change site name**).

### Cách 2: Deploy lên Vercel qua GitHub (Miễn phí, tự động cập nhật)
1. Tạo 1 repository mới trên [GitHub](https://github.com/new) (ví dụ `cay-loi-chuc`).
2. Upload toàn bộ file trong `d:\webtet` lên repository đó.
3. Truy cập [https://vercel.com/new](https://vercel.com/new), đăng nhập bằng GitHub → chọn repo `cay-loi-chuc` → **Framework Preset** giữ nguyên là `Other` → bấm **Deploy**.
4. Sau khoảng 20 giây, Vercel cấp đường link dạng `https://cay-loi-chuc.vercel.app` để gửi cho bạn bè.

### Cách 3: Dùng dòng lệnh CLI (nếu máy có cài Node.js)
Mở PowerShell tại thư mục `d:\webtet`:
- **Vercel CLI:**
  ```powershell
  npx vercel --prod
  ```
- **Netlify CLI:**
  ```powershell
  npx netlify-cli deploy --prod --dir=.
  ```
