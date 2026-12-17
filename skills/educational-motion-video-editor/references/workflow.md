# Quy trình thực thi
Preflight: ffprobe source; kiểm tra rotation, VFR, stream start, duration, audio channels, font glyphs, ASR, renderer và dung lượng. Giữ bản gốc.
Transcript: lưu source_start/source_end từng từ; đánh dấu uncertain; kiểm nghe trước khi cắt. Không lấy transcript cũ làm nguồn.
Editorial: bỏ đếm lấy đà, false start, lặp vô ích khi có bằng chứng. Giữ ý hoàn chỉnh, ngữ cảnh, hơi thở có chức năng. B-roll chỉ chèn dưới lời liên quan, không đổi sản phẩm hay tạo minh chứng giả. Ghi lý do nếu không cần cắt hoặc B-roll.
EDL: các khoảng giữ [start,end) theo giây nguồn, không chồng lấn; nối cả A/V cùng thứ tự. Tính offset edited = tổng độ dài các khoảng trước. Khóa dialogue trước caption. Nếu sửa EDL, tạo lại toàn bộ mapping.
Storyboard: mỗi beat ghi source/edited time, câu nói, chức năng, layout, hiệu ứng, text, asset, lý do, SFX, safe zone. Không áp quota hiệu ứng. Không thêm CTA nếu nguồn không có hoặc chưa được duyệt.
Render: dùng một timeline; nếu dùng FFmpeg, trim/atrim cùng khoảng, setpts/asetpts rồi concat A/V theo cặp; normalize timestamps và xử lý VFR có chủ đích. Overlay chỉ thay hình, không thay tốc độ thoại. Xuất H.264 yuv420p AAC 48kHz, faststart; mặc định 9:16 1080x1920 cho short, giữ tỷ lệ nguồn nếu không phù hợp crop. FPS theo nguồn.
Review: kiểm file thực tế, sửa rồi chạy lại QA. Báo source/output duration, phần cắt, B-roll thật, font thay thế, tài nguyên và giới hạn.
