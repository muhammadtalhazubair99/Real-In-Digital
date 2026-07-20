import { motion } from "framer-motion";
import {
  FaRocket,
  FaShieldAlt,
  FaHeadset,
  FaChartLine,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import PageTransition from "../common/PageTransition";

const features = [
  {
    icon: <FaRocket />,
    title: "Fast Delivery",
    desc: "Projects delivered on time without compromising quality.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Reliable Solutions",
    desc: "Secure, scalable and future-ready digital solutions.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Continuous support for your business whenever needed.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Growth",
    desc: "Strategies focused on increasing conversions and revenue.",
  },
];

const WhyChooseUs = () => {
  return (
    <PageTransition>
      
    <Reveal>
      <section className="py-28 bg-white">
        <Container>

          <SectionHeading
            subtitle="Why Choose Real In Digital"
            title="We Build Digital Experiences That Deliver Results"
            description="We combine creativity, technology and strategy to help businesses achieve measurable success."
          />

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {features.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                }}
                className="group rounded-[28px] border border-slate-200 bg-white p-8 shadow-card transition-all duration-500 hover:border-secondary hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-2xl text-primary transition duration-500 group-hover:rotate-6">

                  {item.icon}

                </div>

                <h3 className="mt-8 text-2xl font-bold text-primary">

                  {item.title}

                </h3>

                <p className="mt-5 leading-7 text-paragraph">

                  {item.desc}

                </p>

              </motion.div>
            ))}

          </div>

        </Container>
      </section>
    </Reveal>

    </PageTransition>
  );
};

export default WhyChooseUs;