// assets
import { WalletOutlined, TransactionOutlined, FileTextOutlined, AccountBookOutlined } from '@ant-design/icons';

// icons
const icons = {
  WalletOutlined,
  TransactionOutlined,
  FileTextOutlined,
  AccountBookOutlined
};

// ==============================|| MENU ITEMS - EXTRA history ||============================== //

const history = {
  id: 'finance',
  title: 'Finance',
  type: 'group',
  icon: icons.AccountBookOutlined,
  children: [
    {
      id: 'wallet',
      title: 'Wallet', // Wallet
      type: 'item',
      url: '/finances/transaction',
      icon: icons.WalletOutlined // represents wallet
    },
    {
      id: 'Remittances',
      title: 'Remittances', // Money transfer/remittance
      type: 'item',
      url: '/finances/remittances',
      icon: icons.TransactionOutlined // represents transactions/remittances
    },
    {
      id: 'invoices',
      title: 'Invoices', // Invoice list
      type: 'item',
      url: 'finances/invoices/invoice_list',
      icon: icons.FileTextOutlined // represents invoices/documents
    }
  ]
};

export default history;
