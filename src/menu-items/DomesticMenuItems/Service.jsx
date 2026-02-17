// assets
import { ToolOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
    ToolOutlined,
    QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const service = {
    id: 'service',
    title: 'Service',
    type: 'service',               // 👈 change from "group" to "item"
    url: '/service',        // 👈 direct url
    icon: icons.ToolOutlined
};

export default service;
