# BÁO CÁO PHÂN TÍCH DỰ ÁN: NHẬN DIỆN BIỂN BÁO GIAO THÔNG VIỆT NAM

Dự án là một hệ thống toàn diện (Full-stack) ứng dụng AI/Thị giác máy tính để nhận diện biển báo giao thông theo thời gian thực (Real-time). Dưới đây là phần phân tích chi tiết:

## 1. Phân tích Thuật toán (Algorithm Analysis)

Hệ thống sử dụng mạng nơ-ron tích chập (CNN) với kiến trúc tiên tiến nhất thuộc họ YOLO là **YOLOv8** (You Only Look Once version 8) do Ultralytics phát triển.

**Tại sao lại chọn YOLOv8?**
- **Cân bằng giữa Tốc độ và Độ chính xác:** Dự án sử dụng phiên bản YOLOv8m (Medium) (`yolov8m_final.pt`), cung cấp độ chính xác cao đối với các vật thể nhỏ (như biển báo ở xa) nhưng vẫn đủ nhanh để xử lý thời gian thực.
- **Cơ chế One-stage Detector:** YOLO chia khung hình thành các grid và dự đoán trực tiếp bounding box cùng xác suất class trong một lần chạy duy nhất (one pass), giảm thiểu độ trễ so với các thuật toán 2-stage (như Faster R-CNN).

**Luồng xử lý thuật toán (Workflow):**
1. **Tiền xử lý (Preprocessing):** Ảnh base64 từ thiết bị Mobile được gửi về server qua giao thức WebSocket, sau đó giải mã (decode) thành dạng ma trận RGB (Pillow/OpenCV). YOLOv8 tự động resize và chuẩn hóa (normalize) ma trận ảnh.
2. **Suy luận (Inference):** Ảnh đi qua các mạng Convolutional Neural Networks (Backbone) để trích xuất đặc trưng và đưa ra kết quả qua lớp Head (chứa tọa độ `x1, y1, x2, y2` và xác suất các lớp biển báo).
3. **Hậu xử lý (Post-processing):** 
   - Sử dụng thuật toán **NMS (Non-Maximum Suppression)** để loại bỏ các hộp giới hạn (bounding box) trùng lặp.
   - Áp dụng ngưỡng tin cậy (**Confidence Threshold** = 0.6 đối với luồng WebSocket trực tiếp) để lọc các nhận diện nhiễu hoặc sai lệch.

---

## 2. Các Chức năng chính (Core Features)

Dự án được chia làm 3 phân hệ chính với sự phân chia trách nhiệm rõ ràng:

### A. Backend AI Server (FastAPI - Python)
- **Real-time Inference (WebSocket):** API `/ws/predict` duy trì luồng kết nối 2 chiều liên tục để nhận frame ảnh và trả về JSON tọa độ, tên biển báo với tốc độ cực nhanh.
- **RESTful APIs:** Cung cấp các endpoint truyền thống `/predict/json` và `/predict/image` cho các hệ thống Web (Frontend) upload ảnh tĩnh và lấy kết quả.
- **Cơ chế Active Learning:** Tính năng báo cáo nhận diện sai (endpoint `/report`), lưu lại hình ảnh và nhãn sai vào thư mục `dataset/reports` để huấn luyện lại mô hình trong tương lai nhằm tăng độ chính xác.

### B. Mobile App (React Native / Expo)
- **Quét Camera thời gian thực:** Chụp ảnh tự động sau mỗi khoảng thời gian (1.5s) mà không gây giật lag (chụp dưới nền).
- **Vẽ Bounding Box động:** Chuyển đổi tọa độ trả về từ server, tính toán tỷ lệ khung hình thực tế (Scaling) để vẽ chính xác hộp xanh lên biển báo ngay trên màn hình camera.
- **Cảnh báo bằng Giọng nói (Text-to-Speech):** Sử dụng Google TTS (`expo-speech`) để đọc to tên biển báo (ví dụ: "Cấm đi ngược chiều", "Tốc độ tối đa"). Có cơ chế ngắt quãng (chỉ đọc lại cùng một biển báo sau 5 giây) để tránh gây ồn ào.
- **Cơ chế chịu lỗi (Fault Tolerance):** Tự động kết nối lại (Auto-reconnect) khi mạng rớt hoặc máy chủ tắt, cùng với Fail-safe timeout để đảm bảo camera không bao giờ bị kẹt vòng lặp.

### C. Web Frontend (Next.js - React)
- **Giao diện Dashboard:** Cho phép người dùng hoặc quản trị viên tải ảnh tĩnh lên, xem ảnh nhận diện (preview), và quản lý hệ thống trên nền tảng Web một cách trực quan.

---

## 3. Kết luận (Conclusion)

Dự án đã triển khai thành công một giải pháp nhận diện biển báo giao thông toàn diện, có tính ứng dụng thực tiễn cao:
1. **Kiến trúc tối ưu:** Việc phân tách mô hình AI nặng nề đặt trên Server (Backend) và biến Mobile thành Client mỏng (Thin Client) giúp ứng dụng chạy mượt mà trên cả những điện thoại cấu hình yếu mà không gây nóng máy hay hao pin.
2. **Trải nghiệm người dùng an toàn:** Việc kết hợp hiển thị thực tế ảo tăng cường (AR) qua Bounding Box và cảnh báo bằng giọng nói (Voice Alert) tạo ra công cụ hỗ trợ lái xe cực kỳ đắc lực mà không làm tài xế phân tâm.
3. **Tiềm năng mở rộng:** Nhờ tính năng *Active Learning (Report)*, hệ thống có khả năng thu thập dữ liệu hằng ngày và tự tiến hóa độ chính xác. Trong tương lai, dự án có thể tích hợp thêm định vị GPS, cảnh báo tốc độ cho phép và tích hợp bản đồ (Google Maps).

---

## 4. Tài liệu tham khảo (References)

1. **Jocher, G., Chaurasia, A., & Qiu, J. (2023).** *YOLO by Ultralytics (Version 8.0)*. Khung tham chiếu chuẩn cho kiến trúc và đào tạo mô hình YOLOv8. [https://docs.ultralytics.com/](https://docs.ultralytics.com/)
2. **Ramírez, S. (2018).** *FastAPI framework, high performance, easy to learn, fast to code, ready for production*. [https://fastapi.tiangolo.com/](https://fastapi.tiangolo.com/)
3. **Meta / Facebook Open Source.** *React Native Documentation* - Phương pháp xây dựng giao diện ứng dụng Native đa nền tảng bằng JavaScript. [https://reactnative.dev/](https://reactnative.dev/)
4. **Expo Documentation.** Tài liệu xây dựng, cấu hình CameraView và dịch vụ Text-to-Speech trên nền tảng Expo. [https://docs.expo.dev/](https://docs.expo.dev/)
5. **Tiêu chuẩn Biển báo Giao thông Việt Nam:** Quy chuẩn kỹ thuật quốc gia về báo hiệu đường bộ (QCVN 41:2019/BGTVT).
