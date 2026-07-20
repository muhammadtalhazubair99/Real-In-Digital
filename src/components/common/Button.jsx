import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const Button = ({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}) => {
  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 font-semibold transition-all duration-500 ease-out";

  const variants = {
    primary:
      "bg-primary text-white shadow-premium hover:-translate-y-1 hover:shadow-glow",

    secondary:
      "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
  };

  const content = (
    <>
      {/* Shine Effect */}
      <span className="absolute left-[-120%] top-0 h-full w-1/2 -skew-x-12 bg-white/20 transition-all duration-700 group-hover:left-[130%]" />

      {/* Text */}
      <span className="relative z-10 flex items-center gap-3">
        {children}

        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
     type={type}
  onClick={onClick}
  className={`${base} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
};

export default Button;