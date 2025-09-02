const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { SECRET_KEY } = process.env;
const User = require('../models/User'); // Đảm bảo model User đã import đúng

const router = express.Router();

// Hàm tạo token
const generateToken = (userId) => {
  return jwt.sign({ userId }, SECRET_KEY, {
    expiresIn: '1h', // token sẽ hết hạn sau 1 giờ
  });
};

// Đăng ký người dùng mới
router.post('/register', async (req, res) => {
  const { username, name, email, password } = req.body;

  try {
    // Kiểm tra xem email đã tồn tại chưa
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã được sử dụng!" });
    }

    // Mã hóa mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo tài khoản người dùng mới
    const newUser = new User({
      username,
      name,
      email,
      password: hashedPassword,
    });

    // Lưu vào cơ sở dữ liệu
    await newUser.save();

    // Trả về thông báo thành công
    res.status(201).json({ message: "Tài khoản đã được tạo thành công!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Đã xảy ra lỗi trong quá trình đăng ký." });
  }
});


router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Tìm người dùng trong cơ sở dữ liệu bằng email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Người dùng không tồn tại!' });
    }

    // So sánh mật khẩu người dùng gửi với mật khẩu đã mã hóa trong DB
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Mật khẩu không đúng!' });
    }

    // Tạo JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Trả về user và token
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error('Error during login:', error.message);
    res.status(500).json({ message: 'Đã xảy ra lỗi, vui lòng thử lại sau.' });
  }
});


module.exports = router;

// GET tất cả tài khoản
router.get('/', async (req, res) => {
  try {
    const accounts = await User.find({});
    if (accounts.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy tài khoản nào!' });
    }
    res.json(accounts);
  } catch (error) {
    console.error("Error fetching accounts:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// PUT chỉnh sửa tài khoản
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;

  try {
    // Kiểm tra xem email đã tồn tại với một tài khoản khác
    const existingUser = await User.findOne({ email, _id: { $ne: id } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email đã tồn tại' });
    }

    const updatedData = {
      name,
      email,
      role
    };

    if (password) {
      updatedData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      updatedData,
      { new: true, runValidators: true } // Trả về tài khoản đã được cập nhật và chạy các validator
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'Không tìm thấy tài khoản!' });
    }

    res.json(updatedUser);
  } catch (error) {
    console.error("Error updating account:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// DELETE tài khoản
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'Không tìm thấy tài khoản!' });
    }

    res.json({ message: 'Tài khoản đã được xóa thành công' });
  } catch (error) {
    console.error("Error deleting account:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
