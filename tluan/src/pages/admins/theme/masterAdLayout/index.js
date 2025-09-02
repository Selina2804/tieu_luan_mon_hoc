import React, { memo } from 'react'; 
import Footer from '../../../common/footer'; 
import HeaderAd from '../../theme/header';


const MasterAdLayout = ({children,...props}) => {

    return (
    <div {...props}>
        <HeaderAd />
        {children}
        
             <Footer/>
        
    </div>
    );
};

export default memo(MasterAdLayout);
