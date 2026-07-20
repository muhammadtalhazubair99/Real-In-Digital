import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronRight } from "react-icons/fa";

import Container from "../common/Container";
import Button from "../common/Button";

const ServicesHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#08142F] via-[#0E1F4D] to-[#132C69] pt-40 pb-32">

      {/* Background Blur */}

      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-secondary/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />

      <Container>

        <div className="relative z-10 grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            {/* Breadcrumb */}

            <div className="mb-8 flex items-center gap-3 text-sm text-white/70">

              <Link
                to="/"
                className="hover:text-secondary transition"
              >
                Home
              </Link>

              <FaChevronRight className="text-xs" />

              <span className="text-secondary">
                Services
              </span>

            </div>

            <span className="inline-block rounded-full bg-secondary px-5 py-2 font-semibold text-primary">

              Premium Digital Solutions

            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white lg:text-6xl">

              Services That Help

              <span className="block text-secondary">

                Your Business Grow

              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/75">

              From modern websites to powerful digital marketing,
              we build high-performing digital solutions that
              increase traffic, generate leads and grow revenue.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <a href="#contact">
              <Button>

                Start Your Project

              </Button></a>

              <a
                href="#service-offer"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-secondary hover:bg-white hover:text-primary"
              >

                Explore Services

                <FaArrowRight />

              </a>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div className="rounded-[36px] border border-white/10 bg-white/10 p-10 backdrop-blur-xl">

              <div className="grid grid-cols-2 gap-6">

                <div className="rounded-3xl bg-white p-7">

                  <h3 className="text-4xl font-bold text-primary">

                    150+

                  </h3>

                  <p className="mt-3 text-paragraph">

                    Projects Completed

                  </p>

                </div>

                <div className="rounded-3xl bg-white p-7">

                  <h3 className="text-4xl font-bold text-primary">

                    85+

                  </h3>

                  <p className="mt-3 text-paragraph">

                    Happy Clients

                  </p>

                </div>

                <div className="rounded-3xl bg-white p-7">

                  <h3 className="text-4xl font-bold text-primary">

                    12+

                  </h3>

                  <p className="mt-3 text-paragraph">

                    Countries Served

                  </p>

                </div>

                <div className="rounded-3xl bg-secondary p-7">

                  <h3 className="text-4xl font-bold text-primary">

                    99%

                  </h3>

                  <p className="mt-3 text-primary">

                    Client Satisfaction

                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </Container>

    </section>
  );
};

export default ServicesHero;