import './App.css'
import Banner from './components/Banner'
import HeroSection from './components/HeroSection'
import Services from './components/Services'

function App() {
  return (
    <div className='px-[100px] '>
      <HeroSection />
      <Services />
      <Banner />
    </div>
  )
}

export default App
