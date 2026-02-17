// // WaybillCopy.jsx
// import React, { useState, useMemo } from 'react';
// import Barcode from 'react-barcode';
// import './WaybillCopy.css';
// import logo1 from '../../assets/images/logistic_logo.png';
// import delhiverylogo from '../../assets/courier-logo/delhivery.png';

// // Map delivery type -> logo
// const carrierLogoMap = {
//   Express: '/assets/courier_logos/delhivery.png',
//   Surface: '/assets/courier_logos/delhivery.png',
//   delhivery: delhiverylogo,
//   Amazon: '/assets/courier_logos/amazon.png',
//   'xpressbees  Air': '/assets/courier_logos/xpressbees.png',
//   BlueDart: '/assets/courier_logos/bluedart.png',
//   'E kart': '/assets/courier_logos/ekart.png',
//   'DTDC Surface': '/assets/courier_logos/dtdc.png',
//   'E Come Docs': '/assets/courier_logos/ekart.png',
//   'Shree Maruti 0.5Kg': '/assets/courier_logos/shreeMaruti.png',
//   'india post': '/assets/courier_logos/indiapost.jpg',
//   shadowfax: '/assets/courier_logos/shadowfax.png'
// };

// const getCarrierLogo = (deliveryType) => {
//   if (deliveryType === 'Express' || deliveryType === 'Surface') {
//     return carrierLogoMap['Express'];
//   }
//   return carrierLogoMap[deliveryType] || null;
// };

// // Copy labels for w=1..5
// const COPY_LABELS = ['SHIPPER COPY', 'ORIGIN/ACCOUNTS COPY', 'REGULATORY COPY', 'LM POD', 'RECIPIENT COPY'];

// /**
//  * Props expected:
//  * order = {
//  *   id,
//  *   order_id,
//  *   awb_no,
//  *   date,
//  *   time,
//  *   delivery_type,
//  *   payment_mode,
//  *   shipping_charge,
//  *   cod_amount,
//  *   total_amount,
//  *   length,
//  *   breadth,
//  *   height,
//  *   dead_weight,
//  *   shippingAddress: { full_name, mobile_no, address, city, state, pincode, gstin },
//  *   pickupAddress: { name, phone, address, city, state, pin },
//  *   seller: { name }
//  * }
//  */

// const WaybillCopy = ({ order }) => {
//   const [colCharge, setColCharge] = useState('');
//   const [satCharge, setSatCharge] = useState('');
//   const [hamCharge, setHamCharge] = useState('');
//   const [othCharge, setOthCharge] = useState('');

//   const {
//     awb_no,
//     order_id,
//     date,
//     delivery_type,
//     payment_mode,
//     shipping_charge,
//     cod_amount,
//     total_amount,
//     length,
//     breadth,
//     height,
//     dead_weight,
//     shippingAddress,
//     pickupAddress,
//     seller
//   } = order || {};

//   const carrierLogo = getCarrierLogo(delivery_type);

//   const firstProduct = order?.products?.[0] || {
//     product_name: '',
//     quantity: ''
//   };

//   const grandTotal = useMemo(() => {
//     const base = Number(shipping_charge || 0);
//     const c = Number(colCharge || 0);
//     const s = Number(satCharge || 0);
//     const h = Number(hamCharge || 0);
//     const o = Number(othCharge || 0);
//     return base + c + s + h + o;
//   }, [shipping_charge, colCharge, satCharge, hamCharge, othCharge]);

//   const handleNumberChange = (setter) => (e) => {
//     const value = e.target.value;
//     if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
//       setter(value);
//     }
//   };


//   if (!order) return null;

//   return (
//     <div className="bg">
//       {/* Main container that holds 5 copies */}
//       <div>
//         {COPY_LABELS.map((copyLabel, idx) => {
//           const w = idx + 1;

