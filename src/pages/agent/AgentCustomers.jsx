import React, { useEffect, useState, useRef } from 'react'
import { fetchCustomers, createCustomer, updateCustomer, fetchInstallments, fetchCollections } from '../../services/mockApi'
import CustomerModal from '../../components/CustomerModal'

export default function AgentCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalInitial, setModalInitial] = useState(null)

  async function load(){
    setLoading(true)
    try{ const data = await fetchCustomers(); setCustomers(data) }catch(e){}
    setLoading(false)
  }

  useEffect(()=>{ load(); function onData(){ load() }; window.addEventListener('dataChanged', onData); return ()=> window.removeEventListener('dataChanged', onData) }, [])

  function openNew(){ setModalInitial(null); setModalOpen(true) }
  function openEdit(c){ setModalInitial(c); setModalOpen(true) }
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyCustomer, setHistoryCustomer] = useState(null)
  const [historyData, setHistoryData] = useState({ installments: [], collections: [] })

  async function openHistory(c){
    setHistoryCustomer(c)
    const inst = await fetchInstallments()
    const cols = await fetchCollections()
    setHistoryData({ installments: inst.filter(i=>i.customerId === c.id), collections: cols.filter(cl=> inst.find(i=>i.id === cl.installmentId)) })
    setHistoryOpen(true)
  }

  async function handleSave(payload){
    if(modalInitial){ await updateCustomer(modalInitial.id, payload) }
    else { await createCustomer(payload) }
    setModalOpen(false)
    load()
    try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: modalInitial ? 'Customer updated' : 'Customer created', type: 'success' } })) }catch(e){}
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-0">My Customers</h1>
          <p className="text-slate-500 text-sm">Manage and track your assigned customers</p>
        </div>
        <div>
          <button onClick={openNew} className="px-4 py-2 bg-sky-600/80 text-white rounded-lg text-sm font-medium transition-colors">New Customer</button>
        </div>
      </div>

  <div className="grid gap-4 list-scroll">
        {loading ? (
          <div className="text-slate-400">Loading...</div>
        ) : customers.length === 0 ? (
          <div className="text-slate-400">No customers yet</div>
        ) : (
          customers.map(c => (
            <div key={c.id} className="card rounded-lg p-4 flex justify-between items-center shadow-sm hover:shadow-md border border-slate-700/40">
              <div>
                <div className="font-medium text-white">{c.name}</div>
                <div className="text-xs text-slate-400 mt-1">📱 {c.phone} • Last: {c.lastPayment ? new Date(c.lastPayment).toLocaleDateString() : '—'}</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-sm text-slate-300">id: {c.id}</div>
                <div className="text-right">
                  {c.outstanding > 0 ? (
                    <div>
                      <div className="text-lg font-bold text-rose-500">${c.outstanding}</div>
                      <div className="text-xs text-slate-500">Outstanding</div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-lg font-bold text-emerald-500">Paid</div>
                      <div className="text-xs text-slate-500">Current</div>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>openEdit(c)} className="px-3 py-1 bg-sky-600/80 text-white rounded text-xs">Edit</button>
                  <button onClick={()=>openHistory(c)} className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm">History</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <CustomerModal open={modalOpen} onClose={()=>setModalOpen(false)} onSave={handleSave} initial={modalInitial} />

      {historyOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96 max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Payment History — {historyCustomer.name}</h3>
              <button onClick={()=>setHistoryOpen(false)} className="text-sm text-slate-500">Close</button>
            </div>
            <div>
              <h4 className="text-sm font-medium">Installments</h4>
              <div className="mt-2 divide-y">
                {historyData.installments.length === 0 ? <div className="text-xs text-slate-400">No installments</div> : historyData.installments.map(i=> (
                  <div key={i.id} className="py-2 flex justify-between">
                    <div className="text-sm">#{i.id} • due {i.dueDate}</div>
                    <div className="text-sm">{i.status} • ${i.amount} {i.paidAmount ? `(paid ${i.paidAmount})` : ''}</div>
                  </div>
                ))}
              </div>

              <h4 className="text-sm font-medium mt-4">Collections</h4>
              <div className="mt-2 divide-y">
                {historyData.collections.length === 0 ? <div className="text-xs text-slate-400">No collections</div> : historyData.collections.map(c=> (
                  <div key={c.id} className="py-2 flex justify-between">
                    <div className="text-sm">#{c.id} • {new Date(c.paidAt).toLocaleDateString()}</div>
                    <div className="text-sm">${c.amount} • {c.method}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}