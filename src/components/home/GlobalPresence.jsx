import { motion } from "framer-motion";
import {
  FaGlobeAsia,
  FaUsers,
  FaHandshake,
  FaHeadset,
} from "react-icons/fa";

import Reveal from "../common/Reveal";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import worldMap from "../../assets/images/global/world-map.png";

const stats = [
  {
    icon: <FaGlobeAsia />,
    number: "15+",
    title: "Countries Reached",
  },
  {
    icon: <FaUsers />,
    number: "50+",
    title: "Happy Clients",
  },
  {
    icon: <FaHandshake />,
    number: "100+",
    title: "Successful Projects",
  },
  {
    icon: <FaHeadset />,
    number: "24/7",
    title: "Support Available",
  },
];

const GlobalPresence = () => {
  return (
    <Reveal>
      <section className="py-28 bg-slate-50 overflow-hidden">
        <Container>

          <SectionHeading
            subtitle="Global Presence"
            title="Serving Clients Across The World"
            description="Real In Digital proudly delivers digital solutions to businesses across Bahrain, Pakistan, Saudi Arabia, UAE, the UK, Europe and beyond."
          />

          <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">

            {/* Left */}

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >

              <img
                src={worldMap}
                alt="World Map"
                className="w-full rounded-3xl"
              />

            </motion.div>

            {/* Right */}

            <div>

              <h3 className="text-4xl font-bold text-primary">

                We Help Businesses Grow Digitally

              </h3>

              <p className="mt-6 text-paragraph leading-8">

                Whether you're a startup, a growing company,
                or an established enterprise, we create
                scalable digital experiences that help your
                business succeed in today's competitive market.

              </p>

              <div className="mt-12 grid sm:grid-cols-2 gap-6">

                {stats.map((item, index) => (

                  <motion.div
                    key={index}
                    whileHover={{ y: -8 }}
                    className="rounded-[28px] bg-white p-8 shadow-card"
                  >

                    <div className="text-4xl text-secondary">

                      {item.icon}

                    </div>

                    <h3 className="mt-5 text-4xl font-bold text-primary">

                      {item.number}

                    </h3>

                    <p className="mt-2 text-paragraph">

                      {item.title}

                    </p>

                  </motion.div>

                ))}

              </div>

            </div>

          </div>

        </Container>
      </section>
    </Reveal>
  );
};

export default GlobalPresence;