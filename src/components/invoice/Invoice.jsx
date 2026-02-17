// // import React from 'react';
// // import { useSelector } from 'react-redux';
// // import { QRCodeSVG } from 'qrcode.react';
// // import logo from '../../assets/images/logistic_logo.png';
// // import './Invoice.css';

// // const Invoice = () => {
// //   const invoice = useSelector((state) => state.invoice.currentInvoice);

// //   if (!invoice) return null;

// //   const calculateGrandTotal = () => {
// //     return invoice.items.reduce((sum, item) => sum + item.total, 0).toFixed(2);
// //   };

// //   const grandTotal = calculateGrandTotal();

// //   return (
// //     <div className="invoice-page">
// //       <div className="invoice-paper">
// //         {/* Header */}
// //         <div className="invoice-header">
// //           <div className="invoice-header-left">
// //             <img src={logo} alt="Evargo Services" className="invoice-logo" />
// //           </div>

// //           <div className="invoice-header-center">
// //             <h1 className="invoice-title">INVOICE</h1>
// //           </div>

// //           <div className="invoice-header-right">
// //             <div className="invoice-info-box">
// //               <p>
// //                 <strong>Invoice No:</strong> {invoice.invoiceNo}
// //               </p>
// //               <p>
// //                 <strong>Invoice Date:</strong> {invoice.invoiceDate}
// //               </p>
// //               <p>
// //                 <strong>Shipping Partner:</strong> {invoice.shippingPartner}
// //               </p>
// //               <p>
// //                 <strong>Delivery:</strong> {invoice.deliveryType}
// //               </p>
// //               <p>
// //                 <strong>Payment Method:</strong> <span className="invoice-payment-method">{invoice.paymentMethod}</span>
// //               </p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Destination and Seller Details */}
// //         <div className="invoice-details-grid">
// //           <div className="invoice-card">
// //             <h2 className="invoice-card-title">Destination Details TO:</h2>
// //             <p>
// //               <strong>Full Name:</strong> {invoice.destination.fullName || 'N/A'}
// //             </p>
// //             <p>
// //               <strong>Address:</strong> {invoice.destination.address || 'N/A'}
// //             </p>
// //             <p>
// //               <strong>Mobile No:</strong> {invoice.destination.mobile || 'N/A'}
// //             </p>
// //             <p>
// //               <strong>GST NO:</strong> {invoice.destination.gstNo || 'N/A'}
// //             </p>
// //           </div>

// //           <div className="invoice-card">
// //             <h2 className="invoice-card-title">Seller Details TO:</h2>
// //             <p>
// //               <strong>Full Name:</strong> {invoice.seller.fullName || 'N/A'}
// //             </p>
// //             <p>
// //               <strong>Address:</strong> {invoice.seller.address || 'N/A'}
// //             </p>
// //             <p>
// //               <strong>Mobile No:</strong> {invoice.seller.mobile || 'N/A'}
// //             </p>
// //             <p>
// //               <strong>GST NO:</strong> {invoice.seller.gstNo || 'N/A'}
// //             </p>
// //           </div>
// //         </div>

// //         {/* Items Table */}
// //         <div className="invoice-table-container">
// //           <table className="invoice-table">
// //             <thead>
// //               <tr>
// //                 <th>S.No</th>
// //                 <th>Product Name</th>
// //                 <th className="text-center">QTY. (PSC)</th>
// //                 <th className="text-right">Price</th>
// //                 <th className="text-center">CGST</th>
// //                 <th className="text-center">SGST</th>
// //                 <th className="text-right">Total</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {invoice.items.map((item, index) => (
// //                 <tr key={item.sNo} className={index % 2 === 1 ? 'row-alt' : ''}>
// //                   <td>{item.sNo}</td>
// //                   <td>{item.productName}</td>
// //                   <td className="text-center">{item.qty}</td>
// //                   <td className="text-right">{item.price.toFixed(2)}</td>
// //                   <td className="text-center">{item.cgst.toFixed(1)}%</td>
// //                   <td className="text-center">{item.sgst.toFixed(1)}%</td>
// //                   <td className="text-right">{item.total.toFixed(2)}</td>
// //                 </tr>
// //               ))}

// //               <tr className="grand-total-row">
// //                 <td colSpan={6} className="text-right font-bold">
// //                   Grand Total
// //                 </td>
// //                 <td className="text-right font-bold">{grandTotal}</td>
// //               </tr>

