import './App.css'
import Banner from './components/Banner'
import CaseStudies from './components/CaseStudies'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Services from './components/Services'
import Team from './components/Team'
import WorkingProcess from './components/WorkingProcess'

function App() {
  return (
    <div className='px-[100px] max-sm:px-10 max-md:px-15 max-lg:px-20 flex flex-col gap-20 max-sm:gap-10'>
      <HeroSection />
      <Services />
      <Banner />
      <CaseStudies />
      <WorkingProcess />
      <Team />
      <ContactUs />
      <Footer />
    </div>
  )
}

export default App
