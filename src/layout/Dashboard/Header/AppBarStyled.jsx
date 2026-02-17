// // material-ui
// import { styled } from '@mui/material/styles';
// import AppBar from '@mui/material/AppBar';

// // project imports
// import { DRAWER_WIDTH } from 'config';

// const AppBarStyled = styled(AppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme }) => ({
//   zIndex: theme.zIndex.drawer + 1,
//   transition: theme.transitions.create(['width', 'margin'], {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen
//   }),
//   variants: [
//     {
//       props: ({ open }) => !open,
//       style: {
//         width: `calc(100% - ${theme.spacing(7.5)})`
//       }
//     },
//     {
//       props: ({ open }) => open,
//       style: {
//         marginLeft: DRAWER_WIDTH,
//         width: `calc(100% - ${DRAWER_WIDTH}px)`,
//         transition: theme.transitions.create(['width', 'margin'], {
//           easing: theme.transitions.easing.sharp,
//           duration: theme.transitions.duration.enteringScreen
//         })
//       }
//     }
//   ]
// }));

// export default AppBarStyled;

import { styled } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import { DRAWER_WIDTH } from 'config';

const railBg = '#ecd5ffc9';
const railOverlay = `linear-gradient(10deg, rgba(156,67,221,0.08) 0%, rgba(240,194,26,0.06) 100%)`;

const AppBarStyled = styled(AppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }), // Combined gradient overlay with base background
  background: `
    linear-gradient(90deg, #800080 0%, #FFD700 100%),
    ${railOverlay}
  `,
  backgroundColor: railBg,
  backgroundBlendMode: 'overlay',
  ...(open
    ? {
        marginLeft: DRAWER_WIDTH,
        width: `calc(100% - ${DRAWER_WIDTH}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen
        })
      }
    : {
        width: `calc(100% - ${theme.spacing(7.5)})`
      })
}));

export default AppBarStyled;
