import React, { useEffect, useState } from 'react'
import { fetchCustomers, createCustomer, updateCustomer, deleteCustomer } from '../../services/mockApi'
import CustomerModal from '../../components/CustomerModal'

export default function AdminCustomers(){
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  async function load(){ setLoading(true); setCustomers(await fetchCustomers()); setLoading(false) }
  useEffect(()=>{ load(); function onData(){ load() }; window.addEventListener('dataChanged', onData); return ()=> window.removeEventListener('dataChanged', onData) }, [])

  function openNew(){ setEditing(null); setModalOpen(true) }
  function openEdit(c){ setEditing(c); setModalOpen(true) }

  async function handleSave(payload){
    if(editing) await updateCustomer(editing.id, payload)
    else await createCustomer(payload)
    setModalOpen(false)
    load()
        try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: editing ? 'Customer updated' : 'Customer created', type: 'success' } })) }catch(e){}
  }

  async function remove(id){ if(confirm('Delete customer?')){ await deleteCustomer(id); load() } }
  

return (
    <div>
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Customers (Admin)</h1>
            <div className="flex gap-2">
                <button onClick={openNew} className="px-3 py-1 bg-sky-600 text-white rounded">Create</button>
            </div>
        </div>

        <div className="mt-4">
            <div className="grid gap-3 list-scroll">
                {loading ? <div className="text-slate-400">Loading...</div> : customers.map(c=> (
                    <div
                        key={c.id}
                        className="bg-white rounded-lg p-4 flex justify-between items-center shadow-sm hover:shadow-md border border-slate-200"
                    >
                        <div>
                            <div className="font-medium text-white">{c.name}</div>
                            <div className="text-xs text-slate-400">{c.phone}</div>
                        </div>
                        <div className="flex gap-2 items-center">
                            <div className="text-sm font-semibold text-sky-400">${c.outstanding}</div>
                            <button onClick={()=>openEdit(c)} className="px-2 py-1 bg-sky-600/80 text-white rounded">Edit</button>
                            <button onClick={()=>remove(c.id)} className="px-2 py-1 bg-red-600/80 text-white rounded">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <CustomerModal open={modalOpen} onClose={()=>setModalOpen(false)} onSave={handleSave} initial={editing} />
    </div>
)
}
