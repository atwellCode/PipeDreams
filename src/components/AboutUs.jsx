import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaCalendarAlt, FaWrench, FaHardHat, FaStar, FaExclamationCircle, FaCheckCircle,
  FaTrophy, FaCommentAlt, FaBolt, FaHandshake, FaGraduationCap, FaLeaf,
  FaBuilding, FaClipboardList, FaMedal, FaMap, FaRocket, FaPhone, FaArrowRight,
} from 'react-icons/fa'

const stats = [
  { number: '15+', label: 'Years Experience', icon: <FaCalendarAlt /> },
  { number: '5K+', label: 'Projects Done', icon: <FaWrench /> },
  { number: '30+', label: 'Expert Plumbers', icon: <FaHardHat /> },
  { number: '4.9★', label: 'Customer Rating', icon: <FaStar /> },
]

const values = [
  { icon: <FaTrophy />, title: 'Excellence', desc: 'Every job completed to the highest professional standard — no shortcuts, ever.' },
  { icon: <FaCommentAlt />, title: 'Transparency', desc: 'Upfront quotes with zero hidden fees. You know the price before we start.' },
  { icon: <FaBolt />, title: 'Speed', desc: 'Emergency response guaranteed in under 60 minutes across all five boroughs.' },
  { icon: <FaHandshake />, title: 'Integrity', desc: "We treat every home like it's our own — with honesty and deep respect." },
  { icon: <FaGraduationCap />, title: 'Expertise', desc: 'Our team holds active NYC master plumber licenses and completes annual training.' },
  { icon: <FaLeaf />, title: 'Sustainability', desc: 'We recommend water-efficient fixtures that cut bills and reduce your footprint.' },
]

const team = [
  { name: 'Marcus Green', role: 'Founder & Master Plumber', avatar: 'MG', bg: 'from-green-500 to-emerald-600', exp: '20 years', license: 'NYC Master Plumber #MP-4821', bio: 'Marcus founded PipeDreams after 8 years at larger firms where he saw clients being overcharged. His mission: honest plumbing at fair prices.' },
  { name: 'Tony Rivera', role: 'Lead Field Technician', avatar: 'TR', bg: 'from-emerald-500 to-teal-600', exp: '14 years', license: 'NYC Licensed Plumber #LP-9204', bio: "Tony leads our residential division and is the go-to technician for complex rerouting. Known for solving problems others can't." },
  { name: 'Sandra Lee', role: 'Operations Manager', avatar: 'SL', bg: 'from-teal-500 to-green-600', exp: '10 years', license: 'PMP Certified', bio: 'Sandra keeps every job on schedule and every client informed. She manages dispatch, scheduling, and client communications.' },
  { name: 'Derek Owens', role: 'Commercial Division Head', avatar: 'DO', bg: 'from-green-600 to-emerald-700', exp: '16 years', license: 'NYC Master Plumber #MP-7731', bio: 'Derek oversees all commercial and construction projects. He has filed over 200 DOB permits and managed projects up to $200K.' },
]

const milestones = [
  { year: '2009', title: 'PipeDreams Founded', desc: 'Started as a two-man team in Brooklyn with one van and a big vision.', icon: <FaWrench /> },
  { year: '2011', title: 'First Commercial Contract', desc: 'Landed our first commercial contract with a chain of three restaurants in Manhattan.', icon: <FaBuilding /> },
  { year: '2013', title: 'Team Expansion', desc: 'Grew from 2 to 12 licensed plumbers and launched our 24/7 emergency hotline.', icon: <FaHardHat /> },
  { year: '2016', title: 'NYC DOB Certified', desc: 'Achieved full NYC Department of Buildings certification for commercial plumbing work.', icon: <FaClipboardList /> },
  { year: '2018', title: 'HomeAdvisor Award', desc: 'Named Best Plumbing Service in NYC by HomeAdvisor — first of three consecutive years.', icon: <FaMedal /> },
  { year: '2021', title: 'New Jersey Expansion', desc: 'Expanded into New Jersey, adding a second dispatch hub in Newark.', icon: <FaMap /> },
  { year: '2024', title: 'Industry Leader', desc: '5,000+ projects completed across NYC and New Jersey with a 100% satisfaction guarantee.', icon: <FaRocket /> },
]

