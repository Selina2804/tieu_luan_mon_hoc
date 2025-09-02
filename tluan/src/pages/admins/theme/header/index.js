import React, { memo } from "react";
import { ROUTERS } from "../../../../utils/router";
import { useLocation, useNavigate } from "react-router-dom";
import { AiOutlineLogout, AiOutlineProduct, AiOutlineShoppingCart, AiOutlineUser } from "react-icons/ai";
import "./style.scss";

const HeaderAd = ({ ...props }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
        path: ROUTERS.ADMIN.ORDERS,
        onclick: () => navigate(ROUTERS.ADMIN.ORDERS),
        label: "Đặt Hàng",
        icon: <AiOutlineShoppingCart />,
    },
    {
        path: ROUTERS.ADMIN.ACCOUNT,
        onclick: () => navigate(ROUTERS.ADMIN.ACCOUNT),
        label: "Quản Lý Tài Khoản",
        icon: <AiOutlineUser />,
    },
    {
        path: ROUTERS.ADMIN.PRODUCTSAD,
        onclick: () => navigate(ROUTERS.ADMIN.PRODUCTSAD),
        label: "Quản Lý Sản Phẩm",
        icon: <AiOutlineProduct />, // Đảm bảo đã import icon này
    },
    {
        path: ROUTERS.ADMIN.LOGOUT,
        onclick: () => {
            localStorage.removeItem("userRole");
            navigate(ROUTERS.USER.LOGIN); 
        },
        label: "Đăng Xuất",
        icon: <AiOutlineLogout />,
    },
];

  return (
    <div className="admin__header" {...props}>
      <nav className="admin__header__nav">
        {navItems.map(({ path, onclick, label, icon }) => (
          <div
            key={path}
            className={`admin__header__nav-item ${location.pathname.includes(path) ? "admin__header__nav-item--active" : ""}`}
            onClick={onclick}
          >
            <span className="admin__header__nav-icon">{icon}</span>
            <span>{label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default memo(HeaderAd);
