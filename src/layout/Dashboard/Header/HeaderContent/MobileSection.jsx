import { useEffect, useRef, useState } from 'react';

// material-ui
import AppBar from '@mui/material/AppBar';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

// project imports
import Notification from './Notification';
import ShippingDropdown from '../../Tabs/Header/headerTabs';
import Price from '../../../../pages/Recharge/Price';
import Profile from './Profile';
import IconButton from 'components/@extended/IconButton';
import Transitions from 'components/@extended/Transitions';

// assets
import MoreOutlined from '@ant-design/icons/MoreOutlined';
import { fontSize } from '@mui/system';

export default function MobileSection() {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // phone-first tweaks [web:10][web:2]

  const handleToggle = () => setOpen((prevOpen) => !prevOpen);

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) return;
    setOpen(false);
  };

  const prevOpen = useRef(open);
  useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current?.focus();
    }
    prevOpen.current = open;
  }, [open]);

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'center', flexShrink: 0, ml: { xs: 0.25, sm: 0.75 } }}>
        <Price />
        <Profile />
        {/* <ShippingDropdown /> */}
        {/* <IconButton
          sx={(theme) => ({
            color: 'text.primary',
            bgcolor: open ? 'grey.300' : 'grey.100',
            ...theme.applyStyles?.('dark', { bgcolor: open ? 'grey.200' : 'background.default' })
          })}
          aria-label="open more menu"
          ref={anchorRef}
          aria-controls={open ? 'menu-list-grow' : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
          color="secondary"
          variant="light"
        >
          <MoreOutlined />
        </IconButton> */}
      </Box>

      {/* <Popper
        placement={isMobile ? 'bottom' : 'bottom-end'} // center under trigger on phones [web:3]
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal // allow width: 100% relative to nearest positioned ancestor [web:54]
        sx={{
          // Full-bleed on phones; capped on larger screens
          width: { xs: '100vw', sm: 420 },
          maxWidth: '100vw',
          left: { xs: 0, sm: 'auto' }, // ensure full-bleed alignment on phones
          right: { xs: 0, sm: 'auto' },
          zIndex: (t) => t.zIndex.modal // keep above content
        }}
        popperOptions={{
          modifiers: [
            {
              name: 'offset',
              options: { offset: [0, isMobile ? 6 : 9] }
            },
            {
              name: 'preventOverflow',
              options: { padding: 8, boundary: 'clippingParents' }
            }
          ]
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            <Paper
              square={isMobile} // drawer-like feel on phones
              sx={(theme) => ({
                boxShadow: theme.customShadows?.z1 ?? theme.shadows[1],
                width: '100%',
                borderRadius: { xs: 0, sm: 1 },
                overflow: 'hidden'
              })}
            >
              <ClickAwayListener onClickAway={handleClose}>
                <AppBar
                  color="inherit"
                  elevation={0}
                  position="static"
                  sx={{
                    bgcolor: 'background.paper',
                    // Keep content scrollable if popper becomes tall
                    maxHeight: { xs: '70vh', sm: '60vh' },
                    overflowY: 'auto',
                    fontSize: '0.875rem'
                  }}
                ></AppBar>
              </ClickAwayListener>
            </Paper>
          </Transitions>
        )}
      </Popper> */}
    </>
  );
}
