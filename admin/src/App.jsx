import { Routes, Route } from 'react-router-dom'
import AdminLogin from './pages/AdminLogin'
import AdminLayout from './components/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import Players from './pages/Players'
import AdminPerformance from './pages/AdminPerformance'
import AdminAttendance from './pages/AdminAttendance'
import AdminSchedule from './pages/AdminSchedule'
import Announcements from './pages/Announcements'
import AdminMedia from './pages/AdminMedia'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="players" element={<Players />} />
        <Route path="performance" element={<AdminPerformance />} />
        <Route path="attendance" element={<AdminAttendance />} />
        <Route path="schedule" element={<AdminSchedule />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="media" element={<AdminMedia />} />
      </Route>
    </Routes>
  )
}
