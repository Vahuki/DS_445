# Hướng Dẫn Chạy Dự Án Nhận Diện Biển Báo Giao Thông

Dự án này bao gồm 3 thành phần chính:
1. **Backend (AI Model / API)**: Được xây dựng bằng FastAPI và YOLOv8 để xử lý ảnh/video nhận diện biển báo giao thông.
2. **Frontend (Web App)**: Giao diện web được xây dựng bằng Next.js (React).
3. **Mobile App**: Ứng dụng di động được xây dựng bằng React Native (Expo).

---

## 1. Chạy Backend (FastAPI + YOLOv8)

Backend xử lý nhận diện AI và cung cấp các REST APIs cùng với WebSocket cho các Client.

### Yêu cầu:
- Đã cài đặt **Python 3.8+**.

### Các bước thực hiện:
1. Mở terminal và di chuyển vào thư mục backend:
   ```bash
   cd f:/DS445/Traffic-sign-VietNam-recognition
   ```

2. Cài đặt các thư viện phụ thuộc:
   ```bash
   pip install -r requirements.txt
   ```

3. Khởi chạy server API:
   ```bash
   python app.py
   ```
   *Mặc định, server sẽ chạy bằng uvicorn tại port 8000.*

4. Backend API sẽ sẵn sàng tại địa chỉ: `http://localhost:8000`

---

## 2. Chạy Frontend (Next.js)

Giao diện web dùng cho landing page và bảng điều khiển nhận diện (Dashboard AI).

### Yêu cầu:
- Đã cài đặt **Node.js (phiên bản 18 trở lên)**.
- Đã cài đặt **pnpm** (nếu chưa có: `npm install -g pnpm`).

### Các bước thực hiện:
1. Mở một terminal mới và di chuyển vào thư mục Frontend:
   ```bash
   cd f:/DS445/FE
   ```

2. Cài đặt các gói node modules:
   ```bash
   pnpm install
   ```

3. Khởi chạy server ở chế độ development:
   ```bash
   pnpm run dev
   ```

4. Truy cập web tại trình duyệt qua địa chỉ: `http://localhost:3000`

---

## 3. Chạy Mobile App (Expo / React Native)

Ứng dụng di động giúp nhận diện biển báo qua camera theo thời gian thực và phát cảnh báo âm thanh.

### Yêu cầu:
- Đã cài đặt **Node.js (phiên bản 18 trở lên)**.
- Tải ứng dụng **Expo Go** trên thiết bị di động (từ App Store hoặc Google Play).

### Các bước thực hiện:
1. Mở một terminal mới và di chuyển vào thư mục Mobile:
   ```bash
   cd f:/DS445/Mobile
   ```

2. Cài đặt các gói phụ thuộc bằng npm:
   ```bash
   npm install
   ```

3. Khởi chạy server Expo:
   ```bash
   npm start
   ```

4. Quét mã QR hiện trên terminal bằng camera hoặc bằng ứng dụng **Expo Go** (trên thiết bị di động) để chạy app thử nghiệm trực tiếp.

---

## ⚠️ Lưu ý Quan Trọng
- **Trình tự bật**: Đảm bảo bật Backend (API) lên trước, sau đó mới đến Frontend và Mobile App để các Client có thể kết nối mà không bị lỗi.
- **Vấn đề kết nối Mobile**: Khi chạy Mobile App thật trên thiết bị qua Expo Go, hãy chắc chắn máy tính và điện thoại **cùng kết nối chung vào một mạng Wi-Fi**. Hãy thay đổi địa chỉ IP của server trong file cấu hình URL kết nối API bên Mobile app thành IP của máy tính của bạn (VD: `http://192.168.1.xx:8000`) để máy thực tế có thể gọi được tới Backend.
