// import { useEffect, useState } from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import Toolbar from '@mui/material/Toolbar';
// import Box from '@mui/material/Box';
// import Modal from '@mui/material/Modal';
// import Button from '@mui/material/Button';

// // project imports
// import Drawer from './Drawer';
// import Header from './Header';
// import Footer from './Footer';
// import Loader from 'components/Loader';
// import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';
// import TermsAndConditions from '../../components/termsConditions/Terms';

// // Toggle behaviour:
// // true  -> show the popup only when the user arrives from the login flow (location.state.from === 'login')
// // false -> show the popup whenever the user hasn't accepted the terms yet (persistent until accepted)
// const SHOW_ONLY_AFTER_LOGIN = true;

// export default function DashboardLayout() {
//   const location = useLocation(); // for detecting navigation state
//   const { menuMasterLoading } = useGetMenuMaster();
//   const downXL = useMediaQuery((theme) => theme.breakpoints.down('xl'));

//   const [selectedMenuType, setSelectedMenuType] = useState('default');

//   // Terms modal state
//   const [open, setOpen] = useState(false);
//   const [acceptedLocal, setAcceptedLocal] = useState(false); // UI state

//   // Modal style
//   const ModalBoxStyle = {
//     width: { xs: 400, sm: 700 },
//     bgcolor: 'background.paper',
//     p: 3,
//     borderRadius: 2,
//     boxShadow: 24,
//     maxHeight: '80vh',
//     overflow: 'auto',
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)'
//   };

//   // Run drawer responsive handler
//   useEffect(() => {
//     handlerDrawerOpen(!downXL);
//   }, [downXL]);

//   // Decide whether to show the modal
//   useEffect(() => {
//     if (SHOW_ONLY_AFTER_LOGIN) {
//       // Show on every login navigation when location.state.from === 'login'
//       // This intentionally ignores any localStorage flag.
//       if (location.state && location.state.from === 'login') {
//         setOpen(true);
//       } else {
//         setOpen(false);
//       }
//     } else {
//       // Previous behaviour: show until user accepts (persisted).
//       const accepted = localStorage.getItem('termsAccepted') === 'true';
//       if (accepted) {
//         setAcceptedLocal(true);
//         setOpen(false);
//       } else {
//         setOpen(true);
//       }
//     }
//     // only run on mount/navigation to dashboard; don't reopen on internal route changes
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.key]); // use location.key so it runs for each navigation instance

//   const handleClose = () => setOpen(false);

//   const handleAgree = async () => {
//     try {
//       setAcceptedLocal(true);
//       setOpen(false);
//     } catch (err) {
//       console.error('Failed to record terms acceptance', err);
//     }
//   };

//   if (menuMasterLoading) return <Loader />;

//   return (
//     <Box sx={{ display: 'flex', width: '100%' }}>
//       <Header setSelectedMenuType={setSelectedMenuType} />
//       <Drawer selectedMenuType={selectedMenuType} />

//       <Box component="main" sx={{ width: 'calc(100% - 260px)', flexGrow: 1, p: { xs: 2, sm: 3 } }}>
//         <Toolbar sx={{ mt: 'inherit' }} />

//         <Box
//           sx={{
//             ...{ px: { xs: 0, sm: 2 } },
//             position: 'relative',
//             minHeight: 'calc(100vh - 110px)',
//             display: 'flex',
//             flexDirection: 'column'
//           }}
//         >
//           <Outlet />

//           {/* Terms modal */}
//           <Modal
//             open={open}
//             onClose={() => {}} // disable closing on outside click
//             hideBackdrop={false}
//             disableEscapeKeyDown // also disables Esc key closing
//             BackdropProps={{
//               sx: {
//                 backdropFilter: 'blur(5px)', // background blur
//                 backgroundColor: 'rgba(0,0,0,0.3)' // soft dark overlay
//               }
//             }}
//           >
//             <Box sx={ModalBoxStyle}>
//               <div style={{ maxHeight: 400, overflow: 'auto' }}>
//                 <TermsAndConditions />
//               </div>

