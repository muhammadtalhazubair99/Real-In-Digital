import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Loader from "./components/common/Loader";
import ScrollProgress from "./components/common/ScrollProgress";
import SEO from "./components/common/SEO";

function App() {
  const location = useLocation();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO />

      <ScrollProgress />

      <Loader loading={loading} />

      {!loading && (
        <MainLayout>
          <AnimatePresence mode="wait">
            <Routes
              location={location}
              key={location.pathname}
            >
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </MainLayout>
      )}
    </>
  );
}

export default App;