//           return (
//             <div className="table-container" key={w}>
//               <table cellPadding="0" cellSpacing="0" className="table" id={`waybill_${w}`}>
//                 <tbody>
//                   <tr>
//                     <td>
//                       {/* Header: main logo + date + carrier logo + barcode */}
//                       <table cellPadding="5" cellSpacing="0" className="border1" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" width="30%">
//                               <img src={logo1} width="120" alt="Logo" />
//                             </td>
//                             <td
//                               className="row-1-column-1"
//                               width="20%"
//                               style={{
//                                 verticalAlign: 'middle',
//                                 fontSize: 15,
//                                 textAlign: 'center'
//                               }}
//                             >
//                               <span>
//                                 <b>Date: </b>
//                                 {date}
//                               </span>
//                             </td>
//                             <td width="15%" style={{ verticalAlign: 'middle', textAlign: 'left' }}>
//                               {carrierLogo && <img style={{ maxWidth: '80px' }} src={carrierLogo} alt="Carrier Logo" />}
//                             </td>
//                             <td width="35%" style={{ verticalAlign: 'middle', textAlign: 'center' }}>
//                               <div style={{ padding: 0, overflow: 'auto', marginTop: 5 }}>
//                                 <span
//                                   style={{
//                                     display: 'flex',
//                                     justifyContent: 'center'
//                                   }}
//                                 >
//                                   <Barcode value={awb_no || ''} format="CODE128" height={40} width={1.5} displayValue={false} />
//                                 </span>
//                                 <div
//                                   style={{
//                                     clear: 'both',
//                                     width: '100%',
//                                     backgroundColor: '#FFFFFF',
//                                     color: '#000000',
//                                     textAlign: 'center',
//                                     fontSize: 15,
//                                     marginTop: 5
//                                   }}
//                                 >
//                                   {awb_no}
//                                 </div>
//                               </div>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* From / To + checkboxes */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <div
//                                 style={{
//                                   display: 'flex',
//                                   justifyContent: 'space-between'
//                                 }}
//                               >
//                                 <span>
//                                   <b>1.From</b>
//                                 </span>
//                                 <span>
//                                   <b>
//                                     Drop Off <input type="checkbox" />
//                                   </b>
//                                 </span>
//                               </div>
//                             </td>
//                             <td width="50%">
//                               <div
//                                 style={{
//                                   display: 'flex',
//                                   justifyContent: 'space-between'
//                                 }}
//                               >
//                                 <span>
//                                   <b>4.To</b>
//                                 </span>
//                                 <span>
//                                   <b>
//                                     Self Collect <input type="checkbox" />
//                                   </b>
//                                 </span>
//                               </div>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Names */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>Shipper&apos;s Name: {pickupAddress?.name}</b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>
//                                 <b>Recipient&apos;s Name: {shippingAddress?.full_name}</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Phones */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>Shipper&apos;s Phone: {pickupAddress?.phone}</b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>
//                                 <b>Recipient&apos;s Phone: {shippingAddress?.mobile_no}</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* City/State/Pincode From & To */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>City: </b>
//                                 {pickupAddress?.city}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="20%">
//                               <p>
//                                 <b>State: </b>
//                                 {pickupAddress?.state}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>Pincode: </b>
//                                 {pickupAddress?.pin}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>City: </b>
//                                 {shippingAddress?.city}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="20%">
//                               <p>
//                                 <b>State: </b>
//                                 {shippingAddress?.state}
//                               </p>
//                             </td>
//                             <td  style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>Pincode: </b>
//                                 {shippingAddress?.pincode}
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Street names */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 20 }} width="50%">
//                               <p>
//                                 <b>Street Name: </b>
//                                 {pickupAddress?.address}
//                               </p>
//                             </td>
//                             <td  style={{ marginBottom: 0, paddingBottom: 20 }} width="50%">
//                               <p>
//                                 <b>Street Name: </b>
//                                 {shippingAddress?.address}
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* GST Nos */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p style={{ textTransform: 'uppercase' }}>
//                                 <b>GST No: </b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p style={{ textTransform: 'uppercase' }}>
//                                 <b>GST No: </b>
//                                 {shippingAddress?.gstin}
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Shipment info / MOT / handling */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>2.Shipment&apos;s Information</b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>
//                                 <b>Client/Store/Address Code:</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>SHIPPER&apos;S REFERENCE NO. (25 characters): </b>
//                               </p>
//                               <p style={{ fontSize: 15 }}>{order_id}</p>
//                             </td>
//                             <td className="row-1-column-1" width="20%">
//                               <p>
//                                 <b>5.MOT:</b>
//                               </p>
//                               <p>
//                                 Air <input type="checkbox" />
//                               </p>
//                               <p>
//                                 Ground <input type="checkbox" />
//                               </p>
//                             </td>
//                             <td  width="30%">
//                               <p>
//                                 <b>6.SPECIAL HANDLING:</b>
//                               </p>
//                               <span>
//                                 FRAGILE <input type="checkbox" />
//                               </span>
//                               <span>
//                                 {' '}
//                                 HEAVY (&gt;30 KG) <input type="checkbox" />
//                               </span>
//                               <br />
//                               <span>
//                                 DG <input type="checkbox" />
//                               </span>
//                               <span>
//                                 {' '}
//                                 VAL CARGO. <input type="checkbox" />
//                               </span>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Invoice / EWBN / note */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="25%">
//                               <p>
//                                 <b>Invoice No: </b>
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" width="25%">
//                               <p>
//                                 <b>EWBN: </b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>Note : If the product value invoice is damaged or lost, the amount will not exceed Rs. 2000</p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Middle big area: left (value/dimension) + right (payment) */}
//                       <div style={{ display: 'flex' }}>
//                         {/* Left */}
//                         <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="50%">
//                           <tbody>
//                             <tr>
//                               <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="35%">
//                                 <p>
//                                   <b>
//                                     TOTAL INVOICE VALUE:{' '}
//                                     <span style={{ fontSize: 15 }}>
//                                       <b>{Math.round(total_amount || 0)}</b>
//                                     </span>
//                                   </b>
//                                 </p>
//                               </td>
//                               <td width="40%">
//                                 <p>
//                                   <b>
//                                     AWB Number: <span style={{ fontSize: 15 }}>{awb_no}</span>
//                                   </b>
//                                 </p>
//                                 <p>{seller?.name}</p>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 0,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <b>BOXES DIMENSION (LxWxH) cm</b>
//                               </td>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 0,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <b>DESCRIPTION</b>
//                               </td>
//                               <td

//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 0,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="30%"
//                               >
//                                 <b>TOTAL WEIGHT</b>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <u style={{ fontSize: 12 }}>
//                                   {firstProduct.quantity} : {length}*{breadth}*{height}
//                                 </u>
//                               </td>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <p>{firstProduct.product_name}</p>
//                               </td>
//                               <td

//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="30%"
//                               >
//                                 <p>{dead_weight}KGS</p>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>

//                         {/* Right – payment details */}
//                         <table
//                           cellPadding="5"
//                           cellSpacing="0"
//                           style={{
//                             borderRight: '1px solid #000000',
//                             borderBottom: '1px solid #000000'
//                           }}
//                           width="50%"
//                         >
//                           <tbody>
//                             <tr>
//                               <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="40%">
//                                 <p>
//                                   <b>Payment Mode:</b>
//                                 </p>
//                                 <p>{payment_mode === 'COD' ? 'COD' : payment_mode}</p>
//                                 <p>COD Amount : ₹{cod_amount}</p>
//                                 <span>
//                                   CHEQUE ON DELIVERY
//                                   <input type="checkbox" />
//                                 </span>
//                                 <br />
//                                 CHEQUE BENEFICIARY&apos;S NAME:&nbsp;
//                                 <span>.................................</span>
//                               </td>
//                               <td width="60%">
//                                 <p>
//                                   <b>Payment:</b>
//                                 </p>
//                                 <span>Freight Charge: ₹{shipping_charge}</span>
//                                 <br />
//                                 <span>
//                                   Collective Amount / Code :{' '}
//                                   <input
//                                     className="lcharge colCharge"
//                                     type="text"
//                                     value={colCharge}
//                                     onChange={handleNumberChange(setColCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span>
//                                   Stationary Charges :{' '}
//                                   <input
//                                     className="lcharge satCharge"
//                                     type="text"
//                                     value={satCharge}
//                                     onChange={handleNumberChange(setSatCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span>
//                                   Hamali / Handling Charges :{' '}
//                                   <input
//                                     className="lcharge HamCharge"
//                                     type="text"
//                                     value={hamCharge}
//                                     onChange={handleNumberChange(setHamCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span>
//                                   WP/SMS/ACK Oth Charges :{' '}
//                                   <input
//                                     className="lcharge OthCharge"
//                                     type="text"
//                                     value={othCharge}
//                                     onChange={handleNumberChange(setOthCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span style={{ fontSize: 'small' }}>
//                                   <b>
//                                     Grand Total : ₹ <span className="grand-total">{grandTotal}</span>
//                                   </b>
//                                 </span>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>
//                       </div>

//                       {/* Bottom section: signatures, docs, footer */}
//                       <div style={{ display: 'flex' }}>
//                         {/* Left bottom */}
//                         <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="50%">
//                           <tbody>
//                             <tr>
//                               <td className="row-1-column-2" style={{ marginBottom: 0, paddingBottom: 10 }} width="100%">
//                                 <p>TOTAL NUMBER OF BOXES: {firstProduct.quantity}</p>
//                                 <p>
//                                   DOCUMENT RECEIVED:{' '}
//                                   <span>
//                                     INVOICE ( )<input type="checkbox" />
//                                   </span>{' '}
//                                   <span>
//                                     TAX FORMS ( )<input type="checkbox" />
//                                   </span>{' '}
//                                   <span>
//                                     OTHERS ( )<input type="checkbox" />
//                                   </span>
//                                 </p>
//                                 <p>No. Of DOCUMENTS:</p>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-2"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="100%"
//                               >
//                                 <b>REQUIRED SIGNATURE - ORIGIN:</b>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-2"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10
//                                 }}
//                                 width="100%"
//                               >
//                                 <div
//                                   style={{
//                                     display: 'flex',
//                                     justifyContent: 'space-between'
//                                   }}
//                                 >
//                                   <span>EMP ID:..............</span>
//                                   <span>SHIPPER&apos;S SIGN:..............</span>
//                                 </div>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>

