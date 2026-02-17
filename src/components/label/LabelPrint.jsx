// import React, { useState } from 'react';
// import Barcode from 'react-barcode';
// import './LabelPrint.css';

// // logos
// import logo1 from '../../assets/images/logistic_logo.png';
// import delhiverylogo from '../../assets/courier-logo/delhivery.png';
// import shiprocketlogo from '../../assets/courier-logo/shiprocket.png';

// // Map Provider → Logos (extend later easily)
// const carrierLogoMap = {
//   shiprocket: shiprocketlogo,
//   delhivery: delhiverylogo,
//   surface: delhiverylogo,
//   express: delhiverylogo,
//   manual: delhiverylogo
// };

// const getCarrierLogo = (provider) => carrierLogoMap[String(provider)?.toLowerCase()] || null;

// // ======================= Single Label Printing Component ==========================
// const SingleLabel = ({ order }) => {
//   if (!order) return null;

//   // ---------------- API → UI Mapping ----------------
//   const awb_no = order?.awb_number || 'AWB-PENDING';
//   const order_id = order?.order_id || '-';
//   const delivery_type = order?.courier_name || 'manual';
//   const order_date = order?.date_time || '-';
//   const payment_mode = order?.payment_info?.payment_mode;
//   const total_amount = order?.total_amount?.replace('INR ', '').replace('/-', '').trim();

//   const shippingAddress = {
//     full_name: order?.shipping_address?.name,
//     address: order?.shipping_address?.address,
//     city: order?.shipping_address?.city_pin,
//     pincode: order?.destination_pincode,
//     mobile_no: order?.shipping_address?.mobile
//   };

//   const seller = { name: order?.seller_details?.name };

//   const products =
//     order?.items?.map((it) => ({
//       product_name: it.product_qt,
//       quantity: it.product_qt?.match(/\((\d+)\)/)?.[1] || 1,
//       unit_price: it.total
//     })) ?? [];

//   const pickupAddress = {
//     raddress: order?.return_address,
//     rcity: '-',
//     rpincode: order?.seller_details?.pin
//   };

//   const carrierLogo = getCarrierLogo(delivery_type);

//   // ======================== UI ==========================
//   return (
//     <div className="label-wrapper">
//       <table className="table" cellPadding="0" cellSpacing="0">
//         <tbody>
//           <tr>
//             <td>
//               {/* HEADER */}
//               <table cellPadding="5" className="border-top-bottom" width="100%">
//                 <tbody>
//                   <tr>
//                     <td width="50%" className="right-side">
//                       <img style={{ maxWidth: '80px' }} src={logo1} alt="logo" />
//                     </td>

//                     <td width="50%" style={{ textAlign: 'right' }}>
//                       {carrierLogo && <img style={{ maxWidth: '80px' }} src={carrierLogo} alt="carrier" />}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               {/* AWB */}
//               <table cellPadding="5" className="border-3-sides" width="100%">
//                 <tbody>
//                   <tr>
//                     <td width="80%" style={{ textAlign: 'center' }}>
//                       <Barcode value={awb_no} height={40} width={2.7} displayValue={false} />
//                       <tr style={{ display: 'flex', gap: '70px', width: '100%', justifyContent: 'flex-end' }}>
//                         <b style={{ letterSpacing: 2 }}>AWB: {awb_no}</b>
//                         <strong style={{ fontSize: 14, textAlign: 'right' }}>{shippingAddress?.pincode}</strong>
//                       </tr>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               {/* SHIPPING ADDRESS */}
//               <table cellPadding="5" className="border-3-sides" width="100%">
//                 <tbody>
//                   <tr>
//                     <td width="70%" className="right-side">
//                       <b>Shipping Address</b>
//                       <br />
//                       <span style={{ fontSize: 12 }}>
//                         {shippingAddress.full_name}
//                         <br />
//                         {shippingAddress.address}
//                         <br />
//                         {shippingAddress.city} {shippingAddress.pincode}
//                         <br />
//                         Mob: {shippingAddress.mobile_no}
//                       </span>
//                     </td>
//                     <td width="30%" style={{ textAlign: 'center' }}>
//                       <b>{payment_mode}</b>
//                       <br />
//                       <small>{delivery_type.toUpperCase()}</small>
//                       <br />
//                       <b>₹{total_amount}</b>
//                       <br />
//                       <p >
//                         {order_date}
//                       </p>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               {/* PRODUCT TABLE */}
//               <table cellPadding="5" className="border-3-sides" width="100%">
//                 <tbody>
//                   <tr>
//                     <td colSpan="3" className="border-bottom-1">
//                       <p>
//                         <b>Seller:</b> {seller.name}{' '}
//                       </p>
//                     </td>
//                   </tr>

