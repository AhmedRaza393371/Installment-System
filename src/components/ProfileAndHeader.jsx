import React, { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import AgentProfile from '../pages/agent/AgentProfile'
import AdminProfile from '../pages/admin/AdminProfile'

// Main Export
export default function ProfileAndHeader() {
  const [activeSection, setActiveSection] = useState('agent-profile')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <Sidebar />

          <main className="flex-1">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveSection('agent-profile')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeSection === 'agent-profile'
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Agent Profile
              </button>
              <button
                onClick={() => setActiveSection('admin-profile')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeSection === 'admin-profile'
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Admin Profile
              </button>
            </div>

            {activeSection === 'agent-profile' && <AgentProfile />}
            {activeSection === 'admin-profile' && <AdminProfile />}
          </main>
        </div>
      </div>
    </div>
  )
}