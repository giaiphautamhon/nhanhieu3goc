# Nhân Hiệu 3 Gốc

Kho chứa trang đăng ký khoá **Nhân Hiệu 3 Gốc – 8 tuần thực chiến xây dựng thương hiệu cá nhân từ giá trị thật** (trainer: Hương Kunkuns) và các skill AI dùng trong khoá.

Trang đang chạy: https://nhan-hieu-3-goc.vercel.app/

## Trong kho có gì

| Đường dẫn | Là gì |
|---|---|
| `index.html`, `css/`, `js/`, `assets/` | Trang đăng ký khoá học (form đăng ký, bước thanh toán VietQR) |
| `skills/phan-tich-thay-thu/` | Phân tích Thầy Thủ v3.2 – nghiên cứu nhân hiệu mẫu/đối thủ theo phương pháp 3 Gốc |
| `skills/educational-motion-video-editor/` | Educational Motion Video Editor v7.2 – dựng video giáo dục có motion graphics, phụ đề, bộ màu thương hiệu (có sẵn preset `nhan-hieu-3-goc`, `giai-phau-tam-hon`) |
| `skills/3d-animated-visual-storytelling/` | Cinematic 3D Storytelling Director v2.0 – biến văn bản thành video hoạt hình 3D kể chuyện, giọng đọc tiếng Việt |
| `skills/cat-video-noi-chuyen-tu-dong/` | Cắt video nói chuyện tự động – cắt khoảng lặng, thumbnail mở đầu, phụ đề |
| `skills/landing-page-da-nganh/` | Hướng dẫn lập brief, viết nội dung và thiết kế landing page đa ngành |

Mỗi skill là một thư mục có file `SKILL.md`. Muốn dùng với Claude thì nén lại cả thư mục đó thành `.zip` rồi tải lên phần Skills, hoặc chép thư mục vào `~/.claude/skills/` nếu dùng Claude Code.

## Cấu trúc trang

- `index.html` – nội dung trang
- `css/style.css` – giao diện
- `js/main.js` – form đăng ký (gửi về Google Sheet qua Apps Script), mã QR thanh toán, đọc ảnh biên lai chuyển khoản
- `assets/images/` – logo, ảnh trainer, ảnh minh hoạ; `assets/feedback/` – 24 ảnh phản hồi học viên

Khi sửa trang, đổi cả số phiên bản sau `?v=` trong `index.html` (ví dụ `style.css?v=38.0` → `39.0`) để trình duyệt tải bản mới.

Thư mục `.vercel/` (chứa `project.json`) là cấu hình liên kết Vercel trên máy, không đưa lên kho.
