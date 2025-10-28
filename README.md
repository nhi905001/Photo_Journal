📸 Photo Journal – Ứng dụng Nhật ký ảnh mini
🧭 Giới thiệu

Photo Journal là ứng dụng đa nền tảng (Android / iOS / Web) cho phép người dùng:

Chụp ảnh bằng camera,

Lưu trữ ảnh cục bộ (kèm tiêu đề),

Hiển thị ảnh dạng gallery,

Chỉnh sửa hoặc xoá ảnh đã lưu.

Dự án được xây dựng bằng React + Vite và Capacitor để dễ dàng triển khai trên web hoặc build thành app di động.

🚀 Công nghệ sử dụng
Công nghệ	Vai trò
Vite + React	Xây dựng giao diện web
Capacitor	Cầu nối với native API (camera, filesystem, v.v.)
@capacitor/camera	Chụp ảnh từ camera thiết bị
@capacitor/filesystem	Lưu ảnh cục bộ vào bộ nhớ
@capacitor/preferences	Lưu metadata (đường dẫn ảnh, tiêu đề)
Tailwind CSS	Tạo giao diện đẹp, gọn nhẹ
📁 Cấu trúc thư mục
photo_journal/
│
├── src/
│   ├── App.jsx              # Component chính
│   ├── components/
│   │   ├── AddPhoto.jsx     # Form nhập tiêu đề và chụp ảnh
│   │   └── Gallery.jsx      # Hiển thị danh sách ảnh đã lưu
│   ├── hooks/
│   │   └── usePhotoGallery.js # Logic chụp, lưu, xoá, sửa ảnh
│   └── main.jsx             # File khởi động React
│
├── android/                 # Mã nguồn native Android (Capacitor)
├── capacitor.config.json    # Cấu hình Capacitor
├── package.json
└── README.md

⚙️ Cài đặt và chạy ứng dụng
1️⃣ Cài dependencies
npm install

2️⃣ Chạy ứng dụng trên web
npm run dev


Ứng dụng sẽ chạy tại: http://localhost:5173

⚠️ Lưu ý: Khi chạy trên web, plugin Camera chỉ cho phép chọn ảnh từ máy tính (do giới hạn trình duyệt).

📱 Build cho Android
1️⃣ Thêm nền tảng Android
npm install @capacitor/android
npx cap add android

2️⃣ Build ứng dụng web
npm run build

3️⃣ Đồng bộ với Capacitor
npx cap sync

4️⃣ Mở Android Studio
npx cap open android

5️⃣ Chạy trên thiết bị hoặc máy ảo Android

Nhấn Run ▶️ để build và cài đặt ứng dụng.

Khi chạy trên Android thật, Camera sẽ mở thật để chụp ảnh.

🖼️ Tính năng chính

✅ Chụp ảnh bằng camera
✅ Nhập tiêu đề và lưu ảnh
✅ Hiển thị ảnh dạng gallery
✅ Xem, sửa hoặc xoá ảnh đã lưu
✅ Lưu dữ liệu cục bộ bằng Preferences

💡 Mở rộng (gợi ý)

Chia sẻ ảnh bằng plugin @capacitor/share

Lưu ảnh ra ngoài thư viện điện thoại (Directory.External)

Thêm tìm kiếm theo tiêu đề

Lưu thời gian chụp ảnh

Thêm chế độ tối (Dark Mode)