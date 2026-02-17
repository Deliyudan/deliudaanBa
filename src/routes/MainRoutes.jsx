import { lazy } from 'react';

// project imports
import Loadable from '../components/Loadable';
import DashboardLayout from '../layout/Dashboard';
import AuthGuard from '../layout/guards/AuthGuard';
import CreateClient from '../pages/client/create-client';

// Header Section content
import KycDocument from '../pages/auth/KycDocument';

import ViewUsers from '../pages/history/view-users';
import ViewGameSession from '../pages/history/view-game-session';
import ViewCallback from '../pages/history/view-callback';
import ViewClient from '../pages/client/view-client';
import EditClient from '../pages/client/edit-client';
import ClientDetails from '../pages/client/client-details';
import NewOrder from '../pages/CreateOrder/NewOrder';

// import Service from '../pages/services/Service';

import ReverseRTO from '../pages/all-orders/ReverseRTO';
import PickupRequest from '../pages/all-orders/PickupRequest';

// Profile pages
import ProfileLayout from '../layout/Dashboard/Header/HeaderContent/Profile/myProfile';
import PrimaryInfo from '../pages/myProfile/primary/PrimaryInfo';
import BankInfoPage from '../pages/myProfile/Bank/BankInfo';
import ChangePassword from '../pages/auth/ChangePassword';
import Certificate from '../components/certificate/Certificate'
// import TermsAndConditions from '../components/termsConditions/Terms'
import AgreementPage from '../pages/myProfile/AgreementPage';
import TrainingsPage from '../pages/myProfile/Training/Trainings';
import ShippingPlans from '../pages/myProfile/shipingPlans/ShipingPricing';

// my order
import MyProfileLayout from '../layout/Dashboard/Shipments/MyOrder/MyOrderShipment';
import MyOrder from '../pages/all-orders/MyOrder';
import CreateForwardShipment from '../pages/all-orders/MyOrderCreate/CreateShipment';
import BulkOrder from '../pages/all-orders/MyOrderCreate/CreateBulkOrder';
import CreatePickupRequest from '../pages/all-orders/MyOrderCreate/PickupRequest';

// orders
import MultiStepOrder from '../pages/CreateOrder/Order/MultiStepOrder';
import OrderLayout from '../layout/Dashboard/Order/OrderLayout';
import CreateOrderForm from '../pages/CreateOrder/Order/CreateOrder';
import CreateOrderB2C from '../pages/CreateOrder/Order/CreateOrderB2C';
import ShippingPartnerPage from '../pages/CreateOrder/Order/ChooseShipingPartner';
import OrderDetails from '../pages/all-orders/ShipmentStates/Orders/OrderDetails';
import ExceptionsNDR from '../pages/all-orders/Exceptions/ExceptionsNDR';
import ManifestPage from '../components/manifest/Manifest';
import LabelPrintPage from '../components/label/LabelPrintPage';
import WaybillCopyPage from '../components/waybill/WaybillCopyPage';
// import PaymentDisputeTable from '../pages/all-orders/Exceptions/PaymentDisputeTable';
// import ConsigneeDetails from '../pages/all-orders/Exceptions/ConsigneeDetails';

// Settings
import SettingsPage from '../pages/myProfile/SettingsPage';
import PickupLocations from '../pages/Settings/PickupLocation';
import UsersTable from '../pages/Settings/NewUserCreate';
import BankDetails from '../pages/Settings/BankInfo';
import DocumentKYCLayout from '../layout/Settings/KYC/DocumentKYC';
import BusinessType from '../pages/Settings/KYC';
import Verification from '../pages/Settings/Verification';
import CompanyDetailsPage from '../pages/Settings/Setting';
import UserWalletPage from '../pages/Settings/wallet/UserWalletPage';
import UserBillingDetails from '../pages/Settings/wallet/UserBilling';
import TransactionId from '../pages/Settings/wallet/transactionID/TransactionId';
import ApiUsersPage from '../pages/Settings/ApiUsersPage';
// import CompanyDetails from "../pages/Settings/CompanyDetails"

