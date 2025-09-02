const Product = require('../models/Product'); // Mô hình sản phẩm

// Lấy tất cả sản phẩm hoặc theo thể loại
const getProducts = async (req, res) => {
  try {
    const { category } = req.query; // Lấy category từ query string (ví dụ: ?category=áo)

    let filter = {};

    // Nếu có category, tìm sản phẩm theo category
    if (category) {
      // Kiểm tra category có phải là chuỗi hợp lệ không (ví dụ: tránh ký tự đặc biệt)
      if (typeof category !== 'string' || category.length === 0) {
        return res.status(400).json({ message: 'Category không hợp lệ.' });
      }

      filter = { category: category }; // Thêm điều kiện tìm kiếm theo category
    }

    // Lấy sản phẩm từ cơ sở dữ liệu với điều kiện filter
    const products = await Product.find(filter);

    // Kiểm tra nếu không có sản phẩm
    if (products.length === 0) {
      return res.status(404).json({ message: 'Không có sản phẩm nào.' });
    }

    // Trả về danh sách sản phẩm dưới dạng JSON
    res.json(products);
  } catch (error) {
    // Thêm thông báo lỗi chi tiết
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Lỗi khi lấy sản phẩm', error: error.message });
  }
};

// Thêm một sản phẩm mới
const addProduct = async (req, res) => {
  try {
    const { name, price, quantity, category } = req.body;
    const image = req.file; // Lấy ảnh từ request

    // Kiểm tra dữ liệu cần thiết
    if (!name || !price || !quantity || !category) {
      return res.status(400).json({ message: 'Thông tin sản phẩm không đầy đủ.' });
    }

    // Kiểm tra ảnh
    if (!image) {
      return res.status(400).json({ message: 'Vui lòng chọn một ảnh sản phẩm.' });
    }

    // Tạo sản phẩm mới và lưu vào DB
    const newProduct = new Product({
      name,
      price,
      quantity,
      category,
      img: `/uploads/${image.filename}`, // Đường dẫn ảnh
    });

    await newProduct.save(); // Lưu sản phẩm vào cơ sở dữ liệu
    res.status(201).json(newProduct); // Trả về sản phẩm đã tạo
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ message: 'Không thể thêm sản phẩm.' });
  }
};

// Xóa sản phẩm theo ID
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id); // Tìm sản phẩm theo ID và xóa
    if (!product) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }
    res.json({ message: `Sản phẩm ${req.params.id} đã được xóa.` }); // Thông báo đã xóa thành công
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi xóa sản phẩm', error: error.message });
  }
};

module.exports = { getProducts, addProduct, deleteProduct };
