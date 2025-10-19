import React, { useEffect, useState } from 'react'
import { fetchReminderSchedules, fetchReminderTemplates, createReminderSchedule, updateReminderSchedule, deleteReminderSchedule, createReminderTemplate, updateReminderTemplate, deleteReminderTemplate, sendReminderNow, fetchReminderLogs } from '../../services/mockApi'

export default function AdminReminders(){
  const [schedules, setSchedules] = useState([])
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [showScheduleForm, setShowScheduleForm] = useState(false)
  const [editingSchedule, setEditingSchedule] = useState(null)
  const [showTemplateForm, setShowTemplateForm] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState(null)
  const [logs, setLogs] = useState([])

  async function load(){
    setLoading(true)
    const s = await fetchReminderSchedules()
    const t = await fetchReminderTemplates()
    const l = await fetchReminderLogs()
    setSchedules(s)
    setTemplates(t)
    setLogs(l)
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  async function saveSchedule(payload){
    if(editingSchedule) await updateReminderSchedule(editingSchedule.id, payload)
    else await createReminderSchedule(payload)
    setShowScheduleForm(false); setEditingSchedule(null); load()
  }

  async function removeSchedule(id){ if(confirm('Delete schedule?')){ await deleteReminderSchedule(id); load() } }

  async function saveTemplate(payload){ if(editingTemplate) await updateReminderTemplate(editingTemplate.id, payload); else await createReminderTemplate(payload); setShowTemplateForm(false); setEditingTemplate(null); load() }
  async function removeTemplate(id){ if(confirm('Delete template?')){ await deleteReminderTemplate(id); load() } }

  async function handleSendSample(tid, sid){
    await sendReminderNow({ templateId: tid, scheduleId: sid, sample: true })
    load()
    try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Sample reminders queued', type: 'success' } })) }catch(e){}
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Automated Payment Reminders</h1>
          <p className="text-sm text-slate-500 mt-1">Configure schedules, templates and delivery options.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>{ setEditingSchedule(null); setShowScheduleForm(true) }} className="px-3 py-2 bg-sky-600 text-white rounded">New Schedule</button>
          <button onClick={()=>{ setEditingTemplate(null); setShowTemplateForm(true) }} className="px-3 py-2 bg-red-100 text-red-700 rounded">New Template</button>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Schedules</h3>
          <div className="mt-3 space-y-2">
            {loading ? <div className="text-slate-400">Loading...</div> : schedules.map(s => (
              <div key={s.id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.daysBefore} days before · {s.enabled ? 'enabled' : 'disabled'}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>{ setEditingSchedule(s); setShowScheduleForm(true) }} className="px-3 py-1 bg-sky-600 text-white rounded">Edit</button>
                  <button onClick={()=>removeSchedule(s.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Templates</h3>
          <div className="mt-3 space-y-2">
            {loading ? <div className="text-slate-400">Loading...</div> : templates.map(t => (
              <div key={t.id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.channel} · {t.content.slice(0,60)}...</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>{ setEditingTemplate(t); setShowTemplateForm(true) }} className="px-3 py-1 bg-sky-600 text-white rounded">Edit</button>
                  <button onClick={()=>removeTemplate(t.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded">Delete</button>
                  <button onClick={()=>handleSendSample(t.id, schedules[0]?.id)} className="px-3 py-1 text-white-100 bg-red-300 rounded">Send sample</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Delivery Logs</h3>
          <div className="mt-3 max-h-48 overflow-auto divide-y">
            {logs.length === 0 ? <div className="text-slate-400">No logs yet</div> : logs.map(l => (
              <div key={l.id} className="p-2 text-sm flex justify-between items-center">
                <div className="text-xs text-slate-600">{l.at} · Customer #{l.customerId}</div>
                <div className={`text-xs ${l.status==='sent' ? 'text-emerald-600' : 'text-red-600'}`}>{l.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showScheduleForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <ScheduleForm initial={editingSchedule} onSave={saveSchedule} onCancel={()=>{ setShowScheduleForm(false); setEditingSchedule(null) }} />
          </div>
        </div>
      )}

      {showTemplateForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <TemplateForm initial={editingTemplate} onSave={saveTemplate} onCancel={()=>{ setShowTemplateForm(false); setEditingTemplate(null) }} />
          </div>
        </div>
      )}
    </div>
  )
}

function ScheduleForm({ initial = null, onSave, onCancel }){
  const [name, setName] = useState(initial?.name || '')
  const [daysBefore, setDaysBefore] = useState(initial?.daysBefore || 1)
  const [enabled, setEnabled] = useState(initial?.enabled ?? true)

  return (
    <form onSubmit={e=>{ e.preventDefault(); onSave({ name, daysBefore: Number(daysBefore), enabled }) }} className="space-y-3">
      <div>
        <label className="text-xs text-slate-600">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="block w-full border rounded p-2 mt-1" />
      </div>
      <div>
        <label className="text-xs text-slate-600">Days before due</label>
        <input value={daysBefore} onChange={e=>setDaysBefore(e.target.value)} type="number" className="block w-full border rounded p-2 mt-1" />
      </div>
      <div className="flex items-center gap-2">
        <input id="enabled" type="checkbox" checked={enabled} onChange={e=>setEnabled(e.target.checked)} />
        <label htmlFor="enabled" className="text-sm text-slate-600">Enabled</label>
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1 bg-sky-600 text-white rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
      </div>
    </form>
  )
}

function TemplateForm({ initial = null, onSave, onCancel }){
  const [name, setName] = useState(initial?.name || '')
  const [channel, setChannel] = useState(initial?.channel || 'sms')
  const [content, setContent] = useState(initial?.content || '')

  return (
    <form onSubmit={e=>{ e.preventDefault(); onSave({ name, channel, content }) }} className="space-y-3">
      <div>
        <label className="text-xs text-slate-600">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="block w-full border rounded p-2 mt-1" />
      </div>
      <div>
        <label className="text-xs text-slate-600">Channel</label>
        <select value={channel} onChange={e=>setChannel(e.target.value)} className="block w-full border rounded p-2 mt-1">
          <option value="sms">SMS</option>
          <option value="email">Email</option>
        </select>
      </div>
      <div>
        <label className="text-xs text-slate-600">Content</label>
        <textarea value={content} onChange={e=>setContent(e.target.value)} className="block w-full border rounded p-2 mt-1" rows={4} />
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1 bg-sky-600 text-white rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
      </div>
    </form>
  )
}
