// assets
import {
  ProfileOutlined, SwapOutlined, FileTextOutlined,
  SolutionOutlined, FileExclamationOutlined, AppstoreAddOutlined,
  WarningOutlined, CalendarOutlined, DollarCircleOutlined, PlusCircleOutlined,
  DashboardOutlined
} from '@ant-design/icons';

// icons mapping
const icons = {
  ProfileOutlined, SwapOutlined, FileTextOutlined, SolutionOutlined,
  FileExclamationOutlined, AppstoreAddOutlined, WarningOutlined,
  CalendarOutlined, DollarCircleOutlined, PlusCircleOutlined, DashboardOutlined
};

// ==============================|| MENU ITEMS - All Orders ||============================== //

const exceptionNDR = {
  id: 'NDR',
  title: 'Exceptions & NDR',
  type: 'group',
  children: [
    {
      id: 'paymentDispute',
      title: 'Payment Dispute',
      type: 'item',
      url: 'b2b/ndr/payment-dispute',
      icon: icons.ProfileOutlined // user/payment dispute
    },
    {
      id: 'damages',
      title: 'Damages',
      type: 'item',
      url: 'b2b/ndr/damages',
      icon: icons.SwapOutlined // damaged/reverse shipment
    },
    {
      id: 'e-way-bill',
      title: 'E-Way Bill',
      type: 'item',
      url: 'b2b/ndr/e-way-bill',
      icon: icons.FileTextOutlined // document bill
    },
    {
      id: 'consignee-details',
      title: 'Consignee Details',
      type: 'item',
      url: 'b2b/ndr/consignee-details',
      icon: icons.SolutionOutlined // user/address details
    },
    {
      id: 'document-needed',
      title: 'Document Needed',
      type: 'item',
      url: 'b2b/ndr/document-needed',
      icon: icons.FileExclamationOutlined // missing documents
    },
    {
      id: 'short-shipments',
      title: 'Short Shipments',
      type: 'item',
      url: 'b2b/ndr/short-shipments',
      icon: icons.AppstoreAddOutlined // fewer items
    },
    {
      id: 'ndrb2b',
      title: 'NDR',
      type: 'item',
      url: 'b2b/ndr/ndrb2b',
      icon: icons.WarningOutlined // exception/warning
    },
    {
      id: 'appointments-needed',
      title: 'Appointments Needed',
      type: 'item',
      url: 'b2b/ndr/appointments-needed',
      icon: icons.CalendarOutlined // appointment schedule
    },
    {
      id: 'freight-collection',
      title: 'Freight Collection',
      type: 'item',
      url: 'b2b/ndr/freight-collection',
      icon: icons.DollarCircleOutlined // money/collection
    },
    {
      id: 'additional-charges',
      title: 'Additional Charges',
      type: 'item',
      url: 'b2b/ndr/additional-charges',
      icon: icons.PlusCircleOutlined // extra charges
    },
    {
      id: 'acknowledge-measured-weight',
      title: 'Acknowledge Measured Weight',
      type: 'item',
      url: 'b2b/ndr/acknowledge',
      icon: icons.DashboardOutlined // weight/scale
    }
  ]
};

export default exceptionNDR;
