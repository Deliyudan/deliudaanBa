// // src/pages/AgreementPage.jsx
// import React from 'react';
// import { Paper, Box, Button, Typography, Chip, CircularProgress } from '@mui/material';
// import { useEffect, useMemo } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import TermsAndConditions from '../../components/termsConditions/Terms';
// import Certificate from '../../components/certificate/Certificate';
// import logo from '../../assets/images/logistic_logo.png';
// import stamp from '../../assets/stamp.png';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import CancelIcon from '@mui/icons-material/Cancel';
// import { fetchProfile, selectProfile, selectProfileStatus, selectProfileError } from '../../api/profile/profileSlice';

// // Import the new print CSS
// import './AgreementPrint.css';

// const AgreementPage = () => {
//   const dispatch = useDispatch();
//   const profile = useSelector(selectProfile);
//   const status = useSelector(selectProfileStatus);
//   const error = useSelector(selectProfileError);

//   useEffect(() => {
//     if (status === 'idle') {
//       dispatch(fetchProfile());
//     }
//   }, [dispatch, status]);

//   const handlePrint = () => {
//     setTimeout(() => {
//       window.print();
//     }, 500);
//   };

//   // Map profile -> certificateData shape (robust fallback)
//   const certificateData = useMemo(() => {
//     if (!profile) {
//       return {
//         agencyName: ''
//       };
//     }

//     const agencyName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim() || profile.user_name || '—';

//     return {
//       agencyName
//     };
//   }, [profile]);

//   // Helper for Terms chip UI
//   const renderTermsChip = () => {
//     if (status === 'loading') {
//       // Add a class for non-printable elements
//       return (
//         <Box className="tm_hide_print" display="flex" justifyContent="center" alignItems="center" mb={2}>
//           <CircularProgress size={18} />
//         </Box>
//       );
//     }

//     const approved = Boolean(profile?.isTermsAndConditionsApproved);

//     // Add a class for non-printable elements
//     return (
//       <Chip
//         className="tm_hide_print"
//         label={approved ? 'Accepted' : 'Rejected'}
//         icon={approved ? <CheckCircleIcon /> : <CancelIcon />}
//         sx={{
//           ml: 1,
//           px: 1.5,
//           py: 0.5,
//           fontWeight: 600,
//           fontSize: '14px',
//           borderRadius: '8px',
//           color: approved ? '#0f5132' : '#842029',
//           background: approved ? 'linear-gradient(135deg, #d1f7e2 0%, #b0f1ce 100%)' : 'linear-gradient(135deg, #f8d7da 0%, #f1b0b7 100%)',
//           boxShadow: approved ? '0 2px 6px rgba(16, 185, 129, 0.25)' : '0 2px 6px rgba(220,53,69,0.25)'
//         }}
//       />
//     );
//   };

//   return (
//     <Box id="agreement-print-container">
//       {/* Print Button (Hidden in print) */}
//       <Box
//         sx={{
//           display: 'flex',
//           justifyContent: 'center',
//           py: 2,
//           background: '#f8f9fa',
//           borderRadius: 2,
//           mb: 2
//         }}
//         className="tm_hide_print"
//       >
//         <Button variant="contained" onClick={handlePrint} sx={{ bgcolor: '#007aff', '&:hover': { bgcolor: '#005bb5' } }}>
//           Print Agreement (A4)
//         </Button>
//       </Box>

//       <Paper
//         sx={{
//           mb: 1,
//           p: { xs: 1, sm: 4 }, // Increased padding for print aesthetics
//           borderRadius: 2,
//           background: '#fff',
//           boxShadow: 1
//         }}
//         className="agreement-content"
//       >
//         <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           <Box className="tm_hide_print">
//             <Typography
//               sx={{
//                 fontSize: '18px',
//                 fontWeight: 700,
//                 color: '#333',
//                 textAlign: 'center',
//                 marginBottom: '10px'
//               }}
//             >
//               Terms and Conditions
//             </Typography>

//             {/* Conditionally render accepted/rejected chip (or loading) */}
//             <Box display="flex" justifyContent="center" alignItems="center" mb={2}>
//               {renderTermsChip()}
//             </Box>
//           </Box>
//           <Box  sx={{ width: '75%' }} >
//             <TermsAndConditions />
//           </Box>

//           <Box
//             sx={{
//               display: 'flex',
//               justifyContent: 'space-around',
//               alignItems: 'center',
//               width: '100%',
//               marginTop: '50px', // Add space before signatures
//               marginBottom: '10px'
//             }}
//           >
//             {/* Left: Stamp and head office info */}
//             <Box sx={{ textAlign: 'center', position: 'relative' }}>
//               <Box
//                 component="img"
//                 src={stamp}
//                 alt="Stamp"
//                 // Ensure stamp is visible in print (needs print-color-adjust: exact)
//                 sx={{
//                   position: 'absolute',
//                   bottom: 0,
//                   right: '27px',
//                   width: '150px',
//                   height: '150px'
//                 }}
//               />
//               <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#333' }}>M.GANESH</Typography>
//               <Box sx={{ borderTop: '2px solid #333', paddingTop: '8px', maxWidth: '220px', margin: '0 auto' }} />
//               <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#333' }}>HEAD OFFICE</Typography>
//               <Typography sx={{ fontSize: '9px', fontWeight: 600, color: '#333', lineHeight: 1.3, maxWidth: '200px' }}>
//                 OFF-420, GEMSTAR COMMERCIAL COMPLEX,
//                 <br />
//                 RAMCHANDRA LANE, ROAD, EXTN, MALAD WEST,
//                 <br />
//                 MUMBAI, MAHARASHTRA 400064
//               </Typography>
//             </Box>

