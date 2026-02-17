// import PropTypes from 'prop-types';
// import { useMemo } from 'react';

// import useMediaQuery from '@mui/material/useMediaQuery';
// import Drawer from '@mui/material/Drawer';
// import Box from '@mui/material/Box';

// // project imports
// import DrawerHeader from './DrawerHeader';
// import DrawerContent from './DrawerContent';
// import MiniDrawerStyled from './MiniDrawerStyled';

// import { DRAWER_WIDTH } from 'config';

// import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

// // ==============================|| MAIN LAYOUT - DRAWER ||============================== //

// export default function MainDrawer({ window }) {
//   const { menuMaster } = useGetMenuMaster();
//   const drawerOpen = menuMaster.isDashboardDrawerOpened;
//   const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

//   // responsive drawer container
//   const container = window !== undefined ? () => window().document.body : undefined;

//   // header content
//   const drawerContent = useMemo(() => <DrawerContent />, []);
//   const drawerHeader = useMemo(() => <DrawerHeader open={drawerOpen} />, [drawerOpen]);

//   return (
//     <Box component="nav" sx={{ flexShrink: { md: 0 }, zIndex: 1200 }} aria-label="mailbox folders">
//       {!downLG ? (
//         <MiniDrawerStyled variant="permanent" open={drawerOpen}>
//           {drawerHeader}
//           {drawerContent}
//         </MiniDrawerStyled>
//       ) : (
//         <Drawer
//           container={container}
//           variant="temporary"
//           open={drawerOpen}
//           onClose={() => handlerDrawerOpen(!drawerOpen)}
//           ModalProps={{ keepMounted: true }}
//           sx={{
//             display: { xs: drawerOpen ? 'block' : 'none', lg: 'none' },
//             '& .MuiDrawer-paper': {
//               boxSizing: 'border-box',
//               width: DRAWER_WIDTH,
//               borderRight: '1px solid',
//               borderRightColor: 'divider',
//               boxShadow: 'inherit'
//             }
//           }}
//         >
//           {drawerHeader}
//           {drawerContent}
//         </Drawer>
//       )}
//     </Box>
//   );
// }

// MainDrawer.propTypes = { window: PropTypes.func };


// import PropTypes from 'prop-types';
// import { useMemo } from 'react';

// import useMediaQuery from '@mui/material/useMediaQuery';
// import Drawer from '@mui/material/Drawer';
// import Box from '@mui/material/Box';

// // project imports
// import DrawerHeader from './DrawerHeader';
// import DrawerContent from './DrawerContent';
// import MiniDrawerStyled from './MiniDrawerStyled';

// import { DRAWER_WIDTH } from 'config';

// import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

// // ==============================|| MAIN LAYOUT - DRAWER ||============================== //

// export default function MainDrawer({ window }) {
//   const { menuMaster } = useGetMenuMaster();
//   const drawerOpen = menuMaster.isDashboardDrawerOpened;
//   const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

//   // responsive drawer container for temporary drawer (server-friendly)
//   const container = window !== undefined ? () => window().document.body : undefined;

//   // memoized header & content
//   const drawerContent = useMemo(() => <DrawerContent />, []);
//   const drawerHeader = useMemo(() => <DrawerHeader open={drawerOpen} />, [drawerOpen]);

//   return (
//     <Box component="nav" sx={{ flexShrink: { md: 0 }, zIndex: 1200 }} aria-label="main navigation">
//       {!downLG ? (
//         <MiniDrawerStyled variant="permanent" open={drawerOpen}>
//           {drawerHeader}
//           {drawerContent}
//         </MiniDrawerStyled>
//       ) : (
//         <Drawer
//           container={container}
//           variant="temporary"
//           open={drawerOpen}
//           onClose={() => handlerDrawerOpen(false)} // close explicitly
//           ModalProps={{ keepMounted: true }}
//           sx={{
//             // temporary drawer is available on small screens (open prop controls visibility)
//             display: { xs: 'block', lg: 'none' },
//             '& .MuiDrawer-paper': {
//               boxSizing: 'border-box',
//               width: DRAWER_WIDTH,
//               borderRight: '1px solid',
//               borderRightColor: 'divider',
//               boxShadow: 'inherit'
//             }
//           }}
//         >
//           {drawerHeader}
//           {drawerContent}
//         </Drawer>
//       )}
//     </Box>
//   );
// }

// MainDrawer.propTypes = {
//   window: PropTypes.func
// };


import PropTypes from 'prop-types';
import { useMemo } from 'react';

import useMediaQuery from '@mui/material/useMediaQuery';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';

import DrawerHeader from './DrawerHeader';
import DrawerContent from './DrawerContent';
import MiniDrawerStyled from './MiniDrawerStyled';

import { DRAWER_WIDTH } from 'config';
import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

export default function MainDrawer({ window }) {
  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;
  const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

  const container = window !== undefined ? () => window().document.body : undefined;

  const drawerContent = useMemo(() => <DrawerContent />, []);
  const drawerHeader = useMemo(() => <DrawerHeader open={drawerOpen} />, [drawerOpen]);

  return (
    <Box component="nav" sx={{ flexShrink: { md: 0, }, zIndex: 1200 }}>
      {!downLG ? (
        <MiniDrawerStyled variant="permanent" open={drawerOpen}>
          {drawerHeader}
          {drawerContent}
        </MiniDrawerStyled>
      ) : (
        <Drawer
          container={container}
          variant="temporary"
          open={drawerOpen}
          onClose={() => handlerDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box'
            }
          }}
        >
          {drawerHeader}
          {drawerContent}
        </Drawer>
      )}
    </Box>
  );
}

MainDrawer.propTypes = { window: PropTypes.func };
