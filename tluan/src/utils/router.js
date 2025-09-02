export const ADMIN_PATH = "/quan-tri";

export const ROUTERS = {
    USER: {
        HOME: "/",
        PROFILE: "/thong-tin-ca-nhan",
        PRODUCTS: "/san-pham",  // Danh sách sản phẩm
        PRODUCT: "/san-pham/chi-tiet/:id",   // Chi tiết sản phẩm với tham số ID
        SHOPPING_CART: "/gio-hang",
        CHECKOUT: "/thanh-toan",
        LOGIN: "/dang-nhap",
        REGISTER: "/dang-ky",
        ARTICLES: "/bai-viet",
        LOGOUT: "/dang-xuat",
        CONTACT: "/lien-he",
        CATEGORY:"/san-pham/:category"
    },

    ADMIN: {
        ORDERS: `${ADMIN_PATH}/dat-hang`,
        ACCOUNT: `${ADMIN_PATH}/ql-tai-khoan`,
        LOGOUT: `${ADMIN_PATH}/dang-xuat`,
        PRODUCTSAD: `${ADMIN_PATH}/ql-san-pham`,
    },
};
