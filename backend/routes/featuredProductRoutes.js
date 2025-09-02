// routes/featured-products.js
const express = require('express');
const router = express.Router();

// Mock dữ liệu sản phẩm nổi bật
router.get('/', (req, res) => {
  // Trả về sản phẩm nổi bật theo từng loại
  res.json({
    'Quần Áo': [
      { name: 'Quần Áo', img: '/assets/users/images/quanao1.png', price: 90000, description: 'Bộ quần áo thời trang cao cấp cho nam nữ.' },
      { name: 'Quần Áo 2', img: '/assets/users/images/quanao2.png', price: 95000, description: 'Bộ quần áo sang trọng và thời thượng.' },
    ],
    'Áo': [
      { name: 'Áo', img: '/assets/users/images/ao1.png', price: 50000, description: 'Áo phông thoải mái, thích hợp cho mọi thời tiết.' },
      { name: 'Áo 2', img: '/assets/users/images/ao2.png', price: 55000, description: 'Áo kiểu thời trang, thiết kế trẻ trung.' },
    ],
    'Quần': [
      { name: 'Quần', img: '/assets/users/images/quan1.png', price: 50000, description: 'Quần jeans chất lượng cao, phong cách hiện đại.' },
      { name: 'Quần 2', img: '/assets/users/images/quan2.png', price: 52000, description: 'Quần tây lịch sự, thích hợp cho công sở.' },
    ],
    'Phụ kiện': [
      { name: 'Nón', img: '/assets/users/images/non1.png', price: 30000, description: 'Nón thời trang phù hợp với mọi lứa tuổi.' },
      { name: 'Nón 2', img: '/assets/users/images/non2.png', price: 32000, description: 'Nón thể thao năng động cho mọi hoạt động.' },
    ],
    'Giày': [
      { name: 'Giày', img: '/assets/users/images/giay1.png', price: 100000, description: 'Giày thể thao thoải mái và bền.' },
      { name: 'Giày 2', img: '/assets/users/images/giay2.png', price: 110000, description: 'Giày thể thao chất lượng cao, bền bỉ và thoải mái.' },
    ],
  });
});

module.exports = router;
