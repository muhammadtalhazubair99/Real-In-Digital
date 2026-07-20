import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  // FaArrowRight,
  FaPlay,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";

import Container from "../common/Container";
import Button from "../common/Button";

import heroMain from "../../assets/images/home/hero-main.png";

const Hero = () => {

    const [mousePosition, setMousePosition] = useState({
  x: 0,
  y: 0,
});

useEffect(() => {
  const handleMouseMove = (e) => {
    setMousePosition({
      x: (e.clientX / window.innerWidth - 0.5) * 30,
      y: (e.clientY / window.innerHeight - 0.5) * 30,
    });
  };

  window.addEventListener("mousemove", handleMouseMove);

  return () =>
    window.removeEventListener("mousemove", handleMouseMove);
}, []);

  return (
    <section className="relative overflow-hidden bg-hero pt-20 pb-32">
      {/* Animated Background */}

<div className="absolute inset-0 overflow-hidden">

  <motion.div
    animate={{
      rotate: 360,
    }}
    transition={{
      duration: 80,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute -left-60 -top-60 h-[700px] w-[700px] rounded-full bg-secondary/10 blur-[150px]"
  />

  <motion.div
    animate={{
      rotate: -360,
    }}
    transition={{
      duration: 100,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute -right-60 top-20 h-[650px] w-[650px] rounded-full bg-primary/10 blur-[170px]"
  />

  <motion.div
    animate={{
      y: [0, -40, 0],
    }}
    transition={{
      duration: 7,
      repeat: Infinity,
    }}
    className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/5 blur-[130px]"
  />

</div>

      {/* Background Blur */}

        {/* Grid Pattern */}

        <div
           className="absolute inset-0 opacity-[0.04]"
          style={{
           backgroundImage: `
           linear-gradient(#0E1F4D 1px, transparent 1px),
           linear-gradient(90deg,#0E1F4D 1px, transparent 1px)
          `,
            backgroundSize: "60px 60px",
           }}
        />

      {/* Floating Glow */}

      <div className="absolute top-24 right-20 h-72 w-72 rounded-full bg-secondary/10 blur-[120px] animate-pulseSlow"></div>

      <div className="absolute bottom-10 left-20 h-72 w-72 rounded-full bg-primary/10 blur-[140px] animate-pulseSlow"></div>

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-secondary/20 blur-[140px]" />

      <div className="absolute right-0 top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[160px]" />

      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/5 blur-[180px]" />

      <Container>

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            {/* Badge */}

            <div className="glow inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-white px-5 py-2 shadow-card">

              <FaCheckCircle className="text-secondary" />

              <span className="font-semibold text-primary">

                Turning Ideas Into Digital Success

              </span>

            </div>

            {/* Heading */}

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: .2,
                duration: .8,
              }}
              className="mt-8 font-heading text-5xl font-extrabold leading-tight text-primary lg:text-5xl"
            >
              Build The Future Of
              <span className="text-gradient">
                {" "}Digital Excellence{" "}
              </span>

              With Confidence.
            </motion.h1>

            {/* Paragraph */}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: .4,
              }}
              className="mt-8 max-w-xl text-lg leading-9 text-paragraph"
            >
              We create premium websites, high-converting
              e-commerce stores, branding strategies and digital
              marketing campaigns that help businesses grow across
              the UK, USA, Europe and Gulf region.
            </motion.p>

            {/* Buttons */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: .6,
              }}
              className="mt-10 flex flex-wrap gap-5"
            >

              <Button>
                <a
  href="#contact">
  Start Your Project
</a>
              </Button>

              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-3 font-semibold text-primary"
              >

                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">

                  <FaPlay />

                </span>

                View Portfolio

              </Link>

            </motion.div>

            {/* Bottom Stats */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: .8,
              }}
              className="mt-14 flex flex-wrap gap-10"
            >

              <div>

                <h3 className="text-4xl font-bold text-primary">

                  50+

                </h3>

                <p className="mt-2 text-paragraph">

                  Successful Projects

                </p>

              </div>

              <div>

                <h3 className="text-4xl font-bold text-primary">

                  20+

                </h3>

                <p className="mt-2 text-paragraph">

                  Happy Clients

                </p>

              </div>

              <div>

                <div className="flex gap-1 text-secondary">

                  <FaStar />

                  <FaStar />

                  <FaStar />

                  <FaStar />

                  <FaStar />

                </div>

                <p className="mt-2 text-paragraph">

                  Trusted Worldwide

                </p>

              </div>

            </motion.div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: .9,
            }}
            className="relative"
          >

              <motion.img
  src={heroMain}
  alt="Hero"
  animate={{
    x: mousePosition.x,
    y: mousePosition.y,
  }}
  transition={{
    type: "spring",
    stiffness: 40,
  }}
  className="relative z-10 mx-auto w-full max-w-xl animate-float drop-shadow-2xl"
