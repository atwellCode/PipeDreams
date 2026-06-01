import React from 'react'
import { Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaClock, FaArrowRight } from 'react-icons/fa'
import { projects } from '../data/projects'

const featured = projects.slice(0, 3)

const OurProjects = () => {
  return (
    <section id="projects" className="bg-[#0f2e1a] py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-2">Our Projects</p>
            <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight">Work We're Proud Of</h2>
            <p className="text-green-100/60 mt-2 text-sm max-w-lg">
              A snapshot of the jobs that define our standard — residential, commercial, and emergency.
            </p>
          </div>
          <Link to="/projects"
            className="shrink-0 border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-[#0f2e1a] font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 no-underline text-center flex items-center gap-2 justify-center">
            View All Projects <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <Link key={p.id} to="/projects" state={{ openId: p.id }}
              className="no-underline group bg-[#1a3d22] border border-[#1a6b3a] hover:border-green-400 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-green-900/40 hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden">
                <img src={p.image} alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-linear-to-t from-[#0f2e1a]/80 to-transparent" />
                <span className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${p.tagColor}`}>
                  {p.tag}
                </span>
              </div>
              <div className="p-5">
                <p className="text-green-400 text-xs font-semibold uppercase tracking-wider mb-1">{p.category}</p>
                <h3 className="text-white font-bold text-base mb-2 group-hover:text-green-400 transition-colors duration-200">
                  {p.title}
                </h3>
                <p className="text-green-100/50 text-xs leading-relaxed mb-4 line-clamp-2">{p.short}</p>
                <div className="flex items-center justify-between text-xs text-green-100/40 pt-3 border-t border-green-900">
                  <span className="flex items-center gap-1"><FaMapMarkerAlt /> {p.location}</span>
                  <span className="flex items-center gap-1"><FaClock /> {p.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/projects"
            className="inline-flex items-center gap-2 bg-green-400 hover:bg-white text-[#0f2e1a] font-bold px-10 py-4 rounded-xl text-sm transition-all duration-200 no-underline">
            View All Projects <FaArrowRight className="text-xs" />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default OurProjects
