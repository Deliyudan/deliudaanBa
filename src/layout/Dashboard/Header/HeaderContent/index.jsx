// // material-ui
// // import useMediaQuery from '@mui/material/useMediaQuery';
// // import IconButton from '@mui/material/IconButton';
// // import Link from '@mui/material/Link';
// // import Box from '@mui/material/Box';
// import { Box, IconButton, Link, Stack, useMediaQuery } from "@mui/material";
// // project imports
// import Search from './Search';
// import Profile from './Profile';
// import Notification from './Notification';
// import MobileSection from './MobileSection';
// import ShippingDropdown from "../../Tabs/Header/headerTabs"
// import Price from "../../../../pages/Recharge/Price"

// // import FreeCreditScore from "../../Header/HeaderContent/HeaderSection/FreeCreditScore"
// // import NeedHelp from "../../Header/HeaderContent/HeaderSection/NeedHelp"

// // import RechargeWallet from "../../Header/HeaderContent/HeaderSection/Recharge"
// // import AllProducts from "../../Header/HeaderContent/HeaderSection/AllProducts"
// // import RechargeWallet from "../../Header/HeaderContent/HeaderSection/RechargeWallet"
// // project import
// // import { GithubOutlined } from '@ant-design/icons';

// // ==============================|| HEADER - CONTENT ||============================== //

// export default function HeaderContent() {
//   const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

//   return (
//     <>
//       {!downLG && <Search />}
//       {downLG && <Box sx={{ width: '10%', ml: 1 }} />}
//       {/* {!downLG && <FreeCreditScore />}
//       {!downLG && <NeedHelp />}
//       {!downLG&&<Price/>}
//       {!downLG&&<RechargeWallet/>}
//       {!downLG&&<AllProducts/>} */}
//       {!downLG && (
//         <Stack direction="row" spacing={1}>

//           <Price />

//         </Stack>
//       )}
//       <Notification />
//       {!downLG && <ShippingDropdown />}
//       {!downLG && <Profile />}
//       {downLG && <MobileSection />}
//     </>
//   );
// }

import { Box, Stack, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Search from './Search';
import Profile from './Profile';
import Notification from './Notification';
import MobileSection from './MobileSection';
import ShippingDropdown from '../../Tabs/Header/headerTabs';
import Price from '../../../../pages/Recharge/Price';

export default function HeaderContent() {
  const theme = useTheme();
  const downLG = useMediaQuery(theme.breakpoints.down('lg')); // true on mobile/tablet widths [web:2][web:10]
  return (
    <>
      {/* Always show Search; let it flex on small screens */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' , justifyContent: 'space-between', ml: 1 }}>
        <Box sx={{ width: { xs: '50%', sm: '100%' } }}>
          <Search />
        </Box>

        <Box sx={{ display: { xs: 'inline-flex', lg: 'none' } }}>
          <MobileSection />
        </Box>
      </Box>

      {/* Desktop toolbar items */}
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{
          mt: 0,
          display: { xs: 'none', lg: 'flex' } // hide when downLG is true [web:49][web:10]
        }}
      >
        <Price />
        <ShippingDropdown />
        <Profile />
        <Notification />
      </Stack>
    </>
  );
}
