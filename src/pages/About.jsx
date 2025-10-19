import React from 'react'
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

export default function About(){
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      <TopNav />

      <main className="flex-1 max-w-5xl mx-auto px-6 lg:px-12 py-16">
        <h1 className="text-4xl font-extrabold mb-4">About Genz Developers</h1>
        <p className="text-lg text-slate-300 mb-6">We are Genz Developers — we build pragmatic web solutions for small teams. We deliver demos, training-friendly frontends, and lightweight tools to help operations teams stay productive.</p>

        <section className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-lg bg-white/6 border border-white/6">
            <h3 className="font-semibold">Our Mission</h3>
            <p className="text-slate-300 mt-2">Deliver simple, maintainable, and demo-first solutions that reduce time-to-value for product owners.</p>
          </div>

          <div className="p-6 rounded-lg bg-white/6 border border-white/6">
            <h3 className="font-semibold">What We Do</h3>
            <p className="text-slate-300 mt-2">We build web applications, admin panels, and mock APIs to validate workflows quickly and iterate with stakeholders.</p>
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-2xl font-semibold mb-3">Contact</h3>
          <p className="text-slate-300">Email us at <a href="mailto:hello@genz.dev" className="text-sky-400">hello@genz.dev</a> to discuss your project.</p>
        </section>
      </main>

      <footer className="border-t border-white/6 py-6 text-sm text-slate-400 px-6 lg:px-12">© {new Date().getFullYear()} Genz Developers</footer>
    </div>
  )
}
