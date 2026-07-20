import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const faqs = [
  {
    question: "What services does Real In Digital provide?",
    answer:
      "We provide Web Development, E-Commerce Solutions, Digital Marketing, SEO, Social Media Management and Branding services.",
  },
  {
    question: "How long does it take to complete a website?",
    answer:
      "Most business websites are completed within 2–4 weeks depending on the project scope and revisions.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. We offer ongoing website maintenance, security updates, backups and technical support.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We can redesign your current website with a modern UI/UX while improving speed, SEO and conversions.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work with businesses in Bahrain, GCC, UK, USA, Europe and other international markets.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-28 bg-white">
      <Container>
        <SectionHeading
          subtitle="FAQs"
          title="Frequently Asked Questions"
          description="Everything you need to know before starting your project with us."
        />

        <div className="mx-auto mt-16 max-w-4xl space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
            >
              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="flex w-full items-center justify-between p-7 text-left"
              >
                <h3 className="text-xl font-semibold text-primary">
                  {faq.question}
                </h3>

                <div className="text-secondary">
                  {active === index ? <FaMinus /> : <FaPlus />}
                </div>
              </button>

              <AnimatePresence>
                {active === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                  >
                    <p className="px-7 pb-7 leading-8 text-paragraph">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;