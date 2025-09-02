const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

// Lấy danh sách đơn hàng
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find(); // Lấy tất cả đơn hàng
    res.status(200).json(orders);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server, không thể lấy danh sách đơn hàng." });
  }
});

// Tạo đơn hàng (checkout)
router.post('/', async (req, res) => {
  const { userInfo, cartItems, totalAmount } = req.body;

  if (!userInfo || !cartItems || !totalAmount) {
    return res.status(400).json({ message: "Dữ liệu không hợp lệ" });
  }

  try {
    // Tạo đơn hàng mới
    const newOrder = new Order({
      userInfo,
      cartItems,
      totalAmount,
      status: 'pending', // Trạng thái mặc định
    });

    await newOrder.save();
    res.status(201).json({ message: "Đơn hàng đã được tạo thành công", order: newOrder });
  } catch (error) {
    console.error('Lỗi khi tạo đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi hệ thống, vui lòng thử lại!' });
  }
});

// Xóa đơn hàng
router.delete('/:orderId', async (req, res) => {
  const { orderId } = req.params;

  try {
    await Order.findByIdAndDelete(orderId);
    res.status(200).json({ message: "Đơn hàng đã được xóa thành công." });
  } catch (error) {
    console.error("Lỗi khi xóa đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server, không thể xóa đơn hàng." });
  }
});

// Cập nhật trạng thái đơn hàng
router.put('/:orderId/status', async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Trạng thái không hợp lệ." });
  }

  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    if (!updatedOrder) {
      return res.status(404).json({ message: "Không tìm thấy đơn hàng." });
    }
    res.status(200).json({ message: "Cập nhật trạng thái thành công.", order: updatedOrder });
  } catch (error) {
    console.error("Lỗi khi cập nhật trạng thái đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server, không thể cập nhật trạng thái." });
  }
});

module.exports = router;
