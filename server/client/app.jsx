

import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Inventory from "./pages/Inventory";
import Billing from "./pages/Billing";
import Expiry from "./pages/Expiry";
import Staff from "./pages/Staff";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";
import CategoryProducts from "./pages/CategoryProducts";

import "./App.css";

// MAIN APP COMPONENT

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/category/:category"
          element={<CategoryProducts />}
        />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/medicines" element={<Medicines />} />

        <Route path="/inventory" element={<Inventory />} />

        <Route path="/billing" element={<Billing />} />

        <Route path="/expiry" element={<Expiry />} />

        <Route path="/staff" element={<Staff />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Inventory from "./pages/Inventory";
import Billing from "./pages/Billing";
import Expiry from "./pages/Expiry";
import Staff from "./pages/Staff";
import NotFound from "./pages/NotFound";
import Reports from "./pages/Reports";
import CategoryProducts from "./pages/CategoryProducts";
import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./pages/Login";
import CategoryProducts from "./pages/CategoryProducts";

import "./App.css";
// MAIN APP COMPONENT

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
  


  ))}


{/* CATEGORIES SECTION */}

<section className="categories-section" id="categories">

  <div className="section-heading">

    <div>
      <p className="eyebrow">EXPLORE OUR PRODUCTS</p>

      <h2>Shop by Category</h2>

      <p>Find everything you need for your health.</p>
    </div>

    <a href="#categories" className="view-all">
      View All →
    </a>

  </div>

  <div className="category-grid">

    {categories.map((category) => {

      const slug = category.name
        .toLowerCase()
        .replaceAll(" ", "-");

      return (

        <Link
          to={`/category/${slug}`}
          className="category-card"
          key={category.name}
        >

          <div
            className="category-image"
            style={{ background: category.color }}
          >
            {category.icon}
          </div>

          <h3>{category.name}</h3>

          <span>{category.count}</span>

          <p>Explore Products →</p>

        </Link>

      );

    })}

  </div>

</section>



// LANDING PAGE COMPONENT
function LandingPage() {
  const [prescription, setPrescription] = useState(null);

  // PRODUCT CATEGORIES
  const categories = [
    { icon: "💊", name: "Medicines", count: "120+ Products", color: "#ffe0e9" },
    { icon: "🩺", name: "Healthcare", count: "85+ Products", color: "#fff0b0" },
    { icon: "🧴", name: "Personal Care", count: "65+ Products", color: "#ffe1c8" },
    { icon: "🍼", name: "Baby Care", count: "45+ Products", color: "#f3dcfa" },
    { icon: "🍊", name: "Vitamins", count: "50+ Products", color: "#d9ebff" },
    { icon: "🩹", name: "First Aid", count: "35+ Products", color: "#dff1d7" }
  ];

  // PHARMACY SERVICES
  const services = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      description: "Get your medicines delivered conveniently to your doorstep."
    },
    {
      icon: "💊",
      title: "Genuine Medicines",
      description: "Access quality medicines from trusted pharmacy suppliers."
    },
    {
      icon: "👨‍⚕️",
      title: "Expert Support",
      description: "Get assistance with your medicine and healthcare needs."
    }
  ];

  return (
    <div className="pharma-page">

      {/* NAVIGATION */}
      <header className="navbar">

        <a href="#home" className="brand">
          <span className="brand-icon">✚</span>
          MediCare<span className="brand-dot">.</span>
        </a>

        <div className="search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search medicines and products..."
          />
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#services">Services</a>
        </nav>

        <div className="nav-actions">
          <a href="#prescription">Prescription</a>
          <Link to="/login">Login</Link>
        </div>

      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <div className="hero-content">

            <p className="eyebrow">
              YOUR HEALTH, OUR PRIORITY
            </p>

            <h1>
              Pharmacy<span>.</span>
            </h1>

            <h2>Your Trusted Online Pharmacy</h2>

            <p>
              Order medicines online and manage your healthcare
              needs with a simple, secure and trusted pharmacy
              experience. Your health is just one click away.
            </p>

            <div className="hero-buttons">

              <a href="#categories" className="primary-btn">
                Explore Products →
              </a>

              <a href="#prescription" className="secondary-btn">
                Upload Prescription
              </a>

            </div>

            <div className="hero-benefits">

              <div>
                <span>✓</span>
                <p>Fast Delivery</p>
              </div>

              <div>
                <span>✓</span>
                <p>Genuine Medicines</p>
              </div>

              <div>
                <span>✓</span>
                <p>Trusted Service</p>
              </div>

            </div>

          </div>

          {/* HERO IMAGE */}
          <div className="hero-visual">

            <img
              className="pharmacist-image"
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85"
              alt="Healthcare professional"
            />

            <div className="floating-badge">
              <span>✓</span>
              Trusted Healthcare
            </div>

            <div className="upload-card">

              <div className="upload-icon">📄</div>

              <h3>Upload Prescription</h3>

              <p>
                Upload your prescription to request your medicines.
              </p>

              <label
                htmlFor="hero-prescription"
                className="upload-btn"
              >
                Choose Prescription
              </label>

              <input
                id="hero-prescription"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                hidden
                onChange={(e) =>
                  setPrescription(e.target.files?.[0] || null)
                }
              />

              {prescription && (
                <span className="file-name">
                  {prescription.name}
                </span>
              )}

            </div>

          </div>

        </section>

        {/* CATEGORIES SECTION */}
        <section className="categories-section" id="categories">

          <div className="section-heading">

            <div>
              <p className="eyebrow">EXPLORE OUR PRODUCTS</p>
              <h2>Shop by Category</h2>
              <p>Find everything you need for your health.</p>
            </div>

            <a href="#categories" className="view-all">
              View All →
            </a>

          </div>

       

{categories.map((category) => {
  const slug = category.name
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <Link
      to={`/category/${slug}`}
      className="category-card"
      key={category.name}
    >
      <div
        className="category-image"
        style={{ background: category.color }}
      >
        {category.icon}
      </div>

      <h3>{category.name}</h3>

      <span>{category.count}</span>

      <p>Explore Products →</p>
    </Link>
  );
})}



        </section>

        {/* SERVICES SECTION */}
        <section className="services-section" id="services">

          <p className="eyebrow">WHY CHOOSE US</p>

          <h2>Healthcare Made Simple</h2>

          <div className="service-grid">

            {services.map((service) => (
              <article
                className="service-item"
                key={service.title}
              >

                <span>{service.icon}</span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

              </article>
            ))}

          </div>

        </section>

        {/* PRESCRIPTION UPLOAD SECTION */}
        <section
          className="services-section"
          id="prescription"
        >

          <h2>Have a Prescription?</h2>

          <p className="section-heading">
            Upload your prescription to request medicines.
          </p>

          <label
            htmlFor="prescription-file"
            className="upload-btn"
          >
            Select Prescription
          </label>

          <input
            id="prescription-file"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            hidden
            onChange={(e) =>
              setPrescription(e.target.files?.[0] || null)
            }
          />

          {prescription && (
            <p className="file-name">
              Selected: {prescription.name}
            </p>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <a href="#home" className="brand">
          <span className="brand-icon">✚</span>
          MediCare<span className="brand-dot">.</span>
        </a>

        <p>© 2026 MediCare. All rights reserved.</p>

      </footer>

    </div>
  );
}

export default App;
