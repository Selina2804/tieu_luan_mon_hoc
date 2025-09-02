import React, { memo, useState } from "react";
import "./style.scss";
import { useNavigate } from "react-router-dom";
import { ROUTERS } from "../../../utils/router";
import axios from "axios";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(""); // Thêm state cho tên đăng nhập
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // State cho thông báo thành công

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Mật khẩu không khớp!");
      return;
    }

    try {
      // Gửi yêu cầu đăng ký
      await axios.post("/api/users/register", {
        username, // Thêm tên đăng nhập
        name,
        email,
        password,
      });

      // Hiển thị thông báo thành công
      setSuccessMessage("Bạn đã đăng ký thành công! Vui lòng đăng nhập.");
      
      // Chuyển hướng đến trang đăng nhập sau một khoảng thời gian ngắn
      setTimeout(() => {
        navigate(ROUTERS.USER.LOGIN);
      }, 2000); // 2 giây

    } catch (err) {
      setError(err.response?.data?.message || "Đăng ký thất bại!");
    }
  };

  return (
    <div className="register">
      <div className="register__container">
        <h2 className="register__title">ĐĂNG KÝ TÀI KHOẢN</h2>
        {error && <p className="register__error">{error}</p>}
        {successMessage && <p className="register__success">{successMessage}</p>} {/* Thông báo thành công */}
        <br/>
        <form className="register__form" onSubmit={handleSubmit}>
          <div className="register__form-group">
            <label htmlFor="username" className="register__label">
             Họ và Tên
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="register__form-group">
            <label htmlFor="name" className="register__label">
             Tên đăng nhập
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="register__form-group">
            <label htmlFor="email" className="register__label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="register__form-group">
            <label htmlFor="password" className="register__label">
              Mật khẩu
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="register__form-group">
            <label htmlFor="confirmPassword" className="register__label">
              Xác nhận mật khẩu
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="register__button">
            ĐĂNG KÝ
          </button>
        </form>
        <br />
        <p className="register__login">
          Bạn đã có tài khoản?{" "}
          <span
            className="register__link"
            onClick={() => navigate(ROUTERS.USER.LOGIN)}
          >
            Đăng nhập
          </span>
        </p>
      </div>
    </div>
  );
};

export default memo(RegisterPage);
