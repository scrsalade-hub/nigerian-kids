import { CalendarDays, Clock, MapPin, User, CheckCircle, XCircle } from 'lucide-react'

export default function Schedule() {
  const schedule = [
    { day: 'Monday', items: [{ time: '4:00 PM - 6:00 PM', activity: 'Technical Skills Training', location: 'Main Pitch', coach: 'Coach Nkechi', status: 'upcoming' }] },
    { day: 'Tuesday', items: [{ time: '4:00 PM - 6:30 PM', activity: 'Youth Elite Session', location: 'Training Ground B', coach: 'Coach Adegoke', status: 'upcoming' }] },
    { day: 'Wednesday', items: [{ time: '4:00 PM - 6:00 PM', activity: 'Tactical Analysis', location: 'Classroom & Pitch', coach: 'Coach Emeka', status: 'upcoming' }] },
    { day: 'Thursday', items: [{ time: '4:00 PM - 6:30 PM', activity: 'Youth Elite Session', location: 'Training Ground B', coach: 'Coach Nkechi', status: 'upcoming' }] },
    { day: 'Friday', items: [{ time: '4:30 PM - 7:00 PM', activity: 'Match Preparation', location: 'Main Pitch', coach: 'Coach Adegoke', status: 'upcoming' }] },
    { day: 'Saturday', items: [
      { time: '8:00 AM - 10:00 AM', activity: 'Junior Stars Program', location: 'Mini Pitch', coach: 'Coach Amina', status: 'completed' },
      { time: '10:00 AM - 12:00 PM', activity: 'Friendly Match vs Stars FC', location: 'Main Pitch', coach: 'Coach Adegoke', status: 'completed' },
    ]},
    { day: 'Sunday', items: [{ time: '9:00 AM - 11:00 AM', activity: 'Youth Elite Session', location: 'Main Pitch', coach: 'Coach Emeka', status: 'upcoming' }] },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Training Schedule</h1>
        <p className="text-naija-white-muted text-sm">Weekly training sessions and events</p>
      </div>

      <div className="space-y-4">
        {schedule.map((day, i) => (
          <div key={i} className="bg-naija-black-card border border-naija-border rounded-card overflow-hidden">
            <div className="px-6 py-4 bg-naija-black-light border-b border-naija-border">
              <h3 className="font-semibold text-white">{day.day}</h3>
            </div>
            <div className="divide-y divide-naija-border">
              {day.items.map((item, j) => (
                <div key={j} className="px-6 py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                  <div className="flex items-center gap-2 text-sm text-naija-white-muted min-w-[180px]">
                    <Clock size={14} className="text-naija-green" />
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white text-sm">{item.activity}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1 text-xs text-naija-white-dim"><MapPin size={12} /> {item.location}</span>
                      <span className="flex items-center gap-1 text-xs text-naija-white-dim"><User size={12} /> {item.coach}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                    item.status === 'completed' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {item.status === 'completed' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                    {item.status === 'completed' ? 'Completed' : 'Upcoming'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
