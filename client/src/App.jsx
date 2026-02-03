import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// Admin Imports
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import KYCReview from './pages/admin/KYCReview';
import TransactionMonitor from './pages/admin/TransactionMonitor';
import AuditLogs from './pages/admin/AuditLogs';

import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-cyber-black text-white font-sans selection:bg-cyber-green selection:text-black">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Customer Routes */}
            <Route element={<ProtectedRoute allowedRoles={['user']} />}>
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="kyc" element={<KYCReview />} />
                <Route path="transactions" element={<TransactionMonitor />} />
                <Route path="logs" element={<AuditLogs />} />
              </Route>
            </Route>


            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>

        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
