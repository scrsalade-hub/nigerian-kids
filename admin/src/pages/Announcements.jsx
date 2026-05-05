import { useState } from 'react'
import { Megaphone, Plus, Send, X, Trash2 } from 'lucide-react'

export default function Announcements() {
  const [showAdd, setShowAdd] = useState(false)
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Term Fees Due', message: 'Term fees are due by April 30th. Late payments attract a ₦5,000 penalty.', date: 'Apr 25, 2026', priority: 'high' },
    { id: 2, title: 'New Training Kit', message: 'New season kit available at the office. Price: ₦12,000.', date: 'Apr 20, 2026', priority: 'medium' },
    { id: 3, title: 'Inter-Academy Tournament', message: 'Hosting on May 5th. All players expected to participate.', date: 'Apr 15, 2026', priority: 'high' },
  ])
  const [newAnn, setNewAnn] = useState({ title: '', message: '', priority: 'medium' })

  const handleAdd = () => {
    if (!newAnn.title || !newAnn.message) return
    setAnnouncements([{ ...newAnn, id: announcements.length + 1, date: 'Just now' }, ...announcements])
    setNewAnn({ title: '', message: '', priority: 'medium' })
    setShowAdd(false)
  }

  const priorityColors = { high: 'bg-red-500/10 text-red-400 border-red-500/20', medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20', low: 'bg-blue-500/10 text-blue-400 border-blue-500/20' }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-white">Announcements</h1><p className="text-naija-white-muted text-sm">Send updates to parents and staff</p></div>
        <button onClick={() => setShowAdd(true)} className="px-4 py-2.5 bg-naija-green text-white text-sm font-medium rounded-pill hover:bg-naija-green-light flex items-center gap-2"><Plus size={18} /> New</button>
      </div>

      {showAdd && (
        <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Create Announcement</h3>
            <button onClick={() => setShowAdd(false)} className="p-1 hover:bg-white/5 rounded text-naija-white-dim"><X size={18} /></button>
          </div>
          <div className="space-y-4">
            <input placeholder="Title" value={newAnn.title} onChange={(e) => setNewAnn({...newAnn, title: e.target.value})} className="w-full px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none placeholder:text-naija-white-dim" />
            <textarea placeholder="Message..." rows={4} value={newAnn.message} onChange={(e) => setNewAnn({...newAnn, message: e.target.value})} className="w-full px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none resize-none placeholder:text-naija-white-dim" />
            <div className="flex justify-end">
              <button onClick={handleAdd} className="px-6 py-2.5 bg-naija-green text-white text-sm font-medium rounded-pill hover:bg-naija-green-light flex items-center gap-2"><Send size={16} /> Publish</button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {announcements.map((ann) => (
          <div key={ann.id} className="bg-naija-black-card border border-naija-border rounded-card p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-naija-green/10 rounded-xl flex items-center justify-center"><Megaphone size={18} className="text-naija-green" /></div>
                <div><h3 className="font-semibold text-white">{ann.title}</h3><p className="text-xs text-naija-white-dim">{ann.date}</p></div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityColors[ann.priority]}`}>{ann.priority}</span>
                <button onClick={() => setAnnouncements(announcements.filter(a => a.id !== ann.id))} className="p-1.5 hover:bg-red-500/10 text-naija-white-dim hover:text-red-400 rounded-lg"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="text-sm text-naija-white-muted">{ann.message}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
