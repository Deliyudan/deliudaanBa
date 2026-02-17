// ==============================|| B2B MENU ITEMS ||============================== //
// assets
import { HomeOutlined, DashboardOutlined } from '@ant-design/icons';

// icons
const icons = {
    HomeOutlined,
    DashboardOutlined
};
// Example groups/items for B2B drawer
const B2BDashboardMenuItems = {
    id: 'group-dashboard',
    title: 'Dashboard',
    type: 'dashboard',               // 👈 change from "group" to "item"
    url: '/dashboard/default',        // 👈 direct url
    icon: icons.HomeOutlined
};

export default B2BDashboardMenuItems;

