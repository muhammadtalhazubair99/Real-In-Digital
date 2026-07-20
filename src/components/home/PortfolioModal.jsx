import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const PortfolioModal = ({ project, onClose }) => {

  useEffect(() => {
  if (project) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    document.body.style.overflow = "auto";
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [project, onClose]);

  return (
    
    <AnimatePresence >
      {project && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-md p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          
        >
          <motion.div
            initial={{ scale: .8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: .8, opacity: 0 }}
            transition={{ duration: .35 }}
            className="modal-scroll relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[30px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: .9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: .9, opacity: 0 }}
            
          >
            {/* Close */}

            <button
              onClick={onClose}
              className="sticky top-5 ml-auto mr-5 mt-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg"
            >
              <HiX size={24} />
            </button>

            {/* Image */}

            <img
              src={project.image}
              alt={project.title}
              className="h-64 w-full object-cover md:h-[420px]"
            />

            <div className="absolute left-8 top-8">

            <span className="rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-primary">
                Featured Project
              </span>
            </div>

            {/* Content */}

            <div className="p-10">

              <span className="rounded-full bg-secondary/20 px-4 py-2 text-sm font-semibold text-primary">
                {project.category}
              </span>

              <h2 className="mt-6 text-4xl font-bold text-primary">
                {project.title}
              </h2>

              <p className="mt-6 leading-8 text-paragraph">
                {project.description}
              </p>
              <div className="mt-10">

              <h3 className="text-2xl font-bold text-primary">

                  Project Features

              </h3>

                <ul className="mt-5 space-y-3 text-paragraph">

                  <li>✔ Fully Responsive Design</li>

                  <li>✔ Premium UI / UX</li>

                  <li>✔ SEO Optimized</li>

                  <li>✔ Fast Performance</li>

                  <li>✔ Mobile Friendly</li>

                  <li>✔ Secure Architecture</li>

                </ul>

          </div>

              <div className="mt-8 flex flex-wrap gap-3">

                <div className="mt-10">

  <h3 className="mb-5 text-2xl font-bold text-primary">

    Technologies Used

  </h3>

  <div className="flex flex-wrap gap-4">

    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3">

      <FaReact className="text-sky-500" />

      React

    </div>

    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3">

      <SiTailwindcss className="text-cyan-500" />

      Tailwind

    </div>

    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3">

      <FaNodeJs className="text-green-600" />

      Node.js

    </div>

    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3">

      <SiExpress />

      Express

    </div>

    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3">

      <SiMongodb className="text-green-700" />

      MongoDB

    </div>

  </div>

</div>

              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 rounded-[20px] bg-slate-50 p-6">

  <div>

    <h4 className="font-semibold text-primary">

      Client

    </h4>

    <p className="mt-2 text-paragraph">

      Real In Digital

    </p>

  </div>

  <div>

    <h4 className="font-semibold text-primary">

      Completion

    </h4>

    <p className="mt-2 text-paragraph">

      2026

    </p>

  </div>

</div>

            {/* Buttons */}
              <div className="mt-10 flex gap-4">

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-full bg-primary px-7 py-3 text-white"
                >
                  <FaExternalLinkAlt />

                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-full border-2 border-primary px-7 py-3 text-primary"
                >
                  <FaGithub />

                  GitHub
                </a>

              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PortfolioModal;