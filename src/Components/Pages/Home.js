import React from "react";

import Hero from "../Subcom/Hero";
import Category from "../Subcom/Category";
import Sliderimg from "../Subcom/Sliderimg";
import Poster from "../Subcom/Poster";

const Home = () => {
  return (
    <div>
      <Hero />
      <Sliderimg />
      <Poster />
      <Category />
    </div>
  );
};

export default Home;
