// import PropTypes from 'prop-types';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { logoutUser, clearAuthState } from '../../../../../store/Auth/authSlice'; // ✅ adjust path if needed
// // material-ui
// import List from '@mui/material/List';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import ListItemText from '@mui/material/ListItemText';

// // assets
// import EditOutlined from '@ant-design/icons/EditOutlined';
// import ProfileOutlined from '@ant-design/icons/ProfileOutlined';
// // import AccountBoxIcon from '@mui/icons-material/AccountBox';
// import LogoutOutlined from '@ant-design/icons/LogoutOutlined';
// import UserOutlined from '@ant-design/icons/UserOutlined';
// import WalletOutlined from '@ant-design/icons/WalletOutlined';
// import PersonIcon from '@mui/icons-material/Person';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import DescriptionIcon from '@mui/icons-material/Description';
// import AccountBoxIcon from '@mui/icons-material/AccountBox';
// import SchoolIcon from '@mui/icons-material/School';
// import LockResetIcon from '@mui/icons-material/LockReset';
// import LogoutIcon from '@mui/icons-material/Logout';
// import ShippingDropdown from '../../../Tabs/Header/headerTabs';
// // ==============================|| HEADER PROFILE - PROFILE TAB ||============================== //

// export default function ProfileTab() {
//   // const navigate = useNavigate();

//   // const handleLogout = (() => {

//   // })

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { loading } = useSelector((state) => state.auth);

//   // ✅ Logout API Call
//   const handleLogout = async () => {
//     try {
//       const resultAction = await dispatch(logoutUser());

//       if (logoutUser.fulfilled.match(resultAction)) {
//         // ✅ Successfully logged out
//         dispatch(clearAuthState()); // clear Redux state
//         localStorage.removeItem('token'); // remove token
//         navigate('/login'); // redirect to login
//       } else {
//         console.error('Logout failed:', resultAction.payload || 'Unknown error');
//       }
//     } catch (error) {
//       console.error('Logout Error:', error);
//     }
//   };

//   return (
//     <List component="nav" sx={{ p: 0, '& .MuiListItemIcon-root': { minWidth: 32 } }}>
//       <ListItemButton sx={{ display: { xs: 'flex', sm: 'none' } }}>
//         <ShippingDropdown />
//       </ListItemButton>
//       <ListItemButton onClick={() => navigate('/profile')}>
//         <ListItemIcon>
//           <PersonIcon />
//         </ListItemIcon>
//         <ListItemText primary="My Profile" />
//       </ListItemButton>

//       <ListItemButton onClick={() => navigate('/profile/shipping-plans')}>
//         <ListItemIcon>
//           <LocalShippingIcon />
//         </ListItemIcon>
//         <ListItemText primary="Shipping plans" />
//       </ListItemButton>

//       <ListItemButton onClick={() => navigate('/profile/agreement')}>
//         <ListItemIcon>
//           <DescriptionIcon />
//         </ListItemIcon>
//         <ListItemText primary="Agreement" />
//       </ListItemButton>

//       <ListItemButton onClick={() => navigate('/setting/kyc')}>
//         <ListItemIcon>
//           <AccountBoxIcon />
//         </ListItemIcon>
//         <ListItemText primary="KYC" />
//       </ListItemButton>

//       <ListItemButton onClick={() => navigate('/profile/training')}>
//         <ListItemIcon>
//           <SchoolIcon />
//         </ListItemIcon>
//         <ListItemText primary="Training" />
//       </ListItemButton>

//       <ListItemButton onClick={() => navigate('/profile/change-password')}>
//         <ListItemIcon>
//           <LockResetIcon />
//         </ListItemIcon>
//         <ListItemText primary="Change Password" />
//       </ListItemButton>

//       <ListItemButton onClick={handleLogout}>
//         <ListItemIcon>
//           <LogoutIcon />
//         </ListItemIcon>
//         {/* <ListItemText primary="Logout" /> */}
//         <ListItemText primary={loading ? 'Logging out...' : 'Logout'} />
//       </ListItemButton>
//     </List>
//   );
// }

// ProfileTab.propTypes = { handleLogout: PropTypes.func };

import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, clearAuthState } from '../../../../../store/Auth/authSlice';

// material-ui
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

// icons
import PersonIcon from '@mui/icons-material/Person';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import DescriptionIcon from '@mui/icons-material/Description';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import SchoolIcon from '@mui/icons-material/School';
import LockResetIcon from '@mui/icons-material/LockReset';
import LogoutIcon from '@mui/icons-material/Logout';

import ShippingDropdown from '../../../Tabs/Header/headerTabs';

// ==============================|| HEADER PROFILE - PROFILE TAB ||============================== //

export default function ProfileTab() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  // ✅ Logout Handler
  // const handleLogout = async () => {
  //   try {
  //     const resultAction = await dispatch(logoutUser());

  //     if (logoutUser.fulfilled.match(resultAction)) {
  //       // 🔹 Clear Terms popup session key so popup shows next login
  //       sessionStorage.clear();
  //       localStorage.clear();

  //       // 🔹 Clear Redux auth state
  //       dispatch(clearAuthState());

  //       // 🔹 Remove token

  //       // 🔹 Redirect to login
  //       navigate('/login');
  //     } else {
  //       console.error('Logout failed:', resultAction.payload || 'Unknown error');
  //     }
  //   } catch (error) {
  //     console.error('Logout Error:', error);
  //   }
  // };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    dispatch(clearAuthState());
    navigate('/login');
  };


  return (
    <List component="nav" sx={{ p: 0, '& .MuiListItemIcon-root': { minWidth: 32 } }}>
      <ListItemButton sx={{ display: { xs: 'flex', lg: 'none' } }}>
        <ShippingDropdown />
      </ListItemButton>

      <ListItemButton onClick={() => navigate('/profile')}>
        <ListItemIcon>
          <PersonIcon />
        </ListItemIcon>
        <ListItemText primary="My Profile" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate('/profile/shipping-plans')}>
        <ListItemIcon>
          <LocalShippingIcon />
        </ListItemIcon>
        <ListItemText primary="Shipping plans" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate('/profile/agreement')}>
        <ListItemIcon>
          <DescriptionIcon />
        </ListItemIcon>
        <ListItemText primary="Agreement" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate('/setting/kyc')}>
        <ListItemIcon>
          <AccountBoxIcon />
        </ListItemIcon>
        <ListItemText primary="KYC" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate('/profile/training')}>
        <ListItemIcon>
          <SchoolIcon />
        </ListItemIcon>
        <ListItemText primary="Training" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate('/profile/change-password')}>
        <ListItemIcon>
          <LockResetIcon />
        </ListItemIcon>
        <ListItemText primary="Change Password" />
      </ListItemButton>

      <ListItemButton onClick={handleLogout}>
        <ListItemIcon>
          <LogoutIcon />
        </ListItemIcon>
        <ListItemText primary={loading ? 'Logging out...' : 'Logout'} />
      </ListItemButton>
    </List>
  );
}

ProfileTab.propTypes = {
  handleLogout: PropTypes.func
};
