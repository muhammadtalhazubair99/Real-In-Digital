import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Container from "../common/Container";
import Button from "../common/Button";

const ServicesCTA = () => {
  return (
    <section className="py-28 bg-primary relative overflow-hidden">

      {/* Background Effects */}

      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"></div>

      <div className="absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>

      <Container>

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >

          <span className="inline-block rounded-full bg-secondary px-5 py-2 text-sm font-semibold uppercase tracking-widest text-primary">

            Let's Work Together

          </span>

          <h2 className="mt-8 text-4xl font-bold leading-tight text-white md:text-6xl">

            Ready To Grow Your Business Online?

          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/80">

            Whether you need a business website, an e-commerce store,
            digital marketing or a complete digital transformation,
            our team is ready to help.

          </p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

            <Button
              to="/contact"
              className="!bg-secondary !text-primary hover:!bg-white"
            >
              Get Free Consultation
            </Button>

            <Button
              href="https://wa.me/97338471254"
              variant="secondary"
              className="!border-white !text-white hover:!bg-white hover:!text-primary"
            >
              <FaWhatsapp />

              Chat On WhatsApp
            </Button>

          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm text-white/70">

            <span>🇬🇧 UK</span>

            <span>•</span>

            <span>🇺🇸 USA</span>

            <span>•</span>

            <span>🇪🇺 Europe</span>

            <span>•</span>

            <span>🇧🇭 GCC</span>

            <span>•</span>

            <span>Worldwide Remote Services</span>

          </div>

        </motion.div>

      </Container>

    </section>
  );
};

export default ServicesCTA;