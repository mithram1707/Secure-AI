import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@mui/material'
import { AuthProvider, useAuth } from './context/AuthContext'
import theme from './theme/theme'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ThreatMonitoring from './pages/ThreatMonitoring'
import IncidentReports from './pages/IncidentReports'
import AgentActivity from './pages/AgentActivity'
import UserManagement from './pages/UserManagement'

const PrivateRoute = ({ children, adminOnly }) => {
  const { isAuthenticated, user } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" />
  if (adminOnly && user?.role !== 'ADMIN') return <Navigate to="/dashboard" />
  return children
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
              <Route index element={<Navigate to="/dashboard" />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="threats" element={<ThreatMonitoring />} />
              <Route path="reports" element={<IncidentReports />} />
              <Route path="agents" element={<AgentActivity />} />
              <Route path="users" element={<PrivateRoute adminOnly><UserManagement /></PrivateRoute>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
