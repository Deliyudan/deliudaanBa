// assets
import { WarningOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
    WarningOutlined,
  QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const exceptionNDR = {
  id: 'exceptionNDR',
  title: 'Exceptions & NDR',
  type: 'exceptions',               // 👈 change from "group" to "item"
  url: '/exceptions-ndr',        // 👈 direct url
  icon: icons.WarningOutlined
};

export default exceptionNDR;
