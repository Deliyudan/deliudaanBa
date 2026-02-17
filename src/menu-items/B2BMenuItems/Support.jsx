// assets
import { CustomerServiceOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
  CustomerServiceOutlined,
  QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const Support = {
  id: 'support',
  title: 'Support',
  type: 'dispute',               // 👈 change from "group" to "item"
  url: 'b2b/support/support-tickets',        // 👈 direct url
  icon: icons.CustomerServiceOutlined
};

export default Support;
