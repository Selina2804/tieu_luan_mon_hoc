import React, { memo } from 'react';
import './style.scss';
import { Link } from 'react-router-dom';
import { AiOutlineFacebook, AiOutlineInstagram, AiOutlineLinkedin, AiOutlineTwitch } from 'react-icons/ai';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12">
                        <div className="footer__about">
                            <h1 className="footer__about__logo">Horizon</h1>
                            <ul>
                                <li>Địa chỉ: Tp.HCM</li>
                                <li>Phone: 095310 không biết</li>
                                <li>Email: hi123@gmail.com</li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Links Section */}
                    <div className="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                        <div className="footer__widget">
                            <h6>Cửa Hàng</h6>
                            <ul>
                                <li><Link to="">Liên Hệ</Link></li>
                                <li><Link to="">Thông Tin Của Cửa Hàng</Link></li>
                                <li><Link to="">Sản Phẩm</Link></li>
                            </ul>
                            <ul>
                                <li><Link to="">Tài Khoản</Link></li>
                                <li><Link to="">Giới thiệu</Link></li>
                                <li><Link to="">Danh Sách Ưu Thích</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-12 col-sm-12 col-xs-12">
                        <div className="footer__widget">
                            <h6>Khuyến Mãi & Ưu Đãi</h6>
                            <p>Đăng nhập thông tin tại đây</p>
                            <form action="#">
                                <div className="input-group">
                                    <input type="text" placeholder="Nhập email" />
                                    <button type="submit" className="button-submit">Đăng Ký</button>
                                </div>
                            </form>
                            <div className="footer__widget__social">
                                <AiOutlineFacebook />
                                <AiOutlineInstagram />
                                <AiOutlineLinkedin />
                                <AiOutlineTwitch />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default memo(Footer);
