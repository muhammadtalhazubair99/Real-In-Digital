import { useEffect, useState } from "react";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scroll =
        window.scrollY;

      const percentage =
        (scroll / totalHeight) * 100;

      setProgress(percentage);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[99999] h-[4px] w-full bg-transparent">
      <div
        className="h-full rounded-r-full bg-[#D3B13F] transition-all duration-150"
        style={{
          width: `${progress}%`,
          boxShadow:
            "0 0 12px #D3B13F, 0 0 25px rgba(211,177,63,.6)",
        }}
      />
    </div>
  );
};

export default ScrollProgress;