//             <Box>
//               <Typography sx={{ fontFamily: "'Playwrite CU', cursive", fontSize: '32px', fontWeight: 800, color: ' #9C43DD' }}>
//                 {certificateData.agencyName}
//               </Typography>
//             </Box>

//             {/* Right: Logo and company info */}
//             <Box sx={{ textAlign: 'center' }}>
//               <Box component="img" src={logo} alt="Evargo Services Logo" sx={{ width: '120px', height: 'auto' }} />
//               <Box sx={{ borderTop: '2px solid #333', paddingTop: '8px', maxWidth: '220px', margin: '0 auto' }}>
//                 <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#333' }}>EVARGO SERVICES PVT LTD</Typography>
//                 <Typography sx={{ fontSize: '11px', fontWeight: 600, color: '#333' }}>AUTHORISED</Typography>
//               </Box>
//             </Box>
//           </Box>

//         {/* Certificate section starts a new page */}
//         <Box className="certificate-section">
//           <Certificate />
//         </Box>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default AgreementPage;

// // src/pages/AgreementPage.jsx  (or wherever your file lives)
// import React from 'react';
// import { Paper, Box, Button, Typography, Chip, CircularProgress } from '@mui/material';
// import { useEffect, useMemo } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import TermsAndConditions from '../../components/termsConditions/Terms';
// import Certificate from '../../components/certificate/Certificate';
// import logo from '../../assets/images/logistic_logo.png';
// import stamp from '../../assets/stamp.png';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import CancelIcon from '@mui/icons-material/Cancel';
// import { fetchProfile, selectProfile, selectProfileStatus, selectProfileError } from '../../api/profile/profileSlice';

// const AgreementPage = () => {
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
//         agencyName: ''
//       };
//     }

//     const agencyName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim() || profile.user_name || '—';

//     return {
//       agencyName
//     };
//   }, [profile]);

//   // Helper for Terms chip UI
//   const renderTermsChip = () => {
//     if (status === 'loading') {
//       return <CircularProgress size={18} />;
//     }

//     const approved = Boolean(profile?.isTermsAndConditionsApproved);

//     return (
//       <Chip
//         label={approved ? 'Accepted' : 'Rejected'}
//         icon={approved ? <CheckCircleIcon /> : <CancelIcon />}
//         sx={{
//           ml: 1,
//           px: 1.5,
//           py: 0.5,
//           fontWeight: 600,
//           fontSize: '14px',
//           borderRadius: '8px',
//           color: approved ? '#0f5132' : '#842029',
//           background: approved ? 'linear-gradient(135deg, #d1f7e2 0%, #b0f1ce 100%)' : 'linear-gradient(135deg, #f8d7da 0%, #f1b0b7 100%)',
//           boxShadow: approved ? '0 2px 6px rgba(16, 185, 129, 0.25)' : '0 2px 6px rgba(220,53,69,0.25)'
//         }}
//       />
//     );
//   };

//   return (
//     <Paper
//       sx={{
//         mb: 1,
//         p: { xs: 1, sm: 2 },
//         borderRadius: 2,
//         background: '#fff',
//         boxShadow: 1
//       }}
//     >
//       <Box>
//         <Box>
//           <Typography
//             sx={{
//               fontSize: '18px',
//               fontWeight: 700,
//               color: '#333',
//               textAlign: 'center',
//               marginBottom: '10px'
//             }}
//           >
//             Terms and Conditions
//           </Typography>

//           {/* Conditionally render accepted/rejected chip (or loading) */}
//           <Box display="flex" justifyContent="center" alignItems="center" mb={2}>
//             {renderTermsChip()}
//           </Box>
//         </Box>

//         <TermsAndConditions />

//         <Box
//           sx={{
//             display: 'flex',
//             justifyContent: 'space-around',
//             alignItems: 'center',
//             width: '100%',
//             marginBottom: '10px'
//           }}
//         >
//           {/* Left: Stamp and head office info */}
//           <Box sx={{ textAlign: 'center', position: 'relative' }}>
//             <Box
//               component="img"
//               src={stamp}
//               alt="Stamp"
//               sx={{
//                 position: 'absolute',
//                 bottom: 0,
//                 right: '27px',
//                 width: '150px',
//                 height: '150px'
//               }}
//             />
//             <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#333' }}>M.GANESH</Typography>
//             <Box sx={{ borderTop: '2px solid #333', paddingTop: '8px', maxWidth: '220px', margin: '0 auto' }} />
//             <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#333' }}>HEAD OFFICE</Typography>
//             <Typography sx={{ fontSize: '9px', fontWeight: 600, color: '#333', lineHeight: 1.3, maxWidth: '200px' }}>
//               OFF-420, GEMSTAR COMMERCIAL COMPLEX,
//               <br />
//               RAMCHANDRA LANE, ROAD, EXTN, MALAD WEST,
//               <br />
//               MUMBAI, MAHARASHTRA 400064
//             </Typography>
//           </Box>

