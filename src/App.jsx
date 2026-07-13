import Cards from "./components/Cards";
import Cta from "./components/Cta";
import Featured from "./components/Featured";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Cards />
        <Featured />
        <HowItWorks />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  );
};

export default App;
