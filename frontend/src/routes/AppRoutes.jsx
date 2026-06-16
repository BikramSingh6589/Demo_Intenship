import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import MainLayout from '../components/layout/MainLayout';
import Dashboard from '../pages/Dashboard';
import Home from '../pages/Home';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';
import Register from '../pages/Register';
import VerifyRegisterOtp from '../pages/VerifyRegisterOtp';
import VerifyLoginOtp from '../pages/VerifyLoginOtp';
import { ROUTES } from '../constants/appConstants';

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.HOME, element: <Home /> },
      { path: ROUTES.LOGIN, element: <Login /> },
      { path: ROUTES.REGISTER, element: <Register /> },
      { path: '/verify-register', element: <VerifyRegisterOtp /> },
      { path: '/verify-login', element: <VerifyLoginOtp /> },
      {
        element: <ProtectedRoute />,
        children: [{ path: ROUTES.DASHBOARD, element: <Dashboard /> }],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
