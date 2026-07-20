import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaWordpress,
  FaShopify,
  FaGoogle,
  FaFigma,
} from "react-icons/fa";

import {
  SiMongodb,
  SiTailwindcss,
  SiFirebase,
  SiVercel,
} from "react-icons/si";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const technologies = [
  {
    name: "React",
    icon: <FaReact />,
    color: "text-sky-500",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
    color: "text-green-600",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    color: "text-green-500",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    color: "text-cyan-500",
  },
  {
    name: "WordPress",
    icon: <FaWordpress />,
    color: "text-blue-700",
  },
  {
    name: "Shopify",
    icon: <FaShopify />,
    color: "text-green-500",
  },
  {
    name: "Firebase",
    icon: <SiFirebase />,
    color: "text-amber-500",
  },
  {
    name: "Vercel",
    icon: <SiVercel />,
    color: "text-black",
  },
  {
    name: "Google Ads",
    icon: <FaGoogle />,
    color: "text-blue-500",
  },
  {
    name: "Figma",
    icon: <FaFigma />,
    color: "text-pink-500",
  },
];

const TechStack = () => {
  return (
    <section className="py-28 bg-white">
      <Container>

        <SectionHeading
          subtitle="Technology Stack"
          title="Modern Technologies We Use"
          description="We leverage the latest frameworks, platforms and tools to build scalable, secure and high-performing digital solutions."
        />

        <div className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">

          {technologies.map((tech, index) => (

            <motion.div
              key={tech.name}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              className="group flex flex-col items-center rounded-[24px] border border-slate-200 bg-white p-8 text-center shadow-card transition-all duration-500 hover:border-secondary/40 hover:shadow-2xl"
            >

              {/* Icon */}

              <div
                className={`text-6xl transition-all duration-500 group-hover:scale-110 ${tech.color}`}
              >
                {tech.icon}
              </div>

              {/* Name */}

              <h3 className="mt-6 text-lg font-semibold text-primary">
                {tech.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
};

export default TechStack;