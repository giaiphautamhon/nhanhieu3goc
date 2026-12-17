---
name: cat-video-noi-chuyen-tu-dong
description: Cắt khoảng lặng tự nhiên trong video nói chuyện (talking-head), tự viết thumbnail mở đầu và gắn phụ đề khớp lời nói, xuất video dọc 9:16 bằng AI agent dựng video. Dùng khi người dùng muốn "cắt video nói chuyện tự động", "dựng video talking-head gọn hơn", "tự thêm phụ đề và thumbnail mở đầu".
---

> **Edit Video Nói Chuyện Tự Động** · Thế Giới Skill · hướng dẫn sử dụng: HUONG-DAN-SU-DUNG.md

# Cắt Video Nói Chuyện Tự Động

## Mục tiêu

Từ một video nói chuyện gốc (một người nói, quay thẳng vào camera), dựng thành video dọc 9:16 đã cắt khoảng lặng, có khung thumbnail mở đầu thu hút và phụ đề khớp đúng từng câu nói.

## Công cụ

AI agent có khả năng dựng video (Claude Code với FFmpeg, hoặc AI agent tương đương có thể chạy lệnh xử lý video).

## Quy trình

1. **Nhận diện khoảng lặng:** dùng FFmpeg phân tích waveform âm thanh, đánh dấu các đoạn im lặng dài hơn ngưỡng (mặc định 0.5–0.8 giây).
   ```bash
   ffmpeg -i input.mp4 -af silencedetect=noise=-30dB:d=0.6 -f null - 2> silence_log.txt
   ```
2. **Cắt bỏ khoảng lặng:** dựng danh sách các đoạn còn giữ lại (bỏ khoảng lặng đã đánh dấu), ghép nối bằng FFmpeg concat, giữ lời nói liền mạch tự nhiên (chừa lại 0.15–0.2 giây đầu/cuối mỗi đoạn để không cắt cụt từ).
3. **Gắn phụ đề khớp lời nói:** chạy nhận diện giọng nói (Whisper hoặc công cụ speech-to-text tương đương) để lấy transcript kèm mốc thời gian, xuất file `.srt`, sau đó burn phụ đề vào video bằng FFmpeg:
   ```bash
   ffmpeg -i cut.mp4 -vf "subtitles=phude.srt:force_style='FontSize=22,Outline=2'" output.mp4
   ```
4. **Dựng thumbnail mở đầu:** trích 1 khung hình đẹp nhất trong 3 giây đầu (khuôn mặt rõ, biểu cảm tự nhiên), thêm tiêu đề ngắn bắt mắt (tự viết dựa trên nội dung câu mở đầu của video) bằng overlay chữ, chèn làm 1–2 giây đầu video.
5. **Xuất video dọc 9:16:** crop/pad khung hình gốc về tỉ lệ 9:16 nếu video quay ngang, giữ chủ thể (người nói) luôn trong khung an toàn.

## Kiểm tra chất lượng trước khi bàn giao

- Sau khi cắt khoảng lặng, lời nói vẫn nghe tự nhiên, không bị cụt từ đầu/cuối câu.
- Phụ đề khớp đúng thời điểm với lời nói, không lệch quá 0.3 giây, không sai chính tả rõ ràng.
- Thumbnail mở đầu có khuôn mặt rõ, chữ dễ đọc, không che mất chi tiết quan trọng.
- Khung hình 9:16 không cắt mất đầu/tay người nói khi họ di chuyển trong video.

## Giới hạn

Đây là bản dựng cơ bản (cắt khoảng lặng + phụ đề + thumbnail mở đầu) — hiệu ứng chuyển cảnh nâng cao, B-roll chèn xen, hoặc animation phức tạp hơn cần dùng skill dựng video chuyên sâu khác (ví dụ "Dựng Video Dọc Có Phụ Đề" cho video đã có sẵn B-roll/nhạc/logo).
