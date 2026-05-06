import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="container">
      <h1>Users</h1>

      {loading ? (
        <p className="loading">Loading…</p>
      ) : (
        <div className="card-grid">
          {users.map((user) => (
            <div className="card" key={user.id}>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
