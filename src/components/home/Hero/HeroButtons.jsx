import Button from "../../common/Button";

const HeroButtons = () => {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Button to="/contact">
        Get Free Consultation
      </Button>

      <Button variant="secondary" to="/services">
        Explore Services
      </Button>
    </div>
  );
};

export default HeroButtons;