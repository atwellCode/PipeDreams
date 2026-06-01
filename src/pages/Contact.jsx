import React from 'react'
import ContactUs from '../components/ContactUs'

const Contact = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0f2e1a] px-6 py-20 text-center">
        <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-3">Get In Touch</p>
        <h1 className="text-white text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-green-100/60 text-sm max-w-xl mx-auto leading-relaxed">
          Ready to fix that leak, book an installation, or get a free quote? We're available 24/7 — just reach out.
        </p>
      </div>
      <ContactUs />
    </div>
  )
}

export default Contact
