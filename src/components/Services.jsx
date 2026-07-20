import Container from "./Container";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    "Web Development",
    "E-Commerce Solutions",
    "Social Media Management",
    "Ads Campaigns",
    "Digital Marketing",
    "Brand Strategy",
  ];

  return (
    <section className="py-20 bg-black text-white">
      <Container>

        <h2 className="text-3xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-600 transition"
            >
              <h3 className="text-lg font-semibold">{item}</h3>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Services;