import { useEffect, useState } from "react";
import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
import {
  // FaArrowRight,
  FaCode,
  FaLightbulb,
  FaShoppingCart,
  FaBullhorn,
  FaPalette,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import ServicesHero from "../services/ServicesHero";
import PageTransition from "../common/PageTransition";
import ecommercesolution from "../../assets/images/services/E-Commerce-Solution.png";
import adscompaign from "../../assets/images/services/Ads-Compaign.png";
import digitalmarketing from "../../assets/images/services/Dig-Marketing.png";
import brandstrategy from "../../assets/images/services/Brand-Strategy.png";
import socialmediahandling from "../../assets/images/services/Social-Media-Handling.png";
import websitedevelopment from "../../assets/images/services/website-development.png"
// import ecommerceweb from "../../assets/images/services/E-Commerce-Website.png"


const service = [
    "Web Development",
    "E-Commerce Solutions",
    "Social Media Management",
    "Ads Campaigns",
    "Digital Marketing",
    "Brand Strategy",
  ];

const services = [
  {
    title: "Business Web Development",
    icon: FaCode,
    image: websitedevelopment,
    desc:
      "Modern websites built with React, Next.js, Laravel and Node.js for maximum performance.",
  },
  {
    title: "Ads Compaign",
    icon: FaBullhorn,
    image: adscompaign,
    desc:
      "We create smart, result-driven ads that help your business grow and reach more customers.",
  },
 
  {
    title: "E-Commerce Solutions",
    icon: FaShoppingCart,
    image: ecommercesolution,
    desc:
      "Custom online stores designed to increase conversions and grow your business.",
  },
   {
    title: "Brand Strategy",
    icon: FaLightbulb,
    image: brandstrategy,
    desc:
      "We build smart, result-driven strategies to help your brand grow and stand out.",
  },
  {
    title: "Digital Marketing",
    icon: FaBullhorn,
    image: digitalmarketing,
    desc:
      "SEO, Google Ads, Meta Ads and conversion strategies that generate measurable results.",
  },
  {
    title: "Social Media Handling",
    icon: FaPalette,
    image: socialmediahandling,
    desc:
      "Professional branding, logo design and social media visuals that build trust.",
  },
];

const ServicesPreview = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let interval;

    const start = () => {
      interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % services.length);
      }, 10000);
    };

    start();

    const container = document.getElementById("services-slider");

    if (container) {
      container.addEventListener("mouseenter", () => clearInterval(interval));
      container.addEventListener("mouseleave", start);
    }

    return () => clearInterval(interval);
  }, []);

  const visible = [];
  for (let i = 0; i < 6; i++) {
    visible.push(services[(index + i) % services.length]);
  }

  return (
    <PageTransition>

      <section className="text-primary bg-slate-50">

      <ServicesHero/>

      <Container>
        <h2 id="service-offer" className="pt-20 text-3xl font-bold text-center mb-12 text-[#D3B13F]">
          Our Services
        </h2>
         <SectionHeading
            title="Digital Solutions Designed For Business Growth"
            description="We help startups, SMEs and enterprises establish a strong digital presence."
          />

        <div className="pt-10 grid md:grid-cols-3 gap-6">
          {service.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-glod-900 p-6 rounded-xl border border-gray-800 hover:border-blue-600 transition"
            >
              <h3 className="text-lg font-semibold">{item}</h3>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>

    <Reveal>
      <section className="pb-20 bg-slate-50">
        <Container>

          {/* SLIDER WRAPPER */}
          <div
            id="services-slider"
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
          >

            {visible.map((service, i) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="group flex flex-col h-full overflow-hidden rounded-[30px] bg-white shadow-card hover:shadow-2xl transition-all duration-500"
                >

                  {/* IMAGE */}
                  <div className="h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col flex-1 p-8">

                    {/* ICON */}
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-black text-2xl">
                      <Icon />
                    </div>

                    {/* TITLE */}
                    <h3 className="mt-5 text-2xl font-bold text-primary leading-tight min-h-[60px]">
                      {service.title}
                    </h3>

                    {/* DESCRIPTION (FIXED HEIGHT AREA) */}
                    <p className="mt-3 text-[#0E1F4D] leading-7 flex-1 min-h-[110px]">
                      {service.desc}
                    </p>

                    {/* BUTTON ALWAYS FIXED BOTTOM */}
                    {/* <div className="mt-auto pt-6">
                      <Link
                        id="services"
                        className="inline-flex items-center gap-3 font-semibold text-primary hover:text-secondary transition-all"
                      >
                        Learn More
                        <FaArrowRight />
                      </Link>
                    </div> */}

                  </div>

                </motion.div>
              );
            })}

          </div>

        </Container>
      </section>
    </Reveal>


    </PageTransition>
  );
};

export default ServicesPreview;