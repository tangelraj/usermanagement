// Minimal mock API for users. In a real app replace with real HTTP calls.
let _users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
  { id: '3', name: 'Cecilia Roe', email: 'cecilia@example.com', role: 'Editor' },
]

const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export async function fetchUsers() {
  await wait(300)
  return [..._users]
}

export async function createUser(user) {
  await wait(200)
  const id = String(Date.now() + Math.floor(Math.random() * 1000))
  const created = { id, ...user }
  _users = [created, ..._users]
  return created
}

export async function updateUser(id, updates) {
  await wait(200)
  _users = _users.map((u) => (u.id === id ? { ...u, ...updates } : u))
  return _users.find((u) => u.id === id)
}

export async function deleteUser(id) {
  await wait(150)
  _users = _users.filter((u) => u.id !== id)
  return true
}

export default null
