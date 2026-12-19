
import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

  const modules = [
    {
      icon: "💊",
      title: "Medicines",
      description: "Manage medicines",
      path: "/medicines"
    },
    {
      icon: "📦",
      title: "Inventory",
      description: "Manage inventory",
      path: "/inventory"
    },
    {
      icon: "🧾",
      title: "Billing",
      description: "Manage billing",
      path: "/billing"
    },
    {
      icon: "⏰",
      title: "Expiry Alerts",
      description: "Manage expiry alerts",
      path: "/expiry"
    },
    {
      icon: "📊",
      title: "Reports",
      description: "Manage reports",
      path: "/reports"
    },
    {
      icon: "👥",
      title: "Staff Management",
      description: "Manage staff",
      path: "/staff"
    }
  ];

  return (
    <div className="dashboard">

      <h1>Welcome!</h1>
      <p>Manage your pharmacy from one place.</p>

      <div className="dashboard-grid">

        {modules.map((item) => (
          <Link
            to={item.path}
            className="dashboard-card"
            key={item.path}
          >
            <span>{item.icon}</span>

            <h2>{item.title}</h2>

            <p>{item.description}</p>

            <small>Click to manage →</small>
          </Link>
        ))}

      </div>

    </div>
  );
}

export default Dashboard;
