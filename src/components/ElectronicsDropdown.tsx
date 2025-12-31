import React, { useState } from "react";
import { electronicsCategories, Category } from "./ElectronicsCategories";
import "./ElectronicsDropdown.css";

const ElectronicsDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);

  return (
    <div
      className="electronics-dropdown"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="dropdown-button">Electronics</div>

      {isOpen && (
        <div className="dropdown-content">
          {electronicsCategories.map((cat) => (
            <div
              key={cat.name}
              className="dropdown-item"
              onMouseEnter={() => setHoveredCategory(cat)}
            >
              <div className="category-name">{cat.name}</div>

              {hoveredCategory?.name === cat.name && cat.children && (
                <div className="sub-dropdown">
                  {cat.children.map((sub) => (
                    <div key={sub.name} className="sub-dropdown-item">
                      {sub.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ElectronicsDropdown;
