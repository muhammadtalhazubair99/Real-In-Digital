import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import logo from "../assets/images/logo1.png";
import Button from "./common/Button";



const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  // Smooth scroll function
  const scrollToSection = (id) => {
  const section = document.getElementById(id);

  if (!section) return;

  const navbarHeight = 96; // h-24 = 96px

  const sectionTop =
    section.getBoundingClientRect().top +
    window.pageYOffset -
    navbarHeight;

  window.scrollTo({
    top: sectionTop,
    behavior: "smooth",
  });

  setMobileOpen(false);
};

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-navbar"
            : "bg-transparent"
        }`}
      >
        <div className="container w-full flex h-24 bg-white shadow-sm items-center justify-between">

          {/* Logo */}
          
<Link
  to="/"
  onClick={() => scrollToSection("home")}
  className="flex items-center gap-3"
>
  <img
    src={logo}
    alt="Real In Digital"
    className="h-20 transition duration-300 hover:scale-105"
  />

  <div className="flex flex-col leading-tight">
    <h1 className="font-bold text-[20px] text-center text-[#0E1F4D]">
      REAL <span className="text-[#D3B13F]">IN </span>DIGITAL
    </h1>

    <p className="text-[#0E1F4D] text-sm mt-1">
      Turning ideas into digital success
    </p>
  </div>
</Link>
         

          {/* Desktop Menu */}
          <nav className="hidden lg:block">
           <ul className="flex items-center gap-7">

  <li>
    <button
      onClick={() => scrollToSection("home")}
      className="font-medium text-primary transition-all duration-300 hover:text-secondary"
    >
      Home
    </button>
  </li>

  {/* Services Dropdown */}
  <li className="relative">
    <button
      onClick={() => setServicesOpen(!servicesOpen)}
      className="flex items-center gap-2 font-medium text-primary transition-all duration-300 hover:text-secondary"
    >
      Services
      <FaChevronDown
        className={`transition-transform duration-300 ${
          servicesOpen ? "rotate-180" : ""
        }`}
      />
    </button>

    {servicesOpen && (
      <div className="absolute left-0 top-12 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

        <button
          onClick={() => {
            scrollToSection("why-services");
            setServicesOpen(false);
          }}
          className="block w-full px-5 py-4 text-left hover:bg-slate-50"
        >
          Why Choose Us
        </button>

        <button
          onClick={() => {
            scrollToSection("service-process");
            setServicesOpen(false);
          }}
          className="block w-full px-5 py-4 text-left hover:bg-slate-50"
        >
          Service Process
        </button>

        <button
          onClick={() => {
            scrollToSection("tech-stack");
            setServicesOpen(false);
          }}
          className="block w-full px-5 py-4 text-left hover:bg-slate-50"
        >
          Tech Stack
        </button>

        <button
          onClick={() => {
            scrollToSection("pricing");
            setServicesOpen(false);
          }}
          className="block w-full px-5 py-4 text-left hover:bg-slate-50"
        >
          Pricing
        </button>

        <button
          onClick={() => {
            scrollToSection("faq");
            setServicesOpen(false);
          }}
          className="block w-full px-5 py-4 text-left hover:bg-slate-50"
        >
          FAQ
        </button>

        <div className="border-t border-slate-200 p-4">
          <button
            onClick={() => {
              scrollToSection("contact");
              setServicesOpen(false);
            }}
            className="w-full rounded-xl bg-[#D3B13F] py-3 font-semibold text-black transition hover:opacity-90"
          >
            Free Consultation
          </button>
        </div>

      </div>
    )}
  </li>

  <li>
    <button
      onClick={() => scrollToSection("portfolio")}
      className="font-medium text-primary transition-all duration-300 hover:text-secondary"
    >
      Portfolio
    </button>
  </li>

  <li>
    <button
      onClick={() => scrollToSection("about")}
      className="font-medium text-primary transition-all duration-300 hover:text-secondary"
    >
      About
    </button>
  </li>

  <li>
    <button
      onClick={() => scrollToSection("contact")}
      className="font-medium text-primary transition-all duration-300 hover:text-secondary"
    >
      Contact
    </button>
  </li>

</ul>
          </nav>

          {/* Right Side */}
          <div className="hidden items-center gap-4 lg:flex">
             <a
              href="https://wa.me/97338471254"
              target="_blank"
              rel="noreferrer"
            >
            <Button onClick={() => scrollToSection("contact")}>           
              <FaWhatsapp/>
              Free Consultation
            </Button></a>

           

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-4xl text-primary lg:hidden"
          >
            {mobileOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
          </button>

        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-24 left-0 z-40 w-full bg-white shadow-xl transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <div className="container py-8">

          <div className="flex flex-col gap-6">

  {/* Home */}
  <button
    onClick={() => scrollToSection("home")}
    className="border-b border-slate-100 pb-3 text-left text-lg font-medium text-primary hover:text-secondary"
  >
    Home
  </button>

  {/* Services Dropdown */}
  <div className="border-b border-slate-100 pb-3">

    <button
      onClick={() =>
        setMobileServicesOpen(!mobileServicesOpen)
      }
      className="flex w-full items-center justify-between text-left text-lg font-medium text-primary hover:text-secondary"
    >
      Services

      <FaChevronDown
        className={`transition-transform duration-300 ${
          mobileServicesOpen ? "rotate-180" : ""
        }`}
      />
    </button>

    {mobileServicesOpen && (
      <div className="mt-4 ml-4 flex flex-col gap-4">

        <button
          onClick={() => {
            scrollToSection("why-services");
            setMobileOpen(false);
            setMobileServicesOpen(false);
          }}
          className="text-left text-primary hover:text-secondary"
        >
          Why Choose Us
        </button>

        <button
          onClick={() => {
            scrollToSection("service-process");
            setMobileOpen(false);
            setMobileServicesOpen(false);
          }}
          className="text-left text-primary hover:text-secondary"
        >
          Service Process
        </button>

        <button
          onClick={() => {
            scrollToSection("tech-stack");
            setMobileOpen(false);
            setMobileServicesOpen(false);
          }}
          className="text-left text-primary hover:text-secondary"
        >
          Tech Stack
        </button>

        <button
          onClick={() => {
            scrollToSection("pricing");
            setMobileOpen(false);
            setMobileServicesOpen(false);
          }}
          className="text-left text-primary hover:text-secondary"
        >
          Pricing
        </button>

        <button
          onClick={() => {
            scrollToSection("faq");
            setMobileOpen(false);
            setMobileServicesOpen(false);
          }}
          className="text-left text-primary hover:text-secondary"
        >
          FAQ
        </button>

      </div>
    )}

  </div>

  {/* Portfolio */}
  <button
    onClick={() => scrollToSection("portfolio")}
    className="border-b border-slate-100 pb-3 text-left text-lg font-medium text-primary hover:text-secondary"
  >
    Portfolio
  </button>

  {/* About */}
  <button
    onClick={() => scrollToSection("about")}
    className="border-b border-slate-100 pb-3 text-left text-lg font-medium text-primary hover:text-secondary"
  >
    About
  </button>

  {/* Contact */}
  <button
    onClick={() => scrollToSection("contact")}
    className="border-b border-slate-100 pb-3 text-left text-lg font-medium text-primary hover:text-secondary"
  >
    Contact
  </button>

  {/* CTA Button */}
  <Button
    onClick={() => {
      scrollToSection("contact");
      setMobileOpen(false);
    }}
    className="mt-4 w-full"
  >
    Free Consultation
  </Button>

</div>

        </div>
      </div>
    </>
  );
};

export default Navbar;