import { FC, ReactNode } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: FC<DashboardLayoutProps> = (props) => {
  const { children } = props;
  return <main className="min-h-screen bg-pink-600 w-screen">{children}</main>;
};