//           <Box>
//             <Typography sx={{ fontFamily: "'Playwrite CU', cursive", fontSize: '32px', fontWeight: 800, color: ' #9C43DD' }}>
//               {certificateData.agencyName}
//             </Typography>
//           </Box>

//           {/* Right: Logo and company info */}
//           <Box sx={{ textAlign: 'center' }}>
//             <Box component="img" src={logo} alt="Evargo Services Logo" sx={{ width: '120px', height: 'auto' }} />
//             <Box sx={{ borderTop: '2px solid #333', paddingTop: '8px', maxWidth: '220px', margin: '0 auto' }}>
//               <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#333' }}>EVARGO SERVICES PVT LTD</Typography>
//               <Typography sx={{ fontSize: '11px', fontWeight: 600, color: '#333' }}>AUTHORISED</Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Box>

//       <Box>
//         <Certificate />
//       </Box>
//     </Paper>
//   );
// };

// export default AgreementPage;

// import React, { useMemo, useState } from "react";
// import axios from "axios";
// import {
//     Avatar,
//     Box,
//     Button,
//     Container,
//     Grid,
//     Paper,
//     Tab,
//     Tabs,
//     Typography,
// } from "@mui/material";
// import InfoIcon from "@mui/icons-material/Info";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import DescriptionIcon from "@mui/icons-material/Description";
// import SchoolIcon from "@mui/icons-material/School";
// import SettingsIcon from "@mui/icons-material/Settings";
// import DownloadIcon from "@mui/icons-material/Download";

// /**
//  * Component props allow full dynamic control.
//  * If you don't pass props, sensible defaults render (for quick preview).
//  */

// export default function AgreementPage({
//     profile = {
//         code: "TRUXCARGO10361",
//         name: "YOGESH TATYARAM MENGADE",
//         email: "deliyudaan@gmail.com",
//         phone: "9960972715",
//         avatarUrl: "",
//     },
//     agreement = {
//         serviceName: "SERVICES AGREEMENT", // dynamic heading
//         effectiveDate: "23/06/2025",
//         providerName: "Truxcargo Private Limited",
//         providerAddress:
//             "801-802, 8th Floor, KLJ Tower, Plot No. B-5, NSP, Pitampura, Delhi - 110034", // dynamic address
//         partnerDisplay: "DELIYUDAAN (TRUXCARGO10361)",
//         partnerAddress:
//             "GROUND FLOOR, 92, SAFEPUR, SAFEPUR, SAFEPUR, Beed, Beed, Maharashtra, 431122 Maharashtra Maharashtra 431122",
//     },
//     download = {
//         url: `${import.meta.env?.VITE_APP_BASE_API || ""}/agreement/download`,
//         filename: "Services_Agreement.pdf",
//     },
// }) {
//     const [tabValue, setTabValue] = useState(2);
//     const [downloading, setDownloading] = useState(false);

//     // Build the agreement body with dynamic values (kept readable and easy to maintain)
//     const agreementBody = useMemo(() => {
//         const {
//             serviceName,
//             effectiveDate,
//             providerName,
//             providerAddress,
//             partnerDisplay,
//             partnerAddress,
//         } = agreement;

//         return `THIS ${serviceName} (together with all appendices, addenda, and schedules attached hereto, this "Agreement"), is executed at New Delhi effective as of (${effectiveDate}), by and between:

//     ${providerName}, a company incorporated and existing under the provisions of Companies Act of 1956 having its registered office at ${providerAddress}
//     (Hereinafter referred to as "Service Provider" which means and include, unless repugnant to the context or meaning thereof mean and include its liquidators, successors, receivers and assigns) of the ONE PART; And
//     ${partnerDisplay}, a company Incorporated and existing under the provisions of Companies Act of 1956 and having its registered office at ${partnerAddress}
//     (Hereinafter referred to as "Merchant" which means and include, unless repugnant to the context or meaning thereof mean and include its Affiliates, liquidators, successors, receivers and permitted assigns) of the OTHER PART.

//     "Service Provider" and "Merchant" are hereinafter Individually and collectively referred to as "Party" and "Parties" respectively, as the context may require.
//     WHEREAS
//     1. Merchant is inter alia engaged in the business of Manufacturer)
//     2. Service Provider is inter-alia engaged in the business of providing diversified delivery services and other services to selected merchants.

//     NOW THEREFORE, in consideration of the mutual covenants and agreements set forth in this Agreement and for other good and valuable consideration, the sufficiency of which is acknowledged by the Parties, the Parties hereby agree as follows:

//     DEFINITIONS:
//     Unless the context otherwise provides or requires, the following words and expressions used in this Agreement shall have the meaning as provided to them herein below:
//     "Business Day" means a day (other than Sunday, national holidays and bank holidays in the territory) on which nationalized banks are open in India for the conduct of banking business and comprising of normal working hours.
//     "Consignee" means a person to whom the Shipment has to be delivered, as mentioned in the manifest shared by the Merchant.
//     "Delivery and/or Delivery Service" means (a) collection of the Shipments by Service Provider from the location(s) agreed between the Parties, and (b) the delivery of such Shipments to the Customers at the location designated by the Customer and taking the receiver's confirmation signatures of receipt, Delivery or its other grammatical variations shall be construed accordingly.
//     "Delivery Personnel" means the person engaged by Service Provider for the Delivery or Returns (as defined herein below) of the Shipments.
//     "Freight" means fees paid for shipments transported by water, land or air.
//     "Shipment" means goods handed over to the Service Provider by the Merchant for Delivery.

