import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'shipper' | 'truck_owner'>('shipper')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: register
  }

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <select value={role} onChange={(e) => setRole(e.target.value as 'shipper' | 'truck_owner')}>
          <option value="shipper">Shipper</option>
          <option value="truck_owner">Truck owner</option>
        </select>
        <button type="submit">Register</button>
      </form>
      <Link to="/login">Login</Link>
    </div>
  )
}
