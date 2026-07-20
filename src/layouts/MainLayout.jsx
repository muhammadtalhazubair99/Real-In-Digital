import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingButtons from "../components/common/FloatingButtons";
import BackToTop from "../components/common/BackToTop";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <main className="pt-24">
        {children}
      </main>

      <FloatingButtons />

      <BackToTop />

      <Footer />
    </>
  );
};

export default MainLayout;