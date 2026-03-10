import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PartnerSection from "./components/PartnerSection";
import PortfolioSection from "./components/PortfolioSection";
import WhyChooseUs from "./components/WhyChooseUs";
import LogoSlider from "./components/LogoSlider";
import CTASection from "./components/CTASection";
import ServicesGrid from "./components/ServicesGrid";
import PricingPackages from "./components/PricingPackages";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PartnerSection />
      <PortfolioSection />
      <WhyChooseUs/>
      <LogoSlider/>
      <CTASection/>
      <ServicesGrid/>
      <PricingPackages/>
      <FooterSection/>
    </>
  );
}

export default App;
