import React, { useEffect, useState, memo } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Breadcrumb from "../theme/breadcrumb";
import { ProductCard } from "../../../component";
import { categories } from "../theme/header";
import { Link } from 'react-router-dom';
import "./style.scss";

const ProductsPage = () => {
  const sorts = [
    "Giá thấp đến cao",
    "Giá cao đến thấp",
    "Mới đến cũ",
    "Cũ đến mới",
    "Bán chạy nhất",
    "Đang giảm giá",
  ];

  const [products, setProducts] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSort, setSelectedSort] = useState(sorts[0]);
  const { category } = useParams();

  useEffect(() => {
    const decodedCategory = decodeURIComponent(category || ""); // Giải mã URI
    console.log("Category đã giải mã:", decodedCategory);

    const fetchProducts = () => {
      axios
        .get(`/api/products`, {
          params: {
            category: decodedCategory,
            minPrice: priceRange.min,
            maxPrice: priceRange.max,
            search: searchQuery,
            sort: selectedSort,
          },
        })
        .then((response) => {
          console.log("Dữ liệu trả về từ API:", response.data);
          setProducts(response.data);
        })
        .catch((error) => {
          console.error("Lỗi khi lấy sản phẩm:", error);
        });
    };

    fetchProducts();
  }, [category, priceRange, searchQuery, selectedSort]);

  return (
    <>
      <Breadcrumb name="Danh sách sản phẩm" />
      <div className="container">
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-3 col-md-12 col-sm-12 col-xs-12">
            <div className="sidebar">
              <div className="sidebar__item">
                <h2>Tìm kiếm</h2>
                <input
                  type="text"
                  placeholder="Nhập từ khóa..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="sidebar__item">
                <h2>Mức giá</h2>
                <div className="price-range-wrap">
                  <div>
                    <p>Từ:</p>
                    <input
                      type="number"
                      min={0}
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange((prev) => ({ ...prev, min: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <p>Đến:</p>
                    <input
                      type="number"
                      min={0}
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange((prev) => ({ ...prev, max: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="sidebar__item">
                <h2>Sắp xếp</h2>
                <div className="tags">
                  {sorts.map((item, index) => (
                    <div
                      className={`tag ${selectedSort === item ? "active" : ""}`}
                      key={index}
                      onClick={() => setSelectedSort(item)}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="sidebar__item">
                <h2>Thể loại khác</h2>
                <ul>
                  {categories.map((cat, index) => (
                    <li key={index}>
                      <Link to={`/san-pham/${encodeURIComponent(cat)}`}>{cat}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Danh sách sản phẩm */}
          <div className="col-lg-9 col-md-12 col-sm-12 col-xs-12">
            <div className="row">
              {products.length > 0 ? (
                products.map((product) => (
                  <div className="col-lg-4 col-md-4 col-sm-6 col-xs-12" key={product._id}>
                    <ProductCard
                      id={product._id}
                      name={product.name}
                      img={`http://localhost:5000${product.img}`}  // Đảm bảo đường dẫn hình ảnh đúng
                      price={product.price}
                    />
                  </div>
                ))
              ) : (
                <p>Không có sản phẩm nào.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(ProductsPage);
