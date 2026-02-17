// import { Box, Typography, Paper, Button } from '@mui/material';
// import { useSelector } from 'react-redux';
// import { Printer } from 'lucide-react';
// import logo from '../../assets/images/logistic_logo.png';
// import stamp from '../../assets/stamp.png';
// import medal from '../../assets/ribbon.png';

// const Certificate = () => {
//   const certificateData = useSelector((state) => state.certificate);

//   const handlePrint = () => {
//     window.print();
//   };

//   return (
//     <>
//       <Box sx={{ textAlign: 'center', mb: 3, '@media print': { display: 'none' } }}>
//         {/* <Button
//           variant="contained"
//           startIcon={<Printer size={20} />}
//           onClick={handlePrint}
//           sx={{
//             backgroundColor: 'hsl(222, 55%, 25%)',
//             color: '#fff',
//             '&:hover': {
//               backgroundColor: 'hsl(222, 55%, 35%)'
//             }
//           }}
//         >
//           Print Certificate
//         </Button> */}
//       </Box>

//       <Paper
//         elevation={8}
//         sx={{
//           width: '260mm',
//           height: '180mm',
//           margin: '0 auto',
//           position: 'relative',
//           overflow: 'hidden',
//           backgroundColor: '#fff',
//           '@media print': {
//             boxShadow: 'none',
//             margin: 0,
//             width: '260mm',
//             height: '200mm'
//           }
//         }}
//       >
//         {/* Top-left curved decorative element */}
//         <Box
//           sx={{
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             width: '300px',
//             height: '200px',
//             overflow: 'hidden'
//           }}
//         >
//           {/* Purple curve */}
//           <Box
//             sx={{
//               position: 'absolute',
//               top: 0,
//               left: '-50px',
//               width: '240px',
//               height: '170px',
//               background: 'hsl(270, 60%, 35%)',
//               borderRadius: '0 0 100% 0'
//             }}
//           />
//           {/* Orange curve 1 */}
//           <Box
//             sx={{
//               position: 'absolute',
//               top: 0,
//               left: '-30px',
//               width: '200px',
//               height: '150px',
//               background: 'hsl(30, 95%, 55%)',
//               borderRadius: '0 0 100% 0',
//               opacity: 0.9
//             }}
//           />
//           {/* Orange curve 2 */}
//           <Box
//             sx={{
//               position: 'absolute',
//               top: 0,
//               left: '-20px',
//               width: '160px',
//               height: '120px',
//               background: 'hsl(45, 95%, 55%)',
//               borderRadius: '0 0 100% 0',
//               opacity: 0.8
//             }}
//           />
//         </Box>

//         {/* Top-right orange border frame */}
//         <Box
//           sx={{
//             position: 'absolute',
//             top: '20px',
//             right: '20px',
//             width: 'calc(100% - 40px)',
//             height: 'calc(100% - 40px)',
//             border: '3px solid hsl(30, 95%, 55%)',
//             borderRadius: '8px',
//             pointerEvents: 'none'
//           }}
//         />
//         <Box
//           sx={{
//             position: 'absolute',
//             top: '25px',
//             right: '25px',
//             width: 'calc(100% - 50px)',
//             height: 'calc(100% - 50px)',
//             border: '2px solid hsl(30, 95%, 55%)',
//             borderRadius: '8px',
//             pointerEvents: 'none'
//           }}
//         />

//         {/* Bottom-right curved decorative element */}
//         <Box
//           sx={{
//             position: 'absolute',
//             bottom: 0,
//             right: 0,
//             width: '350px',
//             height: '200px',
//             overflow: 'hidden'
//           }}
//         >
//           {/* Purple curve */}
//           <Box
//             sx={{
//               position: 'absolute',
//               bottom: 0,
//               right: '-50px',
//               width: '240px',
//               height: '170px',
//               background: 'hsl(270, 60%, 35%)',
//               borderRadius: '100% 0 0 0'
//             }}
//           />
//           {/* Orange curve 1 */}
//           <Box
//             sx={{
//               position: 'absolute',
//               bottom: 0,
//               right: '-30px',
//               width: '200px',
//               height: '150px',
//               background: 'hsl(30, 95%, 55%)',
//               borderRadius: '100% 0 0 0',
//               opacity: 0.9
//             }}
//           />
//           {/* Orange curve 2 */}
//           <Box
//             sx={{
//               position: 'absolute',
//               bottom: 0,
//               right: '-20px',
//               width: '160px',
//               height: '120px',
//               background: 'hsl(45, 95%, 55%)',
//               borderRadius: '100% 0 0 0',
//               opacity: 0.8
//             }}
//           />
//         </Box>

