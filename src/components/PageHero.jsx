const PageHero = ({ title, subtitle }) => {
  return (
    <div className="bg-primary text-white pt-32 pb-20 text-center">
      <h1 className="text-5xl font-bold text-accent">{title}</h1>
      <p className="text-gray-300 mt-4">{subtitle}</p>
    </div>
  );
};

export default PageHero;