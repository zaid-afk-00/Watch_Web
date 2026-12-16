import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Featured from "./components/Featured";
import Journey from "./components/Journey";
import Craft from "./components/Craft";
import Brands from "./components/Brands";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Overview />
      <Featured />
      <Journey />
      <Craft />
      <Brands />
      <Footer />
    </div>
  );
};

export default App;