//         {/* Main content */}
//         <Box
//           sx={{
//             position: 'relative',
//             zIndex: 1,
//             padding: '60px 60px',
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center'
//           }}
//         >
//           {/* Certificate Banner */}
//           <Box
//             sx={{
//               backgroundColor: 'hsl(270, 60%, 35%)',
//               padding: '10px 20px',
//               clipPath: 'polygon(3% 0%, 100% 0%, 97% 100%, 0% 100%)',
//               marginBottom: '25px',
//               boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
//             }}
//           >
//             <Typography
//               sx={{
//                 color: '#fff',
//                 fontWeight: 800,
//                 fontSize: '25px',
//                 letterSpacing: '2px',
//                 textTransform: 'uppercase'
//               }}
//             >
//               CERTIFICATE OF MASTER DISTRIBUTOR
//             </Typography>
//           </Box>

//           {/* "This is to certify that" text */}
//           <Typography
//             sx={{
//               color: 'hsl(30, 95%, 55%)',
//               fontSize: '22px',
//               fontWeight: 600,
//               letterSpacing: '2px',
//               marginBottom: '15px',
//               textTransform: 'uppercase'
//             }}
//           >
//             THIS IS TO CERTIFY THAT
//           </Typography>

//           {/* Agency name */}
//           <Typography
//             sx={{
//               color: 'hsl(30, 95%, 55%)',
//               fontSize: '42px',
//               fontWeight: 700,
//               fontStyle: 'italic',
//               marginBottom: '8px'
//             }}
//           >
//             {certificateData.agencyName}
//           </Typography>

//           {/* Location */}
//           <Typography
//             sx={{
//               color: 'hsl(270, 60%, 40%)',
//               fontSize: '36px',
//               fontWeight: 700,
//               fontStyle: 'italic',
//               marginBottom: '18px'
//             }}
//           >
//             {certificateData.location}
//           </Typography>

//           {/* Authorization text */}
//           <Typography
//             sx={{
//               color: 'hsl(30, 95%, 55%)',
//               fontSize: '18px',
//               fontWeight: 600,
//               marginBottom: '8px'
//             }}
//           >
//             Is Authorised As A {certificateData.certificateType}
//           </Typography>

//           {/* Address */}
//           <Typography
//             sx={{
//               color: 'hsl(30, 95%, 55%)',
//               fontSize: '14px',
//               fontWeight: 500,
//               marginBottom: '30px',
//               textAlign: 'center'
//             }}
//           >
//             {certificateData.address}, {certificateData.region}
//           </Typography>

//           {/* Bottom section with stamp, badge, and logo */}
//           <Box
//             sx={{
//               display: 'flex',
//               justifyContent: 'space-around',
//               alignItems: 'center',
//               width: '100%',
//               maxWidth: '750px',
//               marginBottom: '20px'
//             }}
//           >
//             {/* Left: Stamp and head office info */}
//             <Box sx={{ textAlign: 'center', position: 'relative' }}>
//               <Box
//                 component="img"
//                 src={stamp}
//                 alt="Stamp"
//                 sx={{
//                   position: 'absolute',
//                   bottom: 0,
//                   right: '27px',
//                   width: '150px',
//                   height: '150px'
//                   // marginBottom: '10px'
//                 }}
//               />
//               <Typography
//                 sx={{
//                   fontSize: '11px',
//                   fontWeight: 700,
//                   color: '#333',
//                   marginBottom: '2px'
//                 }}
//               >
//                 M.GANESH
//               </Typography>
//               <Box
//                 sx={{
//                   borderTop: '2px solid #333',
//                   paddingTop: '8px',
//                   maxWidth: '220px',
//                   margin: '0 auto'
//                 }}
//               ></Box>
//               <Typography
//                 sx={{
//                   fontSize: '10px',
//                   fontWeight: 600,
//                   color: '#333',
//                   marginBottom: '2px'
//                 }}
//               >
//                 HEAD OFFICE
//               </Typography>
//               <Typography
//                 sx={{
//                   fontSize: '9px',
//                   fontWeight: 600,
//                   color: '#333',
//                   lineHeight: 1.3,
//                   maxWidth: '200px'
//                 }}
//               >
//                 OFF-420, GEMSTAR COMMERCIAL COMPLEX,
//                 <br />
//                 RAMCHANDRA LANE, ROAD, EXTN, MALAD WEST,
//                 <br />
//                 MUMBAI, MAHARASHTRA 400064
//               </Typography>
//             </Box>

