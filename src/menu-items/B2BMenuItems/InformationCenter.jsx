// assets
import {
    LoginOutlined,
    ProfileOutlined,
    CalculatorOutlined, // Added for Rate Calculator
    CreditCardOutlined, // Added for Rate Card
    EnvironmentOutlined, // Added for Pincode Serviceability
    BoxPlotOutlined, // Added for Packaging Guide
    WarningOutlined, // Added for Restricted Items
    FileTextOutlined, // Added for Terms & Conditions
     CloudOutlined, // Added for Fetch AWS Numbers
  } from '@ant-design/icons';
  
  // icons
  const icons = {
    LoginOutlined,
    ProfileOutlined,
    CalculatorOutlined,
    CreditCardOutlined,
    EnvironmentOutlined,
    BoxPlotOutlined,
    WarningOutlined,
    FileTextOutlined,
     CloudOutlined,
  };
  
  // ==============================|| MENU ITEMS - INFORMATION CENTER ||============================== //
  
  const InformationCenter = {
    id: 'information',
    title: 'Information Center',
    // The 'type' has been changed to 'group' for better categorization
    type: 'group',
    children: [
      {
        id: 'rate-calculator',
        title: 'Rate Calculator',
        type: 'item',
        url: 'b2b/information/rate-calculator',
        // Using a calculator icon for the rate calculator
        icon: icons.CalculatorOutlined,
      },
      // {
      //   id: 'rate-cards',
      //   title: 'Rate Card',
      //   type: 'item',
      //   url: '/information/rate-card',
      //   // Using a credit card icon for rate cards
      //   icon: icons.CreditCardOutlined,
      // },
      {
        id: 'pincode-serviceablity',
        // Typo corrected from 'Serviceablity' to 'Serviceability'
        title: 'Pincode Serviceability',
        type: 'item',
        // URL typo corrected
        url: 'b2b/information/pincode-serviceability',
        // Using a location/environment icon for serviceability
        icon: icons.EnvironmentOutlined,
      },
      {
        id: 'packaging-guide',
        title: 'Packaging Guide',
        type: 'item',
        url: 'b2b/information/packaging-guide',
        // Using a box icon for a packaging guide
        icon: icons.BoxPlotOutlined,
      },
      {
        id: 'restricted-items',
        title: 'Restricted Items',
        type: 'item',
        url: 'b2b/information/restricted-items',
        // Using a warning icon for restricted items
        icon: icons.WarningOutlined,
      },
      {
        id: 'Terms-conditions',
        title: 'Terms & Conditions',
        type: 'item',
        url: 'b2b/information/terms-and-conditions',
        // Using a file icon for terms and conditions
        icon: icons.FileTextOutlined,
      },
      {
        id: 'fetch-aws',
        title: 'Fetch AWS Numbers',
        type: 'item',
        url: 'b2b/information/fetch-awb-numbers',
        // Using a cloud icon for fetching AWS (cloud) numbers
        icon: icons.CloudOutlined,
      },
      {
        id: 'activity-file',
        title: 'Activity Filell',
        type: 'item',
        url: 'b2b/information/activity-file',
        // Using a cloud icon for fetching AWS (cloud) numbers
        icon: icons.CloudOutlined,
      },
    ],
  };
  
  export default InformationCenter;
  