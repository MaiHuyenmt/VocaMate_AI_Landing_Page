# VocaMate AI Landing Page

Landing page MVP dùng Vite, React, TypeScript và Tailwind CSS.

## Chạy local

```bash
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal (thường là `http://localhost:5173`).

## Kết nối Google Sheets

1. Tạo Google Apps Script, dán code bên dưới và Deploy → New deployment → Web app.
2. Chọn quyền **Anyone** để Web App nhận dữ liệu từ landing page.
3. Copy URL `/exec`.
4. Tạo file `.env` ở thư mục gốc:

```env
VITE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

5. Khởi động lại `npm run dev`.

Apps Script mẫu:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([data.createdAt, data.name, data.phone, data.age, data.packageId]);
  return ContentService.createTextOutput("OK");
}
```

Nếu không cấu hình URL, form vẫn lưu lead vào `localStorage` để demo offline.

## Deploy miễn phí

Project này là Vite SPA nên build đầu ra nằm trong thư mục `dist/`.

### Kiểm tra production local

```bash
npm install
npm run build
npm run preview
```

Mở URL được Vite Preview hiển thị để kiểm tra trang và ảnh trước khi deploy.

### Deploy lên Vercel

1. Tạo repository GitHub và đẩy code:

```bash
git init
git add .
git commit -m "Deploy VocaMate AI landing page"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

2. Vào [Vercel](https://vercel.com), chọn **Add New Project** → import repository GitHub.
3. Giữ cấu hình mặc định:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Nếu dùng Google Sheets, vào **Settings → Environment Variables**, thêm:

```env
VITE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

5. Chọn môi trường `Production` và `Preview`, rồi **Redeploy** để biến môi trường được đưa vào build.
6. Mỗi lần push lên nhánh `main`, Vercel tự build và deploy HTTPS.

Có thể deploy bằng CLI sau khi đăng nhập:

```bash
npm run deploy
```

`npm run deploy:preview` tạo bản preview trước.

### Deploy lên Cloudflare Pages

1. Vào Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages** → kết nối GitHub.
2. Cấu hình:
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Thêm `VITE_SHEETS_WEBHOOK_URL` trong **Settings → Environment variables** rồi redeploy.
4. File `public/_redirects` đã có sẵn để hỗ trợ SPA fallback.

### Kiểm tra sau deploy

- Mở link HTTPS được hosting cung cấp.
- Kiểm tra các ảnh `/images/vocamate-hero.webp`, `/images/vocamate-infographic.jpg`, `/images/vocamate-logo.webp`.
- Thử reload trực tiếp ở URL gốc và cuộn tới `#solution`, `#pricing`, `#preorder-form`.
- Gửi form test. Khi chưa có webhook, form vẫn lưu lead vào `localStorage` và hiện thông báo xác nhận.

## Chỉnh sửa nội dung và giá

Sửa toàn bộ câu chữ, giá, phần trăm giảm, số lượng suất, mốc thời gian và endpoint trong:

`src/data/vocamate.ts`
