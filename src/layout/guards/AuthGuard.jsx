// src/guards/AuthGuard.jsx
import { Navigate, Outlet } from 'react-router-dom';

const AuthGuard = () => {
  const isAuthenticated = !!localStorage.getItem('token'); // Change logic if needed
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AuthGuard;