//     TERM: This Agreement shall be effective on the date of the execution of this Agreement (${effectiveDate}). The Agreement shall be valid, legal and binding from the Effective Date unless terminated by either Party in accordance with this Agreement.

//     SCOPE OF DELIVERY SERVICES: The Service Provider shall provide Delivery Services to the Merchant in accordance with the detailed scope of services given in Annexure-I ("Scope of Services)

//     FEES: The Fees shall be calculated as per the matrix set out in Annexure II.

//     TERMS OF PAYMENT: The Service Provider shall issue an invoice to the Merchant at the beginning of each calendar month for the Delivery Services that have been rendered during the previous month with the terms of this Agreement. The Merchant shall make the payment to the Service Provider within 30 (thirty) days from the date of submission of the invoice (Due Date). If the Merchant defaults in making the payment of the Fees within the Due Date, then the Merchant shall levy a penalty on the unpaid invoiced amount at a rate equivalent to 1% above the State Bank of India's Prime Lending Rate (prevailing on the Due Date).
//     Merchant shall raise any dispute in the invoice within 07 (seven) days of receipt of invoice ("Dispute Date") and any disputes raised after the Dispute Date shall be considered invalid. Notwithstanding anything contained above, the Merchant shall in no circumstance withhold the Fees payable to the Service Provider on grounds of any dispute in the invoices. The Merchant expressly agrees not to withhold any undisputed amount on account of a dispute in the invoice. All such disputes if raised within the Dispute Date shall be mutually resolved by the Parties within 30 (thirty) days and all pending payments by either Party should be settled within 5 (five) days of the settlement of the dispute.
//     If the Merchant fails to make the payment against an invoice for any reason whatsoever, the Service Provider reserves the right to terminate the agreement with immediate effect.

//     OBLIGATIONS OF THE MERCHANT
//     The Merchant shall ensure that the manifest shared for initiation of the Delivery Services is correct and complete in all respects and is as per the format shared by the Service Provider.
//     The Merchant shall not book/handover or allow to be handed over any Shipments which are banned, restricted, illegal, prohibited, stolen, infringing of any third party rights, hazardous or dangerous or in breach of any tax laws and Service Provider shall not be liable for the Delivery of any such Shipments. Without prejudice to the generality of the aforesaid, an indicative list of the banned or prohibited items is given in Annexure III.
//     The Merchant shall ensure that the packaging of the Shipment is safe, proper and adequate to withstand the normal transportation and environmental hazards and in compliance with applicable laws. The Service Provider shall not be liable to pick-up a Shipment if its packaging is tampered or not proper.
//     Said To Contain Basis & Inspection: It is expressly understood by and between the Parties that all Shipments agreed to be delivered by the Service Provider are on "SAID TO CONTAIN BASIS", i.e. the Service Provider shall be under no obligation and is not expected to verify the description and contents of the Shipments declared by the Merchant on the docket and as such, the Merchant shall undertake and ensure to make proper, true, fair, correct and factual declaration on the docket regarding description and value of Shipments. Further, the Service Provider is not responsible in any way whatsoever for the merchantability of the Shipment.
//     Notwithstanding anything contained in this Agreement, the Service Provider has the right however, not an obligation, to inspect any shipment consigned by the Merchant to ensure that all the items are capable of carriage to the destination within the standard operating procedure and handling methods. At no point in time does the Service Provider warrant that any particular Shipment to be delivered is capable of carriage without infringing the law of any state of the country from/to or through which the Shipment may be carried. The Service Provider reserves the right to refuse to deliver the Shipments that do not conform to these terms and conditions without assigning any reasons whatsoever.
//     The Merchant shall provide all regulatory/ statutory approvals in electronic/ physical format as required by the Service Provider to perform Delivery Services under this Agreement.

//     INSURANCE
//     It is agreed between the Parties that only one Party shall cover the risks and take additional liability for marine insurance which shall be as mutually agreed between the Parties.
//     Hence, the service provider will furnish a Certificate of Fact (COF). In such instances, the client has the option to file a claim for the shipment's value through their respective insurance company.
//     will proceed with a (COF)...

//     Standard Operating Procedure for Insurance Claims
//     Scope of Coverage:
//     This policy covers all marine losses i.e. all in-transit losses such as damage to shipments through road accident, fire, burglary (of truck) and short delivery (only if there is a remark on the POD). Exclusions: shipments lost in our facility (i.e. all non-transit losses and not covered in this policy)
//     Insurance Applicability:
//     Insurance claim shall be processed through us for only those clients who have opted to take insurance through us. The same needs to reflect in the Client agreement. CN will have to be processed for those Clients. For all other clients who have not opted for insurance through us, COF shall be issued.
//     Claim Intimation:
//     Once an incident occurs, basic information i.e. loss amount, loss location and contact person details are required, along with that below are the standard documents requirement to initiate the intimation:
//     • LR Copy (with remarks)
//     • Damage photos
//     • Invoice Copy
//     • Declaration from Consignee (regarding short/Damaged/Non-Delivery)
//     • Signed & stamped Monetary claim letter
//     • Basis of claim amount against Invoice value (Itern wise bifurcation)

