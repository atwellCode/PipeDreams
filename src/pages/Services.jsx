import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaShower, FaWrench, FaThermometerHalf, FaHome, FaBuilding, FaSearch,
  FaBolt, FaCheck, FaShieldAlt, FaPhone, FaClock, FaBroom, FaBan,
  FaClipboardList, FaStar, FaTimes, FaArrowRight,
} from 'react-icons/fa'
import { MdPlumbing, MdEmergency } from 'react-icons/md'
import { GiWaterDrop } from 'react-icons/gi'

const services = [
  {
    id: 1, icon: <FaShower />, title: 'Drain Cleaning', slug: 'drain-cleaning',
    category: 'Residential', tagline: 'Fast, thorough drain clearing — no mess, no callbacks.',
    short: 'We clear clogs and blockages from sinks, showers, toilets, and main sewer lines using professional-grade hydro-jetting and auger equipment.',
    details: ['Kitchen sink & garbage disposal clogs', 'Bathroom sink, tub & shower drains', 'Toilet clogs & sewer line blockages', 'Floor drain & storm drain clearing', 'Hydro-jetting for severe buildup', 'Camera inspection to locate root cause'],
    why: "Slow or blocked drains aren't just inconvenient — they're a warning sign. Ignoring them leads to burst pipes, sewage backups, and costly water damage.",
    duration: '1–3 hours', warranty: '90-day clog-free guarantee', price: 'From $149',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2, icon: <FaWrench />, title: 'Pipe Repair & Replacement', slug: 'pipe-repair',
    category: 'Residential & Commercial', tagline: 'Leak-free repairs built to outlast the original.',
    short: 'From pinhole leaks to full re-pipes, we handle copper, PEX, CPVC, and galvanized systems across residential and commercial properties.',
    details: ['Pinhole leak repair', 'Burst pipe emergency repair', 'Full home or commercial re-pipe', 'Galvanized to PEX conversion', 'Pipe rerouting & relocation', 'Water pressure diagnosis & repair'],
    why: 'A single unrepaired leak can waste 10,000 gallons per year and cause $3,000+ in structural damage.',
    duration: '2 hours – 3 days', warranty: '1-year workmanship guarantee', price: 'From $249',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3, icon: <FaThermometerHalf />, title: 'Water Heater Services', slug: 'water-heater',
    category: 'Residential & Commercial', tagline: 'Hot water on demand — installed right the first time.',
    short: 'We install, repair, and replace tank and tankless water heaters from all major brands including Rheem, Bradford White, and AO Smith.',
    details: ['Tank water heater installation & repair', 'Tankless (on-demand) installation', 'Water heater replacement & disposal', 'Anode rod replacement', 'Thermostat & heating element repair', 'Gas line connection & inspection'],
    why: 'An aging water heater uses up to 30% more energy than a new unit. A tankless upgrade can cut costs by 40% while delivering unlimited hot water.',
    duration: '4–8 hours', warranty: 'Manufacturer warranty + 1-year labor', price: 'From $399',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4, icon: <MdPlumbing />, title: 'Fixture Installation', slug: 'fixture-installation',
    category: 'Residential', tagline: 'Precision installation for every fixture in your home.',
    short: 'We install and replace faucets, sinks, toilets, showers, bathtubs, and all plumbing fixtures with manufacturer-spec connections.',
    details: ['Faucet replacement (kitchen, bath, outdoor)', 'Toilet installation & replacement', 'Sink & vanity installation', 'Shower & bathtub fixture install', 'Garbage disposal installation', 'Outdoor hose bib & irrigation hookup'],
    why: 'A poorly installed fixture leaks at the connection point — slowly, invisibly, and expensively. Our technicians use proper supply line sizing and torque to spec.',
    duration: '1–4 hours per fixture', warranty: '1-year installation guarantee', price: 'From $99 per fixture',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5, icon: <FaHome />, title: 'Residential Plumbing', slug: 'residential',
    category: 'Residential', tagline: 'Complete home plumbing from inspection to full renovation.',
    short: 'Full-service residential plumbing for new construction, home renovations, and ongoing maintenance. One team for every plumbing need.',
    details: ['New construction rough-in plumbing', 'Bathroom & kitchen remodel plumbing', 'Annual plumbing inspection & tune-up', 'Sump pump installation & repair', 'Water softener & filtration systems', 'Pressure regulator installation'],
    why: "Having one trusted plumber who knows your home's system saves time, money, and stress. We document every job so future visits are faster.",
    duration: 'Varies by scope', warranty: '1-year workmanship guarantee', price: 'Free quote',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6, icon: <FaBuilding />, title: 'Commercial Plumbing', slug: 'commercial',
    category: 'Commercial', tagline: 'Scalable plumbing solutions for businesses of every size.',
    short: 'NYC DOB-certified commercial plumbing for offices, restaurants, retail, and multi-unit residential — including permit filing and code compliance.',
    details: ['Restaurant & commercial kitchen plumbing', 'Grease trap installation & maintenance', 'Multi-unit residential systems', 'NYC DOB permit filing & inspection', 'Backflow preventer installation', 'Commercial boiler & hydronic systems'],
    why: "Commercial plumbing failures don't just cause damage — they shut businesses down. Our licensed commercial team delivers code-compliant solutions.",
    duration: '1 day – several weeks', warranty: '1-year workmanship guarantee', price: 'Free commercial quote',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7, icon: <MdEmergency />, title: 'Emergency Plumbing', slug: 'emergency',
    category: 'Emergency', tagline: 'Under 60 minutes. Any hour. Any day.',
    short: 'Burst pipes, severe leaks, sewage backups, and no hot water — we respond to plumbing emergencies 24/7, 365 days a year.',
    details: ['Burst & frozen pipe repair', 'Sewage backup & overflow', 'Severe leak containment', 'No hot water emergency', 'Flooding & water extraction', 'Gas line leak response'],
    why: 'Water damage escalates every minute — a burst pipe can release 100 gallons per hour. Our dedicated 24/7 emergency fleet averages a 45-minute response.',
    duration: 'Response in under 60 min', warranty: '90-day emergency repair guarantee', price: 'No emergency surcharge',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8, icon: <FaSearch />, title: 'Camera Inspection', slug: 'camera-inspection',
    category: 'Diagnostic', tagline: "See exactly what's wrong — before spending a dollar on repairs.",
    short: 'HD sewer and drain camera inspections that locate blockages, cracks, root intrusions, and pipe deterioration without any digging.',
    details: ['Sewer line video inspection', 'Drain camera inspection', 'Root intrusion detection', 'Pre-purchase home inspections', 'Pipe condition assessment', 'Digital report with footage'],
    why: "Guessing at underground problems leads to unnecessary excavation and wasted money. Our HD camera system shows you the problem live before you decide on repairs.",
    duration: '1–2 hours', warranty: 'Full digital report provided', price: 'From $199',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
  },
]

