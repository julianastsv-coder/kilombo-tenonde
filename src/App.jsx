import Header from "./components/Header";
import AboutSection from "./components/AboutSection";
import StatsSection from "./components/StatsSection";
import ValuesSection from "./components/ValuesSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";

/* TELA 02 */
import HeaderTela2 from "./components/HeaderTela2";
import ExperienceSection from "./components/ExperienceSection";
import MiniGallery from "./components/MiniGallery";
import ProductsSection from "./components/ProductsSection";
import ReservationSection from "./components/ReservationSection";

/* TELA 03 */
import HeaderTela3 from "./components/HeaderTela3";
import DirectionsSection from "./components/DirectionsSection";
import BannerSection from "./components/BannerSection";
import ContactSection from "./components/ContactSection";
import VolunteerSection from "./components/VolunteerSection";

function App() {
  return (
    <>
     {/* TELA 01 */}
      <Header />
      <AboutSection />
      <StatsSection />
      <ValuesSection />
      <BlogSection />


       {/* TELA 02 */}
      <HeaderTela2 />
      <ExperienceSection />
       <MiniGallery />
       <ProductsSection />
       <ReservationSection />

       {/* TELA 03 */}
       <HeaderTela3 />
       <DirectionsSection />
       <BannerSection />
       <ContactSection />
       <VolunteerSection />

       {/* FOOTER FINAL P TODAS AS TELAS */}
            <Footer />
    </>
  );
}

export default App;