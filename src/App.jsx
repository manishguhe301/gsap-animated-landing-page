import { useState } from 'react'
import './App.css'
import Banner from './components/Banner'
import CaseStudies from './components/CaseStudies'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Services from './components/Services'
import Team from './components/Team'
import WorkingProcess from './components/WorkingProcess'
import LoadingScreen from './components/LoadingScreen'

function App() {

  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) return <LoadingScreen onComplete={handleLoadingComplete} />

  return (
    <div className='px-10 sm:px-15 md:px-20 lg:px-[100px] flex flex-col gap-10 sm:gap-20'>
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
