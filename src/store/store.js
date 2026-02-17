import { configureStore } from '@reduxjs/toolkit';
import authRegisterSlice from './Auth/authRegisterSlice';
import authReducer from './Auth/authSlice';
import otpReducer from './Auth/otpSlice';
import forgotPasswordReducer from './Auth/forgotPasswordSlice';
import changePasswordReducer from './Auth/changePasswordSlice';
import resetPasswordReducer from './Auth/authResetPasswordSlice';
import pickupLocationsMyorder from '../api/myOrder/pickupLocationSlice';
import checkPostcodeReducer from '../api/check-postcode/checkPostcodeSlice';
import shippingReducer from './shippingSlice';
import rateCalculatorReducer from '../api/rateCalculator/rateCalculatorSlice';
import kycReducer from '../api/kyc/kycSlice';
import showkycreducer from '../api/kyc/showKycSlice';
import profileReducer from '../api/profile/profileSlice';
import rechargeReducer from '../api/wallet/rechargeSlice';
import walletTransactionsReducer from '../api/wallet/walletTransactionsSlice';
import walletSummaryReducer from '../api/wallet/walletSummarySlice';
import walletBalanceReducer from '../api/wallet/walletBalanceSlice';
import rechargeListReducer from '../api/wallet/rechargeListSlice';
import usersReducer from '../api/newuser/usersSlice';
import kycDocsReducer from '../api/kyc/documentSlice';
import plansReducer from '../api/plans/plansSlice';
import activityReducer from '../pages/InformationCenter/activitySlice';
import apiUsersReducer from '../api/apiuser/apiUsersSlice';
import pickupLocationReducer from './settings/pickupLocation/pickupLocationSlice';
import pickupLocationUpdateReducer from './settings/pickupLocation/pickupLocationUpdateSlice';
import pickupLocationDeleteReducer from './settings/pickupLocation/pickupLocationDeleteSlice';
import orderDraftReducer from '../api/newOrder/orderDraftSlice';
import createOrderReducer from '../api/newOrder/createOrderSlice';
import ratesReducer from '../api/newOrder/ratesSlice';
import ordersReducer from '../api/myOrder/getOrderSlice';
import bulkOrderReducer from '../api/bulk-order/orderBulkCreateSlice';
import invoiceReducer from '../api/myOrder/invoiceSlice';
import manifestReducer from '../api/myOrder/manifestSlice';
import orderLabelReducer from '../api/myOrder/labelSlice';
import orderWaybillReducer from '../api/myOrder/orderWaybillSlice';
import orderDetailsReducer from '../api/myOrder/edit-order/orderDetailsSlice'
import updateDeliveryReducer from '../api/myOrder/edit-order/updateDeliverySlice';
import updatePaymentReducer from '../api/myOrder/edit-order/updatePaymentSlice';
import updateSellerReducer from '../api/myOrder/edit-order/updateSellerSlice';
import markPickupReducer from '../api/myOrder/markPickupSlice';
import cancelOrderReducer from '../api/myOrder/cancelOrderSlice';
import updateWeightReducer from '../api/myOrder/edit-order/updateWeightSlice';
import cloneOrderReducer from '../api/myOrder/edit-order/cloneOrderSlice';
import imageUploadReducer from '../api/newOrder/imageUploadSlice';
import supportTicketReducer from '../api/support/supportTicketSlice'
import categoryReducer from '../api/support/categorySlice'

const store = configureStore({
  reducer: {
    authRegister: authRegisterSlice,
    auth: authReducer,
    otp: otpReducer,
    forgotPassword: forgotPasswordReducer,
    resetPassword: resetPasswordReducer,
    changePassword: changePasswordReducer,
    rateCalculator: rateCalculatorReducer,
    checkPostcode: checkPostcodeReducer,
    shipping: shippingReducer,
    kyc: kycReducer,
    showkyc: showkycreducer,
    markPickup: markPickupReducer,
    profile: profileReducer,
    recharge: rechargeReducer,
    walletTransactions: walletTransactionsReducer,
    walletSummary: walletSummaryReducer,
    walletBalance: walletBalanceReducer,
    rechargeList: rechargeListReducer,
    users: usersReducer,
    kycDocs: kycDocsReducer,
    plans: plansReducer,
    activity: activityReducer,
    apiUsers: apiUsersReducer,
    pickupLocations: pickupLocationReducer,
    pickupLocationUpdate: pickupLocationUpdateReducer,
    pickupLocationDelete: pickupLocationDeleteReducer,
    orderDraft: orderDraftReducer,
    createOrder: createOrderReducer,
    rates: ratesReducer,
    orders: ordersReducer,
    bulkOrders: bulkOrderReducer,
    invoice: invoiceReducer,
    manifest: manifestReducer,
    orderLabel: orderLabelReducer,
    orderWaybill: orderWaybillReducer,
    orderDetails: orderDetailsReducer,
    updateDelivery: updateDeliveryReducer,
    updatePayment: updatePaymentReducer,
    updateSeller: updateSellerReducer,
    pickupLocationsMyorder: pickupLocationsMyorder,
    cancelOrder: cancelOrderReducer,  
    updateWeight: updateWeightReducer, 
    cloneOrder: cloneOrderReducer,
    imageUpload: imageUploadReducer,
   supportTicket: supportTicketReducer,
   category: categoryReducer,

  },
  middleware: (gDM) => gDM({ serializableCheck: false })
});


export { store }; // keep named export (optional)
export default store;