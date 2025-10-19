import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import Login from './pages/Login'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

import AgentDashboard from './pages/agent/AgentDashboard'
import AgentCustomers from './pages/agent/AgentCustomers'
import AgentCollections from './pages/agent/AgentCollections'
import AgentHistory from './pages/agent/AgentHistory'
import AgentProfile from './pages/agent/AgentProfile'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminAgents from './pages/admin/AdminAgents'
import AdminReports from './pages/admin/AdminReports'
import AdminProfile from './pages/admin/AdminProfile'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminCollections from './pages/admin/AdminCollections'
import AdminPaymentConfig from './pages/admin/PaymentConfig'
import AdminReminders from './pages/admin/Reminders'
import AdminPaymentPlans from './pages/admin/PaymentPlans'
import AdminReceipts from './pages/admin/Receipts'
import AdminReversals from './pages/admin/Reversals'
import AdminPaymentMethods from './pages/admin/PaymentMethods'
import AdminAnalytics from './pages/admin/AdminAnalytics'

import { getCurrentUser, loginAs } from './services/mockAuth'

function ProtectedRoute({ children, roles }){
  const user = getCurrentUser()
  if(!user) return <Navigate to="/" replace />
  if(roles && !roles.includes(user.role)) return <div className="p-6">Access denied</div>
  return children
}

// Root login page will be rendered at '/'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />

        <Route path="/agent" element={<ProtectedRoute roles={["agent"]}><Layout><AgentDashboard/></Layout></ProtectedRoute>} />
        <Route path="/agent/customers" element={<ProtectedRoute roles={["agent"]}><Layout><AgentCustomers/></Layout></ProtectedRoute>} />
        <Route path="/agent/collections" element={<ProtectedRoute roles={["agent"]}><Layout><AgentCollections/></Layout></ProtectedRoute>} />
        <Route path="/agent/history" element={<ProtectedRoute roles={["agent"]}><Layout><AgentHistory/></Layout></ProtectedRoute>} />
        <Route path="/agent/profile" element={<ProtectedRoute roles={["agent"]}><Layout><AgentProfile/></Layout></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><Layout><AdminDashboard/></Layout></ProtectedRoute>} />
        <Route path="/admin/agents" element={<ProtectedRoute roles={["admin"]}><Layout><AdminAgents/></Layout></ProtectedRoute>} />
  <Route path="/admin/reports" element={<ProtectedRoute roles={["admin"]}><Layout><AdminReports/></Layout></ProtectedRoute>} />
  <Route path="/admin/customers" element={<ProtectedRoute roles={["admin"]}><Layout><AdminCustomers/></Layout></ProtectedRoute>} />
  <Route path="/admin/collections" element={<ProtectedRoute roles={["admin"]}><Layout><AdminCollections/></Layout></ProtectedRoute>} />
        <Route path="/admin/payment-config" element={<ProtectedRoute roles={["admin"]}><Layout><AdminPaymentConfig/></Layout></ProtectedRoute>} />
        <Route path="/admin/reminders" element={<ProtectedRoute roles={["admin"]}><Layout><AdminReminders/></Layout></ProtectedRoute>} />
        <Route path="/admin/payment-plans" element={<ProtectedRoute roles={["admin"]}><Layout><AdminPaymentPlans/></Layout></ProtectedRoute>} />
        <Route path="/admin/receipts" element={<ProtectedRoute roles={["admin"]}><Layout><AdminReceipts/></Layout></ProtectedRoute>} />
        <Route path="/admin/reversals" element={<ProtectedRoute roles={["admin"]}><Layout><AdminReversals/></Layout></ProtectedRoute>} />
        <Route path="/admin/payment-methods" element={<ProtectedRoute roles={["admin"]}><Layout><AdminPaymentMethods/></Layout></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute roles={["admin"]}><Layout><AdminAnalytics/></Layout></ProtectedRoute>} />
        <Route path="/admin/profile" element={<ProtectedRoute roles={["admin"]}><Layout><AdminProfile/></Layout></ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
