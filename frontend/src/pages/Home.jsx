import React from "react";
import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import Popular from "../components/Popular";
import Service from "../components/Service";
import Footer from "../components/Footer";
import Menu from "../components/Menu";

const Home = () => {
  return (
    <div>
      <NavBar />
      <Menu/>
      <Hero />
      <Popular />
      <Service />
      <Footer />
    </div>
  );
};

export default Home;
