import React, { memo, useEffect, useState } from "react";
import "./style.scss";
import axios from "axios";

const ProductsAdPage = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    image: null,
    category: "",
  });

  const categories = ["Quần áo", "Áo", "Quần", "Giày", "Phụ kiện"]; // Các danh mục có sẵn

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/api/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Không thể tải danh sách sản phẩm.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product._id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = async () => {
    const formData = new FormData();
    formData.append('name', newProduct.name);
    formData.append('price', newProduct.price);
    formData.append('quantity', newProduct.quantity);
    formData.append('category', newProduct.category);
  
    // Kiểm tra nếu có ảnh thì thêm vào formData
    if (newProduct.image) formData.append('image', newProduct.image);
  
    try {
      const response = await axios.post('http://localhost:5000/api/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setProducts((prev) => [...prev, response.data]);
      alert('Thêm sản phẩm thành công!');
      setNewProduct({ name: '', price: '', quantity: '', image: null, category: '' });
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Không thể thêm sản phẩm.');
    }
  };
  const handleDeleteProduct = async (productId) => {
    try {
      await axios.delete(`/api/products/${productId}`);
      setProducts((prev) => prev.filter((product) => product._id !== productId));
      alert(`Xóa sản phẩm ${productId} thành công.`);
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Không thể xóa sản phẩm.");
    }
  };

  return (
    <div className="products-page">
      <h1>Danh sách Sản Phẩm</h1>

      <div className="products-search">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên hoặc mã sản phẩm..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <div className="add-product-form">
        <h2>Thêm Sản Phẩm</h2>
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="Giá"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct((prev) => ({ ...prev, price: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="Số lượng"
          value={newProduct.quantity}
          onChange={(e) =>
            setNewProduct((prev) => ({ ...prev, quantity: e.target.value }))
          }
        />
        <input
          type="file"
          onChange={(e) =>
            setNewProduct((prev) => ({ ...prev, image: e.target.files[0] }))
          }
        />

        <select
          value={newProduct.category}
          onChange={(e) =>
            setNewProduct((prev) => ({ ...prev, category: e.target.value }))
          }
        >
          <option value="">Chọn danh mục</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button onClick={handleAddProduct}>Thêm Sản Phẩm</button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {isLoading ? (
        <p>Đang tải danh sách sản phẩm...</p>
      ) : filteredProducts.length > 0 ? (
        <div className="products-list">
          <table className="products-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Hình Ảnh</th>
                <th>Tên</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Danh mục</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product._id}</td>
                  <td>
                    <img
                      src={product.img || "/placeholder.png"}
                      alt={product.name}
                      style={{ width: "50px", height: "50px" }}
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(product.price)}
                  </td>
                  <td>{product.quantity}</td>
                  <td>{product.category}</td>
                  <td>
                    <button
                      onClick={() => alert(`Cập nhật sản phẩm ${product._id}`)}
                    >
                      Cập nhật
                    </button>
                    <button onClick={() => handleDeleteProduct(product._id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Không có sản phẩm nào.</p>
      )}
    </div>
  );
};

export default memo(ProductsAdPage);