//     Final Assessment:
//     After checking all the documents and survey report, final loss assessment is done by the surveyor.
//     NOTE: All Damaged shipments are salvaged
//     Deductibles under Policy:
//     Flat Rs 10,000+ Salvage value of the damage is deductible under all the claims filed under this policy, also the remittance of insurance claim amount will be up to 80%
//     Important Points to Note::
//     The timelines for claim settlement shall start once all the required formalities are completed (claim investigation/document submission/Survey report generation etc.)
//     Each claim shall have a certain salvage value associated with it. The determination of salvage value will be arrived at by the independent surveyor. The claim will not be processed until the Client agrees to the salvage value amount.
//     For all claims above Rs. 50,000, Insurer will appoint an independent surveyor who will generate a survey report based on the facts collected from the actual visit to the consignee premises.
//     All survey reports shall have a compulsory consent of the Client or person representing the Client.
//     The final claim settlement amount will be arrived in the following manner: Net claim settlement amount Claim amount-Salvage Value Compulsory Deductible.
//     All the facts provided by the Client should be true and any false facts received for whatever reason can lead to nullification of the claim. Standard Operating Procedure for Insurance Claims.
//     In cases where the claim is rejected where the customer is found to be claiming false damages/gives incorrect Information during investigation, then in such case TRUXCARGO is under no obligation to get the claim settled through the insurer and the Client shall indemnify TRUXCARGO against any loss, expense or damage incurred by TRUXCARGO.
//     The claims will be entertained provided the Proof of Delivery (POD) issued at the time of delivery has adequate remarks suggesting a loss or any damage.
//     Any claim raised after 2 days from the delivery date will not be entertained.

//     Used, import tail-end transit and return goods are covered as per $ITC\\cdot B~Clause+SRCC~Clause+TPND$ i.e. any claim will only be admissible if the loss or damage is caused due to Fire, lightning, breakage of bridges, collision with or by the carrying vehicle, overturning of the carrying vehicle, derailment or accidents of like nature to the carrying railway wagon/vehicle
//     Specifically Excluded items (not covered in our policy):
//     • Bulk shipment unless carried in ISO Tank containers or purpose-built road or rail tank conveyance
//     • Bloodstock, livestock and living creature.
//     • Bottled spirit.
//     • Cigarettes.
//     • Deeds, securities, treasury notes, and the like including Passports.
//     • Designs, patterns, plans, manuscripts and all such documents.
//     • Antiques, Works of arts and fine arts.
//     • Money (Including bank notes and coin currencies.
//     • Precious stones and metals (Including but not limited to bullion and jewelleries).
//     • Stamps, Duty Stamps, Tickets and the like
//     • Motor vehicles, aircraft, water-craft and the like.
//     • Arms, ammunitions and explosives.
//     • Cement.
//     • Charity goods and/or humanitarian aid.
//     • Furs and fur garments.
//     • Old/Used Household goods and personal effects.
//     • Prototypes and one of a kind interests
//     • Gases (Including compressed air of gas appliances).
//     • Indian Postal Articles
//     • Poisonous/Toxic Articles.
//     • Radioactive materials.
//     • Precious and Semi-Precious items.

//     [ ] Yes, if the Merchant agrees to not take insurance from any other insurance provider, then the Service Provider will facilitate insurance cover for the Merchant to safe guard the risks that
//     [ ] No, If Merchant agrees to insure the goods on its own, in such circumstances, Trux Cargo liability will only be subject to limitation of liability clause as given Below.

//     CONFIDENTIALITY: Both Parties agree that they shall hold confidential and not disclose to any third party, any proprietary information, or any other information pertaining to the business of either Party and not available in the public domain ("Confidential Information").

//     INDEMNITY: Both the Parties agree to indemnify, defend and hold the other Party harmless from and against claims, demands, actions, liabilities, costs, Interest, damages and expenses of any nature whatsoever (including all legal and other costs, charges and expenses) incurred or suffered by the other Party, arising out of any (a) any wrongful or negligent act or omission of the other Party (b) any breach of the other Party's obligations under this Agreement; and, (c) any Customer/ third party action or claim made against the other Party, by reason of any actions undertaken by the other Party arising out of its obligations under this Agreement. The rights, powers, privilege and remedies provided in this Indemnity are cumulative and not exclusive of any rights, powers, privileges or remedies provided by law.

//     TERMINATION: Either Party may terminate this Agreement on the occurrence of any of the following events, Immediately, if either Party is declared insolvent or bankrupt or is unable to pay its debts or makes a composition with its creditors or if either Party is dissolved or wound up compulsorily or if an order made or an effective resolution is passed for the winding up of the such Party.
//     Either party shall have the right to terminate this Agreement by giving a thirty (30) days prior notice of termination. In the event of any termination of this Agreement, Merchant shall promptly and forthwith make payments of all the Fees accrued or due to the Service Provider.

