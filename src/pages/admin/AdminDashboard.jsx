import React, { useState } from 'react'

// Tab component for switching between views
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

// Card component for data display
function DataCard({ item, onEdit, onDelete, type }) {
  if (type === 'agent') {
    return (
      <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/80 transition-all group">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-white group-hover:text-sky-300 transition-colors">{item.name}</h3>
            <p className="text-xs text-slate-400 mt-1">📱 {item.phone}</p>
          </div>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => onEdit(item)} className="px-3 py-1 bg-sky-600/80 hover:bg-sky-600 text-white rounded text-xs transition-colors">
              Edit
            </button>
            <button onClick={() => onDelete(item.id)} className="px-3 py-1 bg-red-600/80 hover:bg-red-600 text-white rounded text-xs transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'customer') {
    return (
      <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/80 transition-all group">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-white group-hover:text-sky-300 transition-colors">{item.name}</h3>
            <p className="text-xs text-slate-400 mt-1">📱 {item.phone}</p>
          </div>
          <div className="text-right mr-4">
            <div className="text-lg font-bold text-rose-400">${item.outstanding}</div>
            <p className="text-xs text-slate-400">Outstanding</p>
          </div>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => onEdit(item)} className="px-3 py-1 bg-sky-600/80 hover:bg-sky-600 text-white rounded text-xs transition-colors">
              Edit
            </button>
            <button onClick={() => onDelete(item.id)} className="px-3 py-1 bg-red-600/80 hover:bg-red-600 text-white rounded text-xs transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'collection') {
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
          <button onClick={() => onDelete(item.id)} className="px-3 py-1 bg-red-600/80 hover:bg-red-600 text-white rounded text-xs transition-colors opacity-0 group-hover:opacity-100">
            Delete
          </button>
        </div>
      </div>
    )
  }
}

// Main Admin Dashboard
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('agents')
  const [agents, setAgents] = useState([
    { id: 1, name: 'John Smith', phone: '555-0101' },
    { id: 2, name: 'Jane Doe', phone: '555-0102' },
  ])
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Alice Johnson', phone: '555-1001', outstanding: 1200 },
    { id: 2, name: 'Bob Wilson', phone: '555-1002', outstanding: 850 },
    { id: 3, name: 'Carol White', phone: '555-1003', outstanding: 0 },
  ])
  const [collections, setCollections] = useState([
    { id: 1, installmentId: 1, method: 'cash', amount: 500, paidAt: '2024-10-15' },
    { id: 2, installmentId: 2, method: 'bank_transfer', amount: 1000, paidAt: '2024-10-14' },
  ])
  const [editingAgent, setEditingAgent] = useState(null)
  const [newAgent, setNewAgent] = useState({ name: '', phone: '' })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900/80 to-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-slate-400 text-sm mt-1">Manage agents, customers and collections</p>
            </div>
            <div className="text-slate-400 text-sm">{new Date().toLocaleDateString()}</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
              <div className="text-slate-400 text-xs font-medium mb-2">TOTAL AGENTS</div>
              <div className="text-2xl font-bold text-white">{agents.length}</div>
            </div>
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
              <div className="text-slate-400 text-xs font-medium mb-2">TOTAL CUSTOMERS</div>
              <div className="text-2xl font-bold text-white">{customers.length}</div>
            </div>
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
              <div className="text-slate-400 text-xs font-medium mb-2">OUTSTANDING</div>
              <div className="text-2xl font-bold text-rose-400">${customers.reduce((sum, c) => sum + c.outstanding, 0)}</div>
            </div>
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-lg p-4">
              <div className="text-slate-400 text-xs font-medium mb-2">COLLECTIONS</div>
              <div className="text-2xl font-bold text-sky-400">${collections.reduce((sum, c) => sum + c.amount, 0)}</div>
            </div>
          </div>

          {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'agents', label: '👥 Agents' },
            { id: 'customers', label: '👤 Customers' },
            { id: 'collections', label: '💰 Collections' },
          ]}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Agents Tab */}
        {activeTab === 'agents' && (
          <div className="space-y-6">
            {/* Agent List */}

            <div className="grid gap-4 list-scroll">
              {agents.map(agent => (
                <DataCard key={agent.id} item={agent} type="agent" onEdit={setEditingAgent} onDelete={() => {}} />
              ))}
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="grid gap-4 list-scroll">
            {customers.map(customer => (
              <DataCard key={customer.id} item={customer} type="customer" onEdit={() => {}} onDelete={() => {}} />
            ))}
          </div>
        )}

        {/* Collections Tab */}
        {activeTab === 'collections' && (
          <div className="grid gap-4 list-scroll">
            {collections.map(collection => (
              <DataCard key={collection.id} item={collection} type="collection" onEdit={() => {}} onDelete={() => {}} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}