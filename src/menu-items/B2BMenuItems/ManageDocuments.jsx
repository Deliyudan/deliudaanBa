// assets
import { WarningOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
    WarningOutlined,
  QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const manageDocument = {
  id: 'manageDocument',
  title: 'Exceptions-NDR',
  type: 'exceptions', // 👈 change from "group" to "item"
  url: 'b2b/ndr/exceptions-ndr', // 👈 direct url
  icon: icons.WarningOutlined
};

export default manageDocument;
