import React from "react";
import "./ProductGrid.css";

const products = [
  { name: "Product 1", price: "₹999", image: "https://rukminim1.flixcart.com/image/150/150/k3p2iq80/shirt/..." },
  { name: "Product 2", price: "₹499", image: "https://rukminim1.flixcart.com/image/150/150/k3p2iq80/shirt/..." },
  { name: "Product 3", price: "₹1299", image: "https://rukminim1.flixcart.com/image/150/150/k3p2iq80/shirt/..." },
];

const ProductGrid: React.FC = () => {
  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <div className="product-card" key={index}>
          <img src={product.image} alt={product.name} />
          <h4>{product.name}</h4>
          <p>{product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
