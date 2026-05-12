import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyOrvexa from "@/components/WhyOrvexa";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#080808" }}>
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <WhyOrvexa />
      <Portfolio />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
