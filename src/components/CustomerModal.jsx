import React, { useEffect, useState, useRef } from 'react'

export default function CustomerModal({ open, onClose, onSave, initial }) {
  const [name, setName] = useState(initial?.name || '')
  const [phone, setPhone] = useState(initial?.phone || '')
  const [outstanding, setOutstanding] = useState(initial?.outstanding ?? 0)
  const [errors, setErrors] = useState({})
  const modalRef = useRef(null)
  const firstRef = useRef(null)

  useEffect(() => {
    setName(initial?.name || '')
    setPhone(initial?.phone || '')
    setOutstanding(initial?.outstanding ?? 0)
    setErrors({})
  }, [initial, open])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (open) {
      setTimeout(() => firstRef.current?.focus(), 10)
    }
  }, [open])

  useEffect(() => {
    function onTab(e) {
      if (!open) return
      if (e.key !== 'Tab') return
      const modal = modalRef.current
      if (!modal) return
      const focusable = modal.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onTab)
    return () => window.removeEventListener('keydown', onTab)
  }, [open])

  function validate() {
    const err = {}
    if (!name.trim()) err.name = 'Name is required'
    if (!phone.trim()) err.phone = 'Phone is required'
    if (Number(outstanding) < 0) err.outstanding = 'Must be >= 0'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  function submit(e) {
    e?.preventDefault()
    if (!validate()) return
    onSave({ name: name.trim(), phone: phone.trim(), outstanding: Number(outstanding) })
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
        aria-hidden
      />

      <form
        ref={modalRef}
        onSubmit={submit}
        className="relative z-10 w-full max-w-md bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700/50"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-white">
              {initial ? 'Edit Customer' : 'New Customer'}
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              {initial ? 'Update customer details' : 'Add a new customer to the system'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Full Name
            </label>
            <input
              ref={firstRef}
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter customer name"
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all ${
                errors.name ? 'border-red-500/50' : 'border-slate-600'
              }`}
            />
            {errors.name && (
              <div className="text-xs text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {errors.name}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all ${
                errors.phone ? 'border-red-500/50' : 'border-slate-600'
              }`}
            />
            {errors.phone && (
              <div className="text-xs text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {errors.phone}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Outstanding Balance
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-slate-400 font-semibold">$</span>
              <input
                type="number"
                value={outstanding}
                onChange={e => setOutstanding(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className={`w-full pl-8 pr-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all ${
                  errors.outstanding ? 'border-red-500/50' : 'border-slate-600'
                }`}
              />
            </div>
            {errors.outstanding && (
              <div className="text-xs text-red-400 mt-2 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {errors.outstanding}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-slate-700/50 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white rounded-lg font-medium transition-all shadow-lg hover:shadow-sky-500/50"
            >
              {initial ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}