import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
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
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Customer Routes */}
              <Route
                path="/dashboard"
                element={
                  <DashboardLayout userType="customer">
                    <CustomerDashboard />
                  </DashboardLayout>
                }
              />
              <Route
                path="/wallet"
                element={
                  <DashboardLayout userType="customer">
                    <Wallet />
                  </DashboardLayout>
                }
              />
              <Route
                path="/send"
                element={
                  <DashboardLayout userType="customer">
                    <SendMoney />
                  </DashboardLayout>
                }
              />
              <Route
                path="/transactions"
                element={
                  <DashboardLayout userType="customer">
                    <Transactions />
                  </DashboardLayout>
                }
              />
              <Route
                path="/settings"
                element={
                  <DashboardLayout userType="customer">
                    <Settings />
                  </DashboardLayout>
                }
              />

              {/* Merchant Routes */}
              <Route
                path="/merchant/dashboard"
                element={
                  <DashboardLayout userType="merchant">
                    <MerchantDashboard />
                  </DashboardLayout>
                }
              />
              <Route path="/merchant/revenue" element={<DashboardLayout userType="merchant"><ComingSoon /></DashboardLayout>} />
              <Route path="/merchant/api-keys" element={<DashboardLayout userType="merchant"><ComingSoon /></DashboardLayout>} />
              <Route path="/merchant/payments" element={<DashboardLayout userType="merchant"><Transactions /></DashboardLayout>} />
              <Route path="/merchant/settings" element={<DashboardLayout userType="merchant"><Settings /></DashboardLayout>} />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <DashboardLayout userType="admin">
                    <AdminDashboard />
                  </DashboardLayout>
                }
              />
              <Route path="/admin/users" element={<DashboardLayout userType="admin"><ComingSoon /></DashboardLayout>} />
              <Route path="/admin/analytics" element={<DashboardLayout userType="admin"><ComingSoon /></DashboardLayout>} />
              <Route path="/admin/ledger" element={<DashboardLayout userType="admin"><ComingSoon /></DashboardLayout>} />
              <Route path="/admin/settings" element={<DashboardLayout userType="admin"><Settings /></DashboardLayout>} />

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
