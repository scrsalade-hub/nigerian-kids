import { Trophy, TrendingUp, CalendarDays, DollarSign, Activity, Users } from 'lucide-react'

export default function DashboardHome() {
  const stats = [
    { label: 'Program', value: 'Youth Elite', icon: Trophy, color: 'bg-blue-500/10 text-blue-400' },
    { label: 'Attendance', value: '92%', icon: Activity, color: 'bg-green-500/10 text-green-400' },
    { label: 'Next Session', value: 'Tomorrow', icon: CalendarDays, color: 'bg-naija-green/10 text-naija-green' },
    { label: 'Term Fees', value: 'Paid', icon: DollarSign, color: 'bg-amber-500/10 text-amber-400' },
  ]

  const recentActivity = [
    { date: 'Apr 24', text: 'Scored 2 goals in friendly match' },
    { date: 'Apr 22', text: 'Attended tactical training session' },
    { date: 'Apr 20', text: 'Fitness assessment completed' },
    { date: 'Apr 18', text: 'Coach: Excellent improvement in dribbling' },
    { date: 'Apr 15', text: 'New photos uploaded to media gallery' },
  ]

  const upcoming = [
    { day: '28', month: 'Apr', title: 'League Match vs Eagles FC', time: '10:00 AM - 12:00 PM' },
    { day: '02', month: 'May', title: 'Parents Meeting', time: '2:00 PM - 4:00 PM' },
    { day: '05', month: 'May', title: 'Inter-Academy Tournament', time: '9:00 AM - 5:00 PM' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome, Mr. Adegoke</h1>
        <p className="text-naija-white-muted text-sm">Here is what is happening this week.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-naija-black-card border border-naija-border rounded-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-naija-white-muted">{stat.label}</span>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon size={18} />
              </div>
            </div>
            <div className="text-xl font-bold text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-naija-black-card border border-naija-border rounded-card p-6">
          <h3 className="font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-4 pb-4 border-b border-naija-border last:border-0 last:pb-0">
                <div className="w-12 text-center shrink-0">
                  <div className="text-xs text-naija-white-dim uppercase">{item.date.split(' ')[0]}</div>
                  <div className="text-sm font-bold text-white">{item.date.split(' ')[1]}</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-naija-green mt-2 shrink-0" />
                <p className="text-sm text-naija-white-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
          <h3 className="font-semibold text-white mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcoming.map((event, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-14 h-14 bg-naija-green/10 rounded-xl flex flex-col items-center justify-center text-center shrink-0 border border-naija-green/20">
                  <span className="text-xs text-naija-green font-semibold uppercase">{event.month}</span>
                  <span className="text-lg font-bold text-white">{event.day}</span>
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{event.title}</p>
                  <p className="text-xs text-naija-white-dim">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-naija-green/20 to-naija-green-dark/10 rounded-card p-6 border border-naija-green/20">
        <div className="flex items-center gap-3 mb-3">
          <Users className="text-naija-green" size={24} />
          <h3 className="font-semibold text-white">Parent Tip of the Week</h3>
        </div>
        <p className="text-naija-white-muted text-sm leading-relaxed">
          Encourage your child to practice ball control at home for 15 minutes daily. Consistency beats intensity for young players!
        </p>
      </div>
    </div>
  )
}
