
import React from "react";
import { useParams, Link } from "react-router-dom";

function CategoryProducts() {
  const { category } = useParams();

  const products = [
    { name: "Paracetamol 500mg", category: "medicines", price: 25 },
    { name: "Cetirizine 10mg", category: "medicines", price: 30 },
    { name: "Digital Thermometer", category: "healthcare", price: 150 },
    { name: "Hand Sanitizer", category: "personal-care", price: 80 },
    { name: "Baby Lotion", category: "baby-care", price: 120 },
    { name: "Vitamin C Tablets", category: "vitamins", price: 100 },
    { name: "First Aid Bandage", category: "first-aid", price: 40 }
  ];

  const filteredProducts = products.filter(
    (item) => item.category === category
  );

  const heading = category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <div style={{ padding: "40px" }}>
      <Link to="/">← Back to Home</Link>

      <h1 style={{ marginTop: "30px" }}>
        {heading}
      </h1>

      <div className="category-grid">
        {filteredProducts.map((product) => (
          <div className="category-card" key={product.name}>
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p>No products available.</p>
      )}
    </div>
  );
}

export default CategoryProducts;
