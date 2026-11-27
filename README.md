# PTIT Found – Tìm Đồ Thất Lạc (TH03)

Ứng dụng web tìm kiếm và quản lý đồ thất lạc trong khuôn viên Học viện Công nghệ Bưu chính Viễn thông (PTIT). Dự án được xây dựng bằng **Next.js 16 App Router**, **TypeScript**, **Auth.js v5**, **CSS Modules/CSS Thuần** (không Tailwind), tuân thủ kiến trúc Server/Client Component, phân quyền RBAC và kiểm thử toàn diện với **Vitest / React Testing Library**.

---

## 1. Công nghệ & Yêu cầu hệ thống

- **Node.js**: `>= 22.12` (Môi trường phát triển và kiểm thử: Node v24.21.0).
- **Framework**: Next.js 16.4+ (App Router, Turbopack).
- **Ngôn ngữ**: TypeScript 5.8+ (Strict type, không `any`, kiểu dữ liệu và form state rõ ràng).
- **Giao diện**: CSS thuần (không Tailwind, không CSS-in-JS bên thứ 3), thiết kế responsive, thân thiện, dễ kiểm thử.
- **Xác thực & Phân quyền**: `next-auth@beta` (Auth.js v5) với Credentials Provider, JWT session strategy.
- **Chặn truy cập & Điều hướng**: `src/proxy.ts` (chuẩn mới thay thế `middleware.ts` từ Next.js 16).
- **Xử lý Form**: React 19 `useActionState` và Server Actions thuần (không dùng Redux, Zustand, react-hook-form hay Zod).
- **Kiểm thử & Coverage**: Vitest, `@vitest/coverage-v8`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, JSDOM.

---

## 2. Hướng dẫn cài đặt & Khởi chạy

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Cấu hình biến môi trường
Tạo file `.env.local` ở thư mục gốc (không commit vào Git):
```env
AUTH_SECRET=<chuỗi ngẫu nhiên tạo bằng crypto>
```
Bạn có thể tự sinh `AUTH_SECRET` bằng lệnh Node:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
*(File mẫu `.env.example` đã có sẵn trong dự án với `AUTH_SECRET=` để trống).*

