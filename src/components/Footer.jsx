import React from 'react'
import { Link } from 'react-router-dom'
import { GiPipes } from 'react-icons/gi'
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock,
  FaChevronRight, FaFacebook, FaInstagram, FaYoutube,
} from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

const services = [
  'Drain Cleaning',
  'Pipe Repair & Replacement',
  'Water Heater Services',
  'Fixture Installation',
  'Residential Plumbing',
  'Commercial Plumbing',
]

const socials = [
  { label: 'Facebook', href: '#', icon: <FaFacebook className="w-4 h-4" /> },
  { label: 'Instagram', href: '#', icon: <FaInstagram className="w-4 h-4" /> },
  { label: 'Twitter / X', href: '#', icon: <FaXTwitter className="w-4 h-4" /> },
  { label: 'YouTube', href: '#', icon: <FaYoutube className="w-4 h-4" /> },
]

const contactItems = [
  { icon: <FaMapMarkerAlt />, label: 'Address', value: '123 Pipeline Ave, New York, NY 10001', href: '#' },
  { icon: <FaPhone />, label: 'Phone', value: '(800) 747-3732', href: 'tel:+18007473732', isLink: true },
  { icon: <FaEnvelope />, label: 'Email', value: 'hello@pipedreams.com', href: 'mailto:hello@pipedreams.com', isLink: true },
  { icon: <FaClock />, label: 'Hours', value: 'Mon – Sun: 24/7 Available', href: '#' },
]

const Footer = () => {
  return (
    <footer className="bg-[#0a1f10] text-green-100 border-t-2 border-[#1a6b3a]">

      {/* Top CTA Banner */}
      <div className="bg-[#1a6b3a] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h3 className="text-white text-xl font-extrabold">Need Emergency Plumbing Right Now?</h3>
            <p className="text-green-200 text-sm mt-1">We're available 24/7 — call us and we'll be there fast.</p>
          </div>
          <a
            href="tel:+18007473732"
            className="flex items-center gap-2 bg-green-400 hover:bg-white text-[#0f2e1a] font-bold px-7 py-3 rounded-lg text-sm transition-all duration-200 no-underline whitespace-nowrap shrink-0"
          >
            <FaPhone /> Call Now: (800) 747-3732
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <GiPipes className="text-green-400 text-2xl" />
            <span className="text-white text-xl font-bold tracking-tight">
              Pipe<span className="text-green-400">Dreams</span>
            </span>
          </Link>
          <p className="text-green-100/60 text-sm leading-relaxed">
            Licensed and insured plumbing professionals serving homes and businesses with fast, reliable, and affordable service since 2009.
          </p>
          <div className="flex gap-3 mt-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-[#1a3d22] hover:bg-green-400 text-white hover:text-[#0f2e1a] flex items-center justify-center transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.href}
                  className="text-green-100/60 hover:text-green-400 text-sm no-underline transition-colors duration-200 flex items-center gap-2"
                >
                  <FaChevronRight className="text-white text-xs" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Services */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Our Services</h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            {services.map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="text-green-100/60 hover:text-green-400 text-sm no-underline transition-colors duration-200 flex items-center gap-2"
                >
                  <FaChevronRight className="text-white text-xs" />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contact Info */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Contact Us</h4>
          <ul className="list-none p-0 m-0 flex flex-col gap-4">
            {contactItems.map((c) => (
              <li key={c.label} className="flex items-start gap-3">
                <span className="text-white text-base mt-0.5">{c.icon}</span>
                <div>
                  <p className="text-green-100/40 text-xs uppercase tracking-wider mb-0.5">{c.label}</p>
                  {c.isLink ? (
                    <a href={c.href} className="text-green-100/80 text-sm no-underline hover:text-green-400 transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-green-100/80 text-sm">{c.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1a3d22] py-5 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-green-100/40 text-xs">
            © {new Date().getFullYear()} <span className="text-green-400 font-semibold">PipeDreams</span>. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a key={item} href="#" className="text-green-100/40 hover:text-green-400 text-xs no-underline transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer
