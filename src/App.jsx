import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomeMain from './Components/HomeMain'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import AboutUs from './Pages/AboutUs'
import ContactUs from './Pages/ContactUs'
import BlogDeatailsHeader from './Pages/BlogDeatailsHeader'
import BlogHeader from './Pages/BlogHeader'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeMain />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/blogs" element={<BlogHeader />} />
        <Route path="/blog/:id" element={<BlogDeatailsHeader />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App
