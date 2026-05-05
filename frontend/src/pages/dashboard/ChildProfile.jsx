import { useState } from 'react'
import { User, Ruler, Weight, Edit, Save, X } from 'lucide-react'

export default function ChildProfile() {
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'David Adegoke', dob: '2014-03-15', age: 11, gender: 'Male',
    height: '142 cm', weight: '38 kg', position: 'Midfielder', foot: 'Right',
    jersey: '14', coach: 'Coach Nkechi', program: 'Youth Elite (9-12)',
    joined: 'September 2022', medical: 'No known allergies. Asthma inhaler kept with coach.',
  })

  const cardClass = "bg-naija-black-card border border-naija-border rounded-card p-6"
  const labelClass = "block text-xs font-medium text-naija-white-dim mb-1"
  const valueClass = "text-sm font-medium text-white"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Child Profile</h1>
          <p className="text-naija-white-muted text-sm">Manage your child&apos;s information</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="px-4 py-2.5 bg-naija-green text-white text-sm font-medium rounded-pill hover:bg-naija-green-light transition-all flex items-center gap-2">
            <Edit size={16} /> Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => setEditing(false)} className="px-4 py-2.5 border border-naija-border text-naija-white-muted text-sm rounded-pill hover:bg-naija-black-light transition-colors flex items-center gap-2">
              <X size={16} /> Cancel
            </button>
            <button onClick={() => setEditing(false)} className="px-4 py-2.5 bg-naija-green text-white text-sm font-medium rounded-pill hover:bg-naija-green-light transition-all flex items-center gap-2">
              <Save size={16} /> Save
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-naija-black-card border border-naija-border rounded-card p-6 text-center">
          <div className="w-24 h-24 bg-naija-green/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-naija-green/30">
            <User size={40} className="text-naija-green" />
          </div>
          <h2 className="text-xl font-bold text-white">{profile.name}</h2>
          <p className="text-sm text-naija-green font-medium">{profile.program}</p>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 text-xs font-semibold rounded-full border border-green-500/20">
            Active Student
          </div>
          <div className="mt-6 space-y-3 text-left">
            {[{ l: 'Jersey', v: '#' + profile.jersey }, { l: 'Position', v: profile.position }, { l: 'Preferred Foot', v: profile.foot }, { l: 'Joined', v: profile.joined }].map((item, i) => (
              <div key={i} className="flex justify-between text-sm py-2 border-b border-naija-border last:border-0">
                <span className="text-naija-white-dim">{item.l}</span>
                <span className="text-white font-medium">{item.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className={cardClass}>
            <h3 className="font-semibold text-white mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name', key: 'name' },
                { label: 'Date of Birth', key: 'dob', type: 'date' },
                { label: 'Age', key: 'age', readOnly: true },
                { label: 'Gender', key: 'gender', select: true },
              ].map((field) => (
                <div key={field.key}>
                  <label className={labelClass}>{field.label}</label>
                  {editing && !field.readOnly ? (
                    field.select ? (
                      <select value={profile[field.key]} onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })} className="w-full px-3 py-2 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none">
                        <option>Male</option><option>Female</option>
                      </select>
                    ) : (
                      <input type={field.type || 'text'} value={profile[field.key]} onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })} className="w-full px-3 py-2 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none" />
                    )
                  ) : (
                    <p className={valueClass}>{profile[field.key]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={cardClass}>
            <h3 className="font-semibold text-white mb-4">Physical & Football Info</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Height', value: profile.height, icon: Ruler },
                { label: 'Weight', value: profile.weight, icon: Weight },
                { label: 'Position', value: profile.position },
                { label: 'Coach', value: profile.coach },
              ].map((field, i) => (
                <div key={i}>
                  <label className={labelClass}>{field.label}</label>
                  <div className="flex items-center gap-2">
                    {field.icon && <field.icon size={14} className="text-naija-green" />}
                    <p className={valueClass}>{field.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={cardClass}>
            <h3 className="font-semibold text-white mb-4">Medical Information</h3>
            {editing ? (
              <textarea rows={3} value={profile.medical} onChange={(e) => setProfile({ ...profile, medical: e.target.value })} className="w-full px-3 py-2 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 outline-none resize-none" />
            ) : (
              <p className="text-sm text-naija-white-muted">{profile.medical}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
