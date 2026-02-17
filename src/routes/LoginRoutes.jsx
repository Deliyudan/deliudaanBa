import { lazy } from 'react';

// project imports
import AuthLayout from 'layout/Auth';
import Loadable from 'components/Loadable';

// jwt auth
const LoginPage = Loadable(lazy(() => import('../pages/auth/Login')));
const RegisterPage = Loadable(lazy(() => import('../pages/auth/Register')));
const OTPLoginPage = Loadable(lazy(() => import('../pages/auth/OTPLogin')))
const ForgotPasswordPage = Loadable(lazy(() => import('../pages/auth/ForgotPassword')))
const ResetPassword = Loadable(lazy(() => import('../pages/auth/ResetPassword')))

// ==============================|| AUTH ROUTING ||============================== //

const LoginRoutes = {
  path: '/',
  children: [
    {
      path: '/',
      element: <AuthLayout />,
      children: [
        {
          path: '/login',
          element: <LoginPage />
        },
        {
          path: '/register',
          element: <RegisterPage />
        },
        {
          path: '/otp-login',
          element: <OTPLoginPage />
        },
        {
          path: '/forgot-password',
          element: <ForgotPasswordPage />
        },
        {
          path: '/reset-password',
          element: <ResetPassword />
        },

      ]
    }
  ]
};

export default LoginRoutes;
