const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Tên danh mục bắt buộc
      unique: true,   // Đảm bảo tên danh mục là duy nhất
      trim: true,     // Loại bỏ khoảng trắng thừa ở đầu và cuối
    },
    image: {
      type: String,
      required: false, // Hình ảnh là tùy chọn
    },
    description: {
      type: String,
      required: false, // Mô tả là tùy chọn
      trim: true,      // Loại bỏ khoảng trắng thừa
    },
  },
  { timestamps: true } // Tự động tạo trường createdAt và updatedAt
);

module.exports = mongoose.model('Category', categorySchema);
