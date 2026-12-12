# KibanDev Portfolio — Đỗ Minh Nhựt

Portfolio cá nhân: Python Developer · AI & Computer Vision.
React + TypeScript + Vite + Tailwind CSS + Framer Motion. Website tĩnh, không cần backend.

## Yêu cầu

- Node.js 20 trở lên (đã kiểm tra với Node 24), npm.

## Cài đặt và chạy local

```bash
npm install          # cài dependencies
npm run dev          # chạy môi trường phát triển: http://localhost:5173
```

## Build và xem bản production

```bash
npm run build        # kiểm tra TypeScript + build + prerender HTML vào thư mục dist/
npm run preview      # xem bản production: http://localhost:4173
```

## Kiểm tra chất lượng

```bash
npm run typecheck    # kiểm tra TypeScript
npm run lint         # ESLint
npm run format       # Prettier
npx playwright install chromium   # chỉ cần lần đầu
npm run build && npm run test:e2e # kiểm thử E2E (desktop + mobile)
```

## Thay đổi nội dung (không cần sửa giao diện)

Mọi nội dung nằm trong `src/data/` và `src/i18n/`. Các trường có dạng `{ en: '...', vi: '...' }` — nhớ cập nhật cả hai ngôn ngữ.

| Muốn sửa | File |
|---|---|
| Họ tên, email, điện thoại, GitHub, giới thiệu, mục tiêu | `src/data/profile.ts` |
| Kỹ năng | `src/data/skills.ts` |
| Dự án và trang chi tiết dự án | `src/data/projects.ts` |
| Học vấn, hành trình phát triển | `src/data/education.ts` |
| Chữ trên giao diện (nút, tiêu đề, đoạn giới thiệu About) | `src/i18n/en.ts`, `src/i18n/vi.ts` |

> Quy tắc: chỉ nhập số liệu, đường dẫn và thành tích đã được xác nhận.

### Thay ảnh đại diện

1. Chép ảnh mới đè lên `public/images/avatar/avatar.jpg` (ảnh dọc, tỉ lệ khoảng 4:5).
2. Chạy `npm run images` để tạo lại các bản WebP (`avatar-480/640/800.webp`).

### Thêm ảnh dự án

1. Chép ảnh vào `public/images/projects/fire-detection/` hoặc `public/images/projects/license-plate/`.
2. Chạy `npm run images` (tuỳ chọn, để có bản WebP nhẹ hơn).
3. Trong `src/data/projects.ts`:
   - Ảnh bìa của thẻ dự án: `cover: '/images/projects/fire-detection/dashboard.webp'`
   - Ảnh trong trang chi tiết: thêm `src` vào phần tử tương ứng trong `details.screenshots`.

Khi chưa có ảnh, website hiển thị một khung minh hoạ có ghi rõ "Screenshot coming soon".

### Thêm kết quả đánh giá mô hình

Điền vào `details.results` của dự án (Precision/Recall/F1/mAP dùng số thập phân, ví dụ `0.912`). Khi danh sách rỗng, trang chi tiết hiển thị thông báo "kết quả đang được xác minh".

### Thay file CV

1. Đặt file PDF vào `public/documents/` với tên `DoMinhNhut-CV.pdf` (hoặc đổi `cv.url` cho khớp).
2. Trong `src/data/profile.ts` đặt `cv.available: true`.

Khi `available` là `false`, nút "Download CV" hiển thị thông báo thay vì dẫn tới link hỏng.

### Cập nhật GitHub

- Đổi `github.username` và `github.url` trong `src/data/profile.ts`.
- Mục GitHub tự lấy danh sách repository công khai từ GitHub API (không có số liệu viết cứng). Nếu API lỗi hoặc bị giới hạn (60 lượt/giờ/IP), website hiển thị link tới trang GitHub.
- Khi dự án có repository/video demo công khai, thêm `repoUrl` / `demoVideoUrl` trong `src/data/projects.ts` — nút tương ứng sẽ tự xuất hiện.

### Ảnh chia sẻ mạng xã hội (Open Graph)

`public/og-image.png` được tạo bằng `npm run og` (cần đã cài Chromium của Playwright). Sửa nội dung trong `scripts/generate-og.mjs` nếu đổi tiêu đề.

## Triển khai lên Vercel

1. Đẩy mã nguồn lên GitHub.
2. Vào https://vercel.com → **Add New… → Project** → chọn repository.
3. Vercel tự nhận cấu hình từ `vercel.json` (framework Vite, build `npm run build`, output `dist`).
4. Trong **Settings → Environment Variables**, thêm `SITE_URL` = tên miền thật (ví dụ `https://kibandev.vercel.app`) để sitemap, canonical và Open Graph đúng địa chỉ. Deploy lại sau khi thêm.

### Netlify

Build command `npm run build`, publish directory `dist`. File `public/_redirects` đã có sẵn. Đặt biến môi trường `SITE_URL`.

### GitHub Pages (đang dùng)

Repository đã có workflow `.github/workflows/deploy-pages.yml`: mỗi lần push lên nhánh `main`, GitHub tự build và deploy.

- Cài đặt một lần: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- Địa chỉ: https://kibandev.github.io (repository `KibanDev.github.io` → build ở gốc tên miền; nếu tên repo khác, website nằm ở `/<tên-repo>/`)
- Xem tiến trình deploy ở tab **Actions** của repository.

Build thử với đường dẫn con trên máy:

```bash
SITE_URL=https://kibandev.github.io BASE_PATH=/Portfolio_MinhNhut_TKDH/ npm run build
```

(Trên Git Bash của Windows, thêm `MSYS_NO_PATHCONV=1` ở đầu lệnh.)

## Cấu trúc thư mục

Xem `docs/ARCHITECTURE.md`. Hệ thống thiết kế: `docs/DESIGN_SYSTEM.md`. Trạng thái dự án: `docs/PROJECT_STATUS.md`.

Thư mục `legacy/` chứa bản portfolio cũ (một file HTML), giữ lại để tham khảo, không được build.