import FinancesLayout from '../layout/Dashboard/Finances/Transactions';
import WalletPage from '../pages/Finances/WalletSection/WalletPage';
import BillingDetails from '../pages/Finances/WalletSection/Billing';
import RemittanceTable from '../pages/Finances/Remittances/RemittancesPage';
import RemittanceTransactionDetails from '../pages/Finances/Remittances/RemittanceDetails';
import InvoiceList from '../pages/Finances/Invoices/InvoiceTable';
import InvoiceDetails from '../pages/Finances/Invoices/InvoiceDetails';

// disputes
import DisputesLayout from '../layout/Dashboard/Dispute/Disputes';
import WeightMismatch from '../pages/Disputes/WeightMismatch';
import Claims from '../pages/Disputes/Claim';
import CreateClaim from '../pages/Disputes/CreateClaim';

// service
import ServiceLayout from '../layout/Dashboard/Service/ServiceLayout';
import Service from '../pages/services/Service';
import CommunicationByDelhivery from '../pages/services/ServicesPro/CommunicationByDelhivery';
import RTOPredictor from '../pages/services/ServicesPro/RTOPredictor';
import DelhiveryProtect from '../pages/services/ServicesPro/DelhiveryProtect';

// support
import SupportLayout from '../layout/Dashboard/Support/SupportLayout';
import SupportPage from '../pages/Support/Supports';
import SupportTicket from '../pages/Support/SupportTicket';

import InformationLayout from '../layout/Dashboard/Information/InformationCenter';
import ShippingCalculator from '../pages/InformationCenter/rateCalculator';
import PincodeServiceability from '../pages/InformationCenter/pincodeServiceAvailibity';
import PackagingGuide from '../pages/InformationCenter/PackagingGuide';
import ScheduledReportsPage from '../pages/Reports/Report';
import ScheduleReport from '../pages/Reports/ScheduleReport';
import RestrictedItems from '../pages/InformationCenter/RestrictedItems';
//import TermsAndConditions from '../pages/InformationCenter/TermsAndConditions';
import FetchAWBNumbers from '../pages/InformationCenter/FetchAwbNumbers';
import ActivityFile from '../pages/InformationCenter/ActivityFile';

import UnsuccessfulDeliveries from '../pages/all-orders/Exceptions/UnsuccessfulDeliveries';

import DynamicTable from '../pages/all-orders/Exceptions/dynamicTable';

import Invoice from '../components/invoice/Invoice';
// B2B Layout

import OrderLayoutB2B from '../layout/Dashboard/Order/OrderB2BLayout';
import MyOrderLayoutB2B from '../layout/Dashboard/Shipments/MyOrder/MyOrderlayoutB2B';
import NDRB2B from '../layout/Dashboard/Edr/NDRB2B';
import InformationLayoutB2B from '../layout/Dashboard/Information/InformationCenterB2B';

// All import works from here is B2B
import CreateOrderFormB2B from '../pages/B2B/Orders/OrderCreate';
import ShippingPartnerPageB2B from '../pages/B2B/Orders/ChooseShipingPartner';
import CreateOrderFormB2BFinal from '../pages/B2B/Orders/CreateOrderB2B';
//my orders B2B
import MyOrderB2B from '../pages/B2B/all-orders/MyOrder';
import OrderDetailsB2B from '../pages/B2B/all-orders/ShipmentStates/Orders/OrderDetails';
import ReverseRTOB2B from '../pages/B2B/all-orders/ReverseRTO';
import PickupRequestsB2B from '../pages/B2B/all-orders/PickupRequest';
import BulkUploadShipmentsB2B from '../pages/B2B/all-orders/MyOrderCreate/CreateBulkOrder';

// ADDED: Import RetailersList component
import RetailersList from '../pages/retailers';

