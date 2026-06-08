import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0710]">
      <Navbar />
      <Hero />
      <FloatingWhatsApp />
    </main>
  );
}