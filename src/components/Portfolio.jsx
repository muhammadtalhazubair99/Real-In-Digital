import Container from "./Container";
import { motion } from "framer-motion";

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Store",
      desc: "Modern Shopify-style online store UI",
    },
    {
      title: "Business Website",
      desc: "Corporate agency website design",
    },
    {
      title: "Social Media Dashboard",
      desc: "Analytics & management UI",
    },
    {
      title: "Restaurant Website",
      desc: "Online ordering + menu system UI",
    },
    {
      title: "Marketing Landing Page",
      desc: "High conversion landing page",
    },
    {
      title: "Brand Identity Design",
      desc: "Logo + branding system",
    },
  ];

  return (
    <section className="py-20 bg-gray-950 text-white">
      <Container>

        <h2 className="text-3xl font-bold text-center mb-12">
          Our Portfolio
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-600 transition"
            >
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-gray-400 mt-2 text-sm">{p.desc}</p>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Portfolio;