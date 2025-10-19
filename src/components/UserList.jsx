import React from 'react'

function UserRow({ user, onEdit, onDelete }) {
  return (
    <div className="flex items-center justify-between gap-4 p-3 rounded hover:bg-slate-700">
      <div>
        <div className="font-medium">{user.name}</div>
        <div className="text-sm text-slate-400">{user.email} • {user.role}</div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => onEdit(user)} className="px-3 py-1 bg-sky-600 hover:bg-sky-500 rounded text-sm">Edit</button>
        <button onClick={() => onDelete(user.id)} className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded text-sm">Delete</button>
      </div>
    </div>
  )
}

export default function UserList({ users = [], loading = false, onEdit = () => {}, onDelete = () => {} }) {
  if (loading) return <div className="p-4">Loading...</div>
  if (!users.length) return <div className="p-4 text-slate-400">No users yet</div>

  return (
    <div className="space-y-2">
      {users.map((u) => (
        <UserRow key={u.id} user={u} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
