
import React from "react";
import { SignUp } from "@clerk/react";
import { Link } from "react-router-dom";
import "./Login.css";

function Register() {
  return (
    <div className="login-page">
      <nav className="login-nav">
        <Link to="/" className="login-brand">
          <span>✚</span> PharmaCare<b>.</b>
        </Link>

        <div className="login-nav-buttons">
          <Link to="/" className="nav-btn">🏠 Home</Link>
          <Link to="/login" className="nav-btn">👤 Login</Link>
          <Link to="/register" className="nav-btn nav-btn-active">
            ✍️ Register
          </Link>
        </div>
      </nav>

      <main className="login-main">
        <div className="login-card clerk-auth-card">
          <h1>Create Account</h1>
          <p className="login-sub">
            Register for your PharmaCare account
          </p>

          <SignUp
            routing="hash"
            signInUrl="/login"
            forceRedirectUrl="/dashboard"
            appearance={{
              elements: {
                rootBox: {
                  width: "100%",
                },
                card: {
                  boxShadow: "none",
                  border: "none",
                  padding: "0",
                  width: "100%",
                },
                header: {
                  display: "none",
                },
                footer: {
                  display: "none",
                },
                formButtonPrimary: {
                  backgroundColor: "#147d58",
                  textTransform: "none",
                  borderRadius: "9px",
                },
                formFieldInput: {
                  borderRadius: "9px",
                },
                socialButtonsBlockButton: {
                  borderRadius: "9px",
                },
              },
            }}
          />

          <p className="login-note">
            Already have an account?{" "}
            <Link to="/login">Login here</Link>
          </p>

          <Link to="/" className="back-btn">
            ← Back to Home
          </Link>
        </div>
      </main>

      <footer className="login-footer">
        © 2026 PharmaCare. All Rights Reserved.
      </footer>
    </div>
  );
}

export default Register;