const process = [
  { step: '01', title: 'Call or Book Online', desc: "Reach us by phone, form, or live chat — 24/7. We'll confirm your appointment within 15 minutes.", icon: <FaPhone /> },
  { step: '02', title: 'On-Site Assessment', desc: 'A licensed technician arrives on time, inspects the issue, and gives you a fixed-price quote before any work begins.', icon: <FaSearch /> },
  { step: '03', title: 'Expert Repair', desc: "We complete the work using professional-grade materials. You're updated throughout — no surprises.", icon: <FaWrench /> },
  { step: '04', title: 'Quality Check & Cleanup', desc: 'We test every repair under pressure before leaving. Your space is cleaned up — we leave it better than we found it.', icon: <FaCheck /> },
]

const pricingFAQ = [
  { q: 'Are quotes free?', a: 'Yes — all quotes are free and carry no obligation to book.' },
  { q: 'Do you charge for emergency calls?', a: 'No emergency surcharge. Our standard rates apply 24/7, including nights, weekends, and holidays.' },
  { q: 'Are prices fixed or hourly?', a: 'We quote a fixed price before starting. You approve the number — we never bill by the hour unexpectedly.' },
  { q: 'Do you accept insurance claims?', a: 'Yes. We provide full documentation and work directly with most insurance providers for covered repairs.' },
]

const whyReasons = [
  { icon: <FaClock />, title: 'On-Time, Every Time', desc: '30-minute arrival windows. No 4-hour wait blocks. We respect your schedule.' },
  { icon: <FaPhone />, title: 'Real Humans Answer', desc: 'Call us at 2am on Christmas — a live dispatcher picks up within 3 rings.' },
  { icon: <FaBroom />, title: 'Clean Job Sites', desc: 'We use drop cloths, shoe covers, and clean up completely before leaving.' },
]

const pricingCards = [
  { icon: <FaClipboardList />, title: 'Fixed-Price Quotes', desc: 'Every job is priced upfront. No hourly billing, no change orders without your approval.' },
  { icon: <FaBan />, title: 'Zero Emergency Surcharge', desc: 'Midnight burst pipe? Same rate as daytime. No weekend or holiday fees — ever.' },
  { icon: <FaShieldAlt />, title: '1-Year Guarantee', desc: 'All labor is guaranteed for 12 months. If it fails, we return and fix it for free.' },
]

