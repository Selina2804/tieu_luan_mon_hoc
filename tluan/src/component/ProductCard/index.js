import React, { memo } from "react";
import { Link } from "react-router-dom";
import { AiOutlineEye, AiOutlineShoppingCart } from "react-icons/ai";
import './style.scss';

const ProductCard = ({ id, name, img, price }) => {
    const handleAddToCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find(item => item.id === id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({ id, name, img, price, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(`Đã thêm 1 sản phẩm ${name} vào giỏ hàng`);
    };

    return (
        <div className="featured__item">
            <div className="featured__item__pic" style={{ backgroundImage: `url(${img})` }}>
                <ul className="featured__item__pic__hover">
                    <li>
                        <Link to={`/san-pham/chi-tiet/${id}`}>
                            <AiOutlineEye />
                        </Link>
                    </li>
                    <li>
                        <button onClick={handleAddToCart} className="btn-add-to-cart">
                            <AiOutlineShoppingCart />
                        </button>
                    </li>
                </ul>
            </div>
            <div className="featured__item__text">
                <h6>{name}</h6>
                <h5>{price.toLocaleString()} VND</h5>
            </div>
        </div>
    );
};

export default memo(ProductCard);
