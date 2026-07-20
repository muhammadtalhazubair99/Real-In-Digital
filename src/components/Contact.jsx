import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import Container from "./Container";
import PageTransition from "./common/PageTransition";

// ============================
// EMAILJS ENV VARIABLES
// ============================

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = () => {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form.current,
        PUBLIC_KEY
      );

      console.log("SUCCESS:", result.text);

      toast.success(
        "Your message has been sent successfully! 🚀"
      );

      form.current.reset();
    } catch (error) {
      console.error(error);

      toast.error(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <section
        id="contact"
        className="bg-[#08152F] py-28 text-white"
      >
        <Container>

          {/* Heading */}

          <div className="mb-14 text-center">

            <h2 className="text-4xl font-bold text-white">
              Get Free Consultation
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/70">
              Let's build something amazing together.
              Tell us about your project and our team
              will contact you within 24 hours.
            </p>

          </div>

          <div className="grid gap-12 lg:grid-cols-2">

            {/* LEFT SIDE */}

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              {/* Honeypot (Spam Protection) */}

              <input
                type="text"
                name="website"
                autoComplete="off"
                tabIndex="-1"
                className="hidden"
              />

              {/* Name */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/10 bg-[#0E1F4D] p-4 text-white outline-none transition focus:border-[#D3B13F]"
                />
              </div>

              {/* Email */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/10 bg-[#0E1F4D] p-4 text-white outline-none transition focus:border-[#D3B13F]"
                />
              </div>

              {/* Subject */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Project Type
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="Website, E-Commerce, Marketing..."
                  className="w-full rounded-xl border border-white/10 bg-[#0E1F4D] p-4 text-white outline-none transition focus:border-[#D3B13F]"
                />
              </div>

              {/* Message */}

              <div>
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows="6"
                  required
                  placeholder="Tell us about your project..."
                  className="w-full rounded-xl border border-white/10 bg-[#0E1F4D] p-4 text-white outline-none transition focus:border-[#D3B13F]"
                />
              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#D3B13F] py-4 font-semibold text-black transition hover:scale-[1.02] hover:bg-[#e2c357] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Sending Message..." : "Send Request"}
              </button>

            </form>

            {/* RIGHT SIDE */}

            <div className="space-y-8">
              {/* Contact Card */}

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

                <h3 className="mb-6 text-2xl font-bold text-[#D3B13F]">
                  Contact Information
                </h3>

                <div className="space-y-5 text-white/80">

                  <div>
                    <h4 className="mb-1 font-semibold text-white">
                      Email
                    </h4>

                    <a
                      href="mailto:muhammadtalhazubair99@gmail.com"
                      className="transition hover:text-[#D3B13F]"
                    >
                      muhammadtalhazubair99@gmail.com
                    </a>
                  </div>

                  <div>
                    <h4 className="mb-1 font-semibold text-white">
                      WhatsApp
                    </h4>

                    <a
                      href="https://wa.me/97338471254"
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-[#D3B13F]"
                    >
                      +973 38471254
                    </a>

                    <br />

                    <a
                      href="https://wa.me/923085923167"
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-[#D3B13F]"
                    >
                      +92 308 5923167
                    </a>
                  </div>

                  <div>
                    <h4 className="mb-1 font-semibold text-white">
                      LinkedIn
                    </h4>

                    <a
                      href="https://www.linkedin.com/in/muhammad-talha-zubair-a55005379/"
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-[#D3B13F]"
                    >
                      View My Profile
                    </a>
                  </div>

                  <div>
                    <h4 className="mb-1 font-semibold text-white">
                      Location
                    </h4>

                    <p>East Riffa, Kingdom of Bahrain</p>
                  </div>

                </div>

              </div>

              {/* Google Map */}

              <div className="h-[320px] overflow-hidden rounded-3xl border border-white/10">

                <iframe
                  title="Bahrain Location"
                  src="https://www.google.com/maps?q=East+Riffa+Bahrain&output=embed"
                  className="h-full w-full"
                  loading="lazy"
                />

              </div>

            </div>

          </div>

        </Container>

      </section>

    </PageTransition>
  );
};

export default Contact;