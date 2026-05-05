import { useState } from 'react'
import { Users, Search, Plus, User } from 'lucide-react'

export default function Players() {
  const [search, setSearch] = useState('')
  const [filterProgram, setFilterProgram] = useState('all')

  const players = [
    { id: 1, name: 'David Adegoke', age: 11, program: 'Youth Elite', position: 'Midfielder', parent: 'Mr. Adegoke', status: 'active' },
    { id: 2, name: 'Chidi Okonkwo', age: 10, program: 'Youth Elite', position: 'Forward', parent: 'Mrs. Okonkwo', status: 'active' },
    { id: 3, name: 'Amara Eze', age: 7, program: 'Junior Stars', position: 'Defender', parent: 'Mr. Eze', status: 'active' },
    { id: 4, name: 'Tunde Bakare', age: 13, program: 'Senior Pros', position: 'Goalkeeper', parent: 'Mrs. Bakare', status: 'active' },
    { id: 5, name: 'Ngozi Nnamdi', age: 11, program: 'Youth Elite', position: 'Forward', parent: 'Mr. Nnamdi', status: 'inactive' },
    { id: 6, name: 'Ibrahim Musa', age: 9, program: 'Junior Stars', position: 'Midfielder', parent: 'Mrs. Musa', status: 'active' },
    { id: 7, name: 'Kemi Adeyemi', age: 12, program: 'Youth Elite', position: 'Defender', parent: 'Mr. Adeyemi', status: 'active' },
    { id: 8, name: 'Samuel Okafor', age: 14, program: 'Senior Pros', position: 'Forward', parent: 'Mrs. Okafor', status: 'active' },
  ]

  const filtered = players.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.parent.toLowerCase().includes(search.toLowerCase())
    const matchesProgram = filterProgram === 'all' || p.program.toLowerCase().replace(' ', '-') === filterProgram
    return matchesSearch && matchesProgram
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-white">Players</h1><p className="text-naija-white-muted text-sm">Manage all enrolled students</p></div>
        <button className="px-4 py-2.5 bg-naija-green text-white text-sm font-medium rounded-pill hover:bg-naija-green-light transition-all flex items-center gap-2"><Plus size={18} /> Add Player</button>
      </div>

      <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-naija-white-dim" size={18} />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-full pl-10 pr-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none placeholder:text-naija-white-dim" />
          </div>
          <select value={filterProgram} onChange={(e) => setFilterProgram(e.target.value)} className="px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none">
            <option value="all">All Programs</option><option value="junior-stars">Junior Stars</option><option value="youth-elite">Youth Elite</option><option value="senior-pros">Senior Pros</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-naija-border">
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Player</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Program</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Position</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Status</th>
            </tr></thead>
            <tbody className="divide-y divide-naija-border">
              {filtered.map((player) => (
                <tr key={player.id} className="hover:bg-white/5">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-naija-green/10 rounded-full flex items-center justify-center"><User size={14} className="text-naija-green" /></div>
                      <span className="font-medium text-white">{player.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${player.program === 'Junior Stars' ? 'bg-blue-500/10 text-blue-400' : player.program === 'Youth Elite' ? 'bg-naija-green/10 text-naija-green' : 'bg-amber-500/10 text-amber-400'}`}>{player.program}</span></td>
                  <td className="py-3 px-4 text-naija-white-muted">{player.position}</td>
                  <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${player.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-naija-white-dim/10 text-naija-white-dim'}`}>{player.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-naija-white-dim text-sm">No players found.</div>}
      </div>
    </div>
  )
}
