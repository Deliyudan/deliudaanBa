// assets
import { FileTextOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
    FileTextOutlined,
    QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const Reports = {
    id: 'reports',
    title: 'Reports',
    type: 'reports',               // 👈 change from "group" to "item"
    url: '/reports',        // 👈 direct url
    icon: icons.FileTextOutlined
};

export default Reports;