//               <Button
//                 fullWidth
//                 sx={{
//                   color: 'white',
//                   mt: 2,
//                   backgroundColor: 'error.main',
//                   '&:hover': {
//                     backgroundColor: 'success.dark',
//                     color: 'white'
//                   }
//                 }}
//                 onClick={handleAgree}
//               >
//                 {acceptedLocal ? 'Agreed' : 'I Agree'}
//               </Button>
//             </Box>
//           </Modal>

//           <Footer />
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// import { useEffect, useState, useRef } from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import Toolbar from '@mui/material/Toolbar';
// import Box from '@mui/material/Box';
// import Modal from '@mui/material/Modal';
// import Button from '@mui/material/Button';

// // project imports
// import Drawer from './Drawer';
// import Header from './Header';
// import Footer from './Footer';
// import Loader from 'components/Loader';
// import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';
// import TermsAndConditions from '../../components/termsConditions/Terms';

// // Toggle behaviour:
// // true  -> show the popup only when the user arrives from the login flow (location.state.from === 'login')
// // false -> show the popup whenever the user hasn't accepted the terms yet (persistent until accepted)
// const SHOW_ONLY_AFTER_LOGIN = true;

// // Auto-close timeout (ms). Set to null to disable auto-close.
// const AUTO_CLOSE_MS = 120000; // 2 minutes

// export default function DashboardLayout() {
//   const location = useLocation();
//   const { menuMasterLoading } = useGetMenuMaster();
//   const downXL = useMediaQuery((theme) => theme.breakpoints.down('xl'));
//   const [selectedMenuType, setSelectedMenuType] = useState('default');

//   // Terms modal state
//   const [open, setOpen] = useState(false);
//   const [acceptedLocal, setAcceptedLocal] = useState(false);

//   const autoCloseTimerRef = useRef(null);
//   const shownKeyRef = useRef(null); // keep the sessionStorage key used

//   const ModalBoxStyle = {
//     width: { xs: 400, sm: 700 },
//     bgcolor: 'background.paper',
//     p: 3,
//     borderRadius: 2,
//     boxShadow: 24,
//     maxHeight: '80vh',
//     overflow: 'auto',
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)'
//   };

//   // responsive drawer
//   useEffect(() => {
//     handlerDrawerOpen(!downXL);
//   }, [downXL]);

//   // Helper: don't open modal if page is hidden (minimized/tab background)
//   const isPageVisible = () => typeof document !== 'undefined' && document.visibilityState === 'visible';

//   // Open modal only when:
//   // - SHOW_ONLY_AFTER_LOGIN true => location.state.from === 'login'
//   // - AND the modal hasn't been shown for this login session (sessionStorage)
//   // - AND page is visible
//   useEffect(() => {
//     // choose a unique key for this navigation instance; location.key is unique per navigation
//     const navKey = location.key || `nav_${Date.now()}`;
//     const sessionShownKey = `termsShown_${navKey}`;
//     shownKeyRef.current = sessionShownKey;

//     const tryOpen = () => {
//       if (SHOW_ONLY_AFTER_LOGIN) {
//         // require direct login navigation
//         if (!(location.state && location.state.from === 'login')) {
//           return;
//         }
//       } else {
//         // if persistent until accept, we might open every mount unless accepted
//         const accepted = localStorage.getItem('termsAccepted') === 'true';
//         if (accepted) return;
//       }

//       // if already shown for this navKey in this session, skip
//       if (sessionStorage.getItem(sessionShownKey) === 'true') return;

//       // only open if document is visible (prevents opening while minimized/hidden)
//       if (!isPageVisible()) {
//         // if the page is hidden, do not open now. We intentionally *do not* set sessionStorage
//         // so the modal can open if user comes back and navigation restarts with a new key.
//         return;
//       }

//       // mark shown for this navigation session so it doesn't reopen on refresh/restore
//       sessionStorage.setItem(sessionShownKey, 'true');
//       setOpen(true);

