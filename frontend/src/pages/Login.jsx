import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Trophy, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all placeholder:text-naija-white-dim"

  return (
    <div className="min-h-screen bg-naija-black flex items-center justify-center py-12 px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-naija-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Trophy className="text-naija-green" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-naija-white-muted">Login to access your parent dashboard</p>
        </div>

        <div className="bg-naija-black-card border border-naija-border rounded-card-lg p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-naija-white-muted mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-naija-white-dim" size={18} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-naija-white-muted mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-naija-white-dim" size={18} />
                <input type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputClass} pr-12`} placeholder="Enter your password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-naija-white-dim hover:text-white transition-colors">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-naija-green border-naija-border rounded bg-naija-black-light focus:ring-naija-green" />
                <span className="text-sm text-naija-white-muted">Remember me</span>
              </label>
              <a href="#" className="text-sm text-naija-green hover:text-naija-green-light font-medium transition-colors">Forgot password?</a>
            </div>
            <button type="submit" className="w-full py-3.5 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all hover:shadow-[0_0_30px_rgba(0,135,81,0.3)]">
              Login
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-sm text-naija-white-dim">
          Don&apos;t have an account?{' '}
          <NavLink to="/register" className="text-naija-green font-medium hover:text-naija-green-light transition-colors">Register your child</NavLink>
        </p>
      </motion.div>
    </div>
  )
}
