import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trophy, Mail, Lock, Eye, EyeOff } from 'lucide-react'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => { e.preventDefault(); navigate('/admin') }

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none placeholder:text-naija-white-dim"

  return (
    <div className="min-h-screen bg-naija-black flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-naija-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Trophy className="text-naija-green" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Admin Login</h1>
          <p className="text-naija-white-muted">Thunder Bay Academy Management Portal</p>
        </div>
        <div className="bg-naija-black-card border border-naija-border rounded-card-lg p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-naija-white-muted mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-naija-white-dim" size={18} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="admin@thunderbayacademy.ng" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-naija-white-muted mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-naija-white-dim" size={18} />
                <input type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputClass} pr-12`} placeholder="Enter password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-naija-white-dim hover:text-white">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full py-3.5 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all">
              Login to Admin
            </button>
          </form>
        </div>
        <p className="text-center mt-6 text-sm text-naija-white-dim">Demo: admin@thunderbayacademy.ng / any password</p>
      </div>
    </div>
  )
}
