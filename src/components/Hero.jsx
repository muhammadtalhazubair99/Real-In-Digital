import Container from "./Container";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-black to-gray-950 text-white">
      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            We Build High-Converting Digital Experiences
          </h1>

          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Helping businesses in UK, US, Europe & Gulf grow through premium
            Web Development, E-Commerce & Digital Marketing solutions.
          </p>

          <div className="mt-8 flex gap-4 justify-center">
            <button className="bg-blue-600 px-6 py-3 rounded-full hover:scale-105 transition">
              Get Started
            </button>

            <button className="border border-gray-500 px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
              View Services
            </button>
          </div>

        </motion.div>

      </Container>
    </section>
  );
};

export default Hero;