const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  img: { type: String, required: true }, // Đường dẫn ảnh
  category: { type: String, required: true }, // Danh mục sản phẩm
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;