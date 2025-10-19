import React, { useEffect, useState } from 'react'
import { fetchCollections, fetchInstallments, deleteCollection } from '../../services/mockApi'

export default function AdminCollections(){
  const [collections, setCollections] = useState([])
  const [installments, setInstallments] = useState([])

  async function load(){
    setCollections(await fetchCollections())
    setInstallments(await fetchInstallments())
  }

  useEffect(()=>{ load(); window.addEventListener('dataChanged', load); return ()=> window.removeEventListener('dataChanged', load) }, [])

  async function remove(id){
      if(confirm('Delete collection?')){
        await deleteCollection(id)
        load()
        try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Collection deleted', type: 'success' } })) }catch(e){}
      }
    }

  return (
    <div>
      <h1 className="text-2xl font-bold">Collections (Admin)</h1>
      <div className="mt-4 card rounded shadow p-4">
        {collections.length === 0 ? (
          <div className="text-sm text-gray-500">No collections</div>
        ) : (
          <ul className="divide-y list-scroll">
            {collections.map(c => (
              <li key={c.id} className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-medium">Installment #{c.installmentId}</div>
                  <div className="text-xs text-gray-400">{c.method} • {new Date(c.paidAt).toLocaleString()}</div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-sm font-semibold">${c.amount}</div>
                  <button onClick={()=>remove(c.id)} className="px-2 py-1 bg-red-600/80 text-white rounded">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
