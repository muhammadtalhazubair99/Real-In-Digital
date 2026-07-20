import { motion } from "framer-motion";
import {
  FaBolt,
  FaShieldAlt,
  FaMobileAlt,
  FaHeadset,
  FaSearchDollar,
  FaMedal,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const reasons = [
  {
    icon: <FaBolt />,
    title: "Fast Delivery",
    description:
      "We deliver projects on time without compromising quality or performance.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Solutions",
    description:
      "Every website is built with security, scalability and reliability in mind.",
  },
  {
    icon: <FaMobileAlt />,
    title: "100% Responsive",
    description:
      "Your website will work perfectly on desktop, tablet and mobile devices.",
  },
  {
    icon: <FaSearchDollar />,
    title: "SEO Optimized",
    description:
      "We build websites with modern SEO practices to improve visibility.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    description:
      "Our team provides continuous support and maintenance after launch.",
  },
  {
    icon: <FaMedal />,
    title: "Premium Quality",
    description:
      "Every project is crafted with attention to detail and world-class standards.",
  },
];

const WhyServices = () => {
  return (
    <section className="py-28 bg-slate-50">
      <Container>

        <SectionHeading
          subtitle="Why Choose Us"
          title="Why Businesses Trust Real In Digital"
          description="We combine strategy, creativity and cutting-edge technology to deliver digital solutions that help businesses grow with confidence."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {reasons.map((item, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 shadow-card transition-all duration-500 hover:border-secondary/40 hover:shadow-2xl"
            >

              {/* Background Glow */}

              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-secondary/10 blur-3xl transition-all duration-500 group-hover:bg-secondary/20" />

              {/* Icon */}

              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-2xl text-primary transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">

                {item.icon}

              </div>

              {/* Title */}

              <h3 className="relative mt-7 text-2xl font-bold text-primary">

                {item.title}

              </h3>

              {/* Description */}

              <p className="relative mt-4 leading-8 text-paragraph">

                {item.description}

              </p>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
};

export default WhyServices;