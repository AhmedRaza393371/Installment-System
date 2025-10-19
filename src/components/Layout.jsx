import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import { getCurrentUser } from '../services/mockAuth'
import { fetchStats, fetchNotifications } from '../services/mockApi'
import { useEffect, useState } from 'react'
import Toast from './Toast'

export default function Layout({ children }) {
  const user = getCurrentUser()
  const [stats, setStats] = useState({ totalCollected: 0, dueCount: 0, customersWithOutstanding: 0 })
  const [notifications, setNotifications] = useState([])

  async function loadWidgets(){
    const s = await fetchStats()
    const n = await fetchNotifications()
    setStats(s)
    setNotifications(n)
  }

  useEffect(()=>{
    loadWidgets()
    function onData(){ loadWidgets() }
    window.addEventListener('dataChanged', onData)
    // ensure the page uses a unified dark theme that matches the sidebar/header
    document.body.classList.add('dark-theme')
    return ()=> {
      window.removeEventListener('dataChanged', onData)
      document.body.classList.remove('dark-theme')
    }
  },[])

  return (
    <div className="min-h-screen">
      <Header />
  <div className="max-w-screen-xl mx-auto px-6 sm:px-8 lg:px-10 py-8 dark-main">
        <div className="flex gap-8">
          <aside className="block w-64 flex-shrink-0">
            <div>
              <Sidebar role={user?.role || 'agent'} />
            </div>
          </aside>

          <main className="flex-1">
            {children}
          </main>

          <aside className="hidden xl:block w-72 flex-shrink-0">
            <div className="sticky top-20">
              {/* Right-side widgets (notifications, tips, stats) */}
              <div className="space-y-6">
                <div className="card p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">Notifications</div>
                      <div className="font-semibold mt-1">{notifications.length} recent</div>
                    </div>
                    <div className="text-sky-600 bg-sky-100 rounded-full p-2">🔔</div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {notifications.slice(0,3).map(n => (
                      <div key={n.id} className="text-sm text-gray-700">{n.action} {n.meta?.customer ? `· ${n.meta.customer}` : ''}</div>
                    ))}
                  </div>
                </div>

                <div className="card p-4">
                  <div className="text-sm text-gray-500">Quick Stats</div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 bg-white/5 rounded">Collected<br/><span className="font-semibold">${stats.totalCollected}</span></div>
                    <div className="p-3 bg-white/5 rounded">Due<br/><span className="font-semibold">{stats.dueCount}</span></div>
                    <div className="col-span-2 p-3 bg-white/5 rounded">Customers with outstanding<br/><span className="font-semibold">{stats.customersWithOutstanding}</span></div>
                  </div>
                </div>

                <div className="card p-4">
                  <div className="text-sm text-gray-500">Tips</div>
                  <div className="mt-2 text-sm text-gray-600">Use the Record button to quickly log payments. You can switch to Admin to view system reports.</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-12 text-center text-xs text-gray-500 pb-6">
        © {new Date().getFullYear()} Installment Management
      </footer>
      <Toast />
    </div>
  )
}