//       // optional: set auto-close timer
//       if (AUTO_CLOSE_MS) {
//         clearTimeout(autoCloseTimerRef.current);
//         autoCloseTimerRef.current = setTimeout(() => {
//           setOpen(false);
//         }, AUTO_CLOSE_MS);
//       }
//     };

//     tryOpen();

//     // If the page was hidden when we mounted and later becomes visible,
//     // attempt opening once on visibilitychange (but still respect sessionStorage).
//     function handleVisibility() {
//       if (isPageVisible()) {
//         tryOpen();
//       }
//     }
//     document.addEventListener('visibilitychange', handleVisibility);

//     return () => {
//       document.removeEventListener('visibilitychange', handleVisibility);
//       if (autoCloseTimerRef.current) {
//         clearTimeout(autoCloseTimerRef.current);
//       }
//     };
//     // We depend on location.key so this runs per navigation instance
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.key]);

//   const handleClose = () => {
//     setOpen(false);
//     if (autoCloseTimerRef.current) {
//       clearTimeout(autoCloseTimerRef.current);
//     }
//   };

//   const handleAgree = async () => {
//     try {
//       // record acceptance server-side if needed:
//       // await api.user.acceptTerms();
//       // optionally persist locally:
//       // localStorage.setItem('termsAccepted', 'true');

//       setAcceptedLocal(true);
//       handleClose();
//     } catch (err) {
//       console.error('Failed to record terms acceptance', err);
//     }
//   };

//   if (menuMasterLoading) return <Loader />;

//   return (
//     <Box sx={{ display: 'flex', width: '100%' }}>
//       <Header setSelectedMenuType={setSelectedMenuType} />
//       <Drawer selectedMenuType={selectedMenuType} />

//       <Box component="main" sx={{ width: 'calc(100% - 260px)', flexGrow: 1, p: { xs: 2, sm: 3 } }}>
//         <Toolbar sx={{ mt: 'inherit' }} />
//         <Box
//           sx={{
//             ...{ px: { xs: 0, sm: 2 } },
//             position: 'relative',
//             minHeight: 'calc(100vh - 110px)',
//             display: 'flex',
//             flexDirection: 'column'
//           }}
//         >
//           <Outlet />

//           {/* Terms modal: non-closable by backdrop or ESC, blurred backdrop */}
//           <Modal
//             open={open}
//             onClose={() => {}} // ignore backdrop clicks
//             hideBackdrop={false}
//             disableEscapeKeyDown
//             BackdropProps={{
//               sx: {
//                 backdropFilter: 'blur(5px)',
//                 backgroundColor: 'rgba(0,0,0,0.35)'
//               }
//             }}
//           >
//             <Box sx={ModalBoxStyle}>
//               <div style={{ maxHeight: 400, overflow: 'auto' }}>
//                 <TermsAndConditions />
//               </div>

//               <Button
//                 fullWidth
//                 sx={{
//                   color: 'white',
//                   mt: 2,
//                   backgroundColor: 'error.main',
//                   '&:hover': {
//                     backgroundColor: 'success.dark',
//                     color: 'white'
//                   }
//                 }}
//                 onClick={handleAgree}
//               >
//                 {acceptedLocal ? 'Agreed' : 'I Agree'}
//               </Button>
//             </Box>
//           </Modal>

//           <Footer />
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// import { useEffect, useState } from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import Toolbar from '@mui/material/Toolbar';
// import Box from '@mui/material/Box';
// import Modal from '@mui/material/Modal';
// import Button from '@mui/material/Button';

// // project imports
// import Drawer from './Drawer';
// import Header from './Header';
// import Footer from './Footer';
// import Loader from 'components/Loader';
// import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';
// import TermsAndConditions from '../../components/termsConditions/Terms';

// const SHOW_ONLY_AFTER_LOGIN = true;
// const AUTO_CLOSE_MS = null; // ❌ No auto-close

