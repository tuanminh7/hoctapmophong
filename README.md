# Xưởng Cấu Trúc Tế Bào · Cell Architecture Studio

Một trang web giáo dục sinh học 3D tương tác dành cho lớp học, hỗ trợ xoay, phóng to và quan sát năm mô hình tế bào/phân tử với kích thước thực tế.

> 🌱 _Khám phá vẻ đẹp sự sống dưới kính hiển vi_

## Danh sách mô hình

| Khái niệm | Tệp mô hình | Giới thiệu |
| --- | --- | --- |
| Tế bào thực vật | `app/public/models/plant-cell.glb` | Bao gồm thành tế bào, lục lạp, không bào lớn, v.v. |
| Tế bào động vật | `app/public/models/animal-cell.glb` | Bao gồm màng tế bào, lưới nội chất, bộ máy Golgi, v.v. |
| Bạch cầu | `app/public/models/white-blood-cell.glb` | Vệ sĩ của hệ thống miễn dịch |
| Nơ-ron | `app/public/models/neuron.glb` | Cấu trúc sợi nhánh, sợi trục và khớp thần kinh |
| DNA xoắn kép | `app/public/models/dna.glb` | Khung xương xoắn kép và các cặp bazơ |

Các mô hình đã được nén bằng [Draco](https://google.github.io/draco/), mỗi tệp có kích thước khoảng 6 ~ 11 MB.

## Công nghệ sử dụng

- ⚡️ **Vite + React 19 + TypeScript** — Công nghệ phát triển giao diện hiện đại
- 🎨 **three.js / @react-three/fiber / @react-three/drei** — Kết xuất đồ họa 3D WebGL
- 🗜 **DRACOLoader (bao gồm bộ giải mã wasm cục bộ)** — Có sẵn ngoại tuyến, không cần truy cập gstatic
- 🎯 **Trình tải luồng tùy chỉnh** — Sử dụng `fetch + ReadableStream` để thống kê tiến độ tải thực tế

## Phát triển cục bộ

```bash
cd app
npm install
npm run dev
```

Đóng gói:

```bash
cd app
npm run build
npm run preview   # Xem trước sản phẩm sau khi đóng gói
```

## Triển khai lên GitHub Pages

Kho lưu trữ đã cung cấp sẵn `.github/workflows/deploy.yml`. Sau khi đẩy kho lưu trữ lên GitHub:

1. Vào **Settings → Pages**
2. **Source** chọn **GitHub Actions**
3. Đẩy mã nguồn lên nhánh `main` để tự động xây dựng và xuất bản.

Quy trình làm việc mặc định sử dụng `/<tên-kho-lưu-trữ>/` làm gốc trang web (tương thích với `https://<user>.github.io/<repo>/`). Nếu bạn muốn triển khai cho tên miền gốc (tên miền tùy chỉnh hoặc trang chủ người dùng `user.github.io`), hãy thay đổi `VITE_BASE` trong workflow thành `"/"`.

## Chiến lược tải

- **Ưu tiên tải**: Khi người dùng vào trang, mô hình hiện tại sẽ được tải ngay lập tức (mặc định là _Tế bào thực vật_ có kích thước nhỏ nhất và tải nhanh nhất, khoảng 6 MB). Quá trình tải hiển thị thanh tiến trình và phần trăm thực tế.
- **Tải trước trong nền**: Sau khi mô hình mặc định được xử lý xong (hoặc sau khi chờ 5 giây), 4 mô hình còn lại sẽ được tải tuần tự để tránh tranh chấp băng thông với mô hình đầu tiên.
- **Sử dụng bộ nhớ đệm**: Trình duyệt kích hoạt `force-cache` cho các tệp `.glb`, lần truy cập sau gần như không cần chờ đợi.
- **Ghi đè thủ công**: Khi người dùng nhấp vào một mô hình chưa được tải xong trong thanh bên, việc tải mô hình đó sẽ ngay lập tức được ưu tiên lên hàng đầu và hiển thị tiến độ.

## Cấu trúc thư mục

```
.
├── .github/workflows/deploy.yml   # Tự động triển khai lên GitHub Pages
├── README.md
├── app/                           # Dự án Vite
│   ├── public/
│   │   ├── draco/                 # Bộ giải mã Draco tích hợp
│   │   ├── images/                # Ảnh thu nhỏ tế bào (đã nén)
│   │   └── models/                # 5 mô hình .glb
│   ├── src/
│   │   ├── components/            # Thành phần UI (thanh bên, trình xem 3D, bảng thông tin, v.v.)
│   │   ├── data/models.ts         # Dữ liệu của 5 khái niệm sinh học
│   │   ├── hooks/useModel.ts      # Hook đăng ký trạng thái tải
│   │   ├── lib/modelLoader.ts     # Tải luồng + Giải mã Draco + Bộ nhớ đệm
│   │   ├── App.tsx
│   │   └── ...
│   └── package.json
└── (Các tệp khác trong thư mục gốc là bản sao lưu, ví dụ: PNG chưa nén và tài nguyên gốc .draco.glb)
```

## Giấy phép và Ghi chú

Các tệp mô hình và hình ảnh gốc trong kho lưu trữ này đến từ tài liệu giảng dạy của chính tác giả, chỉ dành cho mục đích giảng dạy và trình chiếu khoa học.

Made with 🌱 for biology classrooms.
