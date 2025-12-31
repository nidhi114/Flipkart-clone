import React, { useState } from "react";
import { groceryCategories, Category } from "./GroceryCategories";
import "./GroceryDropdown.css";

const GroceryDropdown: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  return (
    <div className="grocery-wrapper">
      {/* Grocery button */}
      <div className="grocery-btn">Grocery ▼</div>

      {/* POPUP MENU */}
      <div className="grocery-popup">
        <div className="left-menu">
          {groceryCategories.map((cat) => (
            <div
              key={cat.name}
              className="left-item"
              onMouseEnter={() => setActiveCategory(cat)}
            >
              {cat.name}
            </div>
          ))}
        </div>

        {/* RIGHT DROPDOWN */}
        {activeCategory && activeCategory.children && (
          <div className="right-menu">
            <h4>{activeCategory.name}</h4>
            {activeCategory.children.map((item) => (
              <div key={item.name} className="right-item">
                {item.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GroceryDropdown;
