import { useEffect, useState } from 'react'
import './App.css'
import './index.css'
import { fetchUsers, createUser as apiCreateUser, updateUser as apiUpdateUser, deleteUser as apiDeleteUser } from './api'
import UserList from './components/UserList'
import UserForm from './components/UserForm'
import Modal from './components/Modal'
import ConfirmDialog from './components/ConfirmDialog'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirm, setConfirm] = useState({ open: false, userId: null })

  useEffect(() => {
    setLoading(true)
    fetchUsers().then((data) => {
      setUsers(data)
    }).finally(() => setLoading(false))
  }, [])

  const addUser = async (user) => {
    const created = await apiCreateUser(user)
    setUsers((s) => [created, ...s])
  }

  const saveEdit = async (id, updates) => {
    const updated = await apiUpdateUser(id, updates)
    setUsers((s) => s.map((u) => (u.id === id ? updated : u)))
    setEditing(null)
  }

  const confirmDelete = (id) => {
    setConfirm({ open: true, userId: id })
  }

  const doDelete = async () => {
    const id = confirm.userId
    if (!id) return
    await apiDeleteUser(id)
    setUsers((s) => s.filter((u) => u.id !== id))
    setConfirm({ open: false, userId: null })
  }

  return (
    <div className="min-h-screen p-6 bg-slate-900 text-slate-100">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">User Management</h1>
          <p className="text-sm text-slate-400">Add, edit, delete users. Data fetched from mock API.</p>
        </header>

        <section className="mb-6">
          <h2 className="text-lg font-medium mb-2">Add User</h2>
          <div className="bg-slate-800 p-4 rounded-lg">
            <UserForm onSubmit={addUser} submitLabel="Add User" />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-medium mb-2">Users</h2>
          <div className="bg-slate-800 p-4 rounded-lg">
            <UserList
              users={users}
              loading={loading}
              onEdit={(u) => setEditing(u)}
              onDelete={(id) => confirmDelete(id)}
            />
          </div>
        </section>

        {editing && (
          <Modal onClose={() => setEditing(null)}>
            <h3 className="text-xl font-semibold mb-2">Edit User</h3>
            <UserForm
              initialData={editing}
              onSubmit={(vals) => saveEdit(editing.id, vals)}
              onCancel={() => setEditing(null)}
              submitLabel="Save"
            />
          </Modal>
        )}

        {confirm.open && (
          <ConfirmDialog
            title="Delete user"
            message="Are you sure you want to delete this user?"
            onCancel={() => setConfirm({ open: false, userId: null })}
            onConfirm={doDelete}
          />
        )}
      </div>
    </div>
  )
}

export default App
