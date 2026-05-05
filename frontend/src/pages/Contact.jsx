import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare } from 'lucide-react'

const FadeIn = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' })
  }

  const infoCards = [
    { icon: Phone, title: 'Phone', lines: ['+234 803 123 4567', '+234 805 987 6543'] },
    { icon: Mail, title: 'Email', lines: ['info@thunderbayacademy.ca', 'admin@thunderbayacademy.ca'] },
    { icon: MapPin, title: 'Address', lines: ['123 Stadium Road', 'Thunder Bay, ON, Canada'] },
    { icon: Clock, title: 'Office Hours', lines: ['Mon - Fri: 8:00 AM - 5:00 PM', 'Sat: 9:00 AM - 2:00 PM'] },
  ]

  return (
    <div className="min-h-screen bg-naija-black pt-24">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,135,81,0.12),_transparent_70%)]" />
        <div className="max-w-7xl mx-auto section-padding text-center relative z-10">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Contact</span>
            <h1 className="heading-display text-white mb-4">Get In <span className="text-naija-green">Touch</span></h1>
            <p className="text-naija-white-muted text-lg max-w-2xl mx-auto">We would love to hear from you. Reach out for inquiries, enrollment questions, or just to say hello.</p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <FadeIn>
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {infoCards.map((card, i) => (
                    <div key={i} className="p-5 bg-naija-black-card border border-naija-border rounded-card hover:border-naija-green/30 transition-all">
                      <div className="w-10 h-10 bg-naija-green/10 rounded-xl flex items-center justify-center mb-3">
                        <card.icon className="text-naija-green" size={18} />
                      </div>
                      <h3 className="font-semibold text-white text-sm mb-2">{card.title}</h3>
                      {card.lines.map((line, j) => (
                        <p key={j} className="text-sm text-naija-white-muted">{line}</p>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="rounded-card overflow-hidden h-64 bg-naija-black-card border border-naija-border">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.5747897546366!2d3.3489!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzEnMjcuOCJOIDPCsDIwJzU2LjAiRQ!5e0!3m2!1sen!2sng!4v1600000000000"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Location" />
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.2}>
              <div className="bg-naija-black-card border border-naija-border rounded-card-lg p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-naija-green/10 rounded-xl flex items-center justify-center">
                    <MessageSquare size={18} className="text-naija-green" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Send a Message</h2>
                </div>
                {submitted ? (
                  <div className="p-8 bg-naija-green/10 rounded-2xl border border-naija-green/20 text-center">
                    <CheckCircle className="mx-auto mb-4 text-naija-green" size={48} />
                    <h3 className="text-lg font-semibold text-white mb-2">Message Sent!</h3>
                    <p className="text-naija-white-muted text-sm">Thank you for reaching out. We will get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-naija-white-muted mb-1">Full Name</label>
                      <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all placeholder:text-naija-white-dim" placeholder="Your full name" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-naija-white-muted mb-1">Email</label>
                        <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all placeholder:text-naija-white-dim" placeholder="your@email.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-naija-white-muted mb-1">Phone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all placeholder:text-naija-white-dim" placeholder="+1..." />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-naija-white-muted mb-1">Subject</label>
                      <select value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all">
                        <option>General Inquiry</option>
                        <option>Enrollment Question</option>
                        <option>Program Information</option>
                        <option>Partnership</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-naija-white-muted mb-1">Message</label>
                      <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all resize-none placeholder:text-naija-white-dim" placeholder="How can we help you?" />
                    </div>
                    <button type="submit" className="w-full py-3.5 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all hover:shadow-[0_0_30px_rgba(0,135,81,0.3)] flex items-center justify-center gap-2">
                      <Send size={16} /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  )
}