//                         {/* Right bottom */}
//                         <table
//                           cellPadding="5"
//                           cellSpacing="0"
//                           style={{
//                             borderRight: '1px solid #000000',
//                             borderBottom: '1px solid #000000'
//                           }}
//                           width="50%"
//                         >
//                           <tbody>
//                             <tr>
//                               <td
//                                 className="row-1-column-2"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 30
//                                 }}
//                                 width="40%"
//                               >
//                                 <b>REQUIRED SIGNATURE - DESTINATION:</b>
//                                 <p>RECIPIENT&apos;S SIGNATURE AND STAMP:</p>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="row-1-column-2" style={{ marginBottom: 0, paddingBottom: 0 }} width="40%">
//                                 <div
//                                   style={{
//                                     display: 'flex',
//                                     justifyContent: 'space-between'
//                                   }}
//                                 >
//                                   <span>DATE..............</span>
//                                   <span>TIME..............</span>
//                                 </div>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>
//                       </div>

//                       {/* Footer line with copy label */}
//                       <table
//                         cellPadding="5"
//                         cellSpacing="0"
//                         style={{
//                           borderLeft: '1px solid #000000',
//                           borderRight: '1px solid #000000',
//                           borderBottom: '1px solid #000000'
//                         }}
//                         width="100%"
//                       >
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 5 }} width="70%">
//                               <p>
//                                 Evargo service private limited, Gemstar Commercial Complex, Ramchandra Lane Extn Road, Malad West, Mumbai -
//                                 400064 <br />
//                                 CONTACT NUMBER: +91 9653333080 <br />
//                                 FOR TERMS & CONDITIONS, VISIT{' '}
//                                 <a href="https://evargoservices.com/" target="_blank" rel="noreferrer">
//                                   www.evargoservices.com{' '}
//                                 </a>
//                               </p>
//                             </td>
//                             <td className="row-1-column-2" style={{ paddingTop: 35, textAlign: 'right' }} width="30%">
//                               <p>
//                                 <b>{copyLabel}</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default WaybillCopy;

// WaybillCopy.jsx
// import React, { useState, useMemo, useCallback, useRef } from 'react';
// import Barcode from 'react-barcode';
// import './WaybillCopy.css';
// import logo1 from '../../assets/images/logistic_logo.png';
// import delhiverylogo from '../../assets/courier-logo/delhivery.png';

// // Helper: convert any src (import or /path) into an absolute URL
// const toAbsoluteUrl = (src) => {
//   if (!src) return '';
//   if (typeof src !== 'string') return '';

//   if (src.startsWith('http') || src.startsWith('//') || src.startsWith('data:')) {
//     return src;
//   }

//   const base = window.location.origin;
//   if (src.startsWith('/')) return `${base}${src}`;
//   return `${base}/${src}`;
// };

// // Map delivery type -> logo
// const carrierLogoMap = {
//   Express: '/assets/courier_logos/delhivery.png',
//   Surface: '/assets/courier_logos/delhivery.png',
//   delhivery: delhiverylogo,
//   Amazon: '/assets/courier_logos/amazon.png',
//   'xpressbees  Air': '/assets/courier_logos/xpressbees.png',
//   BlueDart: '/assets/courier_logos/bluedart.png',
//   'E kart': '/assets/courier_logos/ekart.png',
//   'DTDC Surface': '/assets/courier_logos/dtdc.png',
//   'E Come Docs': '/assets/courier_logos/ekart.png',
//   'Shree Maruti 0.5Kg': '/assets/courier_logos/shreeMaruti.png',
//   'india post': '/assets/courier_logos/indiapost.jpg',
//   shadowfax: '/assets/courier_logos/shadowfax.png'
// };

// const getCarrierLogo = (deliveryType) => {
//   if (deliveryType === 'Express' || deliveryType === 'Surface') {
//     return carrierLogoMap['Express'];
//   }
//   return carrierLogoMap[deliveryType] || null;
// };

// // Copy labels for w=1..5
// const COPY_LABELS = ['SHIPPER COPY', 'ORIGIN/ACCOUNTS COPY', 'REGULATORY COPY', 'LM POD', 'RECIPIENT COPY'];

// /**
//  * Props expected:
//  * order = { ... }   // same as your original comment
//  */

// const WaybillCopy = ({ order }) => {
//   const printRef = useRef(null);

//   const [colCharge, setColCharge] = useState('');
//   const [satCharge, setSatCharge] = useState('');
//   const [hamCharge, setHamCharge] = useState('');
//   const [othCharge, setOthCharge] = useState('');

//   const {
//     awb_no,
//     order_id,
//     date,
//     delivery_type,
//     payment_mode,
//     shipping_charge,
//     cod_amount,
//     total_amount,
//     length,
//     breadth,
//     height,
//     dead_weight,
//     shippingAddress,
//     pickupAddress,
//     seller
//   } = order || {};

//   const carrierLogoRaw = getCarrierLogo(delivery_type);
//   const carrierLogo = useMemo(() => toAbsoluteUrl(carrierLogoRaw), [carrierLogoRaw]);
//   const mainLogoUrl = useMemo(() => toAbsoluteUrl(logo1), []);

//   const firstProduct = order?.products?.[0] || {
//     product_name: '',
//     quantity: ''
//   };

//   const grandTotal = useMemo(() => {
//     const base = Number(shipping_charge || 0);
//     const c = Number(colCharge || 0);
//     const s = Number(satCharge || 0);
//     const h = Number(hamCharge || 0);
//     const o = Number(othCharge || 0);
//     return base + c + s + h + o;
//   }, [shipping_charge, colCharge, satCharge, hamCharge, othCharge]);

//   const handleNumberChange = (setter) => (e) => {
//     const value = e.target.value;
//     if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
//       setter(value);
//     }
//   };

//   const handlePrint = useCallback(() => {
//     if (!printRef.current) return;

//     const contentHtml = printRef.current.innerHTML;
//     const printWindow = window.open('', '_blank', 'width=900,height=700');

//     if (!printWindow) return;

//     // Copy existing stylesheets into the new window
//     const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
//       .map((node) => node.outerHTML)
//       .join('\n');

//     printWindow.document.open();
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Waybill</title>
//           ${styles}
//         <style>
// @page { size:A4 portrait; }

