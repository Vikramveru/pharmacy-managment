
import React from "react";
import { useUser, UserButton } from "@clerk/react";
import { Navigate, Link } from "react-router-dom";

function Dashboard() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return <h2 style={{ padding: "30px" }}>Loading...</h2>;
  }

  if (!isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  const dashboardItems = [
    ["💊", "Medicines", "Manage medicines", "/medicines"],
    ["📦", "Inventory", "Manage inventory", "/inventory"],
    ["🧾", "Billing", "Manage billing", "/billing"],
    ["⏰", "Expiry Alerts", "Manage expiry alerts", "/expiry"],
    ["📊", "Reports", "Manage reports", "/reports"],
    ["👥", "Staff Management", "Manage staff", "/staff"]
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f9f5",
      fontFamily: "Arial, sans-serif"
    }}>

      <header style={{
        background: "#147d58",
        color: "white",
        padding: "20px 5%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>✚ PharmaCare Dashboard</h2>
        <UserButton />
      </header>

      <main style={{ padding: "40px 5%" }}>
        <h1>Welcome, {user.firstName || "User"}!</h1>

        <p style={{ color: "#64776c", marginTop: "10px" }}>
          Manage your pharmacy from one place.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "30px"
        }}>

          {dashboardItems.map(([icon, name, description, path]) => (
            <Link
              to={path}
              key={name}
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 3px 12px #0000000d",
                textDecoration: "none",
                color: "#173d30",
                display: "block",
                cursor: "pointer"
              }}
            >
              <h2>{icon}</h2>
              <h3 style={{ marginTop: "12px" }}>{name}</h3>

              <p style={{
                color: "#718078",
                marginTop: "8px"
              }}>
                {description}
              </p>
            </Link>
          ))}

        </div>

        <p style={{ marginTop: "30px" }}>
          Account: {user.primaryEmailAddress?.emailAddress}
        </p>

        <Link to="/" style={{
          display: "inline-block",
          marginTop: "20px",
          color: "#147d58"
        }}>
          ← Back to Home
        </Link>

      </main>
    </div>
  );
}

export default Dashboard;
