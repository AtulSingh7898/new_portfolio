import React, { useEffect } from 'react'
import Hero from './components/pages/Hero'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/ui/Navbar'
import Lenis from 'lenis'
import { useReducedMotion } from 'motion/react'
import { About } from './view/About'
import Clients from './components/ui/Clients'
import Skills from './components/pages/Skills'
import Projects from './components/pages/Projects'
import Experience from './components/pages/Experience'
import Testimonials from './components/pages/Testimonials'
import Blog from './components/pages/Blog'
import Contact from './components/pages/Contact'
import Footer from './components/ui/Footer'
import ContactForm from './view/contact/Contactform'
import TestimonialsGrid from './view/contact/Testimonialsgrid'
import SocialSection from './view/contact/Socialsection'
import FaqSection from './view/contact/Faqsection'
import Finalsection from './view/contact/Finalsection'
import IncidentPlatform from './view/about/Incidentplatform'
import AboutSection from './view/about/Aboutsection'
import FoundationSection from './view/about/Foundationsection '
import IssuesBanner from './view/about/Issuesbanner'
import CapabilitiesSection from './view/about/Capabilitiessection'
import SkillsSection from './view/Skill/Skillssection'
import SkillsList from './view/Skill/Skillslist'
import TrustSection from './view/Skill/Trustsection'
import OutcomesSection from './view/Skill/Outcomessection'
import PortfolioBento from './view/Portfolio/Portfoliobento'
import Experience2 from './view/Experience/Experience'
import Connect from './view/Experience/Connect'
import Contacts from './view/Experience/Contact'
import AssistSection from './view/Experience/Assistsection'
import BlogSection from './view/blog/Blogsection'
import TestimonialSection from './view/blog/Testimonialsection'

const App = () => {
  useSmoothScroll();
  return (
    <div>
      
      <Navbar/>
    <Routes>
      <Route path='/' 
        element={<>
            <Hero/>
            <Clients/>
            <About/>
            <Skills/>
            <TrustSection/>
            <Projects/> 
            <Experience/>
            <Testimonials/>
            <Blog/>
            <Contact/>
        </>}/>
      <Route path='/contact' 
        element={<>
          <ContactForm/>
          <TestimonialsGrid/>
          <SocialSection/>
          <FaqSection/>
          <Finalsection/>
        </>}/>
        <Route path='/about' 
        element={<>
          <AboutSection/>
          <IncidentPlatform/>
          <FoundationSection/>
          <IssuesBanner/>
          <CapabilitiesSection/>
        </>}/>
        <Route path='/skills' 
        element={<>
          <SkillsSection/>
          <SkillsList/>
          <TrustSection/>
          <OutcomesSection/>
        </>}/>
        <Route path='/portfolio' 
        element={<>
          <PortfolioBento/>
        </>}/>
        <Route path='/experience' 
        element={<>
          <Experience2/>
          <AssistSection/>
          <Connect/>
          <Contacts/>
        </>}/>
        <Route path='/blog' 
        element={<>
          <BlogSection/>
          <TestimonialSection/>
        </>}/>
    </Routes>
    <Footer/>
    </div>
  )
}

export default App



function useSmoothScroll() {
  const reduce = useReducedMotion();
 
  useEffect(() => {
    if (reduce) return; // respect "reduce motion" OS setting
 
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
 
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
 
    // make #anchor links glide (navbar, buttons)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href");
      if (hash.length < 2) return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -90 });
    };
    document.addEventListener("click", onClick);
 
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);
}
 