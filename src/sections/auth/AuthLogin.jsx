// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, Link as RouterLink } from 'react-router-dom';
// import { Formik, Field, ErrorMessage } from 'formik';
// import * as Yup from 'yup';
// import { Modal, Box, Button } from '@mui/material';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { loginUser, setUser } from '../../store/Auth/authSlice';
// import axiosInstance from '../../api/terms-condition/axiosInstance';
// import './login.css';
// import logoSrc from '../../assets/images/logistic_logo.png';
// import Login from '../../assets/images/login.png';

// // Validation schema
// const validationSchema = Yup.object({
//   email: Yup.string().required('Email is required'),
//   password: Yup.string().required('Password is required')
// });

// export default function AuthLogin() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { token, loading, error } = useSelector((state) => state.auth);

//   const [showPassword, setShowPassword] = useState(false);
//   const handleToggleShowPassword = () => setShowPassword((prev) => !prev);

//   const [open, setOpen] = useState(false);
//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   // NOTE: removed GET /auth/me call — backend login response contains the user.
//   // We rely on the auth slice to populate user & token, and slice persists them to localStorage.

//   // Handle login success
//   useEffect(() => {
//     if (token) {
//       localStorage.setItem('token', token);
//       toast.success('Login successful! Redirecting...', {
//         position: 'top-right',
//         autoClose: 2000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true
//       });

//       setTimeout(() => {
//         navigate('/', { replace: true, state: { from: 'login' } });
//       }, 1000);
//     }
//   }, [token, navigate]);

//   // Handle login error
//   useEffect(() => {
//     if (error) {
//       toast.error(error || 'Invalid email or password', {
//         position: 'top-right',
//         autoClose: 3000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true
//       });
//     }
//   }, [error]);

//   return (
//     <section className="login-section">
//       <ToastContainer />
//       <div className="klogin" style={{ background: '#fff' }}>
//         <div className="row" style={{ zIndex: 1 }}>
//           <div className="col-lg-6 di-none">
//             <img className="w-100" style={{ height: '100vh' }} src={Login} alt="login visual" />
//           </div>
//           <div className="col-lg-6">
//             <div className="login_form">
//               <div className="brand-logo text-center">
//                 <img className="logo-title w-50 mb-4" src={logoSrc} alt="brand logo" />
//               </div>
//               <h2 className="main-heading">Sign In</h2>
//               <div className="form-group">
//                 <h6>Hello! let's get started</h6>
//               </div>
//               <div className="userContent" />
//       {/* Formik */}
//               <Formik
//                 initialValues={{ email: '', password: '', acceptTerms: false }}
//                 validationSchema={validationSchema}
//                 onSubmit={(values, formikHelpers) => {
//                   const { acceptTerms, ...payload } = values;
//                   dispatch(loginUser(payload));
//                   formikHelpers.setSubmitting(false);
//                 }}
//               >
//                 {({
//                   values,
//                   errors,
//                   touched,
//                   handleChange,
//                   handleBlur,
//                   handleSubmit,
//                   isSubmitting,
//                   setFieldValue
//                 }) => (
//                   <>
//                     <form onSubmit={handleSubmit} autoComplete="off">
//                       <div className="row">
//                         {/* email input */}
//                         <div className="col-lg-12">
//                           <div className="form-group mb-4">
//                             <i className="fa fa-user" />
//                             <input
//                               type="text"
//                               name="email"
//                               value={values.email}
//                               onChange={handleChange}
//                               onBlur={handleBlur}
//                               className="form-control login-input"
//                               placeholder="Email OR Username"
//                             />
//                             {touched.email && errors.email && <small className="text-danger">{errors.email}</small>}
//                           </div>
//                         </div>

//                         {/* password input */}
//                         <div className="col-lg-12">
//                           <div className="form-group mb-1">
//                             <i className="fa fa-lock" />
//                             <div style={{ display: 'flex' }}>
//                               <input
//                                 type={showPassword ? 'text' : 'password'}
//                                 id="password"
//                                 name="password"
//                                 value={values.password}
//                                 onChange={handleChange}
//                                 onBlur={handleBlur}
//                                 className="form-control login-input"
//                                 placeholder="Password"
//                               />
//                               <span
//                                 onClick={handleToggleShowPassword}
//                                 toggle="#password-field"
//                                 className="fa fa-fw fa-eye field_icon toggle-password"
//                                 style={{ marginTop: 11, marginLeft: '-27px' }}
//                               />
//                             </div>
//                             {touched.password && errors.password && <small className="text-danger">{errors.password}</small>}
//                           </div>
//                         </div>

//                         {error && (
//                           <div className="col-lg-12">
//                             <small className="text-danger">{error}</small>
//                           </div>
//                         )}

//                         <div className="col-lg-12 mt-2 d-flex justify-content-end align-items-center">
//                           <a href="/forgot-password" className="auth-link text-black" style={{ fontSize: 14 }}>
//                             Forgot Password?
//                           </a>
//                         </div>

