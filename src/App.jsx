import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Scheme from "./pages/Scheme";
import Franchise from "./pages/Franchise";
import Legal from "./pages/Legal";
import Contact from "./pages/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#0f172a] antialiased">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <div key="site" className="flex min-h-screen flex-col overflow-hidden">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
                <Route path="/scheme" element={<Scheme />} />
                <Route path="/franchise" element={<Franchise />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}