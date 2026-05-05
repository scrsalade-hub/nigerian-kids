import { ClipboardCheck, CheckCircle, XCircle, AlertCircle, CalendarDays } from 'lucide-react'

export default function Attendance() {
  const summary = { present: 42, absent: 3, late: 2, rate: '92%' }

  const history = [
    { date: 'Apr 24, 2026', day: 'Saturday', status: 'present', activity: 'Match vs Eagles FC' },
    { date: 'Apr 22, 2026', day: 'Thursday', status: 'present', activity: 'Youth Elite Session' },
    { date: 'Apr 20, 2026', day: 'Tuesday', status: 'present', activity: 'Technical Skills Training' },
    { date: 'Apr 17, 2026', day: 'Saturday', status: 'absent', activity: 'Friendly Match' },
    { date: 'Apr 15, 2026', day: 'Thursday', status: 'present', activity: 'Youth Elite Session' },
    { date: 'Apr 13, 2026', day: 'Tuesday', status: 'late', activity: 'Tactical Analysis' },
    { date: 'Apr 10, 2026', day: 'Saturday', status: 'present', activity: 'Junior Stars Fun Day' },
    { date: 'Apr 08, 2026', day: 'Thursday', status: 'present', activity: 'Youth Elite Session' },
    { date: 'Apr 06, 2026', day: 'Tuesday', status: 'absent', activity: 'Fitness Test' },
    { date: 'Apr 03, 2026', day: 'Saturday', status: 'present', activity: 'League Match' },
  ]

  const statusConfig = {
    present: { icon: CheckCircle, class: 'bg-green-500/10 text-green-400', label: 'Present' },
    absent: { icon: XCircle, class: 'bg-red-500/10 text-red-400', label: 'Absent' },
    late: { icon: AlertCircle, class: 'bg-amber-500/10 text-amber-400', label: 'Late' },
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Attendance</h1>
        <p className="text-naija-white-muted text-sm">Track your child&apos;s attendance record</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Present', value: summary.present, color: 'bg-green-500/10 border-green-500/20 text-green-400' },
          { label: 'Absent', value: summary.absent, color: 'bg-red-500/10 border-red-500/20 text-red-400' },
          { label: 'Late', value: summary.late, color: 'bg-amber-500/10 border-amber-500/20 text-amber-400' },
          { label: 'Rate', value: summary.rate, color: 'bg-naija-green/10 border-naija-green/20 text-naija-green' },
        ].map((item, i) => (
          <div key={i} className={`p-5 rounded-card border ${item.color}`}>
            <p className="text-sm font-medium opacity-80">{item.label}</p>
            <p className="text-2xl font-bold mt-1 text-white">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <CalendarDays size={18} className="text-naija-green" /> Attendance History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-naija-border">
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Date</th>
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Day</th>
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Activity</th>
                <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-naija-border">
              {history.map((record, i) => {
                const config = statusConfig[record.status]
                return (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-white">{record.date}</td>
                    <td className="py-3 px-4 text-naija-white-muted">{record.day}</td>
                    <td className="py-3 px-4 text-naija-white-muted">{record.activity}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${config.class}`}>
                        <config.icon size={12} /> {config.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
