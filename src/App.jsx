import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

import Hero from "./components/hero/Hero";
import Destinations from "./components/destinations/Destinations";
import Services from "./components/services/Services";
import WhyChooseUs from "./components/whyChooseUs/WhyChooseUs";
import Packages from "./components/packages/Packages";
import Testimonials from "./components/testimonials/Testimonials";
import Stats from "./components/stats/Stats";
import CTA from "./components/cta/CTA";
import About from "./pages/About";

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

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
