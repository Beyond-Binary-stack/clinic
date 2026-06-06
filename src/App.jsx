import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { AuthProvider, useAuth } from './contexts/AuthContext.jsx'
import { SidebarProvider, useSidebar } from './contexts/SidebarContext.jsx'
import Navbar from './components/Navbar.jsx'
import Login from './components/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Dashboard from './components/Dashboard.jsx'
import PatientManagement from './components/PatientManagement.jsx'
import AppointmentManagement from './components/AppointmentManagement.jsx'
import SessionManagement from './components/SessionManagement.jsx'
import PharmacyManagement from './components/PharmacyManagement.jsx'
import PaymentManagement from './components/PaymentManagement.jsx'
import PatientProfile from './components/PatientProfile.jsx'


const AppContent = () => {
  const { isAuthenticated, loading, user } = useAuth();
  const { sidebarCollapsed } = useSidebar();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <>
      <Navbar />
      <div className={`ml-0 min-h-screen transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<PatientManagement />} />
          <Route path="/patient/:id" element={<PatientProfile />} />
          <Route path="/appointments" element={<AppointmentManagement />} />
          <Route path="/sessions" element={<SessionManagement />} />
          <Route path="/pharmacy" element={<PharmacyManagement />} />
          <Route path="/payments" element={<PaymentManagement />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <SidebarProvider>
        <div className="App">
          <AppContent />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </SidebarProvider>
    </AuthProvider>
  )
}

export default App