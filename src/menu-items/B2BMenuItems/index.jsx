// project import
import Dashboard from "./Dashboard"
import Order from "./Order"
import B2BAllOrder from "./B2BAllOrder"
import exceptionNDR from "./ExceptionNDR"
import Support from "./Support"
import manageDocument from "./ManageDocuments"
import Finances from "./Finances"
import InformationCenter from "./InformationCenter";
import Services from "./Services";
import Setting from "./Settings"
// import ServicesB2B from "./B2BMenuItems/Services"

// ==============================|| MENU ITEMS ||============================== //

const menuItemsB2B = {
    items: [Dashboard, Order, B2BAllOrder, exceptionNDR, Support, Finances,  InformationCenter, Services, Setting]
};
// manageDocument,   Add this back when needed
export default menuItemsB2B;