// Exceptions NDR B2B
import ExceptionsNDRB2B from '../pages/B2B/Exceptions/ExceptionsNDR';
import PaymentDisputeTableB2B from '../pages/B2B/Exceptions/PaymentDisputeTable';
import DamagesTablePage from '../pages/B2B/Exceptions/Damages';
import EwayTablePage from '../pages/B2B/Exceptions/EWayBill';
import EwayUpload from '../pages/B2B/Exceptions/EwayUpload';
import ConsigneeDetails from '../pages/B2B/Exceptions/ConsigneeDetails';
import DocumentNeeded from '../pages/B2B/Exceptions/DocumentNeeded';
import ShortShipments from '../pages/B2B/Exceptions/ShortShipments';
import NDR from '../pages/B2B/Exceptions/NDR';
import AppointmentsNeeded from '../pages/B2B/Exceptions/AppointmentsNeeded';
import FreightCollection from '../pages/B2B/Exceptions/FreightCollection';
import AdditionalCharges from '../pages/B2B/Exceptions/AdditionalCharges';
import Acknowledge from '../pages/B2B/Exceptions/Acknowledge';

// supports
import SupportLayoutB2B from '../layout/Dashboard/Support/SupportLayoutB2B';
import SupportPageB2B from '../pages/B2B/Support/Supports';
import SupportTicketB2B from '../pages/B2B/Support/SupportTicket';

//wallets
import FinancesLayoutB2B from '../layout/Dashboard/Finances/FinancesLayoutB2B';
import WalletPageB2B from '../pages/B2B/wallet/WalletSection/WalletPage';
import BillingDetailsB2B from '../pages/B2B/wallet/WalletSection/Billing';
import RemittanceTableB2B from '../pages/B2B/wallet/Remittances/RemittancesPage';
import RemittanceTransactionDetailsB2B from '../pages/B2B/wallet/Remittances/RemittanceDetails';
import InvoiceListB2B from '../pages/B2B/wallet/Invoices/InvoiceTable';
import InvoiceDetailsB2B from '../pages/B2B/wallet/Invoices/InvoiceDetails';

// info
import ShippingCalculatorB2B from '../pages/B2B/InformationCenter/rateCalculator';
import PincodeServiceabilityB2B from '../pages/B2B/InformationCenter/pincodeServiceAvailibity';
import PackagingGuideB2B from '../pages/B2B/InformationCenter/PackagingGuide';
// import ScheduledReportsPage from '../pages/B2B/Reports/Report';
// import ScheduleReport from '../pages/B2B/Reports/ScheduleReport';
import RestrictedItemsB2B from '../pages/B2B/InformationCenter/RestrictedItems';
import TermsAndConditionsB2B from '../pages/B2B/InformationCenter/TermsAndConditions';
import FetchAWBNumbersB2B from '../pages/B2B/InformationCenter/FetchAwbNumbers';
import ActivityFileB2B from '../pages/B2B/InformationCenter/ActivityFile';

// service
import ServiceCardB2B from '../pages/B2B/services/Service';
import CommunicationByDelhiveryB2B from '../pages/B2B/services/ServicesPro/CommunicationByDelhivery';
import RTOPredictorB2B from '../pages/B2B/services/ServicesPro/RTOPredictor';
import DelhiveryProtectB2B from '../pages/B2B/services/ServicesPro/DelhiveryProtect';

// settings
import B2BSetting from '../pages/B2B/Settings/Set';
import CompanyAddressCardB2B from '../pages/B2B/Settings/CompanyDetails';
import PickupLocationsB2B from '../pages/B2B/Settings/PickupLocation';
import UsersTableB2B from '../pages/B2B/Settings/NewUserCreate';
import BankDetailB2B from '../pages/B2B/Settings/BankInfo';
import KYCFormB2B from '../pages/B2B/Settings/KYC';
import KYCProcessB2B from '../pages/B2B/Settings/Verification';
import SettingLayoutB2B from '../layout/Settings/SettingLayout';
import UserWalletPageB2B from '../pages/B2B/Settings/wallet/UserWalletPage';
import UserBillingDetailsB2B from '../pages/B2B/Settings/wallet/UserBilling';
import TransactionIdB2B from '../pages/B2B/Settings/wallet/transactionID/TransactionId';
import ApiUsersPageB2B from '../pages/B2B/Settings/ApiUsersPage';
import { Activity } from 'react';
import DistributorList from '../pages/distributor';
import RetailerCommissionList from '../pages/retailers/retailercommissionlist';
import DistributorCommissionList from '../pages/distributor/distributorcommissionlist'


// End B2B

// render - dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));

