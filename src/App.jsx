import './App.css'

import Header from './components/Header'
import Hero from './components/Hero'
import DashboardPreview from './components/DashboardPreview'
import Segments from './components/Segments'
import Solutions from './components/Solutions'
import Process from './components/Process'
import Benefits from './components/Benefits'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="site">
      <Header />
      <Hero />
      <DashboardPreview />
      <Segments />
      <Solutions />
      <Process />
      <Benefits />
      <CTA />
      <Footer />
    </div>
  )
}

export default App