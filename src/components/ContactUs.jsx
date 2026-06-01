import React, { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaExclamationCircle, FaCheckCircle, FaMap } from 'react-icons/fa'

const contactDetails = [
  { icon: <FaPhone />, label: 'Phone', value: '(800) 747-3732', href: 'tel:+18007473732' },
  { icon: <FaEnvelope />, label: 'Email', value: 'hello@pipedreams.com', href: 'mailto:hello@pipedreams.com' },
  { icon: <FaMapMarkerAlt />, label: 'Address', value: '123 Pipeline Ave, New York, NY 10001', href: '#' },
  { icon: <FaClock />, label: 'Hours', value: 'Mon – Sun: 24/7 Available', href: '#' },
]

const services = ['Drain Cleaning', 'Pipe Repair', 'Water Heater', 'Fixture Install', 'Emergency', 'Other']

const ContactUs = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

  return (
    <section id="contact" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-green-600 text-xs font-semibold tracking-widest uppercase mb-2">Contact Us</p>
          <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">Get In Touch With Us</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto">
            Whether it's an emergency or a planned project, we're here and ready to help. Get a free quote within the hour.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Form */}
          <div className="bg-[#f0fdf4] border border-green-100 rounded-2xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <FaCheckCircle className="text-green-500 text-6xl" />
                <h3 className="text-[#0f2e1a] text-xl font-extrabold">Message Sent!</h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  Thanks! We'll get back to you within 60 minutes. For emergencies, call us directly.
                </p>
                <button onClick={() => setSubmitted(false)}
                  className="mt-2 bg-[#0f2e1a] text-white font-bold px-6 py-3 rounded-lg text-sm hover:bg-green-600 transition-colors duration-200">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-[#0f2e1a] font-extrabold text-lg mb-1">Request a Free Quote</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-[#0f2e1a] uppercase tracking-wider">Full Name</label>
                    <input name="name" type="text" placeholder="John Smith" value={form.name} onChange={handleChange} required
                      className="bg-white border border-green-200 focus:border-green-500 focus:outline-none rounded-lg px-4 py-3 text-sm text-[#0f2e1a] placeholder-gray-400 transition-colors" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-[#0f2e1a] uppercase tracking-wider">Phone</label>
                    <input name="phone" type="tel" placeholder="(555) 000-0000" value={form.phone} onChange={handleChange}
                      className="bg-white border border-green-200 focus:border-green-500 focus:outline-none rounded-lg px-4 py-3 text-sm text-[#0f2e1a] placeholder-gray-400 transition-colors" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-[#0f2e1a] uppercase tracking-wider">Email</label>
                  <input name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handleChange} required
                    className="bg-white border border-green-200 focus:border-green-500 focus:outline-none rounded-lg px-4 py-3 text-sm text-[#0f2e1a] placeholder-gray-400 transition-colors" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-[#0f2e1a] uppercase tracking-wider">Service Needed</label>
                  <select name="service" value={form.service} onChange={handleChange}
                    className="bg-white border border-green-200 focus:border-green-500 focus:outline-none rounded-lg px-4 py-3 text-sm text-[#0f2e1a] transition-colors">
                    <option value="">Select a service...</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-[#0f2e1a] uppercase tracking-wider">Message</label>
                  <textarea name="message" placeholder="Describe your issue or project..." value={form.message} onChange={handleChange} rows={4}
                    className="bg-white border border-green-200 focus:border-green-500 focus:outline-none rounded-lg px-4 py-3 text-sm text-[#0f2e1a] placeholder-gray-400 transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="bg-[#0f2e1a] hover:bg-green-600 text-white font-bold py-4 rounded-lg text-sm transition-all duration-200 mt-1">
                  Send Message — It's Free
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactDetails.map((c) => (
                <a key={c.label} href={c.href}
                  className="bg-[#f0fdf4] border border-green-100 hover:border-green-400 rounded-2xl p-5 flex items-start gap-4 no-underline group transition-all duration-200 hover:shadow-md">
                  <span className="text-green-500 text-xl mt-0.5">{c.icon}</span>
                  <div>
                    <p className="text-green-600 text-xs font-bold uppercase tracking-wider mb-0.5">{c.label}</p>
                    <p className="text-[#0f2e1a] text-sm font-semibold group-hover:text-green-600 transition-colors">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Emergency Banner */}
            <div className="bg-[#0f2e1a] rounded-2xl p-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <FaExclamationCircle className="text-green-400 text-3xl shrink-0" />
                <div>
                  <h4 className="text-white font-extrabold text-base">24/7 Emergency Service</h4>
                  <p className="text-green-100/60 text-xs mt-0.5">Burst pipe? Flood? Call us now — we respond in under 60 minutes.</p>
                </div>
              </div>
              <a href="tel:+18007473732"
                className="flex items-center justify-center gap-2 bg-green-400 hover:bg-green-300 text-[#0f2e1a] font-bold py-3 rounded-xl text-sm text-center no-underline transition-colors duration-200">
                <FaPhone /> Call (800) 747-3732
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="bg-[#f0fdf4] border border-green-100 rounded-2xl overflow-hidden h-48 flex items-center justify-center">
              <div className="text-center">
                <FaMap className="text-green-400 text-4xl mx-auto mb-2" />
                <p className="text-green-600 font-semibold text-sm">123 Pipeline Ave</p>
                <p className="text-gray-400 text-xs">New York, NY 10001</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactUs
