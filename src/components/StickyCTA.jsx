import { useState, useEffect } from "react";

const StickyCTA = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-5 left-5 right-5 md:left-auto md:right-5 md:w-auto bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg flex justify-between items-center z-50">
      <p className="text-sm">Need a website or marketing?</p>

      <button className="ml-4 bg-white text-black px-4 py-1 rounded-full">
        Get Quote
      </button>
    </div>
  );
};

export default StickyCTA;