import React, { useEffect, useState } from 'react'
import { fetchAgents, createAgent, updateAgent, deleteAgent } from '../../services/mockApi'
import AgentModal from '../../components/AgentModal'

export default function AdminAgents(){
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  async function load(){ setLoading(true); setAgents(await fetchAgents()); setLoading(false) }

  useEffect(()=>{ load(); function onData(){ load() }; window.addEventListener('dataChanged', onData); return ()=> window.removeEventListener('dataChanged', onData) }, [])

  function openNew(){ setEditing(null); setModalOpen(true) }
  function openEdit(agent){ setEditing(agent); setModalOpen(true) }

  async function handleSave(payload){
    if(editing) await updateAgent(editing.id, payload)
    else await createAgent(payload)
    setModalOpen(false)
    load()
    try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: editing ? 'Agent updated' : 'Agent created', type: 'success' } })) }catch(e){}
  }

  async function remove(id){
    if(confirm('Delete agent?')){
      await deleteAgent(id)
      load()
      try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Agent deleted', type: 'success' } })) }catch(e){}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Agents</h1>
        <div className="flex gap-2">
          <button onClick={openNew} className="px-4 py-2 bg-sky-600/80 text-white rounded-lg">Add Agent</button>
        </div>
      </div>

  <div className="mt-4 grid gap-3 list-scroll">
        {loading ? <div className="text-slate-400">Loading...</div> : agents.map(a => (
          <div key={a.id} className="bg-white rounded-lg p-4 flex justify-between items-center shadow-sm hover:shadow-md border border-slate-200">
            <div>
              <div className="font-medium text-white">{a.name}</div>
              <div className="text-xs text-slate-400">{a.phone}</div>
            </div>
            <div className="flex gap-2 items-center">
              <div className="text-sm text-gray-600">id: {a.id}</div>
              <button onClick={()=>openEdit(a)} className="px-2 py-1 bg-sky-600/80 text-white rounded">Edit</button>
              <button onClick={()=>remove(a.id)} className="px-2 py-1 bg-red-600/80 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <AgentModal open={modalOpen} onClose={()=>setModalOpen(false)} onSave={handleSave} initial={editing} />
    </div>
  )
}
