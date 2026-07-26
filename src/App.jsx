import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Orders from './pages/Orders'
import Customers from './pages/Customers'
import Messages from './pages/Messages'
import Performance from './pages/Performance'
import Reports from './pages/Reports'
import Workspace from './pages/Workspace'
import Tasks from './pages/Tasks'
import Calendar from './pages/Calendar'
import Feedback from './pages/Feedback'
import Help from './pages/Help'
import Settings from './pages/Settings'

function LoginRoute() {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <Login />
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<LoginRoute />} />

          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/insights/performance" element={<Performance />} />
            <Route path="/insights/reports" element={<Reports />} />
            <Route path="/workspaces/sales" element={<Workspace type="sales" />} />
            <Route
              path="/workspaces/account-management"
              element={<Workspace type="account" />}
            />
            <Route
              path="/workspaces/support-success"
              element={<Workspace type="support" />}
            />
            <Route path="/workspaces/new" element={<Workspace type="new" />} />
            <Route path="/productivity/tasks" element={<Tasks />} />
            <Route path="/productivity/calendar" element={<Calendar />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/help" element={<Help />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
