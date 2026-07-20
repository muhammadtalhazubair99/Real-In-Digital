import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
import { FaHome, FaArrowLeft } from "react-icons/fa";

import Container from "../components/common/Container";
import Button from "../components/common/Button";

const NotFound = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#08142F] via-[#0E1F4D] to-[#132C69]">

      {/* Background Blobs */}

      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >

          {/* 404 */}

          <h1 className="text-[120px] font-extrabold leading-none text-secondary md:text-[180px]">
            404
          </h1>

          <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Oops! Page Not Found
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
            The page you are looking for may have been moved, deleted,
            or the URL may be incorrect. Let's get you back on track.
          </p>

          {/* Buttons */}

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

            <Button
              to="/"
              className="!bg-secondary !text-primary hover:!bg-white"
            >
              <FaHome />
              Back To Home
            </Button>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-primary"
            >
              <FaArrowLeft />
              Go Back
            </button>

          </div>

        </motion.div>

      </Container>

    </section>
  );
};

export default NotFound;