// export default function DashboardLayout() {
//   const location = useLocation();
//   const { menuMasterLoading } = useGetMenuMaster();
//   const downXL = useMediaQuery((theme) => theme.breakpoints.down('xl'));

//   const [selectedMenuType, setSelectedMenuType] = useState('default');
//   const [open, setOpen] = useState(false);

//   const ModalBoxStyle = {
//     width: { xs: 400, sm: 700 },
//     bgcolor: 'background.paper',
//     p: 3,
//     borderRadius: 2,
//     boxShadow: 24,
//     maxHeight: '80vh',
//     overflow: 'auto',
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)'
//   };

//   useEffect(() => {
//     handlerDrawerOpen(!downXL);
//   }, [downXL]);

//   const isPageVisible = () => typeof document !== 'undefined' && document.visibilityState === 'visible';

//   useEffect(() => {
//     const sessionKey = 'termsShown';

//     const showTerms = () => {
//       if (!isPageVisible()) return;

//       if (SHOW_ONLY_AFTER_LOGIN) {
//         if (!(location.state && location.state.from === 'login')) return;
//       }

//       // If already shown in this login session → skip
//       if (sessionStorage.getItem(sessionKey) === 'true') return;

//       sessionStorage.setItem(sessionKey, 'true');
//       setOpen(true);
//     };

//     showTerms();

//     const visibilityHandler = () => {
//       if (isPageVisible()) showTerms();
//     };

//     document.addEventListener('visibilitychange', visibilityHandler);

//     return () => {
//       document.removeEventListener('visibilitychange', visibilityHandler);
//     };
//   }, [location.key]);

//   const handleAgree = () => setOpen(false);

//   if (menuMasterLoading) return <Loader />;

//   return (
//     <Box sx={{ display: 'flex', width: '100%' }}>
//       <Header setSelectedMenuType={setSelectedMenuType} />
//       <Drawer selectedMenuType={selectedMenuType} />

//       <Box component="main" sx={{ width: 'calc(100% - 260px)', flexGrow: 1, p: { xs: 2, sm: 3 } }}>
//         <Toolbar sx={{ mt: 'inherit' }} />
//         <Box
//           sx={{
//             px: { xs: 0, sm: 2 },
//             position: 'relative',
//             minHeight: 'calc(100vh - 110px)',
//             display: 'flex',
//             flexDirection: 'column'
//           }}
//         >
//           <Outlet />

//           {/* Terms Modal */}
//           <Modal
//             open={open}
//             onClose={() => {}}
//             hideBackdrop={false}
//             disableEscapeKeyDown
//             BackdropProps={{
//               sx: {
//                 backdropFilter: 'blur(5px)',
//                 backgroundColor: 'rgba(0,0,0,0.35)'
//               }
//             }}
//           >
//             <Box sx={ModalBoxStyle}>
//               <div style={{ maxHeight: 400, overflow: 'auto' }}>
//                 <TermsAndConditions />
//               </div>

//               <Button
//                 fullWidth
//                 sx={{
//                   color: 'white',
//                   mt: 2,
//                   backgroundColor: 'error.main',
//                   '&:hover': { backgroundColor: 'success.dark', color: 'white' }
//                 }}
//                 onClick={handleAgree}
//               >
//                 I Agree
//               </Button>
//             </Box>
//           </Modal>

//           <Footer />
//         </Box>
//       </Box>
//     </Box>
//   );
// }



// src/layouts/DashboardLayout.jsx
// import { useEffect, useState } from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import Toolbar from '@mui/material/Toolbar';
// import Box from '@mui/material/Box';
// import Modal from '@mui/material/Modal';
// import Button from '@mui/material/Button';
// import { useSelector } from 'react-redux';

// import Drawer from './Drawer';
// import Header from './Header';
// import Footer from './Footer';
// import Loader from 'components/Loader';
// import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

// import PrivacyModal from '../../components/termsConditions/PrivacyModal';
// import { setShowPrivacyModal } from '../../api/terms-condition/axiosInstance';

