import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // Import useParams
import Breadcrumb from "../theme/breadcrumb";
import "./style.scss";
import { AiOutlineEye, AiOutlineFacebook, AiOutlineInstagram } from "react-icons/ai";
import { formatter } from "../../../utils/fomater";
import { ProductCard, Quantity } from "../../../component"; // Đảm bảo bạn đã có component Quantity
import axios from 'axios';

const ProductDetailPage = () => {
    const { id } = useParams(); // Sử dụng useParams để lấy id từ URL
    const [product, setProduct] = useState(null);
    const [similarProducts, setSimilarProducts] = useState([]); // State để lưu sản phẩm tương tự
    const [currentQuantity, setCurrentQuantity] = useState(1); // Quản lý số lượng sản phẩm được chọn

    useEffect(() => {
        // Gọi API để lấy sản phẩm theo id
        axios.get(`http://localhost:5000/api/products/${id}`)
            .then((response) => {
                setProduct(response.data);  // Lưu sản phẩm vào state
                setSimilarProducts(response.data.similarProducts || []);  // Lưu sản phẩm tương tự nếu có
            })
            .catch((error) => {
                console.error("Lỗi khi lấy sản phẩm:", error);
            });
    }, [id]);

    // Hàm thay đổi số lượng
    const handleQuantityChange = (newQuantity) => {
        setCurrentQuantity(newQuantity); // Cập nhật số lượng sản phẩm khi người dùng thay đổi
    };

    if (!product) {
        return <div>Đang tải thông tin sản phẩm...</div>;
    }

    return (
        <>
            <Breadcrumb name="Chi tiết sản phẩm" />
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12 product__detail__pic">
                        <img src={`http://localhost:5000${product.img}`} alt="product-pic" />
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12 product__detail__text">
                        <h2>{product.name}</h2>
                        <div className="seen-icon">
                            <AiOutlineEye />
                            {`20 (lượt xem)`}
                        </div>
                        <h3>{formatter(product.price)}</h3>
                        <br />
                        <p>{product.description}</p>
                        <br />
                        <Quantity
                            productId={product._id}
                            productName={product.name}
                            productImg={product.img}
                            productPrice={product.price}
                            onQuantityChange={handleQuantityChange} // Truyền hàm này vào Quantity
                            quantity={currentQuantity} // Truyền số lượng hiện tại vào
                        />
                        <ul>
                            <p>
                                **Horizon Shop** là cửa hàng thời trang nổi bật, chuyên cung cấp các bộ sưu tập quần áo thời trang hiện đại và sang trọng. Tại đây, bạn có thể tìm thấy những bộ trang phục phù hợp cho mọi dịp, từ những bộ đồ công sở thanh lịch đến các bộ đồ dạo phố năng động và thoải mái. **Horizon Shop** luôn cam kết cung cấp những sản phẩm chất lượng cao, với kiểu dáng đẹp mắt và hợp thời trang.
                            </p>
                            <li>
                                <b>Tình trạng: </b>
                                <span>Còn hàng</span>
                            </li>
                            <li>
                                <b>Số lượng: </b>
                                <span>{product.quantity}</span>
                            </li>
                            <li>
                                <b>Chia sẻ: </b>
                                <span>
                                    <AiOutlineFacebook />
                                    <AiOutlineInstagram />
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="product__detail__tab">
                    <h4>Thông tin chi tiết</h4>
                    <div>
                        <ul>
                            <li>
                                <p>
                                    Sản phẩm này được làm từ chất liệu vải cao cấp, mềm mại, thoáng mát, phù hợp với nhiều mùa trong năm. Được thiết kế với phong cách trẻ trung, hiện đại, sản phẩm này sẽ mang lại cho bạn cảm giác thoải mái khi mặc.
                                </p>
                            </li>
                            <li>
                                <p>Thiết kế thời trang, dễ dàng phối hợp với nhiều phong cách khác nhau.</p>
                            </li>
                            <li>
                                <p>Chất liệu vải dày dặn nhưng vẫn thoáng khí, thích hợp với khí hậu nóng bức.</p>
                            </li>
                            <li>
                                <p>Được sản xuất với các công nghệ tiên tiến, đảm bảo bền đẹp theo thời gian.</p>
                            </li>
                            <li>
                                <p>Các chi tiết nhỏ như nút bấm và đường chỉ may được gia công tỉ mỉ, tạo nên sản phẩm chất lượng cao.</p>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="section-title">
                    <h2>Sản phẩm tương tự</h2>
                </div>
                <div className="row">
                    {/* Kiểm tra nếu sản phẩm tương tự có tồn tại và là mảng */}
                    {similarProducts.length > 0 ? (
                        similarProducts.map((item) => (
                            <div key={item._id} className="col-lg-3 col-md-4 col-sm-6 col-xs-12">
                                <ProductCard img={item.img} name={item.name} price={item.price} id={item._id} />
                            </div>
                        ))
                    ) : (
                        <p>Không có sản phẩm tương tự.</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default ProductDetailPage;
