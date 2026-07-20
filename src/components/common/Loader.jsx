import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/images/logo.png";

const Loader = ({ loading }) => {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#08152F]"
        >
          {/* Logo */}
          <motion.img
            src={logo}
            alt="Real In Digital"
            className="w-32 md:w-40 rounded-3xl"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 1,
            }}
          />

          {/* Company Name */}
          <motion.h1
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: .2,
            }}
            className="mt-8 text-4xl font-extrabold tracking-widest text-white"
          >
            REAL{" "}
            <span className="text-[#D3B13F]">
              IN
            </span>{" "}
            DIGITAL
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: .5,
            }}
            className="mt-4 text-lg text-gray-300"
          >
            Turning Ideas Into Digital Success
          </motion.p>

          {/* Loading Bar */}
          <div className="mt-10 h-[6px] w-72 overflow-hidden rounded-full bg-white/20">

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="h-full w-1/2 rounded-full bg-[#D3B13F]"
            />

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;