//                         {/* submit button */}
//                         <div className="col-lg-12 mt-1 mb-3 mt-4">
//                           <button
//                             style={{ backgroundImage: 'linear-gradient(60deg, #673ab7 0%, #ffb300 100%)' }}
//                             type="submit"
//                             disabled={loading || isSubmitting}
//                             className="btn btn-primary btn-login lh-lg w-100"
//                           >
//                             {loading ? 'Logging in...' : 'Login Now'}
//                           </button>
//                         </div>

//                                       {/* <div className="mb-2">
//                 <div className="row">
//                   <div className="text-center col-lg-6">
//                     <a href="/otp/login" className="btn btn-outline-primary w-100">
//                       <i className="ti-facebook" /> Login With OTP
//                     </a>
//                   </div>
//                   <div className="text-center col-lg-6">
//                     <a href="#">
//                       <button type="button" className="btn btn-outline-light btn-google w-100">
//                         <img className="gimg" src="https://b2b.truxcargo.com/assets/images/google.png" />
//                         Sign in Google
//                       </button>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//                <hr />
//               <div className="text-center row">
//                 <div className="col-lg-12">
//                   {' '}
//                   Don't have an account?{' '}
//                   <a href="/register" style={{ color: '#7939CC' }}>
//                     <b>Register Now</b>
//                   </a>
//                 </div>
//               </div>  */}
//                       </div>
//                     </form>
//                   </>
//                 )}
//               </Formik>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginUser } from '../../store/Auth/authSlice';
import './login.css';
import logoSrc from '../../assets/images/logistic_logo.png';
import Login from '../../assets/images/login.png';

// Validation schema
const validationSchema = Yup.object({
  email: Yup.string().required('Email is required'),
  password: Yup.string().required('Password is required')
});

export default function AuthLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user, loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const handleToggleShowPassword = () => setShowPassword((prev) => !prev);

  // Handle login success
  useEffect(() => {
    if (token) {
      // Save token
      localStorage.setItem('token', token);

      // Save full user payload
      if (user) {
        localStorage.setItem('loginData', JSON.stringify(user));
      }

      toast.success('Login successful! Redirecting...', {
        position: 'top-right',
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });

      setTimeout(() => {
        navigate('/', { replace: true, state: { from: 'login' } });
      }, 1000);
    }
  }, [token, user, navigate]);

  // Handle login error
  useEffect(() => {
    if (error) {
      toast.error(error || 'Invalid email or password', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });
    }
  }, [error]);

  return (
    <section className="login-section">
      <ToastContainer />
      <div className="klogin" style={{ background: '#fff' }}>
        <div className="row" style={{ zIndex: 1 }}>
          <div className="col-lg-6 di-none">
            <img className="w-100" style={{ height: '100vh' }} src={Login} alt="login visual" />
          </div>
          <div className="col-lg-6">
            <div className="login_form">
              <div className="brand-logo text-center">
                <img className="logo-title w-50 mb-4" src={logoSrc} alt="brand logo" />
              </div>
              <h2 className="main-heading">Sign In</h2>
              <div className="form-group">
                <h6>Hello! let's get started</h6>
              </div>
              <div className="userContent" />

              {/* Formik */}
              <Formik
                initialValues={{ email: '', password: '', acceptTerms: false }}
                validationSchema={validationSchema}
                onSubmit={(values, formikHelpers) => {
                  const { acceptTerms, ...payload } = values;
                  dispatch(loginUser(payload));
                  formikHelpers.setSubmitting(false);
                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  isSubmitting
                }) => (
                  <>
                    <form onSubmit={handleSubmit} autoComplete="off">
                      <div className="row">
                        {/* email input */}
                        <div className="col-lg-12">
                          <div className="form-group mb-4">
                            <i className="fa fa-user" />
                            <input
                              type="text"
                              name="email"
                              value={values.email}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="form-control login-input"
                              placeholder="Email OR Username"
                            />
                            {touched.email && errors.email && <small className="text-danger">{errors.email}</small>}
                          </div>
                        </div>

                        {/* password input */}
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
                                onClick={handleToggleShowPassword}
                                toggle="#password-field"
                                className="fa fa-fw fa-eye field_icon toggle-password"
                                style={{ marginTop: 11, marginLeft: '-27px', cursor: 'pointer' }}
                              />
                            </div>
                            {touched.password && errors.password && <small className="text-danger">{errors.password}</small>}
                          </div>
                        </div>

                        {error && (
                          <div className="col-lg-12">
                            <small className="text-danger">{error}</small>
                          </div>
                        )}

                        <div className="col-lg-12 mt-2 d-flex justify-content-end align-items-center">
                          <a href="/forgot-password" className="auth-link text-black" style={{ fontSize: 14 }}>
                            Forgot Password?
                          </a>
                        </div>

                        {/* submit button */}
                        <div className="col-lg-12 mt-1 mb-3 mt-4">
                          <button
                            style={{ backgroundImage: 'linear-gradient(60deg, #673AB7 0%, #FFB300 100%)' }}
                            type="submit"
                            disabled={loading || isSubmitting}
                            className="btn btn-primary btn-login lh-lg w-100"
                          >
                            {loading ? 'Logging in...' : 'Login Now'}
                          </button>
                        </div>
                      </div>
                    </form>
                  </>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
