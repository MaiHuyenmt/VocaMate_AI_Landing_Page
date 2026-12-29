# VocaMate AI Landing Page

Landing page MVP dùng Vite, React, TypeScript và Tailwind CSS.

## Chạy local

```bash
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal (thường là `http://localhost:5173`).

## Kết nối Google Sheets

1. Tạo Google Apps Script, dán code xử lý và Deploy → New deployment → Web app.
2. Chọn quyền **Anyone** để Web App nhận dữ liệu từ landing page.
3. Copy URL `/exec`.
4. Tạo file `.env` ở thư mục gốc:

```env
VITE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

5. Khởi động lại `npm run dev`.

Code Apps Script được quản lý trực tiếp trên Google Apps Script, không nằm trong repo này. Script ghi đúng tab `Pre_Order`,
với 6 cột `STT | Thời gian | Họ tên | SĐT/ Zalo | Độ tuổi bé | Gói ưu đãi`.
`doGet` trả số lượng đơn thật trong Sheet để web thống kê; nếu Sheet chưa có đơn thì trả `0`.

### 3 bước deploy Google Apps Script

1. Mở Google Sheet mục tiêu, vào **Extensions → Apps Script**, dán code Apps Script
   vào editor và lưu.
2. Chọn **Deploy → New deployment → Web app**, đặt quyền **Anyone**, rồi copy URL kết thúc bằng `/exec`.
3. Trong Vercel/Cloudflare Pages, thêm biến `VITE_SHEETS_WEBHOOK_URL` bằng URL `/exec` và **Redeploy**.

Khi cập nhật Code.gs, bắt buộc deploy lại dưới dạng **New version**:

1. Nhấn **Save**.
2. Vào **Deploy → Manage deployments**.
3. Chọn deployment hiện tại → **Edit**.
4. Phần **Version** chọn **New version** rồi nhấn **Deploy**.

Trước khi deploy, chạy kiểm tra quyền:

1. Trong Apps Script, chọn hàm `testConnection`.
2. Nhấn **Run**.
3. Nếu báo quyền, nhấn **Review permissions** và cấp quyền cho tài khoản đang mở Sheet.
4. Mở **Execution log**; phải thấy `Kết nối thành công`.

Nếu Apps Script được tạo riêng ngoài Sheet, cách ổn định nhất là:

1. Mở đúng Google Sheet → **Extensions → Apps Script**.
2. Xóa project cũ và paste code Apps Script vào project mới.
3. Deploy Web App từ project này dưới quyền **Anyone**.

Test nhanh:

- Mở URL `/exec?callback=testCount` trên trình duyệt.
- Nếu Sheet chưa có đơn, kết quả phải là `testCount({"status":"ok","count":0})`.
- Sau khi submit form, refresh Sheet rồi mở lại URL test; `count` phải tăng.

Nếu Apps Script trả lỗi `You do not have permission to access the requested document`,
mở Google Sheet → **Share** → thêm tài khoản Google đang deploy Apps Script với quyền **Editor**.
Sau đó deploy lại Web App dưới dạng **New version**. Cách an toàn nhất là tạo Apps Script
từ chính Google Sheet (`Extensions → Apps Script`) để script được gắn với Sheet.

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

Giá trị trên phải là URL `/exec` thật. Nếu dashboard đang lưu placeholder
`DEPLOYMENT_ID`, web sẽ tự dùng URL `/exec` thật đã cấu hình trong code.
Sau khi sửa env hoặc code, vào **Deployments → Redeploy** để build lại.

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
- Kiểm tra các ảnh `/images/vocamate-hero.webp`, `/images/vocamate-infographic.jpg` và bộ brand `/brand/vocamate.svg`, `/brand/favicon.svg`.
- Thử reload trực tiếp ở URL gốc và cuộn tới `#solution`, `#pricing`, `#preorder-form`.
- Gửi form test. Khi chưa có webhook, form vẫn lưu lead vào `localStorage` và hiện thông báo xác nhận.

## Chỉnh sửa nội dung và giá

Sửa toàn bộ câu chữ, giá, phần trăm giảm, số lượng suất, mốc thời gian và endpoint trong:

`src/data/vocamate.ts`
