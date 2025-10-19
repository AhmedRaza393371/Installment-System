import React, { useState } from 'react'
import { useNavigate,Link,useLocation } from 'react-router-dom'
import { loginAs } from '../services/mockAuth'

function TopNav(){
  const location = useLocation()
  const isActive = (path) => location.pathname === path
  return (
    <nav className="w-full flex items-center justify-between px-6 lg:px-16 py-5 relative z-50">
      <div className="flex items-center gap-3">
        <div className="px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded text-white">IS</div>
        <div className="font-semibold text-xl tracking-wide text-white">InstallmentSys</div>
      </div>

      <div className="flex items-center gap-8">
        <Link to="/" className={isActive('/') ? 'text-white font-semibold underline' : 'text-slate-200 hover:text-white'}>Home</Link>
        <Link to="/about" className={isActive('/about') ? 'text-white font-semibold underline' : 'text-slate-200 hover:text-white'}>About Us</Link>
        <Link to="/contact" className={isActive('/contact') ? 'text-white font-semibold underline' : 'text-slate-200 hover:text-white'}>Contact Us</Link>
        <Link to="/login" className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg shadow">Login</Link>
      </div>
    </nav>
  )
}



export default function Login(){
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    setError('')
    if(user === 'admin' && pass === 'admin123'){
      await loginAs('admin')
      navigate('/admin')
      return
    }
    if(user === 'agent' && pass === 'agent123'){
      await loginAs('agent')
      navigate('/agent')
      return
    }
    setError('Invalid credentials')
  }

  return (
    <div className="min-h-screen bg-slate-900 ">
      <TopNav />
          <div className="min-h-screen bg-slate-900 flex items-center justify-center">

      <form onSubmit={submit} className="w-full max-w-md bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700/50 shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-2">Sign in to InstallmentSys</h2>
        <p className="text-sm text-slate-400 mb-6">Enter your credentials to continue</p>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-slate-300 block mb-1">Username</label>
            <input value={user} onChange={e=>setUser(e.target.value)} className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="admin or agent" />
          </div>
          <div>
            <label className="text-sm text-slate-300 block mb-1">Password</label>
            <input value={pass} onChange={e=>setPass(e.target.value)} type="password" className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="password" />
          </div>

          {error && <div className="text-sm text-red-400">{error}</div>}

          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg shadow">Sign in</button>
            <div className="text-sm text-slate-400">Demo: admin/admin123 or agent/agent123</div>
          </div>
        </div>
      </form>
      </div>
    </div>
  )
}
