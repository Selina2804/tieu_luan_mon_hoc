# TIỂU LUẬN CUỐI KỲ - ỨNG DỤNG QUẢN LÝ SẢN PHẨM (MERN STACK)

---

##  Thông tin sinh viên

- **Họ và tên:** [Đào Hoàng Tú]
- **MSSV:** [2200002020]
- **Lớp:** [22DTH2A]
- **Môn học:** [TIỂU LUẬN MÔN HỌC CHUYÊN ĐỀ NODEJS VÀ REACT]
- **Giáo Viên:** [PHẠM VĂN ĐĂNG]

---

##  Cấu trúc thư mục

```
.
├── backend/                   # Backend Node.js + Express + MongoDB
├── tluan/                     # Frontend ReactJS
├── report/                    # Báo cáo tiểu luận (PDF / Word)
├── playground-1.mongodb.js    # Script thêm dữ liệu MongoDB
└── README.md                  # Hướng dẫn chạy toàn bộ hệ thống
```

---

##  Hướng dẫn cài đặt và chạy dự án

### 1. Cài đặt & chạy **Backend**

```bash
cd backend
npm install
npm start
```

>  Mặc định backend chạy ở `http://localhost:5000`

---

### 2. Cài đặt & chạy **Frontend**

```bash
cd tluan
npm install
npm start
```

>  Proxy đã cấu hình sẵn để frontend gọi API từ backend tại `http://localhost:5000`

---

### 3. Thêm dữ liệu mẫu vào MongoDB

Mở **MongoDB for VS Code** (hoặc Mongo Shell), dán và chạy nội dung trong file:

```
playground-1.mongodb.js
```

 File này sẽ:
- Chọn cơ sở dữ liệu (bạn tự đặt tên)
- Tạo collection `products`
- Thêm 10 sản phẩm mẫu vào collection

> Lưu ý: Đường dẫn ảnh (`img`) trong dữ liệu là nội bộ (`/assets/...`) – dùng để test frontend giao diện là chính.

---

## Các chức năng chính

- Hiển thị danh sách sản phẩm
- Thêm, sửa, xoá sản phẩm
- Upload ảnh (nếu cấu hình backend đúng)
- Kết nối MongoDB
- Giao tiếp frontend-backend qua API
- Bảo mật cơ bản với JWT và bcryptjs (nếu có dùng)

---

##  Công nghệ sử dụng

### Frontend:
- ReactJS
- React Router DOM
- Axios
- Sass
- React Icons
- React Multi Carousel

### Backend:
- Node.js + Express
- MongoDB + Mongoose
- Multer (upload ảnh)
- JWT + bcryptjs
- Dotenv

---

##  Báo cáo tiểu luận

File báo cáo được đặt trong thư mục:

```
report/2200002020_DaoHoangTu_22DTH2A_TieuLuan
```

> Đảm bảo file .docx hoặc .pdf trình bày đầy đủ phần:
> - Giới thiệu đề tài
> - Mô tả công nghệ sử dụng
> - Ảnh chụp giao diện
> - Cấu trúc hệ thống
> - Kết luận

---

##  Ghi chú

- Đảm bảo MongoDB đang chạy (cục bộ hoặc MongoDB Atlas)
- Không cần nộp file `.env` thật – chỉ cần mô tả cấu trúc như trên
- Kiểm tra kỹ `npm install` không lỗi trước khi chạy



