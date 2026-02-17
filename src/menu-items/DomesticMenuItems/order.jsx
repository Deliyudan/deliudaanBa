// assets
import { LoginOutlined, ProfileOutlined, ShoppingCartOutlined, AppstoreAddOutlined } from '@ant-design/icons';

// icons
const icons = {
  LoginOutlined,
  ProfileOutlined,
  ShoppingCartOutlined,
  AppstoreAddOutlined
};

// ==============================|| MENU ITEMS - EXTRA client ||============================== //

const order = {
  id: 'order',
  title: 'Order',
  type: 'group',  
  icon: icons.ShoppingCartOutlined, 
  children: [
    {
      id: 'new-order', // create-client
      title: 'New Order',
      type: 'item',
      url: '/new/order',
      icon: icons.ShoppingCartOutlined // icon for single/new order
    },
    {
      id: 'bulk-order',
      title: 'Bulk Order',
      type: 'item',
      url: '/shipment/bulk-order',
      icon: icons.AppstoreAddOutlined // icon for bulk/multiple orders
    }
  ]
};

export default order;
