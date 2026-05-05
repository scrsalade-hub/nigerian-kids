import { useState, useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Trophy, Menu, X, Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/programs', label: 'Programs' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <div className="min-h-screen bg-naija-black">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-naija-black/90 backdrop-blur-xl border-b border-naija-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto section-padding">
          <div className="flex items-center justify-between h-20">
            <NavLink to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-naija-green rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Trophy className="text-white" size={20} />
              </div>
              <div className="leading-tight">
                <span className="text-white font-bold text-lg tracking-tight block">TBAY NIGERIAN</span>
                <span className="text-naija-green text-[9px] font-semibold uppercase tracking-[0.2em]">Football Academy</span>
              </div>
            </NavLink>

            <div className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive ? 'bg-naija-green text-white' : 'text-naija-white-muted hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <NavLink to="/login" className="text-sm text-naija-white-muted hover:text-white transition-colors font-medium">
                Login
              </NavLink>
              <NavLink to="/register" className="btn-primary text-sm">
                Enroll Now
              </NavLink>
            </div>

            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-white">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-naija-black/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col h-full section-padding py-6">
              <div className="flex items-center justify-between mb-12">
                <NavLink to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-naija-green rounded-xl flex items-center justify-center">
                    <Trophy className="text-white" size={20} />
                  </div>
                  <span className="text-white font-bold text-lg">THUNDER BAY</span>
                </NavLink>
                <button onClick={() => setMobileOpen(false)} className="p-2 text-white">
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block px-6 py-4 rounded-2xl text-2xl font-bold uppercase transition-all ${
                          isActive ? 'bg-naija-green text-white' : 'text-white hover:bg-white/5'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <NavLink to="/login" onClick={() => setMobileOpen(false)} className="btn-outline text-center">
                  Login
                </NavLink>
                <NavLink to="/register" onClick={() => setMobileOpen(false)} className="btn-primary text-center">
                  Enroll Now
                </NavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-naija-black-light border-t border-naija-border">
        <div className="max-w-7xl mx-auto section-padding py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-10 h-10 bg-naija-green rounded-xl flex items-center justify-center">
                  <Trophy className="text-white" size={20} />
                </div>
                <div className="leading-tight">
                  <span className="text-white font-bold text-lg tracking-tight block">TBAY NIGERIAN</span>
                  <span className="text-naija-green text-[9px] font-semibold uppercase tracking-[0.2em]">Football Academy</span>
                </div>
              </div>
              <p className="text-naija-white-muted text-sm leading-relaxed mb-6">
                Building Nigeria's next generation of football stars through professional training and character development.
              </p>
              <div className="flex items-center gap-3">
                {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-naija-white-muted hover:bg-naija-green hover:text-white transition-all">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} className="text-naija-white-muted hover:text-naija-green transition-colors text-sm">
                      {link.label}
                    </NavLink>
                  </li>
                ))}
                <li><NavLink to="/register" className="text-naija-white-muted hover:text-naija-green transition-colors text-sm">Register</NavLink></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Programs</h4>
              <ul className="space-y-3">
                <li><span className="text-naija-white-muted text-sm">Junior Stars (5-8)</span></li>
                <li><span className="text-naija-white-muted text-sm">Youth Elite (9-12)</span></li>
                <li><span className="text-naija-white-muted text-sm">Senior Pros (13-15)</span></li>
                <li><span className="text-naija-white-muted text-sm">Goalkeeper Academy</span></li>
                <li><span className="text-naija-white-muted text-sm">Holiday Camps</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2.5 text-naija-white-muted text-sm">
                  <MapPin size={14} className="text-naija-green shrink-0" /> Thunder Bay, ON, Canada
                </li>
                <li className="flex items-center gap-2.5 text-naija-white-muted text-sm">
                  <Phone size={14} className="text-naija-green shrink-0" /> +234 803 123 4567
                </li>
                <li className="flex items-center gap-2.5 text-naija-white-muted text-sm">
                  <Mail size={14} className="text-naija-green shrink-0" /> info@thunderbayacademy.ca
                </li>
              </ul>
              <div className="mt-6 p-4 bg-naija-green/10 rounded-2xl border border-naija-green/20">
                <p className="text-naija-green-light text-xs font-medium mb-2">ADMIN PORTAL</p>
                <NavLink to="/admin" className="text-white text-sm font-medium hover:text-naija-green transition-colors">
                  Access Admin Dashboard →
                </NavLink>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-naija-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-naija-white-dim text-xs">
              © {new Date().getFullYear()} Thunder Bay Football Academy. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-naija-white-dim hover:text-white text-xs transition-colors">Privacy Policy</a>
              <a href="#" className="text-naija-white-dim hover:text-white text-xs transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