// //               <tr className="payment-row">
// //                 <td colSpan={6} className="text-right font-bold payment-text">
// //                   {invoice.paymentMethod}
// //                 </td>
// //                 <td className="text-right font-bold payment-text">{grandTotal}</td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* Payment Details */}
// //         <div className="invoice-details-grid">
// //           <div className="invoice-card">
// //             <h2 className="invoice-card-title">Payment Detail</h2>

// //             <p>
// //               <strong>AWB NO:</strong> {invoice.awbNo}
// //             </p>

// //             <p className="mb-2">
// //               <strong>Invoice Paid Amount:</strong>
// //             </p>

// //             <div className="qr-wrapper">
// //               <div className="qr-box">
// //                 <QRCodeSVG value={`AWB:${invoice.awbNo}|Amount:${grandTotal}`} size={120} />
// //                 <span className="qr-caption">SCAN &amp; PAY</span>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="invoice-card">
// //             <h2 className="invoice-card-title">Notes:</h2>
// //             {invoice.notes.map((note, index) => (
// //               <p key={index} className="note-item">
// //                 {index + 1}. {note}
// //               </p>
// //             ))}
// //           </div>
// //         </div>

// //         <hr className="invoice-divider" />

// //         {/* Footer */}
// //         <div className="invoice-footer">
// //           <span className="invoice-footer-text">Evargo Services Private Limited - Values for Customers</span>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Invoice;

// // src/pages/Invoice/Invoice.jsx (adjust path as per your structure)

// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useLocation } from 'react-router-dom';
// import { QRCodeSVG } from 'qrcode.react';
// import logo from '../../assets/images/logistic_logo.png';
// import { fetchInvoice } from '../../api/myOrder/invoiceSlice';
// import './invoice.css';

// const Invoice = () => {
//   const dispatch = useDispatch();
//   const location = useLocation();

//   // Shipment passed via navigate('/shipment/invoice', { state: { shipment } })
//   const shipment = location.state?.shipment || null;

//   // Prefer DB _id (mapped as id) then logical orderId
//   const orderId = shipment?.id || shipment?._id || shipment?.orderId;

//   const invoiceState = useSelector((state) => state.invoice || {});
//   const { currentInvoice: invoice, loading, error } = invoiceState;

//   useEffect(() => {
//     if (orderId) {
//       dispatch(fetchInvoice({ orderId }));
//     }
//   }, [orderId, dispatch]);

//   const handlePrint = () => {
//     setTimeout(() => {
//       window.print();
//     }, 500);
//   };

//   const calculateGrandTotal = () => {
//     if (invoice?.totals?.grandTotal) {
//       return invoice.totals.grandTotal.toFixed(2);
//     }
//     if (!invoice?.items?.length) return '0.00';
//     const sum = invoice.items.reduce((acc, item) => acc + (item.total || 0), 0);
//     return sum.toFixed(2);
//   };

//   if (!orderId) {
//     return (
//       <div className="invoice-page">
//         <div className="invoice-paper">
//           <p>No order selected for invoice.</p>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="invoice-page">
//         <div className="invoice-paper">
//           <p>Loading invoice...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="invoice-page">
//         <div className="invoice-paper">
//           <p className="invoice-error">Failed to load invoice: {error}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!invoice) return null;

//   const grandTotal = calculateGrandTotal();

//   return (
//     <div className="invoice-page">
//       {/* Print Button */}
//       <div className="print-controls">
//         <button onClick={handlePrint} className="print-btn">
//           Print Invoice
//         </button>
//       </div>

//       <div className="invoice-paper">
//         {/* Header */}
//         <div className="invoice-header">
//           <div className="invoice-header-left">
//             <img src={logo} alt="Evargo Services" className="invoice-logo" />
//           </div>

//           <div className="invoice-header-center">
//             <h1 className="invoice-title">INVOICE</h1>
//           </div>

//           <div className="invoice-header-right">
//             <div className="invoice-info-box">
//               <p>
//                 <strong>Invoice No:</strong> {invoice.invoiceNo}
//               </p>
//               <p>
//                 <strong>Invoice Date:</strong> {invoice.invoiceDate}
//               </p>
//               <p>
//                 <strong>Shipping Partner:</strong> {invoice.shippingPartner}
//               </p>
//               <p>
//                 <strong>Delivery:</strong> {invoice.deliveryType}
//               </p>
//               <p>
//                 <strong>Payment Method:</strong> <span className="invoice-payment-method">{invoice.paymentMethod}</span>
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Destination and Seller Details */}
//         <div className="invoice-details-grid">
//           <div className="invoice-card">
//             <h2 className="invoice-card-title">Destination Details TO:</h2>
//             <p>
//               <strong>Full Name:</strong> {invoice.destination.fullName || 'N/A'}
//             </p>
//             <p>
//               <strong>Address:</strong> {invoice.destination.address || 'N/A'}
//             </p>
//             <p>
//               <strong>Mobile No:</strong> {invoice.destination.mobile || 'N/A'}
//             </p>
//             <p>
//               <strong>GST NO:</strong> {invoice.destination.gstNo || 'N/A'}
//             </p>
//           </div>

