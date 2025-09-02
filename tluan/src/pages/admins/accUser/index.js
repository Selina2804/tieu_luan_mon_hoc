import React, { memo, useEffect, useState } from "react";
import "./style.scss";
import axios from "axios";

const AccountsAdPage = () => {
  const [accounts, setAccounts] = useState([]); // Danh sách tài khoản
  const [searchTerm, setSearchTerm] = useState(""); // Tìm kiếm
  const [error, setError] = useState(""); // Lỗi khi xóa tài khoản
  const [editingId, setEditingId] = useState(null); // ID của tài khoản đang chỉnh sửa
  const [editedAccount, setEditedAccount] = useState({}); // Dữ liệu tài khoản đang chỉnh sửa

  useEffect(() => {
    // API call lấy danh sách tài khoản
    axios.get("/api/users")
      .then(response => {
        setAccounts(response.data); // cập nhật danh sách tài khoản sau khi nhận được dữ liệu
      })
      .catch(error => {
        console.error("Error fetching accounts:", error);
        setError("Không thể tải danh sách tài khoản!");
      });
  }, []); // Chỉ gọi khi component được mount

  // Hàm xử lý tìm kiếm
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  // Hàm xử lý xóa tài khoản
  const handleDeleteAccount = async (accountId) => {
    try {
      const response = await axios.delete(`/api/users/${accountId}`);
      if (response.status === 200) {
        setAccounts(accounts.filter(account => account._id !== accountId));
        console.log(`Deleted account with ID: ${accountId}`);
        setError(""); // Xóa lỗi sau khi xóa thành công
      } else {
        console.error("Failed to delete account:", response.data);
        setError("Xóa tài khoản thất bại!");
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      setError("Xóa tài khoản thất bại!");
    }
  };

  // Xử lý sửa tài khoản
  const handleEditAccount = (accountId) => {
    setEditingId(accountId);
    const accountToEdit = accounts.find(account => account._id === accountId);
    setEditedAccount({ ...accountToEdit });
  };

  // Xử lý lưu cập nhật tài khoản
  const handleSaveEdit = async () => {
    try {
      const response = await axios.put(`/api/users/${editingId}`, editedAccount);
      if (response.status === 200) {
        setAccounts(accounts.map(account => account._id === editingId ? editedAccount : account));
        setEditingId(null);
        console.log(`Updated account with ID: ${editingId}`);
        setError(""); // Xóa lỗi sau khi cập nhật thành công
      } else {
        console.error("Failed to update account:", response.data);
        setError("Cập nhật tài khoản thất bại!");
      }
    } catch (error) {
      console.error("Error updating account:", error);
      setError("Cập nhật tài khoản thất bại!");
    }
  };

  return (
    <div className="container accounts-page">
      <h1>Quản Lý Tài Khoản</h1>

      {/* Tìm kiếm tài khoản */}
      <div className="accounts-search">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên tài khoản hoặc email..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      {/* Danh sách tài khoản */}
      <table className="accounts-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên Tài Khoản</th>
            <th>Email</th>
            <th>Vai Trò</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {accounts.length > 0 ? (
            accounts.map((account) => (
              <tr key={account._id} className={editingId === account._id ? "editing-row" : ""}>
                <td>{account._id}</td>
                <td>
                  {editingId === account._id ? (
                    <input
                      type="text"
                      value={editedAccount.name}
                      onChange={(e) => setEditedAccount({ ...editedAccount, name: e.target.value })}
                    />
                  ) : (
                    account.name
                  )}
                </td>
                <td>
                  {editingId === account._id ? (
                    <input
                      type="email"
                      value={editedAccount.email}
                      onChange={(e) => setEditedAccount({ ...editedAccount, email: e.target.value })}
                    />
                  ) : (
                    account.email
                  )}
                </td>
                <td>
                  {editingId === account._id ? (
                    <input
                      type="text"
                      value={editedAccount.role}
                      onChange={(e) => setEditedAccount({ ...editedAccount, role: e.target.value })}
                    />
                  ) : (
                    account.role
                  )}
                </td>
                <td>
                  {editingId === account._id ? (
                    <button onClick={handleSaveEdit}>Lưu</button>
                  ) : (
                    <>
                      <button onClick={() => handleEditAccount(account._id)}>Sửa</button>
                      <button onClick={() => handleDeleteAccount(account._id)}>Xóa</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">Không tìm thấy tài khoản nào!</td>
            </tr>
          )}
        </tbody>
      </table>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default memo(AccountsAdPage);
