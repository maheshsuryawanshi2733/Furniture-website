import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import HeroSection from './components/sections/HeroSection';
import MessageSection from './components/sections/MessageSection';
import OptionSection from './components/sections/OptionSection';
import DetailSection from './components/sections/DetailSection';
import BenefitSection from './components/sections/BenefitSection';
import ReviewSection from './components/sections/ReviewSection';
import VideoPinSection from './components/VideoPinSection';
import Footer from './components/sections/Footer';
import CategorySection from './components/sections/CategorySection';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });
  return (
    <Router>
      <NavBar />
       <div id='smooth-wrapper'>
        <div id='smooth-content'>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <MessageSection />
              <OptionSection />
              <DetailSection />
              <BenefitSection />
              <VideoPinSection />
              <ReviewSection />
              <Footer />
            </>
          }
        />

        {/* Category Page */}
        <Route path="/category" element={<CategorySection />} />
      </Routes>
          
        </div>
       </div>
      
    </Router>
  )
}

export default App