//           <div className="invoice-card">
//             <h2 className="invoice-card-title">Seller Details FROM:</h2>
//             <p>
//               <strong>Full Name:</strong> {invoice.seller.fullName || 'N/A'}
//             </p>
//             <p>
//               <strong>Address:</strong> {invoice.seller.address || 'N/A'}
//             </p>
//             <p>
//               <strong>Mobile No:</strong> {invoice.seller.mobile || 'N/A'}
//             </p>
//             <p>
//               <strong>GST NO:</strong> {invoice.seller.gstNo || 'N/A'}
//             </p>
//           </div>
//         </div>

//         {/* Items Table */}
//         <div className="invoice-table-container">
//           <table className="invoice-table">
//             <thead>
//               <tr>
//                 <th>S.No</th>
//                 <th>Product Name</th>
//                 <th className="text-center">QTY. (PCS)</th>
//                 <th className="text-right">Price</th>
//                 <th className="text-center">CGST</th>
//                 <th className="text-center">SGST</th>
//                 <th className="text-right">Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               {invoice.items.map((item, index) => (
//                 <tr key={item.sNo ?? index} className={index % 2 === 1 ? 'row-alt' : ''}>
//                   <td>{item.sNo}</td>
//                   <td>{item.productName}</td>
//                   <td className="text-center">{item.qty}</td>
//                   <td className="text-right">{item.price.toFixed(2)}</td>
//                   <td className="text-center">{item.cgst.toFixed(1)}%</td>
//                   <td className="text-center">{item.sgst.toFixed(1)}%</td>
//                   <td className="text-right">{item.total.toFixed(2)}</td>
//                 </tr>
//               ))}

//               <tr className="grand-total-row">
//                 <td colSpan={6} className="text-right font-bold">
//                   Grand Total
//                 </td>
//                 <td className="text-right font-bold">{grandTotal}</td>
//               </tr>

//               <tr className="payment-row">
//                 <td colSpan={6} className="text-right font-bold payment-text">
//                   {invoice.paymentMethod}
//                 </td>
//                 <td className="text-right font-bold payment-text">{grandTotal}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>

//         {/* Payment Details / QR */}
//         <div className="invoice-details-grid">
//           <div className="invoice-card">
//             <h2 className="invoice-card-title">Payment Detail</h2>

//             <p>
//               <strong>AWB NO:</strong> {invoice.awbNo}
//             </p>

//             <p className="mb-2">
//               <strong>Invoice Paid Amount:</strong>{' '}
//               {invoice.totals?.paidAmount?.toFixed ? invoice.totals.paidAmount.toFixed(2) : invoice.totals?.paidAmount || '0.00'}
//             </p>

//             {/* <div className="qr-wrapper">
//               <div className="qr-box">
//                 <QRCodeSVG
//                   value={`AWB:${invoice.awbNo}|Amount:${grandTotal}`}
//                   size={120}
//                 />
//                 <span className="qr-caption">SCAN &amp; PAY</span>
//               </div>
//             </div> */}
//           </div>

//           <div className="invoice-card">
//             <h2 className="invoice-card-title">Notes:</h2>
//             <p>
//               1.This invoice is self-prepared by the seller for transportation purposes only. The company holds no responsibility for the
//               goods once dispatched.
//             </p>
//             <p>2. Whether tax is payable under reverse charge or not is the responsibility of the buyer.</p>
//             {/* {(invoice.notes || []).map((note, index) => (
//               <p key={index} className="note-item">
//                 {index + 1}. {note}
//               </p>
//             ))} */}
//           </div>
//         </div>

//         <hr className="invoice-divider" />

//         {/* Footer */}
//         <div className="invoice-footer">
//           <span className="invoice-footer-text">Evargo Services Private Limited - Values for Customers</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Invoice;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import logo from '../../assets/images/logistic_logo.png';
import { fetchInvoice } from '../../api/myOrder/invoiceSlice';
import './invoice.css';

