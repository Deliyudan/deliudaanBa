
import PropTypes from 'prop-types';
import { Link, useLocation, matchPath } from 'react-router-dom';

import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';

import { useGetMenuMaster, handlerDrawerOpen } from 'api/menu';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function NavItem({ item, level }) {
  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;
  const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

  const { pathname } = useLocation();
  // const isSelected = !!matchPath({ path: item.url, end: false }, pathname);
  const isSelected = !!matchPath({ path: item.url, end: item.exact ?? false }, pathname
);


  const Icon = item.icon;

  return (
    <ListItemButton
      component={Link}
      to={item.url}
      selected={isSelected}
      onClick={() => downLG && handlerDrawerOpen(false)}
      sx={{
        minHeight: 56,
         width: 'auto',
         '&:hover': {
    backgroundColor: 'rgba(156,67,221,0.20)'
  },
        /* MINI DRAWER */
        ...(!drawerOpen && {
          justifyContent: 'center',
          px: 0
        }),

        /* EXPANDED DRAWER */
        ...(drawerOpen && {
          justifyContent: 'flex-start',
          px: 0
        })
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: drawerOpen ? 36 : 'unset',
          width: drawerOpen ? 'auto' : 40,
          height: drawerOpen ? 'auto' : 40,

          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Icon fontSize="small" />
      </ListItemIcon>

      {/*  THIS WAS MISSING */}
      {drawerOpen && (
        <ListItemText
          primary={
         <Typography variant="overline" sx={{ color: 'black' }} fontWeight={700}>
              {item.title}
            </Typography>
          }
          sx={{
            opacity: drawerOpen ? 1 : 0,
            transition: 'opacity .2s ease'
          }}
        />
      )}
    </ListItemButton>
  );
}

NavItem.propTypes = {
  item: PropTypes.object,
  level: PropTypes.number
};

// import PropTypes from 'prop-types';
// import { Link, useLocation, matchPath } from 'react-router-dom';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import ListItemText from '@mui/material/ListItemText';
// import Typography from '@mui/material/Typography';

// export default function NavItem({ item }) {
//   const { pathname } = useLocation();

//   const isSelected = !!matchPath(
//     { path: item.url, end: item.exact ?? false },
//     pathname
//   );

//   const Icon = item.icon;

//   return (
//     <ListItemButton
//       component={Link}
//       to={item.url}
//       selected={isSelected}
//         sx={{
//           minHeight: 48,
//           px: 0,
//           borderRadius: 1,
//          color:'black'
//       }}
//     >
//       <ListItemIcon sx={{ minWidth: 30 }}>
//         <Icon fontSize="small" />
//       </ListItemIcon>


      
//         <ListItemText
//          primary={
//         <Typography variant="overline" sx={{ color: 'black' }} fontWeight={700}>
//              {item.title}
//              </Typography>}
// />

//     </ListItemButton>
//   );
// }

// NavItem.propTypes = {
//   item: PropTypes.object
// };

