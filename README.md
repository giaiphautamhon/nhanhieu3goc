# Nhân Hiệu 3 Gốc

Kho chứa trang đăng ký khoá **Nhân Hiệu 3 Gốc – 8 tuần thực chiến xây dựng thương hiệu cá nhân từ giá trị thật** (trainer: Hương Kunkuns) và các skill AI dùng trong khoá.

Trang đang chạy: https://nhan-hieu-3-goc.vercel.app/

## Trong kho có gì

| Đường dẫn | Là gì |
|---|---|
| `index.html` | Trang đăng ký khoá học (một trang, có form đăng ký và bước thanh toán VietQR) |
| `skills/phan-tich-thay-thu/` | Phân tích Thầy Thủ v3.2 – nghiên cứu nhân hiệu mẫu/đối thủ theo phương pháp 3 Gốc |
| `skills/educational-motion-video-editor/` | Educational Motion Video Editor v7.2 – dựng video giáo dục có motion graphics, phụ đề, bộ màu thương hiệu (có sẵn preset `nhan-hieu-3-goc`, `giai-phau-tam-hon`) |
| `skills/3d-animated-visual-storytelling/` | Cinematic 3D Storytelling Director v2.0 – biến văn bản thành video hoạt hình 3D kể chuyện, giọng đọc tiếng Việt |
| `skills/cat-video-noi-chuyen-tu-dong/` | Cắt video nói chuyện tự động – cắt khoảng lặng, thumbnail mở đầu, phụ đề |
| `skills/landing-page-da-nganh/` | Hướng dẫn lập brief, viết nội dung và thiết kế landing page đa ngành |

Mỗi skill là một thư mục có file `SKILL.md`. Muốn dùng với Claude thì nén lại cả thư mục đó thành `.zip` rồi tải lên phần Skills, hoặc chép thư mục vào `~/.claude/skills/` nếu dùng Claude Code.

## Lưu ý khi sửa trang

`index.html` gọi tới các file chưa có trong kho: `css/style.css`, `js/main.js` và ảnh trong `assets/images/`, `assets/feedback/`. Khi cập nhật trang, hãy đưa cả các thư mục `css/`, `js/`, `assets/` lên cùng, nếu không trang sẽ mất giao diện, ảnh và form đăng ký sẽ không chạy.

Thư mục `.vercel/` (chứa `project.json`) là cấu hình liên kết Vercel trên máy, không đưa lên kho.
