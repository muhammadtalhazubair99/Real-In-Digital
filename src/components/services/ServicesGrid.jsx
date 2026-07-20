import { motion } from "framer-motion";
import {
//   FaArrowRight,
  FaCheckCircle,
  FaCode,
  FaShoppingCart,
  FaBullhorn,
  FaChartLine,
  FaSearch,
  FaPalette,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";

import webImg from "../../assets/images/services/web-development.png";
import ecommerceImg from "../../assets/images/services/E-Commerce-Website.png";
import marketingImg from "../../assets/images/services/Dig-Marketing.png";
import socialImg from "../../assets/images/services/Social-Media-Handling.png";
import seoImg from "../../assets/images/services/seo.png";
import brandingImg from "../../assets/images/services/Brand-Strategy.png";

const services = [
  {
    id: 1,
    title: "Web Development",
    icon: <FaCode />,
    image: webImg,
    description:
      "Modern, fast and responsive websites built with the latest technologies for businesses of every size.",
    features: [
      "Responsive Design",
      "React Development",
      "Business Websites",
      "Landing Pages",
    ],
  },

  {
    id: 2,
    title: "E-Commerce Solutions",
    icon: <FaShoppingCart />,
    image: ecommerceImg,
    description:
      "Professional online stores designed to maximize sales and provide an outstanding shopping experience.",
    features: [
      "Online Store",
      "Payment Gateway",
      "Product Management",
      "Order Tracking",
    ],
  },

  {
    id: 3,
    title: "Digital Marketing",
    icon: <FaBullhorn />,
    image: marketingImg,
    description:
      "Grow your brand with data-driven marketing strategies that generate leads and increase ROI.",
    features: [
      "Google Ads",
      "Facebook Ads",
      "Lead Generation",
      "Marketing Strategy",
    ],
  },

  {
    id: 4,
    title: "Social Media Management",
    icon: <FaChartLine />,
    image: socialImg,
    description:
      "Complete social media management including content creation, scheduling and audience engagement.",
    features: [
      "Content Creation",
      "Page Management",
      "Audience Growth",
      "Monthly Reports",
    ],
  },

  {
    id: 5,
    title: "SEO Optimization",
    icon: <FaSearch />,
    image: seoImg,
    description:
      "Improve your Google rankings with technical SEO, on-page optimization and content strategy.",
    features: [
      "Technical SEO",
      "Keyword Research",
      "On-page SEO",
      "Performance Audit",
    ],
  },

  {
    id: 6,
    title: "Brand Identity",
    icon: <FaPalette />,
    image: brandingImg,
    description:
      "Build a memorable brand with professional logos, color systems and complete visual identity.",
    features: [
      "Logo Design",
      "Brand Guidelines",
      "Business Cards",
      "Social Branding",
    ],
  },
];

const ServicesGrid = () => {
  return (
    <section
      id="services-grid"
      className="py-28 bg-slate-50"
    >
      <Container>

        <SectionHeading
          subtitle="What We Offer"
          title="Premium Digital Services For Every Business"
          description="We combine creativity, technology and strategy to deliver world-class digital solutions that help businesses grow faster."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => (

            <motion.div
              key={service.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .1,
              }}
              whileHover={{
                y: -10,
              }}
              className="group flex h-full flex-col overflow-hidden rounded-[30px] bg-white shadow-card transition-all duration-500 hover:shadow-2xl"
            >

              {/* Image */}

              <div className="overflow-hidden">

                <img
                  src={service.image}
                  alt={service.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-8">

                {/* Icon */}

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-2xl text-primary">

                  {service.icon}

                </div>

                {/* Title */}

                <h3 className="mt-6 text-2xl font-bold text-primary">

                  {service.title}

                </h3>

                {/* Description */}

                <p className="mt-4 leading-8 text-paragraph">

                  {service.description}

                </p>
                </div>

                {/* Features */}

                <div className="mt-7 space-y-3">
                {service.features.map((feature, i) => (

                  <div
                    key={i}
                    className="flex items-center gap-3"
                  >

                    <FaCheckCircle className="text-secondary" />

                    <span className="text-paragraph">

                      {feature}

                    </span>

                  </div>

                ))}

              </div>

              {/* Bottom Button */}

              <div className="mt-8">

                <Button
                  to="/contact"
                  className="w-full justify-center"
                >
                  Get Started
                </Button>

              </div>

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default ServicesGrid;