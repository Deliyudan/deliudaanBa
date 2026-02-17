// assets
import { ProfileOutlined, SwapOutlined, CarOutlined } from '@ant-design/icons';

// icons
const icons = {
    ProfileOutlined,
    SwapOutlined,
    CarOutlined
};

// ==============================|| MENU ITEMS - All Orders ||============================== //

const B2BAllOrder = {
    id: 'allorder',
    title: 'B2B All Order',
    type: 'group',
    children: [
        {
            id: 'myOrder',
            title: 'My Order', // My Order
            type: 'item',
            url: 'b2b/my-orderb2b',
            icon: icons.ProfileOutlined // represents user/order profile
        },
        {
            id: 'reverseRTO',
            title: 'Reverse RTO', // Reverse shipment order
            type: 'item',
            url: 'b2b/reverse',
            icon: icons.SwapOutlined // represents reverse/return
        },
        {
            id: 'pickup-request',
            title: 'Pickup Request',
            type: 'item',
            url: 'b2b/pickup-request',
            icon: icons.CarOutlined // represents delivery/pickup
        }
    ]
};

export default B2BAllOrder;
