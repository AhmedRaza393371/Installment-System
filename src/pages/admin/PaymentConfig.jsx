import React, { useEffect, useState } from 'react'
import { fetchPaymentConfig, updatePaymentConfig, fetchGateways, createGateway, updateGateway, deleteGateway } from '../../services/mockApi'

function GatewayForm({ initial = null, onSave, onCancel }){
  const [name, setName] = useState(initial?.name || '')
  const [provider, setProvider] = useState(initial?.provider || '')
  const [apiKey, setApiKey] = useState(initial?.credentials?.apiKey || '')

  function submit(e){ e.preventDefault(); onSave({ name, provider, credentials: { apiKey }, enabled: true }) }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="text-xs text-slate-600">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="block w-full border rounded p-2 mt-1" />
      </div>
      <div>
        <label className="text-xs text-slate-600">Provider</label>
        <input value={provider} onChange={e=>setProvider(e.target.value)} className="block w-full border rounded p-2 mt-1" />
      </div>
      <div>
        <label className="text-xs text-slate-600">API Key</label>
        <input value={apiKey} onChange={e=>setApiKey(e.target.value)} className="block w-full border rounded p-2 mt-1" />
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1 bg-sky-600 text-white rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
      </div>
    </form>
  )
}

export default function AdminPaymentConfig(){
  const [config, setConfig] = useState({ methods: {} })
  const [gateways, setGateways] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingGateway, setEditingGateway] = useState(null)
  const [showModal, setShowModal] = useState(false)

  async function load(){
    setLoading(true)
    const cfg = await fetchPaymentConfig()
    const gws = await fetchGateways()
    setConfig(cfg)
    setGateways(gws)
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  async function toggleMethod(name){
    const next = { ...config }
    next.methods = { ...next.methods, [name]: !next.methods[name] }
    await updatePaymentConfig(next)
    setConfig(next)
    try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: `${name} ${next.methods[name] ? 'enabled' : 'disabled'}`, type: 'success' } })) }catch(e){}
  }

  async function handleSaveGateway(payload){
    if(editingGateway){
      await updateGateway(editingGateway.id, payload)
      setEditingGateway(null)
    } else {
      await createGateway(payload)
    }
    setShowModal(false)
    load()
    try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Gateway saved', type: 'success' } })) }catch(e){}
  }

  async function handleDeleteGateway(id){
    if(!confirm('Delete gateway?')) return
    await deleteGateway(id)
    load()
    try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Gateway deleted', type: 'success' } })) }catch(e){}
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Payment Configuration</h1>
          <p className="text-sm text-slate-500 mt-1">Enable/disable payment methods and manage gateways.</p>
        </div>
        <div>
          <button onClick={()=>{ setEditingGateway(null); setShowModal(true) }} className="px-3 py-2 bg-sky-600 text-white rounded">Add Gateway</button>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Payment Methods</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {Object.keys(config.methods || {}).map(m => (
              <div key={m} className="flex items-center justify-between p-3 border rounded">
                <div className="text-sm font-medium">{m}</div>
                <div>
                  <button onClick={()=>toggleMethod(m)} className={`px-3 py-1 rounded ${config.methods[m] ? 'bg-emerald-500 text-white' : 'bg-gray-100'}`}>{config.methods[m] ? 'Enabled' : 'Disabled'}</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Gateways & Credentials</h3>
          <div className="mt-3 space-y-3">
            {loading ? <div className="text-slate-400">Loading...</div> : gateways.map(g => (
              <div key={g.id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <div className="font-medium">{g.name}</div>
                  <div className="text-xs text-white-500">{g.provider} {g.enabled ? '· enabled' : ''}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>{ setEditingGateway(g); setShowModal(true) }} className="px-3 py-1 bg-sky-600 text-white rounded">Edit</button>
                  <button onClick={()=>handleDeleteGateway(g.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <h3 className="font-semibold mb-2">{editingGateway ? 'Edit Gateway' : 'New Gateway'}</h3>
            <GatewayForm initial={editingGateway} onSave={handleSaveGateway} onCancel={()=>setShowModal(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