//                   <tr style={{ background: '#efefef' }}>
//                     <th className="border-bottom">Products</th>
//                     <th className="border-bottom">Qty</th>
//                     <th className="border-bottom-1">Price</th>
//                   </tr>

//                   {products.slice(0, 3).map((prod, i) => (
//                     <tr key={i}>
//                       <td className="border-bottom">{prod.product_name}</td>
//                       <td className="border-bottom">{prod.quantity}</td>
//                       <td className="border-bottom-1">{prod.unit_price}</td>
//                     </tr>
//                   ))}

//                   <tr>
//                     <td colSpan="2">
//                       <b>Total</b>
//                     </td>
//                     <td>
//                       <b>₹{total_amount}</b>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               {/* ORDER BARCODE + RETURN */}
//               <table className="border-3-sides" width="100%">
//                 <tbody>
//                   <tr>
//                     <td align="center" style={{ padding: '5px', flexDirection: 'column', display: 'flex', alignItems: 'center' }}>
//                       <Barcode value={order_id} height={30} width={2.7} displayValue={false} />
//                       <b>ORD NO: {order_id}</b>
//                     </td>
//                   </tr>
//                   <tr>
//                     <td style={{ fontSize: 10, padding: 5, borderTop: '1px solid' }}>
//                       <b>Return To:</b> {pickupAddress.raddress}, {pickupAddress.rpincode}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// };

// // ======================= Main Print Renderer ==========================
// const LabelPrint = ({ orders = [] }) => {
//   const [printMode, setPrintMode] = useState('FOUR_PER_A4');

//   const handlePrint = (mode) => {
//     setPrintMode(mode);
//     setTimeout(() => window.print(), 600);
//   };

//   // PRINT GRID LOGIC
//   const getOrdersForPrint = () => {
//     if (printMode === 'FOUR_PER_A4') {
//       // Simply return first 4 labels, regardless of COD/Prepaid
//       return orders.slice(0, 4);
//     }

//     // For full-page print
//     return orders;
//   };

//   const printList = getOrdersForPrint();

//   return (
//     <div className="bg">
//       {/* Controls */}
//       <div className="tm_hide_print control-panel">
//         <button className="tm_invoice_btn tm_color1" onClick={() => handlePrint('FOUR_PER_A4')}>
//           Print 3x4 Labels
//         </button>
//         <button className="tm_invoice_btn tm_color1" onClick={() => handlePrint('ONE_PER_PAGE')}>
//           Print A4
//         </button>
//       </div>

//       {/* SCREEN PREVIEW */}
//       <div className="screen-view tm_hide_print">
//         <h3 style={{ textAlign: 'center' }}>Preview ({orders.length} orders)</h3>
//         <div className="table-container">
//           {orders.map((o, i) => (
//             <SingleLabel key={i} order={o} />
//           ))}
//         </div>
//       </div>

//       {/* PRINT VIEW */}
//       <div id="label_print" className={`print-view-container ${printMode === 'FOUR_PER_A4' ? 'mode-four-per-a4' : 'mode-one-per-page'}`}>
//         {printList.map((o, i) => (
//           <SingleLabel key={i} order={o} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default LabelPrint;

// LabelPrint.jsx
import React, { useState } from 'react';
import Barcode from 'react-barcode';
import './LabelPrint.css';

// logos
import logo1 from '../../assets/images/logistic_logo.png';

// If you keep a provider-specific small map (e.g., provider keys like "shiprocket")
import shiprocketlogo from '../../assets/courier-logo/shiprocket.png';

// Import the courierLogos index file you posted (title-cased keys → image modules)
import courierLogos from '../../assets/courier-logo/index';

// Optional: a fallback default logo (uncomment if you have one)
// import defaultLogo from '../../assets/courier-logo/default.png';

/**
 * Helper: Try to match courier_name from API to a logo in courierLogos.
 * - Exact match (case-insensitive)
 * - Substring match (name contains key or key contains name)
 */
