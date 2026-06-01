import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaCalendarAlt, FaWrench, FaHardHat, FaStar, FaExclamationCircle, FaCheckCircle,
  FaTrophy, FaCommentAlt, FaBolt, FaHandshake, FaGraduationCap, FaLeaf,
  FaBuilding, FaClipboardList, FaMedal, FaMap, FaRocket, FaPhone, FaCheck,
  FaShieldAlt, FaUniversity, FaBan,
} from 'react-icons/fa'

const stats = [
  { number: '15+', label: 'Years in Business', icon: <FaCalendarAlt /> },
  { number: '5,000+', label: 'Projects Completed', icon: <FaWrench /> },
  { number: '30+', label: 'Licensed Plumbers', icon: <FaHardHat /> },
  { number: '4.9★', label: 'Average Rating', icon: <FaStar /> },
  { number: '24/7', label: 'Emergency Service', icon: <FaExclamationCircle /> },
  { number: '100%', label: 'Satisfaction Rate', icon: <FaCheckCircle /> },
]

const values = [
  { icon: <FaTrophy />, title: 'Excellence', desc: 'Every job is completed to the highest professional standard. We never cut corners, never rush a repair, and never leave a site until the work is perfect.' },
  { icon: <FaCommentAlt />, title: 'Transparency', desc: "We give you a fixed quote before we start. No surprise charges, no hidden fees — ever. You know exactly what you're paying before we pick up a single wrench." },
  { icon: <FaBolt />, title: 'Speed', desc: 'Emergency response in under 60 minutes, guaranteed across all five boroughs. Because when a pipe bursts, every minute counts.' },
  { icon: <FaHandshake />, title: 'Integrity', desc: "We treat every home and business like it's our own. Honest assessments, fair pricing, and repairs that actually last." },
  { icon: <FaGraduationCap />, title: 'Expertise', desc: 'Our team holds active NYC master plumber licenses and completes annual training on the latest codes, materials, and techniques.' },
  { icon: <FaLeaf />, title: 'Sustainability', desc: 'We recommend water-efficient fixtures and eco-friendly solutions that cut your utility bills and reduce your environmental footprint.' },
]

const milestones = [
  { year: '2009', title: 'PipeDreams Founded', desc: 'Marcus Green started PipeDreams with a single van, two employees, and a commitment to honest plumbing in Brooklyn. The first month, they completed 14 jobs — all referrals.', icon: <FaWrench /> },
  { year: '2011', title: 'First Commercial Contract', desc: 'Landed our first commercial contract with a chain of three restaurants in Manhattan. This opened the door to commercial plumbing and doubled our revenue within 18 months.', icon: <FaBuilding /> },
  { year: '2013', title: 'Team Expansion', desc: 'Grew from 2 to 12 licensed plumbers and moved into our first dedicated operations office in Brooklyn. Launched our 24/7 emergency hotline.', icon: <FaHardHat /> },
  { year: '2016', title: 'NYC DOB Certified', desc: 'Achieved full NYC Department of Buildings certification for commercial plumbing work, allowing us to file permits and take on large-scale renovation and construction projects.', icon: <FaClipboardList /> },
  { year: '2018', title: 'HomeAdvisor Award', desc: 'Named Best Plumbing Service in NYC by HomeAdvisor — the first of three consecutive years winning this recognition. Customer reviews crossed 1,000 with a 4.9 average.', icon: <FaMedal /> },
  { year: '2021', title: 'New Jersey Expansion', desc: 'Expanded operations into New Jersey, adding a second dispatch hub in Newark to serve residential and commercial clients across Hudson, Bergen, and Essex counties.', icon: <FaMap /> },
  { year: '2024', title: 'Industry Leader', desc: 'Today, PipeDreams operates a fleet of 20 service vehicles, employs 30+ licensed plumbers, and has completed over 5,000 projects with a 100% satisfaction guarantee.', icon: <FaRocket /> },
]

