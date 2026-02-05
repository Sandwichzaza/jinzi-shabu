import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Signature from "@/components/Signature";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Fixed Navigation */}
      <Navigation />

      {/* Hero Section - Full Screen */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Menu Section */}
      <Menu />

      {/* Signature Menu Section */}
      <Signature />

      {/* Reviews Section */}
      <Reviews />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
