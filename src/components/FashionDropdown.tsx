import React, { useState } from "react";
import { fashionCategories, Category } from "./categories";
import "./FashionDropdown.css";

const FashionDropdown: React.FC = () => {
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);

  return (
    <div
      className="fashion-dropdown"
      onMouseLeave={() => setHoveredCategory(null)}
    >
      <div
        className="dropdown-button"
        onMouseEnter={() => setHoveredCategory({ name: "Fashion" })}
      >
        Fashion
      </div>

      {hoveredCategory && (
        <div className="dropdown-content">
          {fashionCategories.map((cat) => (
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
                      {sub.children && (
                        <div className="sub-sub-dropdown">
                          {sub.children.map((item) => (
                            <div key={item.name} className="sub-sub-item">
                              {item.name}
                            </div>
                          ))}
                        </div>
                      )}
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

export default FashionDropdown;
