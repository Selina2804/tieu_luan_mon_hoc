import React, { memo } from 'react'; 
import Footer from '../../../common/footer'; 
import Header from '../header';
import { ROUTERS } from '../../../../utils/router';
import { useLocation } from 'react-router-dom';

const MasterLayout = ({children, ...props}) => {
    const location = useLocation();

    // Kiểm tra xem có phải là trang login hoặc register không
    const isLoginPage = location.pathname.startsWith(ROUTERS.USER.LOGIN);
    const isRegisterPage = location.pathname.startsWith(ROUTERS.USER.REGISTER);
    
    // Có thể thêm các trang không cần Header/Footer ở đây
    const isNoHeaderFooter = isLoginPage || isRegisterPage; // Thêm điều kiện trang không cần header/footer

    return (
        <div {...props}>
            {!isNoHeaderFooter && <Header />} {/* Hiển thị Header nếu không phải trang login/register */}
            {children}
            {!isNoHeaderFooter && <Footer />} {/* Hiển thị Footer nếu không phải trang login/register */}
        </div>
    );
};

export default memo(MasterLayout);
