import { RouterProvider, createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/layout/ProtectedRoute';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Suspense, lazy } from 'react';

// Clean lazy imports
const Login = lazy(() => import('@/pages/Login'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Patients = lazy(() => import('@/pages/Patients'));
const Appointments = lazy(() => import('@/pages/Appointments'));

// Loading component - reuse this
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
  </div>
);

const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <Suspense fallback={<PageLoader />}>
        <Login />
      </Suspense>
    )
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        element: <DashboardLayout />,
        children: [
          { 
            path: 'dashboard', 
            element: (
              <Suspense fallback={<PageLoader />}>
                <Dashboard />
              </Suspense>
            )
          },
          { 
            path: 'patients', 
            element: (
              <Suspense fallback={<PageLoader />}>
                <Patients />
              </Suspense>
            )
          },
          { 
            path: 'appointments', 
            element: (
              <Suspense fallback={<PageLoader />}>
                <Appointments />
              </Suspense>
            )
          },
          { 
            path: 'doctors', 
            lazy: () => import('@/pages/Doctors')
          }
        ]
      }
    ]
  }
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;