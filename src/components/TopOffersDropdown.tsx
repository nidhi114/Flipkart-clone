import React from "react";
import "./TopOffersDropdown.css";

const topOffers = [
  "All Offers",
  "Mobiles & Tablets",
  "Electronics",
  "Fashion",
  "Home & Furniture",
  "TVs & Appliances",
  "Beauty & Toys",
  "Grocery",
  "Travel Offers",
];

const TopOffersDropdown: React.FC = () => {
  return (
    <div className="fk-topoffers">
      <span className="fk-nav-item">Top Offers ▾</span>

      <div className="fk-topoffers-menu">
        {topOffers.map((offer) => (
          <div key={offer} className="fk-topoffers-item">
            {offer}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopOffersDropdown;
