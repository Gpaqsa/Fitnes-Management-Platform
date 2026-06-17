import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import About from "../components/landing/About";
import Statistics from "../components/landing/Statistics";
import Footer from "../components/landing/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Statistics />
      <Footer />
    </div>
  );
}

export default LandingPage;
