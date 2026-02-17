// assets
import { SettingOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
    SettingOutlined,
    QuestionOutlined
};

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const Setting = {
    id: 'setting',
    title: 'Setting',
    type: 'setting',               // 👈 change from "group" to "item"
    url: 'b2b/setting',        // 👈 direct url
    icon: icons.SettingOutlined
};

export default Setting;
