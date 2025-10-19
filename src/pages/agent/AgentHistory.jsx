import React, { useEffect, useState } from 'react'
import { fetchCollections } from '../../services/mockApi'

export default function AgentHistory() {
  const [history] = useState([
    { id: 1, type: 'payment', customer: 'Sarah Johnson', amount: 150, method: 'cash', date: '2024-10-15' },
    { id: 2, type: 'payment', customer: 'Mike Davis', amount: 200, method: 'bank_transfer', date: '2024-10-15' },
    { id: 3, type: 'visit', customer: 'Emma Wilson', note: 'Promised payment next week', date: '2024-10-14' },
    { id: 4, type: 'payment', customer: 'James Brown', amount: 100, method: 'cash', date: '2024-10-13' },
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Activity History</h1>
        <p className="text-slate-400">Review your recent collections and visits</p>
      </div>

      <div className="space-y-3 list-scroll">
        {history.map(h => (
          <div key={h.id} className="card rounded-lg p-4 flex justify-between items-center shadow-sm hover:shadow-md border border-slate-700/40">
            <div>
              <div className="font-medium text-white">{h.type === 'payment' ? 'Payment Collected' : 'Visit Logged'}</div>
              <div className="text-xs text-slate-400 mt-1">{h.customer}</div>
            </div>
            <div className="text-right">
              {h.type === 'payment' ? (
                <div>
                  <div className="text-lg font-bold text-emerald-400">${h.amount}</div>
                  <div className="text-xs text-slate-400">{h.method.replace('_', ' ')}</div>
                </div>
              ) : (
                <div className="text-sm text-slate-400">{h.note}</div>
              )}
              <div className="text-xs text-slate-400 mt-1">{new Date(h.date).toLocaleDateString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}