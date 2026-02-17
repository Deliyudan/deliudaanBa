// // material-ui
// import { styled } from '@mui/material/styles';
// import Drawer from '@mui/material/Drawer';

// // project imports
// import { DRAWER_WIDTH } from 'config';
// import { MINI_DRAWER_WIDTH } from 'config';

// const openedMixin = (theme) => ({
//   width: DRAWER_WIDTH,
//   borderRight: '1px solid',
//   borderRightColor: theme.palette.divider,

//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.enteringScreen
//   }),

//   overflowX: 'hidden',
//   boxShadow: 'none',
//   ...theme.applyStyles('dark', { boxShadow: theme.customShadows.z1 })
// });

// const closedMixin = (theme) => ({
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen
//   }),

//   overflowX: 'hidden',
//   width: theme.spacing(7.5),
//   borderRight: 'none',
//   boxShadow: theme.customShadows.z1
// });

// // ==============================|| DRAWER - MINI STYLED ||============================== //

// const MiniDrawerStyled = styled(Drawer, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme }) => ({
//   width: DRAWER_WIDTH,
//   flexShrink: 0,
//   whiteSpace: 'nowrap',
//   boxSizing: 'border-box',
//   variants: [
//     {
//       props: ({ open }) => open,
//       style: {
//         ...openedMixin(theme),
//         '& .MuiDrawer-paper': openedMixin(theme)
//       }
//     },
//     {
//       props: ({ open }) => !open,
//       style: {
//         ...closedMixin(theme),
//         '& .MuiDrawer-paper': closedMixin(theme)
//       }
//     }
//   ]
// }));

// export default MiniDrawerStyled;


// MiniDrawerStyled.js
// import { styled } from '@mui/material/styles';
// import Drawer from '@mui/material/Drawer';

// // project imports
// import { DRAWER_WIDTH } from 'config';
// import { MINI_DRAWER_WIDTH } from 'config';

// const openedMixin = (theme) => ({
//   width: DRAWER_WIDTH,
//   borderRight: '1px solid',
//   borderRightColor: theme.palette.divider,
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.enteringScreen
//   }),
//   overflowX: 'hidden',
//   boxShadow: 'none',
//   // keep your dark style if you have it
//   ...(theme.applyStyles ? theme.applyStyles('dark', { boxShadow: theme.customShadows?.z1 }) : {})
// });

// const closedMixin = (theme) => ({
//   width: MINI_DRAWER_WIDTH ?? theme.spacing(7.5),
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen
//   }),
//   overflowX: 'hidden',
//   borderRight: 'none',
//   boxShadow: theme.customShadows?.z1
// });

// // styled Drawer: apply mixins to both root and the paper element
// const MiniDrawerStyled = styled(Drawer, {
//   shouldForwardProp: (prop) => prop !== 'open'
// })(({ theme, open }) => {
//   const paperStyles = open ? openedMixin(theme) : closedMixin(theme);

//   return {
//     width: DRAWER_WIDTH,
//     flexShrink: 0,
//     whiteSpace: 'nowrap',
//     boxSizing: 'border-box',
//     // root styles depending on open
//     ...(open ? openedMixin(theme) : closedMixin(theme)),

//     // ensure the Drawer paper gets the same styles
//     '& .MuiDrawer-paper': {
//       ...paperStyles,
//       boxSizing: 'border-box'
//     },

//     // fix for icons shifting: when closed, center icons and remove extra minWidth
//     '& .MuiListItemIcon-root': {
//       minWidth: open ? 56 : 0,
//       justifyContent: open ? 'flex-start' : 'center'
//     },

//     // optional: center list item text when closed (hide text by overflow)
//     '& .MuiListItemText-root': {
//       opacity: open ? 1 : 0,
//       transition: theme.transitions.create('opacity', {
//         easing: theme.transitions.easing.sharp,
//         duration: theme.transitions.duration.shortest
//       })
//     }
//   };
// });

// export default MiniDrawerStyled;


// import { styled } from '@mui/material/styles';
// import Drawer from '@mui/material/Drawer';
// import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';

// const openedMixin = (theme) => ({
//   width: DRAWER_WIDTH,
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.enteringScreen
//   }),
//   overflowX: 'hidden',
//   borderRight: `1px solid ${theme.palette.divider}`
// });

// const closedMixin = (theme) => ({
//   width: MINI_DRAWER_WIDTH || theme.spacing(7.5),
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen
//   }),
//   overflowX: 'hidden',
//   borderRight: 'none'
// });

// const MiniDrawerStyled = styled(Drawer, {
//   shouldForwardProp: (prop) => prop !== 'open'
// })(({ theme, open }) => ({
//   flexShrink: 0,
//   whiteSpace: 'nowrap',
//   boxSizing: 'border-box',

//   ...(open && {
//     ...openedMixin(theme),
//     '& .MuiDrawer-paper': openedMixin(theme)
//   }),

//   ...(!open && {
//     ...closedMixin(theme),
//     '& .MuiDrawer-paper': closedMixin(theme)
//   })
// }));

// export default MiniDrawerStyled;

// // MiniDrawerStyled.js
// import { styled } from '@mui/material/styles';
// import Drawer from '@mui/material/Drawer';
// import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';

// const MiniDrawerStyled = styled(Drawer, {
//   shouldForwardProp: (prop) => prop !== 'open'
// })(({ theme, open }) => ({
//   width: open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
//   flexShrink: 0,
//   whiteSpace: 'nowrap',
//   boxSizing: 'border-box',

//   '& .MuiDrawer-paper': {
//     width: open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
//     overflowX: 'hidden',
//     transition: theme.transitions.create('width', {
//       easing: theme.transitions.easing.sharp,
//       duration: theme.transitions.duration.standard
//     })
//   }
// }));

// export default MiniDrawerStyled;


// MiniDrawerStyled.js
import { styled } from '@mui/material/styles';
import Drawer from '@mui/material/Drawer';
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';

const MiniDrawerStyled = styled(Drawer, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open }) => ({
  width: open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
  flexShrink: 0,
  whiteSpace: 'nowrap',

  '& .MuiDrawer-paper': {
    width: open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
    overflowX: 'hidden',
    overflowY: 'auto', // ✅ IMPORTANT
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.standard
    })
  }
}));

export default MiniDrawerStyled;
