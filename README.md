# Interactive Mascot - MascotTK

Ứng dụng Vite + React + TypeScript trưng bày các mascot tương tác sử dụng component `<Mascot />` từ thư viện [`page-mascot`](https://www.npmjs.com/package/page-mascot). Các nhân vật tự động xoay đầu theo vị trí con trỏ chuột và phản hồi biểu cảm khi bạn click vào.

![alt text](demo.png)

## Tính năng hiện có

- **Theo dõi con trỏ chuột**: Tất cả mascot trên trang cùng nhìn về hướng con trỏ chuột theo thời gian thực.
- **Tương tác khi click (Boop)**: Click để kích hoạt hiệu ứng nhún và biểu cảm (`heart`, `sparkle`, `delighted`); click liên tiếp từ 4 lần trở lên trong thời gian ngắn để kích hoạt trạng thái chóng mặt (`dizzy`).
- **Tùy chỉnh kích thước & nền**: Đổi nhanh kích thước hiển thị (`120px`, `160px`, `200px`) và chuyển đổi qua lại giữa **Light Canvas** / **Dark Canvas** để kiểm tra độ mượt của vùng trong suốt và hiệu ứng mờ chân cổ áo.
- **Modal phóng to**: Mỗi card có nút mở rộng (`fa-expand`) ở góc trên bên phải khung hiển thị để xem và tương tác với mascot ở kích thước `300px`.


## Cấu trúc thư mục

```text
mascot/
├── characters/                  # Sprite sheet PNG gốc (directions.png, reactions.png)
├── public/
│   ├── flash-sen/               # Atlas WebP của Flash Sen
│   ├── logoboy/                 # Atlas WebP của Logo Boy
│   ├── logoboy-admin/           # Atlas WebP của Logo Boy (Admin)
│   ├── macon/                   # Atlas WebP của Macon-SGP
│   ├── tuankiet/                # Atlas WebP của Tuankiet
│   ├── favicon.ico              # Bộ favicon và site.webmanifest
│   └── ...
├── src/
│   ├── components/
│   │   ├── MakeOwnModal.tsx     # Modal hướng dẫn tự tạo mascot riêng
│   │   ├── MascotCard.tsx       # Card hiển thị từng mascot + nút phóng to
│   │   └── MascotModal.tsx      # Modal popup xem mascot kích thước lớn
│   ├── App.tsx                  # Trang chính, thanh điều khiển và danh sách MASCOTS
│   ├── index.css                # Giao diện Light/Dark canvas, card và modal
│   ├── main.tsx                 # Entry point, import Font Awesome & CSS
│   └── types.ts                 # Kiểu dữ liệu MascotEntry
├── index.html                   # Khai báo metadata và các thẻ favicon
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Cài đặt & chạy dự án

Yêu cầu Node.js và npm.

```bash
# Cài đặt dependencies
npm install

# Chạy môi trường phát triển (Vite dev server)
npm run dev

# Kiểm tra TypeScript và build production vào dist/
npx tsc --noEmit
npm run build

# Xem trước bản build production
npm run preview
```

## Hướng dẫn tạo mascot riêng (`Make your own`)

Bạn có thể dùng skill [`page-mascot`](https://koboyo.com/page-mascot) để agent tự vẽ, căn chỉnh và gắn mascot mới lên trang:

1. **Cài đặt skill**

   ```bash
   npx skills add nilbuild/page-mascot --skill page-mascot --global --yes
   ```

2. **Mô tả nhân vật bạn muốn tạo**

   ```text
   /page-mascot a chibi otter with chocolate-brown fur
   ```

   Đính kèm một bức ảnh chân dung hoặc nhân vật nếu muốn agent vẽ theo ảnh đó:

   ```text
   /page-mascot make one that looks like me
   ```

   Hoặc chỉ định phong cách vẽ riêng (ví dụ `riso`, `ink`, `sketch`, `paper`, `pixel`):

   ```text
   /page-mascot a chibi fox, in the riso style
   ```

3. **Tự động kiểm tra căn chỉnh**

   Pipeline sẽ vẽ 2 sprite sheet (9 hướng đầu và 9 biểu cảm), tách nền nếu cần, build thành 2 file atlas `.webp` căn chuẩn, và đo độ lệch/độ khớp giữa hai sheet trước khi hoàn tất.

4. **Đưa mascot lên trang**

   ```tsx
   import { Mascot } from 'page-mascot'

   <Mascot
     directions="/mascots/otter-directions.webp"
     reactions="/mascots/otter-reactions.webp"
   />
   ```

   > Lưu ý: Việc vẽ mới cần agent có công cụ tạo ảnh (như Codex / Antigravity) hoặc biến môi trường `OPENAI_API_KEY` để gọi OpenAI Images API.