/>


            {/* Dashboard Card */}

<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: 0.8,
    duration: 0.8,
  }}
  className="absolute left-0 top-10 z-20 hidden w-64 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-premium backdrop-blur-xl lg:block"
>
  <div className="flex items-center justify-between">
    <div>
      <p className="text-sm text-paragraph">
        Revenue Growth
      </p>

      <h3 className="mt-2 text-3xl font-bold text-primary">
        +185%
      </h3>
    </div>

    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-xl font-bold">
      🚀
    </div>
  </div>

  <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200">
    <div className="h-full w-[85%] rounded-full bg-secondary"></div>
  </div>

  <p className="mt-3 text-sm text-paragraph">
    Average business growth achieved through our digital strategies.
  </p>
</motion.div>

{/* Analytics Card */}

<motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{
    delay: 1,
    duration: 0.8,
  }}
  className="absolute right-0 top-40 z-20 hidden w-60 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-premium backdrop-blur-xl lg:block"
>
  <p className="text-sm text-paragraph">
    Website Performance
  </p>

  <h3 className="mt-3 text-3xl font-bold text-primary">
    98%
  </h3>

  <div className="mt-5 flex gap-2">
    <div className="h-20 w-3 rounded-full bg-primary"></div>
    <div className="h-14 w-3 rounded-full bg-secondary"></div>
    <div className="h-24 w-3 rounded-full bg-primary"></div>
    <div className="h-16 w-3 rounded-full bg-secondary"></div>
    <div className="h-28 w-3 rounded-full bg-primary"></div>
  </div>
</motion.div>

{/* Client Card */}

<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: 1.2,
    duration: 0.8,
  }}
  className="absolute bottom-5 left-10 z-20 hidden w-72 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-premium backdrop-blur-xl lg:block"
>
  <div className="flex items-center gap-4">
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-xl">
      ⭐
    </div>

    <div>
      <h4 className="font-bold text-primary">
        5.0 Client Rating
      </h4>

          <p className="text-sm text-paragraph">
              Trusted by businesses worldwide
          </p>
        </div>
      </div>

        <div className="mt-5 flex -space-x-3">
        <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-300"></div>
        <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-400"></div>
        <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-500"></div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-primary text-xs text-white">
      +20
    </div>
  </div>
</motion.div>


          </motion.div>

        </div>

{/* Trust Bar */}

<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: 1.3,
    duration: 0.8,
  }}
  className="mt-24"
>
  <div className="rounded-[30px] border border-white/50 bg-white/70 p-8 shadow-premium backdrop-blur-xl">

    <div className="grid gap-8 md:grid-cols-5 text-center">

      <div>
        <h4 className="text-3xl font-bold text-primary">
          UK
        </h4>

        <p className="mt-2 text-sm text-paragraph">
          Business Clients
        </p>
      </div>

      <div>
        <h4 className="text-3xl font-bold text-primary">
          USA
        </h4>

        <p className="mt-2 text-sm text-paragraph">
          Growing Brands
        </p>
      </div>

      <div>
        <h4 className="text-3xl font-bold text-primary">
          Gulf
        </h4>

        <p className="mt-2 text-sm text-paragraph">
          Company Solutions
        </p>
      </div>

      <div>
        <h4 className="text-3xl font-bold text-primary">
          Europe
        </h4>

        <p className="mt-2 text-sm text-paragraph">
          Startup Support
        </p>
      </div>

      <div>
        <h4 className="text-3xl font-bold text-secondary">
          24/7
        </h4>

        <p className="mt-2 text-sm text-paragraph">
          Online Support
        </p>
      </div>

    </div>

  </div>
</motion.div>

      </Container>
      {/* Scroll Indicator */}

<div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">

  <div className="flex flex-col items-center">

    <span className="mb-3 text-xs uppercase tracking-[6px] text-primary">
      Scroll
    </span>

    <div className="flex h-14 w-8 justify-center rounded-full border-2 border-primary">

      <div className="mt-2 h-3 w-1 rounded-full bg-secondary animate-bounce"></div>

    </div>

  </div>

</div>
{/* .................. */}
<svg
  className="absolute bottom-0 left-0 w-full"
  viewBox="0 0 1440 120"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    fill="#ffffff"
    d="M0 64L80 69.3C160 75 320 85 480 80C640 75 800 53 960 53.3C1120 53 1280 75 1360 85.3L1440 96V120H1360C1280 120 1120 120 960 120C800 120 640 120 480 120C320 120 160 120 80 120H0V64Z"
  />
</svg>

    </section>
  );
};

export default Hero;