// export default function DashboardLayout() {
//   const location = useLocation();
//   const { menuMasterLoading } = useGetMenuMaster();
//   const downXL = useMediaQuery((theme) => theme.breakpoints.down('xl'));
//   const user = useSelector((s) => s.auth.user);

//   const [selectedMenuType, setSelectedMenuType] = useState('default');
//   const [openPrivacy, setOpenPrivacy] = useState(false);

//   useEffect(() => {
//     handlerDrawerOpen(!downXL);
//   }, [downXL]);

//   // Wire axios instance so it can call setOpenPrivacy(true) when it blocks a request
//   useEffect(() => {
//     setShowPrivacyModal(() => {
//       setOpenPrivacy(true);
//     });
//   }, []);

//   // Open modal right after login/navigation if backend says not approved
//   useEffect(() => {
//     if (user && user.isPrivacyPolicyApproved === false) {
//       setOpenPrivacy(true);
//     }
//   }, [user?.isPrivacyPolicyApproved, location.key]); // react when user or navigation changes

//   if (menuMasterLoading) return <Loader />;

//   return (
//     <Box sx={{ display: 'flex', width: '100%' }}>
//       <Header setSelectedMenuType={setSelectedMenuType} />
//       <Drawer selectedMenuType={selectedMenuType} />

//       <Box component="main" sx={{ width: 'calc(100% - 260px)', flexGrow: 1, p: { xs: 2, sm: 3 } }}>
//         <Toolbar sx={{ mt: 'inherit' }} />
//         <Box
//           sx={{
//             px: { xs: 0, sm: 2 },
//             position: 'relative',
//             minHeight: 'calc(100vh - 110px)',
//             display: 'flex',
//             flexDirection: 'column'
//           }}
//         >
//           <Outlet />

//           <PrivacyModal open={openPrivacy} onClose={() => setOpenPrivacy(false)} />

//           <Footer />
//         </Box>
//       </Box>
//     </Box>
//   );
// }


// src/layouts/DashboardLayout.jsx

import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import { useSelector } from 'react-redux';

import Drawer from './Drawer';
import Header from './Header';
import Footer from './Footer';
import Loader from 'components/Loader';
import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

import PrivacyModal from '../../components/termsConditions/PrivacyModal';
import { setShowPrivacyModal } from '../../api/terms-condition/axiosInstance';

export default function DashboardLayout() {
  const location = useLocation();
  const { menuMasterLoading } = useGetMenuMaster();
  const downXL = useMediaQuery((theme) => theme.breakpoints.down('xl'));
  const user = useSelector((s) => s.auth.user);

  const [selectedMenuType, setSelectedMenuType] = useState('default');
  const [openPrivacy, setOpenPrivacy] = useState(false);

  useEffect(() => {
    handlerDrawerOpen(!downXL);
  }, [downXL]);

  // Wire axios to show modal when it cancels requests
  useEffect(() => {
    setShowPrivacyModal(() => setOpenPrivacy(true));
  }, []);

  // Auto-open modal after login if user not approved
  useEffect(() => {
    if (user && user.isTermsAndConditionsApproved === false) {
      setOpenPrivacy(true);
    }
  }, [user?.isTermsAndConditionsApproved, location.key]);

  if (menuMasterLoading) return <Loader />;

  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <Header setSelectedMenuType={setSelectedMenuType} />
      <Drawer selectedMenuType={selectedMenuType} />

      <Box component="main" sx={{ width: 'calc(100% - 260px)', flexGrow: 1, p: { xs: 2, sm: 3 } }}>
        <Toolbar sx={{ mt: 'inherit' }} />
        <Box
          sx={{
            px: { xs: 0, sm: 2 },
            position: 'relative',
            minHeight: 'calc(100vh - 110px)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Outlet />

          <PrivacyModal open={openPrivacy} onClose={() => setOpenPrivacy(false)} />

          {/* <Footer /> */}
        </Box>
      </Box>
    </Box>
  );
}
