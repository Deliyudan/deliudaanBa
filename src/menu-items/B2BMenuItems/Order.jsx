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

const Order = {
  id: 'order',
  title: 'B2B Order',
  type: 'group',
  children: [
    {
      id: 'new-order', // create-client
      title: 'New Order',
      type: 'item',
      url: 'b2b/new/order',
      icon: icons.ShoppingCartOutlined // icon for single/new order
    },
    {
      id: 'bulk-order',
      title: 'Bulk Order',
      type: 'item',
      url: 'b2b/bulk-orderb2b',
      icon: icons.AppstoreAddOutlined // icon for bulk/multiple orders
    },
  
  ]
};

export default Order;
