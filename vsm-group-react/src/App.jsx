import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Clients from './components/Clients.jsx'
import Services from './components/Services.jsx'
import StatsBand from './components/StatsBand.jsx'
import HowWeWork from './components/HowWeWork.jsx'
import FAQ from './components/FAQ.jsx'
import CTABand from './components/CTABand.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Same scroll-reveal behaviour as the original inline <script>:
  // any element with class "reveal" gets "visible" added once it
  // scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <Clients />
      <Services />
      <StatsBand />
      <HowWeWork />
      <FAQ />
      <CTABand />
      <Footer />
    </>
  )
}
