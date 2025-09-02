/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

const database = 'your-database-name';  // Thay thế 'your-database-name' bằng tên cơ sở dữ liệu của bạn
const collection = 'products';  // Tên collection bạn muốn tạo hoặc sử dụng

// Chọn database
use(database);

// Tạo collection nếu chưa có
db.createCollection(collection);

// Thêm dữ liệu sản phẩm vào collection mà không chỉ định _id
db.products.insertMany([
    {
        "name": "Quần Áo",
        "img": "/assets/users/images/quanao1.png",
        "price": 90000,
        "description": "Bộ quần áo thời trang cao cấp cho nam nữ.",
        "category": "Quần áo",
        "quantity": 20
    },
    {
        "name": "Áo",
        "img": "/assets/users/images/ao1.png",
        "price": 50000,
        "description": "Áo phông thoải mái, thích hợp cho mọi thời tiết.",
        "category": "Áo",
        "quantity": 20
    },
    {
        "name": "Quần",
        "img": "/assets/users/images/quan1.png",
        "price": 50000,
        "description": "Quần jeans chất lượng cao, phong cách hiện đại.",
        "category": "Quần",
        "quantity": 20
    },
    {
        "name": "Nón",
        "img": "/assets/users/images/non1.png",
        "price": 30000,
        "description": "Nón thời trang phù hợp với mọi lứa tuổi.",
        "category": "Phụ kiện",
        "quantity": 20
    },
    {
        "name": "Giày",
        "img": "/assets/users/images/giay1.png",
        "price": 100000,
        "description": "Giày thể thao thoải mái và bền.",
        "category": "Giày",
        "quantity": 20
    },
    {
        "name": "Quần Áo 2",
        "img": "/assets/users/images/quanao2.png",
        "price": 95000,
        "description": "Bộ quần áo sang trọng và thời thượng.",
        "category": "Quần áo",
        "quantity": 20
    },
    {
        "name": "Áo 2",
        "img": "/assets/users/images/ao2.png",
        "price": 55000,
        "description": "Áo kiểu thời trang, thiết kế trẻ trung.",
        "category": "Áo",
        "quantity": 20
    },
    {
        "name": "Quần 2",
        "img": "/assets/users/images/quan2.png",
        "price": 52000,
        "description": "Quần tây lịch sự, thích hợp cho công sở.",
        "category": "Quần",
        "quantity": 20
    },
    {
        "name": "Nón 2",
        "img": "/assets/users/images/non2.png",
        "price": 32000,
        "description": "Nón thể thao năng động cho mọi hoạt động.",
        "category": "Phụ kiện",
        "quantity": 20
    },
    {
        "name": "Giày 2",
        "img": "/assets/users/images/giay2.png",
        "price": 110000,
        "description": "Giày thể thao chất lượng cao, bền bỉ và thoải mái.",
        "category": "Giày",
        "quantity": 20
    }
]);
