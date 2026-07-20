import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import PortfolioModal from "./PortfolioModal";

import project1 from "../../assets/images/portfolio/project-10.jpg";
import project2 from "../../assets/images/portfolio/project-6.png";
import project3 from "../../assets/images/portfolio/project-7.png";
import project4 from "../../assets/images/portfolio/project-8.png";
import project5 from "../../assets/images/portfolio/project-5.png";
import project6 from "../../assets/images/portfolio/project-9.png";

const filters = [
  "All",
  "Web Development",
  "E-Commerce",
  "Marketing",
];

const projects = [
  {
    id: 1,
    title: "Corporate Website",
    category: "Web Development",
    image: project1,
    description:
      "Professional business website designed with React, Tailwind CSS and modern UI/UX.",
    tech: ["React", "Tailwind CSS", "Node.js"],
    demo: "#",
    github: "#",
  },

  {
    id: 2,
    title: "Fashion Store",
    category: "E-Commerce",
    image: project2,
    description:
      "Modern online fashion store with secure checkout and premium shopping experience.",
    tech: ["React", "Node.js", "MongoDB"],
    demo: "#",
    github: "#",
  },

  {
    id: 3,
    title: "Restaurant Branding",
    category: "Marketing",
    image: project3,
    description:
      "Restaurant branding and digital marketing campaign with social media strategy.",
    tech: ["Photoshop", "Illustrator", "Meta Ads"],
    demo: "#",
    github: "#",
  },

  {
    id: 4,
    title: "Travel Agency",
    category: "Web Development",
    image: project4,
    description:
      "Responsive travel booking website with modern user interface.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    demo: "#",
    github: "#",
  },

  {
    id: 5,
    title: "Luxury Store",
    category: "E-Commerce",
    image: project5,
    description:
      "Premium ecommerce platform built for luxury products.",
    tech: ["React", "Express", "MongoDB"],
    demo: "#",
    github: "#",
  },

  {
    id: 6,
    title: "Digital Campaign",
    category: "Marketing",
    image: project6,
    description:
      "Complete digital campaign including Facebook & Google Ads.",
    tech: ["Google Ads", "Meta Ads", "Analytics"],
    demo: "#",
    github: "#",
  },
];

const PortfolioFilter = () => {

  const [active, setActive] = useState("All");

  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    active === "All"
      ? projects
      : projects.filter(
          (project) => project.category === active
        );

  return (
    <section className="py-28 bg-slate-50">

      <Container>

        <SectionHeading
          subtitle="Portfolio"
          title="Some Of Our Recent Work"
          description="Premium websites and digital solutions crafted for businesses worldwide."
        />

        {/* Filter Buttons */}

        <div className="mt-14 flex flex-wrap justify-center gap-4">

          {filters.map((filter) => (

            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`rounded-full px-6 py-3 font-medium transition-all duration-300

              ${
                active === filter
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white text-primary hover:bg-primary hover:text-white"
              }
              `}
            >
              {filter}
            </button>

          ))}

        </div>

        {/* Portfolio Grid */}

        <AnimatePresence mode="wait">

          <motion.div
            layout
            className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item) => (

              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(item)}
                className="group cursor-pointer overflow-hidden rounded-[24px] bg-white shadow-card transition-all duration-300 hover:shadow-2xl"
              >

                {/* Image */}

                <div className="relative overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-all duration-500 group-hover:opacity-100">

                    <span className="rounded-full bg-secondary px-6 py-3 font-semibold text-primary shadow-lg">

                      View Project

                    </span>

                  </div>

                </div>

                {/* Content */}

                <div className="p-7">

                  <span className="text-sm font-semibold uppercase tracking-wide text-secondary">

                    {item.category}

                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-primary">

                    {item.title}

                  </h3>

                  <p className="mt-3 line-clamp-2 text-paragraph">

                    {item.description}

                  </p>

                </div>

              </motion.div>

            ))}

          </motion.div>

        </AnimatePresence>

        {/* Portfolio Modal */}

        <PortfolioModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </Container>

    </section>
  );
};

export default PortfolioFilter;