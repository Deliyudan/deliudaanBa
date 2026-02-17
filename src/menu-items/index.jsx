// project import
import dashboard from './DomesticMenuItems/dashboard';
import support from './DomesticMenuItems/support'
import finances from './DomesticMenuItems/Finances';
import order from './DomesticMenuItems/order';
import AllOrder from './DomesticMenuItems/AllOrder';
import DocumentKYC from "./Settings/DocumentKYC"
import dispute from "./DomesticMenuItems/Dispute"
import exceptionNDR from "./DomesticMenuItems/ExceptionsNDR"
import Reports from "./DomesticMenuItems/reports"
import InformationCenter from "./DomesticMenuItems/InformationCenter"
import service from "./DomesticMenuItems/Service"
import Setting from "./DomesticMenuItems/Setting"
// ==============================|| MENU ITEMS ||============================== //

const menuItems = {
    items: [dashboard, order, AllOrder, exceptionNDR, finances,
        support, dispute, Reports, InformationCenter, DocumentKYC, service, Setting]
};

export default menuItems;
