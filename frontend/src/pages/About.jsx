import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Target, Users, Award, Heart, MapPin, TrendingUp, Star } from 'lucide-react'

const FadeIn = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

export default function About() {
  const values = [
    { icon: Heart, title: 'Passion', desc: 'We instill a genuine love for the beautiful game in every child.' },
    { icon: Target, title: 'Excellence', desc: 'We pursue the highest standards in coaching and facilities.' },
    { icon: Users, title: 'Community', desc: 'We build strong bonds between players, families, and coaches.' },
    { icon: Award, title: 'Integrity', desc: 'We develop character and sportsmanship alongside football skills.' },
  ]

  const team = [
    { name: 'Coach Adegoke', role: 'Head Coach', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
    { name: 'Coach Nkechi', role: 'Youth Development', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
    { name: 'Coach Emeka', role: 'Fitness Coach', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
    { name: 'Coach Amina', role: 'Goalkeeping Coach', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80' },
  ]

  return (
    <div className="min-h-screen bg-naija-black pt-24">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,135,81,0.12),_transparent_70%)]" />
        <div className="max-w-7xl mx-auto section-padding text-center relative z-10">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">About Us</span>
            <h1 className="heading-display text-white mb-4">Building Nigeria&apos;s <span className="text-naija-green">Next Generation</span> of Football Stars</h1>
            <p className="text-naija-white-muted text-lg max-w-2xl mx-auto">Since 2016, we have been nurturing young talents through professional coaching and character development.</p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80" alt="Thunder Bay Academy" className="rounded-card-lg shadow-2xl w-full" />
                <div className="absolute -bottom-6 -right-6 bg-naija-green rounded-card p-6 text-center hidden md:block">
                  <div className="text-4xl font-black text-white">8+</div>
                  <div className="text-white/80 text-xs uppercase">Years Active</div>
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.2}>
              <div>
                <h2 className="heading-section text-white mb-6">Our <span className="text-naija-green">Story</span></h2>
                <p className="text-naija-white-muted mb-4 leading-relaxed">
                  Thunder Bay Football Academy was founded in 2016 with a simple mission: to provide world-class football training to young Nigerians regardless of their background. What started as weekend sessions in a community field has grown into one of Lagos&apos; most respected youth football academies.
                </p>
                <p className="text-naija-white-muted mb-6 leading-relaxed">
                  Over the years, we have trained over 500 children, with several graduates moving on to professional clubs both locally and internationally. Our success is built on a philosophy that combines technical excellence with character development.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[{ val: '500+', label: 'Students' }, { val: '25+', label: 'Coaches' }, { val: '50+', label: 'Trophies' }].map((s, i) => (
                    <div key={i} className="p-4 bg-naija-black-card border border-naija-border rounded-card text-center">
                      <div className="text-2xl font-bold text-naija-green">{s.val}</div>
                      <div className="text-xs text-naija-white-muted mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-naija-black-light">
        <div className="max-w-7xl mx-auto section-padding">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Core Values</span>
              <h2 className="heading-section text-white mb-4">The Principles That <span className="text-naija-green">Guide Us</span></h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-8 bg-naija-black-card border border-naija-border rounded-card text-center hover:border-naija-green/30 transition-all duration-500 group">
                  <div className="w-14 h-14 bg-naija-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-naija-green/20 group-hover:scale-110 transition-all">
                    <value.icon className="text-naija-green" size={24} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-naija-white-muted">{value.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto section-padding">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Our Team</span>
              <h2 className="heading-section text-white mb-4">Meet Our <span className="text-naija-green">Coaches</span></h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-naija-border group-hover:border-naija-green transition-all duration-500">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h3 className="font-semibold text-white">{member.name}</h3>
                  <p className="text-sm text-naija-green">{member.role}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 bg-naija-black-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,135,81,0.1),_transparent_70%)]" />
        <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
          <FadeIn>
            <div className="w-16 h-16 bg-naija-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin size={28} className="text-naija-green" />
            </div>
            <h2 className="heading-section text-white mb-4">Visit Our <span className="text-naija-green">Facility</span></h2>
            <p className="text-naija-white-muted mb-8 max-w-xl mx-auto">
              Located in the heart of Lagos with easy access from all parts of the city. Our facility features two full-size pitches, a gym, and modern changing rooms.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-naija-black-card border border-naija-border rounded-pill">
              <MapPin size={16} className="text-naija-green" />
              <span className="text-naija-white-muted text-sm">123 Stadium Road, Surulere, Lagos, Nigeria</span>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
