import Hero from "../components/home/Hero";
import Trusted from "../components/home/Trusted";
import ServicesPreview from "../components/home/ServicesPreview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import PortfolioSection from "../components/home/Portfolio";
import Industries from "../components/home/Industries";
import Technologies from "../components/home/Technologies";
import Testimonials from "../components/home/Testimonials";
import CEOSection from "../components/home/CEOSection";
import GlobalPresence from "../components/home/GlobalPresence";
import FinalCTA from "../components/home/FinalCTA";
import Contact from "../components/Contact";
import PageTransition from "../components/common/PageTransition";
import PortfolioFilter from "../components/home/PortfolioFilter";
import FAQ from "../components/home/FAQ";
import CaseStudies from "../components/home/CaseStudies";
import TechStack from "../components/services/TechStack";
import Pricing from "../components/services/Pricing";
import ServiceProcess from "../components/services/ServiceProcess";
import WhyService from "../components/services/WhyServices";
import ServicesFAQ from "../components/services/ServicesFAQ";



const Home = () => {
  return (
    <PageTransition>
    
      <section id="home"> <Hero /> </section>
      <Trusted />
      {/* <TrustedLogos /> */}
      <section id="services"> <ServicesPreview /> </section>
      <section id="tech-stack"> <TechStack/> </section>
      <section id="pricing"> <Pricing/> </section>
      <section id="service-process"> <ServiceProcess/> </section>
      <section id="why-services"> <WhyService /> </section>
      <section id="faq"> <ServicesFAQ /> </section>
      <section id="about"> <WhyChooseUs /> </section>
      <Industries/>
      <Technologies/>
      <section id="portfolio"> <PortfolioSection /> </section>
      <PortfolioFilter/>
      <CaseStudies />   
      <CEOSection/>
      <GlobalPresence/>
      <Testimonials/>
      <FAQ/>
      <FinalCTA/>
      <section id="contact"> <Contact /> </section>
     
    
    </PageTransition>
  );
};

export default Home;