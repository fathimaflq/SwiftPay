import React from 'react'
import { Routes, Route, Outlet, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'

import Welcome from './pages/Welcome.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import SendMoney from './pages/SendMoney.jsx'
import ReceiveMoney from './pages/ReceiveMoney.jsx'
import Transactions from './pages/Transactions.jsx'
import Profile from './pages/Profile.jsx'
import Settings from './pages/Settings.jsx'
import Admin from './pages/Admin.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import Loading from './pages/Loading.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import TestFirestore from './TestFirestore.jsx'

function AppLayout() {
  return (
    <div className="md:pl-72">
      <Navbar />
      <main className="mx-auto max-w-7xl p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const noSidebarRoutes = ['/', '/login', '/signup']
  const showSidebar = !noSidebarRoutes.includes(location.pathname)

  return (
    <div className="min-h-screen">
      {showSidebar && <Sidebar />}
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/test" element={<TestFirestore />} />

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/send" element={<ProtectedRoute><SendMoney /></ProtectedRoute>} />
          <Route path="/receive" element={<ProtectedRoute><ReceiveMoney /></ProtectedRoute>} />
          <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          <Route path="/loading" element={<Loading />} />
        </Route>

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </div>
  )
}