const miniTestimonials = [
  { name: 'Robert Kim', role: 'Property Manager, Queens', text: "PipeDreams handles all 12 of my units. They're the only plumbers I trust to show up on time and not overcharge.", avatar: 'RK', color: 'bg-green-400' },
  { name: 'Sofia Martinez', role: 'Restaurant Owner, Manhattan', text: 'They installed our grease trap and saved us from a health department shutdown. Fast, code-compliant, and reasonably priced.', avatar: 'SM', color: 'bg-emerald-500' },
  { name: 'James Carter', role: 'Homeowner, Brooklyn', text: 'Called at 11pm for a burst pipe. They were at my door in 40 minutes. Fixed by 1am. Absolute lifesavers.', avatar: 'JC', color: 'bg-teal-400' },
]

const Services = () => {
  const [activeService, setActiveService] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)
  const selected = services.find(s => s.id === activeService)

  return (
    <div className="bg-white">

      {/* Hero */}
      <div className="bg-[#0f2e1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%234ade80' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
        />
        <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block bg-green-400/10 border border-green-400/30 text-green-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
              What We Do
            </span>
            <h1 className="text-white font-extrabold leading-tight mb-5" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
              Plumbing Services <span className="text-green-400">Built Around You</span>
            </h1>
            <p className="text-green-100/70 text-base leading-relaxed mb-8">
              From a dripping faucet to a full commercial pipeline — our licensed team handles every plumbing need with speed, transparency, and a guarantee you can count on.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:+18007473732"
                className="flex items-center gap-2 bg-green-400 hover:bg-green-300 text-[#0f2e1a] font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 no-underline">
                <FaPhone /> Call Now — Free Quote
              </a>
              <Link to="/contact"
                className="border-2 border-white/30 hover:border-green-400 text-white hover:text-green-400 font-semibold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 no-underline">
                Book Online
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-10">
            {services.map(s => (
              <button key={s.id} onClick={() => setActiveService(s.id)}
                className="flex items-center gap-2 bg-white/10 hover:bg-green-400 hover:text-[#0f2e1a] text-white border border-white/20 hover:border-green-400 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200">
                <span className="text-base">{s.icon}</span> {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">All Services</p>
          <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">Everything We Offer</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto">Click any service to see full details, what's included, and pricing.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(s => (
            <button key={s.id} onClick={() => setActiveService(s.id)}
              className={`text-left group bg-white border rounded-2xl p-5 transition-all duration-200 hover:shadow-xl hover:-translate-y-1 ${activeService === s.id ? 'border-green-400 shadow-lg shadow-green-100' : 'border-green-100 hover:border-green-300'}`}>
              <div className="w-12 h-12 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600 text-2xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {s.icon}
              </div>
              <span className="text-green-600 text-xs font-bold uppercase tracking-wider">{s.category}</span>
              <h3 className="text-[#0f2e1a] font-bold text-base mt-1 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{s.short}</p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-green-50">
                <span className="text-green-700 font-bold text-xs">{s.price}</span>
                <span className="flex items-center gap-1 text-green-600 text-xs font-bold">Details <FaArrowRight className="text-xs" /></span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="bg-[#f0fdf4] border-y border-green-200 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="relative rounded-3xl overflow-hidden h-80 lg:h-full min-h-80">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-[#0f2e1a]/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                    <span className="text-green-400 text-3xl">{selected.icon}</span>
                    <div>
                      <p className="text-white font-extrabold text-base">{selected.title}</p>
                      <p className="text-green-300 text-xs">{selected.tagline}</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setActiveService(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-[#0f2e1a] transition-all">
                  <FaTimes />
                </button>
              </div>

              <div>
                <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-4">{selected.category}</span>
                <h2 className="text-[#0f2e1a] text-2xl md:text-3xl font-extrabold mb-3">{selected.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{selected.short}</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {[{ icon: <FaClock />, label: selected.duration }, { icon: <FaShieldAlt />, label: selected.warranty }, { icon: <FaClipboardList />, label: selected.price }].map(m => (
                    <div key={m.label} className="flex items-center gap-2 bg-white border border-green-200 rounded-full px-4 py-2">
                      <span className="text-green-500 text-sm">{m.icon}</span>
                      <span className="text-[#0f2e1a] text-xs font-semibold">{m.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mb-6">
                  <h4 className="text-[#0f2e1a] font-extrabold text-sm uppercase tracking-wider mb-3">What's Included</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selected.details.map(d => (
                      <div key={d} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-5 h-5 rounded-full bg-green-100 border border-green-200 text-green-600 flex items-center justify-center shrink-0 mt-0.5"><FaCheck className="text-xs" /></span>
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white border-l-4 border-green-400 rounded-r-2xl p-4 mb-6">
                  <p className="text-green-700 text-xs font-bold uppercase tracking-wider mb-1">Why It Matters</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{selected.why}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link to="/contact"
                    className="bg-[#0f2e1a] hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 no-underline">
                    Book This Service
                  </Link>
                  <a href="tel:+18007473732"
                    className="flex items-center gap-2 border-2 border-green-300 hover:border-green-500 text-[#0f2e1a] font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 no-underline">
                    <FaPhone /> Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">Our Process</p>
            <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">How It Works</h2>
            <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto">Simple, transparent, and stress-free — from your first call to the final check.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-green-100" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((p, i) => (
                <div key={p.step} className="flex flex-col items-center text-center">
                  <div className="relative mb-5">
                    <div className="w-20 h-20 rounded-full bg-[#0f2e1a] border-4 border-green-400 flex items-center justify-center text-green-400 text-2xl">
                      {p.icon}
                    </div>
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-green-400 text-[#0f2e1a] text-xs font-extrabold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-[#0f2e1a] font-extrabold text-base mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="bg-red-600 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <MdEmergency className="text-white text-5xl shrink-0" />
            <div>
              <h3 className="text-white text-xl font-extrabold">Plumbing Emergency Right Now?</h3>
              <p className="text-red-200 text-sm mt-0.5">No surcharges. No waiting. Our emergency crew responds in under 60 minutes — 24/7.</p>
            </div>
          </div>
          <a href="tel:+18007473732"
            className="flex items-center gap-2 bg-white hover:bg-red-50 text-red-600 font-extrabold px-8 py-4 rounded-xl text-base transition-all duration-200 no-underline whitespace-nowrap shrink-0 shadow-lg">
            <FaPhone /> Call (800) 747-3732
          </a>
        </div>
      </div>

      {/* Pricing FAQ */}
      <div className="bg-[#f0fdf4] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">Transparent Pricing</p>
            <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">No Surprises. Ever.</h2>
            <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto">We quote before we start. You approve the price. We do the work. Simple.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            {pricingCards.map(c => (
              <div key={c.title} className="bg-white border border-green-100 rounded-2xl p-6 text-center hover:border-green-400 hover:shadow-md transition-all duration-200">
                <span className="text-green-600 text-4xl flex justify-center mb-3">{c.icon}</span>
                <h4 className="text-[#0f2e1a] font-extrabold text-sm mb-2">{c.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {pricingFAQ.map((faq, i) => (
              <div key={i} className={`border rounded-2xl overflow-hidden transition-all duration-200 ${openFaq === i ? 'border-green-400 shadow-md' : 'border-green-200 hover:border-green-300'}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-[#f0fdf4] transition-colors">
                  <span className="text-[#0f2e1a] font-semibold text-sm pr-4">{faq.q}</span>
                  <span className={`text-green-500 text-xl font-bold shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 bg-[#f0fdf4] border-t border-green-100">
                    <p className="text-gray-600 text-sm leading-relaxed pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Us + Testimonials */}
      <div className="bg-[#0f2e1a] py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-3">Why PipeDreams</p>
            <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-5 leading-tight">
              We Don't Just Fix Pipes. <span className="text-green-400">We Fix Your Day.</span>
            </h2>
            <p className="text-green-100/60 text-sm leading-relaxed mb-8">
              Every plumbing problem is stressful. Our job is to make the whole experience as painless as possible — clear communication, on-time arrivals, honest pricing, and clean work.
            </p>
            <div className="flex flex-col gap-4">
              {whyReasons.map(r => (
                <div key={r.title} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-green-400/10 border border-green-400/20 flex items-center justify-center text-green-400 text-lg shrink-0">
                    {r.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">{r.title}</h4>
                    <p className="text-green-100/50 text-xs leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {miniTestimonials.map(t => (
              <div key={t.name} className="bg-[#1a3d22] border border-[#1a6b3a] hover:border-green-400 rounded-2xl p-5 transition-colors duration-200">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className="text-green-400 text-sm" />)}
                </div>
                <p className="text-green-100/70 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.color} text-[#0f2e1a] text-xs font-extrabold flex items-center justify-center shrink-0`}>{t.avatar}</div>
                  <div>
                    <p className="text-white font-bold text-xs">{t.name}</p>
                    <p className="text-green-100/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-white py-20 px-6 border-t border-green-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-500 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
            Request a free quote online or call us now. We're available 24/7 for emergencies and same-day appointments for everything else.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact"
              className="bg-[#0f2e1a] hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl text-sm transition-all duration-200 no-underline">
              Get a Free Quote
            </Link>
            <a href="tel:+18007473732"
              className="flex items-center gap-2 border-2 border-green-200 hover:border-green-500 text-[#0f2e1a] hover:text-green-600 font-bold px-8 py-4 rounded-xl text-sm transition-all duration-200 no-underline">
              <FaPhone /> Call (800) 747-3732
            </a>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Services
