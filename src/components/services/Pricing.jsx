import { motion } from "framer-motion";
import { FaCheckCircle, FaCrown } from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";

const plans = [
  {
    id: 1,
    name: "Starter",
    price: "$499",
    subtitle: "Perfect for startups & small businesses",
    featured: false,
    features: [
      "Responsive Website",
      "Up to 5 Pages",
      "Modern UI Design",
      "Basic SEO",
      "Contact Form",
      "Mobile Friendly",
      "1 Month Support",
      "Free Consultation",
    ],
  },

  {
    id: 2,
    name: "Professional",
    price: "$999",
    subtitle: "Ideal for growing businesses",
    featured: true,
    features: [
      "Everything in Starter",
      "Up to 15 Pages",
      "Premium UI/UX",
      "Advanced SEO",
      "CMS Integration",
      "Speed Optimization",
      "Google Analytics",
      "3 Months Support",
    ],
  },

  {
    id: 3,
    name: "Enterprise",
    price: "Custom",
    subtitle: "Best for large organizations",
    featured: false,
    features: [
      "Unlimited Pages",
      "Custom Web Application",
      "Advanced Security",
      "API Integration",
      "Cloud Deployment",
      "Performance Optimization",
      "Dedicated Project Manager",
      "Lifetime Consultation",
    ],
  },
];

const Pricing = () => {
  return (
    <section className="py-28 bg-slate-50">
      <Container>

        <SectionHeading
          subtitle="Pricing Plans"
          title="Flexible Packages For Every Business"
          description="Choose a package that best fits your business needs. Need something custom? Contact us for a tailored solution."
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {plans.map((plan, index) => (

            <motion.div
              key={plan.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className={`relative flex flex-col overflow-hidden rounded-[32px] border p-8 shadow-card transition-all duration-500 ${
                plan.featured
                  ? "border-secondary bg-primary text-white lg:-mt-6"
                  : "border-slate-200 bg-white"
              }`}
            >

              {/* Most Popular Badge */}

              {plan.featured && (
                <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">

                  <FaCrown />

                  Most Popular

                </div>
              )}

              {/* Package Name */}

              <h3
                className={`text-3xl font-bold ${
                  plan.featured
                    ? "text-white"
                    : "text-primary"
                }`}
              >
                {plan.name}
              </h3>

              {/* Subtitle */}

              <p
                className={`mt-3 leading-7 ${
                  plan.featured
                    ? "text-white/80"
                    : "text-paragraph"
                }`}
              >
                {plan.subtitle}
              </p>

              {/* Price */}

              <div className="mt-8">

                <span
                  className={`text-5xl font-extrabold ${
                    plan.featured
                      ? "text-secondary"
                      : "text-primary"
                  }`}
                >
                  {plan.price}
                </span>

              </div>

              {/* Divider */}

              <div
                className={`my-8 h-px ${
                  plan.featured
                    ? "bg-white/20"
                    : "bg-slate-200"
                }`}
              />

              {/* Features */}

              <div className="flex-1 space-y-4">

                {plan.features.map((feature, i) => (

                  <div
                    key={i}
                    className="flex items-center gap-3"
                  >

                    <FaCheckCircle
                      className={
                        plan.featured
                          ? "text-secondary"
                          : "text-green-500"
                      }
                    />

                    <span
                      className={
                        plan.featured
                          ? "text-white/90"
                          : "text-paragraph"
                      }
                    >
                      {feature}
                    </span>

                  </div>

                ))}

              </div>

              {/* Button */}

              <Button
                to="/contact"
                variant={plan.featured ? "primary" : "secondary"}
                className={`mt-10 w-full justify-center ${
                  plan.featured
                    ? "!bg-secondary !text-primary hover:!bg-white"
                    : ""
                }`}
              >
                Get Started
              </Button>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
};

export default Pricing;