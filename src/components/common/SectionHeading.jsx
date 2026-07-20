const SectionHeading = ({
  subtitle,
  title,
  description,
  center = true,
}) => {
  return (
    <div className={center ? "text-center" : ""}>
      {subtitle && (
        <span className="inline-block text-[#D3B13F] uppercase tracking-[3px] font-semibold">
          {subtitle}
        </span>
      )}

      <h2 className="mt-3 text-4xl md:text-5xl font-bold text-[#0E1F4D]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-slate-600 max-w-2xl leading-8 mx-auto">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;