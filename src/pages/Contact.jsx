import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function TopNav(){
  const location = useLocation()
  const isActive = (path) => location.pathname === path
  return (
    <nav className="w-full flex items-center justify-between px-6 lg:px-16 py-5 relative z-50">
      <div className="flex items-center gap-3">
        <div className="px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded text-white">IS</div>
        <div className="font-semibold text-xl tracking-wide">InstallmentSys</div>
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

export default function Contact(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  function submit(e){
    e.preventDefault()
    // front-end only: show success toast-like message
    setStatus({ type: 'success', message: 'Message received (mock). We will contact you.' })
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      <TopNav />

      <main className="flex-1 max-w-3xl mx-auto px-6 lg:px-12 py-16">
        <h1 className="text-3xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-slate-300 mb-6">Have a question or need a demo? Send us a message and we'll get back to you.</p>

        {status && (
          <div className={`p-3 rounded mb-4 ${status.type === 'success' ? 'bg-emerald-600/30 text-emerald-200' : 'bg-rose-600/30 text-rose-200'}`}>
            {status.message}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-200">Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 block w-full rounded-md border border-white/10 bg-transparent px-3 py-2" placeholder="Your name" />
          </div>

          <div>
            <label className="block text-sm text-slate-200">Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 block w-full rounded-md border border-white/10 bg-transparent px-3 py-2" placeholder="you@example.com" />
          </div>

          <div>
            <label className="block text-sm text-slate-200">Message</label>
            <textarea value={message} onChange={e=>setMessage(e.target.value)} className="mt-1 block w-full rounded-md border border-white/10 bg-transparent px-3 py-2 h-40" placeholder="How can we help?" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded text-white">Send</button>
            <Link to="/" className="px-4 py-2 border rounded text-slate-200">Back</Link>
          </div>
        </form>
      </main>

      <footer className="border-t border-white/6 py-6 text-sm text-slate-400 px-6 lg:px-12">© {new Date().getFullYear()} Genz Developers</footer>
    </div>
  )
}
