import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyHourly from "@/components/WhyHourly";
import ServicesSection from "@/components/ServicesSection";
import Trainings from "@/components/Trainings";
import Normativity from "@/components/Normativity";
import WhyMe from "@/components/WhyMe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyHourly />
        <ServicesSection />
        <Trainings />
        <Normativity />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
