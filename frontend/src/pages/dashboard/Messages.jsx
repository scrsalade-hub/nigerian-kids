import { useState } from 'react'
import { Send, MessageSquare } from 'lucide-react'

export default function Messages() {
  const [messages, setMessages] = useState([
    { id: 1, from: 'Coach Nkechi', role: 'Head Coach', text: 'David had an excellent session today. His passing accuracy has improved significantly!', time: 'Today, 2:30 PM', self: false },
    { id: 2, from: 'You', role: 'Parent', text: 'Thank you for the feedback! We have been practicing at home too.', time: 'Today, 3:15 PM', self: true },
    { id: 3, from: 'Admin', role: 'Academy', text: 'Reminder: Term fees are due by April 30th.', time: 'Yesterday, 9:00 AM', self: false },
    { id: 4, from: 'Coach Emeka', role: 'Fitness Coach', text: 'David\'s fitness test results are in. He scored 82/100!', time: 'Apr 20, 10:00 AM', self: false },
  ])
  const [newMessage, setNewMessage] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    setMessages([...messages, { id: messages.length + 1, from: 'You', role: 'Parent', text: newMessage, time: 'Just now', self: true }])
    setNewMessage('')
  }

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)]">
      <div>
        <h1 className="text-2xl font-bold text-white">Messages</h1>
        <p className="text-naija-white-muted text-sm">Communicate with coaches and staff</p>
      </div>

      <div className="bg-naija-black-card border border-naija-border rounded-card flex flex-col h-full max-h-[600px]">
        <div className="p-4 border-b border-naija-border flex items-center gap-3">
          <div className="w-10 h-10 bg-naija-green/10 rounded-full flex items-center justify-center">
            <MessageSquare size={18} className="text-naija-green" />
          </div>
          <div>
            <p className="font-semibold text-white text-sm">Academy Chat</p>
            <p className="text-xs text-naija-green flex items-center gap-1"><span className="w-1.5 h-1.5 bg-naija-green rounded-full" /> Active</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.self ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.self ? 'bg-naija-green text-white' : 'bg-naija-black-light text-naija-white-muted border border-naija-border'
              }`}>
                {msg.from.charAt(0)}
              </div>
              <div className={`max-w-[75%] p-3 rounded-xl text-sm ${
                msg.self ? 'bg-naija-green text-white rounded-tr-none' : 'bg-naija-black-light text-naija-white-muted rounded-tl-none border border-naija-border'
              }`}>
                <p className="font-semibold text-xs mb-1 opacity-80">{msg.from} · {msg.role}</p>
                <p className="text-white">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.self ? 'text-naija-green-light' : 'text-naija-white-dim'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-naija-border flex gap-3">
          <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Type your message..."
            className="flex-1 px-4 py-2.5 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none placeholder:text-naija-white-dim" />
          <button type="submit" className="px-4 py-2.5 bg-naija-green text-white rounded-xl hover:bg-naija-green-light transition-colors">
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  )
}
