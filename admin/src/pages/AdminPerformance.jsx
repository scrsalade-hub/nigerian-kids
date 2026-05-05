export default function AdminPerformance() {
  const players = [
    { name: 'David Adegoke', program: 'Youth Elite', dribbling: 78, passing: 85, shooting: 72, defending: 68, speed: 80, stamina: 75, overall: 78 },
    { name: 'Chidi Okonkwo', program: 'Youth Elite', dribbling: 82, passing: 70, shooting: 88, defending: 55, speed: 85, stamina: 72, overall: 76 },
    { name: 'Tunde Bakare', program: 'Senior Pros', dribbling: 65, passing: 72, shooting: 60, defending: 90, speed: 70, stamina: 82, overall: 73 },
    { name: 'Samuel Okafor', program: 'Senior Pros', dribbling: 88, passing: 80, shooting: 85, defending: 60, speed: 90, stamina: 78, overall: 84 },
    { name: 'Kemi Adeyemi', program: 'Youth Elite', dribbling: 75, passing: 78, shooting: 70, defending: 80, speed: 72, stamina: 76, overall: 76 },
  ]

  const getBarColor = (score) => score >= 80 ? 'bg-green-500' : score >= 70 ? 'bg-blue-500' : score >= 60 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Performance Tracking</h1><p className="text-naija-white-muted text-sm">Monitor player skills across all programs</p></div>
      <div className="bg-naija-black-card border border-naija-border rounded-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-naija-border bg-naija-black-light">
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Player</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Drib</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Pass</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Shoot</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Def</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Speed</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Stam</th>
              <th className="text-left py-3 px-4 font-medium text-naija-white-dim">Ovr</th>
            </tr></thead>
            <tbody className="divide-y divide-naija-border">
              {players.map((p, i) => (
                <tr key={i} className="hover:bg-white/5">
                  <td className="py-3 px-4 font-medium text-white">{p.name}</td>
                  {['dribbling', 'passing', 'shooting', 'defending', 'speed', 'stamina'].map((skill) => (
                    <td key={skill} className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1.5 bg-naija-black-light rounded-full overflow-hidden"><div className={`h-full ${getBarColor(p[skill])} rounded-full`} style={{ width: `${p[skill]}%` }} /></div>
                        <span className="text-xs text-naija-white-muted w-5">{p[skill]}</span>
                      </div>
                    </td>
                  ))}
                  <td className="py-3 px-4"><span className={`text-sm font-bold ${p.overall >= 80 ? 'text-green-400' : p.overall >= 70 ? 'text-blue-400' : 'text-amber-400'}`}>{p.overall}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
