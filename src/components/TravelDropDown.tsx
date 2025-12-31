import React from "react";
import "./Dropdown.css";

// Example Travel links
const travelItems = [
  {
    category: "Flights",
    links: ["Domestic Flights", "International Flights", "Flight Deals"],
  },
  {
    category: "Hotels",
    links: ["Domestic Hotels", "International Hotels", "Hotel Deals"],
  },
  {
    category: "Holiday Packages",
    links: ["Domestic Packages", "International Packages", "Luxury Packages"],
  },
];

const TravelDropdown: React.FC = () => {
  return (
    <div className="dropdown travel-dropdown">
      {travelItems.map((section, idx) => (
        <div className="dropdown-section" key={idx}>
          <h4>{section.category}</h4>
          {section.links.map((link, i) => (
            <div className="dropdown-item" key={i}>
              {link}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default TravelDropdown;
