import React, { useEffect, useState } from 'react'
import { fetchCustomers, fetchCollections, fetchActivities, fetchStats, fetchInstallments, createReminderConfirmation } from '../../services/mockApi'

// Tabs component
function Tabs({ tabs, activeTab, setActiveTab }) {
  return (
    <div className="flex gap-4 border-b border-slate-700/50 mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`pb-3 px-2 font-medium text-sm transition-all ${
            activeTab === tab.id
              ? 'text-sky-400 border-b-2 border-sky-400'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

// DataCard for list items
function DataCard({ item, type, onEdit, onDelete }){
  if(type === 'customer'){
    return (
      <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/80 transition-all group">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-white group-hover:text-sky-300 transition-colors">{item.name}</h3>
            <p className="text-xs text-slate-400 mt-1">📱 {item.phone}</p>
          </div>
          <div className="text-right mr-4">
            <div className={`text-lg font-bold ${item.outstanding > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>${item.outstanding}</div>
            <div className="text-xs text-slate-400">Outstanding</div>
          </div>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={()=>onEdit && onEdit(item)} className="px-3 py-1 bg-sky-600/80 hover:bg-sky-600 text-white rounded text-xs">Edit</button>
          </div>
        </div>
      </div>
    )
  }

  if(type === 'collection'){
    return (
      <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/80 transition-all group">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-white">Installment #{item.installmentId}</h3>
            <p className="text-xs text-slate-400 mt-1">{item.method} • {new Date(item.paidAt).toLocaleDateString()}</p>
          </div>
          <div className="text-right mr-4">
            <div className="text-lg font-bold text-sky-400">${item.amount}</div>
          </div>
        </div>
      </div>
    )
  }

  if(type === 'activity'){
    return (
      <div className="bg-slate-800/30 rounded-lg p-3 text-sm text-slate-300">{item.action} {item.meta?.customer ? `· ${item.meta.customer}` : ''} <span className="text-xs text-slate-500">· {new Date(item.timestamp).toLocaleString()}</span></div>
    )
  }

  return null
}

export default function AgentDashboard(){
  const [activeTab, setActiveTab] = useState('dashboard')
  const [customers, setCustomers] = useState([])
  const [collections, setCollections] = useState([])
  const [activities, setActivities] = useState([])
  const [stats, setStats] = useState({ totalCollected: 0, dueCount: 0, customersWithOutstanding: 0, totalAgents: 0 })

  async function loadAll(){
    const [c, col, a, s] = await Promise.all([fetchCustomers(), fetchCollections(), fetchActivities(), fetchStats()])
    setCustomers(c)
    setCollections(col)
    setActivities(a)
    setStats(s)
  }

  const [upcoming, setUpcoming] = useState([])

  async function loadUpcoming(){
    const inst = await fetchInstallments()
    const today = new Date()
    const soon = inst.filter(i => {
      const d = new Date(i.dueDate)
      const diff = (d - today)/(1000*60*60*24)
      return diff >=0 && diff <= 14 // due within 14 days
    })
    setUpcoming(soon)
  }

  useEffect(()=>{ loadAll(); function onData(){ loadAll() }; window.addEventListener('dataChanged', onData); return ()=> window.removeEventListener('dataChanged', onData) }, [])

  useEffect(()=>{ loadUpcoming(); function onData(){ loadUpcoming() }; window.addEventListener('dataChanged', onData); return ()=> window.removeEventListener('dataChanged', onData) }, [])

  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'customers', label: '👥 Customers' },
    { id: 'history', label: '⏰ History' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-slate-900/80 to-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Dashboard</h1>
              <p className="text-slate-400 text-sm mt-1">Track your collections and performance metrics</p>
            </div>
            <div className="text-slate-400 text-sm">{new Date().toLocaleDateString()}</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
            <div className="text-slate-400 text-xs font-medium mb-2">Collected</div>
            <div className="text-2xl font-bold text-white">${stats.totalCollected}</div>
          </div>
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
            <div className="text-slate-400 text-xs font-medium mb-2">Collections</div>
            <div className="text-2xl font-bold text-white">{collections.length}</div>
          </div>
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
            <div className="text-slate-400 text-xs font-medium mb-2">Customers</div>
            <div className="text-2xl font-bold text-white">{customers.length}</div>
          </div>
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
            <div className="text-slate-400 text-xs font-medium mb-2">Outstanding</div>
            <div className="text-2xl font-bold text-rose-400">${stats.customersWithOutstanding * 100}</div>
          </div>
        </div>

        <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-slate-800/40 rounded-lg p-6">              
                <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {activities.slice(0,6).map(a => <div key={a.id}><DataCard item={a} type="activity" /></div>)}
                </div>
              </div>

                <div className="card rounded-lg p-4 shadow-sm border border-slate-700/40">
                  <h2 className="text-lg font-semibold text-white mb-4">Upcoming Due (14 days)</h2>
                <div className="space-y-2 max-h-80 overflow-auto">
                  {upcoming.length === 0 ? <div className="text-slate-400">No upcoming due dates</div> : upcoming.map(i => (
                    <div key={i.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium">Installment #{i.id} • due {i.dueDate}</div>
                        <div className="text-xs text-slate-500">Customer #{i.customerId}</div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={async ()=>{ await createReminderConfirmation({ customerId: i.customerId, agentId: 2, scheduleId: null, templateId: null }); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Reminder confirmed', type: 'success' } })) }catch(e){} }} className="px-2 py-1 bg-sky-600 text-white rounded text-sm">Confirm</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="grid gap-4">
            {customers.map(c => <DataCard key={c.id} item={c} type="customer" />)}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="grid gap-4">
            {collections.map(col => <DataCard key={col.id} item={col} type="collection" />)}
          </div>
        )}
      </div>
    </div>
  )
}