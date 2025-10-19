import React, { useState } from 'react'
import { getCurrentUser } from '../../services/mockAuth'

export default function AdminProfile(){
  const [user] = useState({
    name: 'Admin User',
    email: 'admin@company.com',
    phone: '555-0100',
    role: 'System Administrator',
    joinDate: '2022-01-10',
    status: 'active',
    agentsManaged: 12,
    totalCollections: 450000,
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Admin Profile</h1>
        <p className="text-slate-400">Manage your administrator account</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-xl border border-slate-700/50 rounded-xl p-8">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 mb-4"></div>
            <img 
              src="https://ui-avatars.com/api/?name=Admin+User&background=a855f7&color=fff&size=96" 
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
            <h2 className="text-2xl font-bold text-white text-center">{user.name}</h2>
            <p className="text-slate-400 text-sm mt-1">{user.role}</p>
            <div className="mt-4 px-3 py-1 bg-purple-500/30 text-purple-300 rounded-full text-xs font-semibold">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
              <div className="text-slate-400 text-sm font-medium mb-2">Agents Managed</div>
              <div className="text-3xl font-bold text-purple-400">{user.agentsManaged}</div>
            </div>
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
              <div className="text-slate-400 text-sm font-medium mb-2">Total Collections</div>
              <div className="text-3xl font-bold text-sky-400">${(user.totalCollections / 1000).toFixed(0)}k</div>
            </div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">System Access</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <span className="text-white">Full System Access</span>
                <span className="text-emerald-400 text-sm font-semibold">GRANTED</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <span className="text-white">User Management</span>
                <span className="text-emerald-400 text-sm font-semibold">ENABLED</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <span className="text-white">Report Generation</span>
                <span className="text-emerald-400 text-sm font-semibold">ENABLED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
