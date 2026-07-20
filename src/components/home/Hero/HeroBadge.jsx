const HeroBadge = ({ children }) => {
  return (
    <span className="inline-flex items-center rounded-full border border-secondary/20 bg-secondary/10 px-4 py-2 text-sm font-semibold text-primary">
      {children}
    </span>
  );
};

export default HeroBadge;