// body{
//   -webkit-print-color-adjust:exact;
//   print-color-adjust:exact;
// }

// #print_div{
//   // width:210mm;
//   margin: 0;
// }

// .table-container{
//   width:210mm !important;
//   min-height:317mm;
//   page-break-after:always;
// }
// </style>

//         </head>
//         <body>
//           <div id="print_div">
//             ${contentHtml}
//           </div>
//         </body>
//       </html>
//     `);
//     printWindow.document.close();

//     const triggerPrint = () => {
//       const imgs = printWindow.document.images;
//       if (!imgs || imgs.length === 0) {
//         printWindow.focus();
//         printWindow.print();
//         printWindow.close();
//         return;
//       }

//       let loadedCount = 0;
//       const tryDone = () => {
//         loadedCount += 1;
//         if (loadedCount >= imgs.length) {
//           printWindow.focus();
//           printWindow.print();
//           printWindow.close();
//         }
//       };

//       Array.from(imgs).forEach((img) => {
//         if (img.complete) {
//           tryDone();
//         } else {
//           img.onload = tryDone;
//           img.onerror = tryDone;
//         }
//       });
//     };

//     if (printWindow.document.readyState === 'complete') {
//       triggerPrint();
//     } else {
//       printWindow.onload = triggerPrint;
//     }
//   }, []);

//   if (!order) return null;

//   return (
//     <div className="bg">
//       {/* Print button (screen only) */}
//       <div className="row tm_hide_print" style={{ justifyContent: 'center', marginBottom: 15 }}>
//         <div className="col-12 tm_invoice_btns" style={{ textAlign: 'center' }}>
//           <button type="button" className="tm_invoice_btn tm_color1" onClick={handlePrint}>
//             <span className="tm_btn_icon">
//               <svg xmlns="http://www.w3.org/2000/svg" className="ionicon" viewBox="0 0 512 512" style={{ width: 24, height: 24 }}>
//                 <path
//                   d="M384 368h24a40.12 40.12 0 0040-40V168a40.12 40.12 0 00-40-40H104a40.12 40.12 0 00-40 40v160a40.12 40.12 0 0040 40h24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeLinejoin="round"
//                   strokeWidth="32"
//                 />
//                 <rect
//                   x="128"
//                   y="240"
//                   width="256"
//                   height="208"
//                   rx="24.32"
//                   ry="24.32"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeLinejoin="round"
//                   strokeWidth="32"
//                 />
//                 <path
//                   d="M384 128v-24a40.12 40.12 0 00-40-40H168a40.12 40.12 0 00-40 40v24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeLinejoin="round"
//                   strokeWidth="32"
//                 />
//                 <circle cx="392" cy="184" r="24" fill="currentColor" />
//               </svg>
//             </span>
//             <span className="tm_btn_text">Print</span>
//           </button>
//         </div>
//       </div>

//       {/* Printable area */}
//       <div id="print_div" ref={printRef}>
//         {COPY_LABELS.map((copyLabel, idx) => {
//           const w = idx + 1;

//           return (
//             <div className="table-container" key={w}>
//               <table cellPadding="0" cellSpacing="0" className="table" id={`waybill_${w}`}>
//                 <tbody>
//                   <tr>
//                     <td>
//                       {/* Header: main logo + date + carrier logo + barcode */}
//                       <table cellPadding="5" cellSpacing="0" className="border1" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" width="30%">
//                               <img src={mainLogoUrl} width="120" alt="Logo" />
//                             </td>
//                             <td
//                               className="row-1-column-1"
//                               width="20%"
//                               style={{
//                                 verticalAlign: 'middle',
//                                 fontSize: 15,
//                                 textAlign: 'center'
//                               }}
//                             >
//                               <span>
//                                 <b>Date: </b>
//                                 {date}
//                               </span>
//                             </td>
//                             <td width="15%" style={{ verticalAlign: 'middle', textAlign: 'left' }}>
//                               {carrierLogo && <img style={{ maxWidth: '80px' }} src={carrierLogo} alt="Carrier Logo" />}
//                             </td>
//                             <td width="35%" style={{ verticalAlign: 'middle', textAlign: 'center' }}>
//                               <div style={{ padding: 0, overflow: 'auto', marginTop: 5 }}>
//                                 <span
//                                   style={{
//                                     display: 'flex',
//                                     justifyContent: 'center'
//                                   }}
//                                 >
//                                   <Barcode value={awb_no || ''} format="CODE128" height={40} width={1.5} displayValue={false} />
//                                 </span>
//                                 <div
//                                   style={{
//                                     clear: 'both',
//                                     width: '100%',
//                                     backgroundColor: '#FFFFFF',
//                                     color: '#000000',
//                                     textAlign: 'center',
//                                     fontSize: 15,
//                                     marginTop: 5
//                                   }}
//                                 >
//                                   {awb_no}
//                                 </div>
//                               </div>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* From / To + checkboxes */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <div
//                                 style={{
//                                   display: 'flex',
//                                   justifyContent: 'space-between'
//                                 }}
//                               >
//                                 <span>
//                                   <b>1.From</b>
//                                 </span>
//                                 <span>
//                                   <b>
//                                     Drop Off <input type="checkbox" />
//                                   </b>
//                                 </span>
//                               </div>
//                             </td>
//                             <td width="50%">
//                               <div
//                                 style={{
//                                   display: 'flex',
//                                   justifyContent: 'space-between'
//                                 }}
//                               >
//                                 <span>
//                                   <b>4.To</b>
//                                 </span>
//                                 <span>
//                                   <b>
//                                     Self Collect <input type="checkbox" />
//                                   </b>
//                                 </span>
//                               </div>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Names */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>Shipper&apos;s Name: {pickupAddress?.name}</b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>
//                                 <b>Recipient&apos;s Name: {shippingAddress?.full_name}</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Phones */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>Shipper&apos;s Phone: {pickupAddress?.phone}</b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>
//                                 <b>Recipient&apos;s Phone: {shippingAddress?.mobile_no}</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* City/State/Pincode From & To */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>City: </b>
//                                 {pickupAddress?.city}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="20%">
//                               <p>
//                                 <b>State: </b>
//                                 {pickupAddress?.state}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>Pincode: </b>
//                                 {pickupAddress?.pin}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>City: </b>
//                                 {shippingAddress?.city}
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="20%">
//                               <p>
//                                 <b>State: </b>
//                                 {shippingAddress?.state}
//                               </p>
//                             </td>
//                             <td style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
//                               <p>
//                                 <b>Pincode: </b>
//                                 {shippingAddress?.pincode}
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Street names */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 20 }} width="50%">
//                               <p>
//                                 <b>Street Name: </b>
//                                 {pickupAddress?.address}
//                               </p>
//                             </td>
//                             <td style={{ marginBottom: 0, paddingBottom: 20 }} width="50%">
//                               <p>
//                                 <b>Street Name: </b>
//                                 {shippingAddress?.address}
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* GST Nos */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p style={{ textTransform: 'uppercase' }}>
//                                 <b>GST No: </b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p style={{ textTransform: 'uppercase' }}>
//                                 <b>GST No: </b>
//                                 {shippingAddress?.gstin}
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Shipment info / MOT / handling */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>2.Shipment&apos;s Information</b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>
//                                 <b>Client/Store/Address Code:</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
//                               <p>
//                                 <b>SHIPPER&apos;S REFERENCE NO. (25 characters): </b>
//                               </p>
//                               <p style={{ fontSize: 15 }}>{order_id}</p>
//                             </td>
//                             <td className="row-1-column-1" width="20%">
//                               <p>
//                                 <b>5.MOT:</b>
//                               </p>
//                               <p>
//                                 Air <input type="checkbox" />
//                               </p>
//                               <p>
//                                 Ground <input type="checkbox" />
//                               </p>
//                             </td>
//                             <td width="30%">
//                               <p>
//                                 <b>6.SPECIAL HANDLING:</b>
//                               </p>
//                               <span>
//                                 FRAGILE <input type="checkbox" />
//                               </span>
//                               <span>
//                                 {' '}
//                                 HEAVY (&gt;30 KG) <input type="checkbox" />
//                               </span>
//                               <br />
//                               <span>
//                                 DG <input type="checkbox" />
//                               </span>
//                               <span>
//                                 {' '}
//                                 VAL CARGO. <input type="checkbox" />
//                               </span>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Invoice / EWBN / note */}
//                       <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="25%">
//                               <p>
//                                 <b>Invoice No: </b>
//                               </p>
//                             </td>
//                             <td className="row-1-column-1" width="25%">
//                               <p>
//                                 <b>EWBN: </b>
//                               </p>
//                             </td>
//                             <td width="50%">
//                               <p>Note : If the product value invoice is damaged or lost, the amount will not exceed Rs. 2000</p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>