//     LIMITATION OF LIABILTY:
//     Under no circumstances will the Service Provider or any of its director, officer, employee, agent or contractor be liable to the Merchant for indirect, Incidental, consequential, special or exemplary losses or damages arising from the Agreement, under tort, common law or under public policy, even if the Service Provider has been advised of the possibility of such damages but not limited to, loss of revenue, loss of good will or anticipated profits or lost business and be liable for any loss of data or any interruption of any property due to any cause.
//     The maximum liability of the Service Provider and the sole and exclusive remedy of the Merchant for the damage or loss or theft or misappropriation of any Shipment or cash caused due to gross negligence and willful misconduct of Service Provider shall be limited to INR 5,000/- (Five Thousand only) per Shipment or the actual amount of cash or the Shipment value shared in the manifest whichever is lower.
//     The liability of the Service Provider for any loss or damage to a Shipment for an amount higher than INR 2,000 shall be limited to providing the Merchant with a Certificate of Fact ("COF") to enable to Merchant to claim the amount from its Insurance provider.
//     The total aggregate liability of the Service Provider shall be limited to 25% (twenty five percent) of the Freight paid by the Merchant to the Service Provider during the preceding 1 (one)
//     month from the date of the cause of action leading to the breach...

//     NOTICES AND CONTRACT REPRESENTATIVES:
//     Any notice provided for in this Agreement shall be in writing and shall be sent by postage, prepaid registered post with acknowledgement due or by recognized courier service, to the relevant party at its address set out below: In the case of notices to Service Provider:
//     Mr. Gaurav Sharma
//     Address:-801-802, 8th Floor, KLJ Tower, Plot No. B-5, NSP, Pitampura, Delhi-110034
//     Email: gaurav@truxcargo.com
//     GST-07AAJCT0667J1Z0
//     In the case of notices to the Merchant:
//     Mr. YOGESH TATYARAM MENGADE
//     9960972715
//     Address: GROUND FLOOR, 92, SAFEPUR, SAFEPUR, SAFEPUR, Beed, Beed, Maharashtra, 431122
//     Maharashtra Maharashtra-431122
//     Email and POC: deliyudaan@gmail.com - Mr. YOGESH TATYARAM MENGADE
//     GST-27DZRPM8098F1ZG
//     All notices shall be deemed to have been validly given on (1) the business day immediately after the date of transmission, if transmitted by email; or (ii) in case sub-clause (1) does not apply, the expiry of 7 (seven) business days after posting, if sent by post. Either Party may, from time to time, change its address or representative for receipt of notices provided for in this Agreement by giving to the other Party not less than 10 (ten) days prior written notice.

//     MISCELLANEOUS:
//     Governing Law and Dispute Resolution: This Agreement shall be governed by the laws of India, for the time being in force and the courts at New Delhi shall have exclusive jurisdiction to preside over matters arising hereunder. The Parties shall first endeavor to resolve their disputes amicably within fifteen (15) days from the date on which the dispute was first notified. In the event, the Parties fail to resolve the dispute amicably, the dispute shall be referred to arbitration. If the Parties are not able to agree on a sole arbitrator, a panel of three arbitrators shall be appointed wherein each Party shall appoint one arbitrator within 15 days of the expiry of the matter being referred to arbitration, and the two arbitrators together shall appoint the presiding arbitrator within 15 days of the appointment of the last of the two arbitrators. The venue/seat of Arbitration shall be Gurgaon and the language of arbitration shall be English. A dispute shall be deemed to have arisen when either Party notifies the other Party in writing to that effect.
//     Waiver: No modification, amendment, supplement to or waiver of this Agreement or any of its provisions shall be binding upon the Parties hereto unless made in writing and duly signed by both the Parties.
//     Severability: In the event any one or more of the provisions of this Agreement shall, for any reason, be held to be invalid, Illegal or unenforceable, the remaining provisions of this Agreement shall be unaffected, and the invalid, illegal or unenforceable provision(s) shall be replaced by a mutually acceptable provision(s), which being valid, legal and enforceable, comes closest to the intention of the Parties underlying the invalid, Illegal or unenforceable provision(s).
//     Entirety: This Agreement together with all Recitals, Appendices, Exhibits, Schedules, Attachments and Addenda attached hereto constitute the entire agreement between the Parties and supersedes all previous agreements, promises, representations, understandings and negotiations, whether written or oral, between the Parties with respect to the subject matter hereof.
//     No assignment: Service Provider must not assign, transfer, charge or otherwise encumber, create any trust over or deal in any manner with this Agreement or any right, benefit or interest under it, nor transfer, no vate or sub-contract any of Service Provider's obligations under it without the prior written consent of Truxcargo
//     Successors: This Agreement binds the successors and assigns of the respective Parties with respect to all covenants herein, and cannot be changed except by written agreement signed by both Parties.
//     Compliance with Laws: Each Party hereto agrees that it shall comply with all applicable local laws, ordinances and codes in performing its obligations hereunder. Further, each Party shall establish and maintain all proper records (particularly, but without limitation, accounting records) required by any law, code of practice or corporate policy applicable to it from time to time.
//     Force Majure: Neither party shall be deemed to be in material breach of the Agreement, or otherwise be liable to the other, by reason of any delay in performance or nonperformance of any of its obligations or loss of Shipments, other than the payment of money, under this Agreement, caused by an event or occurrence beyond its control or remedy (a "Force Majeure Event"), including, without limitation, Acts of God, natural disasters, acts of civil or military authority, government priorities, fire, floods, epidemics, quarantine, energy crises, strikes, wars, riots, terrorist acts or accidents, provided storage charges shall continue to accrue during the continuation of the Force Majeure Event. Immediately upon discovery of a Force Majeure Event, the affected Party shall immediately notify the other Party. The date for performance of any obligation under the Agreement which is delayed by a Force Majeure Event, shall be suspended for a period equal to the delay caused by such event, but in no event shall such suspension extend the Term (as hereinafter defined). If such Force Majeure Event results in a delay that continues for a period exceeding seven (7) days or more, the Parties shall meet in order to agree upon the best solution under the circumstances. In the event no reasonable solution can be agreed upon, either Party may give the other written notice of termination of the Agreement, which termination shall be effective thirty (30) days after such notice, unless the Force Majeure Event has been removed or obviated within such thirty (30) day period, provided that any termination of the Agreement shall not relieve the Merchant of its obligation to pay any money due to the Service Provider as of the date of such termination.

