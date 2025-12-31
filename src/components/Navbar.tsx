import React, { useState } from "react";
import "./Navbar.css";

import grocery from "../images/grocery.png";
import mobiles from "../images/mobiles.png";
import fashion from "../images/fashion.png";
import electronics from "../images/electronics.png";
import home from "../images/home.png";
import appliances from "../images/appliances.png";
import travel from "../images/travel.png";
import topOffers from "../images/top-offers.png";

import FashionDropdown from "./FashionDropdown";

const navItems = [
  { label: "Grocery", img: grocery },
  { label: "Mobiles", img: mobiles },
  { label: "Fashion", img: fashion, hasDropdown: true }, // Flag for dropdown
  { label: "Electronics", img: electronics },
  { label: "Home", img: home },
  { label: "Appliances", img: appliances },
  { label: "Travel", img: travel },
  { label: "Top Offers", img: topOffers },
];

const Navbar: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className="navbar">
      {navItems.map((item, index) => (
        <div
          className="nav-item"
          key={index}
          onMouseEnter={() => setHoveredItem(item.label)}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <img src={item.img} alt={item.label} />
          <span>{item.label}</span>

          {/* Show FashionDropdown only on hover */}
          {item.hasDropdown && hoveredItem === item.label && <FashionDropdown />}
        </div>
      ))}
    </div>
  );
};

export default Navbar;
