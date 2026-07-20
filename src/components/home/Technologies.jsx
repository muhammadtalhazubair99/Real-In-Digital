import { useState, useEffect, useRef } from "react";

const baseTech = [
  { name: "React JS", color: "border-cyan-400 text-cyan-500", label: "React" },
  { name: "Node JS", color: "border-green-500 text-green-600", label: "Node" },
  { name: "Express", color: "border-gray-400 text-gray-700", label: "Express" },
  { name: "MongoDB", color: "border-green-600 text-green-700", label: "Mongo" },
  { name: "Laravel", color: "border-red-500 text-red-500", label: "Laravel" },
  { name: "Shopify", color: "border-green-400 text-green-500", label: "Shopify" },
  { name: "WordPress", color: "border-blue-500 text-blue-600", label: "WP" },
  { name: "Google Ads", color: "border-red-400 text-red-500", label: "Google" },
  { name: "Meta Ads", color: "border-blue-600 text-blue-500", label: "Meta" },
  { name: "Figma", color: "border-pink-400 text-pink-500", label: "Figma" },
  { name: "Photoshop", color: "border-blue-800 text-blue-700", label: "PS" },
  { name: "Tailwind CSS", color: "border-sky-400 text-sky-500", label: "Tailwind" },
  { name: "JavaScript", color: "border-yellow-400 text-yellow-500", label: "JS" },
];

// Infinite loop k liye shuru k 6 cards ko aakhir me clone kar rahe hain
const tech = [...baseTech, ...baseTech.slice(0, 6)];

const Technologies = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const sliderRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }, 2000); // Har 2 second baad chalay ga

    return () => clearInterval(timer);
  }, []);

  // Jab slider cloned items par pohnche to chupke se wapas 0 par shift karein
  useEffect(() => {
    if (currentIndex === baseTech.length) {
      setTimeout(() => {
        setIsTransitioning(false); // Animation temporary band karein
        setCurrentIndex(0); // Chupke se pehle card par le aayein
      }, 500); // 500ms transition duration k baad
    }
  }, [currentIndex]);

  return (
    <section className="py-28 bg-white overflow-hidden w-full">
      <div className="max-w-[1400px] mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Technologies
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Powered By Modern Technologies
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            We use the latest development tools and marketing platforms to deliver high-quality digital solutions.
          </p>
        </div>

        {/* Outer Viewport */}
        <div className="relative w-full overflow-hidden mt-20">
          
          {/* Inner Container */}
          <div
            ref={sliderRef}
            className="flex"
            style={{
              transform: `translateX(-${currentIndex * (100 / 6)}%)`,
              transition: isTransitioning ? "transform 500ms ease-in-out" : "none",
            }}
          >
            {tech.map((item, index) => (
              <div
                key={index}
                className="w-1/2 md:w-1/3 lg:w-[16.666%] px-2 flex-shrink-0"
              >
                <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col items-center justify-center text-center h-[170px]">
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-base font-bold mb-3 ${item.color}`}>
                    {item.label[0]}
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 truncate w-full">
                    {item.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Technologies;