//     IN WITNESS WHEREOF, authorized officers of the Parties hereto have duly executed this Agreement as of the date first above written.

//     "Truxcargo Private Limited"                                                                                                                      "DELIYUDAAN"
//     "Sign:"                                                                                                                                                             "Sign:"
//     "Name: Gaurav Sharma"                                                                                                                                        "Name: YOGESH TATYARAM MENGADE"
//     "Title: Director"                                                                                                                                                   "Title:"
//     "DATED:23/06/2025"                                                                                                                                            "DATED:23/06/2025"
//     `;
//     }, [agreement]);

//     const handleDownload = async () => {
//         try {
//             setDownloading(true);
//             const { data } = await axios.get(download.url, {
//                 responseType: "blob",
//                 // Optional: include dynamic params the backend might use to render the PDF
//                 // params: { serviceName: agreement.serviceName, providerAddress: agreement.providerAddress }
//             });
//             const url = window.URL.createObjectURL(new Blob([data]));
//             const link = document.createElement("a");
//             link.href = url;
//             link.setAttribute("download", download.filename);
//             document.body.appendChild(link);
//             link.click();
//             link.remove();
//             window.URL.revokeObjectURL(url);
//         } catch (err) {
//             console.error("Download failed", err);
//             alert("Failed to download the agreement."); // why: ensure user knows it failed
//         } finally {
//             setDownloading(false);
//         }
//     };

//     return (
//         <Container maxWidth="lg" className="min-h-screen py-6">
//             {/* Profile Header */}
//             {/* <Paper
//                 elevation={3}
//                 sx={{
//                     p: { xs: 2, md: 3 },
//                     borderRadius: 3,
//                     background: "linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 40%, #A5D6A7 100%)",
//                     overflow: "hidden",
//                 }}
//             >
//                 <Grid container alignItems="center" spacing={2}>
//                     <Grid item>
//                         <Avatar sx={{ width: 72, height: 72 }} src={profile.avatarUrl} />
//                     </Grid>
//                     <Grid item xs>
//                         <Typography variant="h6" fontWeight={700} lineHeight={1.2}>
//                             {profile.code}
//                         </Typography>
//                         <Typography variant="subtitle1">{profile.name}</Typography>
//                         <Typography variant="body2">{profile.email}</Typography>
//                         <Typography variant="body2">{profile.phone}</Typography>
//                     </Grid>
//                 </Grid>

//                 <Tabs
//                     value={tabValue}
//                     onChange={(e, v) => setTabValue(v)}
//                     variant="scrollable"
//                     scrollButtons="auto"
//                     sx={{ mt: 2, "& .MuiTab-root": { minHeight: 48 } }}
//                 >
//                     <Tab icon={<InfoIcon />} iconPosition="start" label="Primary & Billing info" />
//                     <Tab icon={<AccountBalanceIcon />} iconPosition="start" label="Bank Info" />
//                     <Tab icon={<DescriptionIcon />} iconPosition="start" label="Agreement" />
//                     <Tab icon={<SchoolIcon />} iconPosition="start" label="Training" />
//                     <Tab icon={<SettingsIcon />} iconPosition="start" label="Settings" />
//                 </Tabs>
//             </Paper> */}

//             {/* Services Agreement */}
//             <Paper elevation={3} sx={{ p: { xs: 2, md: 3 }, mt: 4, borderRadius: 3 }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
//                     <Typography variant="h6" fontWeight={700}>
//                         {agreement.serviceName.toUpperCase()}
//                     </Typography>
//                     <Button
//                         variant="contained"
//                         color="warning"
//                         startIcon={<DownloadIcon />}
//                         onClick={handleDownload}
//                         disabled={downloading}
//                     >
//                         {downloading ? "Preparing..." : "Download"}
//                     </Button>
//                 </Box>

//                 <Typography
//                     variant="body2"
//                     sx={{ p: 4, fontFamily: 'Arial', whiteSpace: "pre-line", lineHeight: 1.7, mt: 2 }}
//                 >
//                     {agreementBody}
//                 </Typography>
//             </Paper>
//         </Container>
//     );
// }
// src/pages/AgreementPage.jsx

