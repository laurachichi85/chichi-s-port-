# Cosmic Girl Motion Kit

25 state độc lập, nền trong suốt. loops/*.webp tự lặp vô hạn; poses/*.png là ảnh tĩnh. manifest.json chứa đường dẫn và kích thước.

## Tích hợp
Copy folder vào public/cosmic-girl-motion-kit. Dùng img src trỏ tới loops/idle_back.webp. Đổi src theo state. Giữ khung hiển thị cố định, object-fit: contain; object-position: center bottom. Với prefers-reduced-motion dùng poster PNG.

## Trigger gợi ý
- Default: idle_back; hover: wave_right; pointer leave: idle_back.
- Click: celebrate hoặc heart; sau 2.4s trở về idle_back.
- Study: study / laptop / read; nghỉ: sleep / music.
- Khám phá: walk / run / telescope / stargaze / moon_sit.
- Magic: reach_star / hold_star / magic_walk / magic_sway / magic_dance.

## Giới hạn
Loop được tạo bằng dịch chuyển và xoay nhẹ toàn bộ pose gốc, không phải hoạt ảnh khớp tay chân hay chu kỳ chạy thực. Các pose có tỷ lệ và điểm neo khác nhau; chuyển state có thể nhảy hình. Không upscale để tránh mất nét.

Mở preview.html để xem các loop và thử trigger.