//                       {/* Middle big area: left (value/dimension) + right (payment) */}
//                       <div style={{ display: 'flex' }}>
//                         {/* Left */}
//                         <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="50%">
//                           <tbody>
//                             <tr>
//                               <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="35%">
//                                 <p>
//                                   <b>
//                                     TOTAL INVOICE VALUE:{' '}
//                                     <span style={{ fontSize: 15 }}>
//                                       <b>{Math.round(total_amount || 0)}</b>
//                                     </span>
//                                   </b>
//                                 </p>
//                               </td>
//                               <td width="40%">
//                                 <p>
//                                   <b>
//                                     AWB Number: <span style={{ fontSize: 15 }}>{awb_no}</span>
//                                   </b>
//                                 </p>
//                                 <p>{seller?.name}</p>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 0,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <b>BOXES DIMENSION (LxWxH) cm</b>
//                               </td>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 0,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <b>DESCRIPTION</b>
//                               </td>
//                               <td
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 0,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="30%"
//                               >
//                                 <b>TOTAL WEIGHT</b>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <u style={{ fontSize: 12 }}>
//                                   {firstProduct.quantity} : {length}*{breadth}*{height}
//                                 </u>
//                               </td>
//                               <td
//                                 className="row-1-column-1"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="35%"
//                               >
//                                 <p>{firstProduct.product_name}</p>
//                               </td>
//                               <td
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="30%"
//                               >
//                                 <p>{dead_weight}KGS</p>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>

//                         {/* Right – payment details */}
//                         <table
//                           cellPadding="5"
//                           cellSpacing="0"
//                           style={{
//                             borderRight: '1px solid #000000',
//                             borderBottom: '1px solid #000000'
//                           }}
//                           width="50%"
//                         >
//                           <tbody>
//                             <tr>
//                               <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="40%">
//                                 <p>
//                                   <b>Payment Mode:</b>
//                                 </p>
//                                 <p>{payment_mode === 'COD' ? 'COD' : payment_mode}</p>
//                                 <p>COD Amount : ₹{cod_amount}</p>
//                                 <span>
//                                   CHEQUE ON DELIVERY
//                                   <input type="checkbox" />
//                                 </span>
//                                 <br />
//                                 CHEQUE BENEFICIARY&apos;S NAME:&nbsp;
//                                 <span>.................................</span>
//                               </td>
//                               <td width="60%">
//                                 <p>
//                                   <b>Payment:</b>
//                                 </p>
//                                 <span>Freight Charge: ₹{shipping_charge}</span>
//                                 <br />
//                                 <span>
//                                   Collective Amount / Code :{' '}
//                                   <input
//                                     className="lcharge colCharge"
//                                     type="text"
//                                     value={colCharge}
//                                     onChange={handleNumberChange(setColCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span>
//                                   Stationary Charges :{' '}
//                                   <input
//                                     className="lcharge satCharge"
//                                     type="text"
//                                     value={satCharge}
//                                     onChange={handleNumberChange(setSatCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span>
//                                   Hamali / Handling Charges :{' '}
//                                   <input
//                                     className="lcharge HamCharge"
//                                     type="text"
//                                     value={hamCharge}
//                                     onChange={handleNumberChange(setHamCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span>
//                                   WP/SMS/ACK Oth Charges :{' '}
//                                   <input
//                                     className="lcharge OthCharge"
//                                     type="text"
//                                     value={othCharge}
//                                     onChange={handleNumberChange(setOthCharge)}
//                                   />
//                                 </span>
//                                 <br />
//                                 <span style={{ fontSize: 'small' }}>
//                                   <b>
//                                     Grand Total : ₹ <span className="grand-total">{grandTotal}</span>
//                                   </b>
//                                 </span>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>
//                       </div>

//                       {/* Bottom section: signatures, docs, footer */}
//                       <div style={{ display: 'flex' }}>
//                         {/* Left bottom */}
//                         <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="50%">
//                           <tbody>
//                             <tr>
//                               <td className="row-1-column-2" style={{ marginBottom: 0, paddingBottom: 10 }} width="100%">
//                                 <p>TOTAL NUMBER OF BOXES: {firstProduct.quantity}</p>
//                                 <p>
//                                   DOCUMENT RECEIVED:{' '}
//                                   <span>
//                                     INVOICE ( )<input type="checkbox" />
//                                   </span>{' '}
//                                   <span>
//                                     TAX FORMS ( )<input type="checkbox" />
//                                   </span>{' '}
//                                   <span>
//                                     OTHERS ( )<input type="checkbox" />
//                                   </span>
//                                 </p>
//                                 <p>No. Of DOCUMENTS:</p>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-2"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10,
//                                   borderTop: '1px solid'
//                                 }}
//                                 width="100%"
//                               >
//                                 <b>REQUIRED SIGNATURE - ORIGIN:</b>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td
//                                 className="row-1-column-2"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 10
//                                 }}
//                                 width="100%"
//                               >
//                                 <div
//                                   style={{
//                                     display: 'flex',
//                                     justifyContent: 'space-between'
//                                   }}
//                                 >
//                                   <span>EMP ID:..............</span>
//                                   <span>SHIPPER&apos;S SIGN:..............</span>
//                                 </div>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>

