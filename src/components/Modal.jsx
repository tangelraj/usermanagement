import React from 'react'

export default function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-50 w-full max-w-md bg-slate-800 p-6 rounded shadow-lg">
        {children}
      </div>
    </div>
  )
}
