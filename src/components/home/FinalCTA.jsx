import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";

import Reveal from "../common/Reveal";
import Container from "../common/Container";

const FinalCTA = () => {
  return (
    <Reveal>
      <section className="py-28 bg-primary relative overflow-hidden">

        {/* Background Shapes */}
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-secondary/10 blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"></div>

        <Container>

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative z-10 rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-md px-8 py-16 md:px-16 text-center"
          >

            <span className="inline-block rounded-full bg-secondary px-5 py-2 font-semibold text-primary">
              Let's Work Together
            </span>

            <h2 className="mt-8 text-4xl md:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
              Turning Ideas Into
              <span className="text-secondary"> Digital Success</span>
            </h2>

            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-white/80">
              Whether you need a business website, e-commerce store,
              branding or complete digital marketing solution,
              Real In Digital is ready to help your business grow.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">

              <a
                href="#contact"
                className="rounded-full bg-secondary px-8 py-4 font-semibold text-primary transition hover:scale-105"
              >
                Get Free Consultation
              </a>

              <a
                href="https://wa.me/97338471254"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-primary"
              >
                <FaWhatsapp />

                Chat On WhatsApp

                <FaArrowRight />

              </a>

            </div>

          </motion.div>

        </Container>

      </section>
    </Reveal>
  );
};

export default FinalCTA;