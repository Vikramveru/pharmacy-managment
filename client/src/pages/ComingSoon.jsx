
import React from "react";
import { Link } from "react-router-dom";

function ComingSoon({ module }) {
  const titles = {
    inventory: "Inventory Management",
    billing: "Billing Management",
    expiry: "Expiry Alerts",
    reports: "Reports",
    staff: "Staff Management"
  };

  const title = titles[module] || "Module";

  return (
    <div style={{
      minHeight: "100vh",
      padding: "50px",
      background: "#f3f9f5",
      fontFamily: "Arial, sans-serif"
    }}>
      <Link to="/dashboard">← Back to Dashboard</Link>

      <h1 style={{ marginTop: "35px", color: "#147d58" }}>
        {title}
      </h1>

      <h2 style={{ marginTop: "25px" }}>
        This module is coming soon!
      </h2>

      <p style={{ marginTop: "12px", color: "#64776c" }}>
        This section has not been developed yet.
      </p>
    </div>
  );
}

export default ComingSoon;
