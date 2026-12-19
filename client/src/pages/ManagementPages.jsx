
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE = {
  medicines: "medicare_medicines",
  bills: "medicare_bills",
  staff: "medicare_staff",
};

const starterMedicines = [
  {
    id: "MED001",
    name: "Paracetamol 500mg",
    category: "Medicines",
    price: 20,
    quantity: 100,
    minStock: 10,
    expiryDate: "2027-06-30",
    supplier: "ABC Pharma",
  },
  {
    id: "MED002",
    name: "Vitamin C",
    category: "Vitamins",
    price: 80,
    quantity: 35,
    minStock: 10,
    expiryDate: "2027-09-30",
    supplier: "Health Supplies",
  },
  {
    id: "MED003",
    name: "First Aid Bandage",
    category: "First Aid",
    price: 30,
    quantity: 5,
    minStock: 10,
    expiryDate: "2028-01-31",
    supplier: "Care Products",
  },
];

function readData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function useStoredData(key, fallback) {
  const [data, setData] = useState(() => readData(key, fallback));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [key, data]);

  return [data, setData];
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function PageLayout({ title, description, children }) {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <Link to="/dashboard" style={styles.backLink}>
            ← Back to Dashboard
          </Link>
          <h1 style={styles.title}>{title}</h1>
          <p style={styles.description}>{description}</p>
        </div>
        <Link to="/" style={styles.homeLink}>Home</Link>
      </div>
      {children}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={styles.stat}>
      <span style={styles.statLabel}>{label}</span>
      <strong style={styles.statValue}>{value}</strong>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={styles.field}>
      <span>{label}</span>
      {children}
    </label>
  );
}

function Empty({ children }) {
  return <p style={styles.empty}>{children}</p>;
}

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

/* 1. MEDICINES */

