import { lazy } from 'react';
import { RouteObject, Outlet } from 'react-router-dom';
import AuthGuard from '../guards/auth-guard';
import ServerError from '../ServerError';
import NotFound from '../NotFound';
import AuthLayout from '../layouts/auth/auth-layout';
import MainLayout from '../layouts/main';
import Category from '../modules/product/category';

const LoginPage = lazy(() => import('../modules/user/login'));
const RegisterPage = lazy(() => import('../modules/user/register'));
const Home = lazy(() => import('../modules/home'));

export const routes: RouteObject[] = [
  {
    element: (
      <MainLayout>
        <Outlet />
      </MainLayout>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
  {
    element: (
      <AuthGuard adminCheck>
        <MainLayout>
          <Outlet />
        </MainLayout>
      </AuthGuard>
    ),
    children: [
      {
        path: '/product/categories',
        element: <Category />,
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
        path: 'auth/login',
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
