import { motion } from "framer-motion";
import { FaLinkedin, FaArrowRight } from "react-icons/fa";

import Reveal from "../common/Reveal";
import Container from "../common/Container";
import Button from "../common/Button";

import ceo from "../../assets/images/ceo/ceo.jpg";

const CEOSection = () => {
  return (
    <Reveal>
      <section className="py-28 bg-white overflow-hidden">
        <Container>

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT IMAGE */}

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative"
            >

              <div className="absolute -top-6 -left-6 w-full h-full rounded-[32px] border-2 border-secondary"></div>

              <img
                src={ceo}
                alt="Muhammad Talha Zubair"
                className="relative rounded-[32px] shadow-2xl object-cover w-full h-[700px]"
              />

            </motion.div>

            {/* RIGHT CONTENT */}

            <div>

              <span className="inline-block rounded-full bg-secondary/20 px-5 py-2 font-semibold text-primary">

                Founder & CEO

              </span>

              <h2 className="mt-6 text-5xl font-bold text-primary leading-tight">

                Muhammad Talha Zubair

              </h2>

              <h4 className="mt-4 text-xl text-secondary font-semibold">

                Founder of Real In Digital

              </h4>

              <p className="mt-8 leading-8 text-paragraph">

                At Real In Digital, our mission is simple —
                helping businesses transform their ideas into
                successful digital brands.

                We combine creativity, technology and strategy
                to deliver websites, e-commerce solutions,
                branding and digital marketing that generate
                measurable business growth.

              </p>

              <p className="mt-6 leading-8 text-paragraph">

                Every project is built with a strong focus on
                quality, performance and long-term value because
                we believe our clients deserve solutions that
                continue to deliver results for years.

              </p>

              {/* COUNTERS */}

              <div className="grid grid-cols-3 gap-6 mt-12">

                <div>

                  <h3 className="text-4xl font-bold text-primary">

                    50+

                  </h3>

                  <p className="mt-2 text-paragraph">

                    Projects

                  </p>

                </div>

                <div>

                  <h3 className="text-4xl font-bold text-primary">

                    5+

                  </h3>

                  <p className="mt-2 text-paragraph">

                    Years Experience

                  </p>

                </div>

                <div>

                  <h3 className="text-4xl font-bold text-primary">

                    100%

                  </h3>

                  <p className="mt-2 text-paragraph">

                    Client Focus

                  </p>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-5 mt-12">

                <Button
                  href="https://www.linkedin.com/in/muhammad-talha-zubair-a55005379/"
                  className="w-full"
                >
                  <FaLinkedin className="mr-2" />

                  Connect on LinkedIn

                </Button>

                <a href="#contact" className="w-full">
                <Button              
                  variant="secondary"
                  className="w-full"
                >
                  <FaArrowRight className="ml-2" />

                  Let's Work Together

                </Button>
                </a>

              </div>

            </div>

          </div>

        </Container>
      </section>
    </Reveal>
  );
};

export default CEOSection;