import React, { useState } from "react";
import "./style.scss";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Đang gửi...");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("Gửi thành công! Chúng tôi sẽ sớm liên hệ lại với bạn.");
        setFormData({ name: "", email: "", message: "" }); // Reset form
      } else {
        setStatus(`Lỗi: ${result.message}`);
      }
    } catch (error) {
      setStatus("Đã xảy ra lỗi, vui lòng thử lại sau.");
    }
  };

  return (
    <div className="contact-page">
      <h1>Liên hệ với chúng tôi</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Họ và tên
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Tin nhắn
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">Gửi</button>
      </form>
      {status && <p className="status">{status}</p>}
    </div>
  );
};

export default ContactPage;
