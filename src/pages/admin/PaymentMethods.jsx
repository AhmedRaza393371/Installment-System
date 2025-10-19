import React, { useEffect, useState } from 'react'
import { fetchPaymentConfig, updatePaymentConfig } from '../../services/mockApi'

export default function AdminPaymentMethods(){
  const [config, setConfig] = useState({ methods: {} })
  const [limits, setLimits] = useState({})

  async function load(){ const cfg = await fetchPaymentConfig(); setConfig(cfg); setLimits((cfg.limits) || {} ) }
  useEffect(()=>{ load() }, [])

  async function save(){ await updatePaymentConfig({ methods: config.methods, limits }); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Payment method settings saved', type: 'success' } })) }catch(e){} }

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <h1 className="text-xl sm:text-2xl font-bold">Payment Method Management</h1>
      <p className="text-sm text-slate-500 mt-1">Configure enabled methods, per-method limits and fees.</p>

      <div className="mt-4 grid gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Enabled Methods</h3>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.keys(config.methods || {}).map(m => (
              <div key={m} className="flex items-center justify-between p-3 border rounded">
                <div className="text-sm sm:text-base">{m}</div>
                <div><input type="checkbox" checked={config.methods[m]} onChange={e=>setConfig({ ...config, methods: { ...config.methods, [m]: e.target.checked } })} className="w-4 h-4" /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Limits & Fees (per method)</h3>
          <div className="mt-3 space-y-2">
            {Object.keys(config.methods || {}).map(m => (
              <div key={m} className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <div className="w-full sm:w-36 text-sm font-medium">{m}</div>
                <input value={limits[m]?.limit || ''} onChange={e=>setLimits({ ...limits, [m]: { ...(limits[m]||{}), limit: e.target.value } })} placeholder="limit" className="w-full sm:w-auto border p-2 rounded text-sm" />
                <input value={limits[m]?.fee || ''} onChange={e=>setLimits({ ...limits, [m]: { ...(limits[m]||{}), fee: e.target.value } })} placeholder="fee" className="w-full sm:w-auto border p-2 rounded text-sm" />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <button onClick={save} className="w-full sm:w-auto px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700 transition-colors">Save</button>
          </div>
        </div>
      </div>
    </div>
  )
}
