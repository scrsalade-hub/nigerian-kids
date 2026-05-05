import { BarChart3, Award, Star, Target } from 'lucide-react'

export default function Performance() {
  const skills = [
    { name: 'Dribbling', score: 78, color: 'bg-blue-500' },
    { name: 'Passing', score: 85, color: 'bg-green-500' },
    { name: 'Shooting', score: 72, color: 'bg-amber-500' },
    { name: 'Defending', score: 68, color: 'bg-red-500' },
    { name: 'Speed', score: 80, color: 'bg-purple-500' },
    { name: 'Stamina', score: 75, color: 'bg-cyan-500' },
  ]

  const assessments = [
    { date: 'Apr 20, 2026', type: 'Fitness Test', score: '82/100', status: 'Good' },
    { date: 'Mar 15, 2026', type: 'Technical Skills', score: '78/100', status: 'Improving' },
    { date: 'Feb 10, 2026', type: 'Match Performance', score: '85/100', status: 'Excellent' },
    { date: 'Jan 05, 2026', type: 'Fitness Test', score: '76/100', status: 'Average' },
  ]

  const achievements = [
    { icon: Award, title: 'Most Improved Player', date: 'March 2026', desc: 'Significant progress in technical skills' },
    { icon: Star, title: 'Team Player Award', date: 'December 2025', desc: 'Outstanding teamwork and sportsmanship' },
    { icon: Target, title: 'Top Scorer', date: 'November 2025', desc: '8 goals in 6 matches during the term' },
  ]

  const cardClass = "bg-naija-black-card border border-naija-border rounded-card p-6"
  const statusColors = { Excellent: 'bg-green-500/10 text-green-400', Good: 'bg-blue-500/10 text-blue-400', Improving: 'bg-amber-500/10 text-amber-400', Average: 'bg-naija-white-dim/10 text-naija-white-dim' }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Performance</h1>
        <p className="text-naija-white-muted text-sm">Track your child&apos;s skills and achievements</p>
      </div>

      <div className={cardClass}>
        <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
          <BarChart3 size={18} className="text-naija-green" /> Skill Assessment
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-naija-white-muted">{skill.name}</span>
                <span className="text-sm font-bold text-white">{skill.score}%</span>
              </div>
              <div className="w-full h-2.5 bg-naija-black-light rounded-full overflow-hidden">
                <div className={`h-full ${skill.color} rounded-full transition-all`} style={{ width: `${skill.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClass}>
          <h3 className="font-semibold text-white mb-4">Assessment History</h3>
          <div className="space-y-3">
            {assessments.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-naija-black-light rounded-xl border border-naija-border">
                <div>
                  <p className="text-sm font-medium text-white">{item.type}</p>
                  <p className="text-xs text-naija-white-dim">{item.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{item.score}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[item.status]}`}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={cardClass}>
          <h3 className="font-semibold text-white mb-4">Achievements</h3>
          <div className="space-y-4">
            {achievements.map((ach, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-naija-green/5 rounded-xl border border-naija-green/10">
                <div className="w-10 h-10 bg-naija-green/10 rounded-xl flex items-center justify-center shrink-0">
                  <ach.icon className="text-naija-green" size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{ach.title}</p>
                  <p className="text-xs text-naija-white-dim mb-1">{ach.date}</p>
                  <p className="text-xs text-naija-white-muted">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