const findLogoByCourierName = (courierName) => {
  if (!courierName) return null;

  // Build normalized map (lowercase keys)
  const normalizedMap = Object.keys(courierLogos).reduce((acc, key) => {
    acc[key.toLowerCase()] = courierLogos[key];
    return acc;
  }, {});

  const name = String(courierName).trim().toLowerCase();

  // 1) exact match
  if (normalizedMap[name]) return normalizedMap[name];

  // 2) substring match
  // prefer the first reasonable substring hit
  const substringKey = Object.keys(normalizedMap).find((k) => {
    // match if courier_name contains the map key or vice-versa
    return name.includes(k) || k.includes(name);
  });

  if (substringKey) return normalizedMap[substringKey];

  return null;
};

/**
 * getCarrierLogo: prefer courier_name (smart), then provider_logo keys like "shiprocket".
 * Accepts the whole order object.
 */
/**
 * getCarrierLogo
 * Rules:
 * 1) Use courier_name if valid
 * 2) If courier_name is '-' or empty → fallback to provider_logo (as name)
 * 3) Resolve only via courierLogos (no provider logic)
 */
const getCarrierLogo = (order = {}) => {
  if (!order) return null;

  const rawCourierName = order?.courier_name;
  const rawProviderName = order?.provider_logo;

  // normalize helper
  const normalize = (v) => String(v || '').trim();

  // courier_name is INVALID if '-', empty, or whitespace
  const isCourierNameValid =
    rawCourierName &&
    normalize(rawCourierName) !== '-' &&
    normalize(rawCourierName) !== '';

  // choose name according to rule
  const effectiveName = isCourierNameValid
    ? normalize(rawCourierName)
    : normalize(rawProviderName);

  if (!effectiveName) return null;

  // 1) Try smart courier-name matching
  const logoFromCourierName = findLogoByCourierName(effectiveName);
  if (logoFromCourierName) return logoFromCourierName;

  // 2) Exact / case-insensitive key match
  const lower = effectiveName.toLowerCase();
  const exactKey = Object.keys(courierLogos).find(
    (k) => k.toLowerCase() === lower
  );

  if (exactKey) {
    return courierLogos[exactKey];
  }

  // 3) Nothing matched
  return null; // or defaultLogo
};



