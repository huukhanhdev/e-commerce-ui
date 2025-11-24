** Hướng dẫn nhanh **

Mục tiêu: chạy backend (Express + TypeScript) và frontend (Vite + React) để mở giao diện thử nghiệm.

1) Yêu cầu trước khi chạy
- Node.js (khuyến nghị v18+)
- npm (hoặc pnpm/yarn)
- macOS / zsh (các lệnh dưới dùng zsh)

2) Bước cài đặt và chạy
- Mở terminal, clone và vào thư mục dự án:

```bash
git clone <repo-url> "E-commerce D2C Website UI"
cd "E-commerce D2C Website UI"
```

- Cài deps frontend (ở root):

```bash
npm install
```

- Cài deps và chạy backend (thư mục `backend`):

```bash
cd backend
npm install
PORT=5001 npm run dev
```

Ghi chú: backend mặc định lắng nghe cổng `5001`. Nếu muốn đổi thì set biến môi trường `PORT`.

- Mở một terminal mới (hoặc quay về thư mục gốc) và chạy frontend:

```bash
cd ..   # về root nếu đang ở backend
npm run dev
```

Frontend mặc định chạy trên `http://localhost:3000` — mở link này trên trình duyệt để test giao diện.
