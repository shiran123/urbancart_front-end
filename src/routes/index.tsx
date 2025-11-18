import { lazy } from 'react';
import { RouteObject, Outlet } from 'react-router-dom';
import AuthGuard from '../guards/auth-guard';
import { DashboardLayout } from '../layouts/dashboard/dashboard-layout';
import ServerError from '../ServerError';
import NotFound from '../NotFound';
import AuthLayout from '../layouts/auth/auth-layout';

const LoginPage = lazy(() => import('../modules/auth/login'));
const RegisterPage = lazy(() => import('../modules/auth/register'));
const HomePage = lazy(() => import('../modules/home'));

export const routes: RouteObject[] = [
  {
    element: (
      <AuthGuard>
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    element: (
      <AuthLayout>
        <Outlet />
      </AuthLayout>
    ),
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'auth/register',
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: '/500',
    element: <ServerError />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];
