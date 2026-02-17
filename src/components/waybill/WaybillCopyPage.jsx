// // WaybillCopyPage.jsx
// import React from 'react';
// import WaybillCopy from './WaybillCopy';

// const dummyOrder = {
//   id: 1,
//   order_id: 'ORD-2025-0001',
//   awb_no: 'AWB123456789',
//   date: '2025-12-04',
//   time: '16:00',
//   delivery_type: 'delhivery',
//   payment_mode: 'COD',
//   shipping_charge: 150,
//   cod_amount: 1299,
//   total_amount: 1299,
//   length: 30,
//   breadth: 20,
//   height: 10,
//   dead_weight: 2.5,
//   shippingAddress: {
//     full_name: 'Rahul Sharma',
//     mobile_no: '9876543210',
//     address: 'Flat 302, Sunshine Residency, Baner',
//     city: 'Pune',
//     state: 'Maharashtra',
//     pincode: '411045',
//     gstin: '27ABCDE1234F1Z5'
//   },
//   pickupAddress: {
//     name: 'Yedeshwari Logistics',
//     phone: '9527062715',
//     address: 'Warehouse 7, Hinjewadi Phase 2',
//     city: 'Pune',
//     state: 'Maharashtra',
//     pin: '411057'
//   },
//   seller: {
//     name: 'Yedeshwari Enterprises'
//   },
//   products: [
//     {
//       product_name: 'Electronics Item',
//       quantity: 1
//     }
//   ]
// };

// const WaybillCopyPage = () => {
//   return <WaybillCopy order={dummyOrder} />;
// };

// export default WaybillCopyPage;

// WaybillCopyPage.jsx
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box, CircularProgress, Typography, Alert } from '@mui/material';
import WaybillCopy from './WaybillCopy';

// 👇 this path & names must match the slice above
import {
  fetchWaybillByOrderIds,
  resetWaybill
} from '../../api/myOrder/orderWaybillSlice';

const WaybillCopyPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const { loading, error, order } = useSelector((s) => s.orderWaybill || {});

  const searchParams = new URLSearchParams(location.search);
  const orderIds = searchParams.get('orderIds');

  useEffect(() => {
    if (!orderIds) return;
    dispatch(fetchWaybillByOrderIds({ orderIds }));

    return () => {
      dispatch(resetWaybill());
    };
  }, [dispatch, orderIds]);

  if (!orderIds) {
    return (
      <Box p={2}>
        <Alert severity="warning">Missing orderId in URL.</Alert>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box p={4} display="flex" justifyContent="center" alignItems="center">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={2}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!order) {
    return (
      <Box p={2}>
        <Typography>No waybill data found for this order.</Typography>
      </Box>
    );
  }

  return (
    <Box p={2}>
      <WaybillCopy order={order} />
    </Box>
  );
};

export default WaybillCopyPage;
