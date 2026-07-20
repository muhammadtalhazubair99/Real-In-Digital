import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  FaProjectDiagram,
  FaSmile,
  FaGlobeAsia,
  FaAward,
} from "react-icons/fa";

import Container from "../common/Container";

const stats = [
  {
    icon: <FaProjectDiagram />,
    number: 50,
    suffix: "+",
    title: "Projects Delivered",
  },
  {
    icon: <FaSmile />,
    number: 20,
    suffix: "+",
    title: "Happy Clients",
  },
  {
    icon: <FaGlobeAsia />,
    number: 4,
    suffix: "+",
    title: "Countries Served",
  },
  {
    icon: <FaAward />,
    number: 98,
    suffix: "%",
    title: "Client Satisfaction",
  },
];

const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="py-28 bg-primary text-white"
    >
      <Container>

        <div className="text-center">

          <span className="inline-block rounded-full bg-white/10 px-5 py-2 font-semibold">
            Our Achievements
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold">
            Numbers That Reflect Our Commitment
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/80 leading-8">
            Every project represents our dedication to delivering
            high-quality digital solutions and long-term value.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => (

            <div
              key={item.title}
              className="rounded-3xl bg-white/10 p-8 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:bg-white/15"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-3xl text-black">

                {item.icon}

              </div>

              <h3 className="mt-8 text-5xl font-bold">

                {inView && (
                  <CountUp
                    end={item.number}
                    duration={2.5}
                  />
                )}

                {item.suffix}

              </h3>

              <p className="mt-4 text-white/80">

                {item.title}

              </p>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
};

export default Stats;

