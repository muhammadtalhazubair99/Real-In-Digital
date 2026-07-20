import Container from "./Container";

const Stats = () => {
  const data = [
    { label: "Projects Completed", value: "120+" },
    { label: "Happy Clients", value: "85+" },
    { label: "Countries Served", value: "10+" },
    { label: "Support", value: "24/7" },
  ];

  return (
    <section className="py-16 bg-black text-white">
      <Container>

        <div className="grid md:grid-cols-4 gap-6 text-center">

          {data.map((item, i) => (
            <div key={i} className="p-6">
              <h2 className="text-3xl font-bold text-blue-500">
                {item.value}
              </h2>
              <p className="text-gray-400 mt-2">{item.label}</p>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
};

export default Stats;