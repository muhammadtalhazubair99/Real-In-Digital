import { useState, useEffect } from "react";

import client1 from "../../assets/images/testimonials/client-1.png";
import client2 from "../../assets/images/testimonials/client-2.png";
import client3 from "../../assets/images/testimonials/client-3.png";
import client4 from "../../assets/images/testimonials/client-4.png";

const baseTestimonials = [
  {
    image: client1,
    name: "Sarah Johnson",
    company: "United Kingdom",
    review:
      "Real In Digital transformed our online presence with an exceptional website. Professional communication, fast delivery and outstanding quality.",
  },
  {
    image: client2,
    name: "Ahmed Al Qahtani",
    company: "Saudi Arabia",
    review:
      "Our business sales increased significantly after launching the new website and digital marketing campaign.",
  },
  {
    image: client3,
    name: "James Wilson",
    company: "United States",
    review:
      "Excellent UI/UX design and responsive development. Everything was delivered exactly as promised.",
  },
  {
    image: client4,
    name: "Mahira Hassan",
    company: "Bahrain",
    review:
      "Professional team, premium quality work and excellent support throughout the entire project.",
  },
];

// Infinite loop slider k liye array ko clone kar rahe hain (3 cards visible scenario)
const testimonials = [...baseTestimonials, ...baseTestimonials];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }, 3000); // Har 3 second baad testimonial slide hoga

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentIndex === baseTestimonials.length) {
      setTimeout(() => {
        setIsTransitioning(false); // Animation transition temporary off
        setCurrentIndex(0); // Chupke se reset to start
      }, 500);
    }
  }, [currentIndex]);

  return (
    <section className="py-28 bg-slate-50 overflow-hidden w-full">
      <div className="max-w-[1400px] mx-auto px-4">
        
        {/* Section Heading Bypass */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Client Testimonials
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Client satisfaction is at the heart of everything we do.
          </p>
        </div>

        {/* Slider Viewport */}
        <div className="relative w-full overflow-hidden mt-20">
          <div
            className="flex"
            style={{
              transform: `translateX(-${currentIndex * (100 / (window.innerWidth < 1024 ? (window.innerWidth < 768 ? 1 : 2) : 3))}%)`,
              transition: isTransitioning ? "transform 500ms ease-in-out" : "none",
            }}
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="w-full md:w-1/2 lg:w-1/3 px-4 flex-shrink-0"
              >
                <div className="rounded-[30px] bg-white p-8 shadow-md border border-slate-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between h-[340px]">
                  
                  <div>
                    {/* SVG Quote Icon */}
                    <span className="text-4xl text-indigo-500 font-serif leading-none">“</span>
                    <p className="mt-2 leading-7 text-gray-600 text-sm md:text-base">
                      {item.review}
                    </p>
                  </div>

                  <div>
                    {/* Stars Grid using Unicode */}
                    <div className="mt-4 flex text-amber-400 text-lg">
                      {"★★★★★".split("").map((star, i) => (
                        <span key={i} className="mr-0.5">{star}</span>
                      ))}
                    </div>

                    {/* User Info */}
                    <div className="mt-6 flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          // Agar image path na mile to initials placeholder show ho jaye
                          e.target.src = `https://ui-avatars.com/api/?name=${item.name}&background=random`;
                        }}
                        className="h-14 w-14 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-500 font-medium">
                          {item.company}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;