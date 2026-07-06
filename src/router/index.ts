import { createBrowserRouter, redirect } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import App from '../App';
import { LoginPage } from '../pages/Auth/LoginPage';
import { RegisterPage } from '../pages/Auth/RegisterPage';
import { AUTH_TOKEN_KEY } from '../constants';
import AuthLayout from '../components/layouts/AuthLayout';
import MainLayout from '../components/layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import Settings from '../pages/Settings';
import { LessonDetailPage } from '../pages/LessonDetailPage';

const loader = () => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (!token) return redirect("/auth/login");
  return null;
};

const authLoader = () => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) return redirect("/app");
  return null;
};

const rootLoader = () => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    return redirect("/app");
  }
  return redirect("/auth/login");
}

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true, 
        loader: rootLoader,
      },
      {
        path: 'app',
        loader,
        Component: MainLayout,
        children: [
          {
            index: true,
            Component: Dashboard,
          },
          {
            path: 'settings',
            Component: Settings,
          },
          {
            path: 'lessons/:id',
            Component: LessonDetailPage,
          },
        ],
      },
      {
        path: 'auth',
        Component: AuthLayout,
        loader: authLoader,
        children: [
          {
            path: 'login',
            Component: LoginPage,
          },
          {
            path: 'register',
            Component: RegisterPage,
          },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
