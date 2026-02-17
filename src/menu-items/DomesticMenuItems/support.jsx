// assets
import { CustomerServiceOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
  CustomerServiceOutlined,
  QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const support = {
  id: 'support',
  title: 'Support',
  type: 'dispute',               // 👈 change from "group" to "item"
  url: '/support/support-tickets',        // 👈 direct url
  icon: icons.CustomerServiceOutlined
};

export default support;
