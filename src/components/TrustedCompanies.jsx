import React from 'react'
import { FaWrench, FaTint, FaBath, FaThermometerHalf, FaBolt, FaHome, FaKey } from 'react-icons/fa'
// import { GiHexagonalNut, GiShowerHead } from 'react-icons/gi'
import { MdPlumbing } from 'react-icons/md'

const brands = [
  // { name: 'Kohler', icon: <GiShowerHead className="text-3xl text-green-600" /> },
  // { name: 'Moen', icon: <GiHexagonalNut className="text-3xl text-green-600" /> },
  { name: 'Delta', icon: <FaTint className="text-3xl text-green-600" /> },
  { name: 'American Standard', icon: <FaBath className="text-3xl text-green-600" /> },
  { name: 'Grohe', icon: <FaWrench className="text-3xl text-green-600" /> },
  { name: 'Rheem', icon: <FaThermometerHalf className="text-3xl text-green-600" /> },
  { name: 'Bradford White', icon: <FaBolt className="text-3xl text-green-600" /> },
  { name: 'Toto', icon: <FaHome className="text-3xl text-green-600" /> },
  { name: 'Price Pfister', icon: <FaKey className="text-3xl text-green-600" /> },
  { name: 'Watts Water', icon: <MdPlumbing className="text-3xl text-green-600" /> },
]

const doubled = [...brands, ...brands]

const TrustedCompanies = () => {
  return (
    <section className="bg-white py-14 overflow-hidden border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 mb-10 text-center">
        <p className="text-green-600 text-xs font-semibold tracking-widest uppercase mb-2">
          Products We Use
        </p>
        <h2 className="text-[#0f2e1a] text-2xl md:text-3xl font-extrabold">
          Trusted by the Best Brands in the Industry
        </h2>
        <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto">
          We only install and service products from the world's most trusted plumbing manufacturers.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, white, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, white, transparent)' }} />

        <div className="flex gap-6 w-max" style={{ animation: 'marquee 28s linear infinite' }}>
          {doubled.map((brand, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center gap-3 bg-[#f0fdf4] border border-green-100 hover:border-green-400 hover:shadow-md rounded-2xl px-8 py-5 min-w-40 transition-all duration-200 cursor-default group"
            >
              <span className="group-hover:scale-110 transition-transform duration-200">
                {brand.icon}
              </span>
              <span className="text-[#0f2e1a] text-sm font-semibold text-center leading-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}

export default TrustedCompanies
