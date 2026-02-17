// // // LabelPrintPage.jsx
// // import React from 'react';
// // import LabelPrint from './LabelPrint';

// // const dummyOrders = [
// //   {
// //     awb_no: 'AWB123456789',
// //     order_id: 'ORD-2025-0001',
// //     delivery_type: 'delhivery', // will show Delhivery logo (from map)
// //     payment_mode: 'COD',
// //     total_amount: 1299,
// //     date: '2025-12-04',
// //     time: '15:30',
// //     // Just using placeholder images as “barcodes” for now
// //     awbBarcode: 'https://via.placeholder.com/200x50?text=AWB+BARCODE',
// //     orderIdBarcode: 'https://via.placeholder.com/200x50?text=ORDER+BARCODE',
// //     shippingAddress: {
// //       full_name: 'Rahul Sharma',
// //       address: 'Flat 302, Sunshine Residency, Baner Road',
// //       mobile_no: '9876543210',
// //       city: 'Pune',
// //       pincode: '411045'
// //     },
// //     pickupAddress: {
// //       address: 'Warehouse 7, Hinjewadi Phase 2',
// //       city: 'Pune',
// //       pin: '411057',
// //       raddress: 'Return Hub, Kharadi Bypass',
// //       rcity: 'Pune',
// //       rpincode: '411014'
// //     },
// //     seller: {
// //       name: 'Yedeshwari Enterprises'
// //     },
// //     products: [
// //       {
// //         product_name: 'Wireless Mouse',
// //         quantity: 1,
// //         unit_price: 499
// //       },
// //       {
// //         product_name: 'Mechanical Keyboard',
// //         quantity: 1,
// //         unit_price: 800
// //       }
// //     ]
// //   },
// //   {
// //     awb_no: 'AWB987654321',
// //     order_id: 'ORD-2025-0002',
// //     delivery_type: 'delhivery', // will show Amazon logo
// //     payment_mode: 'Prepaid',
// //     total_amount: 899,
// //     date: '2025-12-04',
// //     time: '16:10',
// //     awbBarcode: 'https://via.placeholder.com/200x50?text=AWB+BARCODE',
// //     orderIdBarcode: 'https://via.placeholder.com/200x50?text=ORDER+BARCODE',
// //     shippingAddress: {
// //       full_name: 'Sneha Patil',
// //       address: 'B-502, Green Valley, Wakad',
// //       mobile_no: '9123456780',
// //       city: 'Pune',
// //       pincode: '411057'
// //     },
// //     pickupAddress: {
// //       address: 'Store 21, FC Road',
// //       city: 'Pune',
// //       pin: '411004',
// //       raddress: 'Return Center, Shivaji Nagar',
// //       rcity: 'Pune',
// //       rpincode: '411005'
// //     },
// //     seller: {
// //       name: 'Casfus Tech Store'
// //     },
// //     products: [
// //       {
// //         product_name: 'Bluetooth Earbuds',
// //         quantity: 1,
// //         unit_price: 899
// //       }
// //     ]
// //   }
// // ];

// // const LabelPrintPage = () => {
// //   return <LabelPrint orders={dummyOrders} />;
// // };

// // export default LabelPrintPage;

// // LabelPrintPage.jsx
// import { useSearchParams } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { useEffect } from 'react';
// import LabelPrint from './LabelPrint';
// import { fetchOrderLabel } from '../../api/myOrder/labelSlice'; // your slice

// const LabelPrintPage = () => {
//   const dispatch = useDispatch();
//   const [searchParams] = useSearchParams();

//   const orderId = searchParams.get('orderId'); // <-- query read

//   const { data, loading, error } = useSelector((s) => s.orderLabel);

//   useEffect(() => {
//     if (orderId) dispatch(fetchOrderLabel(orderId));
//   }, [orderId]);

//   if (loading) return <h2>Loading...</h2>;
//   if (error) return <h2 style={{ color: 'red' }}>{error}</h2>;

//   return <LabelPrint orders={data ? [data] : []} />;
// };

// export default LabelPrintPage;

import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import LabelPrint from './LabelPrint';
import { fetchOrderLabel } from '../../api/myOrder/labelSlice'; // your slice

const LabelPrintPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  // Single orderId OR multiple orderIds
  const orderId = searchParams.get('orderId'); // ?orderId=123
  const orderIdsParam = searchParams.get('orderIds'); // ?orderIds=123,456

  const { data, loading, error } = useSelector((s) => s.orderLabel);

  useEffect(() => {
    // Determine which IDs to fetch
    let idsToFetch = [];

    if (orderIdsParam) {
      // multiple IDs
      idsToFetch = orderIdsParam.split(',').map((id) => id.trim());
    } else if (orderId) {
      idsToFetch = [orderId];
    }

    if (idsToFetch.length > 0) {
      dispatch(fetchOrderLabel(idsToFetch));
    }
  }, [orderId, orderIdsParam, dispatch]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: 'red' }}>{error}</h2>;

  // Make sure orders is always an array
  const ordersArray = Array.isArray(data) ? data : data ? [data] : [];

  return <LabelPrint orders={ordersArray} />;
};

export default LabelPrintPage;