//             {/* Center: Golden Medal Badge */}
//             <Box sx={{ textAlign: 'center' }}>
//               <Box
//                 component="img"
//                 src={medal}
//                 alt="Award Medal"
//                 sx={{
//                   width: '120px',
//                   height: 'auto'
//                 }}
//               />
//             </Box>

//             {/* Right: Logo and company info */}
//             <Box sx={{ textAlign: 'center' }}>
//               <Box
//                 component="img"
//                 src={logo}
//                 alt="Evargo Services Logo"
//                 sx={{
//                   width: '150px',
//                   height: 'auto',
//                   marginBottom: '8px'
//                 }}
//               />
//               <Box
//                 sx={{
//                   borderTop: '2px solid #333',
//                   paddingTop: '8px',
//                   maxWidth: '220px',
//                   margin: '0 auto'
//                 }}
//               >
//                 <Typography
//                   sx={{
//                     fontSize: '13px',
//                     fontWeight: 700,
//                     color: '#333'
//                   }}
//                 >
//                   EVARGO SERVICES PVT LTD
//                 </Typography>
//                 <Typography
//                   sx={{
//                     fontSize: '11px',
//                     fontWeight: 600,
//                     color: '#333'
//                   }}
//                 >
//                   AUTHORISED
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>

//           {/* Footer */}
//           <Box sx={{ textAlign: 'center' }}>
//             <Typography
//               sx={{
//                 fontSize: '11px',
//                 fontWeight: 600,
//                 color: '#333',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 gap: '15px'
//               }}
//             >
//               <span>📞 96533 33080</span>
//               <span>🌐 www.evargoservices.com</span>
//             </Typography>
//           </Box>
//         </Box>
//       </Paper>
//     </>
//   );
// };

// export default Certificate;

// // src/components/Certificate.jsx
// import React, { useEffect, useMemo } from 'react';
// import { Box, Typography, Paper, Button } from '@mui/material';
// import { useDispatch, useSelector } from 'react-redux';
// import { Printer } from 'lucide-react';
// import logo from '../../assets/images/logistic_logo.png';
// import stamp from '../../assets/stamp.png';
// import medal from '../../assets/ribbon.png';
// import { fetchProfile, selectProfile, selectProfileStatus, selectProfileError } from '../../api/profile/profileSlice';

// const Certificate = () => {
//   const dispatch = useDispatch();
//   const profile = useSelector(selectProfile);
//   const status = useSelector(selectProfileStatus);
//   const error = useSelector(selectProfileError);

//   useEffect(() => {
//     if (status === 'idle') {
//       dispatch(fetchProfile());
//     }
//   }, [dispatch, status]);

//   // Map profile -> certificateData shape (robust fallback)
//   const certificateData = useMemo(() => {
//     if (!profile) {
//       return {
//         agencyName: '',
//         companyDetails: '',
//         role: '',
//         location: '',
//         companyName: '',
//         certificateType: '',
//         address: '',
//         region: '',
//         phone: '96533 33080',
//         website: 'www.evargoservices.com'
//       };
//     }

//     const agencyName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim() || profile.user_name || '—';
//     const companyDetails = profile?.company_details || '';
//     const role = profile?.role?.trim().replace(/_/g, ' ') || '';
//     const city = profile?.address?.city || '';
//     const state = profile?.address?.state || '';
//     const pin = profile?.address?.pin_code || profile?.address?.pinCode || '';
//     const location = [city, state].filter(Boolean).join(', ') || profile.region || '';
//     const certificateType = profile?.role ? profile.role.replaceAll('_', ' ').toUpperCase() : profile?.certificateType || '—';
//     const addressParts = [profile?.address?.street, city, state, pin ? `${pin}` : null].filter(Boolean);
//     const address = addressParts.join(', ');
//     const companyName = profile?.company_details?.companyName || '';

