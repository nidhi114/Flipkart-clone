import React from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import ProductGrid from "./components/ProductGrid";

const App: React.FC = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Banner />
      <ProductGrid />
    </div>
  );
};

export default App;
