// assets
import { WalletOutlined, TransactionOutlined, FileTextOutlined } from '@ant-design/icons';

// icons
const icons = {
  WalletOutlined,
  TransactionOutlined,
  FileTextOutlined
};

// ==============================|| MENU ITEMS - EXTRA finances ||============================== //

const finances = {
  id: 'finance',
  title: 'Finance',
  type: 'group',
  children: [
    {
      id: 'wallet',
      title: 'Wallet', // Wallet
      type: 'item',
      url: 'b2b/finances/transaction',
      icon: icons.WalletOutlined // represents wallet
    },
    {
      id: 'Remittances',
      title: 'Remittances', // Money transfer/remittance
      type: 'item',
      url: 'b2b/finances/remittances',
      icon: icons.TransactionOutlined // represents transactions/remittances
    },
    {
      id: 'invoices',
      title: 'Invoices', // Invoice list
      type: 'item',
      url: 'b2b/finances/invoices/invoice_list',
      icon: icons.FileTextOutlined // represents invoices/documents
    }
  ]
};

export default finances;
