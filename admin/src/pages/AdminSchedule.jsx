import { useState } from 'react'
import { Plus, X, Save } from 'lucide-react'

export default function AdminSchedule() {
  const [showAdd, setShowAdd] = useState(false)
  const [events, setEvents] = useState([
    { id: 1, title: 'Youth Elite Session', day: 'Tuesday', time: '4:00 PM - 6:30 PM', type: 'training' },
    { id: 2, title: 'Technical Skills', day: 'Monday', time: '4:00 PM - 6:00 PM', type: 'training' },
    { id: 3, title: 'League Match vs Eagles', day: 'Saturday', time: '10:00 AM - 12:00 PM', type: 'match' },
    { id: 4, title: 'Parents Meeting', day: 'May 02', time: '2:00 PM - 4:00 PM', type: 'meeting' },
  ])
  const [newEvent, setNewEvent] = useState({ title: '', day: '', time: '', type: 'training' })

  const handleAdd = () => { if (!newEvent.title) return; setEvents([...events, { ...newEvent, id: events.length + 1 }]); setNewEvent({ title: '', day: '', time: '', type: 'training' }); setShowAdd(false) }

  const typeColors = { training: 'bg-naija-green/10 text-naija-green', match: 'bg-blue-500/10 text-blue-400', meeting: 'bg-purple-500/10 text-purple-400', tournament: 'bg-amber-500/10 text-amber-400' }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-white">Schedule</h1><p className="text-naija-white-muted text-sm">Manage training sessions and events</p></div>
        <button onClick={() => setShowAdd(true)} className="px-4 py-2.5 bg-naija-green text-white text-sm font-medium rounded-pill hover:bg-naija-green-light flex items-center gap-2"><Plus size={18} /> Add Event</button>
      </div>

      {showAdd && (
        <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Add Event</h3>
            <button onClick={() => setShowAdd(false)} className="p-1 hover:bg-white/5 rounded text-naija-white-dim"><X size={18} /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input placeholder="Title" value={newEvent.title} onChange={(e) => setNewEvent({...newEvent, title: e.target.value})} className="px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none placeholder:text-naija-white-dim" />
            <input placeholder="Day" value={newEvent.day} onChange={(e) => setNewEvent({...newEvent, day: e.target.value})} className="px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none placeholder:text-naija-white-dim" />
            <input placeholder="Time" value={newEvent.time} onChange={(e) => setNewEvent({...newEvent, time: e.target.value})} className="px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none placeholder:text-naija-white-dim" />
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={handleAdd} className="px-6 py-2.5 bg-naija-green text-white text-sm rounded-pill hover:bg-naija-green-light flex items-center gap-2"><Save size={16} /> Save</button>
          </div>
        </div>
      )}

      <div className="bg-naija-black-card border border-naija-border rounded-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-naija-border bg-naija-black-light"><th className="text-left py-3 px-4 font-medium text-naija-white-dim">Event</th><th className="text-left py-3 px-4 font-medium text-naija-white-dim">Day</th><th className="text-left py-3 px-4 font-medium text-naija-white-dim">Time</th><th className="text-left py-3 px-4 font-medium text-naija-white-dim">Type</th></tr></thead>
            <tbody className="divide-y divide-naija-border">
              {events.map((e) => (
                <tr key={e.id} className="hover:bg-white/5">
                  <td className="py-3 px-4 font-medium text-white">{e.title}</td>
                  <td className="py-3 px-4 text-naija-white-muted">{e.day}</td>
                  <td className="py-3 px-4 text-naija-white-muted">{e.time}</td>
                  <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColors[e.type]}`}>{e.type}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
