import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import CategoryProducts from "./pages/CategoryProducts";
import {
  MedicinesPage,
  InventoryPage,
  BillingPage,
  ExpiryPage,
  ReportsPage,
  StaffPage
} from "./pages/ManagementPages";

import "./App.css";

// Fallback page (used for "Page Not Found")
function SectionPage({ title }) {
  return (
    <div style={{
      minHeight: "100vh",
      padding: "40px",
      background: "#f3f9f5",
      fontFamily: "Arial, sans-serif"
    }}>
      <Link to="/dashboard" style={{ color: "#147d58" }}>
        ← Back to Dashboard
      </Link>

      <h1 style={{ color: "#147d58", marginTop: "30px" }}>
        {title}
      </h1>

      <p>Welcome to the {title} section.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register/*" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/category/:category" element={<CategoryProducts />} />

        <Route path="/medicines" element={<MedicinesPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/expiry" element={<ExpiryPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/staff" element={<StaffPage />} />

        <Route path="/support" element={<SupportPage />} />

        <Route
          path="*"
          element={<SectionPage title="Page Not Found" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

function SupportPage() {
  // CHANGE THESE DETAILS to your real admin / pharmacy details
  const admin = {
    name: "Admin Name",
    role: "Pharmacy Administrator",
    phone: "+91 00000 00000",
    email: "admin@yourpharmacy.com",
    address: "Your pharmacy address, City, Karnataka",
    hours: "Mon - Sat: 9:00 AM - 9:00 PM"
  };

  const rows = [
    { icon: "📞", label: "Phone", value: admin.phone },
    { icon: "✉️", label: "Email", value: admin.email },
    { icon: "📍", label: "Address", value: admin.address },
    { icon: "🕒", label: "Working Hours", value: admin.hours }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 6%",
        background: "#f3f9f5",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <Link
        to="/"
        style={{ color: "#147d58", textDecoration: "none", fontWeight: "bold" }}
      >
        ← Back to Home
      </Link>

      <h1 style={{ color: "#147d58", margin: "24px 0 6px" }}>
        👨‍⚕️ Expert Support
      </h1>
      <p style={{ color: "#555", marginTop: 0 }}>
        Contact our admin for help with your medicines and healthcare needs.
      </p>

      <div
        style={{
          maxWidth: "560px",
          background: "#fff",
          borderRadius: "16px",
          padding: "28px",
          marginTop: "24px",
          border: "1px solid #e3efe8",
          boxShadow: "0 4px 14px rgba(20, 125, 88, 0.06)"
        }}
      >
        <h2 style={{ margin: "0 0 4px", color: "#14352a" }}>{admin.name}</h2>
        <p style={{ margin: "0 0 20px", color: "#147d58", fontWeight: "bold" }}>
          {admin.role}
        </p>

        {rows.map((row) => (
          <div
            key={row.label}
            style={{
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
              padding: "12px 0",
              borderTop: "1px solid #eef5f1"
            }}
          >
            <span style={{ fontSize: "24px" }}>{row.icon}</span>
            <div>
              <div style={{ color: "#777", fontSize: "13px" }}>{row.label}</div>
              <div style={{ color: "#14352a", fontSize: "16px" }}>{row.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LandingPage() {
  const [prescription, setPrescription] = useState(null);
  const [search, setSearch] = useState("");

  const categories = [
    { icon: "💊", name: "Medicines", count: "120+ Products", color: "#e5f5ed", slug: "medicines" },
    { icon: "🩺", name: "Healthcare", count: "85+ Products", color: "#fff2dc", slug: "healthcare" },
    { icon: "🧴", name: "Personal Care", count: "65+ Products", color: "#fce9e8", slug: "personal-care" },
    { icon: "🍼", name: "Baby Care", count: "45+ Products", color: "#f1eaff", slug: "baby-care" },
    { icon: "🍊", name: "Vitamins", count: "50+ Products", color: "#e5efff", slug: "vitamins" },
    { icon: "🩹", name: "First Aid", count: "35+ Products", color: "#e8f4e3", slug: "first-aid" }
  ];

  // Each card has a "link" (the page it opens when clicked)
  const services = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      description: "Get your medicines delivered conveniently to your doorstep.",
      link: "/category/medicines"
    },
    {
      icon: "💊",
      title: "Genuine Medicines",
      description: "Quality medicines from trusted pharmacy suppliers.",
      link: "/medicines"
    },
    {
      icon: "👨‍⚕️",
      title: "Expert Support",
      description: "Get assistance with your medicine and healthcare needs.",
      link: "/support"
    }
  ];

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pharma-page">

      <header className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">✚</span>
          <span>MediCare<span className="brand-dot">.</span></span>
        </Link>

        <div className="search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search medicines and products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#services">Services</a>
          <a href="#prescription">Prescription</a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-nav-btn">
            Login →
          </Link>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              YOUR HEALTH, OUR PRIORITY
            </div>

            <h1>
              Pharmacy<span className="heading-dot">.</span>
            </h1>

            <h2>Your Trusted Online Pharmacy</h2>

            <p className="hero-description">
              Order medicines online and manage your healthcare needs
              with a simple, secure and trusted pharmacy experience.
              Your health is just one click away.
            </p>

            <div className="hero-buttons">
              <a href="#categories" className="primary-btn">
                Explore Products <span>→</span>
              </a>

              <a href="#prescription" className="secondary-btn">
                Upload Prescription
              </a>
            </div>

            <div className="hero-benefits">
              <div><span>✓</span> Fast Delivery</div>
              <div><span>✓</span> Genuine Medicines</div>
              <div><span>✓</span> Trusted Service</div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              className="pharmacist-image"
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional"
            />

            <div className="floating-badge">
              <span>✓</span>
              Trusted Healthcare
            </div>

            <div className="upload-card">
              <div className="upload-icon">📄</div>

              <div>
                <h3>Upload Prescription</h3>
                <p>Choose your prescription to request medicines.</p>
              </div>

              <label htmlFor="hero-prescription" className="upload-btn">
                Choose File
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
                <span className="file-name">{prescription.name}</span>
              )}
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Products Available</p>
          </div>

          <div className="stat-item">
            <h3>100%</h3>
            <p>Trusted Service</p>
          </div>

          <div className="stat-item">
            <h3>24/7</h3>
            <p>Customer Support</p>
          </div>

          <div className="stat-item">
            <h3>Fast</h3>
            <p>Medicine Delivery</p>
          </div>
        </section>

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
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <Link
                  to={`/category/${category.slug}`}
                  className="category-card"
                  key={category.name}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <div
                    className="category-image"
                    style={{ background: category.color }}
                  >
                    {category.icon}
                  </div>

                  <h3>{category.name}</h3>
                  <span>{category.count}</span>
                </Link>
              ))
            ) : (
              <p className="no-results">
                No matching categories found.
              </p>
            )}
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading centered-heading">
            <div>
              <p className="eyebrow">WHY CHOOSE US</p>
              <h2>Healthcare Made Simple</h2>
              <p>We make your healthcare experience easier and safer.</p>
            </div>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <Link
                to={service.link}
                className="service-item"
                key={service.title}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "block",
                  cursor: "pointer"
                }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="prescription-section" id="prescription">
          <div className="prescription-content">
            <p className="eyebrow">EASY PRESCRIPTION UPLOAD</p>
            <h2>Have a Prescription?</h2>

            <p>
              Upload your doctor's prescription and request the
              medicines you need.
            </p>

            <label htmlFor="prescription-file" className="primary-btn">
              Select Prescription ↑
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
          </div>

          <div className="prescription-icon">📋</div>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          <span className="brand-icon">✚</span>
          <span>MediCare<span className="brand-dot">.</span></span>
        </Link>

        <p>© 2026 MediCare. All rights reserved.</p>

        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;