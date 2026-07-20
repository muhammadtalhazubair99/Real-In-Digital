import { motion } from "framer-motion";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import project1 from "../../assets/images/home/project-1.png";
import project2 from "../../assets/images/home/project-2.png";
import project3 from "../../assets/images/home/project-3.png";

const projects = [
  {
    image: project1,
    category: "Web Development",
    title: "Corporate Business Website",
  },
  {
    image: project2,
    category: "E-Commerce",
    title: "Modern Online Store",
  },
  {
    image: project3,
    category: "Digital Marketing",
    title: "Marketing Campaign",
  },
];
const Portfolio = () => {
  return (
    <section className="py-28 bg-slate-50">
      <Container>
        <SectionHeading
          subtitle="Our Portfolio"
          title="Selected Work & Success Stories"
          description="A glimpse of our recent digital solutions created for businesses around the world."
        />
        <div className="grid lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-[30px] bg-white shadow-card"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100">
                </div>
              </div>
              <div className="p-8">
                <span className="text-sm font-semibold text-secondary uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-primary">
                 {project.title}
                </h3>
                <p className="mt-4 text-paragraph leading-7">
                  Beautiful, responsive and performance-focused digital experience designed for business growth.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
         <a
  href="#contact"
  className="inline-flex rounded-full bg-primary px-10 py-4 font-semibold text-white transition hover:bg-secondary hover:text-black"
>
  Start Your Project
</a>
        </div>
      </Container>
    </section>
  );
};
export default Portfolio;