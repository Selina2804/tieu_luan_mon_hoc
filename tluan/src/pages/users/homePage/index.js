import React, { useState, useEffect, memo } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import axios from "axios";
import quanao1 from "../../../assets/users/images/categories/quanao1.png"; 
import quanao2 from "../../../assets/users/images/categories/ao1.png"; 
import quanao3 from "../../../assets/users/images/categories/quan1.png"; 
import quanao4 from "../../../assets/users/images/categories/non1.png"; 
import quanao5 from "../../../assets/users/images/categories/giay1.png"; 
import banner1 from "../../../assets/users/images/banner/banner1.png";
import banner2 from "../../../assets/users/images/banner/banner2.png";
import './style.scss';
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { ProductCard } from '../../../component';

const HomePage = () => {
    const responsive = {
        superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
        desktop: { breakpoint: { max: 3000, min: 1024 }, items: 4 },
        tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
        mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
    };

    const sliderItems = [
        { bgImg: quanao1, name: "Quần Áo " },
        { bgImg: quanao2, name: "Áo" },
        { bgImg: quanao3, name: "Quần" },
        { bgImg: quanao4, name: "Phụ kiện " },
        { bgImg: quanao5, name: "Giày" }
    ];

    // State lưu danh sách sản phẩm từ API
    const [featuredProducts, setFeaturedProducts] = useState([]);

    // Gọi API để lấy sản phẩm
    useEffect(() => {
        axios
            .get("/api/products") // Đảm bảo API này đúng với backend của bạn
            .then((response) => {
                setFeaturedProducts(response.data);
            })
            .catch((error) => {
                console.error("Lỗi khi lấy sản phẩm:", error);
            });
    }, []);

    // Hàm render các sản phẩm theo phân loại
    const renderFeaturedProducts = (data) => {
        const tabList = [];
        const tabPanels = [];

        // Kiểm tra xem dữ liệu có tồn tại và đúng cấu trúc không
        if (data && Array.isArray(data)) {

            // Các tab cho từng phân loại
            const categories = ["Quần áo","Áo", "Quần", "Giày", "Phụ kiện"];
            
            categories.forEach((category, index) => {
                tabList.push(<Tab key={index}>{category}</Tab>);

                const categoryProducts = data.filter((product) => product.category === category);
                const tabPanel = categoryProducts.map((product) => (
                    <div className="col-lg-3 col-md-4 col-sm-6 col-xs-12" key={product._id}>
                        <ProductCard 
                            id={product._id} 
                            name={product.name} 
                            img={`http://localhost:5000${product.img}`} 
                            price={product.price} 
                        />
                        {/* Hiển thị phân loại (category) */}
                        <p className="product-category">Loại: {product.category || "Chưa phân loại"}</p>
                    </div>
                ));

                tabPanels.push(<TabPanel key={index}><div className="row">{tabPanel}</div></TabPanel>);
            });
        } else {
            console.error("Dữ liệu sản phẩm không hợp lệ:", data);
        }

        return (
            <Tabs>
                <TabList>{tabList}</TabList>
                {tabPanels}
            </Tabs>
        );
    };

    return (
        <>
            {/* Categories Begin */}
            <div className="container container__categories_slider">
                <Carousel responsive={responsive} className="categories_slider">
                    {sliderItems.map((item, key) => (
                        <div
                            className="categories_slider_item"
                            style={{ backgroundImage: `url(${item.bgImg})` }}
                            key={key}
                        >
                            <p>{item.name}</p>
                        </div>
                    ))}
                </Carousel>
            </div>
            {/* Categories End */}

            {/* Featured Products Begin */}
            <div className="container">
                <div className="featured">
                    <div className="section-title">
                        <h2>Sản phẩm nổi bật</h2>
                    </div>
                    {/* Kiểm tra xem có sản phẩm để render không */}
                    {featuredProducts.length > 0 ? renderFeaturedProducts(featuredProducts) : <p>Đang tải sản phẩm...</p>}
                </div>
            </div>
            {/* Featured Products End */}

            {/* Banner Begin */}
            <div className="container">
                <div className="banner">
                    <div className="banner__pic">
                        <img src={banner1} alt="banner" />
                    </div>
                    <div className="banner__pic">
                        <img src={banner2} alt="banner" />
                    </div>
                </div>
            </div>
            {/* Banner End */}
        </>
    );
};

export default memo(HomePage);