const team = [
  {
    name: 'Marcus Green',
    role: 'Founder & Master Plumber',
    avatar: 'MG',
    bg: 'from-green-500 to-emerald-600',
    exp: '20 years',
    license: 'NYC Master Plumber #MP-4821',
    bio: 'Marcus founded PipeDreams after 8 years working for larger firms where he saw clients being overcharged. His mission: honest plumbing at fair prices.',
  },
  {
    name: 'Tony Rivera',
    role: 'Lead Field Technician',
    avatar: 'TR',
    bg: 'from-emerald-500 to-teal-600',
    exp: '14 years',
    license: 'NYC Licensed Plumber #LP-9204',
    bio: 'Tony leads our residential division and is the go-to technician for complex rerouting and emergency callouts. Known for solving problems others can\'t.',
  },
  {
    name: 'Sandra Lee',
    role: 'Operations Manager',
    avatar: 'SL',
    bg: 'from-teal-500 to-green-600',
    exp: '10 years',
    license: 'PMP Certified',
    bio: 'Sandra keeps every job on schedule and every client informed. She manages dispatch, scheduling, and client communications across all divisions.',
  },
  {
    name: 'Derek Owens',
    role: 'Commercial Division Head',
    avatar: 'DO',
    bg: 'from-green-600 to-emerald-700',
    exp: '16 years',
    license: 'NYC Master Plumber #MP-7731',
    bio: 'Derek oversees all commercial and construction projects. He has filed over 200 DOB permits and managed projects up to $200K in scope.',
  },
  {
    name: 'Priya Nair',
    role: 'Customer Success Lead',
    avatar: 'PN',
    bg: 'from-emerald-400 to-green-500',
    exp: '6 years',
    license: 'BBB Accredited Rep',
    bio: 'Priya handles every post-service follow-up and quality check. Her work is why PipeDreams maintains a 100% satisfaction rate year over year.',
  },
  {
    name: 'James Webb',
    role: 'Senior Plumber',
    avatar: 'JW',
    bg: 'from-teal-400 to-emerald-500',
    exp: '12 years',
    license: 'NYC Licensed Plumber #LP-5512',
    bio: 'James specializes in water heater systems and gas line work. He has completed over 800 heater installations across residential and commercial properties.',
  },
]

const certifications = [
  { name: 'NYC Department of Buildings', detail: 'Certified Master Plumber', icon: <FaUniversity /> },
  { name: 'HomeAdvisor', detail: 'Top Rated & Screened Pro', icon: <FaMedal /> },
  { name: 'BBB Accredited', detail: 'A+ Rating Since 2012', icon: <FaCheckCircle /> },
  { name: 'Angi Super Service', detail: 'Award Winner 2022–2024', icon: <FaStar /> },
  { name: 'PHCC Member', detail: 'Plumbing Contractors Assoc.', icon: <FaWrench /> },
  { name: 'Fully Insured', detail: '$2M General Liability', icon: <FaShieldAlt /> },
]

const faqs = [
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. All our plumbers hold active NYC master or journeyman plumber licenses. We carry $2 million in general liability insurance and workers\' compensation coverage on every job.',
  },
  {
    q: 'How fast can you respond to an emergency?',
    a: 'Our average emergency response time is under 45 minutes across all five NYC boroughs and northern New Jersey. We operate 24 hours a day, 7 days a week, 365 days a year — including holidays.',
  },
  {
    q: 'Do you offer free quotes?',
    a: 'Absolutely. We provide free, no-obligation quotes for all residential and commercial plumbing projects. For emergencies, we give you a full assessment and price before any work begins.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve all five New York City boroughs — Manhattan, Brooklyn, Queens, the Bronx, and Staten Island — plus Hudson, Bergen, and Essex counties in New Jersey.',
  },
  {
    q: 'Do you guarantee your work?',
    a: 'Yes. All labor comes with a 1-year workmanship guarantee. If any issue arises from work we performed within that period, we return and fix it at no charge.',
  },
]

