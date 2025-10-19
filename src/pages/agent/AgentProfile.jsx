import React, { useState } from 'react'

export default function AgentProfile() {
  const [user] = useState({
    name: 'John Smith',
    email: 'john.smith@company.com',
    phone: '555-0101',
    role: 'Collection Agent',
    joinDate: '2023-06-15',
    status: 'active',
    collectionsTotal: 125400,
    collectionsMonth: 18500,
  })
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [emailNotifications, setEmailNotifications] = useState(true)

  return (
    <>
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
        <p className="text-slate-400">View and manage your account information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-xl border border-slate-700/50 rounded-xl p-8 lg:col-span-1">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 to-cyan-400 mb-4"></div>
            <img
              src="https://ui-avatars.com/api/?name=John+Smith&background=a855f7&color=fff&size=96"
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
            <h2 className="text-2xl font-bold text-white text-center">{user.name}</h2>
            <p className="text-slate-400 text-sm mt-1">{user.role}</p>
            <div className="mt-4 px-3 py-1 bg-emerald-500/30 text-emerald-300 rounded-full text-xs font-semibold">
              {user.status.toUpperCase()}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700/50 space-y-4">
            <div>
              <div className="text-xs text-slate-400 font-semibold mb-1">JOINED</div>
              <div className="text-sm text-white">{new Date(user.joinDate).toLocaleDateString()}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-semibold mb-1">EMAIL</div>
              <div className="text-sm text-white break-all">{user.email}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-semibold mb-1">PHONE</div>
              <div className="text-sm text-white">{user.phone}</div>
            </div>
          </div>

          <button className="w-full mt-6 px-4 py-2 bg-sky-600/80 hover:bg-sky-600 text-white rounded-lg font-medium transition-colors">
            Edit Profile
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-slate-400 text-sm font-medium mb-2">Total Collections</div>
                <div className="text-3xl font-bold text-sky-400">${(user.collectionsTotal / 1000).toFixed(1)}k</div>
                <div className="text-xs text-slate-500 mt-1">All time</div>
              </div>
              <div>
                <div className="text-slate-400 text-sm font-medium mb-2">This Month</div>
                <div className="text-3xl font-bold text-emerald-400">${(user.collectionsMonth / 1000).toFixed(1)}k</div>
                <div className="text-xs text-emerald-400/70 mt-1">↑ 12% vs last month</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Danger Zone</h3>
            <button className="w-full px-4 py-3 bg-red-600/20 border border-red-600/30 hover:bg-red-600/30 text-red-400 rounded-lg font-medium transition-colors">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </>
  )
  }