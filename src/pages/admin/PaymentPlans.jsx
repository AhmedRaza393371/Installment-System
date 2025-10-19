import React, { useEffect, useState } from 'react'
import { fetchPaymentPlans, createPaymentPlan, applyPaymentPlanToCustomer } from '../../services/mockApi'
import { fetchCustomers } from '../../services/mockApi'

export default function AdminPaymentPlans(){
  const [plans, setPlans] = useState([])
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState({ name: '', amount: 100, count: 3, intervalDays: 30 })
  const [apply, setApply] = useState({ planId: null, customerId: null })

  async function load(){
    setLoading(true)
    setPlans(await fetchPaymentPlans())
    setCustomers(await fetchCustomers())
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  async function handleCreate(e){ e.preventDefault(); await createPaymentPlan(form); setForm({ name: '', amount: 100, count: 3, intervalDays: 30 }); setCreating(false); load(); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Plan created', type: 'success' } })) }catch(e){} }

  async function handleApply(){ if(!apply.planId || !apply.customerId) return; await applyPaymentPlanToCustomer(Number(apply.planId), Number(apply.customerId)); load(); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Plan applied to customer', type: 'success' } })) }catch(e){} }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Payment Plans & Scheduling</h1>
          <p className="text-sm text-slate-500 mt-1">Create installment schedules and apply to customers.</p>
        </div>
        <div>
          <button onClick={()=>setCreating(true)} className="px-3 py-2 bg-sky-600 text-white rounded">New Plan</button>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Existing Plans</h3>
          <div className="mt-3 space-y-2">
            {loading ? <div className="text-slate-400">Loading...</div> : plans.map(p => (
              <div key={p.id} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.count} installments · ${p.amount} · every {p.intervalDays} days</div>
                </div>
                <div className="text-sm text-slate-500">id: {p.id}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Apply Plan to Customer</h3>
          <div className="mt-3 flex gap-2 items-center">
            <select value={apply.planId||''} onChange={e=>setApply({...apply, planId: e.target.value})} className="border rounded p-2">
              <option value="">Choose plan</option>
              {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select value={apply.customerId||''} onChange={e=>setApply({...apply, customerId: e.target.value})} className="border rounded p-2">
              <option value="">Choose customer</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button onClick={handleApply} className="px-3 py-1 bg-sky-600 text-white rounded">Apply</button>
          </div>
        </div>
      </div>

      {creating && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <h3 className="font-medium mb-2">New Payment Plan</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">Name</label>
                <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="block w-full border rounded p-2 mt-1" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input value={form.amount} onChange={e=>setForm({...form, amount: Number(e.target.value)})} type="number" className="border rounded p-2" placeholder="amount" />
                <input value={form.count} onChange={e=>setForm({...form, count: Number(e.target.value)})} type="number" className="border rounded p-2" placeholder="installments" />
                <input value={form.intervalDays} onChange={e=>setForm({...form, intervalDays: Number(e.target.value)})} type="number" className="border rounded p-2" placeholder="interval days" />
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-sky-600 text-white rounded">Create</button>
                <button type="button" onClick={()=>setCreating(false)} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
