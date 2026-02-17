// assets
import { ProfileOutlined, SwapOutlined, CarOutlined,AppstoreAddOutlined } from '@ant-design/icons';

// icons
const icons = {
    ProfileOutlined,
    SwapOutlined,
    CarOutlined,
    AppstoreAddOutlined
};

// ==============================|| MENU ITEMS - All Orders ||============================== //

const AllOrder = {
    id: 'allorder',
    title: 'All Order',
    type: 'group',
    icon: icons.AppstoreAddOutlined,
    children: [
        {
            id: 'myOrder',
            title: 'My Order', // My Order
            type: 'item',
            url: '/shipment/my-order',
            icon: icons.ProfileOutlined // represents user/order profile
        },
        {
            id: 'reverseRTO',
            title: 'Reverse RTO', // Reverse shipment order
            type: 'item',
            url: '/shipment/reverse',
            icon: icons.SwapOutlined // represents reverse/return
        },
        {
            id: 'pickup-request',
            title: 'Pickup Request',
            type: 'item',
            url: '/shipment/pickup-request',
            icon: icons.CarOutlined // represents delivery/pickup
        }
    ]
};

export default AllOrder;
