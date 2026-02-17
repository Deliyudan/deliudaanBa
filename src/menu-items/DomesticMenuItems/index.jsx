// project import
import dashboard from './dashboard';
import support from './support'
import finances from './Finances';
import order from './order';
import AllOrder from './AllOrder';
import DocumentKYC from "../Settings/DocumentKYC"
import dispute from "./Dispute"
import exceptionNDR from "./ExceptionsNDR"
import Reports from "./reports"
import InformationCenter from "./InformationCenter"
import service from "./Service"
import Setting from "./Setting"
import UserCreate from './UserCreate';
// ==============================|| MENU ITEMS ||============================== //

const menuItemsDomestic = {
  items: [dashboard, order, AllOrder, UserCreate, exceptionNDR, finances, support, dispute, Reports, InformationCenter, service, Setting]
};

export default menuItemsDomestic;