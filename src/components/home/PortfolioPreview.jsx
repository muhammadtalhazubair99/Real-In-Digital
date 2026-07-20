import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import Reveal from "../common/Reveal";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import project1 from "../../assets/images/portfolio/project-1.png";
import project2 from "../../assets/images/portfolio/project-2.png";
import project3 from "../../assets/images/portfolio/project-3.png";
import project4 from "../../assets/images/portfolio/project-4.png";
import PageTransition from "../common/PageTransition";

const projects = [
  {
    image: project1,
    title: "Corporate Business Website",
    category: "Web Development",
  },
  {
    image: project2,
    title: "Modern E-Commerce Store",
    category: "E-Commerce",
  },
  {
    image: project3,
    title: "Restaurant Branding",
    category: "Brand Identity",
  },
  {
    image: project4,
    title: "Digital Marketing Campaign",
    category: "Marketing",
  },
];

const PortfolioPreview = () => {
  return (
    <PageTransition>

    <Reveal>
      <section className="py-28 bg-white">
        <Container>

          <SectionHeading
            subtitle="Our Portfolio"
            title="Recent Projects We Are Proud Of"
            description="A glimpse of some digital experiences we have created for businesses across different industries."
          />

          <div className="mt-20 grid gap-8 md:grid-cols-2">

            {projects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="group overflow-hidden rounded-[30px] bg-white shadow-card"
              >

                <div className="relative overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                  <div className="absolute bottom-8 left-8 right-8 translate-y-10 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">

                    <span className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">

                      {project.category}

                    </span>

                    <h3 className="mt-5 text-3xl font-bold text-white">

                      {project.title}

                    </h3>

                    <button className="mt-6 inline-flex items-center gap-3 font-semibold text-secondary">

                      View Project

                      <FaArrowRight />

                    </button>

                  </div>

                </div>

              </motion.div>
            ))}

          </div>

          <div className="mt-16 text-center">

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-white transition hover:bg-secondary hover:text-primary"
            >
              View Complete Portfolio

              <FaArrowRight />

            </Link>

          </div>

        </Container>
      </section>
    </Reveal>

    </PageTransition>
  );
};

export default PortfolioPreview;