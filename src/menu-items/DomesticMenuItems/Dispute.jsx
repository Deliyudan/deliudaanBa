// assets
import { LoginOutlined, ProfileOutlined,ExclamationCircleOutlined } from '@ant-design/icons';

// icons
const icons = {
    LoginOutlined,
    ProfileOutlined,
    ExclamationCircleOutlined
};

// ==============================|| MENU ITEMS - EXTRA history ||============================== //

const dispute = {
    id: 'dispute',
    title: 'Disputes',
    type: 'dispute',
     icon: icons.ExclamationCircleOutlined,
    children: [
        {
            id: 'weight-mismatch',
            title: 'Weight Mismatch',//My Order
            type: 'item',
            url: '/disputes/weight-mismatch',
            icon: icons.ProfileOutlined

        },
        {
            id: 'claims',
            title: 'Claims',//Reverse shipment order
            type: 'item',
            url: '/disputes/claims',
            icon: icons.ProfileOutlined
        }
    ]
};

export default dispute;
