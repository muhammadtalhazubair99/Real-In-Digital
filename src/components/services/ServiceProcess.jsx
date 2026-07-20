import { motion } from "framer-motion";
import {
  FaSearch,
  FaClipboardList,
  FaPencilRuler,
  FaLaptopCode,
  FaBug,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const process = [
  {
    number: "01",
    title: "Discovery",
    icon: <FaSearch />,
    description:
      "We understand your business goals, audience and project requirements.",
  },

  {
    number: "02",
    title: "Planning",
    icon: <FaClipboardList />,
    description:
      "We prepare the project roadmap, strategy and technical architecture.",
  },

  {
    number: "03",
    title: "UI / UX Design",
    icon: <FaPencilRuler />,
    description:
      "Our designers create modern interfaces focused on user experience.",
  },

  {
    number: "04",
    title: "Development",
    icon: <FaLaptopCode />,
    description:
      "We develop fast, secure and scalable digital solutions using modern technologies.",
  },

  {
    number: "05",
    title: "Testing",
    icon: <FaBug />,
    description:
      "Every project is thoroughly tested before launch for maximum quality.",
  },

  {
    number: "06",
    title: "Launch",
    icon: <FaRocket />,
    description:
      "We deploy your project and ensure everything runs smoothly.",
  },

  {
    number: "07",
    title: "Support",
    icon: <FaHeadset />,
    description:
      "Continuous maintenance, updates and technical support after delivery.",
  },
];

const ServiceProcess = () => {
  return (
    <section className="py-28 bg-white overflow-hidden">
      <Container>

        <SectionHeading
          subtitle="Our Process"
          title="How We Turn Ideas Into Digital Success"
          description="A transparent and proven workflow that ensures every project is delivered with quality, speed and precision."
        />

        <div className="relative mx-auto mt-20 max-w-5xl">

          {/* Center Line */}

          <div className="absolute left-1/2 hidden h-full w-[3px] -translate-x-1/2 rounded-full bg-slate-200 lg:block"></div>

          <div className="space-y-14">

            {process.map((step, index) => (

              <motion.div
                key={step.number}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: .6,
                  delay: index * .08,
                }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0
                    ? "lg:flex-row"
                    : "lg:flex-row-reverse"
                }`}
              >

                {/* Card */}

                <div className="w-full lg:w-1/2">

                  <div
                    className={`rounded-[28px] bg-slate-50 p-8 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                      index % 2 === 0
                        ? "lg:mr-14"
                        : "lg:ml-14"
                    }`}
                  >

                    <div className="flex items-center gap-5">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-2xl text-primary">

                        {step.icon}

                      </div>

                      <div>

                        <span className="text-sm font-semibold tracking-widest text-secondary">

                          STEP {step.number}

                        </span>

                        <h3 className="mt-1 text-2xl font-bold text-primary">

                          {step.title}

                        </h3>

                      </div>

                    </div>

                    <p className="mt-6 leading-8 text-paragraph">

                      {step.description}

                    </p>

                  </div>

                </div>

                {/* Timeline Dot */}

                <div className="absolute left-1/2 hidden -translate-x-1/2 lg:flex">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-primary text-lg font-bold text-white shadow-xl">

                    {step.number}

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </Container>
    </section>
  );
};

export default ServiceProcess;