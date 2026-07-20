import { motion } from "framer-motion";
import {
  FaHospital,
  FaBuilding,
  FaUtensils,
  FaGraduationCap,
  FaShoppingBag,
  FaBriefcase,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";

const industries = [
  {
    icon: <FaHospital />,
    title: "Healthcare",
    desc: "Modern healthcare websites, appointment systems and digital branding.",
  },
  {
    icon: <FaBuilding />,
    title: "Real Estate",
    desc: "Property portals, agency websites and lead generation solutions.",
  },
  {
    icon: <FaUtensils />,
    title: "Restaurants",
    desc: "Restaurant websites, online ordering systems and branding.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Education",
    desc: "School, college and academy websites with modern interfaces.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Retail & E-Commerce",
    desc: "Professional online stores built for higher conversions.",
  },
  {
    icon: <FaBriefcase />,
    title: "Corporate",
    desc: "Enterprise business websites designed for credibility and growth.",
  },
];

const Industries = () => {
  return (
    <Reveal>
      <section className="py-28 bg-slate-50">

        <Container>

          <SectionHeading
            subtitle="Industries We Serve"
            title="Helping Businesses Across Multiple Industries"
            description="We create tailored digital solutions that meet the unique needs of every industry."
          />

          <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {industries.map((item, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="group rounded-[30px] bg-white p-8 shadow-card hover:shadow-2xl transition-all duration-500"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-2xl text-primary transition-all duration-500 group-hover:rotate-6">

                  {item.icon}

                </div>

                <h3 className="mt-8 text-2xl font-bold text-primary">

                  {item.title}

                </h3>

                <p className="mt-5 leading-8 text-paragraph">

                  {item.desc}

                </p>

              </motion.div>

            ))}

          </div>

        </Container>

      </section>
    </Reveal>
  );
};

export default Industries;