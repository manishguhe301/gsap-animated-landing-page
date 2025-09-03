import './App.css'
import Banner from './components/Banner'
import CaseStudies from './components/CaseStudies'
import HeroSection from './components/HeroSection'
import Services from './components/Services'

function App() {
  return (
    <div className='px-[100px] '>
      <HeroSection />
      <Services />
      <Banner />
      <CaseStudies />
    </div>
  )
}

export default App
