import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Container from "../common/Container";

import client1 from "../../assets/images/home/client-1.png";
import client2 from "../../assets/images/home/client-2.png";
import client3 from "../../assets/images/home/client-3.png";
import client4 from "../../assets/images/home/client-4.png";

const countries = [
  "🇬🇧 United Kingdom",
  "🇺🇸 United States",
  "🇦🇪 Gulf Region",
  "🇪🇺 Europe",
];

const features = [
  {
    title: "Premium Quality",
    desc: "Modern websites built with clean code and exceptional user experience.",
  },
  {
    title: "Fast Delivery",
    desc: "Projects delivered on time without compromising quality.",
  },
  {
    title: "Reliable Support",
    desc: "Long-term maintenance and continuous technical assistance.",
  },
];

const clients = [
  client1,
  client2,
  client3,
  client4,
];

const Trusted = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % clients.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // show 2 cards at a time
  const visible = [];
  for (let i = 0; i < 3; i++) {
    visible.push(clients[(index + i) % clients.length]);
  }

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <Container>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-secondary/10 px-5 py-2 font-semibold text-primary">
            Trusted Worldwide
          </span>

          <h2 className="mt-5 text-4xl font-bold text-primary md:text-5xl">
            Delivering Digital Excellence Across The Globe
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-paragraph">
            Real In Digital provides professional digital services globally.
          </p>
        </motion.div>

        {/* Countries */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {countries.map((country, index) => (
            <div
              key={index}
              className="rounded-full border border-gray-200 bg-white px-6 py-3 font-semibold shadow-card"
            >
              {country}
            </div>
          ))}
        </div>

       {/* CLIENT SLIDER (FULL IMAGE CARD FIX) */}
<div className="mt-20 overflow-hidden">
  <div className="flex gap-6 transition-all duration-700">

    {visible.map((img, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 h-44 md:h-52 lg:h-56 bg-white rounded-3xl shadow-card overflow-hidden"
      >
        <div className="flex-1 h-44 md:h-52 lg:h-56 bg-white rounded-3xl shadow-card overflow-hidden">
  
  <div className="w-full h-full flex items-center justify-center rounded-3xl overflow-hidden">
    <img
      src={img}
      alt="client"
      className="max-w-full max-h-full object-contain rounded-3xl"
    />
  </div>

</div>
      </motion.div>
    ))}

  </div>
</div>
        {/* Features */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white p-8 shadow-card"
            >
              <h3 className="text-2xl font-bold text-primary">
                {feature.title}
              </h3>

              <p className="mt-4 leading-8 text-paragraph">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Trusted;