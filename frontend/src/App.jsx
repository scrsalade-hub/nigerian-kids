import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Programs from './pages/Programs'
import About from './pages/About'
import Contact from './pages/Contact'
import Register from './pages/Register'
import Login from './pages/Login'
import DashboardLayout from './components/DashboardLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import ChildProfile from './pages/dashboard/ChildProfile'
import Performance from './pages/dashboard/Performance'
import Schedule from './pages/dashboard/Schedule'
import Messages from './pages/dashboard/Messages'
import Media from './pages/dashboard/Media'
import Attendance from './pages/dashboard/Attendance'
import Settings from './pages/dashboard/Settings'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Route>
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="child" element={<ChildProfile />} />
        <Route path="performance" element={<Performance />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="messages" element={<Messages />} />
        <Route path="media" element={<Media />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
