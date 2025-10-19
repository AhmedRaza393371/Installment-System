import React, { useEffect, useState } from 'react'

export default function Toast() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    function onToast(e){
      const { message, type = 'info', duration = 3000 } = e.detail || {}
      const id = Date.now() + Math.random()
      setToasts(t => [...t, { id, message, type }])
      setTimeout(() => {
        setToasts(t => t.filter(x => x.id !== id))
      }, duration)
    }
    window.addEventListener('toast', onToast)
    return () => window.removeEventListener('toast', onToast)
  }, [])

  if(toasts.length === 0) return null

  return (
    <div className="fixed right-6 top-6 z-50 flex flex-col items-end gap-3">
      {toasts.map(t => (
        <div key={t.id} className={`px-4 py-2 rounded-lg shadow-lg text-sm text-white ${t.type === 'success' ? 'bg-emerald-500' : t.type === 'error' ? 'bg-rose-500' : 'bg-sky-500'}`}>
          {t.message}
        </div>
      ))}
    </div>
  )
}