const About = () => {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <div className="relative bg-[#0f2e1a] overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%234ade80' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="inline-block bg-green-400/10 border border-green-400/30 text-green-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
              Our Story
            </span>
            <h1 className="text-white font-extrabold leading-tight mb-5"
              style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
              New York's Most <span className="text-green-400">Trusted</span> Plumbing Team
            </h1>
            <p className="text-green-100/70 text-base leading-relaxed mb-6">
              Founded in 2009 by master plumber Marcus Green, PipeDreams was built on a single belief — that homeowners and businesses deserve honest, fast, and expert plumbing service without the runaround.
            </p>
            <p className="text-green-100/70 text-base leading-relaxed mb-8">
              Fifteen years later, we're New York's go-to plumbing team — 30+ licensed plumbers, a 24/7 emergency fleet, and over 5,000 completed projects across every borough and into New Jersey.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact"
                className="bg-green-400 hover:bg-green-300 text-[#0f2e1a] font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 no-underline">
                Get a Free Quote
              </Link>
              <a href="tel:+18007473732"
                className="border-2 border-white/30 hover:border-green-400 text-white hover:text-green-400 font-semibold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 no-underline">
                📞 (800) 747-3732
              </a>
            </div>
          </div>

          {/* Right — image + floating cards */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden h-96 lg:h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80"
                alt="PipeDreams team at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0f2e1a]/60 to-transparent rounded-3xl" />
            </div>
            {/* Floating stat cards */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center text-xl text-green-600"><FaMedal /></div>
              <div>
                <p className="text-[#0f2e1a] font-extrabold text-sm">HomeAdvisor</p>
                <p className="text-green-600 text-xs">Top Rated 3 Years</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 bg-green-400 rounded-2xl shadow-xl p-4 text-center">
              <p className="text-[#0f2e1a] text-2xl font-extrabold leading-none">15+</p>
              <p className="text-[#0f2e1a] text-xs font-semibold mt-0.5">Years of Trust</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── STATS STRIP ── */}
      <div className="bg-[#f0fdf4] border-y border-green-100 py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <span className="text-green-600 text-3xl flex justify-center mb-2">{s.icon}</span>
              <p className="text-green-600 text-2xl font-extrabold leading-none">{s.number}</p>
              <p className="text-gray-500 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── MISSION ── */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-3">Our Mission</p>
            <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold mb-5 leading-tight">
              Plumbing That Puts <span className="text-green-600">People First</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Our mission is simple: be the plumbing company we always wished existed. One that answers the phone, shows up when promised, explains the problem in plain language, and charges a fair price.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              We measure success not just by jobs completed, but by clients who call us back — and tell their neighbors to do the same. Over 70% of our new work comes from referrals, and that's the number we're most proud of.
            </p>
            <div className="bg-[#f0fdf4] border-l-4 border-green-400 rounded-r-2xl p-5">
              <p className="text-[#0f2e1a] font-semibold text-sm italic leading-relaxed">
                "I didn't start PipeDreams to build the biggest plumbing company in New York. I started it to build the best one."
              </p>
              <p className="text-green-600 text-xs font-bold mt-2">— Marcus Green, Founder</p>
            </div>
          </div>

          {/* Values grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title}
                className="bg-white border border-green-100 hover:border-green-400 rounded-2xl p-5 transition-all duration-200 hover:shadow-lg group">
                <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600 text-lg mb-3 group-hover:scale-110 transition-transform duration-200">
                  {v.icon}
                </div>
                <h4 className="text-[#0f2e1a] font-bold text-sm mb-1.5">{v.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TIMELINE ── */}
      <div className="bg-[#0f2e1a] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-2">Our Journey</p>
            <h2 className="text-white text-3xl md:text-4xl font-extrabold">15 Years in the Making</h2>
            <p className="text-green-100/50 mt-3 text-sm">Every milestone that shaped who we are today.</p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-green-800 lg:-translate-x-px" />

            <div className="flex flex-col gap-10">
              {milestones.map((m, i) => (
                <div key={m.year}
                  className={`relative flex gap-6 lg:gap-0 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>

                  {/* Mobile dot */}
                  <div className="lg:hidden flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-green-400 text-[#0f2e1a] font-extrabold text-xs flex items-center justify-center shrink-0 border-4 border-[#0f2e1a] z-10">
                      {m.icon}
                    </div>
                  </div>

                  {/* Content — desktop left/right */}
                  <div className={`lg:w-5/12 ${i % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12 lg:text-left lg:ml-auto'}`}>
                    <div className="bg-[#1a3d22] border border-[#1a6b3a] hover:border-green-400 rounded-2xl p-5 transition-colors duration-200">
                      <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-1">{m.year}</p>
                      <h4 className="text-white font-bold text-base mb-2">{m.title}</h4>
                      <p className="text-green-100/60 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>

                  {/* Desktop center dot */}
                  <div className="hidden lg:flex lg:w-2/12 justify-center items-start pt-4">
                    <div className="w-12 h-12 rounded-full bg-green-400 text-[#0f2e1a] font-bold text-lg flex items-center justify-center border-4 border-[#0f2e1a] z-10 shrink-0">
                      {m.icon}
                    </div>
                  </div>

                  <div className="hidden lg:block lg:w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── TEAM ── */}
      <div className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">The People</p>
            <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">Meet Our Team</h2>
            <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto">
              Licensed, experienced, and genuinely passionate about getting the job done right.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.name}
                className="group bg-white border border-green-100 hover:border-green-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

                {/* Avatar header */}
                <div className={`bg-linear-to-br ${t.bg} h-40 flex items-center justify-center relative`}>
                  <div className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center text-white text-3xl font-extrabold">
                    {t.avatar}
                  </div>
                  <div className="absolute bottom-3 right-4 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-3 py-1">
                    <p className="text-white text-xs font-semibold">{t.exp} exp.</p>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-[#0f2e1a] font-extrabold text-base">{t.name}</h3>
                  <p className="text-green-600 text-xs font-semibold mb-1">{t.role}</p>
                  <p className="text-gray-400 text-xs mb-3 flex items-center gap-1">
                    <FaClipboardList className="text-green-400" /> {t.license}
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed">{t.bio}</p>
                  <div className="flex gap-0.5 mt-3">
                    {[...Array(5)].map((_, i) => <FaStar key={i} className="text-green-500 text-sm" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CERTIFICATIONS ── */}
      <div className="bg-[#f0fdf4] border-y border-green-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">Credentials</p>
            <h2 className="text-[#0f2e1a] text-2xl md:text-3xl font-extrabold">Licensed, Certified & Accredited</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
              Every certification we hold is a commitment to professionalism, safety, and quality.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {certifications.map((c) => (
              <div key={c.name}
                className="bg-white border border-green-100 hover:border-green-400 rounded-2xl p-5 text-center transition-all duration-200 hover:shadow-md group">
                <span className="text-green-600 text-3xl flex justify-center mb-2 group-hover:scale-110 transition-transform duration-200">{c.icon}</span>
                <p className="text-[#0f2e1a] font-bold text-xs leading-tight">{c.name}</p>
                <p className="text-gray-400 text-xs mt-1">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FAQ ── */}
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">FAQ</p>
          <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">Common Questions</h2>
          <p className="text-gray-500 mt-3 text-sm">Everything you need to know before calling us.</p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                openFaq === i ? 'border-green-400 shadow-md' : 'border-green-100 hover:border-green-300'
              }`}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-[#f0fdf4] transition-colors duration-200"
              >
                <span className="text-[#0f2e1a] font-semibold text-sm pr-4">{faq.q}</span>
                <span className={`text-green-500 text-xl font-bold shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-45' : ''}`}>
                  +
                </span>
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

      {/* ── BOTTOM CTA ── */}
      <div className="bg-[#0f2e1a] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-4">
            Ready to Work With <span className="text-green-400">New York's Best?</span>
          </h2>
          <p className="text-green-100/60 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
            Get a free, no-obligation quote today. Our team is standing by 24/7 — for planned projects and plumbing emergencies alike.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact"
              className="bg-green-400 hover:bg-green-300 text-[#0f2e1a] font-bold px-8 py-4 rounded-xl text-sm transition-all duration-200 no-underline">
              Get a Free Quote
            </Link>
            <a href="tel:+18007473732"
              className="flex items-center gap-2 border-2 border-white/30 hover:border-green-400 text-white hover:text-green-400 font-semibold px-8 py-4 rounded-xl text-sm transition-all duration-200 no-underline">
              <FaPhone /> Call (800) 747-3732
            </a>
          </div>
        </div>
      </div>

    </div>
  )
}

export default About
