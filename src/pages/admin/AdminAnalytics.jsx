import React, { useEffect, useState } from 'react'
import { collectionsReport, exportCollectionsCSV } from '../../services/mockApi'

export default function AdminAnalytics(){
  const [report, setReport] = useState({ total: 0, rows: [] })
  const [loading, setLoading] = useState(true)

  async function load(){ setLoading(true); setReport(await collectionsReport()); setLoading(false) }
  useEffect(()=>{ load() }, [])

  async function handleExport(){ const csv = await exportCollectionsCSV(); const blob = new Blob([csv], { type: 'text/csv' }); const url = URL.createObjectURL(blob); window.open(url, '_blank') }

  return (
    <div>
      <h1 className="text-2xl font-bold">Analytics & Reporting</h1>
      <p className="text-sm text-slate-500 mt-1">Collection reports, payment method analysis and failed-payment investigations.</p>

      <div className="mt-4 grid gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Collections Report</h3>
          <div className="mt-3">
            {loading ? <div className="text-slate-400">Loading...</div> : (
              <div>
                <div className="text-sm">Total: <strong>${report.total}</strong></div>
                <div className="mt-2 max-h-40 overflow-auto">
                  {report.rows.map(r => (
                    <div key={r.id} className="text-xs p-1 border-b">{r.paidAt} · ${r.amount} · {r.method}</div>
                  ))}
                </div>
                <div className="mt-3">
                  <button onClick={handleExport} className="px-3 py-1 bg-sky-600 text-white rounded">Export CSV</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <h3 className="font-medium">Failed Payments</h3>
          <p className="text-xs text-slate-500 mt-1">Investigate and retry failed transactions.</p>
        </div>
      </div>
    </div>
  )
}
