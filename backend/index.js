// Import các thư viện cần thiết
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcryptjs');

// Import Routes
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const featuredProductRoutes = require('./routes/featuredProductRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Import Models
const User = require('./models/User'); // Model User

dotenv.config(); // Load biến môi trường từ file .env

// Khởi tạo Express app
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Chỉ định domain được phép truy cập
}));
app.use(express.json()); // Xử lý dữ liệu JSON từ client
app.use('/assets', express.static(path.join(__dirname, 'public/assets'))); // Cung cấp tệp tĩnh

// Cấu hình strictQuery cho Mongoose
mongoose.set('strictQuery', false);

// Kết nối MongoDB
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('Kết nối MongoDB thành công'))
  .catch((err) => {
    console.error('Lỗi kết nối MongoDB:', err.message);
    process.exit(1); // Dừng server nếu không thể kết nối MongoDB
  });

// Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/featured-products', featuredProductRoutes);
app.use('/api/orders', orderRoutes);

// Route mặc định khi không tìm thấy
app.use((req, res) => {
  res.status(404).json({ message: 'Route không tồn tại' });
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
  console.error('Lỗi xảy ra:', err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Tạo tài khoản admin nếu chưa có
(async () => {
  try {
    const email = 'admin@example.com'; // Email của tài khoản admin
    const password = 'admin123'; // Mật khẩu mặc định
    const user = await User.findOne({ email });

    if (!user) {
      // Tạo tài khoản admin nếu chưa tồn tại
      const hashedPassword = await bcrypt.hash(password, 10);
      const admin = new User({
        name: 'Admin',
        email,
        password: hashedPassword,
        role: 'admin', // Phân quyền admin
      });
      await admin.save();
      console.log('Tài khoản admin đã được tạo thành công');
    } else {
      console.log('Tài khoản admin đã tồn tại');
    }
  } catch (error) {
    console.error('Lỗi khi tạo hoặc kiểm tra tài khoản admin:', error.message);
  }
})();

// Khởi động server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
