import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

import {
  FaProjectDiagram,
  FaSmile,
  FaGlobeAsia,
  FaAward,
} from "react-icons/fa";

import Container from "./Container";


const stats = [
  {
    icon: <FaProjectDiagram />,
    number: 150,
    suffix: "+",
    title: "Projects Completed",
  },
  {
    icon: <FaSmile />,
    number: 85,
    suffix: "+",
    title: "Happy Clients",
  },
  {
    icon: <FaGlobeAsia />,
    number: 12,
    suffix: "+",
    title: "Countries Served",
  },
  {
    icon: <FaAward />,
    number: 99,
    suffix: "%",
    title: "Client Satisfaction",
  },
];


const StatsSection = () => {


  const { ref, inView } = useInView({

    triggerOnce: true,
    threshold: 0.2,

  });



  return (

    <section
      ref={ref}
      className="
      py-28
      overflow-hidden
      bg-gradient-to-r
      from-[#07152F]
      via-[#0E1F4D]
      to-[#132C69]
      "
    >


      <Container>


        <div className="
        grid
        gap-8
        md:grid-cols-2
        lg:grid-cols-4
        ">


          {stats.map((item,index)=>(


            <motion.div

              key={item.title}


              initial={{
                opacity:0,
                y:50,
              }}


              animate={
                inView
                ?
                {
                  opacity:1,
                  y:0,
                }
                :
                {}
              }


              transition={{
                duration:0.6,
                delay:index * 0.15,
              }}


              whileHover={{
                y:-10,
              }}



              className="
              rounded-[28px]
              border
              border-white/10
              bg-white/10
              p-8
              text-center
              backdrop-blur-md
              transition-all
              duration-300
              hover:border-[#D3B13F]
              "
            >



              {/* Icon */}

              <div
                className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-[#D3B13F]
                text-3xl
                text-[#0E1F4D]
                "
              >

                {item.icon}

              </div>




              {/* Number */}

              <h2
                className="
                mt-8
                text-5xl
                font-bold
                text-white
                "
              >

                {inView && (

                  <CountUp
                    end={item.number}
                    duration={2}
                  />

                )}

                {item.suffix}


              </h2>




              {/* Title */}

              <p
                className="
                mt-4
                text-lg
                text-white/70
                "
              >

                {item.title}


              </p>



            </motion.div>


          ))}


        </div>


      </Container>


    </section>

  );

};


export default StatsSection;