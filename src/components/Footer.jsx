import {
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

import { motion } from "framer-motion";

import Container from "./common/Container";
import Button from "./common/Button";

// import logo from "../assets/images/logo1.png";

const services = [
  "Web Development",
  "E-Commerce Solutions",
  "Digital Marketing",
  "Social Media Management",
  "Brand Strategy",
  "Ads Campaigns",
];

const quickLinks = [
  {
    name: "Home",
    id: "home",
  },
  {
    name: "Services",
    id: "services",
  },
  {
    name: "Portfolio",
    id: "portfolio",
  },
  {
    name: "About",
    id: "about",
  },
  {
    name: "Contact",
    id: "contact",
  },
];

const Footer = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="bg-[#08152F] text-white">

      {/* ================= CTA ================= */}

      <div className="border-b border-white/10">

        <Container>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="flex flex-col items-center justify-between gap-8 py-16 lg:flex-row"
          >

            <div>

              <p className="text-secondary font-semibold uppercase tracking-[4px]">
                Ready To Grow?
              </p>

              <h2 className="mt-3 text-4xl font-bold leading-tight">

                Let's Build Your Next

                <span className="block text-secondary">
                  Digital Success Story
                </span>

              </h2>

              <p className="mt-5 max-w-xl text-white/70 leading-8">
                Whether you need a professional website,
                e-commerce solution or complete digital
                marketing strategy, we're ready to help.
              </p>

            </div>

            <Button
              href="https://wa.me/97338471254"
              className="px-10"
            >
              Free Consultation
            </Button>

          </motion.div>

        </Container>

      </div>

      {/* ================= MAIN FOOTER ================= */}

      <Container>

        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
          {/* ================= COMPANY ================= */}

          <div>

            <div className="items-center gap-2">

              {/* <img
                src={logo}
                alt="Real In Digital"
                className="h-20 w-auto rounded-2xl"
              /> */}

                <h3 className="text-2xl font-bold text-white my-1">
                  REAL <span className="text-secondary">IN</span> DIGITAL
                </h3>
                <p className="text-sm text-white mt-5">
                  Turning Ideas Into Digital Success
                </p>

              

            </div>

            <p className="mt-6 leading-8 text-white/70">
              Real In Digital helps businesses growth build modern websites, e-commerce solutions and digital marketing  .
            </p>

          </div>

          {/* ================= SERVICES ================= */}

          <div>

            <h3 className="mb-6 text-2xl font-bold text-white">
              Services
            </h3>

            <ul className="space-y-4">

              {services.map((service) => (

                <li
                  key={service}
                  className="flex items-center gap-3 text-white/70 transition duration-300 hover:text-secondary"
                >

                  <FaArrowRight className="text-sm text-secondary" />

                  {service}

                </li>

              ))}

            </ul>

          </div>

          {/* ================= QUICK LINKS ================= */}

          <div>

            <h3 className="mb-6 text-2xl font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="flex items-center gap-3 text-white/70 transition duration-300 hover:text-secondary"
                  >

                    <FaArrowRight className="text-sm text-secondary" />

                    {link.name}

                  </button>

                </li>

              ))}

            </ul>

          </div>

          {/* ================= CONTACT ================= */}

          <div>

            <h3 className="mb-6 text-2xl font-bold text-white">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-4">

                <FaMapMarkerAlt className="mt-1 text-secondary" />

                <div>

                  <p className="font-semibold">
                    Bahrain
                  </p>

                  <p className="text-white/70">
                    East Riffa, Kingdom of Bahrain
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <FaEnvelope className="mt-1 text-secondary" />

                <a
                  href="mailto:muhammadtalhazubair99@gmail.com"
                  className="text-white/70 transition hover:text-secondary"
                >
                  muhammadtalhazubair99@gmail.com
                </a>

              </div>

              <div className="flex items-start gap-4">

                <FaPhoneAlt className="mt-1 text-secondary" />

                <a
                  href="https://wa.me/97338471254"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/70 transition hover:text-secondary"
                >
                  +973 38471254
                </a>

              </div>

            </div>

          </div>
        </div>

      </Container>

      {/* ================= BOTTOM BAR ================= */}

      <div className="border-t border-white/10">

        <Container>

          <div className="flex flex-col items-center justify-between gap-8 py-8 lg:flex-row">

            {/* Copyright */}

            <div className="text-center lg:text-left">

              <p className="text-white/60">
                © {new Date().getFullYear()}{" "}
                <span className="font-semibold text-white">
                  Real In Digital
                </span>
                . All Rights Reserved.
              </p>

              <p className="mt-2 text-sm text-white/40">
                Designed & Developed by Real In Digital
              </p>

            </div>

            {/* Social Icons */}

            <div className="flex items-center gap-4">

              <a
                href="https://www.linkedin.com/in/muhammad-talha-zubair-a55005379/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D3B13F] hover:bg-[#D3B13F] hover:text-[#08152F]"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D3B13F] hover:bg-[#D3B13F] hover:text-[#08152F]"
              >
                <FaGithub />
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D3B13F] hover:bg-[#D3B13F] hover:text-[#08152F]"
              >
                <FaFacebook />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D3B13F] hover:bg-[#D3B13F] hover:text-[#08152F]"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/97338471254"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <FaWhatsapp />
              </a>

            </div>

            {/* Footer Links */}

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">

              <button className="text-white/60 transition hover:text-[#D3B13F]">
                Privacy Policy
              </button>

              <button className="text-white/60 transition hover:text-[#D3B13F]">
                Terms & Conditions
              </button>

            </div>

          </div>

        </Container>

      </div>

    </footer>
  );
};

export default Footer;