export function MedicinesPage() {
  const [medicines, setMedicines] = useStoredData(
    STORAGE.medicines,
    starterMedicines
  );
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const emptyForm = {
    name: "",
    category: "Medicines",
    price: "",
    quantity: "",
    minStock: "10",
    expiryDate: "",
    supplier: "",
  };
  const [form, setForm] = useState(emptyForm);

  function submitMedicine(e) {
    e.preventDefault();

    const item = {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
      minStock: Number(form.minStock),
    };

    if (!item.name.trim() || item.price < 0 || item.quantity < 0) {
      alert("Enter a medicine name and valid price and quantity.");
      return;
    }

    if (editingId) {
      setMedicines((old) =>
        old.map((medicine) =>
          medicine.id === editingId ? { ...medicine, ...item } : medicine
        )
      );
    } else {
      setMedicines((old) => [
        ...old,
        { ...item, id: makeId("MED") },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
  }

  function editMedicine(medicine) {
    setEditingId(medicine.id);
    setForm({
      ...medicine,
      price: String(medicine.price),
      quantity: String(medicine.quantity),
      minStock: String(medicine.minStock ?? 10),
    });
  }

  function deleteMedicine(id) {
    if (!window.confirm("Delete this medicine record?")) return;
    setMedicines((old) => old.filter((item) => item.id !== id));
  }

  const filtered = medicines.filter((item) =>
    `${item.name} ${item.category} ${item.supplier}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Medicine Management" description="Add, update, search and manage medicine records.">
      <div style={styles.stats}>
        <Stat label="Total products" value={medicines.length} />
        <Stat label="Total units" value={medicines.reduce((sum, m) => sum + m.quantity, 0)} />
        <Stat label="Low stock" value={medicines.filter((m) => m.quantity <= (m.minStock ?? 10)).length} />
      </div>

      <form onSubmit={submitMedicine} style={styles.panel}>
        <h2>{editingId ? "Edit medicine" : "Add new medicine"}</h2>
        <div style={styles.formGrid}>
          <Field label="Medicine / product name">
            <input style={styles.input} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Category">
            <select style={styles.input} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {["Medicines", "Healthcare", "Personal Care", "Baby Care", "Vitamins", "First Aid"].map((x) => <option key={x}>{x}</option>)}
            </select>
          </Field>
          <Field label="Price (₹)">
            <input style={styles.input} type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </Field>
          <Field label="Quantity">
            <input style={styles.input} type="number" min="0" required value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          </Field>
          <Field label="Low-stock threshold">
            <input style={styles.input} type="number" min="0" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} />
          </Field>
          <Field label="Expiry date">
            <input style={styles.input} type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} />
          </Field>
          <Field label="Supplier">
            <input style={styles.input} value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
          </Field>
        </div>
        <div style={styles.actions}>
          <button style={styles.button} type="submit">{editingId ? "Save changes" : "Add medicine"}</button>
          {editingId && <button style={styles.secondaryButton} type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
        </div>
      </form>

      <div style={styles.panel}>
        <h2>Medicine list</h2>
        <input style={styles.input} placeholder="Search by name, category or supplier..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Expiry</th><th>Supplier</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td>{m.name}</td><td>{m.category}</td><td>₹{m.price.toFixed(2)}</td>
                  <td>{m.quantity}</td><td>{m.expiryDate || "—"}</td><td>{m.supplier || "—"}</td>
                  <td>
                    <button style={styles.smallButton} onClick={() => editMedicine(m)}>Edit</button>
                    <button style={styles.deleteButton} onClick={() => deleteMedicine(m.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <Empty>No medicine records found.</Empty>}
        </div>
      </div>
    </PageLayout>
  );
}

/* 2. INVENTORY */

export function InventoryPage() {
  const [medicines, setMedicines] = useStoredData(STORAGE.medicines, starterMedicines);
  const [selectedId, setSelectedId] = useState("");
  const [amount, setAmount] = useState("1");
  const [movement, setMovement] = useState("in");

  function updateStock(e) {
    e.preventDefault();
    const qty = Number(amount);
    if (!selectedId || !Number.isInteger(qty) || qty <= 0) {
      alert("Select a product and enter a positive whole number.");
      return;
    }

    const item = medicines.find((m) => m.id === selectedId);
    if (movement === "out" && item.quantity < qty) {
      alert("Not enough stock available.");
      return;
    }

    setMedicines((old) => old.map((m) =>
      m.id === selectedId
        ? { ...m, quantity: m.quantity + (movement === "in" ? qty : -qty) }
        : m
    ));
    setAmount("1");
  }

  const lowStock = medicines.filter((m) => m.quantity <= (m.minStock ?? 10));

  return (
    <PageLayout title="Inventory Management" description="Track available stock and record stock movements.">
      <div style={styles.stats}>
        <Stat label="Products" value={medicines.length} />
        <Stat label="Total units" value={medicines.reduce((s, m) => s + m.quantity, 0)} />
        <Stat label="Low-stock products" value={lowStock.length} />
      </div>
      <form style={styles.panel} onSubmit={updateStock}>
        <h2>Stock in / stock out</h2>
        <div style={styles.formGrid}>
          <Field label="Product">
            <select style={styles.input} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
              <option value="">Select product</option>
              {medicines.map((m) => <option key={m.id} value={m.id}>{m.name} (Available: {m.quantity})</option>)}
            </select>
          </Field>
          <Field label="Movement">
            <select style={styles.input} value={movement} onChange={(e) => setMovement(e.target.value)}>
              <option value="in">Stock received</option>
              <option value="out">Stock removed</option>
            </select>
          </Field>
          <Field label="Quantity">
            <input style={styles.input} type="number" min="1" step="1" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </Field>
        </div>
        <button style={styles.button}>Update stock</button>
      </form>
      <div style={styles.panel}>
        <h2>Current inventory</h2>
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead><tr><th>Product</th><th>Supplier</th><th>Available</th><th>Minimum stock</th><th>Status</th></tr></thead>
            <tbody>
              {medicines.map((m) => (
                <tr key={m.id}>
                  <td>{m.name}</td><td>{m.supplier || "—"}</td><td>{m.quantity}</td><td>{m.minStock ?? 10}</td>
                  <td><span style={m.quantity <= (m.minStock ?? 10) ? styles.warning : styles.good}>{m.quantity <= (m.minStock ?? 10) ? "Low stock" : "In stock"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {medicines.length === 0 && <Empty>No inventory records yet. Add products in Medicines.</Empty>}
        </div>
      </div>
    </PageLayout>
  );
}

/* 3. BILLING */

export function BillingPage() {
  const [medicines, setMedicines] = useStoredData(STORAGE.medicines, starterMedicines);
  const [bills, setBills] = useStoredData(STORAGE.bills, []);
  const [customer, setCustomer] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [qty, setQty] = useState("1");
  const [cart, setCart] = useState([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart() {
    const item = medicines.find((m) => m.id === selectedId);
    const count = Number(qty);
    if (!item || !Number.isInteger(count) || count <= 0) {
      alert("Select a product and enter a valid quantity.");
      return;
    }

    const alreadyAdded = cart.find((x) => x.id === item.id)?.quantity || 0;
    if (alreadyAdded + count > item.quantity) {
      alert("Requested quantity exceeds available stock.");
      return;
    }

    setCart((old) => {
      const existing = old.find((x) => x.id === item.id);
      return existing
        ? old.map((x) => x.id === item.id ? { ...x, quantity: x.quantity + count } : x)
        : [...old, { id: item.id, name: item.name, price: item.price, quantity: count }];
    });
    setQty("1");
  }

  function completeBill() {
    if (!cart.length) {
      alert("Add at least one product to the bill.");
      return;
    }

    const bill = {
      id: makeId("BILL"),
      customer: customer.trim() || "Walk-in customer",
      date: new Date().toISOString(),
      items: cart,
      total,
    };

    setMedicines((old) => old.map((m) => {
      const sold = cart.find((x) => x.id === m.id);
      return sold ? { ...m, quantity: m.quantity - sold.quantity } : m;
    }));
    setBills((old) => [bill, ...old]);
    setCart([]);
    setCustomer("");
    alert(`Bill saved. Total: ₹${total.toFixed(2)}`);
  }

  return (
    <PageLayout title="Billing & Sales" description="Create customer bills and update stock after a sale.">
      <div style={styles.panel}>
        <h2>Create bill</h2>
        <Field label="Customer name">
          <input style={styles.input} value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Walk-in customer" />
        </Field>
        <div style={styles.formGrid}>
          <Field label="Product">
            <select style={styles.input} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
              <option value="">Select product</option>
              {medicines.filter((m) => m.quantity > 0).map((m) => <option key={m.id} value={m.id}>{m.name} — ₹{m.price} (Stock: {m.quantity})</option>)}
            </select>
          </Field>
          <Field label="Quantity">
            <input style={styles.input} type="number" min="1" step="1" value={qty} onChange={(e) => setQty(e.target.value)} />
          </Field>
        </div>
        <button type="button" style={styles.button} onClick={addToCart}>Add to bill</button>

        <h3 style={{ marginTop: 24 }}>Bill items</h3>
        {cart.length === 0 ? <Empty>No items added yet.</Empty> : (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Amount</th><th></th></tr></thead>
              <tbody>{cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td><td>₹{item.price.toFixed(2)}</td><td>{item.quantity}</td>
                  <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                  <td><button style={styles.deleteButton} onClick={() => setCart((old) => old.filter((x) => x.id !== item.id))}>Remove</button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        <h2 style={{ textAlign: "right" }}>Total: ₹{total.toFixed(2)}</h2>
        <button style={styles.button} onClick={completeBill} disabled={!cart.length}>Complete bill</button>
      </div>

      <div style={styles.panel}>
        <h2>Recent bills</h2>
        {bills.length === 0 ? <Empty>No bills have been created yet.</Empty> : (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead><tr><th>Bill number</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th></tr></thead>
              <tbody>{bills.map((b) => (
                <tr key={b.id}><td>{b.id}</td><td>{b.customer}</td><td>{new Date(b.date).toLocaleString()}</td><td>{b.items.length}</td><td>₹{b.total.toFixed(2)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

/* 4. EXPIRY ALERTS */

export function ExpiryPage() {
  const [medicines] = useStoredData(STORAGE.medicines, starterMedicines);
  const today = getToday();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() + 90);
  const cutoffDate = cutoff.toISOString().slice(0, 10);

  const expired = medicines.filter((m) => m.expiryDate && m.expiryDate < today);
  const soon = medicines.filter((m) => m.expiryDate && m.expiryDate >= today && m.expiryDate <= cutoffDate);

  return (
    <PageLayout title="Expiry Alerts" description="Review expired and soon-to-expire product records.">
      <div style={styles.stats}>
        <Stat label="Expired products" value={expired.length} />
        <Stat label="Expiring within 90 days" value={soon.length} />
        <Stat label="Products tracked" value={medicines.length} />
      </div>
      <div style={styles.panel}>
        <h2>Expired products</h2>
        {expired.length === 0 ? <Empty>No expired products recorded.</Empty> : (
          <ExpiryTable items={expired} status="Expired" />
        )}
      </div>
      <div style={styles.panel}>
        <h2>Expiring within 90 days</h2>
        {soon.length === 0 ? <Empty>No products expiring within 90 days.</Empty> : (
          <ExpiryTable items={soon} status="Expiring soon" />
        )}
      </div>
    </PageLayout>
  );
}

function ExpiryTable({ items, status }) {
  return (
    <div style={styles.tableWrap}>
      <table style={styles.table}>
        <thead><tr><th>Product</th><th>Expiry date</th><th>Quantity</th><th>Status</th></tr></thead>
        <tbody>{items.map((m) => (
          <tr key={m.id}><td>{m.name}</td><td>{m.expiryDate}</td><td>{m.quantity}</td><td><span style={styles.warning}>{status}</span></td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}

/* 5. REPORTS */

export function ReportsPage() {
  const [medicines] = useStoredData(STORAGE.medicines, starterMedicines);
  const [bills] = useStoredData(STORAGE.bills, []);
  const sales = bills.reduce((sum, bill) => sum + bill.total, 0);
  const unitsSold = bills.reduce((sum, bill) => sum + bill.items.reduce((s, item) => s + item.quantity, 0), 0);
  const today = getToday();
  const todaySales = bills
    .filter((bill) => bill.date.slice(0, 10) === today)
    .reduce((sum, bill) => sum + bill.total, 0);

  const bestSellers = useMemo(() => {
    const totals = {};
    bills.forEach((bill) => bill.items.forEach((item) => {
      totals[item.name] = (totals[item.name] || 0) + item.quantity;
    }));
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [bills]);

  return (
    <PageLayout title="Reports & Analytics" description="View basic sales and stock summaries from saved records.">
      <div style={styles.stats}>
        <Stat label="Total sales" value={`₹${sales.toFixed(2)}`} />
        <Stat label="Today's sales" value={`₹${todaySales.toFixed(2)}`} />
        <Stat label="Bills created" value={bills.length} />
        <Stat label="Units sold" value={unitsSold} />
      </div>
      <div style={styles.panel}>
        <h2>Stock summary</h2>
        <p>Products: <strong>{medicines.length}</strong></p>
        <p>Total units currently in stock: <strong>{medicines.reduce((s, m) => s + m.quantity, 0)}</strong></p>
        <p>Low-stock products: <strong>{medicines.filter((m) => m.quantity <= (m.minStock ?? 10)).length}</strong></p>
      </div>
      <div style={styles.panel}>
        <h2>Best-selling products</h2>
        {bestSellers.length === 0 ? <Empty>No sales data yet. Complete a bill to generate this report.</Empty> : (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead><tr><th>Product</th><th>Units sold</th></tr></thead>
              <tbody>{bestSellers.map(([name, quantity]) => <tr key={name}><td>{name}</td><td>{quantity}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
      <div style={styles.panel}>
        <h2>Recent sales</h2>
        {bills.length === 0 ? <Empty>No sales recorded.</Empty> : (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead><tr><th>Bill</th><th>Customer</th><th>Date</th><th>Total</th></tr></thead>
              <tbody>{bills.map((b) => <tr key={b.id}><td>{b.id}</td><td>{b.customer}</td><td>{new Date(b.date).toLocaleDateString()}</td><td>₹{b.total.toFixed(2)}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

/* 6. STAFF */

export function StaffPage() {
  const [staff, setStaff] = useStoredData(STORAGE.staff, []);
  const blank = { name: "", email: "", phone: "", role: "Staff" };
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  function saveStaff(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      alert("Enter the staff member's name and email.");
      return;
    }
    if (editingId) {
      setStaff((old) => old.map((person) => person.id === editingId ? { ...person, ...form } : person));
    } else {
      setStaff((old) => [...old, { ...form, id: makeId("STAFF") }]);
    }
    setForm(blank);
    setEditingId(null);
  }

  function removeStaff(id) {
    if (window.confirm("Delete this staff record?")) {
      setStaff((old) => old.filter((person) => person.id !== id));
    }
  }

  return (
    <PageLayout title="Staff Management" description="Maintain staff contact details and role records.">
      <div style={styles.stats}>
        <Stat label="Total staff" value={staff.length} />
        <Stat label="Managers" value={staff.filter((s) => s.role === "Manager").length} />
        <Stat label="Pharmacists" value={staff.filter((s) => s.role === "Pharmacist").length} />
      </div>
      <form style={styles.panel} onSubmit={saveStaff}>
        <h2>{editingId ? "Edit staff member" : "Add staff member"}</h2>
        <div style={styles.formGrid}>
          <Field label="Full name">
            <input style={styles.input} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <input style={styles.input} type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Phone">
            <input style={styles.input} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field label="Role">
            <select style={styles.input} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option>Staff</option><option>Manager</option><option>Pharmacist</option><option>Cashier</option>
            </select>
          </Field>
        </div>
        <div style={styles.actions}>
          <button style={styles.button}>{editingId ? "Save changes" : "Add staff"}</button>
          {editingId && <button type="button" style={styles.secondaryButton} onClick={() => { setEditingId(null); setForm(blank); }}>Cancel</button>}
        </div>
      </form>
      <div style={styles.panel}>
        <h2>Staff list</h2>
        {staff.length === 0 ? <Empty>No staff added yet.</Empty> : (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th></tr></thead>
              <tbody>{staff.map((person) => (
                <tr key={person.id}>
                  <td>{person.name}</td><td>{person.email}</td><td>{person.phone || "—"}</td><td>{person.role}</td>
                  <td>
                    <button style={styles.smallButton} onClick={() => { setEditingId(person.id); setForm({ name: person.name, email: person.email, phone: person.phone, role: person.role }); }}>Edit</button>
                    <button style={styles.deleteButton} onClick={() => removeStaff(person.id)}>Delete</button>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: "32px", background: "#f3f9f5", color: "#26352d", fontFamily: "Arial, sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 28, flexWrap: "wrap" },
  backLink: { color: "#147d58", textDecoration: "none", fontWeight: 600 },
  homeLink: { color: "#147d58", textDecoration: "none", fontWeight: 600 },
  title: { margin: "16px 0 6px", color: "#147d58", fontSize: 30 },
  description: { margin: 0, color: "#68756d" },
  stats: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 20 },
  stat: { background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 2px 10px #173b2810" },
  statLabel: { display: "block", color: "#68756d", fontSize: 13, marginBottom: 8 },
  statValue: { fontSize: 24, color: "#147d58" },
  panel: { background: "#fff", borderRadius: 12, padding: 22, marginBottom: 20, boxShadow: "0 2px 10px #173b2810" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14, margin: "16px 0" },
  field: { display: "flex", flexDirection: "column", gap: 7, fontSize: 14, fontWeight: 600 },
  input: { width: "100%", boxSizing: "border-box", padding: "11px 12px", border: "1px solid #d6e1da", borderRadius: 8, fontSize: 14, background: "#fff" },
  button: { background: "#147d58", color: "#fff", border: 0, padding: "11px 18px", borderRadius: 8, cursor: "pointer", fontWeight: 600 },
  secondaryButton: { background: "#e8f1ec", color: "#147d58", border: 0, padding: "11px 18px", borderRadius: 8, cursor: "pointer" },
  actions: { display: "flex", gap: 10, marginTop: 12 },
  tableWrap: { overflowX: "auto", marginTop: 14 },
  table: { width: "100%", borderCollapse: "collapse", minWidth: 650, textAlign: "left" },
  warning: { color: "#9a5b00", background: "#fff1d6", padding: "5px 9px", borderRadius: 20, fontSize: 12, fontWeight: 600 },
  good: { color: "#147d58", background: "#e4f5eb", padding: "5px 9px", borderRadius: 20, fontSize: 12, fontWeight: 600 },
  smallButton: { border: 0, borderRadius: 6, padding: "7px 10px", marginRight: 6, background: "#e5f2eb", color: "#147d58", cursor: "pointer" },
  deleteButton: { border: 0, borderRadius: 6, padding: "7px 10px", background: "#fde8e7", color: "#a22d2d", cursor: "pointer" },
  empty: { color: "#68756d", padding: "12px 0" },
};
