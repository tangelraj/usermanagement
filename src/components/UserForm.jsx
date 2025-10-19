import React, { useState, useEffect } from 'react'

export default function UserForm({ initialData = null, onSubmit = () => {}, onCancel, submitLabel = 'Save' }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('User')

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '')
      setEmail(initialData.email || '')
      setRole(initialData.role || 'User')
    }
  }, [initialData])

  const handle = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    onSubmit({ name: name.trim(), email: email.trim(), role })
    setName('')
    setEmail('')
    setRole('User')
  }

  return (
    <form onSubmit={handle} className="space-y-3">
      <div>
        <label className="block text-sm mb-1">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700" />
      </div>
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700" />
      </div>
      <div>
        <label className="block text-sm mb-1">Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700">
          <option>Admin</option>
          <option>Editor</option>
          <option>User</option>
        </select>
      </div>
      <div className="flex gap-2 justify-end">
        {onCancel && <button type="button" onClick={onCancel} className="px-3 py-1 rounded bg-slate-600">Cancel</button>}
        <button type="submit" className="px-3 py-1 rounded bg-emerald-600">{submitLabel}</button>
      </div>
    </form>
  )
}
