import React from 'react'
import HeroSection from '../components/HeroSection'
import TrustedCompanies from '../components/TrustedCompanies'
import Testimonials from '../components/Testimonials'
import AboutUs from '../components/AboutUs'
import OurProjects from '../components/OurProjects'
import ContactUs from '../components/ContactUs'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <TrustedCompanies />
      <AboutUs />
      <OurProjects />
      <Testimonials />
      <ContactUs />
    </div>
  )
}

export default Home
