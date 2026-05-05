import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Trophy, Users, Star, ChevronDown, ChevronUp, CheckCircle2, ArrowRight, Zap, Target, Heart, Shield, Play, Quote } from 'lucide-react'
import AnimatedCounter from '../components/AnimatedCounter'

/* ─── fade-in helper ─── */
const FadeIn = ({ children, delay = 0, className = '', direction = 'up' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const variants = {
    hidden: { opacity: 0, y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0, x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0 },
    visible: { opacity: 1, y: 0, x: 0 }
  }
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={variants} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

/* ─── Hero Section ─── */
function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80" alt="Football stadium" className="w-full h-[130%] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-naija-black/80 via-naija-black/60 to-naija-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-naija-black/70 via-transparent to-naija-black/70" />
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-naija-green/40 rounded-full"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [-20, 20, -20], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 max-w-5xl mx-auto section-padding text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-white mb-8">
            <Trophy size={16} className="text-naija-green" /> tbay Cup 2026
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="heading-display text-white mb-6">
          Building Champions<br />
          <span className="text-naija-green">On & Off</span> The Field
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-lg md:text-xl text-naija-white-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Professional football training for kids ages 5-15. We develop skills, character, and confidence; inspired by Nigerian spirit.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <NavLink to="/register" className="btn-primary flex items-center justify-center gap-2">
            Enroll Now <ArrowRight size={18} />
          </NavLink>
          <NavLink to="/programs" className="btn-outline">
            View Programs
          </NavLink>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center">
          <ChevronDown size={20} className="text-white" />
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Mission Statement ─── */
function MissionSection() {
  return (
    <section className="py-24 md:py-32 bg-naija-black relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-naija-green/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-5xl mx-auto section-padding text-center relative z-10">
        <FadeIn>
          <h2 className="heading-section text-white mb-8">
            We are a <span className="text-naija-green">community-driven</span> football academy built for young players, families, and the love of the game.
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-naija-white-muted text-lg max-w-3xl mx-auto">
            Our mission is to create a competitive, fun, and inclusive environment where every child can discover their potential and develop a lifelong passion for football.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

/* ─── Stats Section ─── */
function StatsSection() {
  const stats = [
    { value: 500, suffix: '+', label: 'Students Trained' },
    { value: 25, suffix: '+', label: 'Professional Coaches' },
    { value: 8, suffix: '+', label: 'Years of Excellence' },
    { value: 50, suffix: '+', label: 'Trophies Won' },
  ]

  return (
    <section className="py-20 bg-naija-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-naija-green/5 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto section-padding">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center p-8 rounded-card bg-naija-black-card border border-naija-border hover:border-naija-green/30 transition-all duration-500 group">
                <div className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-naija-green transition-colors">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-naija-white-muted text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Programs Section ─── */
function ProgramsSection() {
  const programs = [
    { name: 'Junior Stars', ages: 'Ages 5-8', price: '$300', period: 'per term', color: 'from-blue-500/20 to-blue-600/5', desc: 'Fun-based introduction to football fundamentals, coordination, and teamwork.', features: ['Ball control basics', 'Coordination games', 'Team building', 'Mini matches'] },
    { name: 'Youth Elite', ages: 'Ages 9-12', price: '$450', period: 'per term', color: 'from-naija-green/30 to-naija-green/5', desc: 'Technical skill development, tactical awareness, and competitive matches.', features: ['Advanced techniques', 'Tactical training', 'League matches', 'Video analysis'] },
    { name: 'Senior Pros', ages: 'Ages 13-15', price: '$600', period: 'per term', color: 'from-amber-500/20 to-amber-600/5', desc: 'Elite training for aspiring professionals with pathway to pro clubs.', features: ['Pro-level tactics', 'Strength training', 'Club trials', 'Leadership'] },
  ]

  return (
    <section className="py-24 bg-naija-black relative">
      <div className="max-w-6xl mx-auto section-padding">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Our Programs</span>
            <h2 className="heading-section text-white mb-4">Programs For Every <span className="text-naija-green">Age</span></h2>
            <p className="text-naija-white-muted max-w-xl mx-auto">Age-appropriate training designed to maximize potential at every stage of development.</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {programs.map((program, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="group relative bg-gradient-to-b from-naija-black-card to-naija-black-light border border-naija-border rounded-card overflow-hidden hover:border-naija-green/40 transition-all duration-500">
                <div className={`h-2 bg-gradient-to-r ${program.color}`} />
                <div className="p-8">
                  <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-naija-white-muted mb-4">{program.ages}</span>
                  <h3 className="text-2xl font-bold text-white mb-2">{program.name}</h3>
                  <p className="text-naija-white-muted text-sm mb-6 leading-relaxed">{program.desc}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-naija-green">{program.price}</span>
                    <span className="text-naija-white-dim text-sm">{program.period}</span>
                  </div>
                  <ul className="space-y-2 mb-8">
                    {program.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-naija-white-muted">
                        <CheckCircle2 size={14} className="text-naija-green shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <NavLink to="/register" className="block w-full py-3 bg-naija-green text-white text-center font-semibold rounded-pill hover:bg-naija-green-light transition-all hover:shadow-[0_0_30px_rgba(0,135,81,0.3)]">
                    Enroll Now
                  </NavLink>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Why Choose Us ─── */
function WhyChooseSection() {
  const features = [
    { icon: Target, title: 'Professional Coaching', desc: 'Certified coaches with international experience' },
    { icon: Shield, title: 'Safe Environment', desc: 'Modern facilities with child safety protocols' },
    { icon: Users, title: 'Small Groups', desc: 'Personalized attention with limited class sizes' },
    { icon: Heart, title: 'Character Building', desc: 'Developing discipline and teamwork on and off the field' },
  ]

  return (
    <section className="py-24 bg-naija-black-light relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-naija-green/10 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-naija-green/5 rounded-full blur-[100px]" />
      <div className="max-w-6xl mx-auto section-padding relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Why Thunder Bay</span>
            <h2 className="heading-section text-white mb-4">What Makes Us <span className="text-naija-green">Different</span></h2>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group p-8 bg-naija-black-card border border-naija-border rounded-card hover:border-naija-green/40 hover:bg-naija-black-elevated transition-all duration-500 text-center">
                <div className="w-16 h-16 mx-auto mb-5 bg-naija-green/10 rounded-2xl flex items-center justify-center group-hover:bg-naija-green/20 group-hover:scale-110 transition-all duration-500">
                  <feature.icon className="text-naija-green" size={28} />
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-naija-white-muted text-sm">{feature.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonials Section ─── */
function TestimonialsSection() {
  const testimonials = [
    { text: "Thunder Bay gave my son the confidence he needed. The coaches truly care about each child's development both as players and as people.", name: 'Adeola Johnson', role: 'Mother of 2 players' },
    { text: "The facilities are world-class and the training methodology is exceptional. My daughter has improved so much in just one term!", name: 'Emeka Okafor', role: 'Father of Junior Star' },
    { text: "My daughter got scouted by a top club thanks to Thunder Bay. This academy is the real deal — they genuinely care about every child.", name: 'Fatima Bello', role: 'Parent since 2021' },
  ]

  const [current, setCurrent] = useState(0)

  return (
    <section className="py-24 bg-naija-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,135,81,0.08),_transparent_70%)] pointer-events-none" />
      <div className="max-w-5xl mx-auto section-padding relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">Testimonials</span>
            <h2 className="heading-section text-white">What Parents <span className="text-naija-green">Say</span></h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="relative bg-naija-black-card border border-naija-border rounded-card-lg p-8 md:p-12">
            <Quote size={48} className="text-naija-green/20 mb-6" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-xl md:text-2xl text-white leading-relaxed mb-8">"{testimonials[current].text}"</p>
                <div>
                  <p className="text-white font-semibold">{testimonials[current].name}</p>
                  <p className="text-naija-white-muted text-sm">{testimonials[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-naija-border">
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-naija-green w-8' : 'bg-white/20 hover:bg-white/40'}`}
                  />
                ))}
              </div>
              <span className="text-naija-white-dim text-sm">{current + 1} / {testimonials.length}</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ─── FAQ Section ─── */
function FAQSection() {
  const faqs = [
    { q: 'What age groups do you accept?', a: 'We accept children ages 5 to 15, divided into three programs: Junior Stars (5-8), Youth Elite (9-12), and Senior Pros (13-15).' },
    { q: 'How do I register my child?', a: 'Simply click the "Enroll Now" button, fill out the registration form with your child\'s details, and complete the payment to secure their spot.' },
    { q: 'Where are training sessions held?', a: 'All training sessions take place at our facility at 123 Stadium Road, Surulere, Lagos with modern pitches and equipment.' },
    { q: 'What should my child bring?', a: 'Players should come with proper football boots, shin guards, comfortable sportswear, and a water bottle. We provide all training equipment.' },
    { q: 'Are there any tryouts required?', a: 'No tryouts needed! We welcome all skill levels. Our coaches assess each child and place them in the appropriate training group.' },
    { q: 'Can parents watch training sessions?', a: 'Yes! We have a designated viewing area where parents can watch their children train and develop their skills.' },
  ]

  const [open, setOpen] = useState(0)

  return (
    <section className="py-24 bg-naija-black-light relative">
      <div className="max-w-5xl mx-auto section-padding">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-naija-green/10 border border-naija-green/20 rounded-full text-naija-green text-xs font-semibold uppercase tracking-wider mb-4">FAQ</span>
            <h2 className="heading-section text-white mb-4">Got Questions? <span className="text-naija-green">We've Got Answers.</span></h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <FadeIn delay={0.1} className="lg:col-span-2">
            <div className="bg-white rounded-card p-8 lg:sticky lg:top-32">
              <h3 className="text-2xl font-black text-naija-black uppercase mb-2">Still have questions?</h3>
              <p className="text-gray-600 text-sm mb-6">Our team is happy to help with any questions.</p>
              <NavLink to="/contact" className="inline-block px-8 py-3 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-dark transition-colors text-sm">
                Contact Us
              </NavLink>
            </div>
          </FadeIn>

          <div className="lg:col-span-3 space-y-3">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="bg-naija-black-card border border-naija-border rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpen(open === i ? -1 : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="text-white font-medium text-sm pr-4">{faq.q}</span>
                    {open === i ? <ChevronUp size={18} className="text-naija-green shrink-0" /> : <ChevronDown size={18} className="text-naija-white-dim shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <div className="px-5 pb-5 text-naija-white-muted text-sm leading-relaxed">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA Section ─── */
function CTASection() {
  return (
    <section className="py-24 bg-naija-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,135,81,0.15),_transparent_70%)] pointer-events-none" />
      <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
        <FadeIn>
          <div className="w-16 h-16 bg-naija-green/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Zap size={28} className="text-naija-green" />
          </div>
          <h2 className="heading-section text-white mb-6">Ready To Join The <span className="text-naija-green">Academy?</span></h2>
          <p className="text-naija-white-muted text-lg max-w-2xl mx-auto mb-10">
            Give your child the gift of professional football training. Enrollments are open for the upcoming season.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink to="/register" className="btn-primary flex items-center justify-center gap-2">
              Register Your Child <ArrowRight size={18} />
            </NavLink>
            <NavLink to="/contact" className="btn-outline">
              Contact Us
            </NavLink>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <StatsSection />
      <ProgramsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </div>
  )
}