// render - component overview
const Color = Loadable(lazy(() => import('pages/component-overview/color')));
const Typography = Loadable(lazy(() => import('pages/component-overview/typography')));
const Shadow = Loadable(lazy(() => import('pages/component-overview/shadows')));

// render - extra pages
const SamplePage = Loadable(lazy(() => import('pages/extra-pages/sample-page')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <AuthGuard />, // 👈 Wrap everything with AuthGuard
  children: [
    {
      element: <DashboardLayout />, // 👈 Nested layout inside AuthGuard
      children: [
        {
          path: '/',
          element: <DashboardDefault />
        },
        {
          path: 'dashboard',
          children: [
            {
              path: 'default',
              element: <DashboardDefault />
            }
          ]
        },

        {
          path: 'retailers',
          element: <RetailersList />
        },
        {
          path: 'retailers/retailercommissionlist',
          element: <RetailerCommissionList />
        },

        {
          path: 'distributor',
          element: <DistributorList />
        },

        {
          path: 'distributor/distributorcommissionlist',
          element: <DistributorCommissionList />
        },

        ,
        {
          path: 'typography',
          element: <Typography />
        },
        {
          path: 'color',
          element: <Color />
        },
        {
          path: 'shadow',
          element: <Shadow />
        },
        {
          path: 'sample-page',
          element: <SamplePage />
        },
        {
          path: 'create-client',
          element: <CreateClient />
        },
        {
          path: 'view-client',
          element: <ViewClient />
        },
        {
          path: 'edit-client/:id',
          element: <EditClient />
        },
        {
          path: 'client-details/:id',
          element: <ClientDetails />
        },
        {
          path: 'view-users',
          element: <ViewUsers />
        },
        {
          path: 'view-game-session',
          element: <ViewGameSession />
        },
        {
          path: 'view-callback',
          element: <ViewCallback />
        },
        {
          path: 'setting',
          element: <CompanyDetailsPage />
        },
        {
          path: 'b2b/setting',
          element: <B2BSetting />
        },
        {
          path: 'sample-page',
          element: <SamplePage />
        },
        {
          path: '/kyc/document',
          element: <KycDocument />
        },
        // {
        //   path: "rate/calculator",
        //   element: <ShippingCalculator />
        // },

        {
          path: 'shipment',
          element: <MyProfileLayout />,
          children: [
            { path: 'my-order', element: <MyOrder /> },
            { path: 'create', element: <CreateForwardShipment /> },
            { path: 'bulk-order', element: <BulkOrder /> },
            { path: 'reverse', element: <ReverseRTO /> },
            { path: 'pickup-request', element: <PickupRequest /> },
            { path: 'order-details/:orderId', element: <OrderDetails /> },
            { path: 'forward/:orderId', element: <OrderDetails /> },
            { path: 'unsuccessful-deliveries', element: <UnsuccessfulDeliveries /> },
            // { path: 'consignee-details', element: <DynamicTable /> },
            // { path: 'payment-dispute', element: <DynamicTable /> },
            { path: 'other-order', element: <DynamicTable /> },
            { path: 'invoice', element: <Invoice /> },
            { path: 'manifest', element: <ManifestPage /> },
            { path: 'label', element: <LabelPrintPage /> },
            { path: 'waybill', element: <WaybillCopyPage /> }
          ]
        },
        { path: 'exceptions-ndr', element: <ExceptionsNDR /> },
        {
          path: 'finances',
          element: <FinancesLayout />,
          children: [
            { path: 'transaction', element: <WalletPage /> },
            { path: 'billing/transactions/:transactionId/:awb', element: <BillingDetails /> }, //transactionId
            { path: 'remittances', element: <RemittanceTable /> },
            { path: 'remittances/:remittanceId', element: <RemittanceTransactionDetails /> },
            { path: 'invoices/invoice_list', element: <InvoiceList /> },
            { path: 'invoices/:invoiceId', element: <InvoiceDetails /> }
          ]
        },

        {
          path: 'disputes',
          element: <DisputesLayout />,
          children: [
            { path: 'weight-mismatch', element: <WeightMismatch /> },
            { path: 'claims', element: <Claims /> },
            { path: 'create_claim', element: <CreateClaim /> }
          ]
        },
        // {
        //   // path: "service", element: <ServiceLayout />,
        //   children: [
        //     { path: "service", element: <Service /> },
        //     { path: "communications", element: <CommunicationByDelhivery /> },
        //     { path: "protect", element: <DelhiveryProtect /> },
        //   ]
        // },
        { path: 'service', element: <Service /> },
        { path: 'service/communications', element: <CommunicationByDelhivery /> },
        { path: 'service/protect', element: <DelhiveryProtect /> },
        { path: 'service/rto-predictor', element: <RTOPredictor /> },

        // { path: "service", element: <Service /> },

        { path: 'reports', element: <ScheduledReportsPage /> },
        { path: 'reports/shedule', element: <ScheduleReport /> },

        {
          path: '/pickup-request/create',
          element: <CreatePickupRequest />
        },

        { path: 'certificate', element: <Certificate /> },

        // supports
        {
          path: 'support',
          element: <SupportLayout />,
          children: [
            { path: 'support-tickets', element: <SupportPage /> },
            { path: ':id', element: <SupportTicket /> }
          ]
        },

        // Profile routes
        {
          path: 'profile',
          element: <ProfileLayout />,
          children: [
            { path: '', element: <PrimaryInfo /> },
            { path: 'primary-billing-info', element: <PrimaryInfo /> },
            { path: 'kyc', element: <BusinessType /> },

            // { path: 'agreement', element: <TermsAndConditions /> },
            { path: 'agreement', element: <AgreementPage /> },
            { path: 'change-password', element: <ChangePassword /> },
            { path: 'training', element: <TrainingsPage /> },
            // { path: 'settings', element: <SettingsPage /> },
            { path: 'shipping-plans', element: <ShippingPlans /> }
          ]
        },
        // Create Order
        {
          path: 'new',
          element: <OrderLayout />,
          children: [{ path: 'order', element: <MultiStepOrder /> }]
        },

        {
          path: 'information',
          element: <InformationLayout />,
          children: [
            { path: 'rate-calculator', element: <ShippingCalculator /> },
            { path: 'pincode-serviceability', element: <PincodeServiceability /> },
            { path: 'packaging-guide', element: <PackagingGuide /> },
            { path: 'restricted-items', element: <RestrictedItems /> },
            // { path: 'terms-and-conditions', element: <TermsAndConditions /> },
            { path: 'fetch-awb-numbers', element: <FetchAWBNumbers /> },
            { path: 'activity-file', element: <ActivityFile /> }
          ]
        },
        {
          path: 'setting',
          element: <DocumentKYCLayout />,
          children: [
            // { path: "company-details", element: <CompanyDetails /> },//CompanyDetails
            { path: 'kyc', element: <BusinessType /> },
            { path: 'pickup-location', element: <PickupLocations /> },
            { path: 'create-user', element: <UsersTable /> },
            { path: 'wallet', element: <UserWalletPage /> },
            { path: 'wallet/billing/:transactionId/:awb', element: <UserBillingDetails /> },
            { path: 'wallet/transactionid/:transactionId', element: <TransactionId /> },
            { path: 'bank-details', element: <BankDetails /> },
            { path: 'photo-identification', element: <Verification /> },
            { path: 'api-users', element: <ApiUsersPage /> }
            // { path: "company", element: <CompanyDetails /> }
          ]
        }
      ]
    },

    {
      element: <DashboardLayout />,
      children: [
        {
          path: 'b2b',
          element: <OrderLayoutB2B />,
          children: [
            { path: 'new/order', element: <CreateOrderFormB2B /> },
            { path: 'new/create-order-details', element: <CreateOrderFormB2BFinal /> },
            { path: 'new/choose-shipping-partners', element: <ShippingPartnerPageB2B /> }
          ]
        },
        {
          path: 'b2b',
          element: <MyOrderLayoutB2B />,
          children: [
            { path: 'my-orderb2b', element: <MyOrderB2B /> },
            // { path: 'create', element: <CreateForwardShipment /> },
            { path: 'bulk-orderb2b', element: <BulkUploadShipmentsB2B /> },
            { path: 'order-detailsb2b/:awb', element: <OrderDetailsB2B /> },
            { path: 'forward/:awb', element: <OrderDetailsB2B /> },
            { path: 'reverse', element: <ReverseRTOB2B /> },
            { path: 'pickup-request', element: <PickupRequestsB2B /> }
          ]
        },
        {
          path: 'b2b/ndr',
          element: <NDRB2B />,
          children: [
            { path: 'exceptions-ndr', element: <ExceptionsNDRB2B /> },
            { path: 'payment-dispute', element: <PaymentDisputeTableB2B /> },
            { path: 'damages', element: <DamagesTablePage /> },
            { path: 'e-way-bill', element: <EwayTablePage /> },
            { path: 'e-way-upload', element: <EwayUpload /> },
            { path: 'consignee-details', element: <ConsigneeDetails /> },
            { path: 'document-needed', element: <DocumentNeeded /> },
            { path: 'short-shipments', element: <ShortShipments /> },
            { path: 'ndrb2b', element: <NDR /> },
            { path: 'appointments-needed', element: <AppointmentsNeeded /> },
            { path: 'freight-collection', element: <FreightCollection /> },
            { path: 'additional-charges', element: <AdditionalCharges /> },
            { path: 'acknowledge', element: <Acknowledge /> }
          ]
        },
        {
          path: 'b2b/support',
          element: <SupportLayoutB2B />,
          children: [
            { path: 'support-tickets', element: <SupportPageB2B /> },
            { path: ':id', element: <SupportTicketB2B /> }
          ]
        },
        {
          path: 'b2b/finances',
          element: <FinancesLayoutB2B />,
          children: [
            { path: 'transaction', element: <WalletPageB2B /> },
            { path: 'billing/transactions/:transactionId/:awb', element: <BillingDetailsB2B /> }, //transactionId
            { path: 'remittances', element: <RemittanceTableB2B /> },
            { path: 'remittances/:remittanceId', element: <RemittanceTransactionDetailsB2B /> },
            { path: 'invoices/invoice_list', element: <InvoiceListB2B /> },
            { path: 'invoices/:invoiceId', element: <InvoiceDetailsB2B /> }
          ]
        },

        {
          path: 'b2b/information',
          element: <InformationLayoutB2B />,
          children: [
            { path: 'rate-calculator', element: <ShippingCalculatorB2B /> },
            { path: 'pincode-serviceability', element: <PincodeServiceabilityB2B /> },
            { path: 'packaging-guide', element: <PackagingGuideB2B /> },
            { path: 'restricted-items', element: <RestrictedItemsB2B /> },
            { path: 'terms-and-conditions', element: <TermsAndConditionsB2B /> },
            { path: 'fetch-awb-numbers', element: <FetchAWBNumbersB2B /> },
            { path: 'activity-file', element: <ActivityFileB2B /> }
          ]
        },

        { path: 'b2b/service', element: <ServiceCardB2B /> },
        { path: 'b2b/service/protect', element: <DelhiveryProtectB2B /> },
        { path: 'b2b/service/rto-predictor', element: <RTOPredictorB2B /> },
        { path: 'b2b/service/communications', element: <CommunicationByDelhiveryB2B /> },

        {
          path: 'b2b/setting',
          element: <SettingLayoutB2B />,
          children: [
            { path: 'company-details', element: <CompanyAddressCardB2B /> },
            { path: 'kyc', element: <KYCFormB2B /> },
            { path: 'pickup-location', element: <PickupLocationsB2B /> },
            { path: 'create-user', element: <UsersTableB2B /> },
            { path: 'bank-details', element: <BankDetailB2B /> },
            { path: 'wallet', element: <UserWalletPageB2B /> },
            { path: 'wallet/billing/:transactionId/:awb', element: <UserBillingDetailsB2B /> },
            { path: 'wallet/transactionid/:transactionId', element: <TransactionIdB2B /> },
            { path: 'photo-identification', element: <KYCProcessB2B /> },
            { path: 'api-users', element: <ApiUsersPageB2B /> }
          ]
        }
      ]
    }
  ]
};

export default MainRoutes;
