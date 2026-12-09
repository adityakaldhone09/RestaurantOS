import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from './components/ui/sonner';
import ErrorBoundary from './components/ErrorBoundary';
import MainLayout from './layouts/MainLayout';

const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Tables = lazy(() => import('./pages/Tables'));
const Orders = lazy(() => import('./pages/Orders'));
const NewOrder = lazy(() => import('./pages/NewOrder'));
const OrderDetail = lazy(() => import('./pages/OrderDetail'));
const Kitchen = lazy(() => import('./pages/Kitchen'));
const Menu = lazy(() => import('./pages/Menu'));
const Inventory = lazy(() => import('./pages/Inventory'));
const Staff = lazy(() => import('./pages/Staff'));
const Settings = lazy(() => import('./pages/Settings'));
const GlassReveal21stDemo = lazy(() => import('./components/ui/demo'));
const RestaurantOSLogoRevealDemo = lazy(() =>
  import('./components/ui/demo').then((m) => ({ default: m.RestaurantOSLogoRevealDemo }))
);

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center p-8 text-sm text-[#817985] dark:text-[#B4A9B8]">
    Loading workspace...
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ThemeProvider>
          <AuthProvider>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/demo/logo" element={<GlassReveal21stDemo />} />
                <Route path="/demo/restaurantos-logo" element={<RestaurantOSLogoRevealDemo />} />
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Navigate to="/dashboard" replace />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="tables" element={<Tables />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="orders/new" element={<NewOrder />} />
                  <Route path="orders/:id" element={<OrderDetail />} />
                  <Route path="kitchen" element={<Kitchen />} />
                  <Route path="menu" element={<Menu />} />
                  <Route path="inventory" element={<Inventory />} />
                  <Route path="staff" element={<Staff />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Suspense>
            <Toaster richColors position="top-right" />
          </AuthProvider>
        </ThemeProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
