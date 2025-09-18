import React from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import PartnerSection from './PartnerSection'
import AbySection from './AbySection'
import WhyChooseUs from './WhyChooseUs'
import ProjectGallery from './ProjectGallery'
import TestimonialsSection from './TestimoniaslSection'
import ProfessionalTeam from './ProfessionalTeam'
import Closed from './Closed'

const HomeMain = () => {
  return (
    <div>
        
          <HeroSection />
          <PartnerSection />
          <AbySection />
          <WhyChooseUs />
          <ProjectGallery />
          <TestimonialsSection />
          <ProfessionalTeam />
          <Closed />
          
    </div>
  )
}

export default HomeMain
