import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

// ================= HOME COMPONENTS =================

import Hero from "./components/home/hero/Hero";

import Destinations from "./components/home/destinations/Destinations";

import Services from "./components/home/services/Services";

import WhyChooseUs from "./components/home/whyChooseUs/WhyChooseUs";

import Packages from "./components/home/packages/Packages";

import Testimonials from "./components/home/testimonials/Testimonials";

import Stats from "./components/home/stats/Stats";

import CTA from "./components/home/cta/CTA";

// ================= PAGES =================

import About from "./pages/About";
import DestinationsPage from "./pages/Destinations";
import ServicesPage from "./pages/Services";
import PackagesPage from "./pages/Packages";
import Contact from "./pages/Contact";

// ================= DESTINATION COMPONENTS =================

import DestinationGrid from "./components/destinations/DestinationGrid";
import Domestic from "./components/destinations/domestic/Domestic";
import International from "./components/destinations/international/International";

// ================= HOME =================

const Home = () => {
  return (
    <>
      <Hero />

      <Destinations />

      <Services />

      <WhyChooseUs />

      <Packages />

      <Testimonials />

      <Stats />

      <CTA />
    </>
  );
};

// ================= APP =================

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          {/* HOME */}

          <Route path="/" element={<Home />} />

          {/* ABOUT */}

          <Route path="/about" element={<About />} />

          {/* DESTINATIONS */}

          <Route path="/destinations" element={<DestinationsPage />} />

          {/* DOMESTIC DESTINATIONS */}

          <Route
            path="/destinations/DestinationGrid"
            element={<DestinationGrid />}
          />
          <Route path="/destinations/domestic" element={<Domestic />} />
          <Route
            path="/destinations/international"
            element={<International />}
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
