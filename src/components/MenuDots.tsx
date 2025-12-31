import React, { useState } from "react";
import "./MenuDots.css";

const MenuDots: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div
      className="menu-dots-container"
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => setShowMenu(false)}
    >
      {/* Vertical Dots */}
      <div className="vertical-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Dropdown Menu */}
      {showMenu && (
        <div className="menu-dropdown">
          <ul>
            <li>Notification Preferences</li>
            <li>24×7 Customer Care</li>
            <li>Advertise</li>
            <li>Download App</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default MenuDots;



