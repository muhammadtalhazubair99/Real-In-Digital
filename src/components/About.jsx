import Container from "./Container";
import ceo from "../assets/ceo.jpg";

const About = () => {
  return (
    <section className="py-20 bg-gray-950 text-white">

      <Container>
        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Image */}
          <img
            src={ceo}
            className="w-64 h-64 rounded-full object-cover border-4 border-blue-600"
          />

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold mb-4">About CEO</h2>

            <p className="text-gray-300">
              CEO: Muhammad Talha Zubair <br />
              Email: muhammadtalhazubair99@gmail.com
            </p>

            <p className="text-gray-400 mt-4">
              Real In Digital is a modern agency focused on delivering
              high-quality digital solutions for global clients.
            </p>

            <a
              href="https://linkedin.com"
              className="inline-block mt-5 border px-5 py-2 rounded-full"
            >
              LinkedIn Profile
            </a>
          </div>

        </div>
      </Container>

    </section>
  );
};

export default About;