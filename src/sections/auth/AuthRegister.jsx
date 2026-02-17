import { useEffect, useState } from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// material-ui
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearAuthState } from '../../store/Auth/authSlice'; // Update path accordingly
import { sendEmailOtp, verifyEmailOtp, sendMobileOtp, verifyMobileOtp, clearOtpState } from '../../store/Auth/otpSlice';
import logoSrc from '../../assets/images/logistic_logo.png';

// third-party
import * as Yup from 'yup';
import { Formik } from 'formik';

import './register.css';

const RegisterSchema = Yup.object().shape({
  first_name: Yup.string().required('First name is required'),
  last_name: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
  mobile_number: Yup.string()
    .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile number is required'),
  address: Yup.string().required('Address is required'),
  company: Yup.string().required('Company is required'),
  city: Yup.string(),
  state: Yup.string(),
  pin_code: Yup.number().typeError('Pincode must be a number').required('Pincode is required'),
  aadhaar_card: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar number must be 12 digits')
    .required('Aadhaar card number is required'),
  pan_card: Yup.string()
    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN number')
    .required('PAN card number is required')
});
// ============================|| JWT - REGISTER ||============================ //

export default function AuthRegister() {
  const dispatch = useDispatch();
  const {
    loading: loadingOTP,
    otpSent,
    mobileOtpSent,
    emailVerificationStatus,
    mobileVerificationStatus,
    error: errorOTP
  } = useSelector((state) => state.otp);
  const { loadingData, error, success } = useSelector((state) => state.auth);

  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mobileOTPLoading, setMobileOTPLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [mobileOTP, setMobileOTP] = useState('');
  const [otp, setOtp] = useState('');
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  useEffect(() => {
    // resetForm(); // ✅ Clears any prefilled values on first load
  }, []);

  const handleRegisterSubmit = (values, { setSubmitting, resetForm }) => {
    // dispatch(registerUser(values))
    //   .unwrap()
    //   .then((data) => {
    //     console.log('Registration successful:', data);
    //     resetForm();
    //   })
    //   .catch((apiError) => {
    //     console.error('API error:', apiError);
    //   })
    //   .finally(() => setSubmitting(false));
    dispatch(registerUser(values))
      .unwrap()
      .then((data) => {
        console.log('Registration successful:', data);

        if (data?.success) {
          toast.success(data?.message || 'Signup successful!', {
            position: 'top-right',
            autoClose: 2500
          });

          // ✅ Delay redirect slightly to allow toast to show
          setTimeout(() => {
            navigate('/login');
          }, 1000);
        }

        resetForm();
      })
      .catch((apiError) => {
        console.error('API error:', apiError);
        toast.error(apiError?.message || 'Signup failed. Try again.', {
          position: 'top-right',
          autoClose: 2500
        });
      })
      .finally(() => setSubmitting(false));
  };

  // Send email OTP
  const handleSendOtp = (email) => {
    dispatch(sendEmailOtp(email));
  };

  // Verify email OTP
  const handleVerifyOtp = (email) => {
    dispatch(verifyEmailOtp({ email, otp }));
  };

  // Send mobile OTP
  const handleMobileSendOtp = (mobile_number) => {
    dispatch(sendMobileOtp(mobile_number));
  };

  // Verify mobile OTP
  const handleMobileVerifyOtp = (mobile_number) => {
    dispatch(verifyMobileOtp({ mobile_number, otp: mobileOTP }));
  };
  // Add this inside your component above return()
  const checkInput = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, ''); // Keep only numbers
    e.target.value = value;
  };

  useEffect(() => {
    console.log('OTP Sent state changed:', otpSent);
    // You can add any logic here you want when otpSent becomes true
  }, [otpSent, mobileOtpSent]);

  return (
    <>
      <section className="login-section" style={{ padding: 0 }}>
        <div className=" klogin" style={{ background: '#fff' }}>
          <div className="row" style={{ zIndex: 1 }}>
            <div className=" col-lg-6 col-12 di-none">
              <img src="https://b2b.truxcargo.com/assets/images/register.svg" alt="" className="w-100" />
            </div>
            <div className="col-lg-6 ">
              <div className="mypaddingwrapper">
                <div className="login_form register_form">
                  <div className="brand-logo text-center">
                    <img className="logo-title w-50 mb-4" src={logoSrc} alt="" />

                    {/* <img className="logo-title w-50 mb-4" src="https://b2b.truxcargo.com/assets/images/truxcargo.gif" alt="" /> */}
                  </div>
                  <h3 className="purle">
                    <b>Sign Up - Retailer</b>
                  </h3>
                  <p className="font-weight-light mb-3">Signing up is easy. It only takes a few steps</p>
                  <div className="" id="scl">
                    {' '}
                    <strong id="success" />
                  </div>
                  <div className="userContent" />
                  <Formik
                    initialValues={{
                      first_name: '',
                      last_name: '',
                      email: '',
                      mobile_number: '',
                      password: '',
                      address: '',
                      company: '',
                      city: '',
                      state: '',
                      pin_code: '',
                      aadhaar_card: '',
                      pan_card: ''
                    }}
                    validationSchema={RegisterSchema}
                    onSubmit={handleRegisterSubmit}
                  >
                    {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
                      <form
                        action="https://b2b.truxcargo.com/index.php/register"
                        onSubmit={handleSubmit}
                        autoComplete="off"
                        method="post"
                        id="ship_form"
                        name="shipForm"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') e.preventDefault();
                        }}
                        acceptCharset="utf-8"
                      >
                        <input type="hidden" name="csrf_trux" defaultValue="bc7a177569cdd21b683c434f9d33aef4" />
                        <div className="userContent" />
                        <div id="sinfo">
                          <div className="row">
                            <div className="col-lg-6">
                              <div className="form-group">
                                <i className="fa fa-user" />
                                <input
                                  type="text"
                                  id="first"
                                  className="form-control login-input"
                                  name="first_name"
                                  value={values.first_name}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  placeholder="First Name"
                                />
                                <span className="red" id="ferror" />
                                {touched.first_name && errors.first_name && <small className="text-danger">{errors.first_name}</small>}
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="form-group">
                                <input
                                  type="text"
                                  id="last_name"
                                  name="last_name"
                                  value={values.last_name}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  className="form-control login-input"
                                  placeholder="Last Name"
                                  style={{ padding: '10px 30px' }}
                                />
                                <span className="red" id="lerror" />
                                {touched.last_name && errors.last_name && <small className="text-danger">{errors.last_name}</small>}
                              </div>
                            </div>

                            <div className="col-lg-12">
                              <div
                                className="form-group"
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  marginBottom: '2px'
                                }}
                              >
                                <i className="fa fa-envelope" />
                                <input
                                  type="text"
                                  id="email"
                                  name="email"
                                  value={values.email}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  className="form-control login-input"
                                  placeholder="Email"
                                  style={{ flex: 1 }}
                                />
                                {!otpSent && (
                                  <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => handleSendOtp(values.email)}
                                    disabled={!values.email || loading}
                                  >
                                    {loading ? 'Sending...' : 'Send OTP'}
                                  </button>
                                )}
                              </div>
                              <div style={{ marginBottom: '10px' }}>
                                <span className="red" id="eerror" />
                                {touched.email && errors.email && <small className="text-danger">{errors.email}</small>}
                              </div>
                            </div>

                            {/* OTP input section */}
                            {otpSent && (
                              <div className="col-lg-12">
                                <div className="form-group" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                  <i className="fa fa-key" style={{ marginTop: '10px' }} />
                                  <input
                                    type="text"
                                    name="otp"
                                    id="otp"
                                    maxLength={6}
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="form-control login-input"
                                    placeholder="Enter OTP"
                                    style={{ flex: 1 }}
                                    disabled={emailVerificationStatus === 'success'}
                                  />
                                  <button
                                    type="button"
                                    className={`btn ${emailVerificationStatus === 'success' ? 'btn-success' : 'btn-primary'}`}
                                    onClick={() => handleVerifyOtp(values.email)}
                                    disabled={otp.length !== 6 || loading || emailVerificationStatus === 'success'}
                                  >
                                    {emailVerificationStatus === 'success' ? 'Verified ✅' : loading ? 'Verifying...' : 'Verify OTP'}
                                  </button>
                                </div>

                                {emailVerificationStatus === 'error' && (
                                  <small className="text-danger">Invalid OTP, please try again.</small>
                                )}
                              </div>
                            )}

                            <div className="col-lg-12">
                              <div
                                className="form-group"
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  marginBottom: '2px'
                                }}
                              >
                                <i className="fa fa-phone" />
                                <input
                                  type="text"
                                  id="mobile_number"
                                  onKeyUp={checkInput} // ✅ Correct usage
                                  name="mobile_number"
                                  value={values.mobile_number}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  maxLength={10}
                                  className="form-control login-input"
                                  placeholder="Contact No"
                                  style={{ flex: 1 }}
                                />
                                {!mobileOtpSent && (
                                  <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => handleMobileSendOtp(values.mobile_number)}
                                    disabled={!values.mobile_number || mobileOTPLoading}
                                  >
                                    {mobileOTPLoading ? 'Sending...' : 'Send OTP'}
                                  </button>
                                )}
                              </div>
                              <div style={{ marginBottom: '10px' }}>
                                <span className="red" id="perror" />
                                {touched.mobile_number && errors.mobile_number && (
                                  <small className="text-danger">{errors.mobile_number}</small>
                                )}
                              </div>
                            </div>

                            {/* OTP input section */}
                            {mobileOtpSent && (
                              <div className="col-lg-12">
                                <div className="form-group" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                  <i className="fa fa-key" style={{ marginTop: '10px' }} />
                                  <input
                                    type="text"
                                    name="mobileOTP"
                                    id="mobileOTP"
                                    maxLength={6}
                                    value={mobileOTP}
                                    onChange={(e) => setMobileOTP(e.target.value)}
                                    className="form-control login-input"
                                    placeholder="Enter OTP"
                                    style={{ flex: 1 }}
                                    disabled={mobileVerificationStatus === 'success'}
                                  />

                                  <button
                                    type="button"
                                    className={`btn ${mobileVerificationStatus === 'success' ? 'btn-success' : 'btn-primary'}`}
                                    onClick={() => handleMobileVerifyOtp(values.mobile_number)}
                                    disabled={mobileOTP.length !== 6 || mobileOTPLoading || mobileVerificationStatus === 'success'}
                                  >
                                    {mobileVerificationStatus === 'success' ? 'Verified ✅' : loading ? 'Verifying...' : 'Verify OTP'}
                                  </button>
                                </div>

                                {mobileVerificationStatus === 'error' && (
                                  <small className="text-danger">Invalid OTP, please try again.</small>
                                )}
                              </div>
                            )}

                            <div className="col-lg-12">
                              <div className="form-group mb-1">
                                <i className="fa fa-lock" />
                                <div style={{ display: 'flex' }}>
                                  <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    value={values.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className="form-control login-input"
                                    placeholder="Password"
                                  />
                                  <span
                                    onClick={handleClickShowPassword}
                                    toggle="#password-field"
                                    className="fa fa-fw fa-eye field_icon toggle-password"
                                    style={{ marginTop: 11, marginLeft: '-27px' }}
                                  />
                                </div>
                                {touched.password && errors.password && <small className="text-danger">{errors.password}</small>}
                              </div>
                            </div>

                            <div className="col-lg-12">
                              <div className="form-group">
                                <i className="fa fa-building" />
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="Company Name"
                                  id="company"
                                  name="company"
                                  value={values.company}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                                {touched.company && errors.company && <small className="text-danger">{errors.company}</small>}
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="form-group">
                                <i className="fa-solid fa-map-marker-alt" />
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="Address"
                                  id="address"
                                  name="address"
                                  value={values.address}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                                {touched.address && errors.address && <small className="text-danger">{errors.address}</small>}
                              </div>
                            </div>

                            <div className="col-lg-6">
                              <div className="form-group">
                                <i class="fa-solid fa-city"></i>
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="City"
                                  id="city"
                                  name="city"
                                  value={values.city}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                              </div>
                            </div>

                            <div className="col-lg-6">
                              <div className="form-group">
                                <i className="fa-solid fa-map" />
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="State"
                                  id="state"
                                  name="state"
                                  value={values.state}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                              </div>
                            </div>

                            <div className="col-lg-6">
                              <div className="form-group">
                                <i class="fa-solid fa-location-dot"></i>
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="Pincode"
                                  id="pin_code"
                                  name="pin_code"
                                  maxLength={6}
                                  value={values.pin_code}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                                {touched.pin_code && errors.pin_code && <small className="text-danger">{errors.pin_code}</small>}
                              </div>
                            </div>

                            <div className="col-lg-6">
                              <div className="form-group">
                                <i className="fa-solid fa-id-card" />
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="Aadhaar Number"
                                  id="aadhaar_card"
                                  name="aadhaar_card"
                                  maxLength={12}
                                  value={values.aadhaar_card}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                                {touched.aadhaar_card && errors.aadhaar_card && (
                                  <small className="text-danger">{errors.aadhaar_card}</small>
                                )}
                              </div>
                            </div>

                            <div className="col-lg-6">
                              <div className="form-group">
                                <i className="fa-regular fa-id-card" />
                                <input
                                  type="text"
                                  className="form-control login-input"
                                  placeholder="Pan Number"
                                  id="pan_card"
                                  name="pan_card"
                                  maxLength={10}
                                  value={values.pan_card}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                                <span className="red" id="cerror" />
                                {touched.pan_card && errors.pan_card && <small className="text-danger">{errors.pan_card}</small>}
                              </div>
                            </div>

                            {apiError && (
                              <div className="col-lg-12">
                                <small className="text-danger">{apiError}</small>
                              </div>
                            )}

                            <div className="col-lg-12">
                              <div className="form-group">
                                <i className="fa fa-home" />
                                <select className="form-control login-input" id="btype" name="btype">
                                  <option value="">Select Business Type</option>
                                  <option value="Retailer ">Retailer </option>
                                  <option value="Ecommerce">Ecommerce </option>
                                  <option value="Franchise">Franchise</option>
                                  <option value="Co-loader">Co-loader</option>
                                  <option value="Brand">Brand</option>
                                  <option value="Enterprise">Enterprise</option>
                                </select>
                                <span className="red" id="bterror" />
                              </div>
                            </div>
                            <div className="col-lg-12">
                              <div className="form-group">
                                <i className="fa fa-suitcase" />
                                <select className="form-control form-select" id="morder" name="morder">
                                  <option value="">Select Monthly Orders</option>
                                  <option value="0–50">0–50 </option>
                                  <option value="50-100">50-100 </option>
                                  <option value="100-500">100-500</option>
                                  <option value="Above 500">Above 500 </option>
                                </select>
                                <span className="red" id="moerror" />
                              </div>
                            </div>
                            <div className="col-lg-12">
                              <div className="checkbox">
                                <p>
                                  <input type="checkbox" name="terms" id="term" /> I agree to all{' '}
                                  <a href="https://b2b.truxcargo.com/register/terms_conditions" target="_blank" className="text-primary">
                                    Terms &amp; Conditions
                                  </a>
                                  <br /> <span className="red" id="terror" />
                                </p>
                              </div>
                              <button
                                type="submit"
                                name="submit1"
                                className="btn btn-primary btn-login lh-lg w-100 mt-2"
                                id="submit1"
                                disabled={
                                  isSubmitting || emailVerificationStatus !== 'success'
                                  // ||
                                  // mobileVerificationStatus !== 'success'
                                }
                              >
                                {isSubmitting ? 'Create New Account...' : 'Create New Account'}
                              </button>
                              <div style={{ display: 'inline-block', width: '100%' }}>
                                <h6 className="text-center mt-2">or</h6>
                                <div className="pull-left wd-100 text-center mt-2" id="ghide">
                                  <button type="button" id="customBtn" className="btn btn-outline-light btn-google w-100">
                                    <img className="gimg" src="https://b2b.truxcargo.com/assets/images/google.png" />
                                    Signup With Google{' '}
                                  </button>
                                </div>
                              </div>
                              <hr />
                              <div className="text-center mt-2">
                                Already have an account ?{' '}
                                <a href="/login" className="text-primary text-bold">
                                  Login Now
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-lg-12" id="otpg" style={{ display: 'none' }}>
                            <div className="form-group">
                              <p id="ip" />
                              <i className="fa fa-key" />
                              <input
                                type="text"
                                className="form-control login-input"
                                placeholder="OTP"
                                maxLength={6}
                                name="otp"
                                id="otp"
                                onkeyup="checkInput(this);otpcheck();"
                              />
                              <span className="alert-danger" id="oerror" />
                              <div
                                id="timerDisplay"
                                style={{
                                  float: 'right',
                                  marginTop: 6,
                                  cursor: 'pointer',
                                  color: '#8888fb'
                                }}
                              />
                            </div>
                            <button
                              type="submit"
                              name="submit2"
                              className="btn btn-primary btn-login lh-lg w-100 mt-2"
                              id="submit2"
                              style={{ display: 'none' }}
                            >
                              Submit Verification Code
                            </button>
                          </div>
                          <div className="col-lg-12" id="logsuc" style={{ display: 'none' }}>
                            <a href="/login" className="btn btn-primary btn-login lh-lg w-100 mt-2">
                              Login Now
                            </a>
                          </div>
                        </div>
                      </form>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastContainer />
      </section>
    </>
  );
}
