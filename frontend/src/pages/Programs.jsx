import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Trophy, Check, ArrowRight, Star, Clock, Users, Shield, Award, Target } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedCounter from '../components/AnimatedCounter'

const FadeIn = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

export default function Programs() {
  const [selected, setSelected] = useState(null)

  const programs = [
    {
      id: 1, name: 'Junior Stars', ages: '5 - 8 years', price: '$300', period: 'per term',
      color: 'from-blue-500/30 to-blue-600/10', border: 'border-blue-500/30', badge: 'bg-blue-500/10 text-blue-400',
      image: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=800&q=80',
      desc: 'A fun-based introduction to football for young children. Focuses on basic coordination, ball control, and social skills through play.',
      schedule: 'Saturdays & Sundays, 9:00 AM - 11:00 AM',
      features: ['Fundamental ball control', 'Coordination games', 'Teamwork exercises', 'Fun mini-matches', 'Character building', 'Certified child coaches'],
    },
    {
      id: 2, name: 'Youth Elite', ages: '9 - 12 years', price: '$450', period: 'per term',
      color: 'from-naija-green/40 to-naija-green/10', border: 'border-naija-green/40', badge: 'bg-naija-green/10 text-naija-green',
      image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
      desc: 'Technical skill development with tactical awareness. Players participate in structured training and competitive matches.',
      schedule: 'Tuesdays, Thursdays & Saturdays, 4:00 PM - 6:30 PM',
      features: ['Advanced ball mastery', 'Passing & movement', 'Tactical understanding', 'Competitive league matches', 'Video analysis', 'Fitness & agility training'],
    },
    {
      id: 3, name: 'Senior Pros', ages: '13 - 15 years', price: '$600', period: 'per term',
      color: 'from-amber-500/30 to-amber-600/10', border: 'border-amber-500/30', badge: 'bg-amber-500/10 text-amber-400',
      image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80',
      desc: 'Elite-level training for aspiring professionals. Strength conditioning, advanced tactics, and pathways to clubs.',
      schedule: 'Mondays, Wednesdays & Fridays, 4:30 PM - 7:00 PM',
      features: ['Pro-level tactical training', 'Strength & conditioning', 'Scouting showcases', 'Professional club trials', 'Nutrition & recovery', 'Leadership development'],
    },
  ]

  const additionalServices = [
    { icon: Star, title: 'Private Coaching', desc: 'One-on-one sessions with senior coaches' },
    { icon: Shield, title: 'Goalkeeper Academy', desc: 'Specialized training for aspiring keepers' },
    { icon: Clock, title: 'Holiday Camps', desc: 'Intensive training during school breaks' },
    { icon: Users, title: 'Parents Workshops', desc: 'Learn to support your child\'s development' },
  ]

  return (
    <div className="min-h-screen bg-naija-black pt-24">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,135,81,0.12),_transparent_70%)]" />
        <div className="max-w-7xl mx-auto section-padding text-center relative z-10">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Programs</span>
            <h1 className="heading-display text-white mb-4">Our <span className="text-naija-green">Programs</span></h1>
            <p className="text-naija-white-muted text-lg max-w-2xl mx-auto">Age-appropriate training programs designed to develop skills, character, and a love for the game.</p>
          </FadeIn>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {programs.map((program, i) => (
              <FadeIn key={program.id} delay={i * 0.15}>
                <div className={`group bg-naija-black-card border ${program.border} rounded-card overflow-hidden hover:border-opacity-100 transition-all duration-500`}>
                  <div className="h-52 overflow-hidden relative">
                    <img src={program.image} alt={program.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-naija-black-card to-transparent" />
                  </div>
                  <div className="p-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${program.badge}`}>{program.ages}</span>
                    <h3 className="text-2xl font-bold text-white mb-2">{program.name}</h3>
                    <p className="text-naija-white-muted text-sm mb-4">{program.desc}</p>
                    <div className="flex items-center gap-2 text-sm text-naija-white-dim mb-4">
                      <Clock size={14} className="text-naija-green" />
                      {program.schedule}
                    </div>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl font-bold text-naija-green">{program.price}</span>
                      <span className="text-naija-white-dim text-sm">{program.period}</span>
                    </div>
                    <button onClick={() => setSelected(selected === program.id ? null : program.id)} className="w-full py-2.5 text-sm font-medium text-naija-green border border-naija-green/30 rounded-pill hover:bg-naija-green/10 transition-colors mb-3">
                      {selected === program.id ? 'Hide Details' : 'View Details'}
                    </button>
                    {selected === program.id && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-4 pt-4 border-t border-naija-border">
                        <h4 className="font-semibold text-white text-sm mb-3">Program Features</h4>
                        <ul className="space-y-2">
                          {program.features.map((f, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-naija-white-muted">
                              <Check size={14} className="text-naija-green mt-0.5 shrink-0" /> {f}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                    <NavLink to="/register" className="block w-full py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-naija-green to-naija-green-dark rounded-pill hover:shadow-[0_0_30px_rgba(0,135,81,0.3)] transition-all text-center mt-3">
                      Enroll Now <ArrowRight size={14} className="inline ml-1" />
                    </NavLink>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-naija-black-light">
        <div className="max-w-7xl mx-auto section-padding">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="heading-section text-white mb-4">Additional <span className="text-naija-green">Services</span></h2>
              <p className="text-naija-white-muted">Specialized programs to complement your child&apos;s development</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-6 bg-naija-black-card border border-naija-border rounded-card text-center hover:border-naija-green/30 transition-all duration-500 group">
                  <div className="w-14 h-14 bg-naija-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-naija-green/20 group-hover:scale-110 transition-all">
                    <service.icon className="text-naija-green" size={24} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-naija-white-muted">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
