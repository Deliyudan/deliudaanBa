// assets
import { HomeOutlined, DashboardOutlined } from '@ant-design/icons';

// icons
const icons = {
  HomeOutlined,
  DashboardOutlined
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //


const dashboard = {
  id: 'group-dashboard',
  title: 'Dashboard',
  type: 'dashboard',               // 👈 change from "group" to "item"
  url: '/dashboard/default',        // 👈 direct url
  icon: icons.HomeOutlined
};
export default dashboard;


// const dashboard = {
//   id: 'group-dashboard',
//   title: 'Dashboard',
//   type: 'group',
//   children: [
//     {
//       id: 'dashboard',
//       title: 'Dashboard',
//       type: 'item',
//       url: '/dashboard/default',
//       icon: icons.DashboardOutlined,
//       breadcrumbs: false
//     }
//   ]
// };