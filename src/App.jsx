import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import Destinations from "./components/destinations/Destinations";
import Services from "./components/services/Services";
import WhyChooseUs from "./components/whyChooseUs/WhyChooseUs";
import Packages from "./components/packages/Packages";
import Testimonials from "./components/testimonials/Testimonials";
import Stats from "./components/stats/Stats";
import CTA from "./components/cta/CTA";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Destinations />

        <Services />

        <WhyChooseUs />

        <Packages />

        <Testimonials />

        <Stats />

        <CTA />
      </main>

      <Footer />
    </>
  );
}

export default App;