//                         {/* Right bottom */}
//                         <table
//                           cellPadding="5"
//                           cellSpacing="0"
//                           style={{
//                             borderRight: '1px solid #000000',
//                             borderBottom: '1px solid #000000'
//                           }}
//                           width="50%"
//                         >
//                           <tbody>
//                             <tr>
//                               <td
//                                 className="row-1-column-2"
//                                 style={{
//                                   marginBottom: 0,
//                                   paddingBottom: 30
//                                 }}
//                                 width="40%"
//                               >
//                                 <b>REQUIRED SIGNATURE - DESTINATION:</b>
//                                 <p>RECIPIENT&apos;S SIGNATURE AND STAMP:</p>
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="row-1-column-2" style={{ marginBottom: 0, paddingBottom: 0 }} width="40%">
//                                 <div
//                                   style={{
//                                     display: 'flex',
//                                     justifyContent: 'space-between'
//                                   }}
//                                 >
//                                   <span>DATE..............</span>
//                                   <span>TIME..............</span>
//                                 </div>
//                               </td>
//                             </tr>
//                           </tbody>
//                         </table>
//                       </div>

//                       {/* Footer line with copy label */}
//                       <table
//                         cellPadding="5"
//                         cellSpacing="0"
//                         style={{
//                           borderLeft: '1px solid #000000',
//                           borderRight: '1px solid #000000',
//                           borderBottom: '1px solid #000000'
//                         }}
//                         width="100%"
//                       >
//                         <tbody>
//                           <tr>
//                             <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 5 }} width="70%">
//                               <p>
//                                 Evargo service private limited, Gemstar Commercial Complex, Ramchandra Lane Extn Road, Malad West, Mumbai -
//                                 400064 <br />
//                                 CONTACT NUMBER: +91 9653333080 <br />
//                                 FOR TERMS & CONDITIONS, VISIT{' '}
//                                 <a href="https://evargoservices.com/" target="_blank" rel="noreferrer">
//                                   www.evargoservices.com{' '}
//                                 </a>
//                               </p>
//                             </td>
//                             <td className="row-1-column-2" style={{ paddingTop: 35, textAlign: 'right' }} width="30%">
//                               <p>
//                                 <b>{copyLabel}</b>
//                               </p>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default WaybillCopy;