const AboutUs = () => {
  return (
    <section id="about" className="bg-white overflow-hidden">

      {/* Hero Split */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-0 items-stretch">

        {/* Photo block */}
        <div className="relative rounded-3xl overflow-hidden min-h-130 lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80"
            alt="Professional plumber at work"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a1f10]/90 via-[#0f2e1a]/40 to-transparent" />

          {/* Floating badge — top left */}
          <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 flex items-center gap-3">
            <FaMedal className="text-green-400 text-2xl" />
            <div>
              <p className="text-white text-xs font-bold">HomeAdvisor</p>
              <p className="text-green-300 text-xs">Top Rated 2024</p>
            </div>
          </div>

          {/* Floating badge — top right */}
          <div className="absolute top-6 right-6 bg-green-400 rounded-2xl px-4 py-3 text-center">
            <p className="text-[#0f2e1a] text-xl font-extrabold leading-none">24/7</p>
            <p className="text-[#0f2e1a] text-xs font-semibold">Emergency</p>
          </div>

          {/* Bottom stat strip */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="grid grid-cols-4 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-center">
                  <p className="text-green-400 font-extrabold text-lg leading-none">{s.number}</p>
                  <p className="text-white/70 text-xs mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:pl-14 py-6 flex flex-col justify-center">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-3">About PipeDreams</p>
          <h2 className="text-[#0f2e1a] font-extrabold leading-tight mb-5"
            style={{ fontSize: 'clamp(26px, 3.5vw, 42px)' }}>
            New York's Most Trusted <span className="text-green-600">Plumbing Experts</span> Since 2009
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            PipeDreams was founded when Marcus Green noticed homeowners were being overcharged and underserved. He built a team around one promise: show up on time, fix it right, and charge a fair price.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Today, our 30+ licensed plumbers serve all five New York boroughs and New Jersey — from a leaking faucet at 2am to full commercial pipeline installations.
          </p>

          <ul className="flex flex-col gap-3 mb-8">
            {['Fully licensed, bonded & insured', 'Upfront pricing — no surprise charges', 'Same-day service for most requests', '100% satisfaction guarantee on all work'].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                <span className="w-5 h-5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center text-green-600 text-xs shrink-0">
                  <FaCheckCircle />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <Link to="/about"
              className="flex items-center gap-2 bg-[#0f2e1a] hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 no-underline">
              Our Full Story <FaArrowRight className="text-xs" />
            </Link>
            <a href="tel:+18007473732"
              className="flex items-center gap-2 border-2 border-green-200 hover:border-green-500 text-[#0f2e1a] hover:text-green-700 font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 no-underline">
              <FaPhone /> Call Us Now
            </a>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-[#f0fdf4] py-16 px-6 border-t border-green-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">Why Choose Us</p>
            <h3 className="text-[#0f2e1a] text-2xl md:text-3xl font-extrabold">Our Core Values</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => (
              <div key={v.title} className="bg-white border border-green-100 hover:border-green-400 rounded-2xl p-6 transition-all duration-200 hover:shadow-lg group">
                <div className="w-12 h-12 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600 text-xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  {v.icon}
                </div>
                <h4 className="text-[#0f2e1a] font-bold text-base mb-2">{v.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-[#0f2e1a] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-2">Our Journey</p>
            <h3 className="text-white text-2xl md:text-3xl font-extrabold">How We Got Here</h3>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-green-800 -translate-x-px" />
            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-0 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-5/12 ${i % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12 lg:text-left lg:ml-auto'}`}>
                    <div className="bg-[#1a3d22] border border-[#1a6b3a] hover:border-green-400 rounded-2xl p-5 transition-colors duration-200">
                      <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-1">{m.year}</p>
                      <h4 className="text-white font-bold text-base mb-2">{m.title}</h4>
                      <p className="text-green-100/60 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex lg:w-2/12 justify-center items-start pt-4">
                    <div className="w-12 h-12 rounded-full bg-green-400 text-[#0f2e1a] text-lg flex items-center justify-center border-4 border-[#0f2e1a] z-10 shrink-0">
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

      {/* Team */}
      <div className="bg-white py-16 px-6 border-t border-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-2">The People Behind The Work</p>
            <h3 className="text-[#0f2e1a] text-2xl md:text-3xl font-extrabold">Meet Our Team</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t) => (
              <div key={t.name} className="group bg-white border border-green-100 hover:border-green-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className={`bg-linear-to-br ${t.bg} h-36 flex items-center justify-center relative`}>
                  <div className="w-20 h-20 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center text-white text-2xl font-extrabold">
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

    </section>
  )
}

export default AboutUs
