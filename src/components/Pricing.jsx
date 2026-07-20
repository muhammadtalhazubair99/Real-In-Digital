import Container from "./Container";
import { motion } from "framer-motion";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$99",
      features: [
        "Basic Website",
        "Responsive Design",
        "1 Page Landing",
        "Email Support",
      ],
    },
    {
      name: "Professional",
      price: "$299",
      features: [
        "Multi-page Website",
        "UI/UX Design",
        "SEO Setup",
        "Contact Forms",
      ],
    },
    {
      name: "Business",
      price: "$599",
      features: [
        "Full Business Website",
        "E-Commerce Setup",
        "Advanced UI",
        "Priority Support",
      ],
    },
  ];

  return (
    <section className="py-20 bg-black text-white">
      <Container>

        <h2 className="text-3xl font-bold text-center mb-12">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-blue-600 transition"
            >

              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-3xl font-bold text-blue-500 mt-2">
                {plan.price}
              </p>

              <ul className="mt-4 space-y-2 text-gray-400 text-sm">
                {plan.features.map((f, idx) => (
                  <li key={idx}>✔ {f}</li>
                ))}
              </ul>

              <button className="mt-6 w-full bg-blue-600 py-2 rounded-full hover:bg-blue-700 transition">
                Choose Plan
              </button>

            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default Pricing;