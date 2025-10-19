import React, { useEffect, useState } from 'react'
import { fetchReversalRequests, processReversal } from '../../services/mockApi'

export default function AdminReversals(){
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  async function load(){ setLoading(true); setRequests(await fetchReversalRequests()); setLoading(false) }
  useEffect(()=>{ load() }, [])

  async function handleProcess(id, approve){ await processReversal(id, { approve, adminId: 1 }); load(); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: approve ? 'Reversal approved' : 'Reversal rejected', type: 'success' } })) }catch(e){} }

  return (
    <div>
      <h1 className="text-2xl font-bold">Payment Reversals & Refunds</h1>
      <p className="text-sm text-slate-500 mt-1">Approve/reject reversal requests and process refunds (mock).</p>

      <div className="mt-4 bg-white rounded-lg p-4 shadow-sm border border-slate-200">
        <h3 className="font-medium">Pending Reversals</h3>
        <div className="mt-3 space-y-2">
          {loading ? <div className="text-slate-400">Loading...</div> : requests.length === 0 ? <div className="text-slate-400">No pending requests</div> : requests.map(r => (
            <div key={r.id} className="p-3 border rounded flex items-center justify-between">
              <div>
                <div className="font-medium">Request #{r.id} · ${r.amount}</div>
                <div className="text-xs text-slate-500">Customer #{r.customerId} · {r.reason}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>handleProcess(r.id, true)} className="px-3 py-1 bg-emerald-500 text-white rounded">Approve</button>
                <button onClick={()=>handleProcess(r.id, false)} className="px-3 py-1 bg-red-100 text-red-700 rounded">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
