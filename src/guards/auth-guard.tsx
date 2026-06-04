import { useKeycloak } from '@react-keycloak/web';
import { FC, ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const AuthGuard: FC<{ children: ReactNode; adminCheck?: boolean }> = ({
  children,
  adminCheck = false,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const { keycloak, initialized } = useKeycloak();

  useEffect(() => {
    if (initialized && keycloak.authenticated) {
      if (adminCheck && keycloak.hasRealmRole('admin')) {
        setIsAuthenticated(true);
      } else if (!adminCheck) {
        setIsAuthenticated(true);
      }
    } else {
      setIsAuthenticated(false);
    }
  }, [initialized]);

  return isAuthenticated ? (
    <>{children}</>
  ) : (
    <>
      <h1>Please check your authentication and authorization</h1>
    </>
  );
};

export default AuthGuard;