import { Paper, Box, Button, Typography, Chip, CircularProgress } from '@mui/material';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TermsAndConditions from '../../components/termsConditions/Terms';
import Certificate from '../../components/certificate/Certificate';
import logo from '../../assets/images/logistic_logo.png';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { fetchProfile, selectProfile, selectProfileStatus, selectProfileError } from '../../api/profile/profileSlice';

// Import the new print CSS
import './AgreementPrint.css';

const AgreementPage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const status = useSelector(selectProfileStatus);
  const error = useSelector(selectProfileError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProfile());
    }
  }, [dispatch, status]);

  const handlePrint = () => {
    setTimeout(() => {
      window.print();
    }, 500);
  };

  // Get user's full name
  const userName = useMemo(() => {
    if (!profile) return '—';
    
    const fullName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`.trim();
    return fullName || profile.user_name || '—';
  }, [profile]);

  // Helper for Terms chip UI
  const renderTermsChip = () => {
    if (status === 'loading') {
      // Add a class for non-printable elements
      return (
        <Box className="tm_hide_print" display="flex" justifyContent="center" alignItems="center" mb={2}>
          <CircularProgress size={18} />
        </Box>
      );
    }

    const approved = Boolean(profile?.isTermsAndConditionsApproved);

    // Add a class for non-printable elements
    return (
      <Chip
        className="tm_hide_print"
        label={approved ? 'Accepted' : 'Rejected'}
        icon={approved ? <CheckCircleIcon /> : <CancelIcon />}
        sx={{
          ml: 1,
          px: 1.5,
          py: 0.5,
          fontWeight: 600,
          fontSize: '14px',
          borderRadius: '8px',
          color: approved ? '#0f5132' : '#842029',
          background: approved ? 'linear-gradient(135deg, #d1f7e2 0%, #b0f1ce 100%)' : 'linear-gradient(135deg, #f8d7da 0%, #f1b0b7 100%)',
          boxShadow: approved ? '0 2px 6px rgba(16, 185, 129, 0.25)' : '0 2px 6px rgba(220,53,69,0.25)'
        }}
      />
    );
  };

  return (
    <Box id="agreement-print-container">
      {/* Print Button (Hidden in print) */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          py: 2,
          background: '#f8f9fa',
          borderRadius: 2,
          mb: 2
        }}
        className="tm_hide_print"
      >
        <Button variant="contained" onClick={handlePrint} sx={{ bgcolor: '#007aff', '&:hover': { bgcolor: '#005bb5' } }}>
          Print Agreement (A4)
        </Button>
      </Box>

      <Paper
        sx={{
          mb: 1,
          p: { xs: 1, sm: 4 }, // Increased padding for print aesthetics
          borderRadius: 2,
          background: '#fff',
          boxShadow: 1
        }}
        className="agreement-content"
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box className="tm_hide_print">
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#333',
                textAlign: 'center',
                marginBottom: '10px'
              }}
            >
              Terms and Conditions
            </Typography>

            {/* Conditionally render accepted/rejected chip (or loading) */}
            <Box display="flex" justifyContent="center" alignItems="center" mb={2}>
              {renderTermsChip()}
            </Box>
          </Box>
          <Box sx={{ width: '75%' }}>
            <TermsAndConditions />
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              width: '100%',
              marginTop: '50px',
              marginBottom: '10px'
            }}
          >
            {/* Left: User name and AUTHORISED person */}
            <Box sx={{ textAlign: 'center', width: '45%' }}>
              {/* Signature line with user name above it */}
              <Box sx={{ 
                borderTop: '2px solid #333', 
                
                margin: '0 auto', 
                maxWidth: '220px',
                position: 'relative',
                minHeight: '60px' // Ensure enough space for both elements
              }}>
                {/* User name displayed above the line (cursive, purple) */}
                <Typography sx={{ 
                  fontSize: '16px', 
                  fontWeight: 700,
                  fontFamily: "'Playwrite CU', cursive",
                  color: '#9C43DD',
                  position: 'absolute',
                  top: '-25px',
                  left: 0,
                  right: 0,
                  textAlign: 'center'
                }}>
                  {userName}
                </Typography>
                
                {/* AUTHORISED PERSON name  below the line (normal black) */}
                <Typography sx={{ 
                  fontSize: '16px', 
                  fontWeight: 700, 
                  color: '#333',
                  marginTop: '10px',
                  textAlign: 'center'
                }}>
                    {userName}
                </Typography>
              </Box>
              
              {/* Text below the AUTHORISED PERSON */}
              <Typography sx={{ fontSize: '11px', fontWeight: 600, color: '#333', marginTop: '15px' }}>
                (Signature & Company Stamp)
              </Typography>
            </Box>

            {/* Right: Logo and company info */}
            <Box sx={{ textAlign: 'center', width: '45%' }}>
              <Box component="img" src={logo} alt="Evargo Services Logo" sx={{ width: '120px', height: 'auto' }} />
              <Box sx={{ borderTop: '2px solid #333', paddingTop: '8px', maxWidth: '220px', margin: '0 auto' }}>
                <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#333' }}>EVARGO SERVICES PVT LTD</Typography>
                <Typography sx={{ fontSize: '11px', fontWeight: 600, color: '#333' }}>AUTHORISED</Typography>
              </Box>
            </Box>
          </Box>

          {/* Certificate section starts a new page */}
          <Box className="certificate-section">
            <Certificate />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default AgreementPage;