import Container from "./Container";
import { motion } from "framer-motion";

const Testimonials = () => {
  const reviews = [
    {
      name: "John Smith (UK)",
      text: "Excellent service! My business website looks premium and fast.",
    },
    {
      name: "Ahmed Ali (UAE)",
      text: "Great communication and modern design. Highly recommended.",
    },
    {
      name: "David Brown (USA)",
      text: "Professional work, increased my sales after website launch.",
    },
  ];

  return (
    <section className="py-20 bg-gray-950 text-white">
      <Container>

        <h2 className="text-3xl font-bold text-center mb-12">
          What Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800"
            >
              <p className="text-gray-300">"{r.text}"</p>
              <h4 className="mt-4 font-bold text-blue-400">{r.name}</h4>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Testimonials;