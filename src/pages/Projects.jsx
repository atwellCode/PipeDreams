import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  FaMapMarkerAlt, FaCalendarAlt, FaTimes, FaCog, FaCheck,
  FaExclamationCircle, FaCheckCircle, FaArrowRight,
} from 'react-icons/fa'
import { projects, categories } from '../data/projects'

const Projects = () => {
  const location = useLocation()
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (location.state?.openId) {
      const p = projects.find((p) => p.id === location.state.openId)
      if (p) setSelectedProject(p)
    }
  }, [location.state])

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selectedProject])

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <div className="bg-[#f0fdf4] min-h-screen">

      {/* Page Header */}
      <div className="bg-[#0f2e1a] px-6 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-3">Portfolio</p>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold mb-4">Our Projects</h1>
          <p className="text-green-100/60 text-sm max-w-xl mx-auto leading-relaxed">
            Every job tells a story. Browse our completed work across residential, commercial, emergency, and installation categories.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {[{ number: '500+', label: 'Projects Completed' }, { number: '6', label: 'Categories' }, { number: '100%', label: 'Satisfaction Rate' }, { number: '15+', label: 'Years Experience' }].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-green-400 text-2xl font-extrabold">{s.number}</p>
                <p className="text-green-100/50 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter + Grid */}
      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[#0f2e1a] text-white border-[#0f2e1a]'
                  : 'bg-white text-gray-600 border-green-200 hover:border-green-500 hover:text-green-700'
              }`}>
              {cat}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${activeCategory === cat ? 'bg-green-400 text-[#0f2e1a]' : 'bg-green-50 text-green-600'}`}>
                {cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <button key={p.id} onClick={() => setSelectedProject(p)}
              className="text-left group bg-white border border-green-100 hover:border-green-400 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="relative h-52 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${p.tagColor}`}>{p.category}</span>
                <span className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/20">
                  {p.duration}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-[#0f2e1a] font-bold text-base mb-1 group-hover:text-green-700 transition-colors">{p.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2">{p.short}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><FaMapMarkerAlt /> {p.location}</span>
                    <span className="flex items-center gap-1"><FaCalendarAlt /> {p.year}</span>
                  </div>
                  <span className="text-green-600 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Case Study <FaArrowRight className="text-xs" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <FaSearch className="text-5xl mx-auto mb-4 opacity-30" />
            <p className="font-semibold">No projects in this category yet.</p>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm overflow-y-auto py-8 px-4"
          onClick={(e) => e.target === e.currentTarget && setSelectedProject(null)}>
          <div className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden">

            <div className="relative h-64 md:h-80">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-[#0f2e1a]/80 to-transparent" />
              <button onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-[#0f2e1a] transition-all duration-200">
                <FaTimes />
              </button>
              <div className="absolute bottom-0 left-0 p-6">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${selectedProject.tagColor} mb-2 inline-block`}>
                  {selectedProject.category}
                </span>
                <h2 className="text-white text-2xl md:text-3xl font-extrabold">{selectedProject.title}</h2>
              </div>
            </div>

            <div className="p-6 md:p-8">
              {/* Meta row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[
                  { label: 'Location', value: selectedProject.location, icon: <FaMapMarkerAlt /> },
                  { label: 'Duration', value: selectedProject.duration, icon: <FaCalendarAlt /> },
                  { label: 'Year', value: selectedProject.year, icon: <FaCalendarAlt /> },
                  { label: 'Project Value', value: selectedProject.value, icon: <FaCheckCircle /> },
                ].map((m) => (
                  <div key={m.label} className="bg-[#f0fdf4] border border-green-100 rounded-xl p-3 text-center">
                    <span className="text-green-500 text-lg flex justify-center mb-1">{m.icon}</span>
                    <p className="text-[#0f2e1a] font-bold text-sm">{m.value}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="flex items-center gap-2 text-[#0f2e1a] font-extrabold text-base mb-2">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <FaExclamationCircle className="text-xs" />
                    </span>
                    The Challenge
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{selectedProject.challenge}</p>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-[#0f2e1a] font-extrabold text-base mb-2">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <FaCog className="text-xs" />
                    </span>
                    Our Solution
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{selectedProject.solution}</p>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-[#0f2e1a] font-extrabold text-base mb-2">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <FaCheck className="text-xs" />
                    </span>
                    The Outcome
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{selectedProject.outcome}</p>
                </div>
                <div>
                  <h4 className="text-[#0f2e1a] font-extrabold text-base mb-3">Services Involved</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map((s) => (
                      <span key={s} className="bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-green-100 flex flex-col sm:flex-row gap-3">
                <a href="/contact"
                  className="flex-1 bg-[#0f2e1a] hover:bg-green-700 text-white font-bold py-3 rounded-xl text-sm text-center no-underline transition-colors duration-200">
                  Start a Similar Project
                </a>
                <button onClick={() => setSelectedProject(null)}
                  className="flex-1 border-2 border-green-200 hover:border-green-500 text-[#0f2e1a] font-bold py-3 rounded-xl text-sm transition-colors duration-200">
                  Back to Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
