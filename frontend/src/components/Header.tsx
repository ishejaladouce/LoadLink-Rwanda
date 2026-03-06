import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <nav>
        <Link to="/">LoadLink Rwanda</Link>
        <Link to="/loads">Loads</Link>
        <Link to="/trucks">Trucks</Link>
        <Link to="/login">Login</Link>
        <Link to="/ussd-help">USSD Help</Link>
      </nav>
    </header>
  )
}
