import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login, isShipper } = useAuth()

  useEffect(() => {
    if (isShipper) navigate('/profile', { replace: true })
  }, [isShipper, navigate])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    login(name.trim(), 'shipper')
    navigate('/profile', { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-sand relative overflow-hidden py-16 px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-accent/12 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-sidebar/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full bg-accent/8 blur-2xl" />
        <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full bg-sidebar/8 blur-2xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="inline-block text-sidebar font-bold text-xl mb-8">
          LoadLink Rwanda
        </Link>
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl shadow-stone-300/50 border border-stone-100 p-8 sm:p-10">
          <h1 className="text-2xl font-bold text-stone-800 tracking-tight">
            Register as shipper
          </h1>
          <p className="text-stone-500 mt-1.5">
            Create your account to post loads and manage shipments
          </p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">
                Full name
              </label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-cream/80 border border-stone-200 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-sidebar focus:ring-2 focus:ring-sidebar/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-stone-700 mb-2">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+250 788 123 456"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-cream/80 border border-stone-200 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-sidebar focus:ring-2 focus:ring-sidebar/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-stone-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-cream/80 border border-stone-200 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-sidebar focus:ring-2 focus:ring-sidebar/20 transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-sidebar text-white font-semibold rounded-xl hover:bg-sidebar-hover transition-all shadow-lg hover:shadow-xl hover:shadow-sidebar/25 hover:-translate-y-0.5"
            >
              Create account
            </button>
          </form>
          <p className="mt-6 text-center text-stone-500 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-sidebar font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
