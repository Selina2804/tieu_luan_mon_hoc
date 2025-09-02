import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ADMIN_PATH, ROUTERS } from './utils/router';  // Import the updated router configuration
import HomePage from './pages/users/homePage';
import MasterLayout from './pages/users/theme/masterLayout';
import ProfilePage from './pages/users/profilePage';
import ProductsPage from './pages/users/productsPage';
import ProductDetailPage from './pages/users/ProductDetailPage'; 
import ShoppingCartPage from './pages/users/shoppingCartPage';
import LoginAdPage from './pages/users/loginPage';
import RegisterPage from "./pages/users/Register";
import ArticlesPage from "./pages/users/articlesPage";
import MasterAdLayout from './pages/admins/theme/masterAdLayout';
import OrderPageAdPage from './pages/admins/orderPage';
import AccountAdPage from './pages/admins/accUser';
import ProductsAdPage from './pages/admins/productsAd';
import ContactPage from './pages/users/contactPage';
import CategoryPage from './pages/users/CategoryPage';  // Import đúng CategoryPage

const renderUserRouter = () => {
  const userRouters = [
    { path: ROUTERS.USER.HOME, component: <HomePage /> },
    { path: ROUTERS.USER.PROFILE, component: <ProfilePage /> },
    { path: ROUTERS.USER.PRODUCTS, component: <ProductsPage /> },
    { path: ROUTERS.USER.PRODUCT, component: <ProductDetailPage /> },
    { path: ROUTERS.USER.SHOPPING_CART, component: <ShoppingCartPage /> },
    { path: ROUTERS.USER.LOGIN, component: <LoginAdPage /> },
    { path: ROUTERS.USER.REGISTER, component: <RegisterPage /> },
    { path: ROUTERS.USER.ARTICLES, component: <ArticlesPage /> },
    { path: ROUTERS.USER.CONTACT, component: <ContactPage /> },
    { path: ROUTERS.USER.CATEGORY, component: <CategoryPage /> },  // Đảm bảo CategoryPage có đúng route
  ];

  return (
    <MasterLayout>
      <Routes>
        {userRouters.map((item, key) => (
          <Route key={key} path={item.path} element={item.component} />
        ))}
      </Routes>
    </MasterLayout>
  );
};

const renderAdminRouter = () => {
  const adminRouters = [
    { path: ROUTERS.ADMIN.ORDERS, component: <OrderPageAdPage /> },
    { path: ROUTERS.ADMIN.ACCOUNT, component: <AccountAdPage /> },
    { path: ROUTERS.ADMIN.PRODUCTSAD, component: <ProductsAdPage /> },
  ];

  return (
    <MasterAdLayout>
      <Routes>
        {adminRouters.map((item, key) => (
          <Route key={key} path={item.path} element={item.component} />
        ))}
      </Routes>
    </MasterAdLayout>
  );
};

const RouterCustom = () => {
  const location = useLocation();
  const isAdminRouters = location.pathname.startsWith(ADMIN_PATH);

  return isAdminRouters ? renderAdminRouter() : renderUserRouter();
};

export default RouterCustom;
