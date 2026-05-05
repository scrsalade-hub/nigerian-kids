import { Users, Trophy, TrendingUp, DollarSign, Activity, ArrowUp } from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Players', value: '156', change: '+12', icon: Users, color: 'bg-blue-500/10 text-blue-400' },
    { label: 'Active Programs', value: '3', change: '0', icon: Trophy, color: 'bg-naija-green/10 text-naija-green' },
    { label: 'Avg Attendance', value: '91%', change: '+3%', icon: Activity, color: 'bg-green-500/10 text-green-400' },
    { label: 'Revenue (Term)', value: '₦6.2M', change: '+8%', icon: DollarSign, color: 'bg-amber-500/10 text-amber-400' },
  ]

  const recentRegistrations = [
    { name: 'Chidi Okonkwo', age: 10, program: 'Youth Elite', date: 'Apr 26, 2026', parent: 'Mrs. Okonkwo' },
    { name: 'Amara Eze', age: 7, program: 'Junior Stars', date: 'Apr 25, 2026', parent: 'Mr. Eze' },
    { name: 'Tunde Bakare', age: 13, program: 'Senior Pros', date: 'Apr 24, 2026', parent: 'Mrs. Bakare' },
    { name: 'Ngozi Nnamdi', age: 11, program: 'Youth Elite', date: 'Apr 22, 2026', parent: 'Mr. Nnamdi' },
  ]

  const upcomingEvents = [
    { date: 'Apr 28', title: 'League Match vs Eagles FC', type: 'match' },
    { date: 'May 02', title: 'Parents Meeting', type: 'meeting' },
    { date: 'May 05', title: 'Inter-Academy Tournament', type: 'tournament' },
  ]

  const typeColors = { match: 'bg-blue-500/10 text-blue-400', meeting: 'bg-purple-500/10 text-purple-400', tournament: 'bg-amber-500/10 text-amber-400' }

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Admin Dashboard</h1><p className="text-naija-white-muted text-sm">Overview of academy operations</p></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-naija-black-card border border-naija-border rounded-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-naija-white-muted">{stat.label}</span>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}><stat.icon size={18} /></div>
            </div>
            <div className="flex items-end justify-between">
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs font-medium text-naija-green"><ArrowUp size={12} />{stat.change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-naija-black-card border border-naija-border rounded-card p-6">
          <h3 className="font-semibold text-white mb-4">Recent Registrations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-naija-border">
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Student</th>
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Age</th>
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Program</th>
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Date</th>
              </tr></thead>
              <tbody className="divide-y divide-naija-border">
                {recentRegistrations.map((reg, i) => (
                  <tr key={i} className="hover:bg-white/5">
                    <td className="py-3 px-4 font-medium text-white">{reg.name}</td>
                    <td className="py-3 px-4 text-naija-white-muted">{reg.age}</td>
                    <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${reg.program === 'Junior Stars' ? 'bg-blue-500/10 text-blue-400' : reg.program === 'Youth Elite' ? 'bg-naija-green/10 text-naija-green' : 'bg-amber-500/10 text-amber-400'}`}>{reg.program}</span></td>
                    <td className="py-3 px-4 text-naija-white-dim">{reg.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
          <h3 className="font-semibold text-white mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingEvents.map((event, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-14 h-14 bg-naija-green/10 rounded-xl flex flex-col items-center justify-center text-center shrink-0 border border-naija-green/20">
                  <span className="text-xs text-naija-green font-semibold uppercase">{event.date.split(' ')[0]}</span>
                  <span className="text-lg font-bold text-white">{event.date.split(' ')[1]}</span>
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{event.title}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${typeColors[event.type]}`}>{event.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
