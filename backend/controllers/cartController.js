// controllers/cartController.js
const Cart = require('../models/Cart');  // Mô hình giỏ hàng
const Product = require('../models/Product');  // Mô hình sản phẩm

// Thêm sản phẩm vào giỏ hàng
const addToCart = async (req, res) => {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
        return res.status(400).json({ message: "Thiếu thông tin sản phẩm hoặc số lượng" });
    }

    try {
        // Kiểm tra xem sản phẩm có tồn tại không
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Sản phẩm không tồn tại" });
        }

        // Tìm giỏ hàng của người dùng, nếu không có thì tạo mới
        let cart = await Cart.findOne({ userId: req.user._id });  // Giả sử bạn đã xác thực người dùng với JWT
        if (!cart) {
            cart = new Cart({ userId: req.user._id, items: [] });
        }

        // Kiểm tra nếu sản phẩm đã có trong giỏ hàng
        const productIndex = cart.items.findIndex(item => item.productId.toString() === productId);
        if (productIndex > -1) {
            cart.items[productIndex].quantity += quantity;  // Tăng số lượng nếu sản phẩm đã có trong giỏ hàng
        } else {
            cart.items.push({ productId, quantity, price: product.price });
        }

        // Lưu lại giỏ hàng
        await cart.save();
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: "Lỗi khi thêm sản phẩm vào giỏ hàng", error });
    }
};

module.exports = { addToCart };
