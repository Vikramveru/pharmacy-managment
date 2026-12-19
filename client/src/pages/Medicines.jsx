
import React from "react";
import { Link } from "react-router-dom";

function Medicines() {
  const medicines = [
    { id: 1, name: "Paracetamol 500mg", price: 25, quantity: 100 },
    { id: 2, name: "Cetirizine 10mg", price: 30, quantity: 50 },
    { id: 3, name: "Vitamin C Tablets", price: 100, quantity: 75 }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f9f5",
      padding: "40px"
    }}>

      <Link to="/dashboard">← Back to Dashboard</Link>

      <h1 style={{ marginTop: "25px" }}>
        Medicine Management
      </h1>

      <p>View and manage your pharmacy medicines.</p>

      <div style={{
        background: "white",
        padding: "20px",
        marginTop: "25px",
        borderRadius: "12px"
      }}>

        <h2>Medicine List</h2>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px"
        }}>
          <thead>
            <tr>
              <th align="left">Medicine Name</th>
              <th align="left">Price</th>
              <th align="left">Quantity</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((medicine) => (
              <tr key={medicine.id}>
                <td>{medicine.name}</td>
                <td>₹{medicine.price}</td>
                <td>{medicine.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Medicines;