### Bước 3: Chạy ứng dụng
- **Chế độ phát triển (Development):**
  ```bash
  npm run dev
  ```
  Truy cập: [http://localhost:3000](http://localhost:3000)

- **Biên dịch & Chạy Production (xác minh SSG/SSR/ISR):**
  ```bash
  npm run build
  npm start
  ```

- **Chạy toàn bộ 28 Unit/Integration Tests:**
  ```bash
  npm test
  ```

- **Chạy đo độ bao phủ mã nguồn (Code Coverage):**
  ```bash
  npm run coverage
  ```

---

## 3. Tài khoản mẫu

Hệ thống cung cấp sẵn 3 tài khoản mặc định phục vụ việc kiểm thử và nghiệm thu:

| Tên người dùng | Email | Mật khẩu | Vai trò (Role) | Quyền hạn |
| :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Văn An** | `sv01@ptit.edu.vn` | `sv123456` | `member` | Xem tin, Đăng tin mới, Đánh dấu nhận lại tin của mình |
| **Trần Thị Bình** | `sv02@ptit.edu.vn` | `sv123456` | `member` | Xem tin, Đăng tin mới, Đánh dấu nhận lại tin của mình |
| **Quản trị Chợ** | `admin@ptit.edu.vn` | `admin123` | `admin` | Xem tin, Kiểm duyệt tin (Duyệt / Ẩn). Không có quyền đăng tin hoặc giải quyết tin |

---

## 4. Bảng Routes, Kiểu Render & Phân quyền RBAC

| Tuyến đường (Route) | Cơ chế Render | Phân quyền truy cập | Mô tả chức năng |
| :--- | :--- | :--- | :--- |
| `/` | **SSG** (Static Page) | Công khai (Mọi người) | Trang chủ: hiển thị tổng số tin công khai, nút xem tất cả tin, 4 tin mới nhất. Tự động cập nhật khi có `revalidatePath`. |
| `/posts` | **SSR** (Dynamic on-demand) | Công khai (Mọi người) | Danh sách tin đăng: form GET lọc theo từ khóa, loại tin, sắp xếp. Hiển thị thời gian `Render lúc: HH:mm:ss`. |
| `/posts/[id]` | **SSG + ISR** (`revalidate = 30`) | Công khai (Mọi người) | Chi tiết tin đăng: 10 tin đầu được tạo sẵn lúc build (`generateStaticParams`), các tin khác tạo theo cơ chế on-demand ISR. Có JSON-LD BreadcrumbList và thời gian `Cập nhật lúc: HH:mm:ss`. |
| `/login` | **Client Form + Server Action** | Công khai | Đăng nhập tài khoản bằng Credentials, sử dụng `useActionState`, chuyển hướng an toàn về `callbackUrl`. |
| `/forbidden` | **SSG** (Static Page) | Công khai | Thông báo lỗi 403 khi người dùng không đủ quyền hạn. |
| `/my-posts` | **SSR** (Dynamic Server Component) | Yêu cầu đăng nhập (`member`, `admin`) | Quản lý tin cá nhân: phân trang, xem thêm, lọc trạng thái, đánh dấu nhận lại, form đăng tin mới. |
| `/admin` | **SSR** (Dynamic Server Component) | Yêu cầu quyền `admin` | Trang kiểm duyệt tin: thống kê Chờ duyệt / Đang hiển thị / Đã ẩn, duyệt hoặc ẩn các tin `pending`. |
| `/robots.txt` | **Static Route** | Công khai | Quy định crawler: Cho phép `/`, chặn `/admin`, `/my-posts`, `/api`, cung cấp `sitemap.xml`. |
| `/api/auth/[...nextauth]` | **Route Handler** | Công khai | Điểm kết nối API của Auth.js v5. |

---

## 5. Flow Server Actions & `revalidatePath`

1. **Đăng tin mới (`createPostAction`):**
   - Client gửi dữ liệu thông qua `PostForm` sử dụng React 19 `useActionState`.
   - Action kiểm tra session phía server bằng `auth()` và xác thực quyền bằng `can(role, 'post:create')`. Nếu là `admin` hoặc chưa đăng nhập, trả về `{ message: 'Không có quyền', values }` mà không tạo tin.
   - Xác thực dữ liệu chuẩn bằng `validatePost(input)`. Nếu có lỗi, trả về danh sách lỗi và giữ nguyên giá trị người dùng đã nhập.
   - Khi hợp lệ, gọi `submitPost()` chèn tin mới với trạng thái `pending` vào đầu danh sách, sau đó gọi `revalidatePath('/my-posts')` để cập nhật danh sách cá nhân ngay lập tức.

2. **Giải quyết tin (`resolvePostAction`):**
   - Gọi từ nút "Đánh dấu đã nhận lại" trên từng tin thuộc sở hữu của người dùng.
   - Kiểm tra quyền `post:resolve` và quyền sở hữu (`authorEmail === session.user.email`).
   - Cập nhật `resolved = true`, sau đó gọi `revalidatePath('/my-posts')`, `revalidatePath('/')`, `revalidatePath('/posts')`, `revalidatePath('/posts/[id]')` để đồng bộ xóa tin khỏi các trang công khai.

3. **Kiểm duyệt tin (`moderatePost`):**
   - Chỉ cho phép tài khoản có quyền `post:moderate` (Admin).
   - Chuyển trạng thái tin `pending` sang `approved` hoặc `hidden`.
   - Ngay lập tức gọi `revalidatePath('/admin')`, `revalidatePath('/')`, `revalidatePath('/posts')`, `revalidatePath('/posts/[id]')`. Tin vừa duyệt lập tức xuất hiện trên trang chủ SSG và trang danh sách SSR mà không cần đợi thời gian cache.

---

## 6. Lưu ý về lưu trữ dữ liệu (In-Memory Scope)

- Dữ liệu ứng dụng được lưu trữ in-memory dưới dạng singleton trên `globalThis.__foundDb` thông qua `src/lib/db.ts`.
- **Phạm vi:** Dữ liệu khởi tạo gồm 36 tin mẫu (`posts = generatePosts(36)`, `nextPostId = 37`).
- **Cảnh báo:** Mọi thao tác thêm mới, đổi trạng thái hoặc giải quyết tin sẽ được lưu trong bộ nhớ tiến trình Node.js và sẽ **tự động reset về trạng thái ban đầu khi khởi động lại server**. Đây là thiết kế có chủ đích phục vụ thực hành cá nhân và kiểm thử độc lập.

---

## 7. Xử lý hai mâu thuẫn trong đề bài

1. **Tên file xác thực dữ liệu (`post-schemas.ts` vs `post-validate.ts`):**
   - *Mâu thuẫn:* Trong phần cấu hình coverage ghi `post-schemas.ts`, nhưng các phần mô tả chi tiết, hàm và file test đều dùng tên `post-validate.ts`.
   - *Xử lý:* Dự án thống nhất sử dụng file `src/lib/post-validate.ts`. Cấu hình coverage include trong `vitest.config.ts` đã được trỏ chính xác về `src/lib/post-validate.ts`.

2. **Số lượng tin chờ duyệt (pending) của sinh viên `sv01`:**
   - *Mâu thuẫn:* Trong ví dụ minh họa của đề có chỗ ghi bộ lọc pending của `sv01` trả về 3 tin. Tuy nhiên, theo đúng công thức thuật toán seed được cấp trong đề:
     - Tổng số tin sinh ra: 36 tin (chỉ số 0 đến 35).
     - Tin có trạng thái `pending` khi `i % 6 === 4`, tương ứng các chỉ số: $4, 10, 16, 22, 28, 34$ (tổng cộng 6 tin).
     - Tác giả tin tính theo `i % 4 === 3 ? 'sv02' : 'sv01'`. Ta thấy:
       $4 \% 4 = 0$ (`sv01`), $10 \% 4 = 2$ (`sv01`), $16 \% 4 = 0$ (`sv01`), $22 \% 4 = 2$ (`sv01`), $28 \% 4 = 0$ (`sv01`), $34 \% 4 = 2$ (`sv01`).
       Tất cả 6 tin pending đều thuộc `sv01`.
   - *Xử lý:* Giữ nguyên generator seed chuẩn theo đề. Kết quả thực tế chính xác là **6 tin pending** cho `sv01`. Các unit test và logic hiển thị đều tính toán dựa trên dữ liệu thực tế này, không hardcode số 3 sai lệch.

---

## 8. Kết quả kiểm thử & Báo cáo Coverage

Dự án đạt độ bao phủ dòng (**Lines**) **100%** trên toàn bộ các file nghiệp vụ bắt buộc:

```text
 % Coverage report from v8
-------------------|---------|----------|---------|---------|--------------------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s              
-------------------|---------|----------|---------|---------|--------------------------------
All files          |     100 |     85.6 |     100 |     100 |                                
 components        |     100 |    81.81 |     100 |     100 |                                
  PostForm.tsx     |     100 |    81.81 |     100 |     100 |                                
 lib               |     100 |     87.5 |     100 |     100 |                                
  format.ts        |     100 |      100 |     100 |     100 |                                
  permissions.ts   |     100 |      100 |     100 |     100 |                                
  post-validate.ts |     100 |    84.93 |     100 |     100 |                                
-------------------|---------|----------|---------|---------|--------------------------------
```

- **Số lượng test suites**: 5/5 passed.
- **Tổng số test cases**: 28 passed.
- **Ảnh chụp bảng coverage thật**: File `coverage.png` tại thư mục gốc của repository (chụp tự động từ báo cáo HTML headless của Chrome).

---

## 9. Hướng dẫn nộp bài

- **Mã sinh viên:** `B23DCCC040`
- **Tên repository:** `B23DCCC040_LTWNC_TH03`
- **Địa chỉ repository:** `https://github.com/nguyendong2512/B23DCCC040_LTWNC_TH03.git`

Lệnh đã thực thi để kết nối và đẩy mã nguồn lên GitHub:
```bash
git remote add origin https://github.com/nguyendong2512/B23DCCC040_LTWNC_TH03.git
git branch -M master
git push -u origin master
```

**Lưu ý quan trọng:**
- Repository được thiết lập ở chế độ **Public** theo yêu cầu đề bài.
- Các commit được đẩy tuần tự theo từng phần:
  1. `feat(part1)`: Hoàn thành Phần 1 - Trang công khai SSG/SSR/ISR
  2. `feat(part2)`: Hoàn thành Phần 2 - Auth.js v5, proxy RBAC và kiểm duyệt tin admin
  3. `feat(part3)`: Hoàn thành Phần 3 - Kiểm tra dữ liệu, form đăng tin và quản lý tin cá nhân
  4. `test(part4)`: Hoàn thành Phần 4 - Vitest, React Testing Library, coverage 100% và README
- Bảo mật: Không commit file `.env.local`, các file build output (`.next`) hay `node_modules`.
