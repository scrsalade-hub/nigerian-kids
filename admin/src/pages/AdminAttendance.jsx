import { CheckCircle, XCircle, AlertCircle, CalendarDays } from 'lucide-react'

export default function AdminAttendance() {
  const sessions = [
    { id: 1, name: 'Youth Elite Session', total: 45, present: 42, absent: 2, late: 1 },
    { id: 2, name: 'Junior Stars Program', total: 28, present: 26, absent: 1, late: 1 },
    { id: 3, name: 'Senior Pros Training', total: 35, present: 33, absent: 1, late: 1 },
  ]

  const history = [
    { date: 'Apr 26, 2026', session: 'Youth Elite', present: 42, absent: 2, late: 1, rate: '93%' },
    { date: 'Apr 24, 2026', session: 'Junior Stars', present: 26, absent: 1, late: 1, rate: '93%' },
    { date: 'Apr 22, 2026', session: 'Youth Elite', present: 43, absent: 1, late: 1, rate: '96%' },
  ]

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Attendance</h1><p className="text-naija-white-muted text-sm">Track daily attendance across sessions</p></div>

      <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><CalendarDays size={18} className="text-naija-green" /> Today&apos;s Sessions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sessions.map((s) => (
            <div key={s.id} className="p-5 bg-naija-black-light rounded-xl border border-naija-border">
              <p className="font-semibold text-white text-sm mb-3">{s.name}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-green-500/10 rounded-lg"><p className="text-lg font-bold text-green-400">{s.present}</p><p className="text-[10px] text-green-400/70 uppercase">Present</p></div>
                <div className="p-2 bg-red-500/10 rounded-lg"><p className="text-lg font-bold text-red-400">{s.absent}</p><p className="text-[10px] text-red-400/70 uppercase">Absent</p></div>
                <div className="p-2 bg-amber-500/10 rounded-lg"><p className="text-lg font-bold text-amber-400">{s.late}</p><p className="text-[10px] text-amber-400/70 uppercase">Late</p></div>
              </div>
              <div className="mt-3"><div className="w-full h-2 bg-naija-black rounded-full overflow-hidden"><div className="h-full bg-naija-green rounded-full" style={{ width: `${(s.present/s.total)*100}%` }} /></div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
        <h3 className="font-semibold text-white mb-4">History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-naija-border">
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Date</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Present</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Absent</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Late</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Rate</th>
            </tr></thead>
            <tbody className="divide-y divide-naija-border">
              {history.map((r, i) => (
                <tr key={i} className="hover:bg-white/5">
                  <td className="py-3 px-4 text-white">{r.date}</td>
                  <td className="py-3 px-4"><span className="inline-flex items-center gap-1 text-green-400 text-xs"><CheckCircle size={12} /> {r.present}</span></td>
                  <td className="py-3 px-4"><span className="inline-flex items-center gap-1 text-red-400 text-xs"><XCircle size={12} /> {r.absent}</span></td>
                  <td className="py-3 px-4"><span className="inline-flex items-center gap-1 text-amber-400 text-xs"><AlertCircle size={12} /> {r.late}</span></td>
                  <td className="py-3 px-4"><span className="px-2 py-1 bg-naija-green/10 text-naija-green text-xs rounded-full">{r.rate}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
