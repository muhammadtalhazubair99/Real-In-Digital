import { motion } from "framer-motion";
import {
//   FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import project1 from "../../assets/images/portfolio/project-5.png";
import project2 from "../../assets/images/portfolio/project-6.png";
import project3 from "../../assets/images/services/Social-Media-Handling.png";
import project4 from "../../assets/images/services/Dig-Marketing.png"

const studies = [
  {
    id: 1,

    image: project1,

    title: "Corporate Business Website",

    challenge:
      "Client had an outdated website with poor user experience, slow loading speed and almost no online leads.",

    solution:
      "We completely redesigned the website using a modern UI, responsive layout, SEO best practices and performance optimization.",

    technologies: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "SEO",
    ],

    results: [
      "67% Faster Website",
      "48% More Leads",
      "Mobile Optimized",
      "SEO Ready",
    ],
    highlights: [
  "Responsive Design",
  "SEO Optimized",
  "Fast Performance",
  "Premium UI/UX",
],
  },

  {
    id: 2,

    image: project2,

    title: "Modern E-Commerce Store",

    challenge:
      "The business needed a scalable online store with better product management and higher conversion rates.",

    solution:
      "Built a premium shopping experience with optimized checkout, responsive UI and modern product presentation.",

    technologies: [
      "React",
      "Tailwind",
      "Node.js",
      "MongoDB",
    ],

    results: [
      "Higher Conversion",
      "Fast Checkout",
      "Responsive",
      "Secure Payments",
    ],
    highlights: [
  "Secure Checkout",
  "Inventory Management",
  "Mobile Shopping",
  "Payment Integration",
],
  },
  {
  id: 3,

  image: project3, // Agar Social Media ki alag image hai to uska import use karo

  title: "Social Media Management",

  challenge:
    "The client had inconsistent branding, low engagement and inactive social media platforms that failed to attract new customers.",

  solution:
    "We created a complete social media strategy including content planning, creative post designs, audience engagement and consistent brand communication across multiple platforms.",

  technologies: [
    "Facebook",
    "Instagram",
    "Canva",
    "Meta Business Suite",
  ],

  results: [
    "Higher Engagement",
    "Consistent Branding",
    "Audience Growth",
    "Professional Presence",
  ],
  highlights: [
  "Content Strategy",
  "Creative Design",
  "Audience Engagement",
  "Brand Consistency",
],
},

  {
    id: 4,

    image: project4,

    title: "Digital Marketing Campaign",

    challenge:
      "Client struggled with low online visibility and poor advertising performance across multiple platforms.",

    solution:
      "Created a complete marketing strategy including Meta Ads, Google Ads and landing page optimization.",

    technologies: [
      "Meta Ads",
      "Google Ads",
      "Analytics",
      "SEO",
    ],

    results: [
      "More Traffic",
      "Better ROI",
      "Qualified Leads",
      "Brand Awareness",
    ],
    highlights: [
  "Google Ads",
  "Meta Ads",
  "Conversion Tracking",
  "Performance Reports",
],
  },
];

const CaseStudies = () => {
  return (
    <section className="bg-slate-50 py-28">

      <Container>

        <SectionHeading
          subtitle="Case Studies"
          title="Real Business Problems. Real Digital Solutions."
          description="Every successful project starts with understanding the client's challenges and delivering measurable business results."
        />

        <div className="mt-20 space-y-20">
                      {studies.map((study, index) => (

            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid items-center gap-12 lg:grid-cols-2 ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              {/* IMAGE */}

              <div className="group overflow-hidden rounded-[32px] shadow-2xl">

                <img
                  src={study.image}
                  alt={study.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              {/* CONTENT */}

              <div>

                <span className="rounded-full bg-secondary/15 px-4 py-2 text-sm font-semibold text-secondary">
                  Case Study #{study.id}
                </span>

                <h2 className="mt-5 text-4xl font-bold text-primary">
                  {study.title}
                </h2>

                {/* Challenge */}

                <div className="mt-8">

                  <h3 className="text-xl font-bold text-primary">
                    Challenge
                  </h3>

                  <p className="mt-3 leading-8">
                    {study.challenge}
                  </p>

                </div>

                {/* Solution */}

                <div className="mt-8">

                  <h3 className="text-xl font-bold text-primary">
                    Solution
                  </h3>

                  <p className="mt-3 leading-8">
                    {study.solution}
                  </p>

                </div>

                {/* Technologies */}

                <div className="mt-8">

                  <h3 className="mb-4 text-xl font-bold text-primary">
                    Technologies
                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {study.technologies.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                </div>

                {/* Results */}

                <div className="mt-10 grid grid-cols-2 gap-4">
                                      {study.results.map((result) => (

                    <div
                      key={result}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <FaCheckCircle className="text-xl text-secondary" />

                      <span className="font-medium text-primary">
                        {result}
                      </span>
                    </div>

                  ))}
                </div>

                {/* CTA */}

               {/* PROJECT HIGHLIGHTS */}

<div className="mt-10">

  <h3 className="mb-5 text-xl font-bold text-primary">
    Project Highlights
  </h3>

  <div className="grid grid-cols-2 gap-4">

    {study.highlights.map((item) => (

      <div
        key={item}
        className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition-all duration-300 hover:border-secondary hover:bg-white hover:shadow-md"
      >
        <FaCheckCircle className="text-secondary" />

        <span className="font-medium text-primary">
          {item}
        </span>

      </div>

    ))}

  </div>

</div>

              </div>

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default CaseStudies;