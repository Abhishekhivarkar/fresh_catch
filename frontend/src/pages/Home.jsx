
import AnnouncementBar from "../components/common/AnnouncementBar";
import Navbar from "../components/common/Navbar";
import OwnersCarousel from "../components/OwnersCarousel";
import Hero from "../components/Home/Hero";
import MenuSection from "../components/menu/MenuSection";
import Footer from "../components/common/Footer";

function Home() {
  return (
    <>
      <AnnouncementBar />

      <Navbar />

      {/* Owners Image Carousel */}
      <OwnersCarousel />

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
