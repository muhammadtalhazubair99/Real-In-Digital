// import { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

const FloatingButtons = () => {

  return (
    <div className="fixed bottom-26 right-8 z-[999] flex flex-col gap-4">

      {/* WhatsApp */}

      <a
        href="https://wa.me/97338471254"
        target="_blank"
        rel="noreferrer"
        className="group flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <FaWhatsapp className="transition group-hover:rotate-12" />
      </a>

    

    </div>
  );
};

export default FloatingButtons;