// App.tsx — Root component: assembles all sections in order
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <ContactForm />
      <Footer />
    </>
  );
};

export default App;
