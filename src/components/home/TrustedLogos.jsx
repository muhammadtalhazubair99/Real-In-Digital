import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiLaravel,
  SiShopify,
} from "react-icons/si";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";


const technologies = [
  {
    name: "HTML5",
    icon: SiReact,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: SiReact,
    color: "#1572B6",
  },
  {
    name: "JavaScript",
    icon: SiReact,
    color: "#F7DF1E",
  },
  {
    name: "React.js",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#111111",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#3C873A",
  },
  {
    name: "Express.js",
    icon: SiNodedotjs,
    color: "#000000",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
  },
  {
    name: "Meta Ads",
    icon: SiShopify,
    color: "#0866FF",
  },
  {
    name: "Google",
    icon: SiLaravel,
    color: "#4285F4",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "WordPress",
    icon: SiShopify,
    color: "#21759B",
  },
  {
    name: "Theme Customization",
    icon: SiLaravel,
    color: "#7C3AED",
  },
  {
    name: "MS Office",
    icon: SiReact,
    color: "#D83B01",
  },
  {
    name: "Canva",
    icon: SiReact,
    color: "#00C4CC",
  },
];


const TrustedLogos = () => {

  return (
    <section className="bg-white py-24">

      <Container>

        <SectionHeading
          subtitle="Technologies"
          title="Technologies & Tools We Work With"
          description="We use modern technologies and tools to build professional digital solutions."
        />


        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">

          {technologies.map((item,index)=>{

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="
                group
                rounded-3xl
                border
                border-slate-200
                bg-white
                px-6
                py-8
                text-center
                shadow-md
                transition-all
                duration-500
                hover:-translate-y-2
                hover:shadow-xl
                "
              >

                <Icon
                  size={50}
                  color={item.color}
                />

                <h3 className="mt-5 font-bold text-primary">
                  {item.name}
                </h3>

              </div>

            );

          })}

        </div>

      </Container>

    </section>
  );
};


export default TrustedLogos;