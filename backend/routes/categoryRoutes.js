const express = require('express');
const Category = require('../models/Category');
const router = express.Router();

// Route lấy tất cả danh mục
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories); // Trả về danh sách danh mục
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy danh mục', error: error.message });
  }
});

module.exports = router;
