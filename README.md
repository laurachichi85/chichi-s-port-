# Kim Chi · Personal Story

Portfolio của Kim Chi, gồm hai trang:

- **Trang chủ** (`index.html`, `voyage.css`, `voyage.js`): chuyến bay ngang của một cô gái. Cô cầm tấm vé, xé cuống để lên tàu, rồi bay qua các hành tinh; bấm vào tiểu hành tinh để đọc câu chuyện. Toàn bộ chữ nằm trong phần `DATA` ở đầu `voyage.js`.
- **Bản cũ** (`story.html`, `styles.css`, `main.js`, `content.json`): trang kéo dọc song ngữ Tiếng Việt / 中文, chia 4 chương 起 · 承 · 轉 · 結. Chữ nằm trong `content.json`.

`voyage.html` chỉ chuyển hướng về trang chủ, để link cũ vẫn mở được.

Mở thử: chạy `python3 -m http.server` trong thư mục này rồi vào http://localhost:8000

## Design system

Toàn bộ màu, font, cỡ chữ, khoảng cách và component dùng chung nằm trong `global.css`. Mọi trang link file này **trước** css riêng của trang. Xem trực quan ở `design-system.html`.

- **Font:** Baloo 2 cho tiêu đề, nút, nhãn và số; Nunito cho đoạn văn (cả hai tự host trong `fonts/`, đủ tiếng Việt); Noto Sans TC cho chữ Hán; Whispering Signature cho chữ ký.
- **Bậc chữ:** `.t-display`, `h1`/`.t-h1`, `h2`/`.t-h2`, `h3`/`.t-h3`, `.t-sub`, `.t-body-lg`, `.t-body`, `.t-body-sm`, `.t-caption`, `.t-label`, `.t-btn`. Trong css, dùng `font: var(--type-h2)` và các biến tương tự.
- **Component:** `.btn` (`--primary`, `--secondary`, `--outline`, `--ghost`, `--sm`, `--lg`, `--icon`), `.chip`, `.badge`, `.card` (`--glass`, `--gold`, `--accent`), `.bubble`, `.input`, `.divider--perf`, `.stamp-mark`.
