import { FC, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

const AuthGuard: FC<{ children: ReactNode }> = ({ children }) => {
  // const accessToken = localStorage.getItem('accessToken');
  // const permissions = localStorage.getItem('permissions');
  // const isAuthenticated = Boolean(accessToken && permissions?.length);
  const isAuthenticated = true;
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

export default AuthGuard;