//     return {
//       agencyName,
//       companyDetails,
//       companyName,
//       role,
//       location,
//       certificateType,
//       address,
//       region: profile?.region || state || '',
//       phone: profile?.mobile_number || profile?.phone || '96533 33080',
//       website: profile?.website || 'www.evargoservices.com'
//     };
//   }, [profile]);

//   // const handlePrint = () => {
//   //   window.print();
//   // };

//   return (
//     <>
//       <Box sx={{ textAlign: 'center', mb: 3, '@media print': { display: 'none' } }}>
//         {/* <Button
//           variant="contained"
//           startIcon={<Printer size={18} />}
//           onClick={handlePrint}
//           sx={{
//             backgroundColor: 'hsl(222, 55%, 25%)',
//             color: '#fff',
//             '&:hover': {
//               backgroundColor: 'hsl(222, 55%, 35%)'
//             }
//           }}
//         >
//           Print Certificate
//         </Button> */}
//       </Box>

//       {status === 'loading' ? (
//         <Typography sx={{ textAlign: 'center' }}>Loading certificate…</Typography>
//       ) : status === 'failed' ? (
//         <Typography color="error" sx={{ textAlign: 'center' }}>
//           {error || 'Failed to load profile.'}
//         </Typography>
//       ) : (
//         <Paper
//           elevation={8}
//           sx={{
//             // responsive: use scale on small screens but maintain print dimensions
//             width: '100%',
//             maxWidth: '260mm', // keep intended print width
//             margin: '0 auto',
//             position: 'relative',
//             overflow: 'hidden',
//             backgroundColor: '#fff',
//             px: { xs: 2, sm: 4, md: 6 }, // padding responsive
//             // For screen: keep aspect but scale down
//             transformOrigin: 'top center',
//             // On small screens, shrink the certificate into viewport while preserving layout
//             '@media (max-width: 900px)': {
//               transform: 'scale(0.7)',
//               maxWidth: '360mm' // allow scaling without cropping
//             },
//             '@media (max-width: 600px)': {
//               transform: 'scale(0.55)',
//               maxWidth: '460mm'
//             },
//             // Print rules: full-size
//             '@media print': {
//               boxShadow: 'none',
//               margin: 0,
//               width: '260mm',
//               height: '200mm',
//               transform: 'none',
//               padding: 0
//             }
//           }}
//         >
//           {/* Top-left curved decorative element */}
//           <Box
//             sx={{
//               position: 'absolute',
//               top: 0,
//               left: 0,
//               width: '300px',
//               height: '200px',
//               overflow: 'hidden'
//             }}
//           >
//             <Box
//               sx={{
//                 position: 'absolute',
//                 top: 0,
//                 left: '-50px',
//                 width: '240px',
//                 height: '170px',
//                 background: 'hsl(270, 60%, 35%)',
//                 borderRadius: '0 0 100% 0'
//               }}
//             />
//             <Box
//               sx={{
//                 position: 'absolute',
//                 top: 0,
//                 left: '-30px',
//                 width: '200px',
//                 height: '150px',
//                 background: 'hsl(30, 95%, 55%)',
//                 borderRadius: '0 0 100% 0',
//                 opacity: 0.9
//               }}
//             />
//             <Box
//               sx={{
//                 position: 'absolute',
//                 top: 0,
//                 left: '-20px',
//                 width: '160px',
//                 height: '120px',
//                 background: 'hsl(45, 95%, 55%)',
//                 borderRadius: '0 0 100% 0',
//                 opacity: 0.8
//               }}
//             />
//           </Box>

//           {/* Top-right orange border frame */}
//           <Box
//             sx={{
//               position: 'absolute',
//               top: '20px',
//               right: '20px',
//               width: 'calc(100% - 40px)',
//               height: 'calc(100% - 40px)',
//               border: '3px solid hsl(30, 95%, 55%)',
//               borderRadius: '8px',
//               pointerEvents: 'none'
//             }}
//           />
//           <Box
//             sx={{
//               position: 'absolute',
//               top: '25px',
//               right: '25px',
//               width: 'calc(100% - 50px)',
//               height: 'calc(100% - 50px)',
//               border: '2px solid hsl(30, 95%, 55%)',
//               borderRadius: '8px',
//               pointerEvents: 'none'
//             }}
//           />

