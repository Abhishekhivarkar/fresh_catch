import AnnouncementBar from '../components/common/AnnouncementBar'
import Navbar from '../components/common/Navbar'
import Hero from '../components/Home/Hero'
import Footer from '../components/common/Footer'

function Home() {
  return (
    <>
      <AnnouncementBar />

      <Navbar />

      <main>
        <Hero />
      </main>

      <Footer />
    </>
  )
}

export default Home