import React from 'react'

export default function ConfirmDialog({ title = 'Confirm', message = '', onConfirm = () => {}, onCancel = () => {} }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} />
      <div className="relative z-50 w-full max-w-sm bg-slate-800 p-5 rounded shadow-md">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-slate-300 mb-4">{message}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-3 py-1 rounded bg-slate-600">Cancel</button>
          <button onClick={onConfirm} className="px-3 py-1 rounded bg-red-600">Delete</button>
        </div>
      </div>
    </div>
  )
}