const Invoice = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  // ✅ shipments array (single or multiple)
  const shipments = location.state?.shipments || [];

  // ✅ extract orderIds
  const orderIds = shipments
    .map((s) => s?.id || s?._id || s?.orderId)
    .filter(Boolean);

  const invoiceState = useSelector((state) => state.invoice || {});
  const { invoices = [], loading, error } = invoiceState;

  // ✅ fetch invoice(s)
  useEffect(() => {
    if (orderIds.length) {
      dispatch(fetchInvoice({ orderIds }));
    }
  }, [orderIds.join(','), dispatch]);

  const handlePrint = () => {
    setTimeout(() => window.print(), 300);
  };

  const calculateGrandTotal = (invoice) => {
    if (invoice?.totals?.grandTotal) {
      return invoice.totals.grandTotal.toFixed(2);
    }
    if (!invoice?.items?.length) return '0.00';
    return invoice.items.reduce((a, i) => a + (i.total || 0), 0).toFixed(2);
  };

  // ---------- UI STATES ----------
  if (!orderIds.length) {
    return (
      <div className="invoice-page">
        <div className="invoice-paper">
          <p>No order selected for invoice.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="invoice-page">
        <div className="invoice-paper">
          <p>Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="invoice-page">
        <div className="invoice-paper">
          <p className="invoice-error">Failed to load invoice: {error}</p>
        </div>
      </div>
    );
  }

  if (!invoices.length) return null;

  // ---------- RENDER ----------
  return (
    <div className="invoice-page">
      {/* Print Button */}
      <div className="print-controls">
        <button onClick={handlePrint} className="print-btn">
          Print Invoice
        </button>
      </div>

      {invoices.map((invoice, index) => {
        const grandTotal = calculateGrandTotal(invoice);

        return (
          <div key={index} className="invoice-paper">
            {/* Header */}
            <div className="invoice-header">
              <div className="invoice-header-left">
                <img src={logo} alt="Evargo Services" className="invoice-logo" />
              </div>

              <div className="invoice-header-center">
                <h1 className="invoice-title">INVOICE</h1>
              </div>

              <div className="invoice-header-right">
                <div className="invoice-info-box">
                  <p><strong>Invoice No:</strong> {invoice.invoiceNo}</p>
                  <p><strong>Invoice Date:</strong> {invoice.invoiceDate}</p>
                  <p><strong>Shipping Partner:</strong> {invoice.shippingPartner}</p>
                  <p><strong>Delivery:</strong> {invoice.deliveryType}</p>
                  <p>
                    <strong>Payment Method:</strong>{' '}
                    <span className="invoice-payment-method">
                      {invoice.paymentMethod}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Destination & Seller */}
            <div className="invoice-details-grid">
              <div className="invoice-card">
                <h2 className="invoice-card-title">Destination Details TO:</h2>
                <p><strong>Name:</strong> {invoice.destination.fullName || 'N/A'}</p>
                <p><strong>Address:</strong> {invoice.destination.address || 'N/A'}</p>
                <p><strong>Mobile:</strong> {invoice.destination.mobile || 'N/A'}</p>
                <p><strong>GST:</strong> {invoice.destination.gstNo || 'N/A'}</p>
              </div>

              <div className="invoice-card">
                <h2 className="invoice-card-title">Seller Details FROM:</h2>
                <p><strong>Name:</strong> {invoice.seller.fullName || 'N/A'}</p>
                <p><strong>Address:</strong> {invoice.seller.address || 'N/A'}</p>
                <p><strong>Mobile:</strong> {invoice.seller.mobile || 'N/A'}</p>
                <p><strong>GST:</strong> {invoice.seller.gstNo || 'N/A'}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="invoice-table-container">
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Product</th>
                    <th className="text-center">Qty</th>
                    <th className="text-right">Price</th>
                    <th className="text-center">CGST</th>
                    <th className="text-center">SGST</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.sNo}</td>
                      <td>{item.productName}</td>
                      <td className="text-center">{item.qty}</td>
                      <td className="text-right">{item.price.toFixed(2)}</td>
                      <td className="text-center">{item.cgst.toFixed(1)}%</td>
                      <td className="text-center">{item.sgst.toFixed(1)}%</td>
                      <td className="text-right">{item.total.toFixed(2)}</td>
                    </tr>
                  ))}

                  <tr className="grand-total-row">
                    <td colSpan={6} className="text-right font-bold">Grand Total</td>
                    <td className="text-right font-bold">{grandTotal}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="invoice-footer">
              <span>Evargo Services Private Limited</span>
            </div>

            {/* Page break for print */}
            {index < invoices.length - 1 && <div className="page-break" />}
          </div>
        );
      })}
    </div>
  );
};

export default Invoice;
