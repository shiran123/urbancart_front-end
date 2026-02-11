import { FC, ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
  return (
    <section className="bg-white min-h-screen max-w-[1440px] mx-auto">
      {children}
    </section>
  );
};

export default AuthLayout;
