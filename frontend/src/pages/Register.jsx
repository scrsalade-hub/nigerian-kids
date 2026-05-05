import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Trophy, Check, ArrowRight, User, Phone, Mail, Lock, Calendar, MapPin } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const FadeIn = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

export default function Register() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    parentName: '', parentEmail: '', parentPhone: '', parentAddress: '',
    childName: '', childDob: '', childGender: 'male', program: 'junior',
    emergencyContact: '', emergencyPhone: '', password: '', confirmPassword: '',
  })
  const [agreed, setAgreed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/login')
  }

  const programs = [
    { value: 'junior', label: 'Junior Stars (5-8 years)', price: '₦30,000/term' },
    { value: 'youth', label: 'Youth Elite (9-12 years)', price: '₦45,000/term' },
    { value: 'senior', label: 'Senior Pros (13-15 years)', price: '₦60,000/term' },
  ]

  const inputClass = "w-full px-4 py-3 bg-naija-black-light border border-naija-border rounded-xl text-white text-sm focus:ring-2 focus:ring-naija-green/50 focus:border-naija-green outline-none transition-all placeholder:text-naija-white-dim"
  const labelClass = "block text-sm font-medium text-naija-white-muted mb-1"

  return (
    <div className="min-h-screen bg-naija-black pt-24 pb-16">
      <div className="max-w-2xl mx-auto section-padding">
        <FadeIn>
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-naija-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trophy className="text-naija-green" size={28} />
            </div>
            <h1 className="heading-section text-white mb-2">Register Your <span className="text-naija-green">Child</span></h1>
            <p className="text-naija-white-muted">Fill in the details below to enroll in Thunder Bay Academy</p>
          </div>
        </FadeIn>

        {/* Progress */}
        <FadeIn delay={0.1}>
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                  s <= step ? 'bg-naija-green text-white' : 'bg-naija-black-card border border-naija-border text-naija-white-dim'
                }`}>
                  {s < step ? <Check size={18} /> : s}
                </div>
                {s < 3 && <div className={`w-16 h-1 mx-2 rounded-full ${s < step ? 'bg-naija-green' : 'bg-naija-border'}`} />}
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="bg-naija-black-card border border-naija-border rounded-card-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 && (
                <>
                  <h2 className="text-xl font-semibold text-white mb-4">Parent/Guardian Information</h2>
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input type="text" required value={formData.parentName} onChange={(e) => setFormData({ ...formData, parentName: e.target.value })} className={inputClass} placeholder="Enter your full name" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Email</label>
                      <input type="email" required value={formData.parentEmail} onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })} className={inputClass} placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number</label>
                      <input type="tel" required value={formData.parentPhone} onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })} className={inputClass} placeholder="+234..." />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Home Address</label>
                    <textarea required rows={2} value={formData.parentAddress} onChange={(e) => setFormData({ ...formData, parentAddress: e.target.value })} className={`${inputClass} resize-none`} placeholder="Enter your address" />
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="w-full py-3.5 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all flex items-center justify-center gap-2">
                    Next Step <ArrowRight size={18} />
                  </button>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-xl font-semibold text-white mb-4">Child Information</h2>
                  <div>
                    <label className={labelClass}>Child&apos;s Full Name</label>
                    <input type="text" required value={formData.childName} onChange={(e) => setFormData({ ...formData, childName: e.target.value })} className={inputClass} placeholder="Enter child's full name" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Date of Birth</label>
                      <input type="date" required value={formData.childDob} onChange={(e) => setFormData({ ...formData, childDob: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Gender</label>
                      <select value={formData.childGender} onChange={(e) => setFormData({ ...formData, childGender: e.target.value })} className={inputClass}>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Select Program</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {programs.map((prog) => (
                        <label key={prog.value} className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                          formData.program === prog.value ? 'border-naija-green bg-naija-green/10' : 'border-naija-border hover:border-naija-white-dim'
                        }`}>
                          <input type="radio" name="program" value={prog.value} checked={formData.program === prog.value} onChange={(e) => setFormData({ ...formData, program: e.target.value })} className="sr-only" />
                          <p className="font-semibold text-white text-sm">{prog.label}</p>
                          <p className="text-naija-green font-bold mt-1 text-sm">{prog.price}</p>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 border border-naija-border text-naija-white-muted font-semibold rounded-pill hover:bg-naija-black-light transition-colors">Back</button>
                    <button type="button" onClick={() => setStep(3)} className="flex-1 py-3 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all flex items-center justify-center gap-2">
                      Next Step <ArrowRight size={18} />
                    </button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="text-xl font-semibold text-white mb-4">Account & Agreement</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Password</label>
                      <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className={inputClass} placeholder="Create password" />
                    </div>
                    <div>
                      <label className={labelClass}>Confirm Password</label>
                      <input type="password" required value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} className={inputClass} placeholder="Confirm password" />
                    </div>
                  </div>
                  <div className="p-4 bg-naija-black-light rounded-xl border border-naija-border text-sm text-naija-white-muted max-h-32 overflow-y-auto">
                    <p className="font-semibold text-white mb-2">Terms & Conditions</p>
                    <ul className="list-disc pl-4 space-y-1 text-xs">
                      <li>Fees are non-refundable after the first week of the term.</li>
                      <li>Parents must provide accurate medical information.</li>
                      <li>The academy is not liable for injuries during normal training.</li>
                      <li>Children must attend training with proper kit and footwear.</li>
                      <li>The academy reserves the right to dismiss for misconduct.</li>
                    </ul>
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 w-4 h-4 text-naija-green border-naija-border rounded bg-naija-black-light focus:ring-naija-green" />
                    <span className="text-sm text-naija-white-muted">I agree to the terms and conditions and confirm that all information provided is accurate.</span>
                  </label>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 border border-naija-border text-naija-white-muted font-semibold rounded-pill hover:bg-naija-black-light transition-colors">Back</button>
                    <button type="submit" disabled={!agreed} className="flex-1 py-3 bg-naija-green text-white font-semibold rounded-pill hover:bg-naija-green-light transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                      Complete Registration
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </FadeIn>

        <p className="text-center mt-6 text-sm text-naija-white-dim">
          Already have an account?{' '}
          <NavLink to="/login" className="text-naija-green font-medium hover:text-naija-green-light transition-colors">Login here</NavLink>
        </p>
      </div>
    </div>
  )
}
