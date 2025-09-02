import React, { memo, useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { Quantity } from "../../../component";
import { useNavigate } from "react-router-dom";
import { formatter } from "../../../utils/fomater";
import Breadcrumb from "../theme/breadcrumb";
import { ROUTERS } from "../../../utils/router";
import axios from "axios";
import "./style.scss";

const ShoppingCartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);

    const user = JSON.parse(localStorage.getItem("user"));
    setIsLoggedIn(!!user);
  }, []);

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn đang trống. Vui lòng thêm sản phẩm vào giỏ hàng.");
      return;
    }
  
    if (!isLoggedIn) {
      alert("Vui lòng đăng nhập để thanh toán.");
      navigate(ROUTERS.USER.LOGIN);
      return;
    }
  
    try {
      const totalAmount = getTotalAmount();
      const userInfo = JSON.parse(localStorage.getItem("user")); // Lấy thông tin người dùng từ localStorage
      const response = await axios.post("http://localhost:5000/api/orders", {
        userInfo, // Gửi thông tin người dùng
        cartItems,
        totalAmount,
      });
  
      if (response.status === 201) { // Kiểm tra phản hồi từ server
        alert("Thanh toán thành công!");
  
        // Reset giỏ hàng
        setCartItems([]);
        localStorage.removeItem("cart");
  
        // Không cần sử dụng newOrder nữa
        // Không cần lưu trữ đơn hàng nữa
      } else {
        alert("Đã xảy ra lỗi. Vui lòng thử lại.");
      }
    } catch (error) {
      console.error("Lỗi khi xử lý thanh toán:", error);
      alert("Đã xảy ra lỗi. Vui lòng thử lại.");
    }
  };
  

  return (
    <>
      <Breadcrumb name="Giỏ hàng" />
      <div className="container">
        <div className="table__cart">
          <table>
            <thead>
              <tr>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th>Xóa</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <tr key={item.id}>
                    <td className="shopping__cart__item">
                      <img src={item.img} alt={item.name} className="table__cart_img" />
                      <h4>{item.name}</h4>
                    </td>
                    <td>{formatter(item.price)}</td>
                    <td>
                      <Quantity
                        quantity={item.quantity}
                        hasAddToCart={false}
                        onQuantityChange={(newQuantity) => handleUpdateQuantity(item.id, newQuantity)}
                      />
                    </td>
                    <td>{formatter(item.price * item.quantity)}</td>
                    <td className="icon__close">
                      <AiOutlineClose onClick={() => handleRemoveItem(item.id)} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">Giỏ hàng của bạn đang trống!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
            <div className="shopping__continue">
              <h3>Mã giảm giá</h3>
              <div className="shopping__discount">
                <input
                  placeholder="Nhập mã giảm giá"
                  disabled
                  title="Tính năng chưa được triển khai"
                />
                <button type="button" className="button-submit" disabled>
                  Áp dụng
                </button>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
            <div className="shopping__checkout">
              <h2>Tổng tiền: </h2>
              <ul>
                <li>
                  Số lượng: <span>{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
                </li>
                <li>
                  Thành tiền: <span>{formatter(getTotalAmount())}</span>
                </li>
              </ul>
              <button type="button" className="button-submit" onClick={handleCheckout}>
                Thanh toán
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(ShoppingCartPage);
