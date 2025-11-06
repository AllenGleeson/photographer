import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import OurApproach from "@/components/OurApproach";
import Services from "@/components/Services";
import Testimonial from "@/components/Testimonial";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Intro />
      <Header />
      <Hero />
      <OurApproach />
      <Services />
      <Testimonial />
      <About />
      <Portfolio />
      <Footer />
    </main>
  );
}
