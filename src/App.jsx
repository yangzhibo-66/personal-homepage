import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import RecentWorks from './components/RecentWorks'
import Services from './components/Services'
import Footer from './components/Footer'

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfdfb] text-[#14201c]">
      <Navbar />
      <Hero />
      <About />
      <RecentWorks />
      <Services />
      <Footer />
    </main>
  )
}

export default App
