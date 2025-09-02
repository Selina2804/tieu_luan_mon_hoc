import React, { memo, useState, useEffect, useCallback } from "react";
import './style.scss';

const Quantity = ({
    productId,
    productName,
    productImg,
    productPrice,
    quantity: initialQuantity,
    hasAddToCart = true,
    onQuantityChange
}) => {
    const [currentQuantity, setCurrentQuantity] = useState(initialQuantity);

    // Đồng bộ số lượng với props khi props thay đổi
    useEffect(() => {
        setCurrentQuantity(initialQuantity);
    }, [initialQuantity]);

    // Hàm giảm số lượng
    const handleDecrease = useCallback(() => {
        if (currentQuantity > 1) {
            const newQuantity = currentQuantity - 1;
            setCurrentQuantity(newQuantity);
            onQuantityChange(newQuantity); // Gọi hàm cập nhật số lượng ở component cha
        }
    }, [currentQuantity, onQuantityChange]);

    // Hàm tăng số lượng
    const handleIncrease = useCallback(() => {
        const newQuantity = currentQuantity + 1;
        setCurrentQuantity(newQuantity);
        onQuantityChange(newQuantity); // Gọi hàm cập nhật số lượng ở component cha
    }, [currentQuantity, onQuantityChange]);

    // Hàm thêm sản phẩm vào giỏ hàng
    const handleAddToCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Kiểm tra nếu sản phẩm đã có trong giỏ hàng
        const existingProduct = cart.find(item => item.id === productId);

        if (existingProduct) {
            // Nếu có, tăng số lượng sản phẩm lên
            existingProduct.quantity += currentQuantity;
        } else {
            // Nếu chưa có, thêm sản phẩm mới vào giỏ
            cart.push({
                id: productId,
                name: productName,
                img: productImg,
                price: productPrice,
                quantity: currentQuantity
            });
        }

        // Cập nhật giỏ hàng vào localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Thông báo cho người dùng
        alert(`Đã thêm ${currentQuantity} sản phẩm ${productName} vào giỏ hàng`);
    };

    return (
        <div className="quantity-container">
            <div className="quantity">
                <span className="qtybtn" onClick={handleDecrease}>-</span>
                <input
                    type="number"
                    value={currentQuantity}
                    min="1"
                    step="1"
                    readOnly // Không cho phép chỉnh trực tiếp
                />
                <span className="qtybtn" onClick={handleIncrease}>+</span>
            </div>
            {hasAddToCart && (
                <button
                    type="button"
                    className="button-submit"
                    onClick={handleAddToCart}
                >
                    Thêm giỏ hàng
                </button>
            )}
        </div>
    );
};

export default memo(Quantity);