//           {/* Bottom-right curved decorative element */}
//           <Box
//             sx={{
//               position: 'absolute',
//               bottom: 0,
//               right: 0,
//               width: '350px',
//               height: '200px',
//               overflow: 'hidden'
//             }}
//           >
//             <Box
//               sx={{
//                 position: 'absolute',
//                 bottom: 0,
//                 right: '-50px',
//                 width: '240px',
//                 height: '170px',
//                 background: 'hsl(270, 60%, 35%)',
//                 borderRadius: '100% 0 0 0'
//               }}
//             />
//             <Box
//               sx={{
//                 position: 'absolute',
//                 bottom: 0,
//                 right: '-30px',
//                 width: '200px',
//                 height: '150px',
//                 background: 'hsl(30, 95%, 55%)',
//                 borderRadius: '100% 0 0 0',
//                 opacity: 0.9
//               }}
//             />
//             <Box
//               sx={{
//                 position: 'absolute',
//                 bottom: 0,
//                 right: '-20px',
//                 width: '160px',
//                 height: '120px',
//                 background: 'hsl(45, 95%, 55%)',
//                 borderRadius: '100% 0 0 0',
//                 opacity: 0.8
//               }}
//             />
//           </Box>

//           {/* Main content */}
//           <Box
//             sx={{
//               position: 'relative',
//               zIndex: 1,
//               padding: { xs: '40px 20px', sm: '60px 60px' },
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center'
//             }}
//           >
//             {/* Certificate Banner */}
//             <Box
//               sx={{
//                 backgroundColor: 'hsl(270, 60%, 35%)',
//                 padding: '10px 20px',
//                 clipPath: 'polygon(3% 0%, 100% 0%, 97% 100%, 0% 100%)',
//                 marginBottom: '25px',
//                 boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
//               }}
//             >
//               <Typography
//                 sx={{
//                   color: '#fff',
//                   fontWeight: 800,
//                   fontSize: { xs: '18px', sm: '22px', md: '25px' },
//                   letterSpacing: '2px',
//                   textTransform: 'uppercase'
//                 }}
//               >
//                 CERTIFICATE OF {certificateData.role}
//               </Typography>
//             </Box>

//             {/* "This is to certify that" */}
//             <Typography
//               sx={{
//                 color: 'hsl(30, 95%, 55%)',
//                 fontSize: { xs: '16px', sm: '20px', md: '22px' },
//                 fontWeight: 600,
//                 letterSpacing: '2px',
//                 marginBottom: '15px',
//                 textTransform: 'uppercase'
//               }}
//             >
//               THIS IS TO CERTIFY THAT
//             </Typography>

//             {/* Agency name */}
//             <Typography
//               sx={{
//                 color: 'hsl(30, 95%, 55%)',
//                 fontSize: { xs: '28px', sm: '36px', md: '42px' },
//                 fontWeight: 700,
//                 fontStyle: 'italic',
//                 marginBottom: '8px',
//                 textAlign: 'center',
//                 wordBreak: 'break-word',
//                 maxWidth: '95%'
//               }}
//             >
//               {certificateData.companyName}
//             </Typography>

//             {/* name */}
//             <Typography
//               sx={{
//                 color: 'hsl(270, 60%, 40%)',
//                 fontSize: { xs: '22px', sm: '30px', md: '36px' },
//                 fontWeight: 700,
//                 fontStyle: 'italic',
//                 marginBottom: '18px',
//                 textAlign: 'center'
//               }}
//             >
//               {certificateData.agencyName}
//             </Typography>

//             {/* Authorization text */}
//             <Typography
//               sx={{
//                 color: 'hsl(30, 95%, 55%)',
//                 fontSize: { xs: '14px', sm: '16px', md: '18px' },
//                 fontWeight: 600,
//                 marginBottom: '8px',
//                 textAlign: 'center'
//               }}
//             >
//               Is Authorised As A {certificateData.certificateType}
//             </Typography>

//             {/* Address */}
//             <Typography
//               sx={{
//                 color: 'hsl(30, 95%, 55%)',
//                 fontSize: { xs: '12px', sm: '14px' },
//                 fontWeight: 500,
//                 marginBottom: '30px',
//                 textAlign: 'center',
//                 maxWidth: '80%',
//                 wordBreak: 'break-word',
//                 lineHeight: 1.3
//               }}
//             >
//               {certificateData.address} {certificateData.region ? `, ${certificateData.region}` : ''}
//             </Typography>

