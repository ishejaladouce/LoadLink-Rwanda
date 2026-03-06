import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h1>LoadLink Rwanda</h1>
      <p>Connect shippers and truck owners. Reduce empty trips. Lower costs.</p>
      <div>
        <Link to="/loads">Find loads</Link>
        <Link to="/trucks">Find trucks</Link>
        <Link to="/register">Register</Link>
      </div>
    </div>
  )
}