// ======================= Single Label Printing Component ==========================
const SingleLabel = ({ order }) => {
  if (!order) return null;

  // ---------------- API → UI Mapping ----------------
  const awb_no = order?.awb_number || 'AWB-PENDING';
  const order_id = order?.order_id || '-';
  const order_date = order?.date_time || '-';
  const payment_mode = order?.payment_info?.payment_mode || '-';
  const total_amount = (order?.total_amount || '').replace('INR ', '').replace('/-', '').trim() || '0';

  const shippingAddress = {
    full_name: order?.shipping_address?.name || '-',
    address: order?.shipping_address?.address || '-',
    city: order?.shipping_address?.city_pin || '-',
    pincode: order?.destination_pincode || '-',
    mobile_no: order?.shipping_address?.mobile || '-'
  };

  const seller = { name: order?.seller_details?.name || '-' };

  const products =
    (order?.items || []).map((it) => ({
      product_name: it.product_qt,
      quantity: it.product_qt?.match(/\((\d+)\)/)?.[1] || 1,
      unit_price: it.total
    })) ?? [];

  const pickupAddress = {
    raddress: order?.return_address || '-',
    rcity: '-',
    rpincode: order?.seller_details?.pin || '-'
  };

  // Prefer the smart logo resolution (pass whole order)
  const carrierLogo = getCarrierLogo(order);

  // A safe display string for courier/provider
  const displayDeliveryText = order?.courier_name || order?.provider_logo || 'MANUAL';

  // ======================== UI ==========================
  return (
    <div className="label-wrapper">
      <table className="table" cellPadding="0" cellSpacing="0">
        <tbody>
          <tr>
            <td>
              {/* HEADER */}
              <table cellPadding="5" className="border-top-bottom" width="100%">
                <tbody>
                  <tr>
                    <td width="50%" className="right-side">
                      <img style={{ maxWidth: '80px' }} src={logo1} alt="logo" />
                    </td>

                    <td width="50%" style={{ textAlign: 'right' }}>
                      {carrierLogo && <img style={{ maxWidth: '70px' }} src={carrierLogo} alt="carrier" />}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* AWB */}
              <table cellPadding="5" className="border-3-sides" width="100%">
                <tbody>
                  <tr>
                    <td width="80%" style={{ textAlign: 'center' }}>
                      <Barcode value={awb_no} height={40} width={2} displayValue={false} />
                      <div style={{ display: 'flex', gap: '70px', width: '100%', justifyContent: 'flex-end', marginTop: 6 }}>
                        <b style={{ letterSpacing: 2 }}>AWB: {awb_no}</b>
                        <strong style={{ fontSize: 14, textAlign: 'right' }}>{shippingAddress?.pincode}</strong>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* SHIPPING ADDRESS */}
              <table cellPadding="5" className="border-3-sides" width="100%">
                <tbody>
                  <tr>
                    <td width="70%" className="right-side">
                      <b>Shipping Address</b>
                      <br />
                      <span style={{ fontSize: 12 }}>
                        {shippingAddress.full_name}
                        <br />
                        {shippingAddress.address}
                        <br />
                        {shippingAddress.city}
                        {/* {shippingAddress.pincode} */}
                        <br />
                        Mob: {shippingAddress.mobile_no}
                      </span>
                    </td>
                    <td width="30%" style={{ textAlign: 'center' }}>
                      <b>{payment_mode}</b>
                      <br />
                      <small>{String(displayDeliveryText).toUpperCase()}</small>
                      <br />
                      <b>₹{total_amount}</b>
                      <br />
                      <p style={{ margin: '6px 0 0' }}>{order_date}</p>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* PRODUCT TABLE */}
              <table cellPadding="5" className="border-3-sides" width="100%">
                <tbody>
                  <tr>
                    <td colSpan="3" className="border-bottom-1">
                      <p style={{ margin: 0 }}>
                        <b>Seller:</b> {seller.name}{' '}
                      </p>
                    </td>
                  </tr>

                  <tr style={{ background: '#efefef' }}>
                    <th className="border-bottom">Products</th>
                    <th className="border-bottom">Qty</th>
                    <th className="border-bottom-1">Price</th>
                  </tr>

                  {products.slice(0, 3).map((prod, i) => (
                    <tr key={i}>
                      <td className="border-bottom">{prod.product_name}</td>
                      <td className="border-bottom">{prod.quantity}</td>
                      <td className="border-bottom-1">{prod.unit_price}</td>
                    </tr>
                  ))}

                  <tr>
                    <td colSpan="2">
                      <b>Total</b>
                    </td>
                    <td>
                      <b>₹{total_amount}</b>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* ORDER BARCODE + RETURN */}
              <table className="border-3-sides" width="100%">
                <tbody>
                  <tr>
                    <td align="center" style={{ padding: '5px', flexDirection: 'column', display: 'flex', alignItems: 'center' }}>
                      <Barcode value={order_id} height={30} width={2.5} displayValue={false} />
                      <b>ORD NO: {order_id}</b>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontSize: 10, padding: 5, borderTop: '1px solid' }}>
                      <b>Return To:</b> {pickupAddress.raddress}, {pickupAddress.rpincode}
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
};

// ======================= Main Print Renderer ==========================
const LabelPrint = ({ orders = [] }) => {
  const [printMode, setPrintMode] = useState('FOUR_PER_A4');

  const handlePrint = (mode) => {
    setPrintMode(mode);
    setTimeout(() => window.print(), 600);
  };

  // PRINT GRID LOGIC
  const getOrdersForPrint = () => {
    if (printMode === 'FOUR_PER_A4') {
      // Simply return first 4 labels, regardless of COD/Prepaid
      return orders.slice(0, 4);
    }

    // For full-page print
    return orders;
  };

  const printList = getOrdersForPrint();

  return (
    <div className="bg">
      {/* Controls */}
      <div className="tm_hide_print control-panel">
        <button className="tm_invoice_btn tm_color1" onClick={() => handlePrint('FOUR_PER_A4')}>
          Print A4
        </button>
        <button className="tm_invoice_btn tm_color1" onClick={() => handlePrint('ONE_PER_PAGE')}>
          Print 3x4
        </button>
      </div>

      {/* SCREEN PREVIEW */}
      <div className="screen-view tm_hide_print">
        <h3 style={{ textAlign: 'center' }}>Preview ({orders.length} orders)</h3>
        <div className="table-container">
          {orders.map((o, i) => (
            <SingleLabel key={i} order={o} />
          ))}
        </div>
      </div>

      {/* PRINT VIEW */}
      <div id="label_print" className={`print-view-container ${printMode === 'FOUR_PER_A4' ? 'mode-four-per-a4' : 'mode-one-per-page'}`}>
        {printList.map((o, i) => (
          <SingleLabel key={i} order={o} />
        ))}
      </div>
    </div>
  );
};

export default LabelPrint;
