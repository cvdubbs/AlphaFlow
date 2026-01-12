import { useEffect, useState } from 'react'
import { getUsers, createUser } from '../services/api'
import { User } from '../types/user'

function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const data = await getUsers()
      setUsers(data)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateUser = async () => {
    try {
      const newUser = {
        email: 'test@example.com',
        username: 'testuser'
      }
      await createUser(newUser)
      fetchUsers()
    } catch (error) {
      console.error('Error creating user:', error)
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>AlphaFlow</h1>
      <button onClick={handleCreateUser}>Create Test User</button>
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.username} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home
