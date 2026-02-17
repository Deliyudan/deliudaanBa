// assets
import { ChromeOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
    ChromeOutlined,
    QuestionOutlined
};

// ==============================|| Exceptions & NDR MENU ITEMS - SAMPLE PAGE & DOCUMENTATION ||============================== //

const ExceptionsNDR = {
    id: 'primary-billing-info',
    title: 'Exceptions & NDR',
    type: 'group',
    children: [
        {
            id: 'sample-page',
            title: 'Sample Page', //Wallet
            type: 'item',
            url: '/sample-page',
            icon: icons.ChromeOutlined
        },
        {
            id: 'admin',
            title: 'Admin',//Remittances COD 
            type: 'item',
            url: '/admin',
            icon: icons.QuestionOutlined,
            external: true,
            target: true
        }, {
            id: 'invoice',
            title: 'Invoice',//Invoice
            type: 'item',
            url: '/admin',
            icon: icons.QuestionOutlined,
            external: true,
            target: true
        }
    ]
};

export default ExceptionsNDR;
