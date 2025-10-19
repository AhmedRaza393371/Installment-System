import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Sidebar({ role = 'agent' }) {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const agentItems = [
    { label: 'Dashboard', icon: '📊', href: '/agent' },
    { label: 'Customers', icon: '👥', href: '/agent/customers' },
    { label: 'Collections', icon: '💰', href: '/agent/collections' },
    { label: 'History', icon: '⏰', href: '/agent/history' },
    { label: 'Profile', icon: '👤', href: '/agent/profile' },
  ]

  const adminItems = [
    { label: 'Dashboard', icon: '📊', href: '/admin' },
    { label: 'Agents', icon: '👥', href: '/admin/agents' },
    { label: 'Reports', icon: '📈', href: '/admin/reports' },
    { label: 'Payment Config', icon: '⚙️', href: '/admin/payment-config' },
    { label: 'Reminders', icon: '⏰', href: '/admin/reminders' },
    { label: 'Payment Plans', icon: '🧾', href: '/admin/payment-plans' },
    { label: 'Receipts', icon: '📩', href: '/admin/receipts' },
    { label: 'Reversals', icon: '↩️', href: '/admin/reversals' },
    { label: 'Payment Methods', icon: '💳', href: '/admin/payment-methods' },
    { label: 'Analytics', icon: '📊', href: '/admin/analytics' },
    { label: 'Customers', icon: '👥', href: '/admin/customers' },
    { label: 'Collections', icon: '💰', href: '/admin/collections' },
    { label: 'Profile', icon: '👤', href: '/admin/profile' },
  ]

  const items = role === 'admin' ? adminItems : agentItems

  function isActive(href){
    if(href === '/') return location.pathname === '/'
    return location.pathname === href || location.pathname.startsWith(href + '/')
  }

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-64'} transition-all duration-300 ease-in-out`}>
      <div className="h-full min-h-screen rounded-xl overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-lg">
        <div className="flex items-center justify-between px-4 py-4">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center w-full' : ''}`}>
            <div className="bg-white/10 rounded p-1">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 7a1 1 0 011-1h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7z"/>
              </svg>
            </div>
            {!collapsed && <div className="text-lg font-semibold">InstallmentSys</div>}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d={collapsed ? 'M9 6l6 6-6 6' : 'M15 18l-6-6 6-6'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <nav className="mt-4 px-2">
          {items.map((item, i) => (
            <Link
              key={i}
              to={item.href}
              className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''} px-3 py-3 rounded-lg transition-colors text-sm font-medium group ${isActive(item.href) ? 'bg-white/6 ring-1 ring-sky-400/20' : 'hover:bg-white/10'}`}
              title={item.label}
            >
              <span className={`text-lg ${isActive(item.href) ? 'opacity-100' : 'group-hover:scale-110'} transition-transform`}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="mt-auto px-4 py-4 border-t border-slate-700/50">
          {!collapsed ? (
            <div className="text-xs text-white/70">v0.1 © {new Date().getFullYear()}</div>
          ) : (
            <div className="text-center text-xs text-white/70">v0.1</div>
          )}
        </div>
      </div>
    </aside>
  )
}