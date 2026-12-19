
import React from "react";
import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  return (
    <div className="login-page">
      {/* TOP NAVIGATION */}
      <nav className="login-nav">
        <Link to="/" className="login-brand">
          <span>✚</span> PharmaCare<b>.</b>
        </Link>

        <div className="login-nav-buttons">
          <Link to="/" className="nav-btn">
            🏠 Home
          </Link>

          <Link to="/login" className="nav-btn nav-btn-active">
            👤 Login
          </Link>

          <Link to="/register" className="nav-btn">
            ✍️ Register
          </Link>
        </div>
      </nav>

      {/* LOGIN CARD */}
      <main className="login-main">
        <div className="login-card clerk-auth-card">
          <h1>Welcome Back!</h1>

          <p className="login-sub">
            Login to your PharmaCare account
          </p>

          <SignIn
            routing="hash"
            signUpUrl="/register"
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
            New to PharmaCare?{" "}
            <Link to="/register">Create an account</Link>
          </p>

          <Link to="/" className="back-btn">
            ← Back to Home
          </Link>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="login-footer">
        © 2026 PharmaCare. All Rights Reserved.
      </footer>
    </div>
  );
}

export default Login;
