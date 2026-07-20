import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import Container from "../components/Container";
import PageTransition from "../components/common/PageTransition";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_d0k72cm",
        "template_cwg7wms",
        form.current,
        "9rPxgR0YewsE0fRtLpzWB"
      )
      .then(
        () => {
          setLoading(false);
          form.current.reset();
          toast.success("Message sent successfully 🚀");
        },
        (error) => {
          setLoading(false);
          console.log(error);
          toast.error("Failed to send message ❌");
        }
      );
  };

  return (
    <PageTransition>
    <section id="contact" className="py-28 bg-[#08152F] text-white">
      <Container>

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Get Free Consultation
          </h2>

          <p className="mt-4 text-white/70 max-w-2xl mx-auto leading-7">
            Let’s build something amazing together. Share your project details
            and we’ll get back within 24 hours.
          </p>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* FORM */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-5"
          >

            <input
              name="name"
              required
              placeholder="Your Name"
              className="w-full p-4 bg-[#0E1F4D] text-white rounded-xl outline-none border border-white/10 focus:border-[#D3B13F]"
            />

            <input
              name="email"
              type="email"
              required
              placeholder="Email Address"
              className="w-full p-4 bg-[#0E1F4D] text-white rounded-xl outline-none border border-white/10 focus:border-[#D3B13F]"
            />

            <input
              name="subject"
              placeholder="Project Type (Website / Marketing etc)"
              className="w-full p-4 bg-[#0E1F4D] text-white rounded-xl outline-none border border-white/10 focus:border-[#D3B13F]"
            />

            <textarea
              name="message"
              rows="5"
              required
              placeholder="Tell us about your project"
              className="w-full p-4 bg-[#0E1F4D] text-white rounded-xl outline-none border border-white/10 focus:border-[#D3B13F]"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#D3B13F] text-black font-semibold py-4 rounded-xl hover:scale-[1.02] transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Request"}
            </button>

          </form>

          {/* INFO + MAP */}
          <div className="space-y-8">

            {/* CONTACT INFO */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-[#D3B13F] mb-5">
                Contact Information
              </h3>

              <div className="space-y-3 text-white/80">

                <p>📧 <span className="text-white">muhammadtalhazubair99@gmail.com</span></p>

                <p>📱 <span className="text-white">+973 38471254</span></p>

                <p>📱 <span className="text-white">+92 308 5923167</span></p>

                <p>
                  💼
                  <a
                    href="https://www.linkedin.com/in/muhammad-talha-zubair-a55005379/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#D3B13F] ml-2 hover:underline"
                  >
                    LinkedIn Profile
                  </a>
                </p>

              </div>
            </div>

            {/* MAP (FIXED FULL + CLEAN BORDER RADIUS) */}
            <div className="rounded-3xl overflow-hidden border border-white/10 h-[300px]">
              <iframe
                title="Bahrain Location"
                src="https://www.google.com/maps?q=East+Riffa+Bahrain&output=embed"
                className="w-full h-full"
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