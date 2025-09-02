const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();

// Route thêm sản phẩm vào giỏ hàng
router.post('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { productId, quantity } = req.body;

    // Kiểm tra dữ liệu đầu vào
    if (!productId || quantity <= 0) {
      return res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
    }

    // Lấy giỏ hàng của người dùng
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      // Nếu giỏ hàng chưa tồn tại, tạo mới
      cart = new Cart({ userId, products: [{ productId, quantity }], totalPrice: 0 });
    } else {
      // Nếu giỏ hàng đã tồn tại, kiểm tra sản phẩm
      const existingProduct = cart.products.find((item) => item.productId.toString() === productId);
      if (existingProduct) {
        existingProduct.quantity += quantity;
      } else {
        cart.products.push({ productId, quantity });
      }
    }

    // Tính lại tổng giá
    const updatedCart = await cart.populate('products.productId');
    cart.totalPrice = updatedCart.products.reduce(
      (total, item) => total + item.productId.price * item.quantity,
      0
    );

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    console.error('Lỗi khi thêm sản phẩm vào giỏ hàng:', error.message);
    res.status(500).json({ message: 'Lỗi server, không thể thêm sản phẩm vào giỏ hàng', error: error.message });
  }
});

// Route lấy giỏ hàng của người dùng
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId }).populate('products.productId');
    if (!cart) {
      return res.status(404).json({ message: 'Giỏ hàng không tồn tại' });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.error('Lỗi khi lấy giỏ hàng:', error.message);
    res.status(500).json({ message: 'Lỗi server, không thể lấy giỏ hàng', error: error.message });
  }
});

module.exports = router;
