# Kim Chi · Personal Story

Portfolio của Kim Chi, gồm hai trang:

- **Trang chủ** (`index.html`, `voyage.css`, `voyage.js`): chuyến bay ngang của một cô gái. Cô cầm tấm vé, xé cuống để lên tàu, rồi bay qua các hành tinh; bấm vào tiểu hành tinh để đọc câu chuyện. Toàn bộ chữ nằm trong phần `DATA` ở đầu `voyage.js`.
- **Bản cũ** (`story.html`, `styles.css`, `main.js`, `content.json`): trang kéo dọc song ngữ Tiếng Việt / 中文, chia 4 chương 起 · 承 · 轉 · 結. Chữ nằm trong `content.json`.

`voyage.html` chỉ chuyển hướng về trang chủ, để link cũ vẫn mở được.

Mở thử: chạy `python3 -m http.server` trong thư mục này rồi vào http://localhost:8000

## Design system

> **Nguyên tắc bắt buộc: không dùng icon.** Không thêm emoji, ký hiệu (dấu tick, dấu x, ngôi sao, mũi tên, cây kéo…), icon font, SVG icon hay ảnh icon. Nút, nhãn và trạng thái chỉ dùng chữ và màu. Hình vẽ tay (cô gái, hành tinh, tấm vé, hoa) là minh hoạ, không tính là icon.
>
> **Bảng màu Starry Night, chỉ 5 màu, không gradient:** `#F2E199` · `#6FB8E6` · `#ECB44D` · `#1B3A68` · `#191939`.
>
> **Mỗi trang vừa một màn hình** trên máy tính, không cuộn dọc.
>
> **Không tự vẽ hình bằng code.** Không dựng hình minh hoạ bằng SVG, CSS hay canvas; chỉ dùng hình vẽ tay trong `images/`.

Toàn bộ màu, font, cỡ chữ, khoảng cách và component dùng chung nằm trong `global.css`. Mọi trang link file này **trước** css riêng của trang. Xem trực quan ở `design-system.html`.

- **Font:** Baloo 2 cho tiêu đề; VT323 (chữ pixel) cho thanh cửa sổ, nhãn, nút và số; Nunito cho đoạn văn (cả hai tự host trong `fonts/`, đủ tiếng Việt); Noto Sans TC cho chữ Hán; Whispering Signature cho chữ ký.
- **Bậc chữ:** `.t-display`, `h1`/`.t-h1`, `h2`/`.t-h2`, `h3`/`.t-h3`, `.t-sub`, `.t-body-lg`, `.t-body`, `.t-body-sm`, `.t-caption`, `.t-label`, `.t-btn`. Trong css, dùng `font: var(--type-h2)` và các biến tương tự.
- **Component:** `.btn` (`--primary`, `--secondary`, `--outline`, `--ghost`, `--sm`, `--lg`, `--block`), `.chip`, `.badge`, `.card` = cửa sổ retro có thanh tiêu đề (`--glass`, `--gold`, `--accent`), `.bubble`, `.input`, `.divider--perf`, `.stamp-mark`.

## Mèo đồng hành

Ảnh trong `images/cat/` lấy từ `cat-motion-kit/`: mỗi trạng thái là một dải khung 192px (idle, blink, walk, happy, curious, sleep, tail, wink). Các trạng thái jump, excited, run trong kit có khung bị thủng nên chưa dùng.

- Sân ga: mèo ngồi cạnh cô gái; rê chuột thì vẫy đuôi, bấm thì vui.
- Mỗi hành tinh: mèo ngồi cạnh cô gái; bấm tiểu hành tinh nào thì mèo đi tới ngồi lên đó rồi mới mở câu chuyện; bấm Trước / Tiếp thì mèo đi theo.
- Chuyển giữa các hành tinh lớn (máy tính): mèo bay từ hành tinh đang đứng sang hành tinh đích, hành tinh đích phóng to thành mặt đất, rồi các tiểu hành tinh lần lượt hiện ra.
- Trạm cuối: mèo ngủ trên Hành tinh hoa.

## Cô gái chuyển động

`images/girl/*.webp` là ảnh loop lấy từ `cosmic-girl-motion-kit/loops/` (đã cắt sát viền, đổi về tên dáng cũ). Ảnh tĩnh gốc nằm trong `images/girl/still/` và được dùng khi người xem bật giảm chuyển động. Dáng `face` chưa có bản loop nên vẫn tĩnh.

Hành tinh lớn xoay nhẹ qua lại (±5°), hành tinh trên bản đồ lộ trình vừa nổi vừa nghiêng.

## Ngôn ngữ

Trang có ba ngôn ngữ: English, 中文 (giản thể) và Tiếng Việt. Khách mới vào sẽ thấy màn chọn ngôn ngữ trước; lựa chọn được nhớ trong trình duyệt (`localStorage` khoá `kc-lang`). Ba nút EN · 中 · VI ở góc dưới để đổi lại.

Nội dung gốc tiếng Việt nằm trong `DATA_VI` (voyage.js). Bản dịch nằm trong `i18n.js`: `KC_I18N.en.data` / `KC_I18N.zh.data` có cùng cấu trúc với `DATA_VI` (chỉ phần chữ), `ui` là chữ giao diện. Sửa nội dung tiếng Việt thì nhớ sửa cả hai bản dịch.
