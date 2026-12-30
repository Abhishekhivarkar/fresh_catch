
import AnnouncementBar from "../components/common/AnnouncementBar";
import Navbar from "../components/common/Navbar";
import Hero from "../components/Home/Hero";
import MenuSection from "../components/menu/MenuSection";
import Footer from "../components/common/Footer";

function Home() {
  return (
    <>
      <AnnouncementBar />

      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Live Fish Menu */}
        <MenuSection />
      </main>

      <Footer />
    </>
  );
}

export default Home;
