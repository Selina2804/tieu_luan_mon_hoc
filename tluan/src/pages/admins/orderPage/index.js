import React, { memo, useEffect, useState } from "react";
import "./style.scss";
import axios from "axios";

const OrderPageAdPage = () => {
  const [orders, setOrders] = useState([]); // Danh sách đơn hàng
  const [searchTerm, setSearchTerm] = useState(""); // Tìm kiếm
  const [isLoading, setIsLoading] = useState(true); // Trạng thái tải dữ liệu
  const [error, setError] = useState(""); // Lỗi khi lấy dữ liệu

  useEffect(() => {
    // Lấy dữ liệu đơn hàng từ backend
    const fetchOrders = async () => {
      try {
        const response = await axios.get("/api/orders");
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        setError("Không thể tải danh sách đơn hàng.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Hàm xử lý tìm kiếm
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredOrders = orders.filter((order) =>
    order.userInfo?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order._id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Xử lý thay đổi trạng thái đơn hàng
  const handleChangeOrderStatus = async (orderId, currentStatus) => {
    const newStatus = currentStatus === "pending" ? "completed" : "pending";
    try {
      const response = await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      if (response.data) {
        setOrders((prevOrders) => 
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
        alert(`Thay đổi trạng thái của đơn hàng ${orderId} thành ${newStatus === "pending" ? "Chờ xử lý" : "Hoàn thành"}`);
      }
    } catch (error) {
      console.error("Error changing order status:", error);
      alert("Không thể thay đổi trạng thái đơn hàng.");
    }
  };

  // Xử lý xóa đơn hàng
  const handleDeleteOrder = async (orderId) => {
    try {
      await axios.delete(`/api/orders/${orderId}`);
      setOrders((prevOrders) => prevOrders.filter((order) => order._id !== orderId));
      alert(`Xóa đơn hàng ${orderId} thành công.`);
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Không thể xóa đơn hàng.");
    }
  };

  return (
    <div className="container order-page">
      <h1>Danh sách Đơn Hàng</h1>

      {/* Tìm kiếm đơn hàng */}
      <div className="order-search">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên khách hàng hoặc mã đơn hàng..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      {/* Hiển thị thông báo lỗi nếu có */}
      {error && <p className="error-message">{error}</p>}

      {/* Danh sách đơn hàng */}
      {isLoading ? (
        <p>Đang tải danh sách đơn hàng...</p>
      ) : filteredOrders.length > 0 ? (
        <div className="order-list">
          <h2>Bảng Danh Sách Đơn Hàng</h2>
          <table className="order-table">
            <thead>
              <tr>
                <th>Mã Đơn Hàng</th>
                <th>Khách Hàng</th>
                <th>Trạng Thái</th>
                <th>Tổng Tiền</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>{order.userInfo?.name}</td>
                  <td>{order.status === "pending" ? "Chờ xử lý" : "Hoàn thành"}</td>
                  <td>
                    {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(order.totalAmount || 0)}
                  </td>
                  <td>
                    <button onClick={() => handleChangeOrderStatus(order._id, order.status)}>
                      Thay Đổi Trạng Thái
                    </button>
                    <button onClick={() => handleDeleteOrder(order._id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="order-list">
          <table className="order-table">
            <thead>
              <tr>
                <th>Mã Đơn Hàng</th>
                <th>Khách Hàng</th>
                <th>Trạng Thái</th>
                <th>Tổng Tiền</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>
                  Không tìm thấy đơn hàng nào!
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default memo(OrderPageAdPage);
