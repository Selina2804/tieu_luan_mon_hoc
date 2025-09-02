import React, { memo, useEffect, useState } from 'react';
import './style.scss';
import { AiFillTwitterCircle, AiOutlineDownCircle, AiOutlineFacebook, AiOutlineInstagram, AiOutlineLinkedin, AiOutlineMail, AiOutlineMenu, AiOutlinePhone, AiOutlineShoppingCart, AiOutlineUpCircle, AiOutlineUser } from 'react-icons/ai';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { formatter } from '../../../../utils/fomater';
import { ROUTERS } from '../../../../utils/router';
import bannerImg from '../../../../assets/users/images/hero/banner.png';
import { MdMail } from 'react-icons/md';

export const categories = [
    "Quần áo",
    "Áo",
    "Quần",
    "Phụ kiện"
];

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isShowHumberger, setShowHumberger] = useState(false);
    const [isShowCategories, setShowCategories] = useState(location.pathname === ROUTERS.USER.HOME);
    const [menus, setMenus] = useState([
        {
            name: "Trang chủ",
            path: ROUTERS.USER.HOME,
        },
        {
            name: "Giỏ hàng",
            path: ROUTERS.USER.SHOPPING_CART,
        },
        {
            name: "Sản phẩm",
            path: ROUTERS.USER.PRODUCTS,
            isShowSubmenu: false,
            child: [
                { name: "Quần áo", path: ROUTERS.USER.PRODUCTS + "/Quần áo" },
                { name: "Áo", path: ROUTERS.USER.PRODUCTS + "/Áo" },
                { name: "Quần", path: ROUTERS.USER.PRODUCTS + "/Quần" },
                { name: "Phụ kiện", path: ROUTERS.USER.PRODUCTS + "/Phụ kiện" },
            ],
        },
        {
            name: "Bài viết",
            path: ROUTERS.USER.ARTICLES,
        },
        {
            name: "Liên Hệ",
            path: ROUTERS.USER.CONTACT,
        },
    ]);
    const [userName, setUserName] = useState('');
    const [cartItemsCount, setCartItemsCount] = useState(0); // State to track the number of items in the cart
    const [cartTotal, setCartTotal] = useState(0); // State to track the total price of items in the cart

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.role === 'user') {
            setUserName(user.name);  // Only set the username if the role is 'user'
        } else {
            setUserName('');  // Reset if not a user or no user found
        }

        // Fetch cart items from localStorage and calculate the total number of items and total price
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        setCartItemsCount(totalItems);  // Update the cart item count
        setCartTotal(totalPrice);  // Update the cart total price
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUserName('');
        navigate(ROUTERS.USER.HOME);
    };

    return (
        <>
            {/* Hamburger Menu */}
            <div className={`humberger__menu__overlay${isShowHumberger ? " active" : ""}`} onClick={() => setShowHumberger(false)} />
            <div className={`humberger__menu__wrapper${isShowHumberger ? " show" : ""}`}>
                <div className="header__logo">
                    <h1>Horizon</h1>
                </div>
                <div className="humberger__menu__cart">
                    <ul>
                        <li>
                            <Link to={ROUTERS.USER.SHOPPING_CART}><AiOutlineShoppingCart /> <span>{cartItemsCount}</span></Link>
                        </li>
                    </ul>
                    <div className="header__cart__price">Giỏ hàng: <span>{formatter(cartTotal)}</span></div>
                </div>
                <div className="humberger__menu__widget">
                    {userName ? (
                        <div className="header__top__right__auth">
                            <div className="user-info">
                                <span>{userName}</span>
                                <div className="dropdown-menu">
                                    <Link to="" onClick={handleLogout}><AiOutlineUser /> Đăng xuất</Link>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="header__top__right__auth">
                            <Link to={ROUTERS.USER.LOGIN}><AiOutlineUser /> Đăng nhập</Link>
                        </div>
                    )}
                </div>
                <div className="humberger__menu__nav">
                    <ul>
                        {menus.map((menu, menuKey) => (
                            <li key={menuKey}>
                                <Link
                                    to={menu.path}
                                    onClick={() => {
                                        if (menu.child) {
                                            const newMenus = [...menus];
                                            newMenus[menuKey].isShowSubmenu = !newMenus[menuKey].isShowSubmenu;
                                            setMenus(newMenus);
                                        }
                                    }}
                                >
                                    {menu.name}
                                    {menu.child && (menu.isShowSubmenu ? <AiOutlineDownCircle /> : <AiOutlineUpCircle />)}
                                </Link>
                                {menu.child && (
                                    <ul className={`header__menu__dropdown ${menu.isShowSubmenu ? "show__submenu" : ""}`}>
                                        {menu.child.map((childItem, childKey) => (
                                            <li key={`${menuKey}-${childKey}`}>
                                                <Link to={childItem.path}>{childItem.name}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="header__top__right__social">
                    <Link to=""><AiOutlineFacebook /></Link>
                    <Link to=""><AiOutlineInstagram /></Link>
                    <Link to=""><AiOutlineLinkedin /></Link>
                    <Link to=""><AiFillTwitterCircle /></Link>
                </div>
                <div className="humberger__menu__contact">
                    <ul>
                        <li><MdMail /> horizon@gmail.com</li>
                        <li>Miễn phí đơn từ {formatter(500000)}</li>
                    </ul>
                </div>
            </div>

            {/* Desktop Header */}
            <div className="header_top">
                <div className="container">
                    <div className="row">
                        <div className="col-6 header_top_left">
                            <ul>
                                <li>Horizon</li>
                                <li><AiOutlineMail /> hi123@gmail.com</li>
                            </ul>
                        </div>
                        <div className="col-6 header_top_right">
                            <ul>
                                <li><Link to=""><AiOutlineFacebook /></Link></li>
                                <li><Link to=""><AiOutlineInstagram /></Link></li>
                                <li><Link to=""><AiOutlineLinkedin /></Link></li>
                                <li><Link to=""><AiFillTwitterCircle /></Link></li>
                                <li>
                                    {userName ? (
                                        <div className="user-info"><AiOutlineUser />
                                            <span>{userName}</span>
                                            <div className="dropdown-menu">
                                                <Link to="" onClick={handleLogout}> Đăng xuất</Link>
                                            </div>
                                        </div>
                                    ) : (
                                        <Link to={ROUTERS.USER.LOGIN}><AiOutlineUser /> Đăng nhập</Link>
                                    )}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Categories */}
            <div className="container">
                <div className="row">
                    <div className="col-lg-3">
                        <div className="header__logo">
                            <h1>Horizon</h1>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <nav className="header__menu">
                            <ul>
                                {menus.map((menu, menuKey) => (
                                    <li key={menuKey} className={menuKey === 0 ? "active" : ""}>
                                        <Link to={menu.path}>{menu.name}</Link>
                                        {menu.child && (
                                            <ul className="header__menu__dropdown">
                                                {menu.child.map((childItem, childKey) => (
                                                    <li key={`${menuKey}-${childKey}`}>
                                                        <Link to={childItem.path}>{childItem.name}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="col-lg-3">
                        <div className="header__cart">
                            <div className="header__cart__price">
                                <span>{formatter(cartTotal)}</span>
                            </div>
                            <ul>
                                <li>
                                    <Link to={ROUTERS.USER.SHOPPING_CART}><AiOutlineShoppingCart /><span>{cartItemsCount}</span></Link>
                                </li>
                            </ul>
                        </div>
                        <div className="humberger__open">
                            <AiOutlineMenu onClick={() => setShowHumberger(true)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            {location.pathname === ROUTERS.USER.HOME && (
                <div className="container">
                    <div className="row hero__categories_container">
                        <div className="col-lg-3 hero__categories">
                        <div className="hero__categories__all" onClick={() => setShowCategories(!isShowCategories)}>
                        <AiOutlineMenu />
                             Danh sách sản phẩm
                        </div>
                    <ul className={isShowCategories ? "" : "hidden"}>
                         {categories.map((category, key) => (
                    <li key={key}>
                   
                    <Link to={`${ROUTERS.USER.PRODUCTS}/${category}`}>{category}</Link>
                                </li>
                                     ))}
                        </ul>

                        </div>
                        <div className="col-lg-9 hero__search_container">
                            <div className="hero__search">
                                <div className="hero__search__form">
                                    <form>
                                        <input type="text" placeholder="Bạn đang tìm gì ?" />
                                        <button type="submit">Tìm kiếm</button>
                                    </form>
                                </div>
                                <div className="hero__search__phone">
                                    <div className="hero__search__phone__icon">
                                        <AiOutlinePhone />
                                    </div>
                                    <div className="hero__search__phone__text">
                                        <p>0983.473.122</p>
                                        <span>Hỗ trợ 24/7</span>
                                    </div>
                                </div>
                            </div>
                            <div className="hero__item" style={{ backgroundImage: `url(${bannerImg})` }}>
                                <div className="hero__text">
                                    <span>Quần áo xịn</span>
                                    <h2>Quần <br /> cao cấp</h2>
                                    <p>Free ship</p>
                                    <Link to="" className="primary-btn">Mua ngay</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default memo(Header);
