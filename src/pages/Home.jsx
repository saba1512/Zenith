import React from "react";
import Hero from "../components/Hero";
import Manifest from "../components/Manifest";
import ZenithLabs from "../components/ZenithLabs"; // ახალი კომპონენტი

const Home = () => {
  return (
    <>
      <Hero />
      <Manifest />
      <ZenithLabs />
    </>
  );
};

export default Home;