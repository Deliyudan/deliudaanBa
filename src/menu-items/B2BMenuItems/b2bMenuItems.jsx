// ==============================|| B2B MENU ITEMS ||============================== //
// assets
import { HomeOutlined, DashboardOutlined } from '@ant-design/icons';

// icons
const icons = {
    HomeOutlined,
    DashboardOutlined
};
// Example groups/items for B2B drawer
const b2bMenuItems = {
    items: [
        //   {
        //     id: 'b2b-dashboard',
        //     title: 'B2B Dashboard',
        //     type: 'group',
        //     children: [
        //       {
        //         id: 'b2b-overview',
        //         title: 'Overview',
        //         type: 'item',
        //         url: '/b2b/overview',
        //         icon: 'dashboard', // replace with your icon component if needed
        //       },
        //       {
        //         id: 'b2b-orders',
        //         title: 'Orders',
        //         type: 'item',
        //         url: '/b2b/orders',
        //         icon: 'shopping-cart',
        //       },
        //       {
        //         id: 'b2b-clients',
        //         title: 'Clients',
        //         type: 'item',
        //         url: '/b2b/clients',
        //         icon: 'people',
        //       }
        //     ]
        //   },
        //   {
        //     id: 'b2b-reports',
        //     title: 'Reports',
        //     type: 'group',
        //     children: [
        //       {
        //         id: 'b2b-sales',
        //         title: 'Sales Report',
        //         type: 'item',
        //         url: '/b2b/reports/sales',
        //         icon: 'bar-chart',
        //       },
        //       {
        //         id: 'b2b-performance',
        //         title: 'Performance',
        //         type: 'item',
        //         url: '/b2b/reports/performance',
        //         icon: 'trending-up',
        //       }
        //     ]
        //   },
        //   {
        //     id: 'b2b-settings',
        //     title: 'Settings',
        //     type: 'group',
        //     children: [
        //       {
        //         id: 'b2b-account',
        //         title: 'Account Settings',
        //         type: 'item',
        //         url: '/b2b/settings/account',
        //         icon: 'settings',
        //       }
        //     ]
        //   },

        {
            id: 'group-dashboard',
            title: 'Dashboard',
            type: 'dashboard',               // 👈 change from "group" to "item"
            url: '/dashboard/default',        // 👈 direct url
            icon: icons.HomeOutlined
        }

    ]
};

export default b2bMenuItems;