//             {/* Bottom section with stamp, badge, and logo */}
//             <Box
//               sx={{
//                 display: 'flex',
//                 justifyContent: 'space-around',
//                 alignItems: 'center',
//                 width: '100%',
//                 maxWidth: '750px',
//                 marginBottom: '20px',
//                 flexWrap: 'wrap',
//                 gap: 2
//               }}
//             >
//               {/* Left: Stamp and head office info */}
//               <Box sx={{ textAlign: 'center', position: 'relative', minWidth: 200 }}>
//                 <Box
//                   component="img"
//                   src={stamp}
//                   alt="Stamp"
//                   sx={{
//                     position: 'absolute',
//                     bottom: 0,
//                     right: { xs: '10px', sm: '27px' },
//                     width: { xs: '90px', sm: '150px' },
//                     height: 'auto',
//                     opacity: 0.98
//                   }}
//                 />
//                 <Typography
//                   sx={{
//                     fontSize: '11px',
//                     fontWeight: 700,
//                     color: '#333',
//                     marginBottom: '2px',
//                     mt: 6
//                   }}
//                 >
//                   M.GANESH
//                 </Typography>
//                 <Box
//                   sx={{
//                     borderTop: '2px solid #333',
//                     paddingTop: '8px',
//                     maxWidth: '220px',
//                     margin: '0 auto'
//                   }}
//                 />
//                 <Typography
//                   sx={{
//                     fontSize: '10px',
//                     fontWeight: 600,
//                     color: '#333',
//                     marginBottom: '2px'
//                   }}
//                 >
//                   HEAD OFFICE
//                 </Typography>
//                 <Typography
//                   sx={{
//                     fontSize: '9px',
//                     fontWeight: 600,
//                     color: '#333',
//                     lineHeight: 1.3,
//                     maxWidth: '200px'
//                   }}
//                 >
//                   OFF-420, GEMSTAR COMMERCIAL COMPLEX,
//                   <br />
//                   RAMCHANDRA LANE, ROAD, EXTN, MALAD WEST,
//                   <br />
//                   MUMBAI, MAHARASHTRA 400064
//                 </Typography>
//               </Box>

//               {/* Center: Golden Medal Badge */}
//               <Box sx={{ textAlign: 'center', minWidth: 140 }}>
//                 <Box
//                   component="img"
//                   src={medal}
//                   alt="Award Medal"
//                   sx={{
//                     width: { xs: '80px', sm: '120px' },
//                     height: 'auto'
//                   }}
//                 />
//               </Box>

//               {/* Right: Logo and company info */}
//               <Box sx={{ textAlign: 'center', minWidth: 200 }}>
//                 <Box
//                   component="img"
//                   src={logo}
//                   alt="Evargo Services Logo"
//                   sx={{
//                     width: { xs: '90px', sm: '150px' },
//                     height: 'auto',
//                     marginBottom: '8px'
//                   }}
//                 />
//                 <Box
//                   sx={{
//                     borderTop: '2px solid #333',
//                     paddingTop: '8px',
//                     maxWidth: '220px',
//                     margin: '0 auto'
//                   }}
//                 >
//                   <Typography
//                     sx={{
//                       fontSize: '13px',
//                       fontWeight: 700,
//                       color: '#333'
//                     }}
//                   >
//                     EVARGO SERVICES PVT LTD
//                   </Typography>
//                   <Typography
//                     sx={{
//                       fontSize: '11px',
//                       fontWeight: 600,
//                       color: '#333'
//                     }}
//                   >
//                     AUTHORISED
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>

//             {/* Footer */}
//             <Box sx={{ textAlign: 'center' }}>
//               <Typography
//                 sx={{
//                   fontSize: '11px',
//                   fontWeight: 600,
//                   color: '#333',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   gap: '15px',
//                   flexWrap: 'wrap'
//                 }}
//               >
//                 <span>📞 {certificateData.phone}</span>
//                 <span>🌐 {certificateData.website}</span>
//               </Typography>
//             </Box>
//           </Box>
//         </Paper>
//       )}
//     </>
//   );
// };

// export default Certificate;

import React, { useEffect, useMemo } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import logo from '../../assets/images/logistic_logo.png';
import stamp from '../../assets/stamp.png';
import medal from '../../assets/ribbon.png';
import CertificateBg from '../../assets/images/certificate_bg.png';
import { fetchProfile, selectProfile, selectProfileStatus, selectProfileError } from '../../api/profile/profileSlice';

