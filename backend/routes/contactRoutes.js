const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();
const bodyParser = require("body-parser");

router.use(bodyParser.json());

router.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Tất cả các trường là bắt buộc." });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, // Gmail chủ shop
        pass: process.env.GMAIL_PASS, // Mật khẩu ứng dụng
      },
    });

    const mailOptions = {
      from: email,
      to: process.env.GMAIL_USER, // Gmail chủ shop
      subject: `Liên hệ từ ${name}`,
      text: `Họ và tên: ${name}\nEmail: ${email}\nTin nhắn: ${message}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Email đã được gửi thành công!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi khi gửi email." });
  }
});

module.exports = router;
