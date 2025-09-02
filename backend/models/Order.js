const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userInfo: {
    name: String,
    email: String,
  },
  cartItems: [{
    productId: mongoose.Schema.Types.ObjectId,
    quantity: Number,
  }],
  totalAmount: Number,
  status: {
    type: String,
    default: 'pending',
  },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
