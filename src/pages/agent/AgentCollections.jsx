import React, { useState, useEffect } from 'react'
import { recordCollection, searchCustomers, searchInstallments, updateCustomer, createInstallment, fetchReceiptTemplates, sendReceipt } from '../../services/mockApi'
import { getCurrentUser } from '../../services/mockAuth'
import CustomerModal from '../../components/CustomerModal'

export default function AgentCollections(){
  const [customer, setCustomer] = useState('')
  const [customerResults, setCustomerResults] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [customerQuery, setCustomerQuery] = useState('')
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')
  const [paidAt, setPaidAt] = useState(new Date().toISOString().slice(0,10))
  const [method, setMethod] = useState('Cash')
  const [status, setStatus] = useState(null)
  const [installments, setInstallments] = useState([])
  const [selectedInstallment, setSelectedInstallment] = useState(null)
  const [receiptPreview, setReceiptPreview] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)

  useEffect(()=>{
    if(customerQuery.length >= 2){
      searchCustomers(customerQuery).then(setCustomerResults)
    } else setCustomerResults([])
  },[customerQuery])

  async function loadInstallments(custId){
    const rows = await searchInstallments(custId)
    setInstallments(rows)
    // auto-select oldest due installment
    const due = rows.filter(r => r.status !== 'paid').sort((a,b)=> new Date(a.dueDate) - new Date(b.dueDate))
    setSelectedInstallment(due.length ? due[0] : rows[0] || null)
  }

  async function submit(e){
    e.preventDefault()
    setStatus(null)
    const agent = getCurrentUser()
    if(!selectedCustomer || !amount) return setStatus({ type: 'error', message: 'Please fill required fields' })
    const installmentId = (selectedInstallment && selectedInstallment.id) || (installments.length ? installments[0].id : Math.floor(Math.random()*1000))
    const entry = await recordCollection({ installmentId, agentId: agent?.id || 0, amount: Number(amount), method, notes, paidAt })
    setStatus({ type: 'success', message: `Recorded $${entry.amount}` })
    // attempt to send a mock receipt using first available template
    try{
      const templates = await fetchReceiptTemplates()
      if(templates && templates.length){
        await sendReceipt({ templateId: templates[0].id, customerId: selectedCustomer.id, collectionId: entry.id })
      }
    }catch(e){}
    setCustomer('')
    setCustomerQuery('')
    setSelectedCustomer(null)
    setInstallments([])
    setAmount('')
    setNotes('')
    // prepare receipt preview
    setReceiptPreview({ id: entry.id, customer: selectedCustomer, amount: entry.amount, method: entry.method, date: entry.paidAt, notes: entry.notes })
  }

  return (
    <>
    <div>
      <h1 className="text-2xl font-bold">Record Collection</h1>
      <div className="mt-4 bg-white rounded-lg shadow p-4">
        <form onSubmit={submit} className="space-y-4 max-w-md">
          {status && (
            <div className={`p-2 rounded text-sm ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{status.message}</div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700">Customer</label>
            <input value={customerQuery} onChange={e=>setCustomerQuery(e.target.value)} className="mt-1 block w-full border border-gray-200 rounded p-2" placeholder="Search customer by name..." />
            {customerResults.length > 0 && (
              <ul className="mt-2 bg-white border rounded max-h-40 overflow-auto list-scroll">
                {customerResults.map(c=> (
                  <li key={c.id} className="p-2 hover:bg-gray-50 cursor-pointer flex justify-between" onClick={() => { setSelectedCustomer(c); setCustomerQuery(c.name); loadInstallments(c.id); setCustomerResults([])}}>
                    <div>
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-gray-400">{c.phone}</div>
                    </div>
                    <div className="text-sm font-semibold">${c.outstanding}</div>
                  </li>
                ))}
              </ul>
            )}
            {selectedCustomer && (
              <div className="mt-2 flex gap-2">
                <button onClick={()=>{ setEditingCustomer(selectedCustomer); setModalOpen(true) }} className="px-3 py-1 bg-sky-600/80 text-white rounded text-sm">Edit</button>
                <button onClick={async ()=>{ await createInstallment({ customerId: selectedCustomer.id, dueDate: new Date().toISOString().slice(0,10), amount: 100 }); loadInstallments(selectedCustomer.id) }} className="px-3 py-1 bg-gray-100 rounded text-sm">Add Installment</button>
              </div>
            )}
            {selectedInstallment && (
              <div className="mt-3 p-3 border rounded bg-gray-50">
                <div className="text-sm font-medium">Selected installment: #{selectedInstallment.id} • due {selectedInstallment.dueDate}</div>
                <div className="text-xs text-slate-600">Amount: ${selectedInstallment.amount} • Paid: ${selectedInstallment.paidAmount || 0}</div>
                <div className="text-xs text-slate-600">Remaining: ${Math.max(0, selectedInstallment.amount - (selectedInstallment.paidAmount||0)).toFixed(2)}</div>
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Amount</label>
            <input value={amount} onChange={e=>setAmount(e.target.value)} type="number" className="mt-1 block w-full border border-gray-200 rounded p-2" placeholder="Amount" />
            <div className="mt-2">
              <label className="block text-sm font-medium text-gray-700">Paid at</label>
              <input value={paidAt} onChange={e=>setPaidAt(e.target.value)} type="date" className="mt-1 block w-full border border-gray-200 rounded p-2" />
            </div>
            <div className="mt-2">
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <input value={notes} onChange={e=>setNotes(e.target.value)} className="mt-1 block w-full border border-gray-200 rounded p-2" placeholder="Notes about collection" />
            </div>
      <CustomerModal open={modalOpen} onClose={()=>setModalOpen(false)} initial={editingCustomer} onSave={async (payload)=>{ await updateCustomer(editingCustomer.id, payload); setModalOpen(false); setSelectedCustomer(await searchCustomers(String(editingCustomer.id)).then(r=>r[0])) }} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Payment Method</label>
            <select value={method} onChange={e=>setMethod(e.target.value)} className="mt-1 block w-full border border-gray-200 rounded p-2">
              <option>Cash</option>
              <option>Mobile Money</option>
              <option>Card</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded">Record</button>
            <button type="button" onClick={()=>{setCustomer(''); setAmount(''); setStatus(null)}} className="px-4 py-2 bg-red-100 text-red-700 rounded">Clear</button>
          </div>
        </form>
      </div>
    </div>

      {receiptPreview && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Receipt Preview</h3>
              <button onClick={()=>setReceiptPreview(null)} className="text-sm text-slate-500">Close</button>
            </div>
            <div className="p-3 border rounded">
              <div className="font-medium">Receipt — {receiptPreview.customer.name}</div>
              <div className="text-sm text-slate-600">Amount: ${receiptPreview.amount}</div>
              <div className="text-sm text-slate-600">Method: {receiptPreview.method}</div>
              <div className="text-sm text-slate-600">Date: {new Date(receiptPreview.date).toLocaleString()}</div>
              {receiptPreview.notes && <div className="text-sm text-slate-600 mt-2">Notes: {receiptPreview.notes}</div>}
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => { navigator.clipboard?.writeText(JSON.stringify(receiptPreview)); try{ window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Receipt copied to clipboard', type: 'success' } })) }catch(e){} }} className="px-3 py-1 bg-sky-600 text-white rounded">Copy</button>
              <button onClick={() => { const blob = new Blob([JSON.stringify(receiptPreview,null,2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `receipt-${receiptPreview.id}.json`; a.click(); }} className="px-3 py-1 bg-gray-100 rounded">Download</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
