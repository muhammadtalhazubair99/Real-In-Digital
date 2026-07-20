const stats = [
  {
    value: "50+",
    label: "Projects Delivered",
  },
  {
    value: "20+",
    label: "Happy Clients",
  },
  {
    value: "5+",
    label: "Years Experience",
  },
];

const HeroStats = () => {
  return (
    <div className="mt-12 grid grid-cols-3 gap-6">

      {stats.map((item) => (
        <div key={item.label}>
          <h3 className="text-3xl font-bold text-primary">
            {item.value}
          </h3>

          <p className="mt-2 text-sm text-paragraph">
            {item.label}
          </p>
        </div>
      ))}

    </div>
  );
};

export default HeroStats;