import React, { useEffect, useState } from 'react'
import { fetchCollections, fetchInstallments, seedDemoData } from '../../services/mockApi'

function toCSV(rows){
  const keys = Object.keys(rows[0] || {})
  const lines = [keys.join(',')]
  for(const r of rows){
    lines.push(keys.map(k => `"${String(r[k] ?? '')}"`).join(','))
  }
  return lines.join('\n')
}

function downloadCSV(filename, csv){
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function AdminReports(){
  const [collections, setCollections] = useState([])
  const [installments, setInstallments] = useState([])

  async function load(){
    const [cols, ins] = await Promise.all([fetchCollections(), fetchInstallments()])
    setCollections(cols)
    setInstallments(ins)
  }

  useEffect(()=>{ load(); window.addEventListener('dataChanged', load); return ()=> window.removeEventListener('dataChanged', load) }, [])

  // build simple monthly totals for last 6 months
  const now = new Date()
  const months = Array.from({length:6}).map((_,i)=>{
    const d = new Date(now.getFullYear(), now.getMonth()-5 + i, 1)
    return { key: d.toISOString().slice(0,7), label: d.toLocaleString(undefined,{month:'short', year:'numeric'}), total:0 }
  })

  for(const c of collections){
    const m = c.paidAt ? c.paidAt.slice(0,7) : null
    if(!m) continue
    const found = months.find(x=>x.key === m)
    if(found) found.total += (c.amount || 0)
  }

  const rows = months.map(m => ({ month: m.label, total: m.total }))

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reports</h1>
        <div className="flex gap-2">
          <button onClick={()=>seedDemoData(60)} className="px-3 py-1 bg-sky-600 text-white rounded">Seed demo data</button>
          <button onClick={()=>downloadCSV('monthly-collections.csv', toCSV(rows))} className="px-3 py-1 bg-white border rounded">Export CSV</button>
        </div>
      </div>

      <div className="mt-4 bg-white rounded shadow p-6">
        <div className="text-sm text-gray-600">Monthly collections (last 6 months)</div>
        <div className="mt-4">
          {rows.every(r => r.total === 0) ? (
            <div className="text-sm text-gray-500 py-12 text-center">No collections yet — seed demo data to populate the chart.</div>
          ) : (
            <svg viewBox="0 0 600 200" className="w-full h-44">
              {/** simple bar chart */}
              {rows.map((r, idx) => {
                const max = Math.max(...rows.map(rr=>rr.total), 1)
                const x = 20 + idx * 95
                const h = Math.round((r.total / max) * 120)
                return (
                  <g key={r.month}>
                    <rect x={x} y={150 - h} width={60} height={h} rx={6} fill="#0ea5e9" opacity={0.9}></rect>
                    <text x={x+30} y={168} fontSize={12} textAnchor="middle" fill="#334155">{r.month.split(' ')[0]}</text>
                  </g>
                )
              })}
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}
