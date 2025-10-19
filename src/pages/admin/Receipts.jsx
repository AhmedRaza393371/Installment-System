import React, { useEffect, useState } from 'react'
import { fetchReceiptTemplates, createReceiptTemplate, sendReceipt, fetchReceiptsLog } from '../../services/mockApi'
import { fetchCustomers } from '../../services/mockApi'

export default function AdminReceipts(){
  const [templates, setTemplates] = useState([])
  const [customers, setCustomers] = useState([])
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', channel: 'email', content: '' })
  const [send, setSend] = useState({ templateId: null, customerId: null })

  async function load(){
    setLoading(true)
    setTemplates(await fetchReceiptTemplates())
    setCustomers(await fetchCustomers())
    setLogs(await fetchReceiptsLog())
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  async function handleCreate(e){ e.preventDefault(); await createReceiptTemplate(form); setForm({ name: '', channel: 'email', content: '' }); setShowForm(false); load() }
  async function handleSend(){ if(!send.templateId || !send.customerId) return; await sendReceipt({ templateId: Number(send.templateId), customerId: Number(send.customerId) }); load(); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Receipt sent (mock)', type: 'success' } })) }catch(e){} }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Digital Receipts</h1>
          <p className="text-sm text-slate-500 mt-1">Configure templates and send receipts.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>setShowForm(true)} className="px-3 py-2 bg-sky-600 text-white rounded">New Template</button>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Templates</h3>
          <div className="mt-3 space-y-2">
            {loading ? <div className="text-slate-400">Loading...</div> : templates.map(t => (
              <div key={t.id} className="p-3 border rounded">
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-slate-500">{t.channel} · {t.content.slice(0,60)}...</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Send Receipt (mock)</h3>
          <div className="mt-3 flex gap-2 items-center">
            <select value={send.templateId||''} onChange={e=>setSend({...send, templateId: e.target.value})} className="border rounded p-2">
              <option value="">Choose template</option>
              {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <select value={send.customerId||''} onChange={e=>setSend({...send, customerId: e.target.value})} className="border rounded p-2">
              <option value="">Choose customer</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button onClick={handleSend} className="px-3 py-1 bg-sky-600 text-white rounded">Send</button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Sent Receipts</h3>
          <div className="mt-3 max-h-48 overflow-auto divide-y">
            {logs.length === 0 ? <div className="text-slate-400">No receipts yet</div> : logs.map(l => (
              <div key={l.id} className="p-2 text-sm flex justify-between items-center">
                <div className="text-xs text-slate-600">{l.at} · Customer #{l.customerId}</div>
                <div className="text-xs text-slate-500">{l.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <h3 className="font-medium mb-2">New Receipt Template</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">Name</label>
                <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="block w-full border rounded p-2 mt-1" />
              </div>
              <div>
                <label className="text-xs text-slate-600">Channel</label>
                <select value={form.channel} onChange={e=>setForm({...form, channel: e.target.value})} className="block w-full border rounded p-2 mt-1">
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-600">Content</label>
                <textarea value={form.content} onChange={e=>setForm({...form, content: e.target.value})} className="block w-full border rounded p-2 mt-1" rows={4} />
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-sky-600 text-white rounded">Create</button>
                <button type="button" onClick={()=>setShowForm(false)} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
