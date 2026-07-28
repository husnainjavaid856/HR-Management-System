import Navbar from "../components/LandingPage/Navbar";
import Hero from "../components/LandingPage/Hero";
import Features from "../components/LandingPage/Features";
import HowItWorks from "../components/LandingPage/Howitworks";
// import Testimonials from "../components/LandingPage/Testimonials";
import FAQ from "../components/LandingPage/FAQ";
import Footer from "../components/LandingPage/Footer";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      {/* <Testimonials /> */}
      <FAQ />
      <Footer />
    </>
  );
};

export default LandingPage;