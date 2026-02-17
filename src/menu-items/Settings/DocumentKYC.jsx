// assets
import { IdcardOutlined, EnvironmentOutlined, UserOutlined, BankOutlined, HomeOutlined } from '@ant-design/icons';

// icons
const icons = {
  IdcardOutlined,
  EnvironmentOutlined,
  UserOutlined,
  BankOutlined,
  HomeOutlined
};

// ==============================|| Exceptions & NDR MENU ITEMS - SETTINGS ||============================== //

const DocumentKYC = {
  id: 'document',
  title: 'Settings',
  type: 'group',
  children: [
    {
      id: 'kyc',
      title: 'Domestic KYC', // KYC
      type: 'item',
      url: '/setting/kyc',
      icon: icons.IdcardOutlined // represents KYC/ID verification
    },
    {
      id: 'pickup location',
      title: 'Pickup Location', // Pickup location
      type: 'item',
      url: '/setting/pickup-location',
      icon: icons.EnvironmentOutlined // represents location
    },
    {
      id: 'users',
      title: 'Users', // Users
      type: 'item',
      url: '/setting/create-user',
      icon: icons.UserOutlined // represents users
    },
    {
      id: 'company',
      title: 'Company', // Company
      type: 'item',
      url: '/setting/company',
      icon: icons.HomeOutlined // represents company/organization
    },
    {
      id: 'ubankDetails',
      title: 'Bank Details', // Bank Details
      type: 'item',
      url: '/setting/bank-details',
      icon: icons.BankOutlined // represents bank account
    },
  ]
};

export default DocumentKYC;
