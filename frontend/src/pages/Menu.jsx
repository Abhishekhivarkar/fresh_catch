import AnnouncementBar from "../components/common/AnnouncementBar";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import MenuSection from "../components/menu/MenuSection";
import MobileCartBar from "../components/cart/MobileCartBar";

function Menu() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main className="pb-20 md:pb-0">
        <MenuSection />
      </main>

      <Footer />

      <MobileCartBar />
    </>
  );
}

export default Menu;