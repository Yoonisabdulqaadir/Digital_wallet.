import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Landing from './pages/Landing';
import CustomerDashboard from './pages/CustomerDashboard';
import MerchantDashboard from './pages/MerchantDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Transactions from './pages/Transactions';
import Settings from './pages/Settings';
import Wallet from './pages/Wallet';
import SendMoney from './pages/SendMoney';
import ComingSoon from './pages/ComingSoon';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

const getRoleHome = (role) => {
  if (role === 'merchant') return '/merchant/dashboard';
  if (role === 'admin') return '/admin/dashboard';
  return '/dashboard';
};

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const GuestRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to={getRoleHome(user.role)} replace />;
  return children;
};

// Layout wrapper for authenticated pages
const DashboardLayout = ({ children, userType = 'customer' }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType={userType} />
      <div className="flex-1 ml-[250px] transition-all duration-300">
        <Topbar />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <Routes>
              {/* Auth Routes */}
              <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
              <Route path="/signup" element={<GuestRoute><Signup /></GuestRoute>} />
              <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />

              {/* Customer Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="customer">
                      <CustomerDashboard />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/wallet"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="customer">
                      <Wallet />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/send"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="customer">
                      <SendMoney />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/transactions"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="customer">
                      <Transactions />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="customer">
                      <Settings />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Merchant Routes */}
              <Route
                path="/merchant/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="merchant">
                      <MerchantDashboard />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route path="/merchant/revenue" element={<ProtectedRoute><DashboardLayout userType="merchant"><ComingSoon /></DashboardLayout></ProtectedRoute>} />
              <Route path="/merchant/api-keys" element={<ProtectedRoute><DashboardLayout userType="merchant"><ComingSoon /></DashboardLayout></ProtectedRoute>} />
              <Route path="/merchant/payments" element={<ProtectedRoute><DashboardLayout userType="merchant"><Transactions /></DashboardLayout></ProtectedRoute>} />
              <Route path="/merchant/settings" element={<ProtectedRoute><DashboardLayout userType="merchant"><Settings /></DashboardLayout></ProtectedRoute>} />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout userType="admin">
                      <AdminDashboard />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route path="/admin/users" element={<ProtectedRoute><DashboardLayout userType="admin"><ComingSoon /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/analytics" element={<ProtectedRoute><DashboardLayout userType="admin"><ComingSoon /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/ledger" element={<ProtectedRoute><DashboardLayout userType="admin"><ComingSoon /></DashboardLayout></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute><DashboardLayout userType="admin"><Settings /></DashboardLayout></ProtectedRoute>} />

              {/* Default Route */}
              <Route path="/" element={<Landing />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
