import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Trophy, LayoutDashboard, User, TrendingUp, CalendarDays, MessageSquare, Image, ClipboardCheck, SettingsIcon, Menu, X, LogOut, Bell } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/dashboard/child', icon: User, label: 'Child Profile' },
    { to: '/dashboard/performance', icon: TrendingUp, label: 'Performance' },
    { to: '/dashboard/schedule', icon: CalendarDays, label: 'Schedule' },
    { to: '/dashboard/messages', icon: MessageSquare, label: 'Messages' },
    { to: '/dashboard/media', icon: Image, label: 'Media' },
    { to: '/dashboard/attendance', icon: ClipboardCheck, label: 'Attendance' },
    { to: '/dashboard/settings', icon: SettingsIcon, label: 'Settings' },
  ]

  const handleLogout = () => navigate('/login')

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
      isActive ? 'bg-naija-green text-white shadow-lg shadow-naija-green/20' : 'text-naija-white-muted hover:bg-white/5 hover:text-white'
    }`

  return (
    <div className="min-h-screen bg-naija-black flex">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-naija-black-card border-r border-naija-border transform transition-transform lg:transform-none ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } flex flex-col`}>
        <div className="p-5 border-b border-naija-border flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-naija-green rounded-xl flex items-center justify-center">
              <Trophy className="text-white" size={18} />
            </div>
            <span className="font-bold text-white text-sm">Parent Portal</span>
          </NavLink>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-naija-white-dim">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'} onClick={() => setSidebarOpen(false)} className={navClass}>
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-naija-border">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors w-full">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-naija-black-card border-b border-naija-border px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-naija-white-muted hover:bg-white/5 rounded-lg">
              <Menu size={20} />
            </button>
            <h2 className="text-lg font-semibold text-white">Dashboard</h2>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-naija-white-muted hover:bg-white/5 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-naija-green rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-naija-green/20 rounded-full flex items-center justify-center">
                <User size={14} className="text-naija-green" />
              </div>
              <span className="text-sm font-medium text-naija-white-muted hidden sm:block">Mr. Adegoke</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
