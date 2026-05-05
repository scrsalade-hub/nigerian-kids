import { useState } from 'react'
import { Bell, Lock, User, Save, CheckCircle, Settings as SettingsIcon } from 'lucide-react'

export default function Settings() {
  const [saved, setSaved] = useState(false)
  const [settings, setSettings] = useState({
    emailNotifications: true, smsNotifications: false, matchReminders: true,
    paymentReminders: true, newsletter: true, currentPassword: '', newPassword: '', confirmPassword: '',
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-naija-white-muted text-sm">Manage your account preferences and notifications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Bell size={18} className="text-naija-green" /> Notifications
          </h3>
          <div className="space-y-4">
            {[
              { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
              { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Receive updates via text' },
              { key: 'matchReminders', label: 'Match Reminders', desc: 'Get reminded before matches' },
              { key: 'paymentReminders', label: 'Payment Reminders', desc: 'Reminders for fees' },
              { key: 'newsletter', label: 'Monthly Newsletter', desc: 'Academy news and events' },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="text-xs text-naija-white-dim">{item.desc}</p>
                </div>
                <input type="checkbox" checked={settings[item.key]} onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                  className="w-5 h-5 text-naija-green border-naija-border rounded bg-naija-black-light focus:ring-naija-green" />
              </label>
            ))}
          </div>
        </div>

        <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Lock size={18} className="text-naija-green" /> Change Password
          </h3>
          <div className="space-y-4">
            {[
              { key: 'currentPassword', label: 'Current Password', placeholder: 'Enter current password' },
              { key: 'newPassword', label: 'New Password', placeholder: 'Enter new password' },
              { key: 'confirmPassword', label: 'Confirm Password', placeholder: 'Confirm new password' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-naija-white-muted mb-1">{field.label}</label>
                <input type="password" value={settings[field.key]} onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                  className="w-full px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none placeholder:text-naija-white-dim" placeholder={field.placeholder} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {saved && (
          <div className="flex items-center gap-2 text-naija-green text-sm">
            <CheckCircle size={16} /> Settings saved!
          </div>
        )}
        <button onClick={handleSave} className="ml-auto px-6 py-3 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all flex items-center gap-2">
          <Save size={18} /> Save Changes
        </button>
      </div>
    </div>
  )
}
