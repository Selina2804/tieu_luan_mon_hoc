import React, { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ROUTERS } from "../../../utils/router";
import "./style.scss";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleInputChange = (setter) => (e) => {
    setter(e.target.value);
    setError(""); // Xóa thông báo lỗi khi người dùng nhập
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset lỗi trước mỗi lần submit

    try {
        // Gửi yêu cầu đăng nhập đến backend
        const response = await axios.post("/api/users/login", { email, password });

        // Lấy thông tin user và token từ response
        const { user, token: authToken } = response.data;

        if (authToken && user) {
            // Lưu token và vai trò của user vào localStorage
            localStorage.setItem("authToken", authToken);
            localStorage.setItem("user", JSON.stringify(user)); // Lưu thông tin người dùng vào localStorage

            // Điều hướng dựa trên vai trò
            if (user.role === "admin") {
                navigate(ROUTERS.ADMIN.ORDERS);
            } else {
                navigate(ROUTERS.USER.HOME);
            }
        } else {
            throw new Error("Thông tin đăng nhập không hợp lệ!");
        }
    } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Đăng nhập thất bại!");
    }
};


  return (
    <div className="login">
      <div className="login__container">
        <h2 className="login__title">TRUY CẬP HỆ THỐNG QUẢN TRỊ</h2>
        {error && <p className="login__error">{error}</p>}
        <form className="login__form" onSubmit={handleSubmit}>
          <div className="login__form-group">
            <label htmlFor="email" className="login__label">
              Đăng nhập Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleInputChange(setEmail)}
              required
            />
          </div>
          <div className="login__form-group">
            <label htmlFor="password" className="login__label">
              Mật khẩu
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={handleInputChange(setPassword)}
              required
            />
          </div>
          <button type="submit" className="login__button">
            ĐĂNG NHẬP
          </button>
        </form>
        <br />
        <p className="login__register">
          Bạn chưa có tài khoản?{" "}
          <span
            className="login__link"
            onClick={() => navigate(ROUTERS.USER.REGISTER)}
          >
            Đăng ký
          </span>
        </p>
      </div>
    </div>
  );
};

export default memo(LoginPage);
