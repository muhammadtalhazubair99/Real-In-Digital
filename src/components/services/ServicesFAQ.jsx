import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const faqs = [
  {
    question: "How long does it take to complete a website?",
    answer:
      "The timeline depends on the project scope. A standard business website usually takes 2–4 weeks, while larger custom or e-commerce projects can take 6–12 weeks.",
  },
  {
    question: "Do you provide website maintenance after launch?",
    answer:
      "Yes. We provide ongoing maintenance, security updates, backups, bug fixes and technical support to keep your website running smoothly.",
  },
  {
    question: "Will my website be mobile responsive?",
    answer:
      "Absolutely. Every website we build is fully responsive and optimized for desktops, tablets and mobile devices.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We can redesign outdated websites with a modern UI/UX while improving speed, SEO and overall performance.",
  },
  {
    question: "Do you offer SEO services?",
    answer:
      "Yes. We provide on-page SEO, technical SEO, keyword optimization and performance improvements to help your website rank better on search engines.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work with businesses across the UK, USA, Europe, GCC countries and clients worldwide through online collaboration.",
  },
];

const ServicesFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="py-28 bg-white">
      <Container>

        <SectionHeading
          subtitle="Frequently Asked Questions"
          title="Everything You Need To Know"
          description="Here are answers to the questions our clients ask most often before starting a project."
        />

        <div className="mx-auto mt-20 max-w-4xl space-y-6">

          {faqs.map((faq, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-card transition-all duration-300 hover:shadow-xl"
            >

              {/* Question */}

              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between px-8 py-6 text-left"
              >

                <h3 className="pr-5 text-lg font-semibold text-primary md:text-xl">
                  {faq.question}
                </h3>

                <motion.div
                  animate={{
                    rotate: activeIndex === index ? 180 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary"
                >
                  <FaChevronDown />
                </motion.div>

              </button>

              {/* Answer */}

              <AnimatePresence>

                {activeIndex === index && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      height: 0,
                    }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                    }}
                    exit={{
                      opacity: 0,
                      height: 0,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                    className="overflow-hidden"
                  >

                    <div className="border-t border-slate-100 px-8 py-6">

                      <p className="leading-8 text-paragraph">
                        {faq.answer}
                      </p>

                    </div>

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

export default ServicesFAQ;