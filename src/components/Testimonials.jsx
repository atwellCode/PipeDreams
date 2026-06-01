import React, { useState } from 'react'
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const testimonials = [
  { name: 'James Carter', role: 'Homeowner, Brooklyn NY', avatar: 'JC', rating: 5, text: 'PipeDreams saved us on a Sunday night when our main pipe burst. They arrived within 45 minutes and had everything fixed before midnight. Absolutely outstanding service — will never call anyone else.', color: 'bg-green-400' },
  { name: 'Sofia Martinez', role: 'Restaurant Owner, Manhattan', avatar: 'SM', rating: 5, text: 'We had a major drain blockage in our restaurant kitchen during peak hours. PipeDreams came immediately and cleared it without disrupting our business. Professional, fast, and reasonably priced.', color: 'bg-emerald-500' },
  { name: 'Robert Kim', role: 'Property Manager, Queens NY', avatar: 'RK', rating: 5, text: 'I manage 12 residential units and PipeDreams handles all our plumbing needs. Their team is always punctual, transparent about pricing, and the quality of work is consistently excellent.', color: 'bg-teal-500' },
  { name: 'Amanda Lewis', role: 'Homeowner, Staten Island', avatar: 'AL', rating: 5, text: 'From the first call to the final handshake, the experience was seamless. They installed our new water heater in under 3 hours. Clean work, friendly crew, and they cleaned up after themselves.', color: 'bg-green-600' },
  { name: 'David Thompson', role: 'Office Manager, Bronx NY', avatar: 'DT', rating: 5, text: "We've used PipeDreams for all our commercial plumbing for 3 years. Their team knows our building inside and out. Reliable, honest, and they always go above and beyond.", color: 'bg-emerald-400' },
  { name: 'Priya Sharma', role: 'Homeowner, New Jersey', avatar: 'PS', rating: 5, text: 'I was nervous about the cost but PipeDreams gave me a clear upfront quote with no hidden charges. The work was done perfectly the first time. Highly recommend to anyone in the area.', color: 'bg-teal-400' },
]

const Stars = ({ count }) => (
  <div className="flex gap-0.5">
    {[...Array(count)].map((_, i) => <FaStar key={i} className="text-green-500 text-sm" />)}
  </div>
)

const Testimonials = () => {
  const [active, setActive] = useState(0)
  const prev = () => setActive((p) => (p === 0 ? testimonials.length - 1 : p - 1))
  const next = () => setActive((p) => (p === testimonials.length - 1 ? 0 : p + 1))

  return (
    <section className="bg-[#f0fdf4] py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-green-600 text-xs font-semibold tracking-widest uppercase mb-2">Testimonials</p>
          <h2 className="text-[#0f2e1a] text-3xl md:text-4xl font-extrabold">What Our Customers Say</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto">
            Don't just take our word for it — hear from the thousands of homeowners and businesses who trust PipeDreams.
          </p>
          <div className="inline-flex items-center gap-3 mt-6 bg-white border border-green-100 rounded-full px-6 py-3 shadow-sm">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <FaStar key={i} className="text-green-500 text-base" />)}
            </div>
            <span className="text-[#0f2e1a] font-bold text-sm">4.9 / 5</span>
            <span className="text-gray-400 text-xs">based on 500+ reviews</span>
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white border border-green-100 rounded-2xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md hover:border-green-300 transition-all duration-200">
              <Stars count={t.rating} />
              <p className="text-gray-600 text-sm leading-relaxed flex-1">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-3 border-t border-green-50">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-[#0f2e1a] text-xs font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-[#0f2e1a] font-bold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile slider */}
        <div className="md:hidden">
          <div className="bg-white border border-green-100 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
            <Stars count={testimonials[active].rating} />
            <p className="text-gray-600 text-sm leading-relaxed">"{testimonials[active].text}"</p>
            <div className="flex items-center gap-3 pt-3 border-t border-green-50">
              <div className={`w-10 h-10 rounded-full ${testimonials[active].color} flex items-center justify-center text-[#0f2e1a] text-xs font-bold shrink-0`}>
                {testimonials[active].avatar}
              </div>
              <div>
                <p className="text-[#0f2e1a] font-bold text-sm">{testimonials[active].name}</p>
                <p className="text-gray-400 text-xs">{testimonials[active].role}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white border-2 border-green-200 hover:border-green-400 hover:bg-green-400 text-[#0f2e1a] flex items-center justify-center transition-all duration-200">
              <FaChevronLeft className="text-sm" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-200 ${i === active ? 'w-6 h-2.5 bg-green-500' : 'w-2.5 h-2.5 bg-green-200 hover:bg-green-400'}`} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white border-2 border-green-200 hover:border-green-400 hover:bg-green-400 text-[#0f2e1a] flex items-center justify-center transition-all duration-200">
              <FaChevronRight className="text-sm" />
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm mb-4">Ready to experience the PipeDreams difference?</p>
          <div href="/contact" className="inline-block bg-[#0f2e1a] hover:bg-green-600 text-white font-bold px-8 py-4 rounded-lg text-sm transition-all duration-200 no-underline">
            Get Your Free Quote Today
          </div>
        </div>

      </div>
    </section>
  )
}

export default Testimonials
