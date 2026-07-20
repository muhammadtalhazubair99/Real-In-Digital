const Container = ({ children }) => {
  return (
    <div className="w-full px-[5%]">
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </div>
  );
};

export default Container;