// WaybillCopy.jsx
import React, { useState, useMemo, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import Barcode from 'react-barcode';
import './WaybillCopy.css';
import logo1 from '../../assets/images/logistic_logo.png';
import delhiverylogo from '../../assets/courier-logo/delhivery.png';

// Map delivery type -> logo
const carrierLogoMap = {
  Express: '/assets/courier_logos/delhivery.png',
  Surface: '/assets/courier_logos/delhivery.png',
  delhivery: delhiverylogo,
  Amazon: '/assets/courier_logos/amazon.png',
  'xpressbees  Air': '/assets/courier_logos/xpressbees.png',
  BlueDart: '/assets/courier_logos/bluedart.png',
  'E kart': '/assets/courier_logos/ekart.png',
  'DTDC Surface': '/assets/courier_logos/dtdc.png',
  'E Come Docs': '/assets/courier_logos/ekart.png',
  'Shree Maruti 0.5Kg': '/assets/courier_logos/shreeMaruti.png',
  'india post': '/assets/courier_logos/indiapost.jpg',
  shadowfax: '/assets/courier_logos/shadowfax.png'
};

const getCarrierLogo = (deliveryType) => {
  if (deliveryType === 'Express' || deliveryType === 'Surface') {
    return carrierLogoMap['Express'];
  }
  return carrierLogoMap[deliveryType] || null;
};

// Copy labels for w=1..5
const COPY_LABELS = ['SHIPPER COPY', 'ORIGIN/ACCOUNTS COPY', 'REGULATORY COPY', 'LM POD', 'RECIPIENT COPY'];

/**
 * Props expected:
 * order = {
 *   id,
 *   order_id,
 *   awb_no,
 *   date,
 *   time,
 *   delivery_type,
 *   payment_mode,
 *   shipping_charge,
 *   cod_amount,
 *   total_amount,
 *   length,
 *   breadth,
 *   height,
 *   dead_weight,
 *   shippingAddress: { full_name, mobile_no, address, city, state, pincode, gstin },
 *   pickupAddress: { name, phone, address, city, state, pin },
 *   seller: { name },
 *   products: [{ product_name, quantity }]
 * }
 *
 * isSelected: boolean   // if true, this waybill prints (you can drive this from your selection logic)
 */
const WaybillCopy = ({ order, isSelected = true }) => {
  const [colCharge, setColCharge] = useState('');
  const [satCharge, setSatCharge] = useState('');
  const [hamCharge, setHamCharge] = useState('');
  const [othCharge, setOthCharge] = useState('');

  // This ref points to the printable area
  const printRef = useRef(null);

  // react-to-print v3: use contentRef instead of content: () => node
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: order?.awb_no ? `Waybill_${order.awb_no}` : 'Waybill',
    pageStyle: `
      @page {
        size: A4 portrait;
        margin: 0;
      }
      body {
        margin: 0;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    `
  });

  if (!order) return null;

  const {
    awb_no,
    order_id,
    date,
    delivery_type,
    payment_mode,
    shipping_charge,
    cod_amount,
    total_amount,
    length,
    breadth,
    height,
    dead_weight,
    shippingAddress,
    pickupAddress,
    seller
  } = order;

  const carrierLogo = getCarrierLogo(delivery_type);

  const firstProduct = order?.products?.[0] || {
    product_name: '',
    quantity: ''
  };

  const grandTotal = useMemo(() => {
    const base = Number(shipping_charge || 0);
    const c = Number(colCharge || 0);
    const s = Number(satCharge || 0);
    const h = Number(hamCharge || 0);
    const o = Number(othCharge || 0);
    return base + c + s + h + o;
  }, [shipping_charge, colCharge, satCharge, hamCharge, othCharge]);

  const handleNumberChange = (setter) => (e) => {
    const value = e.target.value;
    if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
      setter(value);
    }
  };

  return (
    <div className="waybill-wrapper">
      {/* PRINT BUTTON (won't appear in the print) */}
      {isSelected && (
        <div className="no-print" style={{ marginBottom: '10px' }}>
          <button className="tm_invoice_btn tm_color1" onClick={handlePrint}>
            <span className="tm_btn_icon">🖨️</span>
            <span className="tm_btn_text">Print Waybill</span>
          </button>
        </div>
      )}

      {/* PRINT AREA: ONLY THIS DIV WILL PRINT */}
      <div
        className={`bg waybill-print-area ${isSelected ? 'waybill-selected' : 'waybill-not-selected'}`}
        ref={printRef}
      >
        {/* Main container that holds 5 copies */}
        <div className="waybill-page">
          {COPY_LABELS.map((copyLabel, idx) => {
            const w = idx + 1;

            return (
              <div className="table-container" key={w}>
                <table cellPadding="0" cellSpacing="0" className="table" id={`waybill_${w}`}>
                  <tbody>
                    <tr>
                      <td className='nob'>
                        {/* Header: main logo + date + carrier logo + barcode */}
                        <table cellPadding="5" cellSpacing="0" className="border1" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" width="30%">
                                <img src={logo1} width="120" alt="Logo" />
                              </td>
                              <td
                                className="row-1-column-1"
                                width="20%"
                                style={{
                                  verticalAlign: 'middle',
                                  fontSize: 15,
                                  textAlign: 'center'
                                }}
                              >
                                <span>
                                  <b>Date: </b>
                                  {date}
                                </span>
                              </td>
                              <td width="15%" style={{ verticalAlign: 'middle', textAlign: 'left' }}>
                                {carrierLogo && (
                                  <img style={{ maxWidth: '80px' }} src={carrierLogo} alt="Carrier Logo" />
                                )}
                              </td>
                              <td width="35%" style={{ verticalAlign: 'middle', textAlign: 'center' }}>
                                <div style={{ padding: 0, overflow: 'auto', marginTop: 5 }}>
                                  <span
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'center'
                                    }}
                                  >
                                    <Barcode
                                      value={awb_no || ''}
                                      format="CODE128"
                                      height={40}
                                      width={1.5}
                                      displayValue={false}
                                    />
                                  </span>
                                  <div
                                    style={{
                                      clear: 'both',
                                      width: '100%',
                                      backgroundColor: '#FFFFFF',
                                      color: '#000000',
                                      textAlign: 'center',
                                      fontSize: 15,
                                      marginTop: 5
                                    }}
                                  >
                                    {awb_no}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* From / To + checkboxes */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between'
                                  }}
                                >
                                  <span>
                                    <b>1.From</b>
                                  </span>
                                  <span>
                                    <b>
                                      Drop Off <input type="checkbox" />
                                    </b>
                                  </span>
                                </div>
                              </td>
                              <td width="50%">
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between'
                                  }}
                                >
                                  <span>
                                    <b>4.To</b>
                                  </span>
                                  <span>
                                    <b>
                                      Self Collect <input type="checkbox" />
                                    </b>
                                  </span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Names */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
                                <p>
                                  <b>Shipper&apos;s Name: {pickupAddress?.name}</b>
                                </p>
                              </td>
                              <td width="50%">
                                <p>
                                  <b>Recipient&apos;s Name: {shippingAddress?.full_name}</b>
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Phones */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
                                <p>
                                  <b>Shipper&apos;s Phone: {pickupAddress?.phone}</b>
                                </p>
                              </td>
                              <td width="50%">
                                <p>
                                  <b>Recipient&apos;s Phone: {shippingAddress?.mobile_no}</b>
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* City/State/Pincode From & To */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
                                <p>
                                  <b>City: </b>
                                  {pickupAddress?.city}
                                </p>
                              </td>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="20%">
                                <p>
                                  <b>State: </b>
                                  {pickupAddress?.state}
                                </p>
                              </td>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
                                <p>
                                  <b>Pincode: </b>
                                  {pickupAddress?.pin}
                                </p>
                              </td>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
                                <p>
                                  <b>City: </b>
                                  {shippingAddress?.city}
                                </p>
                              </td>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 7 }} width="20%">
                                <p>
                                  <b>State: </b>
                                  {shippingAddress?.state}
                                </p>
                              </td>
                              <td style={{ marginBottom: 0, paddingBottom: 7 }} width="15%">
                                <p>
                                  <b>Pincode: </b>
                                  {shippingAddress?.pincode}
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Street names */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 20 }} width="50%">
                                <p>
                                  <b>Street Name: </b>
                                  {pickupAddress?.address}
                                </p>
                              </td>
                              <td style={{ marginBottom: 0, paddingBottom: 20 }} width="50%">
                                <p>
                                  <b>Street Name: </b>
                                  {shippingAddress?.address}
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* GST Nos */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
                                <p style={{ textTransform: 'uppercase' }}>
                                  <b>GST No: </b>
                                </p>
                              </td>
                              <td width="50%">
                                <p style={{ textTransform: 'uppercase' }}>
                                  <b>GST No: </b>
                                  {shippingAddress?.gstin}
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Shipment info / MOT / handling */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
                                <p>
                                  <b>2.Shipment&apos;s Information</b>
                                </p>
                              </td>
                              <td width="50%">
                                <p>
                                  <b>Client/Store/Address Code:</b>
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="50%">
                                <p>
                                  <b>SHIPPER&apos;S REFERENCE NO. (25 characters): </b>
                                </p>
                                <p style={{ fontSize: 15 }}>{order_id}</p>
                              </td>
                              <td className="row-1-column-1" width="20%">
                                <p>
                                  <b>5.MOT:</b>
                                </p>
                                <p>
                                  Air <input type="checkbox" />
                                </p>
                                <p>
                                  Ground <input type="checkbox" />
                                </p>
                              </td>
                              <td width="30%">
                                <p>
                                  <b>6.SPECIAL HANDLING:</b>
                                </p>
                                <span>
                                  FRAGILE <input type="checkbox" />
                                </span>
                                <span>
                                  {' '}
                                  HEAVY (&gt;30 KG) <input type="checkbox" />
                                </span>
                                <br />
                                <span>
                                  DG <input type="checkbox" />
                                </span>
                                <span>
                                  {' '}
                                  VAL CARGO. <input type="checkbox" />
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Invoice / EWBN / note */}
                        <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="100%">
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="25%">
                                <p>
                                  <b>Invoice No: </b>
                                </p>
                              </td>
                              <td className="row-1-column-1" width="25%">
                                <p>
                                  <b>EWBN: </b>
                                </p>
                              </td>
                              <td width="50%">
                                <p>Note : If the product value invoice is damaged or lost, the amount will not exceed Rs. 2000</p>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Middle big area: left (value/dimension) + right (payment) */}
                        <div style={{ display: 'flex' }}>
                          {/* Left */}
                          <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="50%">
                            <tbody>
                              <tr>
                                <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="35%">
                                  <p>
                                    <b>
                                      TOTAL INVOICE VALUE:{' '}
                                      <span style={{ fontSize: 15 }}>
                                        <b>{Math.round(total_amount || 0)}</b>
                                      </span>
                                    </b>
                                  </p>
                                </td>
                                <td width="40%">
                                  <p>
                                    <b>
                                      AWB Number: <span style={{ fontSize: 15 }}>{awb_no}</span>
                                    </b>
                                  </p>
                                  <p>{seller?.name}</p>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  className="row-1-column-1"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 0,
                                    borderTop: '1px solid'
                                  }}
                                  width="35%"
                                >
                                  <b>BOXES DIMENSION (LxWxH) cm</b>
                                </td>
                                <td
                                  className="row-1-column-1"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 0,
                                    borderTop: '1px solid'
                                  }}
                                  width="35%"
                                >
                                  <b>DESCRIPTION</b>
                                </td>
                                <td
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 0,
                                    borderTop: '1px solid'
                                  }}
                                  width="30%"
                                >
                                  <b>TOTAL WEIGHT</b>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  className="row-1-column-1"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 10,
                                    borderTop: '1px solid'
                                  }}
                                  width="35%"
                                >
                                  <u style={{ fontSize: 12 }}>
                                    {firstProduct.quantity} : {length}*{breadth}*{height}
                                  </u>
                                </td>
                                <td
                                  className="row-1-column-1"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 10,
                                    borderTop: '1px solid'
                                  }}
                                  width="35%"
                                >
                                  <p>{firstProduct.product_name}</p>
                                </td>
                                <td
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 10,
                                    borderTop: '1px solid'
                                  }}
                                  width="30%"
                                >
                                  <p>{dead_weight}KGS</p>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          {/* Right – payment details */}
                          <table
                            cellPadding="5"
                            cellSpacing="0"
                            style={{
                              borderRight: '1px solid #000000',
                              borderBottom: '1px solid #000000'
                            }}
                            width="50%"
                          >
                            <tbody>
                              <tr>
                                <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 0 }} width="40%">
                                  <p>
                                    <b>Payment Mode:</b>
                                  </p>
                                  <p>{payment_mode === 'COD' ? 'COD' : payment_mode}</p>
                                  <p>COD Amount : ₹{cod_amount}</p>
                                  <span>
                                    CHEQUE ON DELIVERY
                                    <input type="checkbox" />
                                  </span>
                                  <br />
                                  CHEQUE BENEFICIARY&apos;S NAME:&nbsp;
                                  <span>.................................</span>
                                </td>
                                <td width="60%">
                                  <p>
                                    <b>Payment:</b>
                                  </p>
                                  <span>Freight Charge: ₹{shipping_charge}</span>
                                  <br />
                                  <span>
                                    Collective Amount / Code :{' '}
                                    <input
                                      className="lcharge colCharge"
                                      type="text"
                                      value={colCharge}
                                      onChange={handleNumberChange(setColCharge)}
                                    />
                                  </span>
                                  <br />
                                  <span>
                                    Stationary Charges :{' '}
                                    <input
                                      className="lcharge satCharge"
                                      type="text"
                                      value={satCharge}
                                      onChange={handleNumberChange(setSatCharge)}
                                    />
                                  </span>
                                  <br />
                                  <span>
                                    Hamali / Handling Charges :{' '}
                                    <input
                                      className="lcharge HamCharge"
                                      type="text"
                                      value={hamCharge}
                                      onChange={handleNumberChange(setHamCharge)}
                                    />
                                  </span>
                                  <br />
                                  <span>
                                    WP/SMS/ACK Oth Charges :{' '}
                                    <input
                                      className="lcharge OthCharge"
                                      type="text"
                                      value={othCharge}
                                      onChange={handleNumberChange(setOthCharge)}
                                    />
                                  </span>
                                  <br />
                                  <span style={{ fontSize: 'small' }}>
                                    <b>
                                      Grand Total : ₹ <span className="grand-total">{grandTotal}</span>
                                    </b>
                                  </span>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Bottom section: signatures, docs, footer */}
                        <div style={{ display: 'flex' }}>
                          {/* Left bottom */}
                          <table cellPadding="5" cellSpacing="0" className="border-3-sides" width="50%">
                            <tbody>
                              <tr>
                                <td className="row-1-column-2" style={{ marginBottom: 0, paddingBottom: 10 }} width="100%">
                                  <p>TOTAL NUMBER OF BOXES: {firstProduct.quantity}</p>
                                  <p>
                                    DOCUMENT RECEIVED:{' '}
                                    <span>
                                      INVOICE ( )<input type="checkbox" />
                                    </span>{' '}
                                    <span>
                                      TAX FORMS ( )<input type="checkbox" />
                                    </span>{' '}
                                    <span>
                                      OTHERS ( )<input type="checkbox" />
                                    </span>
                                  </p>
                                  <p>No. Of DOCUMENTS:</p>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  className="row-1-column-2"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 10,
                                    borderTop: '1px solid'
                                  }}
                                  width="100%"
                                >
                                  <b>REQUIRED SIGNATURE - ORIGIN:</b>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  className="row-1-column-2"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 10
                                  }}
                                  width="100%"
                                >
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between'
                                    }}
                                  >
                                    <span>EMP ID:..............</span>
                                    <span>SHIPPER&apos;S SIGN:..............</span>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          {/* Right bottom */}
                          <table
                            cellPadding="5"
                            cellSpacing="0"
                            style={{
                              borderRight: '1px solid #000000',
                              borderBottom: '1px solid #000000'
                            }}
                            width="50%"
                          >
                            <tbody>
                              <tr>
                                <td
                                  className="row-1-column-2"
                                  style={{
                                    marginBottom: 0,
                                    paddingBottom: 30
                                  }}
                                  width="40%"
                                >
                                  <b>REQUIRED SIGNATURE - DESTINATION:</b>
                                  <p>RECIPIENT&apos;S SIGNATURE AND STAMP:</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="row-1-column-2" style={{ marginBottom: 0, paddingBottom: 0 }} width="40%">
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between'
                                    }}
                                  >
                                    <span>DATE..............</span>
                                    <span>TIME..............</span>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Footer line with copy label */}
                        <table
                          cellPadding="5"
                          cellSpacing="0"
                          style={{
                            borderLeft: '1px solid #000000',
                            borderRight: '1px solid #000000',
                            borderBottom: '1px solid #000000'
                          }}
                          width="100%"
                        >
                          <tbody>
                            <tr>
                              <td className="row-1-column-1" style={{ marginBottom: 0, paddingBottom: 5 }} width="70%">
                                <p>
                                  Evargo service private limited, Gemstar Commercial Complex, Ramchandra Lane Extn Road, Malad West, Mumbai -
                                  400064 <br />
                                  CONTACT NUMBER: +91 9653333080 <br />
                                  FOR TERMS & CONDITIONS, VISIT{' '}
                                  <a href="https://evargoservices.com/" target="_blank" rel="noreferrer">
                                    www.evargoservices.com{' '}
                                  </a>
                                </p>
                              </td>
                              <td className="row-1-column-2" style={{ paddingTop: 35, textAlign: 'right' }} width="30%">
                                <p>
                                  <b>{copyLabel}</b>
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WaybillCopy;
