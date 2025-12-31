import React, { useState } from "react";
import "./Header.css";
import { FaUser, FaHeart, FaBox, FaSignOutAlt } from "react-icons/fa";
import { IconType } from "react-icons";
import MenuDots from "./MenuDots";

type IconProps = { Icon: IconType };
const IconRenderer: React.FC<IconProps> = ({ Icon }) => <Icon className="dropdown-icon" />;

const Header: React.FC = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="header">
      <div className="left-section">
        <div className="flipkart-logo">Flipkart</div>
        <div className="explore-plus">
          Explore <span className="plus">Plus</span>
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/plus-aef861.svg"
            alt="plus"
            className="plus-icon"
          />
        </div>
      </div>

      <div className="search-box">
        <input type="text" placeholder="Search for products, brands and more" />
        <button>🔍</button>
      </div>

      <div className="right-section">
        <div
          className="login-btn-container"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <button className="login-btn">Login</button>
          {showDropdown && (
            <div className="login-dropdown">
              <ul>
                <li><IconRenderer Icon={FaUser} /> My Profile</li>
                <li><IconRenderer Icon={FaBox} /> Orders</li>
                <li><IconRenderer Icon={FaHeart} /> Wishlist</li>
                <li><IconRenderer Icon={FaSignOutAlt} /> Logout</li>
              </ul>
            </div>
          )}
        </div>

        <div className="cart">Cart</div>
        <button className="seller-btn">Become a Seller</button>
        <MenuDots />
      </div>
    </div>
  );
};

export default Header;
