# Quy tắc cho người và AI sửa repo này

- Mọi màu, font, cỡ chữ, khoảng cách và component lấy từ `global.css`. Xem trực quan ở `design-system.html`. Không đặt màu hay font lẻ khi đã có token.
- **Không dùng icon dưới bất kỳ dạng nào**: emoji, ký hiệu (✓ ✕ ★ ✂ → ← …), icon font, SVG icon, ảnh icon. Nút, nhãn và trạng thái chỉ dùng chữ và màu (nút đóng ghi "Đóng", điều hướng ghi "Trước" / "Tiếp", trạng thái "đã đọc" đổi màu nền). Hình vẽ tay trong `images/` là minh hoạ, không tính là icon.
- **Không tự vẽ hình bằng code**: không thêm hình minh hoạ dựng bằng SVG, CSS hay canvas (nhà, cây, mây, tàu, hoa, sao lấp lánh…). Mọi hình ảnh chỉ dùng hình vẽ tay có sẵn trong `images/` (cô gái `images/girl/`, hành tinh `images/planets/`, hoa `images/flower.webp`, tấm vé, nền trời). Cần hình mới thì hỏi chủ repo.
- **Chỉ dùng bảng màu Starry Night (5 màu)**: Starlight `#F2E199`, Blue Skies `#6FB8E6`, Crescent Moon `#ECB44D`, City at Night `#1B3A68`, Darkest Blue `#191939`. Được thêm độ trong suốt (ví dụ `#191939cc`), không thêm màu khác. Dùng qua token trong `global.css`.
- **Không dùng gradient** (linear, radial, chữ gradient). Nền, chữ, viền đều là màu đơn.
- **Mỗi trang vừa một màn hình** trên máy tính: không để trang cần cuộn dọc. Nội dung dài thì thu gọn hoặc mở trong hộp nội dung. Riêng điện thoại được cuộn dọc.
- **Giao diện cửa sổ retro**: thẻ, ghi chú, hộp nội dung dùng `.card` (góc vuông, viền 3px, bóng khối lệch, nhãn đầu tiên thành thanh tiêu đề chữ pixel VT323). Không dùng thẻ bo tròn, nhãn hình viên thuốc (pill), kính mờ (backdrop blur) hay quầng phát sáng.
