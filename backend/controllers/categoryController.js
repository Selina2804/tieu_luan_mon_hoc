const express = require('express');
const Category = require('../models/Category'); // Đảm bảo bạn có mô hình Category
const router = express.Router();

// Route lấy tất cả danh mục
router.get('/', async (req, res) => {
  try {
    // Lấy danh sách tất cả các danh mục
    const categories = await Category.find();

    // Nếu không có danh mục nào trong CSDL
    if (categories.length === 0) {
      return res.status(404).json({ message: 'Không có danh mục nào.' });
    }

    // Trả về danh sách danh mục
    res.json(categories); 
  } catch (error) {
    // Xử lý lỗi khi truy vấn MongoDB
    res.status(500).json({ message: 'Lỗi khi lấy danh mục', error: error.message });
  }
});

module.exports = router;
