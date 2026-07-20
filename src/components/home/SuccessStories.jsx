import { motion } from "framer-motion";
import {
  FaArrowTrendUp,
  FaUsers,
  FaGlobe,
  FaRocket,
} from "react-icons/fa6";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const stories = [
  {
    icon: <FaRocket />,
    number: "250%",
    title: "Business Growth",
    description:
      "Businesses experienced significant online growth after launching their new websites.",
  },

  {
    icon: <FaUsers />,
    number: "10K+",
    title: "Monthly Visitors",
    description:
      "Websites we build are optimized to attract more visitors and convert them into customers.",
  },

  {
    icon: <FaArrowTrendUp />,
    number: "180%",
    title: "Conversion Increase",
    description:
      "Better UI/UX and performance resulted in higher conversion rates.",
  },

  {
    icon: <FaGlobe />,
    number: "20+",
    title: "Countries Served",
    description:
      "Providing professional digital services to businesses around the world.",
  },
];

const SuccessStories = () => {
  return (
    <section className="py-28 bg-gradient-to-b from-slate-50 to-white">
      <Container>
        <SectionHeading
          subtitle="Success Stories"
          title="Delivering Measurable Results"
          description="We don't just build websites — we create digital experiences that help businesses attract customers, increase conversions and achieve long-term growth."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-card transition-all duration-500 hover:border-secondary/40 hover:shadow-2xl"
            >
              {/* Background Glow */}

              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-secondary/10 blur-3xl transition-all duration-500 group-hover:bg-secondary/20" />

              {/* Icon */}

              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-3xl text-primary transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                {story.icon}
              </div>

              {/* Number */}

              <h3 className="relative mt-8 text-5xl font-extrabold text-primary">
                {story.number}
              </h3>

              {/* Title */}

              <h4 className="relative mt-4 text-2xl font-bold text-primary">
                {story.title}
              </h4>

              {/* Description */}

              <p className="relative mt-5 leading-8 text-paragraph">
                {story.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SuccessStories;