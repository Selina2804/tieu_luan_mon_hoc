const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Product = require('../models/Product');  // Đảm bảo rằng mô hình Product tồn tại

const router = express.Router();

// Kiểm tra và tạo thư mục uploads nếu chưa tồn tại
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Cấu hình Multer để lưu ảnh vào thư mục 'uploads'
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Lưu ảnh vào thư mục uploads
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Tên tệp là thời gian hiện tại + phần mở rộng của tệp
  },
});
const upload = multer({ storage: storage });

// Route POST để thêm sản phẩm
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, price, quantity, category } = req.body;
    const image = req.file; // Lấy ảnh từ request

    // Kiểm tra dữ liệu cần thiết
    if (!name || !price || !quantity || !category) {
      return res.status(400).json({ message: 'Thông tin sản phẩm không đầy đủ.' });
    }

    // Kiểm tra ảnh
    if (!image) {
      return res.status(400).json({ message: 'Vui lòng chọn một ảnh sản phẩm.' });
    }

    // Kiểm tra price và quantity có phải là số hợp lệ
    if (isNaN(price) || price <= 0) {
      return res.status(400).json({ message: 'Giá sản phẩm không hợp lệ.' });
    }
    if (isNaN(quantity) || quantity <= 0) {
      return res.status(400).json({ message: 'Số lượng sản phẩm không hợp lệ.' });
    }

    // Tạo sản phẩm mới và lưu vào DB
    const newProduct = new Product({
      name,
      price,
      quantity,
      category,
      img: `/uploads/${image.filename}`, // Đường dẫn ảnh
    });

    await newProduct.save(); // Lưu sản phẩm vào cơ sở dữ liệu
    res.status(201).json(newProduct); // Trả về sản phẩm đã tạo
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ message: 'Không thể thêm sản phẩm.' });
  }
});

// API để lấy danh sách sản phẩm
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;  // Lấy category từ query parameter
    const filter = category ? { category: category } : {};  // Nếu có category thì lọc theo category

    const products = await Product.find(filter); // Lấy sản phẩm theo thể loại nếu có
    res.json(products); // Trả về danh sách sản phẩm
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy sản phẩm', error: error.message });
  }
});

// API để xóa sản phẩm
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id); // Tìm sản phẩm theo ID và xóa
    if (!product) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }
    res.json({ message: `Sản phẩm ${req.params.id} đã được xóa.` }); // Thông báo đã xóa thành công
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi xóa sản phẩm', error: error.message });
  }
});

// Route GET để lấy sản phẩm theo ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id); // Tìm sản phẩm theo ID

    if (!product) {
      return res.status(404).json({ message: 'Sản phẩm không tìm thấy' });
    }

    res.json(product); // Trả về thông tin sản phẩm nếu tìm thấy
  } catch (error) {
    console.error('Lỗi khi lấy sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi khi lấy sản phẩm', error: error.message });
  }
});

module.exports = router;
