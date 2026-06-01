import React from 'react'
import { FaCheck, FaStar, FaClock, FaPhoneAlt, FaExclamationCircle } from 'react-icons/fa'

const trustBadges = [
  { icon: <FaCheck />, label: 'Licensed & Insured' },
  { icon: <FaStar />, label: '4.9 Star Rated' },
  { icon: <FaClock />, label: '24/7 Available' },
]

const stats = [
  { number: '15+', label: 'Years Experience' },
  { number: '5K+', label: 'Happy Clients' },
  { number: '98%', label: 'Same-Day Fix Rate' },
  { number: '24/7', label: 'Emergency Service' },
]

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f2e1a]">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234ade80' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-175 rounded-full bg-green-500 opacity-5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left — Text */}
        <div className="text-center lg:text-left">
          <span className="inline-block bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            Licensed & Insured · 24/7 Emergency Service
          </span>

          <h1 className="text-white font-extrabold leading-tight mb-6"
            style={{ fontSize: 'clamp(36px, 5.5vw, 64px)' }}>
            Your Plumbing Problems,{' '}
            <span className="text-green-400">Our Dream</span>{' '}
            Solutions
          </h1>

          <p className="text-green-100/70 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            Fast, reliable, and affordable plumbing for homes and businesses.
            From burst pipes to full installations — we handle it all.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
            <a href="/contact"
              className="bg-green-400 hover:bg-green-300 text-[#0f2e1a] font-bold px-8 py-4 rounded-lg text-base transition-all duration-200 shadow-lg shadow-green-500/20">
              Get a Free Quote
            </a>
            <a href="/services"
              className="border-2 border-white/30 hover:border-green-400 text-white hover:text-green-400 font-semibold px-8 py-4 rounded-lg text-base transition-all duration-200">
              View Our Services
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2">
                <span className="text-green-400 text-base">{badge.icon}</span>
                <span className="text-green-100/60 text-sm font-medium">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Cards */}
        <div className="flex flex-col gap-5">

          {/* Emergency Banner */}
          <div className="bg-green-400 rounded-2xl p-6 flex items-center gap-4 shadow-xl">
            <FaExclamationCircle className="text-[#0f2e1a] text-4xl shrink-0" />
            <div>
              <p className="text-[#0f2e1a] font-extrabold text-xl leading-tight">Emergency Plumbing?</p>
              <p className="text-[#0f2e1a]/70 text-sm mt-1">We're available right now — call us instantly.</p>
            </div>
            <a href="tel:+18007473732"
              className="ml-auto bg-[#0f2e1a] text-green-400 font-bold px-5 py-3 rounded-xl text-sm whitespace-nowrap hover:bg-[#1a3d22] transition-colors no-underline">
              Call Now
            </a>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats.map((s) => (
              <div key={s.label}
                className="bg-white/5 border border-white/10 hover:border-green-500/40 rounded-2xl p-6 flex flex-col gap-1 transition-colors">
                <span className="text-3xl font-extrabold text-green-400">{s.number}</span>
                <span className="text-green-100/60 text-sm">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Ratings Row */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
            <div className="flex -space-x-2">
              {['bg-green-400', 'bg-emerald-500', 'bg-teal-400', 'bg-green-300'].map((c, i) => (
                <div key={i} className={`w-9 h-9 rounded-full ${c} border-2 border-[#0f2e1a] flex items-center justify-center text-[#0f2e1a] text-xs font-bold`}>
                  {['JD', 'SM', 'RK', 'AL'][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-green-400 text-sm" />
                ))}
              </div>
              <p className="text-green-100/60 text-xs">Trusted by 5,000+ customers</p>
            </div>
            <span className="ml-auto text-green-400 font-bold text-lg">4.9/5</span>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1200 80 960 0 720 40C480 80 240 0 0 40V80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}

export default HeroSection