const Certificate = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const status = useSelector(selectProfileStatus);
  const error = useSelector(selectProfileError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProfile());
    }
  }, [dispatch, status]);

  // Map profile -> certificateData shape
  const certificateData = useMemo(() => {
    if (!profile) {
      return {
        agencyName: '',
        companyDetails: '',
        role: '',
        location: '',
        companyName: '',
        certificateType: '',
        address: '',
        region: '',
        phone: '96533 33080',
        website: 'www.evargoservices.com'
      };
    }

    const agencyName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim() || profile.user_name || '—';
    const companyDetails = profile?.company_details || '';
    const role = profile?.role?.trim().replace(/_/g, ' ') || '';
    const city = profile?.address?.city || '';
    const state = profile?.address?.state || '';
    const pin = profile?.address?.pin_code || profile?.address?.pinCode || '';
    const location = [city, state].filter(Boolean).join(', ') || profile.region || '';
    const certificateType = profile?.role ? profile.role.replaceAll('_', ' ').toUpperCase() : profile?.certificateType || '—';
    const addressParts = [profile?.address?.street, city, state, pin ? `${pin}` : null].filter(Boolean);
    const address = addressParts.join(', ');
    const companyName = profile?.company_details?.companyName || '';

    return {
      agencyName,
      companyDetails,
      companyName,
      role,
      location,
      certificateType,
      address,
      region: profile?.region || state || '',
      phone: profile?.mobile_number || profile?.phone || '96533 33080',
      website: profile?.website || 'www.evargoservices.com'
    };
  }, [profile]);

  return (
    <>
      <Box sx={{ textAlign: 'center', mb: 3, '@media print': { display: 'none' } }}>
        {/* Print button is handled by parent, keeping this empty/hidden */}
      </Box>

      {status === 'loading' ? (
        <Typography sx={{ textAlign: 'center' }}>Loading certificate…</Typography>
      ) : status === 'failed' ? (
        <Typography color="error" sx={{ textAlign: 'center' }}>
          {error || 'Failed to load profile.'}
        </Typography>
      ) : (
        <Paper
          elevation={8}
          sx={{
            // Screen styles
            width: '100%',
            maxWidth: '260mm',
            margin: '0 auto', // Center on screen
            position: 'relative',
            overflow: 'hidden',
            // backgroundColor: '#fff',
background:`url(${CertificateBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',

            px: { xs: 2, sm: 4, md: 6 },
            transformOrigin: 'top center',

            // Responsive scaling for screen
            '@media (max-width: 900px)': {
              transform: 'scale(0.7)',
              maxWidth: '360mm'
            },
            '@media (max-width: 600px)': {
              transform: 'scale(0.55)',
              maxWidth: '460mm'
            },

            // --- PRINT STYLES (Fixed Alignment) ---
            '@media print': {
              boxShadow: 'none',

              // FIX: Use '0 auto' to center horizontally
              margin: '0 auto !important',

              // FIX: Ensure it doesn't overflow narrower paper (like A4 Portrait)
              width: '260mm',
              maxWidth: '100% !important',

              height: '200mm',
              transform: 'none',
              padding: 0,

              // Ensure no left/right offsets
              left: 'auto',
              right: 'auto',
              position: 'relative'
            }
          }}
        >
         
      

          {/* Main content */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              padding: { xs: '40px 20px', sm: '60px 60px' },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {/* Certificate Banner */}
            <Box
              sx={{
                backgroundColor: 'hsl(270, 60%, 35%)',
                padding: '10px 20px',
                clipPath: 'polygon(3% 0%, 100% 0%, 97% 100%, 0% 100%)',
                marginBottom: '25px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
              }}
            >
              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: { xs: '18px', sm: '22px', md: '25px' },
                  letterSpacing: '2px',
                  textTransform: 'uppercase'
                }}
              >
                CERTIFICATE OF {certificateData.role}
              </Typography>
            </Box>

            {/* "This is to certify that" */}
            <Typography
              sx={{
                color: 'hsl(30, 95%, 55%)',
                fontSize: { xs: '16px', sm: '20px', md: '22px' },
                fontWeight: 600,
                letterSpacing: '2px',
                marginBottom: '15px',
                textTransform: 'uppercase'
              }}
            >
              THIS IS TO CERTIFY THAT
            </Typography>

            {/* Agency name */}
            <Typography
              sx={{
                color: 'hsl(30, 95%, 55%)',
                fontSize: { xs: '28px', sm: '36px', md: '42px' },
                fontWeight: 700,
                fontStyle: 'italic',
                marginBottom: '8px',
                textAlign: 'center',
                wordBreak: 'break-word',
                maxWidth: '95%'
              }}
            >
              {certificateData.companyName}
            </Typography>

            {/* Name */}
            <Typography
              sx={{
                color: 'hsl(270, 60%, 40%)',
                fontSize: { xs: '22px', sm: '30px', md: '36px' },
                fontWeight: 700,
                fontStyle: 'italic',
                marginBottom: '18px',
                textAlign: 'center'
              }}
            >
              {certificateData.agencyName}
            </Typography>

            {/* Authorization text */}
            <Typography
              sx={{
                color: 'hsl(30, 95%, 55%)',
                fontSize: { xs: '14px', sm: '16px', md: '18px' },
                fontWeight: 600,
                marginBottom: '8px',
                textAlign: 'center'
              }}
            >
              Is Authorised As A {certificateData.certificateType}
            </Typography>

            {/* Address */}
            <Typography
              sx={{
                color: 'hsl(30, 95%, 55%)',
                fontSize: { xs: '12px', sm: '14px' },
                fontWeight: 500,
                marginBottom: '30px',
                textAlign: 'center',
                maxWidth: '80%',
                wordBreak: 'break-word',
                lineHeight: 1.3
              }}
            >
              {certificateData.address} {certificateData.region ? `, ${certificateData.region}` : ''}
            </Typography>

            {/* Bottom section with stamp, badge, and logo */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                width: '100%',
                maxWidth: '750px',
                marginBottom: '20px',
                flexWrap: 'wrap',
                gap: 2
              }}
            >
              {/* Left: Stamp and head office info */}
              <Box sx={{ textAlign: 'center', position: 'relative', minWidth: 200 }}>
                <Box
                  component="img"
                  src={stamp}
                  alt="Stamp"
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    right: { xs: '10px', sm: '27px' },
                    width: { xs: '90px', sm: '150px' },
                    height: 'auto',
                    opacity: 0.98
                  }}
                />
                <Typography
                  sx={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#333',
                    marginBottom: '2px',
                    mt: 6
                  }}
                >
                  M.GANESH
                </Typography>
                <Box
                  sx={{
                    borderTop: '2px solid #333',
                    paddingTop: '8px',
                    maxWidth: '220px',
                    margin: '0 auto'
                  }}
                />
                <Typography
                  sx={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: '#333',
                    marginBottom: '2px'
                  }}
                >
                  HEAD OFFICE
                </Typography>
                <Typography
                  sx={{
                    fontSize: '9px',
                    fontWeight: 600,
                    color: '#333',
                    lineHeight: 1.3,
                    maxWidth: '200px'
                  }}
                >
                  OFF-420, GEMSTAR COMMERCIAL COMPLEX,
                  <br />
                  RAMCHANDRA LANE, ROAD, EXTN, MALAD WEST,
                  <br />
                  MUMBAI, MAHARASHTRA 400064
                </Typography>
              </Box>

              {/* Center: Golden Medal Badge */}
              <Box sx={{ textAlign: 'center', minWidth: 140 }}>
                <Box
                  component="img"
                  src={medal}
                  alt="Award Medal"
                  sx={{
                    width: { xs: '80px', sm: '120px' },
                    height: 'auto'
                  }}
                />
              </Box>

              {/* Right: Logo and company info */}
              <Box sx={{ textAlign: 'center', minWidth: 200 }}>
                <Box
                  component="img"
                  src={logo}
                  alt="Evargo Services Logo"
                  sx={{
                    width: { xs: '90px', sm: '150px' },
                    height: 'auto',
                    marginBottom: '8px'
                  }}
                />
                <Box
                  sx={{
                    borderTop: '2px solid #333',
                    paddingTop: '8px',
                    maxWidth: '220px',
                    margin: '0 auto'
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#333'
                    }}
                  >
                    EVARGO SERVICES PVT LTD
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#333'
                    }}
                  >
                    AUTHORISED
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Footer */}
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                sx={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#333',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px',
                  flexWrap: 'wrap'
                }}
              >
                <span>📞 {certificateData.phone}</span>
                <span>🌐 {certificateData.website}</span>
              </Typography>
            </Box>
          </Box>
        </Paper>
      )}
    </>
  );
};

export default Certificate;
