import BackgroundGlow from "../components/BackgroundGlow";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import Contact from "../components/Contact";
import Location from "../components/Location";
import ScrollToTop from "../components/ScrollToTop";
import FloatingCall from "../components/FloatingCall";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0710]">
       <BackgroundGlow />
       
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <WhyChooseUs />
      <Stats />
      <Contact />
      <Location />
      <ScrollToTop />
      <FloatingCall />
      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}