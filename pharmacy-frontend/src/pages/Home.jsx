import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";
import MedicineCard from "../components/MedicineCard";

function getStoredUser() {
  try {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function Home() {
  const [medicines, setMedicines] = useState([]);
  const favorites = useSelector((state) => state.favorites);
  const cart = useSelector((state) => state.cart);
  const user = getStoredUser();

  useEffect(() => {
    api
      .get("/medicines")
      .then((res) => setMedicines(res.data))
      .catch((err) => console.log(err));
  }, []);

  async function deleteMedicine(id) {
    await api.delete(`/medicines/${id}`);
    setMedicines(medicines.filter((med) => med.id !== id));
  }

  function handleRestockUpdate(id, updatedStock) {
    setMedicines(
      medicines.map((med) => (med.id === id ? { ...med, stock: updatedStock } : med))
    );
  }

  const totalStock = medicines.reduce((sum, item) => sum + Number(item.stock || 0), 0);
  const lowStockCount = medicines.filter((item) => Number(item.stock) <= 20).length;
  const rxCount = medicines.filter((item) => item.prescriptionRequired).length;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const featuredMedicines = [...medicines]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const categories = [
    { name: "Pain Relief", icon: "💊", desc: "Analgesics, fever reducers & anti-inflammatories" },
    { name: "Antibiotics", icon: "🧬", desc: "Targeted & broad-spectrum anti-infectives" },
    { name: "Allergy", icon: "🌿", desc: "24-hour antihistamines & respiratory care" },
    { name: "Diabetes", icon: "🩺", desc: "Insulin pens & daily glycemic management" },
    { name: "Cardiac Care", icon: "❤️", desc: "Blood pressure & cholesterol management" },
    { name: "Gastro Care", icon: "🧪", desc: "Acidity relief & oral rehydration solutions" },
    { name: "Supplements", icon: "✨", desc: "Clinical vitamins, omega-3 & immunity support" }
  ];

  return (
    <div className="home-wrapper">
      {/* HERO BANNER */}
      <section className="hero-banner">
        <div className="hero-text">
          <span className="hero-pill">🏥 Clinical Inventory & Dispensing Portal</span>
          <h1>MediCare Pharmacy Management System</h1>
          <p>
            Track real-time medicine stock, verify Rx vs. OTC compliance, order essential
            formulations with instant GST billing, and manage pharmacy inventory in one place.
          </p>
          <div className="hero-actions">
            <Link to="/medicines" className="add-btn">
              Explore Full Inventory →
            </Link>
            {user ? (
              <Link to="/add-medicine" className="secondary-btn">
                + Add Medicine Stock
              </Link>
            ) : (
              <Link to="/login" className="secondary-btn">
                Pharmacist Sign In
              </Link>
            )}
          </div>
        </div>

        <div className="hero-image-box">
          <img
            src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=900&q=80"
            alt="Modern Pharmacy Shelves"
          />
        </div>
      </section>

      {/* LIVE KPI METRICS */}
      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Catalog SKUs</span>
          <h2>{medicines.length}</h2>
          <p>Active formulations</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Stock</span>
          <h2>{totalStock}</h2>
          <p>Units on shelf</p>
        </div>
        <div className="stat-card alert-stat">
          <span className="stat-label">Low Stock Alerts</span>
          <h2>{lowStockCount}</h2>
          <p>Items ≤ 20 units</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Rx Controlled</span>
          <h2>{rxCount}</h2>
          <p>Prescription required</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Cart & Favorites</span>
          <h2>{cartCount} / {favorites.length}</h2>
          <p>In cart / saved items</p>
        </div>
      </section>

      {/* CATEGORY SHORTCUTS */}
      <section className="home-section">
        <div className="section-header">
          <div>
            <h2>Browse by Therapeutic Category</h2>
            <p className="section-sub">Select a department to filter live pharmacy stock</p>
          </div>
          <Link to="/medicines">View All ({medicines.length}) →</Link>
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={`/medicines?category=${encodeURIComponent(cat.name)}`}
              key={cat.name}
              className="category-card"
            >
              <span className="cat-icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED TOP-RATED MEDICINES */}
      {featuredMedicines.length > 0 && (
        <section className="home-section">
          <div className="section-header">
            <div>
              <h2>Top-Rated Formulations</h2>
              <p className="section-sub">Highest-rated medicines available for immediate purchase</p>
            </div>
            <Link to="/medicines">Full Catalog →</Link>
          </div>
          <div className="products">
            {featuredMedicines.map((med) => (
              <MedicineCard
                key={med.id}
                medicine={med}
                onDelete={deleteMedicine}
                onRestock={handleRestockUpdate}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
